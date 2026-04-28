# Practical 9 – Managing Port Numbers in Node Servers

## Objective
Understand the importance of ports and manage them dynamically.

## Scenario
Mohit runs multiple backend tools on the same laptop and learns to manage ports via env variables.

## Files
- `server_3000.js` — hardcoded port 3000
- `server_env.js` — port via `process.env.PORT`

## How to Run
```bash
# Run on default port 5000
node server_env.js

# Run on custom port
PORT=4000 node server_env.js   # Linux/Mac
set PORT=4000 && node server_env.js   # Windows
```

## Port Conflict Demo
```bash
# Open two terminals — run server_env.js twice on same port
# Second one will throw: Error: listen EADDRINUSE :::5000
```

## Expected Learning
How ports are managed in backend engineering using environment variables.
