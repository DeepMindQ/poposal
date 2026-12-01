"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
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
          {/* relative src so the logo resolves identically on GitHub Pages and local dev */}
          <img src="achala-logo.png" alt="Achala IT Solutions logo" width={132} height={52} loading="eager" className="h-9 w-auto md:h-10" />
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
          signed commercial commitments.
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

        {/* prepared for / prepared by — highlighted */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="relative mt-8 w-full max-w-4xl overflow-hidden rounded-xl border border-achala-gold/40 bg-gradient-to-r from-achala/[0.14] via-white/[0.05] to-achala-gold/[0.10] backdrop-blur"
        >
          <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-achala via-achala-gold to-transparent" />
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-achala-gold-soft">Prepared for</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">Mr. Rajesh Raju</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">Founder &amp; CEO</p>
            </div>
            <div className="p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-achala-gold-soft">&nbsp;</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">Mr. Srinivas Adur</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">Chief Growth Officer</p>
            </div>
            <div className="p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-achala-gold-soft">Prepared by</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">Ravi Shanker Pisupati</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">Onsite Sales Consultant</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.55 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBegin}
          className="achala-shine group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 shadow-[0_20px_60px_-18px_rgba(211,0,0,0.65)] transition-colors hover:bg-achala hover:text-white"
        >
          Begin Presentation
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.div>
  );
}
