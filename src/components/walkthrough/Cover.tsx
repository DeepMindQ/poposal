"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { OBJECTIVE } from "@/data/commercial";
import { ROUTES } from "@/data/commercial";
import { CALENDAR } from "@/data/commercial";
import { UNIVERSE } from "@/data/commercial";
import { DEFAULT_DEALS, CASH_DEFAULTS, computeLedger } from "@/data/commercial";
import { AnimatedNumber } from "./primitives";
import { TipBox } from "./charts";
import { aed, aedShort } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- shared data for the dashboard charts ---------- */

const ROUTE_SHORT: Record<string, string> = {
  "Relationships and executive referrals": "Relationships",
  "UAE delivery partners": "Delivery partners",
  "Direct strategic acquisition": "Direct",
  "Funded demand / procurement": "Funded demand",
  "UAE campaign inbound": "Campaign inbound",
};

const INDUSTRY_SHORT: Record<string, string> = {
  "BFSI / insurance": "BFSI",
  "Manufacturing / industrial": "Manufacturing",
  "Retail / distribution / food": "Retail",
  "Logistics / supply chain": "Logistics",
  "Healthcare / pharma": "Healthcare",
  "Automotive / mobility": "Automotive",
  "Energy / oilfield services": "Energy",
  "Real estate / property": "Property",
};

const tick = { fontSize: 9.5, fill: "#8b8b94" } as const;

function CoverDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="covAccent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff5a5a" />
          <stop offset="100%" stopColor="#a80000" />
        </linearGradient>
        <linearGradient id="covAreaAccent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(230,60,60,0.55)" />
          <stop offset="100%" stopColor="rgba(230,60,60,0.03)" />
        </linearGradient>
        <linearGradient id="covBarSoft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#52525b" />
          <stop offset="100%" stopColor="#3f3f46" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DarkTip(props: { active?: boolean; label?: unknown; payload?: Array<{ name?: string; value?: number | string; color?: string }> }) {
  return <TipBox {...props} fmt={(v) => aedShort(v)} />;
}

/* ---------- one dashboard chart card ---------- */

