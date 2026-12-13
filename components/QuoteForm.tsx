"use client";
import { useEffect, useMemo, useState } from "react";
import { Check, Send, X } from "lucide-react";
import clsx from "clsx";
import { useCart, useSite } from "./site-context";
import { WhatsAppIcon } from "./icons";
import { tx } from "@/lib/i18n";

export type QuoteGroup = { id: string; title: string; services: { id: string; title: string }[] };
const TYPES = ["corporate", "brand", "expo", "social", "entertainment", "other"];

export function QuoteForm({ groups }: { groups: QuoteGroup[] }) {
  const { t, lang, wa, services } = useSite();
  const cart = useCart();
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", eventDate: "", city: "", guests: "", eventType: "", message: "", website: "" });
  const [summary, setSummary] = useState("");

  useEffect(() => setHydrated(true), []);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const titleOf = useMemo(() => new Map(services.map((s) => [s.id, tx(s.title, lang)])), [services, lang]);

  const buildWa = () => {
    const lines = [
      t("wa.hello"),
      `${t("quote.name")}: ${form.name}`,
      form.company && `${t("quote.company")}: ${form.company}`,
      form.eventDate && `${t("quote.date")}: ${form.eventDate}`,
      form.city && `${t("quote.city")}: ${form.city}`,
      form.guests && `${t("quote.guests")}: ${form.guests}`,
      form.eventType && `${t("quote.eventType")}: ${t(`quote.types.${form.eventType}`)}`,
      cart.ids.length > 0 && `${t("quote.services")}: ${cart.ids.map((id) => titleOf.get(id) ?? id).join(", ")}`,
      form.message && `${t("quote.message")}: ${form.message}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, boolean> = {};
    if (form.name.trim().length < 2) err.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = true;
    if (form.phone.replace(/\D/g, "").length < 7) err.phone = true;
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`q-${Object.keys(err)[0]}`)?.focus(); return; }
    setState("sending");
    setSummary(buildWa());
    try {
      const res = await fetch("/api/quote", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, services: cart.ids, lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { cart.clear(); setState("done"); } else setState("error");
    } catch { setState("error"); }
  }

  if (state === "done" || state === "error") {
    const ok = state === "done";
    return (
      <div className="adm-card p-8 text-center" role="status">
        <div className={clsx("mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full", ok ? "bg-cyan/15 text-cyan" : "bg-red-500/15 text-red-300")}>{ok ? <Check /> : <X />}</div>
        <p className="font-display text-xl font-semibold">{ok ? t("quote.success") : t("quote.error")}</p>
        <a className="btn btn-primary mt-6" target="_blank" rel="noopener noreferrer" href={wa(summary)}><WhatsAppIcon /> {t("quote.successWa")}</a>
      </div>
    );
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <span className="mt-1 block text-xs text-red-300" role="alert">{t("quote.required")}</span> : null);
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      {/* honeypot anti-spam: los humanos no lo ven */}
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="adm-label">{t("quote.name")} *</span><input id="q-name" className="field" value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={errors.name} /><Err k="name" /></label>
        <label><span className="adm-label">{t("quote.company")}</span><input className="field" value={form.company} onChange={set("company")} autoComplete="organization" /></label>
        <label><span className="adm-label">{t("quote.email")} *</span><input id="q-email" type="email" className="field" value={form.email} onChange={set("email")} autoComplete="email" aria-invalid={errors.email} /><Err k="email" /></label>
        <label><span className="adm-label">{t("quote.phone")} *</span><input id="q-phone" type="tel" className="field" value={form.phone} onChange={set("phone")} autoComplete="tel" aria-invalid={errors.phone} /><Err k="phone" /></label>
        <label><span className="adm-label">{t("quote.date")}</span><input type="date" className="field" value={form.eventDate} onChange={set("eventDate")} /></label>
        <label><span className="adm-label">{t("quote.city")}</span><input className="field" value={form.city} onChange={set("city")} autoComplete="address-level2" /></label>
        <label><span className="adm-label">{t("quote.guests")}</span><input inputMode="numeric" className="field" value={form.guests} onChange={set("guests")} /></label>
        <label><span className="adm-label">{t("quote.eventType")}</span>
          <select className="field" value={form.eventType} onChange={set("eventType")}>
            <option value="">{t("quote.select")}</option>
            {TYPES.map((k) => <option key={k} value={k}>{t(`quote.types.${k}`)}</option>)}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="adm-label">{t("quote.services")}</legend>
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">{g.title}</p>
              <div className="flex flex-wrap gap-2">
                {g.services.map((s) => {
                  const on = hydrated && cart.has(s.id);
                  return (
                    <button type="button" key={s.id} aria-pressed={on} onClick={() => (on ? cart.remove(s.id) : cart.add(s.id))}
                      className={clsx("rounded-full border px-3.5 py-2 text-[0.82rem] transition", on ? "border-accent bg-accent/20 text-white" : "border-white/15 text-white/75 hover:border-white/40")}>
                      {on && <Check size={13} className="mr-1 inline" />}{s.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <label><span className="adm-label">{t("quote.message")}</span><textarea rows={4} className="field" value={form.message} onChange={set("message")} /></label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn btn-primary" disabled={state === "sending"}><Send size={16} /> {state === "sending" ? t("quote.sending") : t("quote.submit")}</button>
        <p className="max-w-md text-xs text-white/50">{t("quote.waNote")}</p>
      </div>
    </form>
  );
}
