"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { Img, Vid } from "./Media";
import { Particles } from "./Particles";
import { WhatsAppIcon } from "./icons";
import { useSite } from "./site-context";

export type HeroProps = {
  eyebrow: string; lead: string; accent: string; text: string; primary: string; secondary: string;
  slides: { id: string; image: string; video?: string; label: string }[];
};

export function Hero({ eyebrow, lead, accent, text, primary, secondary, slides }: HeroProps) {
  const { href, t } = useSite();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);

  useEffect(() => {
    if (reduce || paused || slides.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [reduce, paused, slides.length]);

  const s = slides[i];
  return (
    <section ref={ref} className="relative isolate flex min-h-[640px] h-[92svh] max-h-[860px] items-center overflow-hidden"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label={eyebrow}>
      <motion.div className="absolute inset-0 -z-20" style={{ y }}>
        <AnimatePresence mode="sync">
          {s && (
            <motion.div key={s.id} className="absolute inset-0 scale-[1.04]"
              initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1.04 }} exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 1.4, ease: "easeOut" }}>
              {s.video ? <Vid src={s.video} poster={s.image} /> : <Img src={s.image} alt={s.label} priority={i === 0} sizes="100vw" className="object-[70%_center] saturate-[.8] brightness-[.85] blur-[1.5px]" />}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      {/* Legibilidad del texto sobre cualquier imagen/video */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,6,15,.96)_0%,rgba(5,6,15,.84)_36%,rgba(5,6,15,.45)_70%,rgba(5,6,15,.55)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[#05060f]/55 sm:hidden" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-bg/80 to-transparent" />
      <Particles className="absolute inset-0 -z-10 h-full w-full opacity-70" />

      <div className="container-x pt-20">
        <p className="mb-5 text-[0.68rem] font-medium tracking-[0.32em] text-white/80 sm:text-xs">{eyebrow}</p>
        <h1 className="max-w-[16ch] text-[clamp(2.4rem,6.2vw,4.4rem)] font-bold leading-[1.04] text-white sm:max-w-[14ch] lg:max-w-[15ch]">
          {lead} <span className="text-gradient">{accent}</span>
        </h1>
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-white/85">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={href("/#categorias")} className="btn btn-primary"><Play size={16} fill="currentColor" /> {primary}</Link>
          <Link href={href("/cotizar")} className="btn btn-ghost"><WhatsAppIcon /> {secondary}</Link>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-7 flex justify-center gap-2" role="tablist" aria-label="Slides">
          {slides.map((sl, n) => (
            <button key={sl.id} role="tab" aria-selected={n === i} aria-label={`${n + 1}: ${sl.label}`} onClick={() => setI(n)}
              className="grid h-6 w-6 place-items-center">
              <span className={`block h-2 rounded-full transition-all ${n === i ? "w-6 bg-accent" : "w-2 bg-white/35 hover:bg-white/60"}`} />
            </button>
          ))}
        </div>
      )}
      <span className="sr-only" aria-live="polite">{t("nav.home")}: {s?.label}</span>
    </section>
  );
}
