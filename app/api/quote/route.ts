import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  eventDate: z.string().trim().max(20).optional().default(""),
  city: z.string().trim().max(120).optional().default(""),
  guests: z.string().trim().max(20).optional().default(""),
  eventType: z.string().trim().max(40).optional().default(""),
  services: z.array(z.string().max(120)).max(60).default([]),
  message: z.string().trim().max(3000).optional().default(""),
  lang: z.enum(["es", "en"]).default("es"),
  website: z.string().optional().default(""), // honeypot
});

// Límite sencillo por IP (en memoria; por instancia). Suficiente contra abuso básico.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 8;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  const q = parsed.data;
  if (q.website) return NextResponse.json({ ok: true }); // bot: finge éxito

  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const { error } = await db.from("quotes").insert({
    name: q.name, company: q.company, email: q.email, phone: q.phone,
    event_date: q.eventDate || null, city: q.city, guests: q.guests, event_type: q.eventType,
    services: q.services, message: q.message, lang: q.lang,
  });
  if (error) {
    console.error("[quote] insert:", error.message);
    return NextResponse.json({ ok: false, error: "db" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
