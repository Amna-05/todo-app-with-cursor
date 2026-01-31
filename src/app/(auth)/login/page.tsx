 "use client";
 
 import Link from "next/link";
 import { FormEvent, useState } from "react";
 import { useRouter } from "next/navigation";
 import { useAuth } from "../../../components/AuthProvider";
 
 export default function LoginPage() {
   const { login } = useAuth();
   const router = useRouter();
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);
   const [loading, setLoading] = useState(false);
 
   const handleSubmit = async (e: FormEvent) => {
     e.preventDefault();
     setLoading(true);
     setError(null);
     try {
       await login(email, password);
       router.push("/dashboard");
     } catch (err) {
       setError((err as Error).message || "Failed to login");
     } finally {
       setLoading(false);
     }
   };
 
   return (
     <form onSubmit={handleSubmit} className="space-y-4">
       <div>
         <label className="block text-sm font-medium text-slate-700">
           Email
         </label>
         <input
           type="email"
           value={email}
           onChange={(e) => setEmail(e.target.value)}
           required
           className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
           placeholder="you@example.com"
         />
       </div>
       <div>
         <label className="block text-sm font-medium text-slate-700">
           Password
         </label>
         <input
           type="password"
           value={password}
           onChange={(e) => setPassword(e.target.value)}
           required
           className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
           placeholder="••••••••"
         />
       </div>
       {error && <p className="text-sm text-rose-600">{error}</p>}
       <button
         type="submit"
         disabled={loading}
         className="flex w-full items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800 disabled:opacity-60"
       >
         {loading ? "Signing you in..." : "Login"}
       </button>
       <p className="pt-2 text-center text-xs text-slate-500">
         New here?{" "}
         <Link href="/signup" className="font-medium text-slate-900">
           Create an account
         </Link>
       </p>
     </form>
   );
 }
 

