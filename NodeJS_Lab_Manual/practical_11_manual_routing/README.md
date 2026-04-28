# Practical 11 – Manual Routing Using HTTP Module

## Objective
Implement custom routing without Express.

## Scenario
Mohit builds a mini routing engine using switch-case to understand how frameworks work internally.

## Files
- `router.js` — routes: `/`, `/home`, `/login`, `/data`, `/about`

## How to Run
```bash
node router.js
```

## Available Routes
| Route | Response |
|-------|----------|
| `/` or `/home` | HTML Home page |
| `/login` | HTML Login form |
| `/data` | JSON student data |
| `/about` | HTML About page |
| anything else | 404 HTML |

## Expected Learning
How frameworks like Express internally manage routing.
