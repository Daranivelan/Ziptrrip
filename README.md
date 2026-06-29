# Ziptrrip Developer Assignment

Solutions for the Ziptrrip technical assessment: five coding/CSS questions and a full-stack todo application.

## Repository structure

```
├── challenge-1/          # Tech questions (JS + CSS)
├── backend/              # Express CRUD API
├── frontend/             # Multi-page React app
└── README.md             # This file
```

## Challenge 1 — Tech questions

See [challenge-1/README.md](./challenge-1/README.md).

| Question | Topic | Location |
|----------|-------|----------|
| 1 | Number pattern (5 approaches) | `challenge-1/question-1-pattern.js` |
| 2 | Reverse string (6 approaches) | `challenge-1/question-2-reverse-string.js` |
| 3 | Remove duplicates (5 approaches) | `challenge-1/question-3-remove-duplicates.js` |
| 4 | CSS selector analysis | `challenge-1/question-4-css-selectors.md` |
| 5 | Three-box layout (3 approaches) | `challenge-1/question-5-layout/` |

Run JS solutions:
```bash
node challenge-1/question-1-pattern.js 4
node challenge-1/question-2-reverse-string.js
node challenge-1/question-3-remove-duplicates.js
```

## Challenge 2 — Todo application

### Backend (Express + file storage)

See [backend/README.md](./backend/README.md).

```bash
cd backend && npm install && npm run dev
```

Runs at http://localhost:3001

### Frontend (multi-page React)

See [frontend/README.md](./frontend/README.md).

```bash
cd frontend && npm install && npm run dev
```

Runs at http://localhost:5173

### Documented features

**Backend**
- CRUD REST API for todos
- JSON file persistence
- Input validation and error responses
- Optional `dueDate` field on create/update

**Frontend — List page**
- Create, read, update, delete todos
- Filter by all / active / completed
- Priority levels (low, medium, high)
- Optional due dates on create
- Search by title, description, or priority
- Overdue highlighting and overdue count in stats
- Navigate to detail page via query param

**Frontend — Detail page**
- Load todo by `?id=` query parameter
- View and edit all todo fields (including due date)
- Overdue highlighting when past due
- Toggle completion, delete with redirect

## Quick start (both services)

Terminal 1:
```bash
cd backend && npm install && npm run dev
```

Terminal 2:
```bash
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 in your browser.

## Tech stack

- **Challenge 1:** Node.js (vanilla JavaScript), HTML/CSS
- **Backend:** Node.js, Express, UUID, file-based JSON storage
- **Frontend:** React 19, Vite (multi-page setup)
