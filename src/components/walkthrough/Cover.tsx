"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Lock, BookOpen, Calculator, CornerDownLeft } from "lucide-react";
import { OBJECTIVE } from "@/data/commercial";
import { AnimatedNumber } from "./primitives";
import { aed } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Cover({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.div
      key="cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="achala-ink-hero relative flex min-h-[100dvh] flex-col text-white"
    >
      {/* top brand row */}
      <div className="flex items-center justify-between px-6 pt-6 md:px-14 md:pt-8">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="rounded-xl bg-white p-2 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)]"
        >
          <Image src="/achala-logo.png" alt="Achala IT Solutions logo" width={132} height={52} priority className="h-9 w-auto md:h-10" />
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-300 backdrop-blur"
        >
          <Lock className="h-3 w-3 text-achala-gold-soft" /> Private &amp; Confidential
        </motion.span>
      </div>

      {/* centre */}
      <div className="relative flex flex-1 flex-col items-start justify-center px-6 py-12 md:px-14">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-achala-gold-soft"
        >
          <span className="h-px w-10 bg-achala-gold-soft/60" />
          Executive Proposal Walkthrough · 2027 UAE Mandate
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7, ease: EASE }}
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
        >
          UAE GTM, Sales &amp;
          <br />
          <span className="bg-gradient-to-r from-[#ff4747] via-achala to-achala-deep bg-clip-text text-transparent">
            Revenue Generation
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="achala-rule-gradient mt-8 w-full max-w-md origin-left"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          180-day onsite sales consulting programme — establishing the UAE sales operation,
          activating customer demand before deployment and converting qualified requirements into
          signed commercial commitments. Two books: the commercial case, then the money.
        </motion.p>

        {/* stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.6 }}
          className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-3 md:grid-cols-4"
        >
          {[
            {
              k: "New-business objective",
              node: <AnimatedNumber value={OBJECTIVE.aed} format={(v) => aed(Math.round(v))} />,
              s: "USD 500,000 × 3.6725",
              accent: true,
            },
            { k: "Onsite execution window", node: "180 days", s: "4 Jan – 2 Jul 2027" },
            { k: "Target market universe", node: <AnimatedNumber value={813} format={(v) => String(Math.round(v))} />, s: "8 industries · 3 tiers" },
            { k: "Prepared strategic accounts", node: "10 dossiers", s: "20 opportunity hypotheses" },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68 + i * 0.08, duration: 0.5 }}
              className={`relative overflow-hidden rounded-xl border p-4 backdrop-blur md:p-5 ${
                s.accent ? "border-achala/40 bg-achala/10" : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <span className={`absolute inset-x-0 top-0 h-[2px] ${s.accent ? "bg-achala" : "bg-gradient-to-r from-white/25 to-transparent"}`} />
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-400">{s.k}</p>
              <p className={`mt-1.5 font-mono text-lg font-semibold md:text-xl ${s.accent ? "text-white" : "text-white"}`}>{s.node}</p>
              <p className="mt-0.5 text-[11px] text-zinc-500">{s.s}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* the two books */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-8 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <div className="group flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition-colors hover:border-achala/40">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-achala shadow-[0_8px_24px_-8px_rgba(211,0,0,0.8)]">
              <BookOpen className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold text-white">
                Book I <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-400">8 chapters</span>
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                The commercial walkthrough — mandate, market, revenue strategy, accounts, engagement, execution, investment.
              </p>
            </div>
          </div>
          <div className="group flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition-colors hover:border-achala-gold/50">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-achala-gold shadow-[0_8px_24px_-8px_rgba(185,134,47,0.8)]">
              <Calculator className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold text-white">
                Book II <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-400">5 modules</span>
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                The financial decision simulator — funding ledger, timing scenarios, break-even, settlement, achievement grid.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="mt-11 flex flex-wrap items-center gap-5">
          <motion.button
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.55 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBegin}
            className="achala-shine group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 shadow-[0_20px_60px_-18px_rgba(211,0,0,0.65)] transition-colors hover:bg-achala hover:text-white"
          >
            Begin Presentation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15 }}
            className="flex items-center gap-2 text-xs text-zinc-500"
          >
            <CornerDownLeft className="h-3.5 w-3.5" /> or press Enter — presenter controlled, no timers
          </motion.p>
        </div>
      </div>

      {/* footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05 }}
        className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-5 text-[11px] text-zinc-500 md:px-14"
      >
        <span>
          Prepared for Mr. Rajesh Raju (Founder &amp; CEO) and Mr. Srinivas Adur (Chief Growth Officer) · Ravi Shanker Pisupati
        </span>
        <span className="font-mono tracking-tight">AED-only presentation · source-traceable figures</span>
      </motion.div>
    </motion.div>
  );
}
