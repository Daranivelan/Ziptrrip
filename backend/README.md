# Ziptrrip Todo Backend

Express.js REST API with file-based JSON storage for todos.

## Features

- **CRUD endpoints** for todos
- **File persistence** — data stored in `data/todos.json`
- **CORS enabled** for local frontend development
- **Validation** — title required; valid `dueDate` or null; 404 for missing todos

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | List all todos |
| GET | `/api/todos/:id` | Get one todo by ID |
| POST | `/api/todos` | Create a todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Todo object

```json
{
  "id": "uuid",
  "title": "string (required)",
  "description": "string",
  "priority": "low | medium | high",
  "completed": false,
  "dueDate": "ISO timestamp or null",
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

`dueDate` is optional. Pass a valid date string on create/update, or `null`/empty string to clear it.

### Create example

```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"2% organic","priority":"high","dueDate":"2026-07-15"}'
```

## Setup & run

```bash
cd backend
npm install
npm run dev
```

Server runs at **http://localhost:3001**.

## Project structure

```
backend/
├── data/           # todos.json (created at runtime)
├── src/
│   ├── server.js   # Express app & routes
│   └── storage.js  # File read/write helpers
└── package.json
```
