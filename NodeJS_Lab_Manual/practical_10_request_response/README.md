# Practical 10 – Understanding HTTP Request and Response Cycle

## Objective
Explore method, URL, headers, and query strings.

## Scenario
Mohit builds a debugging server that prints all incoming request details.

## Files
- `debug_server.js` — prints all request info

## How to Run
```bash
node debug_server.js
```

## Testing with Postman
| Request | URL | Expected Response |
|---------|-----|-------------------|
| GET | `http://localhost:3000?name=Mohit` | 200 + query params |
| POST | `http://localhost:3000` (with body) | 201 + body echoed |

## Expected Learning
GET vs POST request handling, headers inspection.
