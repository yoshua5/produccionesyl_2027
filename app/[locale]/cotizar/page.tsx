import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { isLang, tx } from "@/lib/i18n";
import { buildMeta } from "@/lib/meta";
import { QuoteForm } from "@/components/QuoteForm";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const doc = await getSite();
  return buildMeta(doc, locale, doc.pages.quote, "/cotizar");
}

export default async function Quote({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const doc = await getSite();
  const t = (k: string) => tx(doc.ui[k], lang);
  const groups = doc.categories.filter((c) => c.active).map((c) => ({
    id: c.id, title: tx(c.title, lang),
    services: doc.services.filter((s) => s.active && s.categoryId === c.id).map((s) => ({ id: s.id, title: tx(s.title, lang) })),
  })).filter((g) => g.services.length);
  return (
    <div className="container-x max-w-3xl pb-4 pt-32">
      <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-bold"><span className="text-gradient">{t("quote.title")}</span></h1>
      <p className="mb-10 mt-4 text-white/75">{t("quote.text")}</p>
      <QuoteForm groups={groups} />
    </div>
  );
}
