import { hasSupabase } from "@/lib/supabase/admin";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default function Login() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="adm-card w-full max-w-sm p-8">
        <p className="font-display text-xl font-bold uppercase">Producciones YL</p>
        <p className="mb-6 mt-1 text-sm text-white/55">Panel de administración</p>
        {hasSupabase() ? <LoginForm /> : (
          <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-100">
            Supabase no está configurado. Define <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> y <code>ADMIN_EMAILS</code> (ver README).
          </p>
        )}
      </div>
    </main>
  );
}
