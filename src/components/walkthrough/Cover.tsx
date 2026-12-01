"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { OBJECTIVE } from "@/data/commercial";
import { AnimatedNumber } from "./primitives";
import { aed } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Cover({ onBegin }: { onBegin: () => void }) {
  const objective = OBJECTIVE.aed;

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
      <div className="flex items-center justify-between px-6 pt-6 md:px-12">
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

      <div className="relative mx-auto flex w-full max-w-[1480px] flex-1 flex-col justify-center px-6 pb-16 pt-10 md:px-12">
        {/* hero row */}
        <div className="grid grid-cols-1 items-end gap-8 xl:grid-cols-[1.35fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-achala-gold-soft"
            >
              <span className="h-px w-10 bg-achala-gold-soft/60" />
              Executive proposal · 2027 UAE mandate
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.7, ease: EASE }}
              className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
            >
              UAE GTM, Sales &amp;
              <br />
              <span className="bg-gradient-to-r from-[#ff4747] via-achala to-achala-deep bg-clip-text text-transparent">
                Revenue Generation
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 max-w-2xl text-[15px] leading-relaxed text-zinc-400 md:text-lg"
            >
              180 days onsite in Dubai. We stand up the sales operation, activate customer demand before
              deployment, and turn qualified requirements into signed commercial commitments.
            </motion.p>
          </div>

          {/* CTA + KPI column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
            className="flex flex-col gap-5 xl:items-end"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBegin}
              className="achala-shine group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 shadow-[0_20px_60px_-18px_rgba(211,0,0,0.65)] transition-colors hover:bg-achala hover:text-white"
            >
              Begin Presentation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <div className="grid w-full grid-cols-2 gap-x-8 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur md:grid-cols-4 xl:grid-cols-2">
              {[
                {
                  k: "New-business objective",
                  node: <AnimatedNumber value={objective} format={(v) => aed(Math.round(v))} />,
                  accent: true,
                },
                { k: "Onsite execution", node: "180 days", accent: false },
                { k: "Target accounts", node: <AnimatedNumber value={813} format={(v) => String(Math.round(v))} />, accent: false },
                { k: "Planned wins", node: "9", accent: false },
              ].map((s) => (
                <div key={s.k} className="relative pl-3">
                  <span className={`absolute left-0 top-1 h-8 w-[2px] rounded-full ${s.accent ? "bg-achala" : "bg-white/20"}`} />
                  <p className={`font-mono text-lg font-semibold leading-tight ${s.accent ? "text-white" : "text-zinc-100"}`}>{s.node}</p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">{s.k}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* prepared for / prepared by — highlighted */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.6 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-achala-gold/30 bg-gradient-to-r from-achala/[0.16] via-white/[0.05] to-achala-gold/[0.12] backdrop-blur"
        >
          <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-achala via-achala-gold to-transparent" />
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-achala-gold-soft">Prepared for</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-white">Mr. Rajesh Raju</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">Founder &amp; CEO</p>
            </div>
            <div className="p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-achala-gold-soft">For review with</p>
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
      </div>
    </motion.div>
  );
}
