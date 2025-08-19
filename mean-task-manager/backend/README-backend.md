# Task Manager Backend (Express + MongoDB)

## Setup
1. `cd backend`
2. `cp .env.example .env` and fill `MONGO_URI`, `JWT_SECRET`, `PORT` (optional)
3. `npm install`
4. `npm run dev`

## API
- `POST /api/auth/register` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/auth/me` (Bearer token)
- `PUT /api/auth/me` (Bearer, { name?, password? })
- `GET /api/tasks?status=todo|in-progress|done` (Bearer)
- `POST /api/tasks` (Bearer, { title, description?, status?, priority?, dueDate? })
- `PUT /api/tasks/:id` (Bearer, any fields)
- `DELETE /api/tasks/:id` (Bearer)
