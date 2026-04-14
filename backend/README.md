# Backend (Express + SQLite)

This backend mirrors the core Supabase tables used by your UI (`profiles`, `posts`, `post_likes`, `jobs`, `job_applications`) but runs locally with SQLite and JWT auth.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run db:init
npm run db:seed
npm run dev
```

Server will start on `http://localhost:8080`.

## Demo accounts (after seed)

- `recruiter@example.com` / `Password123!`
- `user@example.com` / `Password123!`

## API quick test

```bash
# login
curl -s http://localhost:8080/auth/login \
  -H "content-type: application/json" \
  -d '{"email":"recruiter@example.com","password":"Password123!"}'
```

