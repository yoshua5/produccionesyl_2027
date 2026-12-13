"use client";
import Image from "next/image";
import clsx from "clsx";

const supa = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : "";
const optimizable = (src: string) => src.startsWith("/") || (supa !== "" && src.includes(supa));

/** Imagen responsive y lazy. Usa next/image para archivos propios; <img> para URLs externas. */
export function Img({
  src, alt = "", className, priority, sizes = "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw",
}: { src: string; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  if (!src) return <div className={clsx("bg-gradient-to-br from-[#14122e] to-[#07081a]", className)} aria-hidden />;
  if (optimizable(src))
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx("object-cover", className)} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={clsx("absolute inset-0 h-full w-full object-cover", className)} />;
}

/** Video corto en bucle, silenciado. */
export function Vid({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  return (
    <video src={src} poster={poster} muted loop playsInline autoPlay preload="metadata"
      className={clsx("absolute inset-0 h-full w-full object-cover", className)} />
  );
}
