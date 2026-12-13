import "server-only";
import { NextResponse } from "next/server";
import { getAdminUser } from "./auth";
import { adminDb } from "./supabase/admin";

/** Devuelve null si la petición es de un admin autenticado; si no, la respuesta de error. */
export async function guard() {
  const user = await getAdminUser();
  if (!user) return { res: NextResponse.json({ error: "unauthorized" }, { status: 401 }), db: null };
  const db = adminDb();
  if (!db) return { res: NextResponse.json({ error: "not_configured" }, { status: 503 }), db: null };
  return { res: null, db, user };
}
