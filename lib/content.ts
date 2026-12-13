import "server-only";
import { cache } from "react";
import { draftMode } from "next/headers";
import { unstable_cache } from "next/cache";
import { adminDb } from "./supabase/admin";
import { defaultUi, seedDoc } from "./seed";
import type { SiteDoc } from "./types";

/** Completa un documento guardado con valores por defecto (campos nuevos no rompen el sitio). */
export function normalize(raw: Partial<SiteDoc> | null | undefined): SiteDoc {
  const d = raw ?? {};
  return {
    ...seedDoc,
    ...d,
    settings: {
      ...seedDoc.settings,
      ...d.settings,
      brand: { ...seedDoc.settings.brand, ...d.settings?.brand },
      contact: { ...seedDoc.settings.contact, ...d.settings?.contact },
      social: { ...seedDoc.settings.social, ...d.settings?.social },
      theme: { ...seedDoc.settings.theme, ...d.settings?.theme },
    },
    ui: { ...defaultUi, ...d.ui },
    hero: { ...seedDoc.hero, ...d.hero },
    custom: { ...seedDoc.custom, ...d.custom },
    brand: { ...seedDoc.brand, ...d.brand },
    about: { ...seedDoc.about, ...d.about },
    pages: { ...seedDoc.pages, ...d.pages },
    categories: d.categories ?? seedDoc.categories,
    services: d.services ?? seedDoc.services,
    projects: d.projects ?? seedDoc.projects,
    projectFilters: d.projectFilters ?? seedDoc.projectFilters,
    pillars: d.pillars ?? seedDoc.pillars,
  } as SiteDoc;
}

type Row = { draft: SiteDoc | null; published: SiteDoc | null } | null;

async function readRow(): Promise<Row> {
  const db = adminDb();
  if (!db) return null;
  const { data, error } = await db.from("site_content").select("draft,published").eq("id", "site").maybeSingle();
  if (error) {
    console.error("[content] no se pudo leer site_content:", error.message);
    return null;
  }
  return data as Row;
}

const readPublishedCached = unstable_cache(
  async () => normalize((await readRow())?.published),
  ["site-published"],
  { tags: ["site"], revalidate: 300 },
);

/** Contenido publicado (sin cookies/draft). Para sitemap, generateStaticParams, etc. */
export const getPublishedSite = cache(() => readPublishedCached());

/** Contenido para renderizar: si el admin activó la vista previa, devuelve el borrador. */
export const getSite = cache(async (): Promise<SiteDoc> => {
  let preview = false;
  try {
    preview = (await draftMode()).isEnabled;
  } catch {
    preview = false;
  }
  if (preview) {
    const row = await readRow();
    return normalize(row?.draft ?? row?.published);
  }
  return readPublishedCached();
});

/** Borrador para el panel (sin caché). */
export async function getDraft(): Promise<{ doc: SiteDoc; hasPublished: boolean; persisted: boolean }> {
  const row = await readRow();
  return {
    doc: normalize(row?.draft ?? row?.published),
    hasPublished: Boolean(row?.published),
    persisted: Boolean(adminDb()),
  };
}
