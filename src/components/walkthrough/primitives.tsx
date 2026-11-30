"use client";

import { motion, useMotionValue, useSpring, useTransform, type Variants, type TargetAndTransition } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { aed, usdSource } from "@/lib/format";
import type { SourceRef } from "@/data/commercial";

/* ---------------- motion language ---------------- */

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className,
  whileHover,
}: {
  children: ReactNode;
  className?: string;
  whileHover?: TargetAndTransition;
}) {
  return (
    <motion.div variants={rise} whileHover={whileHover} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------------- animated number ---------------- */

export function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format?: (v: number) => string;
  className?: string;
}) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const text = useTransform(spring, (v) => (format ? format(v) : aed(Math.round(v))));
  useEffect(() => {
    mv.set(value);
  }, [value, mv]);
  return <motion.span className={className}>{text}</motion.span>;
}

/* ---------------- chapter header ---------------- */

export function ChapterHeader({
  num,
  title,
  kicker,
  lead,
}: {
  num: string;
  title: string;
  kicker: string;
  lead?: string;
}) {
  return (
    <Item className="relative overflow-hidden border-b border-zinc-200 pb-8">
      <div className="pointer-events-none absolute -top-6 right-0 achala-ghost-numeral text-[7rem] md:text-[9rem]">
        {num}
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-achala">{kicker}</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600">{lead}</p> : null}
      <div className="achala-rule mt-6 max-w-xl" />
    </Item>
  );
}

/* ---------------- source + integrity chips ---------------- */

export function SourceChip({
  source,
  className,
}: {
  source: SourceRef | { doc: string; location: string; usd?: number; note?: string };
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] tracking-tight text-zinc-500 ${className ?? ""}`}
      title={`Source traceability: Document ${source.doc}, ${source.location}${source.note ? " — " + source.note : ""}`}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-achala" />
      Doc {source.doc} · {source.location}
      {typeof source.usd === "number" ? ` · source ${usdSource(source.usd)}` : ""}
    </span>
  );
}

const INTEGRITY_TONES: Record<string, string> = {
  amber: "border-amber-300 bg-amber-50 text-amber-800",
  neutral: "border-zinc-300 bg-zinc-50 text-zinc-600",
  red: "border-achala/30 bg-[#fdf2f2] text-achala",
};

export function IntegrityChip({ label, tone = "amber" }: { label: string; tone?: keyof typeof INTEGRITY_TONES }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${INTEGRITY_TONES[tone]}`}
    >
      {label}
    </span>
  );
}

/* ---------------- stat tile ---------------- */

export function StatTile({
  label,
  value,
  sub,
  source,
  accent = false,
  animate = false,
  rawValue,
}: {
  label: string;
  value: string;
  sub?: string;
  source?: SourceRef;
  accent?: boolean;
  animate?: boolean;
  rawValue?: number;
}) {
  return (
    <Item
      whileHover={{ y: -3 }}
      className={`group relative flex flex-col rounded-xl border p-5 transition-shadow hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] ${
        accent ? "border-achala/25 bg-[#fdf5f5]" : "border-zinc-200 bg-white"
      }`}
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{label}</p>
      {animate && typeof rawValue === "number" ? (
        <p
          className={`mt-2 font-mono text-2xl font-semibold tracking-tight md:text-[1.7rem] ${
            accent ? "text-achala" : "text-zinc-950"
          }`}
        >
          <AnimatedNumber value={rawValue} />
        </p>
      ) : (
        <p
          className={`mt-2 font-mono text-2xl font-semibold tracking-tight md:text-[1.7rem] ${
            accent ? "text-achala" : "text-zinc-950"
          }`}
        >
          {value}
        </p>
      )}
      {sub ? <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{sub}</p> : null}
      {source ? (
        <div className="mt-3">
          <SourceChip source={source} />
        </div>
      ) : null}
      <span
        className={`absolute left-0 top-5 h-8 w-[3px] rounded-full transition-colors ${
          accent ? "bg-achala" : "bg-zinc-200 group-hover:bg-achala/60"
        }`}
      />
    </Item>
  );
}

/* ---------------- sub-section ---------------- */

export function Section({
  title,
  caption,
  children,
  right,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <Item className="mt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-900">{title}</h3>
          {caption ? <p className="mt-1 text-xs text-zinc-500">{caption}</p> : null}
        </div>
        {right}
      </div>
      {children}
    </Item>
  );
}

/* ---------------- key-value panel ---------------- */

export function KV({ k, v, mono = false }: { k: string; v: ReactNode; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1 border-b border-zinc-100 py-3 sm:flex-row sm:items-baseline sm:gap-6">
      <span className="w-56 shrink-0 text-xs font-medium uppercase tracking-wider text-zinc-500">{k}</span>
      <span className={`text-sm leading-relaxed text-zinc-800 ${mono ? "font-mono" : ""}`}>{v}</span>
    </div>
  );
}
