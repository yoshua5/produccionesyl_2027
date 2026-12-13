import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";

export const runtime = "nodejs";

/** Activa/desactiva la vista previa del borrador. Solo administradores. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const dm = await draftMode();
  if (url.searchParams.get("off")) {
    dm.disable();
    return NextResponse.redirect(new URL("/admin", url));
  }
  if (!(await getAdminUser())) return NextResponse.redirect(new URL("/admin/login", url));
  dm.enable();
  const to = url.searchParams.get("to") || "/";
  return NextResponse.redirect(new URL(to.startsWith("/") && !to.startsWith("//") ? to : "/", url));
}
