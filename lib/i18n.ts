import type { L, Lang } from "./types";

export const DEFAULT_LANG: Lang = "es";
export const isLang = (v: string | undefined): v is Lang => v === "es" || v === "en";

export function tx(v: L | undefined, lang: Lang): string {
  if (!v) return "";
  return v[lang] || v.es || v.en || "";
}
export function txList(v: { es: string[]; en: string[] } | undefined, lang: Lang): string[] {
  if (!v) return [];
  const list = v[lang]?.length ? v[lang] : v.es;
  return (list ?? []).filter(Boolean);
}

/** Construye una URL interna respetando el prefijo de idioma (ES sin prefijo, EN con /en). */
export function href(lang: Lang, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return p === "/" ? "/en" : `/en${p}`;
  return p;
}

export function waLink(number: string | undefined, text: string): string {
  const digits = (number ?? "").replace(/\D/g, "");
  const q = `text=${encodeURIComponent(text)}`;
  return digits ? `https://wa.me/${digits}?${q}` : `https://wa.me/?${q}`;
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://produccionesyl.com").replace(/\/$/, "");
