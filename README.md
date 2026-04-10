# TaskMaster Pro

REST API for managing tasks, built with **Node.js**, **Express 5**, **TypeScript**, **Prisma**, and **SQLite**. The codebase follows **Clean Architecture** (domain → application → infrastructure).

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm**

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env` (or create `.env` with the same variable):

   ```bash
   cp .env.example .env
   ```

   Default SQLite URL:

   ```env
   DATABASE_URL="file:./dev.db"
   ```

3. **Database**

   Apply migrations and generate the Prisma Client:

   ```bash
   npm run db:migrate
   npm run db:generate
   ```

   For a quick schema sync without migration history (optional):

   ```bash
   npm run db:push
   ```

## Run the app

| Command | Description |
|---------|-------------|
| `npm run dev` | Development: `tsx watch src/server.ts` (auto-reload) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server: `node dist/server.js` |

Default URL: **http://localhost:3000**  
Override port:

```bash
PORT=4000 npm run dev
```

## API overview

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/` | API index (lists main endpoints) |
| `GET` | `/health` | Liveness check `{ "ok": true }` |
| `GET` | `/api/v1/tasks` | List tasks; optional `?status=PENDING` or `COMPLETED` |
| `POST` | `/api/v1/tasks` | Create task (JSON: `title`, optional `description`, optional `status`) |
| `GET` | `/api/v1/tasks/:id` | Get one task |
| `PATCH` | `/api/v1/tasks/:id` | Partial update |
| `DELETE` | `/api/v1/tasks/:id` | Delete task |

**Examples**

```bash
# List tasks
curl http://localhost:3000/api/v1/tasks

# Filter by status
curl "http://localhost:3000/api/v1/tasks?status=PENDING"

# Create a task
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"2%"}'
```

Invalid JSON bodies or unknown fields return **400** with validation details. Missing tasks return **404**.

## Database tooling

| Script | Description |
|--------|-------------|
| `npm run db:studio` | Open [Prisma Studio](https://www.prisma.io/studio) to browse SQLite data |

## Project layout (Clean Architecture)

- `src/domain/` — entities, value objects, repository interfaces, domain errors  
- `src/application/` — use cases, DTOs, mappers, `filterTasksByStatus` helper  
- `src/infrastructure/` — Express app, controllers, middleware, Prisma repository  
- `prisma/` — `schema.prisma` and migrations  

---

## Prompts used to build this (Cursor / AI)

These are the user requests that drove the implementation in this repo (paraphrased for clarity; wording may differ slightly from the original chat).

1. **Project rules**  
   *Generate rules for this project: use Clean Architecture, strong typing, and professional documentation standards for NodeJS + Express application.*

2. **Data model**  
   *Create a data model in SQLite using an ORM (Prisma or SQLAlchemy) for a task app with fields: id, title, description, status (pending/completed), and creation date.*

3. **HTTP API**  
   *Generate the API endpoints to manage tasks. Include data validation and global error handling. Also, create a function to filter tasks by status.*

4. **This README**  
   *Can you help me creating a README file explaining how to run it and the prompt that accurate used?*

If you extend the app, you can append new prompts here so the history of intent stays with the repository.
