"use client";
import { Plus } from "lucide-react";
import { useAdmin, uid } from "@/components/admin/store";
import { Area, Card, LText, Media, Move, Text, Toggle, move, slugify } from "@/components/admin/fields";
import { Item, Badge } from "@/components/admin/Item";
import { iconNames } from "@/components/icons";

export default function Categorias() {
  const { doc, update } = useAdmin();
  if (!doc) return null;
  const n = doc.categories.length;
  return (
    <>
      <div className="flex items-center justify-between"><h1 className="text-3xl font-bold">Categorías</h1>
        <button className="btn btn-primary !min-h-[40px] !text-sm" onClick={() => update((d) => d.categories.push({ id: "cat-" + uid(), slug: "nueva-categoria-" + uid().slice(0, 4), icon: "sparkles", image: "", title: { es: "Nueva categoría", en: "New category" }, summary: { es: "", en: "" }, intro: { es: "", en: "" }, active: false, featured: true }))}><Plus size={15} /> Nueva categoría</button></div>
      <p className="text-sm text-white/55">El orden de esta lista es el orden en que aparecen en el sitio. Desactiva una categoría para ocultarla sin borrarla.</p>
      {doc.categories.map((c, i) => (
        <Item key={c.id} title={c.title.es} subtitle={`/servicios/${c.slug} · ${doc.services.filter((s) => s.categoryId === c.id).length} servicios`}
          badge={<Badge on={c.active} label={c.active ? "Activa" : "Oculta"} />}
          actions={<Move i={i} n={n} onMove={(to) => update((d) => move(d.categories, i, to))}
            onDelete={() => update((d) => { d.categories.splice(i, 1); d.services = d.services.filter((s) => s.categoryId !== c.id); })} />}>
          <div className="flex flex-wrap gap-6"><Toggle label="Activa" checked={c.active} onChange={(v) => update((d) => (d.categories[i].active = v))} />
            <Toggle label="Destacada en inicio" checked={c.featured} onChange={(v) => update((d) => (d.categories[i].featured = v))} /></div>
          <LText label="Nombre" value={c.title} onChange={(v) => update((d) => (d.categories[i].title = v))} />
          <LText label="Descripción corta (al pasar el cursor)" area rows={2} value={c.summary} onChange={(v) => update((d) => (d.categories[i].summary = v))} />
          <LText label="Introducción de la página" area value={c.intro} onChange={(v) => update((d) => (d.categories[i].intro = v))} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="URL (slug)" value={c.slug} hint="Cambiarlo cambia la dirección pública de la categoría." onChange={(v) => update((d) => (d.categories[i].slug = slugify(v)))} />
            <label><span className="adm-label">Icono</span><select className="field" value={c.icon} onChange={(e) => update((d) => (d.categories[i].icon = e.target.value))}>{iconNames.map((x) => <option key={x}>{x}</option>)}</select></label>
          </div>
          <Media label="Imagen de portada" value={c.image} onChange={(v) => update((d) => (d.categories[i].image = v))} />
          <Media label="Video corto para el hover (opcional)" accept="video/*" value={c.video ?? ""} onChange={(v) => update((d) => (d.categories[i].video = v || undefined))} />
          <Card title="SEO">
            <LText label="Título SEO" value={c.seo?.title ?? { es: "", en: "" }} onChange={(v) => update((d) => { d.categories[i].seo = { description: { es: "", en: "" }, ...d.categories[i].seo, title: v }; })} />
            <LText label="Descripción SEO" area rows={2} value={c.seo?.description ?? { es: "", en: "" }} onChange={(v) => update((d) => { d.categories[i].seo = { title: { es: "", en: "" }, ...d.categories[i].seo, description: v }; })} />
          </Card>
        </Item>
      ))}
    </>
  );
}
