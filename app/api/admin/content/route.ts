import { NextResponse } from "next/server";
import { guard } from "@/lib/admin-api";
import { getDraft } from "@/lib/content";
import { getAdminUser } from "@/lib/auth";
import { adminDb } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function GET() {
  if (!(await getAdminUser())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await getDraft());
}

export async function PUT(req: Request) {
  const g = await guard();
  if (g.res) return g.res;
  const doc = await req.json().catch(() => null);
  const ok = doc && doc.version === 1 && Array.isArray(doc.categories) && Array.isArray(doc.services) && Array.isArray(doc.projects) && doc.settings && doc.hero;
  if (!ok) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const slugs = new Set<string>();
  for (const c of doc.categories) { if (!c.slug || slugs.has(c.slug)) return NextResponse.json({ error: `slug_duplicado: ${c.slug}` }, { status: 400 }); slugs.add(c.slug); }
  const seen = new Set<string>();
  for (const s of doc.services) { const k = `${s.categoryId}/${s.slug}`; if (!s.slug || seen.has(k)) return NextResponse.json({ error: `slug_duplicado: ${s.slug}` }, { status: 400 }); seen.add(k); }
  const { error } = await adminDb()!.from("site_content").upsert({ id: "site", draft: doc, updated_at: new Date().toISOString() }, { onConflict: "id" });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
