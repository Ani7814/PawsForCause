import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.events.list.path, async (req, res) => {
    const events = await storage.getEvents();
    res.json(events);
  });

  app.post(api.events.create.path, async (req, res) => {
    try {
      const input = api.events.create.input.parse(req.body);
      const event = await storage.createEvent(input);
      res.status(201).json(event);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.events.delete.path, async (req, res) => {
    await storage.deleteEvent(Number(req.params.id));
    res.status(204).send();
  });

  // Seed data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingEvents = await storage.getEvents();
  if (existingEvents.length === 0) {
    await storage.createEvent({
      title: "Healthy Paws Workshop",
      date: new Date("2024-11-15T14:00:00"),
      description: "Learn how to make nutritious treats for your furry friends! We'll cover basic nutritional needs and simple recipes.",
      location: "Student Center Room 204"
    });
    await storage.createEvent({
      title: "Dog Walk & Talk",
      date: new Date("2024-11-20T10:00:00"),
      description: "Join us for a relaxing walk around campus while we discuss pet wellness tips.",
      location: "Campus Green"
    });
    await storage.createEvent({
      title: "Cat Nutrition Seminar",
      date: new Date("2024-12-05T18:00:00"),
      description: "Guest speaker Dr. Smith discusses the unique dietary requirements of cats.",
      location: "Science Hall Auditorium"
    });
  }
}
