# Practical 21 – Final Application Deployment Using Mongo Store

## Objective
Deploy a complete secured CRUD application with session persistence in MongoDB.

## Features
- ✅ Session stored in MongoDB via `connect-mongo`
- ✅ Security: Helmet + XSS-Clean + Mongo-Sanitize
- ✅ Static file serving
- ✅ Role-based access (admin/user)
- ✅ Full CRUD on students
- ✅ Environment variables via `.env`

## Setup
```bash
npm install
cp .env.example .env   # Edit with your values
node app.js
```

## API Overview
| Method | Route | Auth | Notes |
|--------|-------|------|-------|
| POST | `/auth/signup` | — | Register |
| POST | `/auth/login` | — | Login |
| POST | `/auth/logout` | — | Logout |
| GET | `/api/students` | login | List all |
| POST | `/api/students` | admin | Add student |
| PUT | `/api/students/:id` | admin | Update |
| DELETE | `/api/students/:id` | admin | Delete |
| GET | `/health` | — | Health check |

## Deploy to Render
1. Push this folder to GitHub
2. Go to https://render.com → New Web Service
3. Connect your repo
4. Set environment variables: `MONGO_URI`, `SESSION_SECRET`, `PORT`
5. Build command: `npm install`
6. Start command: `node app.js`

## Expected Learning
Production-grade deployment with session persistence, static files, env config.
