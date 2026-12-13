"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Img } from "./Media";
import { Icon } from "./icons";

export function CategoryCard({ href, title, summary, image, video, icon, big, priority }: {
  href: string; title: string; summary: string; image: string; video?: string; icon: string; big?: boolean; priority?: boolean;
}) {
  const vref = useRef<HTMLVideoElement>(null);
  const play = () => { vref.current?.play().catch(() => {}); };
  const stop = () => { if (vref.current) { vref.current.pause(); vref.current.currentTime = 0; } };
  return (
    <Link href={href} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}
      className={clsx("cat-card group block", big ? "aspect-[4/3]" : "aspect-[16/11]")}>
      <div className="media absolute inset-0">
        <Img src={image} alt="" priority={priority} className="saturate-[.72] brightness-[.72] contrast-[1.05]" />
        {video && <video ref={vref} src={video} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] from-[8%] via-[#05060f]/70 via-[38%] to-[#05060f]/10" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="desc mb-3 max-w-[34ch] text-[0.82rem] leading-snug text-white/80">{summary}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Icon name={icon} className="text-white/90" size={24} />
            <h3 className="font-display text-[1.2rem] font-semibold leading-tight text-white">{title}</h3>
          </div>
          <ArrowRight className="arrow shrink-0" size={20} aria-hidden />
        </div>
      </div>
    </Link>
  );
}
