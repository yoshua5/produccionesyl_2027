"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useAdmin, uid } from "@/components/admin/store";
import { Card, Gallery, LList2, LText, Media, Move, Text, Toggle, slugify } from "@/components/admin/fields";
import { Item, Badge } from "@/components/admin/Item";

export default function Servicios() {
  const { doc, update } = useAdmin();
  const [cat, setCat] = useState<string>("");
  if (!doc) return null;
  const current = cat || doc.categories[0]?.id || "";
  const idxs = doc.services.map((s, i) => (s.categoryId === current ? i : -1)).filter((i) => i >= 0);
  const price = doc.settings.showPrices;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-bold">Servicios</h1>
        <button className="btn btn-primary !min-h-[40px] !text-sm" disabled={!current} onClick={() => update((d) => d.services.push({
          id: "svc-" + uid(), categoryId: current, slug: "nuevo-servicio-" + uid().slice(0, 4), title: { es: "Nuevo servicio", en: "New service" }, summary: { es: "", en: "" }, description: { es: "", en: "" },
          image: "", gallery: [], features: { es: [], en: [] }, customization: { es: [], en: [] }, requirements: { es: "", en: "" }, eventTypes: { es: [], en: [] }, related: [], active: false, featured: false,
        }))}><Plus size={15} /> Nuevo servicio</button></div>
      <div className="flex flex-wrap gap-2" role="tablist">
        {doc.categories.map((c) => (
          <button key={c.id} role="tab" aria-selected={c.id === current} onClick={() => setCat(c.id)}
            className={`rounded-full border px-4 py-2 text-sm ${c.id === current ? "border-accent bg-accent/20" : "border-white/15 text-white/65"}`}>{c.title.es} <span className="text-white/40">{doc.services.filter((s) => s.categoryId === c.id).length}</span></button>
        ))}
      </div>
      {idxs.map((gi, pos) => {
        const s = doc.services[gi];
        const set = (fn: (x: typeof s) => void) => update((d) => fn(d.services[gi]));
        return (
          <Item key={s.id} title={s.title.es} subtitle={`${s.title.en} · /${s.slug}`}
            badge={<><Badge on={s.active} label={s.active ? "Activo" : "Oculto"} />{s.featured && <Badge on label="Destacado" />}</>}
            actions={<Move i={pos} n={idxs.length}
              onMove={(to) => update((d) => { const a = idxs[pos], b = idxs[to]; [d.services[a], d.services[b]] = [d.services[b], d.services[a]]; })}
              onDelete={() => update((d) => { d.services.splice(gi, 1); d.services.forEach((x) => (x.related = x.related.filter((r) => r !== s.id))); d.projects.forEach((p) => (p.services = p.services.filter((r) => r !== s.id))); })} />}>
            <div className="flex flex-wrap gap-6"><Toggle label="Activo" checked={s.active} onChange={(v) => set((x) => (x.active = v))} /><Toggle label="Destacado en inicio" checked={s.featured} onChange={(v) => set((x) => (x.featured = v))} /></div>
            <LText label="Nombre" value={s.title} onChange={(v) => set((x) => (x.title = v))} />
            <LText label="Resumen" area rows={2} value={s.summary} onChange={(v) => set((x) => (x.summary = v))} />
            <LText label="Descripción comercial" area rows={5} value={s.description} onChange={(v) => set((x) => (x.description = v))} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Text label="URL (slug)" value={s.slug} onChange={(v) => set((x) => (x.slug = slugify(v)))} />
              <label><span className="adm-label">Categoría</span><select className="field" value={s.categoryId} onChange={(e) => set((x) => (x.categoryId = e.target.value))}>{doc.categories.map((c) => <option key={c.id} value={c.id}>{c.title.es}</option>)}</select></label>
            </div>
            {price && <Text label="Precio (visible porque activaste «mostrar precios»)" value={s.price ?? ""} onChange={(v) => set((x) => (x.price = v || undefined))} />}
            <Media label="Imagen principal" value={s.image} onChange={(v) => set((x) => (x.image = v))} />
            <Media label="Video principal (opcional)" accept="video/*" value={s.video ?? ""} onChange={(v) => set((x) => (x.video = v || undefined))} />
            <Gallery label="Galería multimedia" value={s.gallery} onChange={(v) => set((x) => (x.gallery = v))} />
            <LList2 label="Características" value={s.features} onChange={(v) => set((x) => (x.features = v))} />
            <LList2 label="Opciones de personalización" value={s.customization} onChange={(v) => set((x) => (x.customization = v))} />
            <LText label="Requerimientos técnicos" area rows={3} value={s.requirements} onChange={(v) => set((x) => (x.requirements = v))} />
            <LList2 label="Eventos recomendados" value={s.eventTypes} onChange={(v) => set((x) => (x.eventTypes = v))} />
            <div>
              <span className="adm-label">Servicios relacionados</span>
              <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto rounded-lg border border-white/10 p-3">
                {doc.services.filter((o) => o.id !== s.id).map((o) => {
                  const on = s.related.includes(o.id);
                  return <button type="button" key={o.id} aria-pressed={on} onClick={() => set((x) => (x.related = on ? x.related.filter((r) => r !== o.id) : [...x.related, o.id]))}
                    className={`rounded-full border px-3 py-1 text-xs ${on ? "border-accent bg-accent/20" : "border-white/15 text-white/60"}`}>{o.title.es}</button>;
                })}
              </div>
            </div>
            <Card title="SEO">
              <LText label="Título SEO" value={s.seo?.title ?? { es: "", en: "" }} onChange={(v) => set((x) => (x.seo = { description: { es: "", en: "" }, ...x.seo, title: v }))} />
              <LText label="Descripción SEO" area rows={2} value={s.seo?.description ?? { es: "", en: "" }} onChange={(v) => set((x) => (x.seo = { title: { es: "", en: "" }, ...x.seo, description: v }))} />
            </Card>
          </Item>
        );
      })}
    </>
  );
}
