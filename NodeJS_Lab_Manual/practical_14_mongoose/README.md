# Practical 14 – Interacting with MongoDB Using Mongoose

## Objective
Integrate Express app with MongoDB using Mongoose ODM.

## Setup
```bash
npm install
node app.js
```

## API Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/books` | Add a new book |
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get one book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

## Sample POST Body
```json
{
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt",
  "genre": "Programming",
  "year": 1999
}
```

## Expected Learning
Using Mongoose schemas and models for clean MongoDB interaction.
