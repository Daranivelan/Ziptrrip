import { useEffect, useMemo, useState } from "react";
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  updateTodo,
} from "../../api.js";
import { formatDate, formatDueDate, isOverdue } from "../../utils/dates.js";

const FILTERS = ["all", "active", "completed"];

function PriorityBadge({ priority }) {
  return <span className={`priority priority-${priority}`}>{priority}</span>;
}

function DueDateBadge({ todo }) {
  if (!todo.dueDate) return null;
  const overdue = isOverdue(todo);
  return (
    <span className={`due-badge ${overdue ? "overdue" : ""}`}>
      {overdue ? "Overdue · " : "Due "}
      {formatDueDate(todo.dueDate)}
    </span>
  );
}

export default function TodoListPage() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function loadTodos() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  const filteredTodos = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return todos
      .filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
      })
      .filter((t) => {
        if (!normalizedSearch) return true;
        return (
          t.title.toLowerCase().includes(normalizedSearch) ||
          t.description.toLowerCase().includes(normalizedSearch) ||
          t.priority.toLowerCase().includes(normalizedSearch)
        );
      });
  }, [todos, filter, search]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;
  const overdueCount = todos.filter((t) => isOverdue(t)).length;
  const hasSearch = search.trim().length > 0;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    setError("");
    try {
      const created = await createTodo({
        title,
        description,
        priority,
        dueDate: dueDate || null,
      });
      setTodos((prev) => [...prev, created]);
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleComplete(todo) {
    setError("");
    try {
      const updated = await updateTodo(todo.id, {
        completed: !todo.completed,
      });
      setTodos((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="page-header">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">Z</span>
          <div>
            <h1>Ziptrrip Todos</h1>
            <p>Stay organized, one task at a time</p>
          </div>
        </div>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <h2 className="card-title">New task</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add optional details..."
            />
          </div>
          <div className="form-inline">
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-row" style={{ marginBottom: 0 }}>
              <label htmlFor="due-date">Due date</label>
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <button className="btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Adding…" : "+ Add task"}
            </button>
          </div>
        </form>
      </div>

      <div className="search-panel">
        <label className="search-bar" htmlFor="search">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks by title, description, or priority..."
            autoComplete="off"
          />
          {hasSearch && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </label>
        {hasSearch && (
          <p className="search-hint">
            {filteredTodos.length} result{filteredTodos.length === 1 ? "" : "s"} for &ldquo;{search.trim()}&rdquo;
          </p>
        )}
      </div>

      <div className="toolbar">
        <div className="stats">
          <span className="stat-chip">
            <strong>{activeCount}</strong> active
          </span>
          <span className="stat-chip">
            <strong>{completedCount}</strong> done
          </span>
          {overdueCount > 0 && (
            <span className="stat-chip stat-chip-overdue">
              <strong>{overdueCount}</strong> overdue
            </span>
          )}
          <span className="stat-chip">
            <strong>{todos.length}</strong> total
          </span>
        </div>
        <div className="filters" role="tablist" aria-label="Filter todos">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner" aria-hidden="true" />
          <span>Loading your tasks…</span>
        </div>
      ) : filteredTodos.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-icon" aria-hidden="true">✓</div>
          <p>
            {hasSearch
              ? `No tasks match "${search.trim()}".`
              : filter === "all"
                ? "No tasks yet. Add one above to get started."
                : `No ${filter} tasks right now.`}
          </p>
        </div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item priority-${todo.priority} ${todo.completed ? "completed" : ""} ${isOverdue(todo) ? "overdue" : ""}`}
            >
              <label className="todo-check">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo)}
                  aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
                />
                <span className="todo-check-box" />
              </label>
              <div className="todo-content">
                <p className="todo-title">{todo.title}</p>
                {todo.description && (
                  <p className="todo-desc">{todo.description}</p>
                )}
                <div className="todo-meta">
                  <PriorityBadge priority={todo.priority} />
                  <DueDateBadge todo={todo} />
                  <span>Added {formatDate(todo.createdAt)}</span>
                </div>
              </div>
              <div className="todo-actions">
                <a
                  className="btn-ghost"
                  href={`/todo.html?id=${todo.id}`}
                >
                  Open
                </a>
                <button
                  type="button"
                  className="btn-danger btn-icon"
                  onClick={() => handleDelete(todo.id)}
                  aria-label={`Delete "${todo.title}"`}
                  title="Delete"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
