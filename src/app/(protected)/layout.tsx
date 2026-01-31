 "use client";
 
 import type { ReactNode } from "react";
 import { useRouter } from "next/navigation";
 import { useEffect } from "react";
 import { useAuth } from "../../components/AuthProvider";
 import { AppShell } from "../../components/AppShell";
 
 function Guard({ children }: { children: ReactNode }) {
   const { user, loading } = useAuth();
   const router = useRouter();
 
   useEffect(() => {
     if (!loading && !user) {
       router.replace("/login");
     }
   }, [loading, user, router]);
 
   if (loading || !user) {
     return (
       <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
         Loading your workspace...
       </div>
     );
   }
 
   return <AppShell>{children}</AppShell>;
 }
 
 export default function ProtectedLayout({ children }: { children: ReactNode }) {
   return <Guard>{children}</Guard>;
 }
 

