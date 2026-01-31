 "use client";
 
 import { useState, useEffect } from "react";
 import type { Todo, Category, Priority, Tag } from "../lib/types";
 import { PRIORITIES, TAGS } from "../lib/constants";
 
 type Props = {
   initialTodo?: Todo;
   categories: Category[];
   onSubmit: (
     values: Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">
   ) => void;
 };
 
const getDefaultForm = (categories: Category[]): Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt"> => ({
  title: "",
  description: "",
  category: categories[0] || "Personal",
  tags: [],
  priority: "medium",
  completed: false,
});

export function TodoForm({ initialTodo, onSubmit, categories }: Props) {
  const defaultForm = getDefaultForm(categories);
  const [values, setValues] = useState<
    Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">
  >(() => (initialTodo ? { ...defaultForm, ...initialTodo, description: initialTodo.description ?? "" } : defaultForm));
  const [error, setError] = useState<string | null>(null);

  // Sync form state when initialTodo prop changes
  useEffect(() => {
    const defaultForm = getDefaultForm(categories);
    if (initialTodo) {
      setValues({
        ...defaultForm,
        ...initialTodo,
        description: initialTodo.description ?? "",
      });
    } else {
      setValues(defaultForm);
    }
  }, [initialTodo, categories]);

  const handleChange = (
     field: keyof Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">,
     value: string | Category | Priority | boolean
   ) => {
     setValues((prev) => ({ ...prev, [field]: value }));
   };
 
   const toggleTag = (tag: Tag) => {
     setValues((prev) => ({
       ...prev,
       tags: prev.tags.includes(tag)
         ? prev.tags.filter((t) => t !== tag)
         : [...prev.tags, tag],
     }));
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (!values.title.trim()) {
       setError("Title is required");
       return;
     }
    setError(null);
    onSubmit(values);
    if (!initialTodo) {
      setValues(getDefaultForm(categories));
    }
   };
 
   return (
     <form
       onSubmit={handleSubmit}
       className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
     >
       <div>
         <label className="block text-sm font-medium text-slate-700">
           Title
         </label>
         <input
           value={values.title}
           onChange={(e) => handleChange("title", e.target.value)}
           className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
           placeholder="What do you need to get done?"
         />
       </div>
       <div>
         <label className="block text-sm font-medium text-slate-700">
           Description
         </label>
        <textarea
          value={values.description ?? ""}
          onChange={(e) => handleChange("description", e.target.value)}
           rows={3}
           className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
           placeholder="Add details, links, or notes"
         />
       </div>
       <div className="grid gap-3 text-sm sm:grid-cols-3">
         <div>
           <label className="block text-sm font-medium text-slate-700">
             Category
           </label>
           <select
             value={values.category}
             onChange={(e) =>
               handleChange("category", e.target.value as Category)
             }
             className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
           >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
           </select>
         </div>
         <div>
           <label className="block text-sm font-medium text-slate-700">
             Priority
           </label>
           <select
             value={values.priority}
             onChange={(e) =>
               handleChange("priority", e.target.value as Priority)
             }
             className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
           >
             {PRIORITIES.map((p) => (
               <option key={p} value={p}>
                 {p.charAt(0).toUpperCase() + p.slice(1)}
               </option>
             ))}
           </select>
         </div>
         <div>
           <label className="block text-sm font-medium text-slate-700">
             Tags
           </label>
           <div className="mt-1 flex flex-wrap gap-2">
             {TAGS.map((tag) => {
               const active = values.tags.includes(tag);
               return (
                 <button
                   type="button"
                   key={tag}
                   onClick={() => toggleTag(tag)}
                   className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                     active
                       ? "border-sky-500 bg-sky-50 text-sky-700"
                       : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                   }`}
                 >
                   {tag}
                 </button>
               );
             })}
           </div>
         </div>
       </div>
       {error && <p className="text-sm text-red-500">{error}</p>}
       <div className="flex justify-end">
         <button
           type="submit"
           className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:from-indigo-700 hover:to-purple-700 hover:shadow-md"
         >
           {initialTodo ? "Save changes" : "Add task"}
         </button>
       </div>
     </form>
   );
 }
 

