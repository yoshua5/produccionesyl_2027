"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import clsx from "clsx";
import { Img } from "./Media";
import { useSite } from "./site-context";

export type GalleryProject = {
  id: string; type: string; title: string; description: string; image: string; video?: string; gallery: string[];
  services: { id: string; title: string; href: string }[];
};

export function ProjectsGallery({ projects, filters }: { projects: GalleryProject[]; filters: { id: string; label: string }[] }) {
  const { t } = useSite();
  const [f, setF] = useState("all");
  const [open, setOpen] = useState<GalleryProject | null>(null);
  const used = filters.filter((x) => projects.some((p) => p.type === x.id));
  const list = f === "all" ? projects : projects.filter((p) => p.type === f);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  if (!projects.length) return <p className="hairline rounded-2xl p-10 text-center text-white/70">{t("projects.empty")}</p>;
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {[{ id: "all", label: t("projects.all") }, ...used].map((x) => (
          <button key={x.id} role="tab" aria-selected={f === x.id} onClick={() => setF(x.id)}
            className={clsx("rounded-full border px-4 py-2 text-sm transition", f === x.id ? "border-accent bg-accent/20 text-white" : "border-white/15 text-white/70 hover:border-white/40")}>{x.label}</button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.id}>
            <button onClick={() => setOpen(p)} className="cat-card group block w-full text-left aspect-[4/3]">
              <div className="media absolute inset-0"><Img src={p.image} alt={p.title} /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5"><h3 className="font-display text-lg font-semibold">{p.title}</h3></div>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-[80] overflow-y-auto bg-black/85 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="relative mx-auto my-8 max-w-4xl rounded-2xl border border-white/10 bg-[#080a1a] p-5 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} aria-label={t("menu.close")} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/40"><X size={16} /></button>
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
              {open.video ? <video src={open.video} controls playsInline className="h-full w-full" poster={open.image} /> : <Img src={open.image} alt={open.title} sizes="900px" />}
            </div>
            <h2 className="mt-6 text-2xl font-bold">{open.title}</h2>
            <p className="mt-3 whitespace-pre-line text-white/80">{open.description}</p>
            {open.services.length > 0 && (
              <div className="mt-5"><p className="adm-label">{t("projects.servicesUsed")}</p>
                <ul className="flex flex-wrap gap-2">{open.services.map((s) => <li key={s.id}><a href={s.href} className="hairline inline-block rounded-full px-3 py-1.5 text-sm hover:text-cyan">{s.title}</a></li>)}</ul></div>
            )}
            {open.gallery.length > 0 && (
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">{open.gallery.map((g) => <li key={g} className="relative aspect-[4/3] overflow-hidden rounded-lg"><Img src={g} alt="" sizes="300px" /></li>)}</ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
