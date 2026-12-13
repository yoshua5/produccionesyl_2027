"use client";
import { useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import clsx from "clsx";

export function Item({ title, subtitle, badge, actions, children, defaultOpen }: { title: string; subtitle?: string; badge?: ReactNode; actions?: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="adm-card">
      <div className="flex items-center justify-between gap-3 p-4">
        <button type="button" className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronRight size={16} className={clsx("shrink-0 transition", open && "rotate-90")} />
          <span className="min-w-0"><span className="block truncate font-display font-semibold">{title || "(sin título)"}</span>{subtitle && <span className="block truncate text-xs text-white/45">{subtitle}</span>}</span>
          {badge}
        </button>
        {actions}
      </div>
      {open && <div className="space-y-5 border-t border-white/[0.07] p-5">{children}</div>}
    </div>
  );
}
export const Badge = ({ on, label }: { on: boolean; label: string }) => (
  <span className={clsx("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", on ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-white/45")}>{label}</span>
);
