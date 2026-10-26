# Healthy Paws Club

## Overview

A web application for a pet wellness club that manages and displays events. The platform allows users to view upcoming events related to pet health and nutrition, with administrative capabilities to create and delete events. Built with a modern React frontend and Express backend, featuring animated paw-themed UI elements and a calming visual design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Styling**: Tailwind CSS with custom theme configuration for a soft, calming color palette
- **UI Components**: Shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for paw tracing animations and page transitions
- **Fonts**: Fredoka (display) and Quicksand (body) for friendly typography

### Backend Architecture
- **Framework**: Express.js (v5) with TypeScript
- **HTTP Server**: Node.js HTTP server wrapping Express
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schema validation
- **Development**: Vite dev server integration with HMR support

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - defines the events table with id, title, date, description, and location fields
- **Migrations**: Drizzle Kit for database schema management (`drizzle-kit push`)

### Code Organization
- **`client/`**: React frontend application
- **`server/`**: Express backend with routes, storage layer, and static file serving
- **`shared/`**: Shared TypeScript types, Zod schemas, and API route definitions used by both frontend and backend

### Build System
- **Development**: `tsx` for running TypeScript server, Vite for frontend HMR
- **Production**: Custom build script using esbuild for server bundling and Vite for client bundling
- **Output**: `dist/` directory with `index.cjs` (server) and `public/` (static assets)

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries with `drizzle-orm/node-postgres`
- **pg**: Node.js PostgreSQL client

### UI Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives (dialog, dropdown, toast, etc.)
- **Embla Carousel**: Carousel functionality
- **Vaul**: Drawer component
- **cmdk**: Command palette component
- **react-day-picker**: Calendar/date picker

### Utilities
- **date-fns**: Date formatting and manipulation
- **zod**: Schema validation for API inputs and responses
- **class-variance-authority**: Variant-based component styling
- **clsx/tailwind-merge**: Conditional class name utilities

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development banner display