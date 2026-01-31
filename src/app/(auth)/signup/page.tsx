 "use client";
 
 import Link from "next/link";
 import { FormEvent, useState } from "react";
 import { useRouter } from "next/navigation";
 import { useAuth } from "../../../components/AuthProvider";
 
 export default function SignupPage() {
   const { signup } = useAuth();
   const router = useRouter();
   const [username, setUsername] = useState("");
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState<string | null>(null);
   const [loading, setLoading] = useState(false);
 
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'signup/page.tsx:17',message:'handleSubmit called',data:{username,email,passwordLength:password.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    // #endregion
    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'signup/page.tsx:26',message:'Before signup call',data:{hasSignupFn:typeof signup==='function'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      await signup(username, email, password);
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'signup/page.tsx:27',message:'After signup call - success',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      router.push("/dashboard");
    } catch (err) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'signup/page.tsx:29',message:'Signup error caught',data:{errorType:err?.constructor?.name,errorMessage:err instanceof Error?err.message:String(err),errorStack:err instanceof Error?err.stack:undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      setError((err as Error).message || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };
 
   return (
     <form onSubmit={handleSubmit} className="space-y-4">
       <div className="grid gap-3 sm:grid-cols-2">
         <div className="sm:col-span-2">
           <label className="block text-sm font-medium text-slate-700">
             Username
           </label>
           <input
             value={username}
             onChange={(e) => setUsername(e.target.value)}
             required
             className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
             placeholder="What should we call you?"
           />
         </div>
         <div className="sm:col-span-2">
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
         <div className="sm:col-span-2">
           <label className="block text-sm font-medium text-slate-700">
             Password
           </label>
           <input
             type="password"
             value={password}
             onChange={(e) => setPassword(e.target.value)}
             required
             className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
             placeholder="At least 6 characters"
           />
         </div>
       </div>
       {error && <p className="text-sm text-rose-600">{error}</p>}
       <button
         type="submit"
         disabled={loading}
         className="flex w-full items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800 disabled:opacity-60"
       >
         {loading ? "Creating your space..." : "Create account"}
       </button>
       <p className="pt-2 text-center text-xs text-slate-500">
         Already have an account?{" "}
         <Link href="/login" className="font-medium text-slate-900">
           Login
         </Link>
       </p>
     </form>
   );
 }
 

