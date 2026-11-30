"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { OBJECTIVE } from "@/data/commercial";
import { aed } from "@/lib/format";

export default function Cover({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.div
      key="cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[100dvh] flex-col bg-white"
    >
      {/* top brand row */}
      <div className="flex items-center justify-between px-8 pt-8 md:px-14">
        <div className="flex items-center gap-4">
          <Image src="/achala-logo.png" alt="Achala IT Solutions logo" width={132} height={52} priority className="h-10 w-auto md:h-11" />
        </div>
        <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
          <Lock className="h-3 w-3" /> Private &amp; Confidential
        </span>
      </div>

      {/* centre */}
      <div className="flex flex-1 flex-col items-start justify-center px-8 md:px-14">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.32em] text-achala"
        >
          Executive Proposal Walkthrough
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-zinc-950 md:text-6xl"
        >
          UAE GTM, Sales &amp;
          <br />
          Revenue Generation
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="achala-rule mt-8 w-full max-w-md origin-left"
        />
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg"
        >
          180-day onsite sales consulting programme — establishing the UAE sales operation,
          activating customer demand before deployment and converting qualified requirements into
          signed commercial commitments.
        </motion.p>

        {/* stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-4"
        >
          {[
            { k: "New-business objective", v: aed(OBJECTIVE.aed), s: "USD 500,000 × 3.6725" },
            { k: "Onsite execution window", v: "180 days", s: "4 Jan – 2 Jul 2027" },
            { k: "Target market universe", v: "813 companies", s: "8 industries · 3 tiers" },
            { k: "Prepared strategic accounts", v: "10 dossiers", s: "20 opportunity hypotheses" },
          ].map((s) => (
            <div key={s.k} className="bg-white p-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">{s.k}</p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-zinc-950">{s.v}</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">{s.s}</p>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.55 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBegin}
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-zinc-950 px-8 py-4 text-sm font-semibold text-white shadow-[0_18px_50px_-18px_rgba(211,0,0,0.55)] transition-colors hover:bg-achala"
        >
          Begin Presentation
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-xs text-zinc-400"
        >
          Structured for a 45–60 minute management discussion — presenter controlled, no timers.
        </motion.p>
      </div>

      {/* footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 px-8 py-5 text-[11px] text-zinc-400 md:px-14">
        <span>Prepared for Mr. Rajesh Raju (Founder &amp; CEO) and Mr. Srinivas Adur (Chief Growth Officer)</span>
        <span className="font-mono">AED-only presentation · source-traceable figures</span>
      </div>

      {/* ghost red corner accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-24 -translate-y-24 rounded-full bg-achala/[0.04] blur-2xl" />
    </motion.div>
  );
}
