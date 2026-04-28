# Practical 16 – Session Based Authentication Using Bcrypt

## Objective
Implement secure login using sessions and bcrypt password hashing.

## Setup
```bash
npm install
node app.js
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/signup` | Register a user |
| POST | `/login` | Login and start session |
| GET | `/dashboard` | Protected — needs active session |
| POST | `/logout` | Destroy session |

## Sample Test Flow (Postman)
1. **POST /signup** → `{ "username": "riya", "password": "password123" }`
2. **POST /login** → `{ "username": "riya", "password": "password123" }`
3. **GET /dashboard** → Should return dashboard (session active)
4. **POST /logout** → Destroys session
5. **GET /dashboard** → 401 Unauthorized

## Expected Learning
Bcrypt hashing, express-session, persistent login, protected routes.
