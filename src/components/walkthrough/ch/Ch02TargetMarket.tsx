"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { Building2, Users, ArrowUpCircle, ArrowDownCircle, Globe2 } from "lucide-react";
import { Reveal, Item, ChapterHeader, StatTile, Section, SourceChip, IntegrityChip } from "../primitives";
import { ChartFrame, ACHART, axisTick, tip } from "../charts";
import { UNIVERSE, ACCOUNTS } from "@/data/commercial";
import { aed } from "@/lib/format";
import IcpCalculator from "./IcpCalculator";

const TIER_COLS = [
  { key: "t1" as const, label: "Tier 1", width: "w-[16%]" },
  { key: "t2" as const, label: "Tier 2", width: "w-[16%]" },
  { key: "t3" as const, label: "Tier 3", width: "w-[16%]" },
];

/** Short axis labels for the interactive composition chart. */
const CHART_ROWS = UNIVERSE.industries.map((row) => ({
  label: row.name
    .replace("BFSI / insurance", "BFSI")
    .replace("Manufacturing / industrial", "Manufacturing")
    .replace("Retail / distribution / food", "Retail & food")
    .replace("Logistics / supply chain", "Logistics")
    .replace("Healthcare / pharma", "Healthcare")
    .replace("Automotive / mobility", "Automotive")
    .replace("Energy / oilfield services", "Energy")
    .replace("Real estate / property", "Real estate"),
  t1: row.t1,
  t2: row.t2,
  t3: row.t3,
}));

/** Stacked series, declared bottom-up: Tier 3 base, Tier 2 middle, Tier 1 on top. */
const TIER_SERIES = [
  { key: "t3" as const, name: "Tier 3 — segmented", full: ACHART.soft, muted: "#d8d8de" },
  { key: "t2" as const, name: "Tier 2 — targeted", full: ACHART.mid, muted: "#c3c3ca" },
  { key: "t1" as const, name: "Tier 1 — deep focus", full: ACHART.accent, muted: "#eba3a3" },
];

