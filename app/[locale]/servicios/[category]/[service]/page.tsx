import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getPublishedSite, getSite } from "@/lib/content";
import { href, isLang, siteUrl, tx, txList, waLink } from "@/lib/i18n";
import { absolute, buildMeta } from "@/lib/meta";
import { Img, Vid } from "@/components/Media";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { AddToQuote } from "@/components/AddToQuote";

export const revalidate = 300;
type P = { locale: string; category: string; service: string };

export async function generateStaticParams() {
  const doc = await getPublishedSite();
  const slug = new Map(doc.categories.filter((c) => c.active).map((c) => [c.id, c.slug]));
  return ["es", "en"].flatMap((locale) =>
    doc.services.filter((s) => s.active && slug.has(s.categoryId)).map((s) => ({ locale, category: slug.get(s.categoryId)!, service: s.slug })),
  );
}

async function find(category: string, service: string) {
  const doc = await getSite();
  const cat = doc.categories.find((c) => c.slug === category && c.active);
  const svc = cat && doc.services.find((s) => s.slug === service && s.categoryId === cat.id && s.active);
  return { doc, cat, svc };
}

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { locale, category, service } = await params;
  if (!isLang(locale)) return {};
  const { doc, cat, svc } = await find(category, service);
  if (!cat || !svc) return {};
  const seo = svc.seo?.title?.es || svc.seo?.title?.en ? svc.seo : {
    title: { es: `${svc.title.es} | ${doc.settings.brand.name}`, en: `${svc.title.en} | ${doc.settings.brand.name}` },
    description: svc.summary,
  };
  return buildMeta(doc, locale, { ...seo!, image: seo?.image || svc.image }, `/servicios/${cat.slug}/${svc.slug}`, svc.image);
}

export default async function ServicePage({ params }: { params: Promise<P> }) {
  const { locale, category, service } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const { doc, cat, svc } = await find(category, service);
  if (!cat || !svc) notFound();
  const t = (k: string) => tx(doc.ui[k], lang);
  const catOf = (id: string) => doc.categories.find((c) => c.id === id);
  const related = svc.related.map((id) => doc.services.find((s) => s.id === id && s.active)).filter((s): s is NonNullable<typeof s> => Boolean(s && catOf(s.categoryId)?.active));
  const features = txList(svc.features, lang), custom = txList(svc.customization, lang), events = txList(svc.eventTypes, lang);
  const wa = waLink(doc.settings.contact.whatsapp, `${t("wa.hello")} (${tx(svc.title, lang)})`);

  const ld = {
    "@context": "https://schema.org", "@type": "Service", name: tx(svc.title, lang), description: tx(svc.summary, lang),
    image: absolute(svc.image), provider: { "@type": "Organization", name: doc.settings.brand.name, url: siteUrl },
    url: `${siteUrl}${href(lang, `/servicios/${cat.slug}/${svc.slug}`)}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative isolate overflow-hidden pt-[68px]">
        <div className="absolute inset-0 -z-20">{svc.video ? <Vid src={svc.video} poster={svc.image} /> : <Img src={svc.image} alt={tx(svc.title, lang)} priority sizes="100vw" />}</div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,6,15,.95),rgba(5,6,15,.72)_55%,rgba(5,6,15,.4))]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />
        <div className="container-x py-20 sm:py-28">
          <nav aria-label="breadcrumb" className="text-sm text-white/65">
            <Link href={href(lang, "/")} className="hover:text-white">{t("nav.home")}</Link> / <Link href={href(lang, `/servicios/${cat.slug}`)} className="hover:text-white">{tx(cat.title, lang)}</Link>
          </nav>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.3rem,5.6vw,4rem)] font-bold leading-[1.05]">{tx(svc.title, lang)}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{tx(svc.summary, lang)}</p>
          {doc.settings.showPrices && svc.price && <p className="mt-4 text-sm text-white/70">{t("svc.price")} <span className="font-display text-xl font-semibold text-white">{svc.price}</span></p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <AddToQuote id={svc.id} />
            <Link href={href(lang, "/cotizar")} className="btn btn-ghost">{t("nav.quote")} <ArrowRight size={16} /></Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><WhatsAppIcon /> {t("svc.whatsapp")}</a>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-12 pt-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-12">
          <Reveal><p className="whitespace-pre-line text-lg leading-relaxed text-white/85">{tx(svc.description, lang)}</p></Reveal>

          {svc.gallery.length > 0 && (
            <Reveal><h2 className="mb-5 text-2xl font-bold">{t("svc.gallery")}</h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{svc.gallery.map((g) => (
                <li key={g} className="hairline relative aspect-[4/3] overflow-hidden rounded-xl">
                  {/\.(mp4|webm|mov)(\?|$)/i.test(g) ? <video src={g} controls playsInline preload="metadata" className="h-full w-full object-cover" /> : <Img src={g} alt="" sizes="(min-width:1024px) 25vw, 50vw" />}
                </li>))}</ul></Reveal>
          )}

          {features.length > 0 && (
            <Reveal><h2 className="mb-5 text-2xl font-bold">{t("svc.features")}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">{features.map((f) => <li key={f} className="hairline flex items-start gap-3 rounded-xl bg-white/[0.025] p-4 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-cyan" />{f}</li>)}</ul></Reveal>
          )}
          {custom.length > 0 && (
            <Reveal><h2 className="mb-5 text-2xl font-bold">{t("svc.customization")}</h2>
              <ul className="flex flex-wrap gap-2.5">{custom.map((f) => <li key={f} className="hairline rounded-full bg-white/[0.03] px-4 py-2 text-sm text-white/85">{f}</li>)}</ul></Reveal>
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {tx(svc.requirements, lang) && <div className="adm-card p-6"><h2 className="font-display text-lg font-semibold">{t("svc.requirements")}</h2><p className="mt-3 text-sm leading-relaxed text-white/75">{tx(svc.requirements, lang)}</p></div>}
          {events.length > 0 && <div className="adm-card p-6"><h2 className="font-display text-lg font-semibold">{t("svc.eventTypes")}</h2><ul className="mt-3 space-y-2 text-sm text-white/75">{events.map((e) => <li key={e} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-accent" />{e}</li>)}</ul></div>}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x pt-20">
          <h2 className="mb-6 text-2xl font-bold">{t("svc.related")}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}><Link href={href(lang, `/servicios/${catOf(r.categoryId)!.slug}/${r.slug}`)} className="hairline group flex items-center justify-between gap-4 rounded-xl bg-white/[0.025] p-4 transition hover:bg-white/[0.05]">
                <span className="flex items-center gap-4"><span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg"><Img src={r.image} sizes="80px" /></span><span className="font-display font-semibold">{tx(r.title, lang)}</span></span>
                <ArrowRight size={18} className="shrink-0 transition group-hover:translate-x-1 group-hover:text-cyan" /></Link></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
