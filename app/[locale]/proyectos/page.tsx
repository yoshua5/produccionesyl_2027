import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { href, isLang, tx } from "@/lib/i18n";
import { buildMeta } from "@/lib/meta";
import { ProjectsGallery } from "@/components/ProjectsGallery";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const doc = await getSite();
  return buildMeta(doc, locale, doc.pages.projects, "/proyectos");
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const doc = await getSite();
  const t = (k: string) => tx(doc.ui[k], lang);
  const catSlug = new Map(doc.categories.map((c) => [c.id, c.slug]));
  const projects = doc.projects.filter((p) => p.active).map((p) => ({
    id: p.id, type: p.type, title: tx(p.title, lang), description: tx(p.description, lang), image: p.image, video: p.video, gallery: p.gallery,
    services: p.services.map((id) => doc.services.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => Boolean(s && catSlug.has(s.categoryId)))
      .map((s) => ({ id: s.id, title: tx(s.title, lang), href: href(lang, `/servicios/${catSlug.get(s.categoryId)}/${s.slug}`) })),
  }));
  return (
    <div className="container-x pb-4 pt-32">
      <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] font-bold"><span className="text-gradient">{t("projects.title")}</span></h1>
      <p className="mt-4 max-w-xl text-white/75">{t("projects.text")}</p>
      <div className="mt-10">
        <ProjectsGallery projects={projects} filters={doc.projectFilters.map((f) => ({ id: f.id, label: tx(f.label, lang) }))} />
      </div>
    </div>
  );
}
