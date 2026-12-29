# CSE343 Lab 10 — Docker, Railway Deployment & GitHub Actions CI/CD

Full-stack **Course Management Hub** built on top of the CSE343 Lab 9 Course Management API:

- **Backend (`/server`)**: Node.js + Express + Mongoose, listening on `process.env.PORT` (`0.0.0.0`) with `/api/health` and `/api/courses` CRUD routes, containerized with `server/Dockerfile`.
- **Database**: MongoDB (via `compose.yaml` locally and Railway MongoDB in production via `MONGO_URI`).
- **Frontend (`/client` — Bonus)**: React + Vite app reading `VITE_API_URL`, containerized with a multi-stage Node + Caddy `client/Dockerfile`.
- **CI/CD (`.github/workflows/ci.yml`)**: GitHub Actions runs `npm ci`, `npm test` (Jest + Supertest), and Docker image build checks on every push/PR to `main`.

## Local Docker Commands

```bash
# Task 1: Build and run backend image
cd server
docker build -t course-api .
docker run --env-file .env -p 5000:5000 course-api

# Task 2: Run backend + MongoDB + frontend with Docker Compose
docker compose up --build
```
