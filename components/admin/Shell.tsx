"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, Eye, FolderTree, Home, Inbox, LayoutDashboard, LogOut, Rocket, Save, Settings, Film } from "lucide-react";
import clsx from "clsx";
import { useAdmin } from "./store";
import { browserClient } from "@/lib/supabase/browser";

const NAV = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/inicio", label: "Inicio y textos", icon: Home },
  { href: "/admin/categorias", label: "Categorías", icon: FolderTree },
  { href: "/admin/servicios", label: "Servicios", icon: Boxes },
  { href: "/admin/proyectos", label: "Proyectos", icon: Film },
  { href: "/admin/cotizaciones", label: "Cotizaciones", icon: Inbox },
  { href: "/admin/ajustes", label: "Ajustes", icon: Settings },
];

export function Shell({ children, email }: { children: React.ReactNode; email: string }) {
  const path = usePathname();
  const { dirty, busy, status, save, publish, preview, doc } = useAdmin();
  async function out() { await browserClient().auth.signOut(); window.location.href = "/admin/login"; }
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[230px_1fr]">
      <aside className="border-b border-white/10 bg-[#04050c] p-4 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <p className="font-display text-lg font-bold uppercase">Producciones YL</p>
        <p className="mb-4 truncate text-xs text-white/40">{email}</p>
        <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Panel">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={clsx("flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm", path === n.href ? "bg-accent/20 text-white" : "text-white/65 hover:bg-white/5 hover:text-white")}>
              <n.icon size={16} /> {n.label}
            </Link>
          ))}
        </nav>
        <button onClick={out} className="mt-4 hidden items-center gap-2 px-3 py-2 text-sm text-white/50 hover:text-white lg:flex"><LogOut size={15} /> Salir</button>
      </aside>
      <div className="min-w-0">
        <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#05060f]/90 px-5 py-3 backdrop-blur">
          <p className={clsx("text-sm", status.kind === "error" ? "text-red-300" : status.kind === "ok" ? "text-emerald-300" : dirty ? "text-amber-300" : "text-white/40")} role="status">
            {status.msg || (dirty ? "Cambios sin guardar" : "Todo guardado")}
          </p>
          <div className="flex gap-2">
            <button className="btn btn-ghost !min-h-[38px] !px-3.5 !text-sm" disabled={!dirty || busy || !doc} onClick={save}><Save size={15} /> Guardar borrador</button>
            <button className="btn btn-ghost !min-h-[38px] !px-3.5 !text-sm" disabled={busy || !doc} onClick={preview}><Eye size={15} /> Vista previa</button>
            <button className="btn btn-primary !min-h-[38px] !px-3.5 !text-sm" disabled={busy || !doc} onClick={() => confirm("¿Publicar los cambios en el sitio público?") && publish()}><Rocket size={15} /> Publicar</button>
          </div>
        </div>
        <div className="mx-auto max-w-5xl space-y-6 p-5 sm:p-8">{doc ? children : <p className="text-white/50">Cargando…</p>}</div>
      </div>
    </div>
  );
}
