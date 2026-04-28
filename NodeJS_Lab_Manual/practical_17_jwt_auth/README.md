# Practical 17 – Authentication Using JWT

## Objective
Implement token-based authentication using JSON Web Tokens.

## Setup
```bash
npm install
node app.js
```

## Flow
```
Signup → Login → Receive JWT Token → Send token in header → Access protected routes
```

## API Endpoints
| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/signup` | No | Register |
| POST | `/login` | No | Get JWT token |
| GET | `/dashboard` | Bearer Token | Protected |
| GET | `/profile` | Bearer Token | Protected |

## How to Use Token (Postman)
1. Login → Copy the token from response
2. In protected routes → Headers tab → `Authorization: Bearer <token>`

## Expected Learning
Stateless JWT authentication — token generation, verification, protected routes.
