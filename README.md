# NCR Security Operations Platform

Real-time guard management and monitoring system for NCR Security.

## What is built

- Next.js admin dashboard with live-sync UI state
- Guard registry with search, profile fields, documents, and status
- Assignment and shift board
- Alert and webhook event panels
- API route skeletons for dashboard, guards, assignments, webhooks, and health checks
- PostgreSQL-ready Prisma schema for users, roles, guards, documents, jobs, attendance, alerts, webhooks, audit logs, and sessions
- Docker Compose setup for app plus PostgreSQL

## Tech stack

- Frontend: Next.js, React, TailwindCSS, lucide-react
- Backend: Next.js API routes now, ready to split into Express/NestJS later if needed
- Database: PostgreSQL with Prisma
- Auth foundation: RBAC permission map and Prisma user/session models
- Real-time direction: Socket.IO-ready dependency, with dashboard polling/state stub in this first pass

## Local setup

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

Open `http://localhost:3000`.

## Database setup

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Run migrations:

```bash
npm run prisma:migrate
```

## API documentation

See `docs/API.md`.

## Next build milestones

1. Replace seed data with Prisma repositories and migrations.
2. Add NextAuth credentials login, password reset, session logging, and protected route middleware.
3. Add Socket.IO server for job, attendance, alert, and webhook event broadcasting.
4. Build CRUD pages for guards, assignments, attendance overrides, staff users, permissions, and webhook settings.
5. Add queue worker for webhook retries using BullMQ/Redis or a managed queue.
6. Add reports with PDF/Excel export.
