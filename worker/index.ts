// Cloudflare Worker that replaces the Express server (server/) in production.
// It serves the /api/events endpoints from a D1 database and leaves every
// other request to the static assets built into dist/public.

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

type EventRow = {
  id: number;
  title: string;
  date: string;
  description: string;
  location: string;
};

const SEED: Omit<EventRow, "id">[] = [
  {
    title: "Healthy Paws Workshop",
    date: "2024-11-15T14:00:00.000Z",
    description:
      "Learn how to make nutritious treats for your furry friends! We'll cover basic nutritional needs and simple recipes.",
    location: "Student Center Room 204",
  },
  {
    title: "Dog Walk & Talk",
    date: "2024-11-20T10:00:00.000Z",
    description:
      "Join us for a relaxing walk around campus while we discuss pet wellness tips.",
    location: "Campus Green",
  },
  {
    title: "Cat Nutrition Seminar",
    date: "2024-12-05T18:00:00.000Z",
    description:
      "Guest speaker Dr. Smith discusses the unique dietary requirements of cats.",
    location: "Science Hall Auditorium",
  },
];

let ready: Promise<void> | null = null;

function ensureSchema(db: D1Database): Promise<void> {
  ready ??= (async () => {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          date TEXT NOT NULL,
          description TEXT NOT NULL,
          location TEXT NOT NULL
        )`,
      )
      .run();
    const row = await db
      .prepare("SELECT COUNT(*) AS n FROM events")
      .first<{ n: number }>();
    if (!row || row.n === 0) {
      await db.batch(
        SEED.map((e) =>
          db
            .prepare(
              "INSERT INTO events (title, date, description, location) VALUES (?, ?, ?, ?)",
            )
            .bind(e.title, e.date, e.description, e.location),
        ),
      );
    }
  })().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

function validate(
  body: unknown,
): { ok: true; value: Omit<EventRow, "id"> } | { ok: false; field: string; message: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  for (const field of ["title", "description", "location"] as const) {
    if (typeof b[field] !== "string" || !(b[field] as string).trim()) {
      return { ok: false, field, message: `${field} is required` };
    }
  }
  const date = new Date(b.date as string);
  if (typeof b.date !== "string" || Number.isNaN(date.getTime())) {
    return { ok: false, field: "date", message: "Invalid date" };
  }
  return {
    ok: true,
    value: {
      title: (b.title as string).trim(),
      description: (b.description as string).trim(),
      location: (b.location as string).trim(),
      date: date.toISOString(),
    },
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    try {
      await ensureSchema(env.DB);

      if (url.pathname === "/api/events") {
        if (request.method === "GET") {
          const { results } = await env.DB.prepare(
            "SELECT id, title, date, description, location FROM events ORDER BY date",
          ).all<EventRow>();
          return json(results);
        }
        if (request.method === "POST") {
          let body: unknown;
          try {
            body = await request.json();
          } catch {
            return json({ message: "Invalid JSON body" }, 400);
          }
          const v = validate(body);
          if (!v.ok) return json({ message: v.message, field: v.field }, 400);
          const created = await env.DB.prepare(
            "INSERT INTO events (title, date, description, location) VALUES (?, ?, ?, ?) RETURNING id, title, date, description, location",
          )
            .bind(v.value.title, v.value.date, v.value.description, v.value.location)
            .first<EventRow>();
          return json(created, 201);
        }
        return json({ message: "Method not allowed" }, 405);
      }

      const match = url.pathname.match(/^\/api\/events\/(\d+)$/);
      if (match && request.method === "DELETE") {
        await env.DB.prepare("DELETE FROM events WHERE id = ?")
          .bind(Number(match[1]))
          .run();
        return new Response(null, { status: 204 });
      }

      return json({ message: "Not found" }, 404);
    } catch (err) {
      console.error(err);
      return json({ message: "Internal server error" }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
