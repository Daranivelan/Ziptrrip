import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import { readTodos, writeTodos } from "./storage.js";

const app = express();
const PORT = process.env.PORT || 3001;

function normalizeDueDate(value) {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  if (typeof value !== "string") return "INVALID";
  const trimmed = value.trim();
  if (!trimmed) return null;
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return "INVALID";
  return parsed.toISOString();
}

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/todos", async (_req, res, next) => {
  try {
    const todos = await readTodos();
    res.json(todos);
  } catch (err) {
    next(err);
  }
});

app.get("/api/todos/:id", async (req, res, next) => {
  try {
    const todos = await readTodos();
    const todo = todos.find((t) => t.id === req.params.id);
    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

app.post("/api/todos", async (req, res, next) => {
  try {
    const { title, description = "", priority = "medium", dueDate } = req.body;
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    const normalizedDueDate = normalizeDueDate(dueDate);
    if (normalizedDueDate === "INVALID") {
      return res
        .status(400)
        .json({ error: "dueDate must be a valid date string or empty" });
    }

    const todos = await readTodos();
    const now = new Date().toISOString();
    const todo = {
      id: uuidv4(),
      title: title.trim(),
      description: String(description).trim(),
      priority,
      completed: false,
      dueDate: normalizedDueDate ?? null,
      createdAt: now,
      updatedAt: now,
    };

    todos.push(todo);
    await writeTodos(todos);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

app.put("/api/todos/:id", async (req, res, next) => {
  try {
    const todos = await readTodos();
    const index = todos.findIndex((t) => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Todo not found" });
    }

    const existing = todos[index];
    const { title, description, priority, completed, dueDate } = req.body;
    const normalizedDueDate = normalizeDueDate(dueDate);
    if (normalizedDueDate === "INVALID") {
      return res
        .status(400)
        .json({ error: "dueDate must be a valid date string or empty" });
    }

    const updated = {
      ...existing,
      title: title !== undefined ? String(title).trim() : existing.title,
      description:
        description !== undefined
          ? String(description).trim()
          : existing.description,
      priority: priority !== undefined ? priority : existing.priority,
      completed: completed !== undefined ? Boolean(completed) : existing.completed,
      dueDate: normalizedDueDate !== undefined ? normalizedDueDate : existing.dueDate ?? null,
      updatedAt: new Date().toISOString(),
    };

    if (!updated.title) {
      return res.status(400).json({ error: "Title cannot be empty" });
    }

    todos[index] = updated;
    await writeTodos(todos);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete("/api/todos/:id", async (req, res, next) => {
  try {
    const todos = await readTodos();
    const index = todos.findIndex((t) => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Todo not found" });
    }

    const [removed] = todos.splice(index, 1);
    await writeTodos(todos);
    res.json(removed);
  } catch (err) {
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Todo API running at http://localhost:${PORT}`);
});
