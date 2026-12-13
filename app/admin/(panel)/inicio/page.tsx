"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useAdmin, uid } from "@/components/admin/store";
import { Area, Card, Gallery, LList2, LText, Media, Move, Text, move } from "@/components/admin/fields";
import { iconNames } from "@/components/icons";
import { defaultUi } from "@/lib/seed";

export default function Inicio() {
  const { doc, update } = useAdmin();
  const [q, setQ] = useState("");
  if (!doc) return null;
  const h = doc.hero;
  const keys = Object.keys({ ...defaultUi, ...doc.ui }).filter((k) => !q || k.includes(q.toLowerCase()) || (doc.ui[k]?.es ?? "").toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1 className="text-3xl font-bold">Inicio y textos</h1>

      <Card title="Hero principal">
        <LText label="Texto superior" value={h.eyebrow} onChange={(v) => update((d) => (d.hero.eyebrow = v))} />
        <LText label="Título (parte normal)" value={h.titleLead} onChange={(v) => update((d) => (d.hero.titleLead = v))} />
        <LText label="Título (palabra con degradado)" value={h.titleAccent} onChange={(v) => update((d) => (d.hero.titleAccent = v))} />
        <LText label="Descripción" area value={h.text} onChange={(v) => update((d) => (d.hero.text = v))} />
        <LText label="Botón principal" value={h.ctaPrimary} onChange={(v) => update((d) => (d.hero.ctaPrimary = v))} />
        <LText label="Botón secundario" value={h.ctaSecondary} onChange={(v) => update((d) => (d.hero.ctaSecondary = v))} />
      </Card>

      <Card title="Carrusel del hero (imágenes o videos)" actions={<button className="btn btn-ghost !min-h-[36px] !text-xs" onClick={() => update((d) => d.hero.slides.push({ id: uid(), image: "", label: { es: "", en: "" } }))}><Plus size={14} /> Slide</button>}>
        {h.slides.map((s, i) => (
          <div key={s.id} className="space-y-4 rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Slide {i + 1}</p>
              <Move i={i} n={h.slides.length} onMove={(to) => update((d) => move(d.hero.slides, i, to))} onDelete={() => update((d) => void d.hero.slides.splice(i, 1))} /></div>
            <Media label="Imagen (también sirve de póster del video)" value={s.image} onChange={(v) => update((d) => (d.hero.slides[i].image = v))} />
            <Media label="Video de fondo (opcional, mp4/webm)" accept="video/*" value={s.video ?? ""} onChange={(v) => update((d) => (d.hero.slides[i].video = v || undefined))} />
            <LText label="Etiqueta (accesibilidad)" value={s.label} onChange={(v) => update((d) => (d.hero.slides[i].label = v))} />
          </div>
        ))}
      </Card>

      <Card title="Bloque «Tecnología que conecta»">
        {doc.pillars.map((p, i) => (
          <div key={p.id} className="grid gap-3 rounded-xl border border-white/10 p-4 sm:grid-cols-[120px_1fr_1fr]">
            <label><span className="adm-label">Icono</span><select className="field" value={p.icon} onChange={(e) => update((d) => (d.pillars[i].icon = e.target.value))}>{iconNames.map((n) => <option key={n}>{n}</option>)}</select></label>
            <LText label="Título" value={p.title} onChange={(v) => update((d) => (d.pillars[i].title = v))} />
            <LText label="Texto" value={p.text} onChange={(v) => update((d) => (d.pillars[i].text = v))} />
          </div>
        ))}
      </Card>

      <Card title="Experiencias personalizadas / CTA final">
        <LText label="Título" value={doc.custom.title} onChange={(v) => update((d) => (d.custom.title = v))} />
        <LText label="Descripción" area value={doc.custom.text} onChange={(v) => update((d) => (d.custom.text = v))} />
        <LList2 label="Posibilidades de personalización" value={doc.custom.items} onChange={(v) => update((d) => (d.custom.items = v))} />
        <LText label="Botón (cotización)" value={doc.custom.button} onChange={(v) => update((d) => (d.custom.button = v))} />
        <LText label="Botón (WhatsApp)" value={doc.custom.whatsappButton} onChange={(v) => update((d) => (d.custom.whatsappButton = v))} />
      </Card>

      <Card title="Nosotros">
        <LText label="Texto superior" value={doc.about.eyebrow} onChange={(v) => update((d) => (d.about.eyebrow = v))} />
        <LText label="Título" value={doc.about.title} onChange={(v) => update((d) => (d.about.title = v))} />
        {doc.about.paragraphs.map((p, i) => (
          <LText key={i} label={`Párrafo ${i + 1}`} area rows={4} value={p} onChange={(v) => update((d) => (d.about.paragraphs[i] = v))} />
        ))}
        {doc.about.stats.map((st, i) => (
          <div key={st.id} className="grid gap-3 sm:grid-cols-[140px_1fr]">
            <Text label="Cifra" value={st.value} onChange={(v) => update((d) => (d.about.stats[i].value = v))} />
            <LText label="Etiqueta" value={st.label} onChange={(v) => update((d) => (d.about.stats[i].label = v))} />
          </div>
        ))}
        <Media label="Imagen" value={doc.about.image} onChange={(v) => update((d) => (d.about.image = v))} />
      </Card>

      <Card title="Sección de marca (video)">
        <Text label="Texto superior" value={doc.brand.eyebrow} onChange={(v) => update((d) => (d.brand.eyebrow = v))} />
        <LText label="Título línea 1" value={doc.brand.title1} onChange={(v) => update((d) => (d.brand.title1 = v))} />
        <LText label="Título línea 2 (degradado)" value={doc.brand.title2} onChange={(v) => update((d) => (d.brand.title2 = v))} />
        <LText label="Subtítulo" value={doc.brand.subtitle} onChange={(v) => update((d) => (d.brand.subtitle = v))} />
        <Media label="Imagen / póster" value={doc.brand.poster} onChange={(v) => update((d) => (d.brand.poster = v))} />
        <Media label="Video de presentación (el botón de reproducción aparece al cargarlo)" accept="video/*" value={doc.brand.video} onChange={(v) => update((d) => (d.brand.video = v))} />
      </Card>

      <Card title="Traducciones y textos de la interfaz (ES / EN)">
        <Text label="Buscar" value={q} onChange={setQ} placeholder="p. ej. cotización, botón, footer…" />
        <div className="space-y-4">
          {keys.map((k) => (
            <div key={k}>
              <p className="mb-1 font-mono text-[11px] text-white/35">{k}</p>
              <LText label={k} value={doc.ui[k] ?? defaultUi[k as keyof typeof defaultUi]} area={(doc.ui[k]?.es ?? "").length > 70} rows={2}
                onChange={(v) => update((d) => (d.ui[k] = v))} />
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
