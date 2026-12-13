"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { L, Lang } from "@/lib/types";
import { href as mkHref, tx, waLink } from "@/lib/i18n";

export type SlimService = { id: string; slug: string; categorySlug: string; title: L; image: string };
export type SiteCtx = {
  lang: Lang;
  ui: Record<string, L>;
  whatsapp: string;
  services: SlimService[];
  eventTypes: { id: string; label: L }[];
};

const Ctx = createContext<SiteCtx | null>(null);
const CartCtx = createContext<{
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
} | null>(null);

export function SiteProvider({ value, children }: { value: SiteCtx; children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("yl_quote") || "[]");
      if (Array.isArray(raw)) setIds(raw.filter((x) => typeof x === "string"));
    } catch {}
  }, []);
  const persist = useCallback((next: string[]) => {
    setIds(next);
    try {
      localStorage.setItem("yl_quote", JSON.stringify(next));
    } catch {}
  }, []);
  const cart = useMemo(
    () => ({
      ids,
      add: (id: string) => persist(ids.includes(id) ? ids : [...ids, id]),
      remove: (id: string) => persist(ids.filter((x) => x !== id)),
      has: (id: string) => ids.includes(id),
      clear: () => persist([]),
    }),
    [ids, persist],
  );
  return (
    <Ctx.Provider value={value}>
      <CartCtx.Provider value={cart}>{children}</CartCtx.Provider>
    </Ctx.Provider>
  );
}

export function useSite() {
  const c = useContext(Ctx);
  if (!c) throw new Error("SiteProvider ausente");
  const t = (key: string) => tx(c.ui[key], c.lang) || key;
  return { ...c, t, href: (p?: string) => mkHref(c.lang, p), wa: (text?: string) => waLink(c.whatsapp, text ?? t("wa.hello")) };
}
export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("SiteProvider ausente");
  return c;
}
