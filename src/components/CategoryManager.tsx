"use client";

import { useState, useEffect } from "react";
import type { Category } from "../lib/types";
import { categoryService } from "../lib/categoryService";
import { todoService } from "../lib/todoService";

type Props = {
  userId: string;
  onCategoriesChange: (categories: Category[]) => void;
};

export function CategoryManager({ userId, onCategoriesChange }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<{ index: number; value: string } | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<Category | null>(null);

  useEffect(() => {
    const cats = categoryService.getCategories(userId);
    setCategories(cats);
    onCategoriesChange(cats);
  }, [userId, onCategoriesChange]);

  const handleAdd = () => {
    const trimmed = newCategory.trim();
    if (trimmed && !categories.includes(trimmed)) {
      categoryService.addCategory(userId, trimmed);
      const updated = categoryService.getCategories(userId);
      setCategories(updated);
      onCategoriesChange(updated);
      setNewCategory("");
    }
  };

  const handleEdit = (index: number) => {
    setEditing({ index, value: categories[index] });
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    const trimmed = editing.value.trim();
    if (trimmed && trimmed !== categories[editing.index]) {
      const oldCategory = categories[editing.index];
      if (!categories.includes(trimmed)) {
        categoryService.updateCategory(userId, oldCategory, trimmed);
        // Update todos with this category
        const todos = todoService.getTodos(userId);
        todos.forEach((todo) => {
          if (todo.category === oldCategory) {
            todoService.updateTodo(userId, todo.id, { ...todo, category: trimmed });
          }
        });
        const updated = categoryService.getCategories(userId);
        setCategories(updated);
        onCategoriesChange(updated);
      }
    }
    setEditing(null);
  };

  const handleDelete = (category: Category) => {
    const todos = todoService.getTodos(userId);
    const todosWithCategory = todos.filter((t) => t.category === category);
    if (todosWithCategory.length > 0) {
      setDeleteConfirm(category);
    } else {
      confirmDelete(category);
    }
  };

  const confirmDelete = (category: Category) => {
    // Delete todos with this category
    const todos = todoService.getTodos(userId);
    todos.forEach((todo) => {
      if (todo.category === category) {
        todoService.deleteTodo(userId, todo.id);
      }
    });
    categoryService.deleteCategory(userId, category);
    const updated = categoryService.getCategories(userId);
    setCategories(updated);
    onCategoriesChange(updated);
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Manage Categories
        </h3>
      </div>

      {/* Add new category */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="New category..."
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
        <button
          onClick={handleAdd}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Add
        </button>
      </div>

      {/* Categories list */}
      <div className="space-y-1">
        {categories.map((category, index) => (
          <div
            key={category}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5"
          >
            {editing?.index === index ? (
              <div className="flex flex-1 items-center gap-2">
                <input
                  type="text"
                  value={editing.value}
                  onChange={(e) => setEditing({ index, value: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveEdit();
                    if (e.key === "Escape") setEditing(null);
                  }}
                  className="flex-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs text-slate-900 focus:border-indigo-400 focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={handleSaveEdit}
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(null)}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span className="text-xs font-medium text-slate-700">{category}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEdit(index)}
                    className="rounded px-2 py-1 text-xs text-slate-500 hover:bg-slate-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(category)}
                    className="rounded px-2 py-1 text-xs text-rose-600 hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="rounded-xl bg-white p-6 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold text-slate-900">Delete Category?</h3>
            <p className="mb-4 text-xs text-slate-600">
              Deleting &quot;{deleteConfirm}&quot; will also delete all todos in this category. This
              action cannot be undone.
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
    </div>
  );
}

