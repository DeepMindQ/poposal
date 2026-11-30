"use client";

/**
 * Book II shared chrome — module header, milestone chips, and the timing-controls
 * panel shared by F1/F2/F5. One modeled assumption set, three views on it.
 */

import type { ReactNode } from "react";
import { Info, RefreshCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Item, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import { CASH_CONFIG_RANGES, LEDGER_NOTES, CASH_DEFAULTS, type CashConfig } from "@/data/commercial";
import { useCashStore } from "@/lib/cash-store";
import { aedShort, aed, pct } from "@/lib/format";

/* ---------------- module header ---------------- */

export function ModuleHeader({
  num,
  kicker,
  title,
  lead,
}: {
  num: string;
  kicker: string;
  title: string;
  lead?: string;
}) {
  return (
    <Item className="relative overflow-hidden border-b border-zinc-200 pb-8">
      <div className="pointer-events-none absolute -top-6 right-0 achala-ghost-numeral text-[7rem] md:text-[9rem]">{num}</div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-achala">{kicker}</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600">{lead}</p> : null}
      <div className="achala-rule mt-6 max-w-xl" />
    </Item>
  );
}

/* ---------------- milestone chip ---------------- */

export function monthLabel(m: number): string {
  const labels = [
    "Dec 26", "Jan 27", "Feb 27", "Mar 27", "Apr 27", "May 27", "Jun 27", "Jul 27",
    "Aug 27", "Sep 27", "Oct 27", "Nov 27", "Dec 27", "Jan 28", "Feb 28", "Mar 28",
    "Apr 28", "May 28", "Jun 28", "Jul 28", "Aug 28", "Sep 28", "Oct 28", "Nov 28", "Dec 28", "Jan 29",
  ];
  return labels[m] ?? `M${m}`;
}

export function MonthChip({ label, month, tone = "ink" }: { label: string; month: number | null; tone?: "ink" | "accent" | "muted" }) {
  const styles = {
    ink: "border-zinc-200 bg-white text-zinc-950",
    accent: "border-achala/30 bg-[#fdf2f2] text-achala",
    muted: "border-zinc-100 bg-zinc-50 text-zinc-400",
  } as const;
  return (
    <span className={`inline-flex items-baseline gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${styles[tone]}`}>
      <span className="text-[9px] font-medium uppercase tracking-wider opacity-60">{label}</span>
      {month === null ? "not in window" : monthLabel(month)}
    </span>
  );
}

/* ---------------- timing controls (shared) ---------------- */

export function TimingControls({ compact = false }: { compact?: boolean }) {
  const cfg = useCashStore();
  const rows: { key: keyof CashConfig; label: string; min: number; max: number; step: number; fmt: (v: number) => string; note: string }[] = [
    { key: "advancePct", label: "Customer advance %", min: 0, max: 50, step: 5, fmt: (v) => `${v}%`, note: "Invoiced at mobilisation" },
    { key: "paymentTermsDays", label: "Payment terms (days)", min: 0, max: 90, step: 15, fmt: (v) => `net ${v}`, note: "From invoice date" },
    { key: "collectionDelayDays", label: "Collection delay (days)", min: 0, max: 90, step: 15, fmt: (v) => `+${v}d`, note: "Beyond terms" },
    { key: "marginPct", label: "Contribution margin", min: 10, max: 45, step: 5, fmt: (v) => `${v}%`, note: "On net qualifying value" },
    { key: "mobilisationMonths", label: "Mobilisation lag (months)", min: 0, max: 3, step: 0.5, fmt: (v) => `${v}mo`, note: "Signing → delivery start" },
    { key: "deliveryMonths", label: "Delivery duration (months)", min: 2, max: 12, step: 1, fmt: (v) => `${v}mo`, note: "Milestone billing window" },
    { key: "partnerSharePct", label: "Partner share (partner routes)", min: 0, max: 35, step: 5, fmt: (v) => `${v}%`, note: "Apr & Jun partner deals" },
    { key: "reinvestEligibilityPct", label: "Reinvestment eligibility", min: 50, max: 100, step: 5, fmt: (v) => `${v}%`, note: "Share of surplus funding future programme months" },
  ];
  const shown = compact ? rows.slice(0, 4) : rows;

  return (
    <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-3">
        <div>
          <p className="text-xs font-semibold text-zinc-950">Modeled timing assumptions</p>
          <p className="mt-0.5 text-[10px] text-zinc-400">Illustrative discussion set — none of these is established in the reference documents; challenge any of them</p>
        </div>
        <button onClick={cfg.reset} className="flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 text-[10px] text-zinc-500 hover:border-achala hover:text-achala">
          <RefreshCcw className="h-3 w-3" /> Reset
        </button>
      </div>
      <div className={`grid grid-cols-1 gap-x-8 gap-y-5 p-5 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {shown.map((r) => {
          const value = cfg[r.key] as number;
          return (
            <div key={r.key} className="min-w-0">
              <div className="flex items-baseline justify-between">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{r.label}</label>
                <span className="font-mono text-[11px] font-semibold text-zinc-800">{r.fmt(value)}</span>
              </div>
              <Slider
                value={[value]}
                min={r.min}
                max={r.max}
                step={r.step}
                onValueChange={(v) => cfg.set(r.key, v[0] as never)}
                className="mt-2 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala"
                aria-label={r.label}
              />
              <p className="mt-1 text-[9px] text-zinc-400">{r.note}</p>
            </div>
          );
        })}
      </div>
      {!compact ? (
        <div className="space-y-2 border-t border-zinc-100 bg-zinc-50 p-4">
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
            {LEDGER_NOTES.waterfall}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <IntegrityChip label="Modeled assumptions — not Doc A/B/C figures" tone="amber" />
            <SourceChip source={LEDGER_NOTES.source} />
          </div>
        </div>
      ) : null}
    </Item>
  );
}

/* ---------------- big number helper ---------------- */

export function BigAed({ value, accent = false }: { value: number; accent?: boolean }) {
  return (
    <span className={`font-mono text-lg font-semibold ${accent ? "text-achala" : "text-zinc-950"}`}>
      <AnimatedNumber value={value} format={(v) => aedShort(v)} />
    </span>
  );
}

export function ControlsFootnote() {
  return (
    <p className="text-[10px] leading-relaxed text-zinc-400">
      Defaults are the approved discussion set: {CASH_DEFAULTS.advancePct}% advance, net {CASH_DEFAULTS.paymentTermsDays}, {CASH_DEFAULTS.collectionDelayDays}-day delay, {CASH_DEFAULTS.marginPct}% margin, {CASH_DEFAULTS.mobilisationMonths}-month mobilisation, {CASH_DEFAULTS.deliveryMonths}-month delivery, {CASH_DEFAULTS.reinvestEligibilityPct}% reinvestment eligibility.
    </p>
  );
}

export type { ReactNode, CashConfig };
export { pct, CASH_CONFIG_RANGES };
