// API Client abstraction layer for FastAPI integration
// This file provides a clean interface for API calls

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
  body?: unknown;
};

async function getToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("todo_token");
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const token = await getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// Example API service structure (ready for FastAPI)
export const api = {
  // Auth endpoints
  auth: {
    signup: (data: { username: string; email: string; password: string }) =>
      apiRequest("/api/auth/signup", { method: "POST", body: data }),
    login: (data: { email: string; password: string }) =>
      apiRequest("/api/auth/login", { method: "POST", body: data }),
    logout: () => apiRequest("/api/auth/logout", { method: "POST" }),
    getCurrentUser: () => apiRequest("/api/auth/me"),
  },

  // Todo endpoints
  todos: {
    getAll: (userId: string) => apiRequest(`/api/users/${userId}/todos`),
    getById: (userId: string, todoId: string) =>
      apiRequest(`/api/users/${userId}/todos/${todoId}`),
    create: (userId: string, data: unknown) =>
      apiRequest(`/api/users/${userId}/todos`, { method: "POST", body: data }),
    update: (userId: string, todoId: string, data: unknown) =>
      apiRequest(`/api/users/${userId}/todos/${todoId}`, { method: "PUT", body: data }),
    delete: (userId: string, todoId: string) =>
      apiRequest(`/api/users/${userId}/todos/${todoId}`, { method: "DELETE" }),
  },

  // Category endpoints
  categories: {
    getAll: (userId: string) => apiRequest(`/api/users/${userId}/categories`),
    create: (userId: string, data: { name: string }) =>
      apiRequest(`/api/users/${userId}/categories`, { method: "POST", body: data }),
    update: (userId: string, categoryId: string, data: { name: string }) =>
      apiRequest(`/api/users/${userId}/categories/${categoryId}`, {
        method: "PUT",
        body: data,
      }),
    delete: (userId: string, categoryId: string) =>
      apiRequest(`/api/users/${userId}/categories/${categoryId}`, { method: "DELETE" }),
  },
};

