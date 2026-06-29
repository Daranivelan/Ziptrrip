const API_BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export function fetchTodos() {
  return request("/todos");
}

export function fetchTodo(id) {
  return request(`/todos/${id}`);
}

export function createTodo(data) {
  return request("/todos", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateTodo(id, data) {
  return request(`/todos/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteTodo(id) {
  return request(`/todos/${id}`, { method: "DELETE" });
}
