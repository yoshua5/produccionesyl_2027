"use client";
import { useAdmin } from "@/components/admin/store";
import { Card, LText, Media, Text, Toggle } from "@/components/admin/fields";
import type { FontId } from "@/lib/types";

const FONTS: [FontId, string][] = [["space-grotesk", "Space Grotesk"], ["inter", "Inter"], ["sora", "Sora"]];
const PAGES = [["home", "Inicio"], ["projects", "Proyectos"], ["quote", "Cotización"]] as const;

export default function Ajustes() {
  const { doc, update } = useAdmin();
  if (!doc) return null;
  const s = doc.settings;
  const Color = ({ k, label }: { k: "accent" | "accent2" | "cyan" | "bg"; label: string }) => (
    <label className="block"><span className="adm-label">{label}</span><div className="flex gap-2"><input type="color" className="h-12 w-14 cursor-pointer rounded-lg border border-white/12 bg-transparent" value={s.theme[k]} onChange={(e) => update((d) => (d.settings.theme[k] = e.target.value))} />
      <input className="field" value={s.theme[k]} onChange={(e) => update((d) => (d.settings.theme[k] = e.target.value))} /></div></label>
  );
  return (
    <>
      <h1 className="text-3xl font-bold">Ajustes</h1>
      <Card title="Marca">
        <Text label="Nombre" value={s.brand.name} onChange={(v) => update((d) => (d.settings.brand.name = v))} />
        <Media label="Logotipo (PNG/SVG con fondo transparente). Vacío = se muestra el nombre." value={s.brand.logo} onChange={(v) => update((d) => (d.settings.brand.logo = v))} />
      </Card>
      <Card title="Datos de contacto">
        <Text label="WhatsApp (formato internacional, solo números)" placeholder="5215512345678" value={s.contact.whatsapp} onChange={(v) => update((d) => (d.settings.contact.whatsapp = v.replace(/[^\d]/g, "")))} />
        <div className="grid gap-4 sm:grid-cols-2"><Text label="Correo" type="email" value={s.contact.email} onChange={(v) => update((d) => (d.settings.contact.email = v))} /><Text label="Teléfono" value={s.contact.phone} onChange={(v) => update((d) => (d.settings.contact.phone = v))} /><Text label="Teléfono 2 (opcional)" value={s.contact.phone2 ?? ""} onChange={(v) => update((d) => (d.settings.contact.phone2 = v))} /></div>
        <LText label="Dirección" value={s.contact.address} onChange={(v) => update((d) => (d.settings.contact.address = v))} />
        <LText label="Horario" value={s.contact.hours} onChange={(v) => update((d) => (d.settings.contact.hours = v))} />
      </Card>
      <Card title="Redes sociales (URL completa)">
        <div className="grid gap-4 sm:grid-cols-2">
          {(Object.keys(s.social) as (keyof typeof s.social)[]).map((k) => <Text key={k} label={k[0].toUpperCase() + k.slice(1)} placeholder="https://…" value={s.social[k]} onChange={(v) => update((d) => (d.settings.social[k] = v))} />)}
        </div>
      </Card>
      <Card title="Colores y tipografías">
        <div className="grid gap-4 sm:grid-cols-2"><Color k="accent" label="Violeta (acento)" /><Color k="accent2" label="Azul eléctrico" /><Color k="cyan" label="Cyan" /><Color k="bg" label="Fondo" /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label><span className="adm-label">Fuente de títulos</span><select className="field" value={s.theme.fontDisplay} onChange={(e) => update((d) => (d.settings.theme.fontDisplay = e.target.value as FontId))}>{FONTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
          <label><span className="adm-label">Fuente de texto</span><select className="field" value={s.theme.fontBody} onChange={(e) => update((d) => (d.settings.theme.fontBody = e.target.value as FontId))}>{FONTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        </div>
      </Card>
      <Card title="Precios">
        <Toggle label="Mostrar precios públicamente (se capturan en cada servicio)" checked={s.showPrices} onChange={(v) => update((d) => (d.settings.showPrices = v))} />
      </Card>
      {PAGES.map(([k, label]) => (
        <Card key={k} title={`SEO · ${label}`}>
          <LText label="Título" value={doc.pages[k].title} onChange={(v) => update((d) => (d.pages[k].title = v))} />
          <LText label="Descripción" area rows={2} value={doc.pages[k].description} onChange={(v) => update((d) => (d.pages[k].description = v))} />
          <Media label="Imagen Open Graph (1200×630)" value={doc.pages[k].image ?? ""} onChange={(v) => update((d) => (d.pages[k].image = v || undefined))} />
        </Card>
      ))}
    </>
  );
}
