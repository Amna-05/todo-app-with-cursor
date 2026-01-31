import type { Todo } from "./types";
import { createTodo, deleteTodo, getTodos, toggleComplete, updateTodo } from "./localStorageTodos";

export const todoService = {
  getTodos(userId: string): Todo[] {
    return getTodos(userId);
  },
  createTodo(
    userId: string,
    data: Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">
  ): Todo {
    return createTodo(userId, data);
  },
  updateTodo(
    userId: string,
    id: string,
    patch: Partial<Omit<Todo, "id" | "userId" | "createdAt">>
  ): Todo | null {
    return updateTodo(userId, id, patch);
  },
  deleteTodo(userId: string, id: string) {
    return deleteTodo(userId, id);
  },
  toggleComplete(userId: string, id: string): Todo | null {
    return toggleComplete(userId, id);
  },
};


