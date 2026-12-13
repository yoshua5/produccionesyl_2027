import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const admins = () =>
  (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  /* ---- Panel: requiere sesión de Supabase + correo autorizado ---- */
  if (pathname.startsWith("/admin")) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return NextResponse.next();
    let res = NextResponse.next({ request: req });
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value));
          res = NextResponse.next({ request: req });
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        },
      },
    });
    const { data } = await supabase.auth.getUser();
    const email = data.user?.email?.toLowerCase();
    const ok = Boolean(email && admins().includes(email));
    if (pathname === "/admin/login") {
      if (ok) return NextResponse.redirect(new URL("/admin", req.url));
      return res;
    }
    if (!ok) return NextResponse.redirect(new URL("/admin/login", req.url));
    return res;
  }

  /* ---- Idioma: ES sin prefijo (reescritura interna a /es), EN bajo /en ---- */
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const u = req.nextUrl.clone();
    u.pathname = pathname.replace(/^\/es/, "") || "/";
    return NextResponse.redirect(u, 308);
  }
  const u = req.nextUrl.clone();
  u.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(u);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
