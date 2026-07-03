# Student Task Manager

A full-stack task management app: React (Vite) frontend, Node/Express backend, with
an in-memory store by default and optional MongoDB persistence.

## Project structure

```
student-task-manager/
├── backend/     Express API (tasks + optional auth)
└── frontend/    React (Vite) UI
```

## Features

- Add, edit, complete/uncomplete, and delete tasks (title, description, priority, due date)
- Filter by All / Pending / Completed, sort by newest / priority / due date
- Responsive UI (mobile and desktop)
- Runs instantly with an in-memory store, or persists to MongoDB Atlas
- Optional stretch: JWT signup/login scaffolding for per-user tasks

## Quick start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The API starts at `http://localhost:5000`. By default `USE_MONGO=false`, so tasks are
stored in memory and reset when the server restarts — good for fast local development.

To persist to MongoDB Atlas instead:
1. Create a free cluster at mongodb.com/atlas and get its connection string.
2. In `backend/.env`, set `USE_MONGO=true` and `MONGO_URI=<your connection string>`.
3. Restart the server.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app opens at `http://localhost:5173` and talks to the API at the URL set in
`frontend/.env` (`VITE_API_BASE_URL`, defaults to `http://localhost:5000/api`).

## API endpoints

| Method | Path              | Description                                  |
|--------|-------------------|-----------------------------------------------|
| GET    | /api/tasks        | List tasks (`?status=pending|completed&sortBy=priority|dueDate`) |
| GET    | /api/tasks/:id    | Get a single task                            |
| POST   | /api/tasks        | Create a task                                |
| PUT    | /api/tasks/:id    | Update a task                                |
| DELETE | /api/tasks/:id    | Delete a task                                |
| POST   | /api/auth/signup  | Create a user (optional, requires MongoDB)   |
| POST   | /api/auth/login   | Log in, returns a JWT (optional)             |

## Enabling optional auth

The auth routes and controller are already built. To require login on task routes:

1. Set `USE_MONGO=true` and add a `JWT_SECRET` in `backend/.env`.
2. In `backend/src/routes/tasks.js`, uncomment the `requireAuth` import and `router.use(requireAuth)` line.
3. On the frontend, add a login screen that stores the returned JWT and sends it as
   `Authorization: Bearer <token>` on requests (an axios interceptor in `src/api.js` is a good place for this).

## Deployment checklist

- [ ] Push `frontend/` and `backend/` to a GitHub repo (this structure, or split into two repos).
- [ ] Deploy `frontend/` to Vercel — build command `npm run build`, output directory `dist`.
- [ ] Deploy `backend/` to Render or Heroku — set env vars `MONGO_URI`, `USE_MONGO=true`, `PORT`.
- [ ] Update `VITE_API_BASE_URL` in the deployed frontend's environment settings to point at the deployed backend URL.

## Tech stack

- Frontend: React (Vite), Axios
- Backend: Node.js, Express
- Database: MongoDB Atlas (via Mongoose) or in-memory store
- Auth (optional): JWT + bcrypt