function Panel({
  title,
  legend,
  children,
  delay,
}: {
  title: string;
  legend?: Array<{ label: string; color: string }>;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: EASE }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur transition-colors duration-300 hover:border-white/20 md:p-5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-achala/60 via-achala-gold/40 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold tracking-wide text-zinc-200">{title}</p>
        {legend ? (
          <div className="flex items-center gap-3">
            {legend.map((l) => (
              <span key={l.label} className="flex items-center gap-1.5 text-[9.5px] font-medium text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-[2px]" style={{ backgroundColor: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          {children as never}
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default function Cover({ onBegin }: { onBegin: () => void }) {
  const ledger = useMemo(() => computeLedger(DEFAULT_DEALS, CASH_DEFAULTS), []);

  const cashData = useMemo(() => {
    const cum = ledger.rows.reduce<number[]>((acc, r) => {
      const prev = acc.length > 0 ? acc[acc.length - 1] : 0;
      acc.push(Math.round(prev + r.collections));
      return acc;
    }, []);
    return ledger.rows.map((r, i) => ({ label: r.month, collections: cum[i], funding: Math.round(r.cumulativeFresh) }));
  }, [ledger]);

  const routeData = useMemo(
    () => ROUTES.map((r) => ({ name: ROUTE_SHORT[r.name] ?? r.name, value: Math.round(r.targetAed) })),
    []
  );

  const climbData = useMemo(
    () => CALENDAR.map((c) => ({ label: c.month.slice(0, 3), value: Math.round(c.cumulativeAed) })),
    []
  );

  const marketData = useMemo(
    () =>
      UNIVERSE.industries.map((ind) => ({
        name: INDUSTRY_SHORT[ind.name] ?? ind.name,
        t1: ind.t1,
        t2: ind.t2,
        t3: ind.t3,
      })),
    []
  );

  const objective = OBJECTIVE.aed;

  return (
    <motion.div
      key="cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="achala-ink-hero relative min-h-[100dvh] text-white"
    >
      <CoverDefs />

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

      <div className="relative mx-auto w-full max-w-[1480px] px-6 pb-12 pt-10 md:px-12">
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
          className="relative mt-8 overflow-hidden rounded-2xl border border-achala-gold/30 bg-gradient-to-r from-achala/[0.16] via-white/[0.05] to-achala-gold/[0.12] backdrop-blur"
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

        {/* dashboard charts */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
          <Panel
            title="Where the revenue comes from"
            delay={0.78}
            legend={[{ label: "AED target", color: "#e05252" }]}
          >
            <BarChart data={routeData} layout="vertical" margin={{ top: 0, right: 8, bottom: 0, left: 0 }} barCategoryGap={5}>
              <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" tick={tick} axisLine={false} tickLine={false} tickFormatter={(v: number) => aedShort(v).replace("AED ", "")} />
              <YAxis type="category" dataKey="name" tick={tick} width={98} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} content={<DarkTip />} />
              <Bar dataKey="value" name="Route target" fill="url(#covAccent)" radius={[0, 4, 4, 0]} barSize={13} />
            </BarChart>
          </Panel>

          <Panel title="The climb to the objective" delay={0.84} legend={[{ label: "Signed, cumulative", color: "#e05252" }]}>
            <AreaChart data={climbData} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="label" tick={tick} axisLine={false} tickLine={false} />
              <YAxis tick={tick} axisLine={false} tickLine={false} width={62} tickFormatter={(v: number) => aedShort(v).replace("AED ", "")} />
              <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} content={<DarkTip />} />
              <ReferenceLine
                y={Math.round(objective)}
                stroke="#e3c27e"
                strokeDasharray="5 4"
                label={{ value: "Objective", position: "insideTopRight", fill: "#e3c27e", fontSize: 9 }}
              />
              <Area
                type="monotone"
                dataKey="value"
                name="Signed, cumulative"
                stroke="#ff6161"
                strokeWidth={2}
                fill="url(#covAreaAccent)"
                dot={{ r: 2.5, fill: "#ff6161", strokeWidth: 0 }}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </Panel>

          <Panel
            title="Customer cash vs fresh capital"
            delay={0.9}
            legend={[
              { label: "Collections", color: "#ff6161" },
              { label: "Fresh capital", color: "#e3c27e" },
            ]}
          >
            <LineChart data={cashData} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="label" tick={tick} axisLine={false} tickLine={false} interval={2} />
              <YAxis tick={tick} axisLine={false} tickLine={false} width={62} tickFormatter={(v: number) => aedShort(v).replace("AED ", "")} />
              <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} content={<DarkTip />} />
              <Line type="monotone" dataKey="collections" name="Collections" stroke="#ff6161" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="funding" name="Fresh capital" stroke="#e3c27e" strokeWidth={2} strokeDasharray="4 3" dot={false} />
            </LineChart>
          </Panel>

          <Panel
            title="813 accounts, eight industries"
            delay={0.96}
            legend={[
              { label: "Tier 1", color: "#e05252" },
              { label: "Tier 2", color: "#71717a" },
              { label: "Tier 3", color: "#4b4b52" },
            ]}
          >
            <BarChart data={marketData} layout="vertical" margin={{ top: 0, right: 8, bottom: 0, left: 0 }} barCategoryGap={3}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ ...tick, fontSize: 9 }} width={86} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "rgba(255,255,255,0.05)" }} content={<DarkTip />} />
              <Bar dataKey="t1" name="Tier 1" stackId="m" fill="#e05252" barSize={12} />
              <Bar dataKey="t2" name="Tier 2" stackId="m" fill="#71717a" barSize={12} />
              <Bar dataKey="t3" name="Tier 3" stackId="m" fill="#4b4b52" radius={[0, 3, 3, 0]} barSize={12} />
            </BarChart>
          </Panel>
        </div>
      </div>
    </motion.div>
  );
}
