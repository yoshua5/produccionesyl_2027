"use client";
import Link from "next/link";
import { useAdmin } from "@/components/admin/store";

export default function Overview() {
  const { doc, persisted, hasPublished } = useAdmin();
  if (!doc) return null;
  const stat = [
    ["Categorías", doc.categories.filter((c) => c.active).length, "/admin/categorias"],
    ["Servicios activos", doc.services.filter((s) => s.active).length, "/admin/servicios"],
    ["Proyectos", doc.projects.length, "/admin/proyectos"],
  ] as const;
  return (
    <>
      <h1 className="text-3xl font-bold">Resumen</h1>
      {!persisted && <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-100">La base de datos no está conectada: los cambios no se pueden guardar.</p>}
      {!hasPublished && <p className="rounded-lg border border-cyan/40 bg-cyan/10 p-4 text-sm">Aún no has publicado desde el panel: el sitio muestra el contenido inicial. Edita lo que necesites y pulsa <b>Publicar</b>.</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {stat.map(([l, n, h]) => <Link key={l} href={h} className="adm-card p-5 hover:border-accent/50"><p className="text-sm text-white/55">{l}</p><p className="mt-1 font-display text-4xl font-bold">{n}</p></Link>)}
      </div>
      <div className="adm-card p-5 text-sm leading-relaxed text-white/70">
        <p className="mb-2 font-display text-base font-semibold text-white">Cómo funciona</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Edita contenido, imágenes y videos en cada sección (se guarda como <b>borrador</b>).</li>
          <li>Usa <b>Vista previa</b> para ver el sitio con tus cambios sin publicarlos.</li>
          <li>Pulsa <b>Publicar</b> cuando estés conforme.</li>
        </ol>
      </div>
    </>
  );
}
