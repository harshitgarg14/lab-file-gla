# Practical 8 – Establishing Server Using HTTP Module

## Objective
Create a pure Node.js HTTP server without Express.

## Scenario
Mohit's internship forbids Express for a microservice. He uses the `http` module directly.

## Files
- `http_server.js` — HTTP server on port 8080

## How to Run
```bash
node http_server.js
```

## Testing
- Browser: `http://localhost:8080`
- Postman: GET `http://localhost:8080`

## Expected Output
```
✅ Server running at http://localhost:8080
[2024-01-01T10:00:00.000Z] GET /
```

## Expected Learning
Understanding how Node.js establishes a server using the core `http` module.
