"use client";

/**
 * Shared interactive-chart language for the walkthrough — recharts wrapped in
 * the portal's editorial design (white cards, zinc rules, Achala red accents).
 * No blues/indigos: ink zinc + Achala red only, matching the rest of the app.
 */

import type { ReactNode } from "react";
import { ResponsiveContainer, Tooltip } from "recharts";
import { Item } from "./primitives";
import { aedShort, aedNum } from "@/lib/format";

export const ACHART = {
  /** ink bars */
  ink: "#18181b",
  deep: "#09090b",
  mid: "#52525b",
  soft: "#a1a1aa",
  faint: "#d4d4d8",
  /** Achala brand */
  accent: "#d30000",
  accentDeep: "#a00000",
  tint: "#fdf2f2",
  /** structural */
  grid: "#f4f4f5",
} as const;

/* ---------------- frame ---------------- */

export function ChartFrame({
  title,
  caption,
  right,
  children,
  footnote,
  height = 240,
  className,
}: {
  title: string;
  caption?: string;
  right?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
  height?: number;
  className?: string;
}) {
  return (
    <Item className={`overflow-hidden rounded-xl border border-zinc-200 bg-white ${className ?? ""}`}>
      <ChartDefs />
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-5 py-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-zinc-950">{title}</p>
          {caption ? <p className="mt-0.5 text-[10px] text-zinc-400">{caption}</p> : null}
        </div>
        {right}
      </div>
      <div className="p-4 pr-5" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children as never}
        </ResponsiveContainer>
      </div>
      {footnote ? (
        <div className="border-t border-zinc-100 px-5 py-3 text-[10px] leading-relaxed text-zinc-400">{footnote}</div>
      ) : null}
    </Item>
  );
}

/* ---------------- tooltip ---------------- */
interface TipDatum {
  dataKey?: string | number;
  name?: string;
  value?: number | string | null;
  color?: string;
  fill?: string;
  /** Full row behind the tooltip point (recharts injects the datum here). */
  payload?: unknown;
}
export interface TipContentProps {
  active?: boolean;
  label?: unknown;
  payload?: TipDatum[];
}

export function TipBox({
  active,
  label,
  payload,
  labelName,
  fmt = (v) => String(v),
}: TipContentProps & { labelName?: string; fmt?: (v: number) => string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="min-w-[150px] rounded-lg border border-zinc-200 border-l-2 border-l-achala bg-white px-3 py-2 shadow-xl ring-1 ring-black/5">
      {label !== undefined && label !== "" ? (
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
          {labelName ? `${labelName} ` : ""}
          {String(label)}
        </p>
      ) : null}
      {payload.map((p, i) => (
        <div key={`${p.dataKey}-${i}`} className="mt-1 flex items-center gap-2 first:mt-0.5">
          <span
            className="h-2 w-2 shrink-0 rounded-[2px]"
            style={{ backgroundColor: p.color || p.fill || ACHART.ink }}
          />
          <span className="text-[11px] text-zinc-600">{p.name}</span>
          <span className="ml-auto font-mono text-[11px] font-semibold text-zinc-950">
            {typeof p.value === "number" ? fmt(p.value) : String(p.value ?? "")}
          </span>
        </div>
      ))}
    </div>
  );
}

export const tip = (labelName?: string, fmt?: (v: number) => string) => (
  <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName={labelName} fmt={fmt} />} />
);

/* ---------------- gradient defs ---------------- */

/**
 * Shared SVG gradient definitions. Rendered by ChartFrame as a standalone hidden
 * SVG — url(#id) references resolve document-wide, so every chart inside a
 * frame can use fill="url(#gradInk)" etc. without recharts needing to render
 * the defs itself.
 */
export function ChartDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="gradInk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id="gradAccent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#a00000" />
        </linearGradient>
        <linearGradient id="gradGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e3c27e" />
          <stop offset="100%" stopColor="#b9862f" />
        </linearGradient>
        <linearGradient id="gradSoft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a1a1aa" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------------- tick helpers ---------------- */

export const axisTick = { fontSize: 10, fill: "#a1a1aa" } as const;
export const aedTick = (v: number) => aedShort(v).replace("AED ", "");
export const numTick = (v: number) => aedNum(v);

/* ---------------- palette helper ---------------- */

/** Ramp used when several series need distinguishable non-blue shades. */
export const INK_RAMP = [ACHART.deep, ACHART.mid, ACHART.soft, ACHART.faint] as const;
