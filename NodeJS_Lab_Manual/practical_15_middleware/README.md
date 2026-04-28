# Practical 15 – Custom Express Middleware

## Objective
Implement middleware for logging, validation, and route protection.

## Setup
```bash
npm install
node app.js
```

## Middleware Summary
| File | Purpose |
|------|---------|
| `logger.js` | Logs every request with timestamp |
| `validateInput.js` | Validates POST body fields |
| `auth.js` | Protects routes via x-auth-token header |

## Test Routes
| Route | Method | Header Needed | Notes |
|-------|--------|---------------|-------|
| `/` | GET | — | Public |
| `/register` | POST | — | Body: `{name, email}` |
| `/dashboard` | GET | `x-auth-token: secret-token-123` | Protected |

## Expected Learning
Middleware chain, `next()` function, route protection.
