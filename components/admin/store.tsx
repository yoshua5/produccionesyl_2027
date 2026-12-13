"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { SiteDoc } from "@/lib/types";

type Status = { kind: "idle" | "ok" | "error"; msg: string };
type Store = {
  doc: SiteDoc | null;
  dirty: boolean;
  hasPublished: boolean;
  persisted: boolean;
  busy: boolean;
  status: Status;
  update: (fn: (d: SiteDoc) => void) => void;
  save: () => Promise<boolean>;
  publish: () => Promise<void>;
  preview: () => Promise<void>;
};
const C = createContext<Store | null>(null);
export const useAdmin = () => {
  const c = useContext(C);
  if (!c) throw new Error("AdminProvider ausente");
  return c;
};
export const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().slice(0, 12) : String(Date.now()));

export function AdminProvider({ children }: { children: ReactNode }) {
  const [doc, setDoc] = useState<SiteDoc | null>(null);
  const [dirty, setDirty] = useState(false);
  const [hasPublished, setHasPublished] = useState(false);
  const [persisted, setPersisted] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle", msg: "" });
  const ref = useRef<SiteDoc | null>(null);

  useEffect(() => {
    fetch("/api/admin/content").then((r) => r.json()).then((j) => {
      ref.current = j.doc; setDoc(j.doc); setHasPublished(j.hasPublished); setPersisted(j.persisted);
    }).catch(() => setStatus({ kind: "error", msg: "No se pudo cargar el contenido" }));
  }, []);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = useCallback((fn: (d: SiteDoc) => void) => {
    if (!ref.current) return;
    const next = structuredClone(ref.current);
    fn(next);
    ref.current = next; setDoc(next); setDirty(true); setStatus({ kind: "idle", msg: "" });
  }, []);

  const save = useCallback(async () => {
    if (!ref.current) return false;
    setBusy(true);
    const r = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(ref.current) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) { setDirty(false); setStatus({ kind: "ok", msg: "Borrador guardado" }); return true; }
    setStatus({ kind: "error", msg: j.error === "not_configured" ? "Supabase no está configurado" : `Error al guardar: ${j.error ?? r.status}` });
    return false;
  }, []);

  const publish = useCallback(async () => {
    if (dirty && !(await save())) return;
    setBusy(true);
    const r = await fetch("/api/admin/publish", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) { setHasPublished(true); setStatus({ kind: "ok", msg: "¡Publicado! El sitio ya muestra los cambios." }); }
    else setStatus({ kind: "error", msg: `Error al publicar: ${j.error ?? r.status}` });
  }, [dirty, save]);

  const preview = useCallback(async () => {
    if (dirty && !(await save())) return;
    window.open("/api/admin/preview?to=/", "_blank");
  }, [dirty, save]);

  return <C.Provider value={{ doc, dirty, hasPublished, persisted, busy, status, update, save, publish, preview }}>{children}</C.Provider>;
}
