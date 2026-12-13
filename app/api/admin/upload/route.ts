import { NextResponse } from "next/server";
import { guard } from "@/lib/admin-api";

export const runtime = "nodejs";
const ALLOWED = /^(image\/(jpeg|png|webp|avif|gif|svg\+xml)|video\/(mp4|webm|quicktime))$/;

/** Devuelve una URL firmada para subir directamente a Supabase Storage (evita el límite de tamaño de Vercel). */
export async function POST(req: Request) {
  const g = await guard();
  if (g.res) return g.res;
  const { filename, contentType } = await req.json().catch(() => ({}));
  if (typeof filename !== "string" || !ALLOWED.test(String(contentType))) return NextResponse.json({ error: "tipo_no_permitido" }, { status: 400 });
  const ext = filename.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  const { data, error } = await g.db.storage.from("media").createSignedUploadUrl(path);
  if (error || !data) return NextResponse.json({ error: error?.message ?? "upload" }, { status: 500 });
  const { data: pub } = g.db.storage.from("media").getPublicUrl(path);
  return NextResponse.json({ path, token: data.token, publicUrl: pub.publicUrl });
}
