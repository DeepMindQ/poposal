"use client";

import { motion, useMotionValue, useSpring, useTransform, type Variants, type TargetAndTransition } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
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

/* ---------------- screen header ---------------- */

export function ChapterHeader({
  num,
  title,
  kicker,
  lead,
}: {
  /** Rendered as a large ghost numeral in the header backdrop. */
  num?: string;
  title: string;
  kicker: string;
  lead?: string;
}) {
  return (
    <Item className="group/heading relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_18px_50px_-32px_rgba(0,0,0,0.4)] md:p-8">
      {/* backdrop layers: radial brand tint + fine grid paper */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(720px_260px_at_100%_0%,rgba(211,0,0,0.06),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(to_right,rgba(0,0,0,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.028)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(560px_220px_at_0%_0%,black,transparent_78%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-achala via-achala-gold/70 to-transparent" />
      {/* ghost chapter numeral */}
      {num ? (
        <span
          aria-hidden
          className="achala-ghost-numeral pointer-events-none absolute -right-2 -top-7 select-none font-mono text-[7.5rem] md:text-[9.5rem]"
        >
          {num}
        </span>
      ) : null}
      <span className="relative inline-flex items-center gap-2 rounded-full border border-achala/25 bg-[#fdf2f2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-achala">
        <span className="achala-pulse-dot h-1.5 w-1.5 rounded-full bg-achala" />
        {kicker}
      </span>
      <h2 className="relative mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-zinc-950 md:text-[2.6rem] md:leading-[1.1]">{title}</h2>
      {lead ? <p className="relative mt-4 max-w-4xl text-[15px] leading-relaxed text-zinc-600 md:text-base">{lead}</p> : null}
      <div className="achala-rule-gradient relative mt-6 max-w-2xl" />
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
  icon: Icon,
}: {
  label: string;
  value: string;
  sub?: string;
  source?: SourceRef;
  accent?: boolean;
  animate?: boolean;
  rawValue?: number;
  icon?: LucideIcon;
}) {
  return (
    <Item
      whileHover={{ y: -4 }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border p-5 transition-all duration-300 ${
        accent
          ? "border-achala/30 bg-gradient-to-b from-[#fdf3f3] to-white hover:shadow-[0_24px_60px_-24px_rgba(211,0,0,0.45)]"
          : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-[0_18px_44px_-22px_rgba(0,0,0,0.3)]"
      }`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
          accent ? "bg-achala" : "bg-gradient-to-r from-zinc-200 to-transparent opacity-0 group-hover:opacity-100"
        }`}
      />
      {Icon ? (
        <span className={`absolute right-4 top-4 transition-transform duration-300 group-hover:scale-110 ${accent ? "text-achala/70" : "text-zinc-300 group-hover:text-achala/60"}`}>
          <Icon className="h-4 w-4" />
        </span>
      ) : null}
      <p className="pr-6 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{label}</p>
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
        className={`absolute left-0 top-5 h-8 w-[3px] rounded-full transition-all duration-300 ${
          accent ? "bg-achala group-hover:h-12" : "bg-zinc-200 group-hover:bg-achala/60 group-hover:h-12"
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
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-zinc-100 pb-3">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-zinc-900">
            <span className="h-2 w-2 rotate-45 bg-gradient-to-br from-achala to-achala-deep shadow-[0_0_0_3px_rgba(211,0,0,0.08)]" />
            {title}
          </h3>
          {caption ? <p className="mt-1.5 pl-[18px] text-xs text-zinc-500">{caption}</p> : null}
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
