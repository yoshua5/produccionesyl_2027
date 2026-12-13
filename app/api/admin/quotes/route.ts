import { NextResponse } from "next/server";
import { guard } from "@/lib/admin-api";

export const runtime = "nodejs";

export async function GET() {
  const g = await guard();
  if (g.res) return g.res;
  const { data, error } = await g.db.from("quotes").select("*").order("created_at", { ascending: false }).limit(500);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ quotes: data });
}

export async function PATCH(req: Request) {
  const g = await guard();
  if (g.res) return g.res;
  const { id, status } = await req.json().catch(() => ({}));
  if (!id || !["new", "contacted", "closed"].includes(status)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { error } = await g.db.from("quotes").update({ status }).eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const g = await guard();
  if (g.res) return g.res;
  const { id } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { error } = await g.db.from("quotes").delete().eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true });
}
