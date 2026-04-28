# Practical 19 – Mitigating Common Security Issues

## Objective
Understand and mitigate XSS and MongoDB Injection attacks.

## Setup
```bash
npm install
node app.js
```

## Security Packages Used
| Package | Protects Against |
|---------|-----------------|
| `helmet` | Insecure HTTP headers |
| `xss-clean` | Cross-Site Scripting (XSS) |
| `express-mongo-sanitize` | MongoDB operator injection (`$gt`, `$where`) |

## Attack Demos

### XSS Attack (without protection)
```
POST /students
Body: { "name": "<script>alert('XSS')</script>", "email": "test@test.com" }
```
With `xss-clean`: script tags are stripped before saving.

### MongoDB Injection (without protection)
```
GET /students/search?email[$gt]=
```
This would match ALL users! With `mongoSanitize`: `$gt` is stripped, query fails safely.

## Expected Learning
Sanitizing payload before storing to DB, security middleware chain.