export default function Ch02() {
  const [selected, setSelected] = useState<number>(0);
  const ind = UNIVERSE.industries[selected];
  const totalT1 = UNIVERSE.industries.reduce((a, b) => a + b.t1, 0);
  const totalT2 = UNIVERSE.industries.reduce((a, b) => a + b.t2, 0);
  const totalT3 = UNIVERSE.industries.reduce((a, b) => a + b.t3, 0);

  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="02"
        kicker="Chapter 02 · Market understanding"
        title="The real market scenario: an 813-company UAE universe, built from Achala's delivery fit"
        lead="No invented statistics and no speculative industry lists. The universe is organised by fit with Achala's delivery capabilities, identifiable technology demand and plausible access — three tiers determine research depth and engagement intensity."
      />

      <Section title="Universe at a glance" caption="Document A §3.1 — the allocations are proposed quotas, not an already verified directory">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile accent value="813" label="Companies in universe" sub="Proposed quotas — not an already verified directory" source={{ doc: "A", location: "§3.1" }} />
          <StatTile value="8" label="Industry groups" sub="Each mapped to Achala's published service evidence" />
          <StatTile value="50 / 213 / 550" label="Tier 1 / Tier 2 / Tier 3" sub="Research depth and engagement intensity step down by tier" />
          <StatTile value={`${UNIVERSE.partners.prospective} + ${UNIVERSE.partners.strategicPlans}`} label="Partners + strategic plans" sub="75 prospective delivery partners under progressive verification; 50 priority account plans" source={UNIVERSE.partners.source} />
        </div>
      </Section>

      <IcpCalculator />

      <Section
        title="Industry × tier matrix"
        caption="Interactive — click a bar below or a table row to inspect an industry's tier allocation and the account record kept for each company"
        right={<IntegrityChip label="Qualitative context — no invented statistics" tone="neutral" />}
      >
        <ChartFrame
          title="The 813-company universe by industry group"
          caption="Click any bar to judge that industry — the selected group stays highlighted, the table row follows"
          height={220}
          footnote={
            <span>
              Segments stack Tier 3 (base) → Tier 1 (top, accent). Tier 1 carries the deepest engagement standard — five
              stakeholder roles per account; Tier 3 activates only on validated demand. Allocations are proposed quotas,
              not a verified directory (Doc A §3.1 Table 7).
            </span>
          }
        >
          <BarChart
            data={CHART_ROWS}
            margin={{ left: 6, right: 12, top: 8, bottom: 0 }}
            onClick={(e: unknown) => {
              const label = (e as { activeLabel?: string | number } | null)?.activeLabel;
              const idx = CHART_ROWS.findIndex((r) => r.label === label);
              if (idx >= 0) setSelected(idx);
            }}
          >
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={0} />
            <YAxis tick={axisTick} tickLine={false} axisLine={false} width={36} />
            {tip("Industry", (v) => `${v} companies`)}
            {TIER_SERIES.map((s) => (
              <Bar key={s.key} dataKey={s.key} name={s.name} stackId="u" barSize={38} cursor="pointer">
                {CHART_ROWS.map((r, i) => (
                  <Cell key={r.label} fill={i === selected ? s.full : s.muted} />
                ))}
              </Bar>
            ))}
          </BarChart>
        </ChartFrame>

        <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Industry group</th>
                  {TIER_COLS.map((c) => (
                    <th key={c.key} className="px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{c.label}</th>
                  ))}
                  <th className="px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Total</th>
                </tr>
              </thead>
              <tbody>
                {UNIVERSE.industries.map((row, i) => (
                  <tr
                    key={row.name}
                    onClick={() => setSelected(i)}
                    className={`cursor-pointer border-b border-zinc-100 transition-colors ${
                      i === selected ? "bg-[#fdf2f2]" : "hover:bg-zinc-50"
                    }`}
                  >
                    <td className="px-5 py-3 font-medium text-zinc-900">
                      <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full ${i === selected ? "bg-achala" : "bg-zinc-300"}`} />
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-zinc-700">{row.t1}</td>
                    <td className="px-4 py-3 text-center font-mono text-zinc-700">{row.t2}</td>
                    <td className="px-4 py-3 text-center font-mono text-zinc-700">{row.t3}</td>
                    <td className="px-4 py-3 text-center font-mono font-semibold text-zinc-950">{row.total}</td>
                  </tr>
                ))}
                <tr className="bg-zinc-50 font-semibold">
                  <td className="px-5 py-3 text-zinc-900">Total</td>
                  <td className="px-4 py-3 text-center font-mono text-zinc-950">{totalT1}</td>
                  <td className="px-4 py-3 text-center font-mono text-zinc-950">{totalT2}</td>
                  <td className="px-4 py-3 text-center font-mono text-zinc-950">{totalT3}</td>
                  <td className="px-4 py-3 text-center font-mono text-achala">{UNIVERSE.total}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Item>

        <AnimatePresence mode="wait">
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3"
          >
            <div className="rounded-xl border border-achala/25 bg-[#fdf5f5] p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-achala">{ind.name} — allocation</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-zinc-950">{ind.t1} · {ind.t2} · {ind.t3}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">Tier 1 / Tier 2 / Tier 3 companies — {ind.total} in total across the universe of 813.</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Account record kept per company</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{UNIVERSE.accountRecord}</p>
              <div className="mt-3"><SourceChip source={UNIVERSE.source} /></div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Section>

      <Section title="Tier engagement standards" caption="Depth steps down deliberately — effort follows evidence">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {UNIVERSE.tierStandards.map((t) => (
            <Item key={t.tier} whileHover={{ y: -3 }} className={`rounded-xl border p-5 transition-shadow hover:shadow-lg ${t.tier === "Tier 1" ? "border-achala/25 bg-[#fdf5f5]" : "border-zinc-200 bg-white"}`}>
              <div className="flex items-baseline justify-between">
                <p className={`text-sm font-semibold ${t.tier === "Tier 1" ? "text-achala" : "text-zinc-950"}`}>{t.tier}</p>
                <p className="font-mono text-lg font-semibold text-zinc-950">{t.count}</p>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{t.depth}</p>
            </Item>
          ))}
        </div>
      </Section>

      <Section title="Promotion and deprioritisation" caption="Discipline rules that keep sales effort where evidence is">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <ArrowUpCircle className="h-4 w-4 text-achala" /> Promoted when
            </p>
            <ul className="mt-4 space-y-2.5">
              {UNIVERSE.promotion.promote.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-relaxed text-zinc-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-achala" /> {p}
                </li>
              ))}
            </ul>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <ArrowDownCircle className="h-4 w-4 text-zinc-500" /> Deprioritised when
            </p>
            <ul className="mt-4 space-y-2.5">
              {UNIVERSE.promotion.deprioritise.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-relaxed text-zinc-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" /> {p}
                </li>
              ))}
            </ul>
          </Item>
        </div>
        <Item className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
          <p className="text-xs leading-relaxed text-zinc-600">{UNIVERSE.promotion.rule}</p>
          <div className="mt-2"><SourceChip source={UNIVERSE.promotion.source} /></div>
        </Item>
      </Section>

      <Section title="Market context — real and qualitative" caption={UNIVERSE.context.integrity}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {UNIVERSE.context.points.map((p, i) => (
            <Item key={i} whileHover={{ y: -3 }} className="flex gap-3 rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
              {i === 0 ? <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-achala" /> : i === 1 ? <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-achala" /> : i === 2 ? <Users className="mt-0.5 h-4 w-4 shrink-0 text-achala" /> : <ArrowUpCircle className="mt-0.5 h-4 w-4 shrink-0 text-achala" />}
              <p className="text-sm leading-relaxed text-zinc-700">{p}</p>
            </Item>
          ))}
        </div>
        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <IntegrityChip label="Directional context only — no fabricated market statistics" tone="neutral" />
          <SourceChip source={UNIVERSE.source} />
          <span className="text-[11px] text-zinc-400">
            Ten prepared dossiers sit across five of these industry groups, with account potential from{" "}
            {aed(Math.min(...ACCOUNTS.map((a) => a.potentialLowAed)))} to{" "}
            {aed(Math.max(...ACCOUNTS.map((a) => a.potentialHighAed)))} — see Chapter 04.
          </span>
        </Item>
      </Section>
    </Reveal>
  );
}
