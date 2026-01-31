import type { Todo, Category, Priority, Tag } from "./types";

export type TodoFilterState = {
  category: Category | "All";
  tags: Tag[];
  completion: "all" | "completed" | "active";
  priority: Priority | "all";
  createdPreset: "all" | "today" | "week";
};

export function filterTodos(todos: Todo[], filters: TodoFilterState): Todo[] {
  const now = new Date();

  return todos
    .filter((t) => {
      if (filters.category !== "All" && t.category !== filters.category) return false;

      if (filters.tags.length) {
        const hasAllTags = filters.tags.every((tag) => t.tags.includes(tag));
        if (!hasAllTags) return false;
      }

      if (filters.priority !== "all" && t.priority !== filters.priority) return false;

      if (filters.completion === "completed" && !t.completed) return false;
      if (filters.completion === "active" && t.completed) return false;

      if (filters.createdPreset !== "all") {
        const created = new Date(t.createdAt);
        if (filters.createdPreset === "today") {
          const isToday =
            created.getFullYear() === now.getFullYear() &&
            created.getMonth() === now.getMonth() &&
            created.getDate() === now.getDate();
          if (!isToday) return false;
        } else if (filters.createdPreset === "week") {
          const diff = now.getTime() - created.getTime();
          const days = diff / (1000 * 60 * 60 * 24);
          // Exclude future dates (days < 0) and todos older than 7 days (days > 7)
          if (days < 0 || days > 7) return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      // Sort by completed asc, priority desc, createdAt desc
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const priorityOrder: Priority[] = ["low", "medium", "high"];
      const pa = priorityOrder.indexOf(a.priority);
      const pb = priorityOrder.indexOf(b.priority);
      if (pa !== pb) return pb - pa;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
}


