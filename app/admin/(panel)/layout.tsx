import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { hasServiceRole, hasSupabase } from "@/lib/supabase/admin";
import { AdminProvider } from "@/components/admin/store";
import { Shell } from "@/components/admin/Shell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!hasSupabase() || !hasServiceRole()) redirect("/admin/login");
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return (
    <AdminProvider>
      <Shell email={user.email ?? ""}>{children}</Shell>
    </AdminProvider>
  );
}
