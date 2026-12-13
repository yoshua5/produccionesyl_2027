import type { MetadataRoute } from "next";
import { getPublishedSite } from "@/lib/content";
import { href, siteUrl } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const doc = await getPublishedSite();
  const paths = ["/", "/proyectos", "/cotizar"];
  const slug = new Map(doc.categories.filter((c) => c.active).map((c) => [c.id, c.slug]));
  slug.forEach((s) => paths.push(`/servicios/${s}`));
  doc.services.filter((s) => s.active && slug.has(s.categoryId)).forEach((s) => paths.push(`/servicios/${slug.get(s.categoryId)}/${s.slug}`));
  return paths.flatMap((p) => (["es", "en"] as const).map((l) => ({
    url: `${siteUrl}${href(l, p)}`,
    changeFrequency: p === "/" ? "weekly" as const : "monthly" as const,
    priority: p === "/" ? 1 : p.split("/").length > 3 ? 0.6 : 0.8,
    alternates: { languages: { es: `${siteUrl}${href("es", p)}`, en: `${siteUrl}${href("en", p)}` } },
  })));
}
