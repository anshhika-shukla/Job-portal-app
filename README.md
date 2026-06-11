# Job Portal

Full-stack Job Portal built with React + Vite (frontend), Node.js + Express (backend), MongoDB, and JWT authentication.

Quick start

1. Start backend

```bash
cd server
npm install
cp .env.example .env
# edit .env with your values
npm run dev
```

2. Start frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

APIs
- Auth: `POST /api/auth/register`, `POST /api/auth/login`
- Jobs CRUD: `GET /api/jobs`, `POST /api/jobs`, `PUT /api/jobs/:id`, `DELETE /api/jobs/:id`
- Apply: `POST /api/jobs/:id/apply`

Notes
- Recruiter users can create/edit/delete jobs (role: `recruiter`).
- Candidate users can browse and apply for jobs (role: `candidate`).
