import "server-only";
import { hasSupabase } from "./supabase/admin";
import { sessionClient } from "./supabase/server";

export const adminEmails = () =>
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

/** Devuelve el usuario si tiene sesión válida Y su correo está en ADMIN_EMAILS. */
export async function getAdminUser() {
  if (!hasSupabase()) return null;
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser(); // valida el JWT contra Supabase Auth
  const email = data.user?.email?.toLowerCase();
  if (!data.user || !email || !adminEmails().includes(email)) return null;
  return data.user;
}
