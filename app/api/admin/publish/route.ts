import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { guard } from "@/lib/admin-api";

export const runtime = "nodejs";

/** Copia el borrador a "publicado" y revalida el sitio público. */
export async function POST() {
  const g = await guard();
  if (g.res) return g.res;
  const { data, error } = await g.db.from("site_content").select("draft").eq("id", "site").maybeSingle();
  if (error || !data?.draft) return NextResponse.json({ error: error?.message ?? "no_draft" }, { status: 400 });
  const { error: e2 } = await g.db.from("site_content").update({ published: data.draft, published_at: new Date().toISOString() }).eq("id", "site");
  if (e2) return NextResponse.json({ error: e2.message }, { status: 500 });
  revalidateTag("site");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
