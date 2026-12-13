"use client";
import { Plus } from "lucide-react";
import { useAdmin, uid } from "@/components/admin/store";
import { Card, Gallery, LText, Media, Move, Text, Toggle, move, slugify } from "@/components/admin/fields";
import { Item, Badge } from "@/components/admin/Item";

export default function Proyectos() {
  const { doc, update } = useAdmin();
  if (!doc) return null;
  return (
    <>
      <div className="flex items-center justify-between"><h1 className="text-3xl font-bold">Proyectos</h1>
        <button className="btn btn-primary !min-h-[40px] !text-sm" onClick={() => update((d) => d.projects.unshift({ id: "prj-" + uid(), slug: "proyecto-" + uid().slice(0, 4), type: d.projectFilters[0]?.id ?? "", title: { es: "Nuevo proyecto", en: "New project" }, description: { es: "", en: "" }, image: "", gallery: [], services: [], active: false }))}><Plus size={15} /> Nuevo proyecto</button></div>
      <p className="text-sm text-white/55">Solo agrega proyectos reales. Los inactivos no se muestran en el sitio.</p>
      {doc.projects.length === 0 && <p className="adm-card p-6 text-white/55">Todavía no hay proyectos. El sitio mostrará un mensaje de «próximamente» en la sección de proyectos.</p>}
      {doc.projects.map((p, i) => {
        const set = (fn: (x: typeof p) => void) => update((d) => fn(d.projects[i]));
        return (
          <Item key={p.id} title={p.title.es} subtitle={doc.projectFilters.find((f) => f.id === p.type)?.label.es} badge={<Badge on={p.active} label={p.active ? "Publicado" : "Oculto"} />}
            actions={<Move i={i} n={doc.projects.length} onMove={(to) => update((d) => move(d.projects, i, to))} onDelete={() => update((d) => void d.projects.splice(i, 1))} />}>
            <Toggle label="Activo" checked={p.active} onChange={(v) => set((x) => (x.active = v))} />
            <LText label="Título" value={p.title} onChange={(v) => set((x) => (x.title = v))} />
            <LText label="Descripción" area rows={4} value={p.description} onChange={(v) => set((x) => (x.description = v))} />
            <label className="block"><span className="adm-label">Tipo (filtro)</span><select className="field" value={p.type} onChange={(e) => set((x) => (x.type = e.target.value))}>{doc.projectFilters.map((f) => <option key={f.id} value={f.id}>{f.label.es}</option>)}</select></label>
            <Media label="Imagen principal" value={p.image} onChange={(v) => set((x) => (x.image = v))} />
            <Media label="Video (opcional)" accept="video/*" value={p.video ?? ""} onChange={(v) => set((x) => (x.video = v || undefined))} />
            <Gallery label="Fotografías / videos" value={p.gallery} onChange={(v) => set((x) => (x.gallery = v))} />
            <div><span className="adm-label">Servicios utilizados</span>
              <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded-lg border border-white/10 p-3">
                {doc.services.map((o) => { const on = p.services.includes(o.id); return <button type="button" key={o.id} aria-pressed={on} onClick={() => set((x) => (x.services = on ? x.services.filter((r) => r !== o.id) : [...x.services, o.id]))} className={`rounded-full border px-3 py-1 text-xs ${on ? "border-accent bg-accent/20" : "border-white/15 text-white/60"}`}>{o.title.es}</button>; })}
              </div></div>
          </Item>
        );
      })}
      <Card title="Filtros del portafolio">
        {doc.projectFilters.map((f, i) => (
          <div key={f.id} className="flex items-start gap-3"><div className="flex-1"><LText label="Filtro" value={f.label} onChange={(v) => update((d) => (d.projectFilters[i].label = v))} /></div>
            <Move i={i} n={doc.projectFilters.length} onMove={(to) => update((d) => move(d.projectFilters, i, to))} onDelete={() => update((d) => void d.projectFilters.splice(i, 1))} /></div>
        ))}
        <button className="btn btn-ghost !min-h-[38px] !text-sm" onClick={() => update((d) => d.projectFilters.push({ id: slugify("f-" + uid()), label: { es: "Nuevo filtro", en: "New filter" } }))}><Plus size={14} /> Agregar filtro</button>
      </Card>
    </>
  );
}
