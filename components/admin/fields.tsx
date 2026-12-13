"use client";
import { useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp, Trash2, Upload } from "lucide-react";
import clsx from "clsx";
import type { L, LList } from "@/lib/types";
import { browserClient } from "@/lib/supabase/browser";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="block"><span className="adm-label">{label}</span>{children}{hint && <span className="mt-1 block text-xs text-white/40">{hint}</span>}</label>;
}
export function Text({ label, value, onChange, placeholder, hint, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; hint?: string; type?: string }) {
  return <Field label={label} hint={hint}><input type={type} className="field" value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></Field>;
}
export function Area({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return <Field label={label}><textarea rows={rows} className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /></Field>;
}
/** Campo bilingüe ES / EN */
export function LText({ label, value, onChange, area, rows }: { label: string; value: L; onChange: (v: L) => void; area?: boolean; rows?: number }) {
  const v = value ?? { es: "", en: "" };
  const Cmp = area ? Area : Text;
  return (
    <fieldset className="grid gap-3 sm:grid-cols-2">
      <legend className="sr-only">{label}</legend>
      <Cmp label={`${label} · ES`} value={v.es} onChange={(s) => onChange({ ...v, es: s })} {...(area ? { rows } : {})} />
      <Cmp label={`${label} · EN`} value={v.en} onChange={(s) => onChange({ ...v, en: s })} {...(area ? { rows } : {})} />
    </fieldset>
  );
}
/** Lista de textos (uno por línea) ES / EN */
export function LList2({ label, value, onChange }: { label: string; value: LList; onChange: (v: LList) => void }) {
  const v = value ?? { es: [], en: [] };
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(["es", "en"] as const).map((k) => (
        <Area key={k} label={`${label} · ${k.toUpperCase()} (uno por línea)`} rows={5} value={(v[k] ?? []).join("\n")} onChange={(s) => onChange({ ...v, [k]: s.split("\n") })} />
      ))}
    </div>
  );
}
export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-sm">
      <span className={clsx("relative h-6 w-11 rounded-full transition", checked ? "bg-accent" : "bg-white/15")}>
        <span className={clsx("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all", checked ? "left-[22px]" : "left-0.5")} />
      </span>{label}
    </button>
  );
}

export async function uploadFile(file: File): Promise<string> {
  const r = await fetch("/api/admin/upload", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filename: file.name, contentType: file.type }) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error === "not_configured" ? "Supabase no configurado" : j.error || "Error");
  const { error } = await browserClient().storage.from("media").uploadToSignedUrl(j.path, j.token, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return j.publicUrl;
}
const isVideo = (u: string) => /\.(mp4|webm|mov)(\?|$)/i.test(u);

/** URL + subida de archivo + vista previa */
export function Media({ label, value, onChange, accept = "image/*" }: { label: string; value: string; onChange: (v: string) => void; accept?: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  async function pick(f?: File) {
    if (!f) return;
    setBusy(true); setErr("");
    try { onChange(await uploadFile(f)); } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  }
  return (
    <div>
      <span className="adm-label">{label}</span>
      <div className="flex gap-3">
        <div className="grid h-20 w-28 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 bg-black/30 text-[10px] text-white/30">
          {value ? (isVideo(value) ? <video src={value} muted className="h-full w-full object-cover" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" className="h-full w-full object-cover" />) : "Sin archivo"}
        </div>
        <div className="flex-1 space-y-2">
          <input className="field !min-h-[40px] !py-2 text-sm" value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="https://… o /ruta" />
          <div className="flex items-center gap-2">
            <input ref={ref} type="file" accept={accept} hidden onChange={(e) => pick(e.target.files?.[0])} />
            <button type="button" className="btn btn-ghost !min-h-[36px] !px-3 !py-1 !text-xs" onClick={() => ref.current?.click()} disabled={busy}><Upload size={14} /> {busy ? "Subiendo…" : "Subir archivo"}</button>
            {value && <button type="button" className="text-xs text-white/50 hover:text-red-300" onClick={() => onChange("")}>Quitar</button>}
            {err && <span className="text-xs text-red-300">{err}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
/** Galería: lista de URLs (imágenes o videos) */
export function Gallery({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  async function add(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true); setErr("");
    const urls: string[] = [];
    for (const f of Array.from(files)) { try { urls.push(await uploadFile(f)); } catch (e) { setErr((e as Error).message); } }
    onChange([...(value ?? []), ...urls]); setBusy(false);
  }
  return (
    <div>
      <span className="adm-label">{label}</span>
      <ul className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {(value ?? []).map((u, i) => (
          <li key={u + i} className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black/30">
            {isVideo(u) ? <video src={u} muted className="h-full w-full object-cover" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={u} alt="" className="h-full w-full object-cover" />}
            <button type="button" aria-label="Quitar" onClick={() => onChange(value.filter((_, j) => j !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 opacity-0 transition group-hover:opacity-100 focus:opacity-100"><Trash2 size={12} /></button>
          </li>
        ))}
      </ul>
      <input ref={ref} type="file" multiple accept="image/*,video/*" hidden onChange={(e) => add(e.target.files)} />
      <button type="button" className="btn btn-ghost !min-h-[36px] !px-3 !py-1 !text-xs" onClick={() => ref.current?.click()} disabled={busy}><Upload size={14} /> {busy ? "Subiendo…" : "Agregar fotos / videos"}</button>
      {err && <span className="ml-3 text-xs text-red-300">{err}</span>}
    </div>
  );
}
export function Card({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="adm-card p-5 sm:p-6">
      {(title || actions) && <div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-display text-lg font-semibold">{title}</h2>{actions}</div>}
      <div className="space-y-5">{children}</div>
    </section>
  );
}
export function Move({ i, n, onMove, onDelete }: { i: number; n: number; onMove: (to: number) => void; onDelete?: () => void }) {
  const b = "grid h-8 w-8 place-items-center rounded-md border border-white/12 hover:border-white/40 disabled:opacity-25";
  return (
    <span className="flex gap-1.5">
      <button type="button" className={b} disabled={i === 0} aria-label="Subir" onClick={() => onMove(i - 1)}><ChevronUp size={15} /></button>
      <button type="button" className={b} disabled={i === n - 1} aria-label="Bajar" onClick={() => onMove(i + 1)}><ChevronDown size={15} /></button>
      {onDelete && <button type="button" className={clsx(b, "hover:!border-red-400 hover:text-red-300")} aria-label="Eliminar" onClick={() => confirm("¿Eliminar? Esta acción no se puede deshacer hasta que recargues sin guardar.") && onDelete()}><Trash2 size={15} /></button>}
    </span>
  );
}
export function move<T>(arr: T[], from: number, to: number) {
  const [x] = arr.splice(from, 1);
  arr.splice(to, 0, x);
}
export const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
