import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import type { Lang, SiteDoc } from "@/lib/types";
import { href as mk, tx, waLink } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";

export function Footer({ doc, lang }: { doc: SiteDoc; lang: Lang }) {
  const t = (k: string) => tx(doc.ui[k], lang);
  const { contact, social, brand } = doc.settings;
  const socials = Object.entries(social).filter(([, v]) => v);
  const cats = doc.categories.filter((c) => c.active);
  return (
    <footer className="relative mt-24 border-t border-white/[0.07] bg-[#04050c]">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold uppercase">{brand.name}</p>
          <p className="mt-3 max-w-sm text-sm text-muted">{t("footer.tagline")}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {socials.map(([k, v]) => (
                <li key={k}>
                  <a href={v} target="_blank" rel="noopener noreferrer" className="hairline inline-block rounded-full px-3 py-1.5 text-xs capitalize text-white/80 hover:text-white">{k}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label={t("footer.explore")}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{t("footer.explore")}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {cats.map((c) => (
              <li key={c.id}><Link className="text-white/75 hover:text-white" href={mk(lang, `/servicios/${c.slug}`)}>{tx(c.title, lang)}</Link></li>
            ))}
            <li><Link className="text-white/75 hover:text-white" href={mk(lang, "/proyectos")}>{t("nav.projects")}</Link></li>
            <li><Link className="text-white/75 hover:text-white" href={mk(lang, "/cotizar")}>{t("nav.quote")}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{t("footer.contact")}</p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li><a className="inline-flex items-center gap-2 hover:text-white" href={waLink(contact.whatsapp, t("wa.hello"))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={15} /> WhatsApp</a></li>
            {contact.email && <li><a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${contact.email}`}><Mail size={15} /> {contact.email}</a></li>}
            {[contact.phone, contact.phone2].filter(Boolean).map((ph) => <li key={ph}><a className="inline-flex items-center gap-2 hover:text-white" href={`tel:${ph.replace(/\s/g, "")}`}><Phone size={15} /> {ph}</a></li>)}
            {tx(contact.address, lang) && <li className="inline-flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> {tx(contact.address, lang)}</li>}
            {tx(contact.hours, lang) && <li className="text-white/60">{tx(contact.hours, lang)}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06] py-5 text-center text-xs text-white/45">
        © {new Date().getFullYear()} {brand.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
