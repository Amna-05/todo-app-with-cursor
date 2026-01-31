 "use client";
 
import type { Todo } from "../lib/types";
 
type Props = {
   todos: Todo[];
   onToggleComplete: (id: string) => void;
   onDelete: (id: string) => void;
   onEdit: (todo: Todo) => void;
 };
 
export function TodoList({ todos, onToggleComplete, onDelete, onEdit }: Props) {
   if (!todos.length) {
     return (
       <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
         No tasks yet. Add your first todo to get going.
       </div>
     );
     }
 
return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="group relative flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
        >
          {/* Priority indicator */}
          <div className="absolute right-3 top-3">
            {todo.priority === "high" ? (
              <span className="text-xs">🔴</span>
            ) : todo.priority === "medium" ? (
              <span className="text-xs">🟡</span>
            ) : (
              <span className="text-xs">🔵</span>
            )}
          </div>

          {/* Category badge */}
          <div className="mb-2 flex items-start justify-between">
            <span
              className={`rounded-full px-2 py-1 text-[10px] font-medium ${
                todo.category === "Personal"
                  ? "bg-purple-100 text-purple-700"
                  : todo.category === "Health"
                  ? "bg-pink-100 text-pink-700"
                  : todo.category === "Studies"
                  ? "bg-blue-100 text-blue-700"
                  : todo.category === "Job"
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {todo.category}
            </span>
            <button
              onClick={() => onToggleComplete(todo.id)}
              className={`h-5 w-5 rounded-full border text-xs transition-colors ${
                todo.completed
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : "border-slate-300 hover:border-slate-400"
              }`}
              aria-label="Toggle complete"
            >
              {todo.completed ? "✓" : ""}
            </button>
          </div>

          {/* Title */}
          <h3
            className={`mb-2 text-sm font-semibold ${
              todo.completed ? "text-slate-400 line-through" : "text-slate-900"
            }`}
          >
            {todo.title}
          </h3>

          {/* Description */}
          {todo.description && (
            <p className="mb-3 line-clamp-3 flex-1 text-xs text-slate-600">
              {todo.description}
            </p>
          )}

          {/* Tags */}
          {todo.tags.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1">
              {todo.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer with date and actions */}
          <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-2">
            <span className="text-[10px] text-slate-400">
              Updated {new Date(todo.updatedAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </span>
            <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={() => onEdit(todo)}
                className="rounded-md px-2 py-1 text-[10px] text-slate-600 hover:bg-slate-100"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="rounded-md px-2 py-1 text-[10px] text-rose-600 hover:bg-rose-50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
 }
 

