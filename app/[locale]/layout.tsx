import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import Link from "next/link";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "../globals.css";
import { getSite } from "@/lib/content";
import { isLang, href, siteUrl, tx, waLink } from "@/lib/i18n";
import type { FontId } from "@/lib/types";
import { SiteProvider } from "@/components/site-context";
import { Header, type NavItem } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppIcon } from "@/components/icons";

const FONT: Record<FontId, string> = {
  "space-grotesk": '"Space Grotesk Variable"',
  inter: '"Inter Variable"',
  sora: '"Sora Variable"',
};
const hex = (v: string, d: string) => (/^#[0-9a-f]{3,8}$/i.test(v) ? v : d);

export function generateStaticParams() {
  return [{ locale: "es" }, { locale: "en" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const doc = await getSite();
  const lang = isLang(locale) ? locale : "es";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: tx(doc.pages.home.title, lang), template: `%s` },
    applicationName: doc.settings.brand.name,
    robots: { index: true, follow: true },
  };
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const lang = locale;
  const doc = await getSite();
  const preview = (await draftMode()).isEnabled;
  const th = doc.settings.theme;

  const catHref = (id: string) => {
    const c = doc.categories.find((x) => x.id === id && x.active);
    return c ? href(lang, `/servicios/${c.slug}`) : null;
  };
  const nav: NavItem[] = [
    { key: "nav.home", href: href(lang, "/") },
    { key: "nav.about", href: href(lang, "/#nosotros") },
    { key: "nav.interactive", href: catHref("cat-interactive") },
    { key: "nav.touch", href: catHref("cat-touch") },
    { key: "nav.entertainment", href: catHref("cat-entertainment") },
    { key: "nav.production", href: catHref("cat-production") },
    { key: "nav.projects", href: href(lang, "/proyectos") },
  ].filter((n): n is NavItem => Boolean(n.href));

  const catSlug = new Map(doc.categories.map((c) => [c.id, c.slug]));
  const services = doc.services
    .filter((s) => s.active && catSlug.has(s.categoryId))
    .map((s) => ({ id: s.id, slug: s.slug, categorySlug: catSlug.get(s.categoryId)!, title: s.title, image: s.image }));

  const css = `:root{--yl-bg:${hex(th.bg, "#05060f")};--yl-accent:${hex(th.accent, "#7c5cff")};--yl-accent2:${hex(th.accent2, "#3b82f6")};--yl-cyan:${hex(th.cyan, "#22d3ee")};--yl-font-display:${FONT[th.fontDisplay] ?? FONT["space-grotesk"]},system-ui,sans-serif;--yl-font-body:${FONT[th.fontBody] ?? FONT.inter},system-ui,sans-serif}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: doc.settings.brand.name,
    url: siteUrl,
    ...(doc.settings.brand.logo ? { logo: doc.settings.brand.logo } : {}),
    sameAs: Object.values(doc.settings.social).filter(Boolean),
  };

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <SiteProvider value={{
          lang, ui: doc.ui, whatsapp: doc.settings.contact.whatsapp, services,
          eventTypes: [],
        }}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2">
            {lang === "es" ? "Saltar al contenido" : "Skip to content"}
          </a>
          {preview && (
            <div className="fixed inset-x-0 bottom-0 z-[90] flex items-center justify-center gap-4 bg-amber-400 px-4 py-2 text-sm font-semibold text-black">
              Vista previa del borrador (no publicado)
              <Link href="/api/admin/preview?off=1" prefetch={false} className="underline">Salir</Link>
              <Link href="/admin" prefetch={false} className="underline">Volver al panel</Link>
            </div>
          )}
          <Header nav={nav} brandName={doc.settings.brand.name} logo={doc.settings.brand.logo} />
          <main id="main">{children}</main>
          <Footer doc={doc} lang={lang} />
          <a href={waLink(doc.settings.contact.whatsapp, tx(doc.ui["wa.hello"], lang))} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
            className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7)] transition hover:scale-105 md:hidden">
            <WhatsAppIcon size={26} />
          </a>
        </SiteProvider>
      </body>
    </html>
  );
}
