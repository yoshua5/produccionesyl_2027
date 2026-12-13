"use client";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { Img } from "./Media";
import { useSite } from "./site-context";

export function BrandVideo({ eyebrow, title1, title2, subtitle, video, poster }: {
  eyebrow: string; title1: string; title2: string; subtitle: string; video: string; poster: string;
}) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <section className="container-x">
      <div className="hairline relative grid overflow-hidden rounded-2xl bg-[#080a1a] md:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[260px] md:min-h-[320px]">
          <Img src={poster} alt="" sizes="(min-width:768px) 55vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080a1a]/10 to-[#080a1a] max-md:bg-gradient-to-t max-md:from-[#080a1a] max-md:to-transparent" />
          {video && (
            <button onClick={() => setOpen(true)} aria-label={t("brand.play")}
              className="absolute right-6 top-1/2 z-10 grid h-16 w-16 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/30 backdrop-blur transition hover:scale-110 hover:border-cyan hover:shadow-[0_0_30px_-4px_var(--yl-cyan)] max-md:right-1/2 max-md:translate-x-1/2">
              <Play size={22} fill="currentColor" className="ml-0.5" />
            </button>
          )}
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="mb-3 text-[0.68rem] tracking-[0.32em] text-white/70">{eyebrow}</p>
          <h2 className="text-[clamp(2.2rem,4.6vw,3.4rem)] font-bold leading-[1.02]">
            {title1}<br /><span className="text-gradient">{title2}</span>
          </h2>
          <p className="mt-4 text-white/80">{subtitle}</p>
        </div>
      </div>
      {open && video && (
        <div role="dialog" aria-modal="true" aria-label={title1 + " " + title2} className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} onClick={() => setOpen(false)} aria-label={t("menu.close")} className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full border border-white/30"><X size={18} /></button>
            <video src={video} controls autoPlay playsInline className="aspect-video w-full rounded-xl bg-black" />
          </div>
        </div>
      )}
    </section>
  );
}
