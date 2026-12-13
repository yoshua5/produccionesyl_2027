"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import clsx from "clsx";
import { useCart, useSite } from "./site-context";
import { WhatsAppIcon } from "./icons";

export type NavItem = { key: string; href: string };

export function Header({ nav, brandName, logo }: { nav: NavItem[]; brandName: string; logo: string }) {
  const { t, lang, href, wa } = useSite();
  const cart = useCart();
  // En SSR el ES se sirve reescrito como /es/...; en el cliente la URL no lleva /es. Se normaliza para evitar desajustes.
  const pathname = (usePathname() || "/").replace(/^\/es(?=\/|$)/, "") || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const bare = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const other = lang === "es" ? "en" : "es";
  const switchHref = other === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
  const isActive = (h: string) => (h === href("/") ? pathname === h : pathname === h || pathname.startsWith(h + "/"));

  return (
    <header className={clsx("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || open ? "glass border-b border-white/[0.07]" : "bg-gradient-to-b from-[#05060f]/70 to-transparent")}>
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Link href={href("/")} className="flex items-center gap-2.5 shrink-0" aria-label={brandName}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt={brandName} className="h-9 w-auto" />
          ) : (
            <span className="font-display text-[1.05rem] font-bold tracking-tight uppercase">{brandName}</span>
          )}
        </Link>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Principal">
          {nav.map((n) => (
            <Link key={n.key} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
              className={clsx("relative py-2 text-[0.8rem] font-medium transition-colors", isActive(n.href) ? "text-white" : "text-white/75 hover:text-white")}>
              {t(n.key)}
              {isActive(n.href) && <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded bg-gradient-to-r from-accent to-cyan" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href={switchHref} hrefLang={other} aria-label={t("lang.switch")} className="rounded-md px-2 py-1.5 text-[0.75rem] font-semibold tracking-wider text-white/80 hover:text-white">
            <span className={lang === "es" ? "text-white" : "text-white/45"}>ES</span>
            <span className="mx-1 text-white/30">/</span>
            <span className={lang === "en" ? "text-white" : "text-white/45"}>EN</span>
          </Link>
          <Link href={href("/cotizar")} className="relative hidden sm:inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.8rem] font-medium text-white/80 hover:text-white" aria-label={t("nav.quote")}>
            <ShoppingBag size={17} strokeWidth={1.7} />
            {cart.ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold">{cart.ids.length}</span>
            )}
          </Link>
          <a href={wa()} target="_blank" rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg border border-cyan/70 px-4 py-2 text-[0.8rem] font-semibold text-white transition hover:bg-cyan/10 hover:shadow-[0_0_24px_-8px_var(--yl-cyan)]">
            <WhatsAppIcon size={15} /> {t("nav.contact")}
          </a>
          <button className="xl:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/15" onClick={() => setOpen((v) => !v)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t("menu.close") : t("menu.open")}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="xl:hidden glass border-t border-white/[0.07] h-[calc(100svh-68px)] overflow-y-auto">
          <nav className="container-x flex flex-col py-6" aria-label="Móvil">
            {nav.map((n) => (
              <Link key={n.key} href={n.href} className="border-b border-white/[0.07] py-4 font-display text-xl">{t(n.key)}</Link>
            ))}
            <Link href={href("/cotizar")} className="border-b border-white/[0.07] py-4 font-display text-xl">
              {t("nav.quote")}{cart.ids.length > 0 && ` (${cart.ids.length})`}
            </Link>
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6"><WhatsAppIcon /> {t("nav.contact")}</a>
          </nav>
        </div>
      )}
    </header>
  );
}
