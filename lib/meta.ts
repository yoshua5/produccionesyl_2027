import type { Metadata } from "next";
import type { Lang, Seo, SiteDoc } from "./types";
import { href, siteUrl, tx } from "./i18n";

export function absolute(url: string) {
  if (!url) return "";
  return url.startsWith("http") ? url : `${siteUrl}${url}`;
}

export function buildMeta(doc: SiteDoc, lang: Lang, seo: Seo | undefined, path: string, fallbackImage?: string): Metadata {
  const base = doc.pages.home;
  const title = tx(seo?.title, lang) || tx(base.title, lang);
  const description = tx(seo?.description, lang) || tx(base.description, lang);
  const image = absolute(seo?.image || fallbackImage || doc.hero.slides[0]?.image || "");
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}${href(lang, path)}`,
      languages: { es: `${siteUrl}${href("es", path)}`, en: `${siteUrl}${href("en", path)}`, "x-default": `${siteUrl}${href("es", path)}` },
    },
    openGraph: {
      type: "website", siteName: doc.settings.brand.name, title, description,
      url: `${siteUrl}${href(lang, path)}`, locale: lang === "es" ? "es_MX" : "en_US",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}
