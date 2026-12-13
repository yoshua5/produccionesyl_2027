import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/content";
import { href, isLang, tx, txList, waLink } from "@/lib/i18n";
import { buildMeta } from "@/lib/meta";
import { Hero } from "@/components/Hero";
import { CategoryCard } from "@/components/CategoryCard";
import { Reveal } from "@/components/Reveal";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { BrandVideo } from "@/components/BrandVideo";
import { Img } from "@/components/Media";
import { ArrowRight } from "lucide-react";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const doc = await getSite();
  return buildMeta(doc, locale, doc.pages.home, "/");
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const doc = await getSite();
  const t = (k: string) => tx(doc.ui[k], lang);
  const cats = doc.categories.filter((c) => c.active);
  const h = doc.hero;
  const waUrl = waLink(doc.settings.contact.whatsapp, t("wa.hello"));
  const projects = doc.projects.filter((p) => p.active).slice(0, 3);

  return (
    <>
      <Hero
        eyebrow={tx(h.eyebrow, lang)} lead={tx(h.titleLead, lang)} accent={tx(h.titleAccent, lang)} text={tx(h.text, lang)}
        primary={tx(h.ctaPrimary, lang)} secondary={tx(h.ctaSecondary, lang)}
        slides={h.slides.map((s) => ({ id: s.id, image: s.image, video: s.video, label: tx(s.label, lang) }))}
      />

      {/* Categorías */}
      <section id="categorias" className="container-x pt-16 sm:pt-24">
        <Reveal>
          <h2 className="text-center text-[clamp(1.9rem,4vw,2.9rem)] font-bold">{t("cats.title")}</h2>
          <div className="mx-auto mt-5 h-[3px] w-24 rounded bg-gradient-to-r from-accent to-cyan" />
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {cats.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 0.08}>
              <CategoryCard href={href(lang, `/servicios/${c.slug}`)} title={tx(c.title, lang)} summary={tx(c.summary, lang)}
                image={c.image} video={c.video} icon={c.icon} big={i < 3} priority={i < 3} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Pilares */}
      <section className="container-x pt-24 sm:pt-32">
        <Reveal><h2 className="text-center text-[clamp(1.6rem,3.2vw,2.3rem)] font-bold">{t("pillars.title")}</h2></Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {doc.pillars.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.07} className="flex flex-col items-center px-4 text-center">
              <Icon name={p.icon} className="mb-3 text-accent" size={34} />
              <p className="font-display font-semibold">{tx(p.title, lang)}</p>
              <p className="mt-1 text-sm text-muted">{tx(p.text, lang)}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Nosotros */}
      <section id="nosotros" className="container-x grid items-center gap-12 pt-24 sm:pt-32 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-[0.68rem] tracking-[0.32em] text-white/60">{tx(doc.about.eyebrow, lang)}</p>
          <h2 className="text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08]">{tx(doc.about.title, lang)}</h2>
          <div className="mt-6 space-y-4 text-white/75">
            {doc.about.paragraphs.map((p, i) => <p key={i}>{tx(p, lang)}</p>)}
          </div>
          <dl className="mt-8 flex gap-12">
            {doc.about.stats.map((st) => (
              <div key={st.id}><dt className="sr-only">{tx(st.label, lang)}</dt><dd className="font-display text-4xl font-bold text-gradient">{st.value}</dd>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/55">{tx(st.label, lang)}</p></div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="hairline relative aspect-[4/3] overflow-hidden rounded-2xl"><Img src={doc.about.image} alt="" sizes="(min-width:1024px) 50vw, 100vw" /></div>
        </Reveal>
      </section>

      {/* Marca */}
      <div className="pt-24 sm:pt-32">
        <Reveal>
          <BrandVideo eyebrow={doc.brand.eyebrow} title1={tx(doc.brand.title1, lang)} title2={tx(doc.brand.title2, lang)}
            subtitle={tx(doc.brand.subtitle, lang)} video={doc.brand.video} poster={doc.brand.poster} />
        </Reveal>
      </div>

      {/* Proyectos (solo si existen) */}
      {projects.length > 0 && (
        <section className="container-x pt-20 sm:pt-28">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[clamp(1.6rem,3.2vw,2.3rem)] font-bold">{t("projects.title")}</h2>
            <Link href={href(lang, "/proyectos")} className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-cyan">{t("projects.all")} <ArrowRight size={16} /></Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {projects.map((p) => (
              <li key={p.id}><Link href={href(lang, "/proyectos")} className="cat-card group block aspect-[4/3]">
                <div className="media absolute inset-0"><Img src={p.image} alt={tx(p.title, lang)} /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-semibold">{tx(p.title, lang)}</p>
              </Link></li>
            ))}
          </ul>
        </section>
      )}

      {/* Personalización + CTA final */}
      <section className="relative isolate mt-20 overflow-hidden py-20 text-center sm:mt-28 sm:py-28">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_srgb,var(--yl-accent)_38%,transparent),transparent_62%)] glow-float" />
        <div className="container-x">
          <Reveal>
            <h2 className="text-[clamp(2rem,4.4vw,3.2rem)] font-bold">{tx(doc.custom.title, lang)}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">{tx(doc.custom.text, lang)}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-2.5">
              {txList(doc.custom.items, lang).map((it) => (
                <li key={it} className="hairline rounded-full bg-white/[0.03] px-4 py-2 text-[0.85rem] text-white/85">{it}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href={href(lang, "/cotizar?custom=1")} className="btn btn-primary">{tx(doc.custom.button, lang)}</Link>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><WhatsAppIcon /> {tx(doc.custom.whatsappButton, lang)}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
