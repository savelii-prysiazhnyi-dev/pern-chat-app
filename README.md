# PERN Chat App

A full-stack real-time messaging application built with **PostgreSQL**, **Prisma 7** (`@prisma/adapter-pg` + versioned SQL migrations), **Express 5**, **React 19**, **Vite 8**, **Tailwind CSS v4**, **TypeScript**, **Zustand 5**, and **Socket.IO**.

## Features

- **JWT Cookie Authentication:** Secure `httpOnly` cookie sessions with `bcryptjs` password hashing and protected API routes.
- **Real-Time Messaging & Presence:** Instant message delivery, online user indicators, and live typing status powered by Socket.IO.
- **Editorial Monochrome UI:** Soft sage-teal backdrop, warm-cream shell, high-contrast obsidian vs. crisp-white message bubbles, and full mobile responsiveness.
- **PostgreSQL + Prisma 7 Migrations:** Typed Prisma Client via `@prisma/adapter-pg` with versioned SQL migrations under `backend/prisma/migrations/`.
- **Deployment Ready:** Client-only Vercel config (`frontend/vercel.json`) with SPA fallback & security headers, plus a production `backend/Dockerfile` that runs `prisma migrate deploy` on boot.

## Environment Variables

Copy the example templates and fill in your values before starting the app:

```bash
cp backend/.env.example backend/.env
# Optional (only needed when deploying frontend separately from backend):
cp frontend/.env.example frontend/.env
```

### Backend (`backend/.env`)

```env
PORT=5001
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/pern_chat?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
CLIENT_URL="http://localhost:5173"
```

- `DATABASE_URL`: PostgreSQL connection string (matches `docker-compose.yml` by default).
- `JWT_SECRET`: Generate a strong random secret (e.g., `openssl rand -base64 32`).
- `CLIENT_URL`: Comma-separated allowed frontend origin(s) for CORS and Socket.IO.

### Frontend (`frontend/.env`, required only for split production deployments)

```env
VITE_API_URL="https://your-backend-host.onrender.com"
VITE_SOCKET_URL="https://your-backend-host.onrender.com"
```

- Leave unset in local dev to use the Vite `/api` proxy automatically.

## Local Development

```bash
# 1. Start PostgreSQL
docker compose up -d

# 2. Install workspace dependencies (using committed pnpm-lock.yaml)
pnpm install --frozen-lockfile

# 3. Apply Prisma SQL migrations & generate client
pnpm --filter backend db:migrate:deploy
pnpm --filter backend db:generate

# 4. Run backend and frontend in separate terminals
pnpm dev:backend
pnpm dev:frontend
```

To create a new migration after editing `backend/prisma/schema.prisma`:

```bash
pnpm --filter backend db:migrate -- --name describe_your_change
```

## Deployment

- **Frontend (Vercel):** Import the repository in Vercel, set the **Root Directory** to `frontend`, and configure `VITE_API_URL` and `VITE_SOCKET_URL` pointing to your hosted backend. `frontend/vercel.json` handles SPA rewrites and security headers.
- **Backend (Render / Railway / Fly.io):** Deploy using `backend/Dockerfile` with `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, and `CLIENT_URL` set to your Vercel frontend origin.

## Documentation

- [Zustand State Management Guide](./docs/zustand-state-management.md)
