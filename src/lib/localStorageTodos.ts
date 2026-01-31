import type { Todo } from "./types";

export function getTodos(userId: string): Todo[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(key(userId));
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

function saveTodos(userId: string, todos: Todo[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key(userId), JSON.stringify(todos));
}

function key(userId: string) {
  return `todo_items_${userId}`;
}

export function createTodo(userId: string, data: Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">): Todo {
  const todos = getTodos(userId);
  const now = new Date().toISOString();
  const todo: Todo = {
    ...data,
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    userId,
    createdAt: now,
    updatedAt: now,
  };
  todos.push(todo);
  saveTodos(userId, todos);
  return todo;
}

export function updateTodo(userId: string, id: string, patch: Partial<Omit<Todo, "id" | "userId" | "createdAt">>): Todo | null {
  const todos = getTodos(userId);
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const updated: Todo = {
    ...todos[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  todos[idx] = updated;
  saveTodos(userId, todos);
  return updated;
}

export function deleteTodo(userId: string, id: string) {
  const todos = getTodos(userId).filter((t) => t.id !== id);
  saveTodos(userId, todos);
}

export function toggleComplete(userId: string, id: string): Todo | null {
  const todos = getTodos(userId);
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const updated: Todo = {
    ...todos[idx],
    completed: !todos[idx].completed,
    updatedAt: new Date().toISOString(),
  };
  todos[idx] = updated;
  saveTodos(userId, todos);
  return updated;
}


