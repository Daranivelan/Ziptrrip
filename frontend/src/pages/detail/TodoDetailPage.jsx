import { useEffect, useState } from "react";
import { deleteTodo, fetchTodo, updateTodo } from "../../api.js";
import { formatDueDate, isOverdue } from "../../utils/dates.js";

function getTodoIdFromQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function PriorityBadge({ priority }) {
  return <span className={`priority priority-${priority}`}>{priority}</span>;
}

function StatusBadge({ completed }) {
  return (
    <span className={`status-badge ${completed ? "done" : "active"}`}>
      <span className="status-dot" />
      {completed ? "Completed" : "Active"}
    </span>
  );
}

function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function TodoDetailPage() {
  const todoId = getTodoIdFromQuery();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!todoId) {
      setError("Missing todo id in query string (?id=...)");
      setLoading(false);
      return;
    }

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await fetchTodo(todoId);
        setTodo(data);
        setTitle(data.title);
        setDescription(data.description);
        setPriority(data.priority);
        setDueDate(data.dueDate ? data.dueDate.slice(0, 10) : "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [todoId]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const updated = await updateTodo(todoId, {
        title,
        description,
        priority,
        dueDate: dueDate || null,
      });
      setTodo(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleComplete() {
    setError("");
    try {
      const updated = await updateTodo(todo.id, {
        completed: !todo.completed,
      });
      setTodo(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this todo?")) return;
    setError("");
    try {
      await deleteTodo(todo.id);
      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <a className="nav-link" href="/">
        ← Back to list
      </a>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="spinner" aria-hidden="true" />
          <span>Loading task…</span>
        </div>
      ) : !todo ? (
        <div className="card empty-state">
          <div className="empty-icon" aria-hidden="true">?</div>
          <p>Todo not found.</p>
        </div>
      ) : (
        <div className={`card ${isOverdue(todo) ? "card-overdue" : ""}`}>
          {editing ? (
            <>
              <h2 className="card-title">Edit task</h2>
              <form onSubmit={handleSave}>
                <div className="form-row">
                  <label htmlFor="edit-title">Title</label>
                  <input
                    id="edit-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="form-row">
                  <label htmlFor="edit-description">Description</label>
                  <textarea
                    id="edit-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <label htmlFor="edit-priority">Priority</label>
                  <select
                    id="edit-priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-row">
                  <label htmlFor="edit-due-date">Due date</label>
                  <input
                    id="edit-due-date"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
                <div className="form-actions">
                  <button className="btn-primary" type="submit" disabled={saving}>
                    {saving ? "Saving…" : "Save changes"}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setEditing(false);
                      setTitle(todo.title);
                      setDescription(todo.description);
                      setPriority(todo.priority);
                      setDueDate(todo.dueDate ? todo.dueDate.slice(0, 10) : "");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="detail-header">
                <h1 className={`detail-title ${todo.completed ? "completed" : ""}`}>
                  {todo.title}
                </h1>
                <StatusBadge completed={todo.completed} />
              </div>

              <div className="detail-grid">
                <div className="detail-field full-width">
                  <div className="detail-label">Description</div>
                  <div className="detail-value">
                    {todo.description || "No description provided."}
                  </div>
                </div>
                <div className="detail-field">
                  <div className="detail-label">Priority</div>
                  <div className="detail-value">
                    <PriorityBadge priority={todo.priority} />
                  </div>
                </div>
                <div className="detail-field">
                  <div className="detail-label">Status</div>
                  <div className="detail-value">
                    {todo.completed ? "Completed" : "Active"}
                  </div>
                </div>
                <div className="detail-field">
                  <div className="detail-label">Created</div>
                  <div className="detail-value">
                    {formatDateTime(todo.createdAt)}
                  </div>
                </div>
                <div className="detail-field">
                  <div className="detail-label">Last updated</div>
                  <div className="detail-value">
                    {formatDateTime(todo.updatedAt)}
                  </div>
                </div>
                <div className={`detail-field ${isOverdue(todo) ? "overdue" : ""}`}>
                  <div className="detail-label">Due date</div>
                  <div className="detail-value">
                    {todo.dueDate ? (
                      <>
                        {isOverdue(todo) && (
                          <span className="due-badge overdue">Overdue</span>
                        )}{" "}
                        {formatDueDate(todo.dueDate)}
                      </>
                    ) : (
                      "No due date"
                    )}
                  </div>
                </div>
                <div className="detail-field full-width">
                  <div className="detail-label">ID</div>
                  <div className="detail-value mono">{todo.id}</div>
                </div>
              </div>

              <div className="detail-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setEditing(true)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={toggleComplete}
                >
                  Mark {todo.completed ? "incomplete" : "complete"}
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
