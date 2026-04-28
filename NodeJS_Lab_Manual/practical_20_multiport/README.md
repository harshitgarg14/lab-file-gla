# Practical 20 – Multi-port Deployment

## Objective
Deploy multiple Node servers safely on different ports.

## Scenario
Riya deploys one HTTP microservice and one Express application on separate ports.

## Setup
```bash
npm install
```

## Run Both Servers (separate terminals)

**Terminal 1 — Microservice (port 4000)**
```bash
MICRO_PORT=4000 node microservice.js   # Linux/Mac
set MICRO_PORT=4000 && node microservice.js   # Windows
```

**Terminal 2 — Express App (port 5000)**
```bash
APP_PORT=5000 node express_app.js   # Linux/Mac
set APP_PORT=5000 && node express_app.js   # Windows
```

## Using PM2 (Production)
```bash
npm install -g pm2
pm2 start microservice.js --name micro -- --env MICRO_PORT=4000
pm2 start express_app.js --name app -- --env APP_PORT=5000
pm2 list
pm2 logs
pm2 stop all
```

## Using Nodemon (Development)
```bash
npm install -g nodemon
nodemon express_app.js
```

## Expected Learning
Multi-port management, environment variables, PM2, nodemon.
