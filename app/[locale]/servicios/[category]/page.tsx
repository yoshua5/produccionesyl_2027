import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getPublishedSite, getSite } from "@/lib/content";
import { href, isLang, tx } from "@/lib/i18n";
import { buildMeta } from "@/lib/meta";
import { Img } from "@/components/Media";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { AddToQuote } from "@/components/AddToQuote";

export const revalidate = 300;

export async function generateStaticParams() {
  const doc = await getPublishedSite();
  return ["es", "en"].flatMap((locale) => doc.categories.filter((c) => c.active).map((c) => ({ locale, category: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string }> }): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLang(locale)) return {};
  const doc = await getSite();
  const c = doc.categories.find((x) => x.slug === category && x.active);
  if (!c) return {};
  return buildMeta(doc, locale, c.seo?.title?.es || c.seo?.title?.en ? c.seo : { title: { es: `${c.title.es} | ${doc.settings.brand.name}`, en: `${c.title.en} | ${doc.settings.brand.name}` }, description: c.intro }, `/servicios/${c.slug}`, c.image);
}

export default async function CategoryPage({ params }: { params: Promise<{ locale: string; category: string }> }) {
  const { locale, category } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const doc = await getSite();
  const t = (k: string) => tx(doc.ui[k], lang);
  const cat = doc.categories.find((c) => c.slug === category && c.active);
  if (!cat) notFound();
  const list = doc.services.filter((s) => s.categoryId === cat.id && s.active);
  const others = doc.categories.filter((c) => c.active && c.id !== cat.id);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-[68px]">
        <div className="absolute inset-0 -z-20"><Img src={cat.image} alt="" priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,6,15,.95),rgba(5,6,15,.7)_55%,rgba(5,6,15,.45))]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />
        <div className="container-x py-20 sm:py-28">
          <Link href={href(lang, "/#categorias")} className="text-sm text-white/65 hover:text-white">← {t("cat.back")}</Link>
          <div className="mt-6 flex items-center gap-3 text-accent"><Icon name={cat.icon} size={30} /></div>
          <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-[1.05] text-gradient w-fit">{tx(cat.title, lang)}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{tx(cat.intro, lang)}</p>
        </div>
      </section>

      <section className="container-x pt-12">
        <h2 className="text-2xl font-bold">{t("cat.services")}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.06}>
              <article className="cat-card flex h-full flex-col">
                <Link href={href(lang, `/servicios/${cat.slug}/${s.slug}`)} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden"><div className="media absolute inset-0"><Img src={s.image} alt="" /></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c1c] to-transparent" /></div>
                  <div className="p-5 pb-3">
                    <h3 className="flex items-center justify-between gap-3 font-display text-lg font-semibold">{tx(s.title, lang)} <ArrowRight className="arrow shrink-0" size={18} /></h3>
                    <p className="mt-2 text-sm text-white/65">{tx(s.summary, lang)}</p>
                  </div>
                </Link>
                <div className="mt-auto p-5 pt-2"><AddToQuote id={s.id} className="w-full !min-h-[42px] !text-[0.85rem]" /></div>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-x pt-20">
        <ul className="flex flex-wrap gap-2.5">
          {others.map((c) => (
            <li key={c.id}><Link href={href(lang, `/servicios/${c.slug}`)} className="hairline inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80 hover:text-white"><Icon name={c.icon} size={16} /> {tx(c.title, lang)}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
