# Practical 18 – JWT Based Authorization

## Objective
Add role-based authorization to JWT-protected routes.

## Setup
```bash
npm install
node app.js
```

## Roles
- **admin** — can delete records, view all users
- **user** — can only view own records

## API Endpoints
| Method | Route | Role | Description |
|--------|-------|------|-------------|
| POST | `/signup` | — | Register with `role: admin/user` |
| POST | `/login` | — | Get JWT with role embedded |
| GET | `/my-records` | user + admin | Own records |
| DELETE | `/students/:id` | admin only | Delete student |
| GET | `/admin/users` | admin only | All users |

## Test Flow
1. Signup as admin: `{ "username": "riya", "password": "123", "role": "admin" }`
2. Signup as user: `{ "username": "arjun", "password": "123", "role": "user" }`
3. Login as each and test all routes with their tokens

## Expected Learning
JWT payload with roles, `isAdmin` and `isUser` middleware, role-based access control.
