"use client";
import { useEffect, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { useAdmin } from "@/components/admin/store";

type Q = { id: string; created_at: string; name: string; company: string; email: string; phone: string; event_date: string | null; city: string; guests: string; event_type: string; services: string[]; message: string; lang: string; status: "new" | "contacted" | "closed" };

export default function Cotizaciones() {
  const { doc } = useAdmin();
  const [rows, setRows] = useState<Q[] | null>(null);
  const [err, setErr] = useState("");
  const load = () => fetch("/api/admin/quotes").then((r) => r.json()).then((j) => (j.quotes ? setRows(j.quotes) : setErr(j.error ?? "Error"))).catch(() => setErr("Error de red"));
  useEffect(() => { load(); }, []);
  if (!doc) return null;
  const name = (id: string) => doc.services.find((s) => s.id === id)?.title.es ?? id;

  async function status(id: string, s: Q["status"]) {
    await fetch("/api/admin/quotes", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status: s }) });
    setRows((r) => r!.map((x) => (x.id === id ? { ...x, status: s } : x)));
  }
  async function del(id: string) {
    if (!confirm("¿Eliminar esta solicitud?")) return;
    await fetch("/api/admin/quotes", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setRows((r) => r!.filter((x) => x.id !== id));
  }
  function csv() {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Fecha", "Nombre", "Empresa", "Correo", "Teléfono", "Fecha evento", "Ciudad", "Invitados", "Tipo", "Servicios", "Comentarios", "Estado"];
    const lines = rows!.map((q) => [q.created_at, q.name, q.company, q.email, q.phone, q.event_date, q.city, q.guests, q.event_type, q.services.map(name).join("; "), q.message, q.status].map(esc).join(","));
    const url = URL.createObjectURL(new Blob(["﻿" + [head.map(esc).join(","), ...lines].join("\n")], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "cotizaciones.csv" }).click();
  }
  return (
    <>
      <div className="flex items-center justify-between"><h1 className="text-3xl font-bold">Cotizaciones</h1>
        {rows && rows.length > 0 && <button className="btn btn-ghost !min-h-[38px] !text-sm" onClick={csv}><Download size={15} /> Exportar CSV</button>}</div>
      {err && <p className="text-red-300">{err}</p>}
      {rows?.length === 0 && <p className="adm-card p-6 text-white/55">Aún no hay solicitudes.</p>}
      {rows?.map((q) => (
        <article key={q.id} className="adm-card space-y-3 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="font-display text-lg font-semibold">{q.name}{q.company && <span className="text-white/50"> · {q.company}</span>}</p>
              <p className="text-xs text-white/40">{new Date(q.created_at).toLocaleString("es-MX")} · {q.lang.toUpperCase()}</p></div>
            <div className="flex items-center gap-2">
              <select className="field !min-h-[36px] !w-auto !py-1 text-sm" value={q.status} onChange={(e) => status(q.id, e.target.value as Q["status"])} aria-label="Estado">
                <option value="new">Nueva</option><option value="contacted">Contactada</option><option value="closed">Cerrada</option></select>
              <button aria-label="Eliminar" onClick={() => del(q.id)} className="grid h-9 w-9 place-items-center rounded-md border border-white/12 hover:border-red-400 hover:text-red-300"><Trash2 size={15} /></button>
            </div>
          </div>
          <p className="text-sm"><a className="text-cyan" href={`mailto:${q.email}`}>{q.email}</a> · <a className="text-cyan" href={`tel:${q.phone}`}>{q.phone}</a></p>
          <p className="text-sm text-white/70">{[q.event_date, q.city, q.guests && `${q.guests} invitados`, q.event_type].filter(Boolean).join(" · ")}</p>
          {q.services.length > 0 && <p className="flex flex-wrap gap-2">{q.services.map((s) => <span key={s} className="hairline rounded-full px-3 py-1 text-xs">{name(s)}</span>)}</p>}
          {q.message && <p className="whitespace-pre-line text-sm text-white/80">{q.message}</p>}
        </article>
      ))}
    </>
  );
}
