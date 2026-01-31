 "use client";
 
 import { useState } from "react";
 import type { Category, Priority, Tag, Todo } from "../lib/types";
 import { TAGS } from "../lib/constants";
 import type { TodoFilterState } from "../lib/filterTodos";
 import { categoryService } from "../lib/categoryService";
 import { todoService } from "../lib/todoService";
 
type Props = {
  filters: TodoFilterState;
  onChange: (next: TodoFilterState) => void;
  todos: Todo[];
  categories: Category[];
  onCategoriesChange: (categories: Category[]) => void;
  userId: string;
};
 
 // Dynamic color mapping for categories
 const getCategoryColor = (category: Category, isActive: boolean): string => {
   const colorMap: Record<string, { normal: string; active: string }> = {
     Personal: { normal: "bg-purple-100 text-purple-700 hover:bg-purple-200", active: "bg-purple-600 text-white" },
     Health: { normal: "bg-pink-100 text-pink-700 hover:bg-pink-200", active: "bg-pink-600 text-white" },
     Studies: { normal: "bg-blue-100 text-blue-700 hover:bg-blue-200", active: "bg-blue-600 text-white" },
     Job: { normal: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200", active: "bg-indigo-600 text-white" },
     Other: { normal: "bg-slate-100 text-slate-700 hover:bg-slate-200", active: "bg-slate-900 text-white" },
   };
   
   const colors = colorMap[category] || { 
     normal: "bg-slate-100 text-slate-700 hover:bg-slate-200", 
     active: "bg-slate-900 text-white" 
   };
   return isActive ? colors.active : colors.normal;
 };
 
 // Color mapping for tags
 const tagColors: Record<Tag, string> = {
   Urgent: "bg-red-100 text-red-700 hover:bg-red-200",
   Important: "bg-orange-100 text-orange-700 hover:bg-orange-200",
   Normal: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
 };
 
 const tagActiveColors: Record<Tag, string> = {
   Urgent: "bg-red-600 text-white",
   Important: "bg-orange-600 text-white",
   Normal: "bg-emerald-600 text-white",
 };
 
 export function TodoFilters({ filters, onChange, todos, categories, onCategoriesChange, userId }: Props) {
   const [editingCategory, setEditingCategory] = useState<{ name: Category; newName: string } | null>(null);
   const [newCategory, setNewCategory] = useState("");
   const [showAddCategory, setShowAddCategory] = useState(false);
   const [deleteConfirm, setDeleteConfirm] = useState<Category | null>(null);

   const setField = <K extends keyof TodoFilterState>(key: K, value: TodoFilterState[K]) => {
     onChange({ ...filters, [key]: value });
   };
 
   const toggleTag = (tag: Tag) => {
     const exists = filters.tags.includes(tag);
     const nextTags = exists
       ? filters.tags.filter((t) => t !== tag)
       : [...filters.tags, tag];
     setField("tags", nextTags);
   };

   const handleAddCategory = () => {
     const trimmed = newCategory.trim();
     if (trimmed && !categories.includes(trimmed)) {
       categoryService.addCategory(userId, trimmed);
       const updated = categoryService.getCategories(userId);
       onCategoriesChange(updated);
       setNewCategory("");
       setShowAddCategory(false);
     }
   };

   const handleStartEdit = (category: Category) => {
     setEditingCategory({ name: category, newName: category });
   };

   const handleSaveEdit = () => {
     if (!editingCategory) return;
     const trimmed = editingCategory.newName.trim();
     if (trimmed && trimmed !== editingCategory.name && !categories.includes(trimmed)) {
       const oldCategory = editingCategory.name;
       categoryService.updateCategory(userId, oldCategory, trimmed);
       // Update todos with this category
       const userTodos = todoService.getTodos(userId);
       userTodos.forEach((todo) => {
         if (todo.category === oldCategory) {
           todoService.updateTodo(userId, todo.id, { ...todo, category: trimmed });
         }
       });
       const updated = categoryService.getCategories(userId);
       onCategoriesChange(updated);
       // Update filter if editing the selected category
       if (filters.category === oldCategory) {
         setField("category", trimmed);
       }
     }
     setEditingCategory(null);
   };

   const handleDeleteCategory = (category: Category) => {
     const todosWithCategory = todos.filter((t) => t.category === category);
     if (todosWithCategory.length > 0) {
       setDeleteConfirm(category);
     } else {
       confirmDelete(category);
     }
   };

   const confirmDelete = (category: Category) => {
     // Delete todos with this category
     const userTodos = todoService.getTodos(userId);
     userTodos.forEach((todo) => {
       if (todo.category === category) {
         todoService.deleteTodo(userId, todo.id);
       }
     });
     categoryService.deleteCategory(userId, category);
     const updated = categoryService.getCategories(userId);
     onCategoriesChange(updated);
     // Reset filter if deleting the selected category
     if (filters.category === category) {
       setField("category", "All");
     }
     setDeleteConfirm(null);
   };
 
   // Calculate counts
   const getCategoryCount = (category: Category | "All") => {
     if (category === "All") return todos.length;
     return todos.filter((t) => t.category === category).length;
   };
 
   const getTagCount = (tag: Tag) => {
     return todos.filter((t) => t.tags.includes(tag)).length;
   };
 
   const getPriorityCount = (priority: Priority | "all") => {
     if (priority === "all") return todos.length;
     return todos.filter((t) => t.priority === priority).length;
   };
 
   const getCompletionCount = (completion: "all" | "completed" | "active") => {
     if (completion === "all") return todos.length;
     if (completion === "completed") return todos.filter((t) => t.completed).length;
     return todos.filter((t) => !t.completed).length;
   };
 
  return (
    <aside className="w-64 flex-shrink-0 space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold text-slate-900">FocusFlow</h2>
        <p className="mt-1 text-xs text-slate-500">Stay organized</p>
      </div>

      {/* Quick View */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Quick View
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setField("createdPreset", "all")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              filters.createdPreset === "all"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>All</span>
            <span className="text-xs text-slate-400">{todos.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setField("createdPreset", "today")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              filters.createdPreset === "today"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>Today</span>
            <span className="text-xs text-slate-400">
              {todos.filter((t) => {
                const created = new Date(t.createdAt);
                const now = new Date();
                return (
                  created.getFullYear() === now.getFullYear() &&
                  created.getMonth() === now.getMonth() &&
                  created.getDate() === now.getDate()
                );
              }).length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setField("createdPreset", "week")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              filters.createdPreset === "week"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>This Week</span>
            <span className="text-xs text-slate-400">
              {todos.filter((t) => {
                const diff = new Date().getTime() - new Date(t.createdAt).getTime();
                const days = diff / (1000 * 60 * 60 * 24);
                return days >= 0 && days <= 7;
              }).length}
            </span>
          </button>
        </div>
      </div>
 
      {/* Categories */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Categories
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setField("category", "All")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              filters.category === "All"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>All Categories</span>
            <span className="text-xs text-slate-400">{getCategoryCount("All")}</span>
          </button>
          {categories.map((c: Category) => {
            const count = getCategoryCount(c);
            const isActive = filters.category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setField("category", c)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${getCategoryColor(c, isActive)} ${isActive ? "font-medium" : ""}`}
              >
                <span>{c}</span>
                <span className={`text-xs ${isActive ? "text-white/80" : "text-slate-500"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Priority */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Priority
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setField("priority", "all")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              filters.priority === "all"
                ? "bg-indigo-50 text-indigo-700 font-medium"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <span>All Priorities</span>
            <span className="text-xs text-slate-400">{getPriorityCount("all")}</span>
          </button>
          {(["high", "medium", "low"] as Priority[]).map((p) => {
            const count = getPriorityCount(p);
            const isActive = filters.priority === p;
            const priorityColors = {
              high: isActive ? "bg-red-600 text-white" : "bg-red-50 text-red-700 hover:bg-red-100",
              medium: isActive ? "bg-amber-600 text-white" : "bg-amber-50 text-amber-700 hover:bg-amber-100",
              low: isActive ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
            };
            return (
              <button
                key={p}
                type="button"
                onClick={() => setField("priority", p)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  priorityColors[p]
                } ${isActive ? "font-medium" : ""}`}
              >
                <span className="capitalize">{p}</span>
                <span className={`text-xs ${isActive ? "text-white/80" : "text-slate-500"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tags */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Tags
        </div>
        <div className="space-y-1">
          {TAGS.map((tag: Tag) => {
            const count = getTagCount(tag);
            const active = filters.tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active ? `${tagActiveColors[tag]} font-medium` : `${tagColors[tag]}`
                }`}
              >
                <span>{tag}</span>
                <span className={`text-xs ${active ? "text-white/80" : "text-slate-500"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status */}
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Status
        </div>
        <div className="space-y-1">
          {(["all", "active", "completed"] as const).map((status) => {
            const count = getCompletionCount(status);
            const isActive = filters.completion === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setField("completion", status)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className="capitalize">{status === "all" ? "All Status" : status}</span>
                <span className="text-xs text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Total Count */}
      <div className="border-t border-slate-200 pt-4">
        <div className="text-xs font-semibold text-slate-500">Total Todos</div>
        <div className="mt-1 text-2xl font-bold text-slate-900">{todos.length}</div>
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold text-slate-900">Delete Category?</h3>
            <p className="mb-4 text-xs text-slate-600">
              Deleting &quot;{deleteConfirm}&quot; will also delete all {todos.filter((t) => t.category === deleteConfirm).length} todo(s) in this category. This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => confirmDelete(deleteConfirm)}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-rose-700"
              >
                Delete All
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
 

