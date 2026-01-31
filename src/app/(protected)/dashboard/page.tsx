 "use client";
 
 import { useEffect, useMemo, useState } from "react";
 import { useAuth } from "../../../components/AuthProvider";
 import { TodoForm } from "../../../components/TodoForm";
 import { TodoList } from "../../../components/TodoList";
 import { TodoFilters } from "../../../components/TodoFilters";
 import type { Todo, Category } from "../../../lib/types";
 import { todoService } from "../../../lib/todoService";
 import { categoryService } from "../../../lib/categoryService";
 import { filterTodos, type TodoFilterState } from "../../../lib/filterTodos";
 
 const defaultFilters: TodoFilterState = {
   category: "All",
   tags: [],
   completion: "all",
   priority: "all",
   createdPreset: "all",
 };
 
 export default function DashboardPage() {
   const { user } = useAuth();
   const [todos, setTodos] = useState<Todo[]>([]);
   const [categories, setCategories] = useState<Category[]>([]);
   const [filters, setFilters] = useState<TodoFilterState>(defaultFilters);
   const [editing, setEditing] = useState<Todo | null>(null);
   const [showForm, setShowForm] = useState(false);
   const [searchQuery, setSearchQuery] = useState("");
 
   useEffect(() => {
     if (!user) return;
    const list = todoService.getTodos(user.id);
    const cats = categoryService.getCategories(user.id);
    Promise.resolve().then(() => {
      setTodos(list);
      setCategories(cats);
    });
   }, [user]);
 
   const filtered = useMemo(() => {
     let result = filterTodos(todos, filters);
     if (searchQuery.trim()) {
       const query = searchQuery.toLowerCase();
       result = result.filter(
         (todo) =>
           todo.title.toLowerCase().includes(query) ||
           todo.description?.toLowerCase().includes(query) ||
           todo.category.toLowerCase().includes(query) ||
           todo.tags.some((tag) => tag.toLowerCase().includes(query))
       );
     }
     return result;
   }, [todos, filters, searchQuery]);
 
   const refresh = () => {
     if (!user) return;
     setTodos(todoService.getTodos(user.id));
     setShowForm(false);
   };
 
   const handleCreateOrUpdate = (
     values: Omit<Todo, "id" | "userId" | "createdAt" | "updatedAt">
   ) => {
     if (!user) return;
     if (editing) {
       todoService.updateTodo(user.id, editing.id, values);
       setEditing(null);
     } else {
       todoService.createTodo(user.id, values);
     }
     refresh();
   };
 
   const handleToggle = (id: string) => {
     if (!user) return;
     todoService.toggleComplete(user.id, id);
     refresh();
   };
 
   const handleDelete = (id: string) => {
     if (!user) return;
     todoService.deleteTodo(user.id, id);
     refresh();
   };
 
   const handleEdit = (todo: Todo) => {
     setEditing(todo);
     setShowForm(true);
   };
 
   const handleNewTodo = () => {
     setEditing(null);
     setShowForm(true);
   };
 
   const hasTodos = todos.length > 0;
   const hasFilteredTodos = filtered.length > 0;
 
   return (
     <div className="flex gap-6">
       {/* Sidebar Filters */}
       <TodoFilters 
         filters={filters} 
         onChange={setFilters} 
         todos={todos} 
         categories={categories}
         onCategoriesChange={setCategories}
         userId={user?.id || ""}
       />

       {/* Main Content */}
       <div className="flex-1 space-y-6">
         {/* Top bar with search and new todo button */}
         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
           <div className="flex flex-1 items-center gap-3">
             {hasTodos && (
               <div className="relative flex-1 max-w-md">
                 <input
                   type="text"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search todos..."
                   className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                 />
                 <svg
                   className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                   fill="none"
                   stroke="currentColor"
                   viewBox="0 0 24 24"
                 >
                   <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                   />
                 </svg>
               </div>
             )}
             {!hasTodos && (
               <h1 className="text-lg font-semibold text-slate-900">Welcome!</h1>
             )}
           </div>
           <button
             onClick={handleNewTodo}
             className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:from-indigo-700 hover:to-purple-700 hover:shadow-md"
           >
             + New Todo
           </button>
         </div>

         {/* Task count */}
         {hasTodos && (
           <div className="text-sm text-slate-600">
             {filtered.length === todos.length
               ? `Showing all ${todos.length} ${todos.length === 1 ? 'task' : 'tasks'}`
               : `Showing ${filtered.length} of ${todos.length} ${todos.length === 1 ? 'task' : 'tasks'}`}
           </div>
         )}
 
       {/* Welcome message when no todos */}
       {!hasTodos && !showForm && (
         <div className="rounded-xl border border-dashed border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 p-12 text-center">
           <div className="mx-auto max-w-md">
             <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500">
               <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
               </svg>
             </div>
             <h2 className="text-xl font-semibold text-slate-900">Welcome to FocusFlow, {user?.username}!</h2>
             <p className="mt-2 text-sm text-slate-600">
               Get started by creating your first todo. Capture everything, then we&apos;ll help you prioritize what&apos;s next.
             </p>
             <button
               onClick={handleNewTodo}
               className="mt-6 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2 text-sm font-medium text-white shadow-sm transition-all hover:from-indigo-700 hover:to-purple-700 hover:shadow-md"
             >
               Create your first todo
             </button>
           </div>
         </div>
       )}
 
       {/* Todo form - shown when creating/editing */}
       {showForm && (
         <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
           <div className="mb-4 flex items-center justify-between">
             <h2 className="text-base font-semibold text-slate-900">
               {editing ? 'Edit Todo' : 'New Todo'}
             </h2>
             <button
               onClick={() => {
                 setShowForm(false);
                 setEditing(null);
               }}
               className="text-sm text-slate-500 hover:text-slate-700"
             >
               Cancel
             </button>
           </div>
           <TodoForm initialTodo={editing ?? undefined} onSubmit={handleCreateOrUpdate} categories={categories} />
         </div>
       )}
 
       {/* Todos list - shown when todos exist */}
       {hasTodos && (
         <div>
           {hasFilteredTodos ? (
             <TodoList
               todos={filtered}
               onToggleComplete={handleToggle}
               onDelete={handleDelete}
               onEdit={handleEdit}
             />
           ) : (
             <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
               No tasks match your filters. Try adjusting your search criteria.
             </div>
           )}
         </div>
       )}
       </div>
     </div>
   );
 }
 

