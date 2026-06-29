# Ziptrrip Todo Frontend

Multi-page React application (not a single-page app). Each page is a separate HTML entry with its own bundle.

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Todo list | `http://localhost:5173/` | Main todos page (`index.html`) |
| Todo detail | `http://localhost:5173/todo.html?id=<uuid>` | Single todo view (`todo.html`) |

Navigation between pages uses full page loads (`<a href>`), not client-side routing.

## Features

### List page (`/`)
- View all todos
- Add new todo (title, description, priority, optional due date)
- Mark todo complete/incomplete (checkbox)
- Delete todo
- Filter: All / Active / Completed
- **Search** by title, description, or priority (live results count, clear button)
- **Overdue highlighting** — tasks past due date (not completed) show red styling and badge
- Stats: active, done, overdue (when applicable), and total
- Link to detail page per todo

### Detail page (`/todo.html?id=...`)
- Read todo by query parameter `id`
- View title, description, priority, due date, status, timestamps, ID
- Edit todo inline (including due date)
- **Overdue highlighting** on card and due date field when applicable
- Toggle complete/incomplete
- Delete todo (redirects to list)
- Back link to list

## Setup & run

Start the backend first (port 3001), then:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Vite proxies `/api` requests to the backend.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
frontend/
├── index.html              # List page entry
├── todo.html               # Detail page entry
├── vite.config.js          # Multi-page build config
└── src/
    ├── api.js              # API client
    ├── styles.css
    ├── utils/
    │   └── dates.js        # Due date helpers (isOverdue, formatDueDate)
    └── pages/
        ├── list/           # Todo list page
        └── detail/         # Todo detail page
```
