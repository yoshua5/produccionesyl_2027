"use client";
import { Check, Plus } from "lucide-react";
import clsx from "clsx";
import { useCart, useSite } from "./site-context";

export function AddToQuote({ id, className }: { id: string; className?: string }) {
  const { t } = useSite();
  const cart = useCart();
  const on = cart.has(id);
  return (
    <button type="button" onClick={() => (on ? cart.remove(id) : cart.add(id))} aria-pressed={on}
      className={clsx("btn", on ? "btn-outline" : "btn-primary", className)}>
      {on ? <Check size={17} /> : <Plus size={17} />} {on ? t("svc.added") : t("svc.add")}
    </button>
  );
}
