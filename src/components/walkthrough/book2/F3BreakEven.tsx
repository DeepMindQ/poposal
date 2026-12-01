"use client";

/**
 * Book II · F3 — Commercial break-even & investment recovery, evaluated
 * against the six-month consulting window.
 *
 * Engagement structure (non-negotiable frame):
 *   · Dec 2026 — mobilisation
 *   · Jan–Jun 2027 — THE SIX MONTHS OF CONSULTING (4 Jan – 2 Jul 2027)
 *   · Jul 2027 onward — collections tail; no consulting, no programme spend
 *
 * FOUR distinct milestones, never conflated, each dated against the window:
 *   1. Commercial achievement        — eligible signed vs target (inside the window)
 *   2. Economic break-even           — accrual contribution ≥ programme investment
 *   3. Cash-flow break-even          — net operating cash ≥ programme investment
 *   4. Operational self-funding      — no fresh capital ever again
 */

import { useMemo, useState } from "react";
import { Line, LineChart, CartesianGrid, Legend, ReferenceArea, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Target, Scale, Banknote, Rocket } from "lucide-react";
import { Reveal, Item, Section, SourceChip, IntegrityChip, StatTile } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, TipBox } from "../charts";
import { ModuleHeader, TimingControls, MonthChip, monthLabel } from "./chrome";
import { useCashStore } from "@/lib/cash-store";
import {
  computeLedger,
  DEFAULT_DEALS,
  PROGRAMME_SCHEDULED_TOTAL,
  LEDGER_NOTES,
  MANDATE_END_MONTH,
} from "@/data/commercial";
import { aed, aedShort, aedNum, pct, usdSource } from "@/lib/format";

const MILESTONES = [
  {
    icon: Target,
    name: "Commercial target achievement",
    definition: "Eligible signed business against the AED 1,836,250 objective — a sales measure, not a financial one. All nine documented signings land inside the six consulting months.",
    formula: "Cumulative eligible signed ÷ target — recognised when the last qualifying contract lands, by 30 Jun 2027.",
  },
  {
    icon: Scale,
    name: "Economic break-even",
    definition: "Cumulative accrual project contribution (margin minus partner share minus commission, recognised with invoicing) repays the programme investment.",
    formula: "Σ accrual contribution ≥ AED 178,048 — an accounting recovery, not cash.",
  },
  {
    icon: Banknote,
    name: "Cash-flow break-even",
    definition: "Collected cash, net of delivery, partner and commission obligations, repays the programme investment.",
    formula: "Σ (collections − obligations) ≥ AED 178,048 — measured against the programme investment, not total injected capital.",
  },
  {
    icon: Rocket,
    name: "Operational self-funding",
    definition: "The month from which internal eligible cash funds every subsequent requirement — programme months and delivery obligations — with no fresh capital ever again.",
    formula: "fresh(m) = 0 for all m ≥ that month — searched across Dec–Jun; beyond close-out only the collections tail remains.",
  },
];

/** Position of a milestone month relative to the six-month consulting window. */
function windowPosition(month: number | null): { text: string; inside: boolean } {
  if (month === null) return { text: "not in window", inside: false };
  if (month <= MANDATE_END_MONTH) return { text: "inside the window", inside: true };
  const n = month - MANDATE_END_MONTH;
  return { text: `${n} month${n > 1 ? "s" : ""} after close-out`, inside: false };
}

export default function F3BreakEven() {
  const cfg = useCashStore();
  const ledger = useMemo(
    () => computeLedger(DEFAULT_DEALS, { ...cfg, partialCollections: cfg.partialCollections }),
    [cfg]
  );
  const m = ledger.milestones;
  const wm = m.windowMeasures;
  const [hoverMilestone, setHoverMilestone] = useState<number | null>(null);

  const chartData = ledger.rows.map((r) => ({
    month: r.month,
    netOperatingCash: Math.round(r.cumulativeNetOperatingCash),
    cumulativeInvestment: Math.round(r.cumulativeInvestment),
    cumulativeFresh: Math.round(r.cumulativeFresh),
    balance: Math.round(r.balance),
  }));
  const cut = chartData.slice(0, 16);

  const milestoneMonths = [
    // achievement: the last documented signing month — all signings land inside the window
    ledger.deals.reduce((a, d) => Math.max(a, d.month), 0),
    m.economicBreakEvenMonth,
    m.cashFlowBreakEvenMonth,
    m.selfFundingMonth,
  ];

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F3"
        kicker="Book II · Financial simulator — module 03"
        title="Break-even against the six-month consulting window"
        lead="The mandate buys six months of consulting — January through June 2027, mobilised from December; Table 47 funds exactly those months with AED 178,048. Every milestone below is dated against the 2 July 2027 close-out: signing happens inside the window, while cash recovery — under delayed terms — proceeds through the collections tail that follows it. Signed, invoiced, collected, contributed and reinvestable are five different states of the same dirham."
      />

      <Section
        title="The four milestones at the current assumptions"
        caption="Each milestone card names its own basis and its position relative to the consulting window — hover to highlight its crossing on the chart below"
        right={<IntegrityChip label="Milestone bases are distinct by design" tone="neutral" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MILESTONES.map((ms, i) => {
            const month = milestoneMonths[i];
            const Icon = ms.icon;
            const pos = windowPosition(month);
            const value =
              i === 0
                ? `${pct(m.achievementPct, 0)} signed`
                : month !== null
                  ? monthLabel(month)
                  : "not in window";
            return (
              <div key={ms.name} onMouseEnter={() => setHoverMilestone(i)} onMouseLeave={() => setHoverMilestone(null)}>
                <Item className={`rounded-xl border p-5 transition-shadow hover:shadow-lg ${hoverMilestone === i ? "border-achala/30 bg-[#fdf5f5]" : "border-zinc-200 bg-white"}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-900">
                        <Icon className="h-4 w-4 text-achala" /> {i + 1} · {ms.name}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600">{ms.definition}</p>
                      <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-zinc-400">{ms.formula}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">When</p>
                      <p className={`mt-0.5 font-mono text-sm font-semibold ${pos.inside ? "text-achala" : "text-zinc-500"}`}>{value}</p>
                      <span className={`mt-1.5 inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${pos.inside ? "border-achala/30 bg-[#fdf2f2] text-achala" : "border-zinc-200 bg-zinc-50 text-zinc-400"}`}>
                        {pos.text}
                      </span>
                    </div>
                  </div>
                </Item>
              </div>
            );
          })}
        </div>

        <Item className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold text-zinc-900">Why February&apos;s milestone is not break-even — the window arithmetic</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            February books {usdSource(25000)} ({aed(91812.5)}) of eligible signed value — {pct(5, 0)} of the objective, signed inside the window and nowhere near break-even. Between that signature and any cash sit mobilisation ({cfg.mobilisationMonths} month), invoicing from March, net-{cfg.paymentTermsDays} terms and a {cfg.collectionDelayDays}-day collection delay, so the first dirhams land {wm.firstCollectionMonth !== null ? monthLabel(wm.firstCollectionMonth) : "beyond the ledger"} and cumulative net operating cash at the 2 July close-out is {wm.netOperatingCashAed < 0 ? `${aedShort(Math.abs(wm.netOperatingCashAed))} in deficit — delivery obligations inside the window run ahead of collections` : `${aedShort(wm.netOperatingCashAed)} recovered`}. At that date the full {aedNum(PROGRAMME_SCHEDULED_TOTAL)} schedule is paid in with {aedShort(wm.unrecoveredProgrammeAed)} unrecovered ({pct((1 - wm.unrecoveredProgrammeAed / PROGRAMME_SCHEDULED_TOTAL) * 100, 0)} recovered inside the window), and {aedShort(wm.postWindowCollectionsAed)} of collections arrive after consulting has ended. Surplus cash funds subsequent obligations only from{" "}
            {m.selfFundingMonth !== null ? `${monthLabel(m.selfFundingMonth)} onward` : "beyond the window"} — the milestone cards and the chart below date each crossing exactly.
          </p>
        </Item>
      </Section>

      <Section
        title="Recovery trajectories"
        caption="Cumulative net operating cash and accrual contribution against the programme investment — the shaded band is the consulting window"
        right={<SourceChip source={LEDGER_NOTES.source} />}
      >
        <ChartFrame
          title="Cumulative measures — Dec 26 through Mar 28"
          caption="Net operating cash (cash basis) and accrual contribution (economic basis) versus the 178,048 investment; cumulative fresh capital shown for context"
          height={310}
          footnote={m.recoveryNote}
        >
          <LineChart data={cut} margin={{ left: 6, right: 12, top: 12, bottom: 2 }}>
            <ReferenceArea x1="Dec 26" x2="Jun 27" fill={ACHART.accent} fillOpacity={0.05} stroke={ACHART.accent} strokeOpacity={0.25} strokeDasharray="4 4" />
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={1} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName="" fmt={(v) => aedShort(v)} />} />
            <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} iconSize={8} />
            <Line dataKey="netOperatingCash" name="Cumulative net operating cash (cash basis)" type="monotone" stroke={ACHART.deep} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="cumulativeInvestment" name="Programme investment (paid)" type="linear" stroke={ACHART.accent} strokeWidth={2} dot={false} />
            <Line dataKey="cumulativeFresh" name="Cumulative fresh capital" type="monotone" stroke={ACHART.soft} strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
            <ReferenceLine x={monthLabel(MANDATE_END_MONTH)} stroke={ACHART.accent} strokeDasharray="6 4" label={{ value: "consulting ends · 2 Jul 27", position: "insideBottom", fontSize: 9, fill: ACHART.accent }} />
            {m.economicBreakEvenMonth !== null && m.economicBreakEvenMonth < 16 ? (
              <ReferenceLine x={monthLabel(m.economicBreakEvenMonth)} stroke={ACHART.mid} strokeDasharray="3 3" label={{ value: "economic BE", position: "insideTopRight", fontSize: 9, fill: ACHART.mid }} />
            ) : null}
            {m.cashFlowBreakEvenMonth !== null && m.cashFlowBreakEvenMonth < 16 ? (
              <ReferenceLine x={monthLabel(m.cashFlowBreakEvenMonth)} stroke={ACHART.accent} strokeDasharray="3 3" label={{ value: "cash-flow BE", position: "top", fontSize: 9, fill: ACHART.accent }} />
            ) : null}
          </LineChart>
        </ChartFrame>

        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile value={aedShort(wm.netOperatingCashAed)} label="Net operating cash at close-out" sub="Collections minus obligations across the six consulting months, at 2 Jul 2027" />
          <StatTile value={aedShort(wm.unrecoveredProgrammeAed)} label="Unrecovered at close-out" sub={`Programme investment not repaid by the window end, of the ${aedNum(PROGRAMME_SCHEDULED_TOTAL)} schedule`} />
          <StatTile value={aedShort(wm.postWindowCollectionsAed)} label="Collections after close-out" sub="Customer cash landing post-window from contracts signed inside it — the recovery tail" />
          <StatTile value={m.cashFlowBreakEvenMonth !== null ? monthLabel(m.cashFlowBreakEvenMonth) : "not in window"} label="Cash-flow break-even" sub={windowPosition(m.cashFlowBreakEvenMonth).text} />
        </div>

        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <MonthChip label="Economic BE" month={m.economicBreakEvenMonth} tone="accent" />
          <MonthChip label="Cash-flow BE" month={m.cashFlowBreakEvenMonth} />
          <MonthChip label="Self-funding" month={m.selfFundingMonth} tone={m.selfFundingMonth === null ? "muted" : "accent"} />
          <span className="ml-auto font-mono text-[10px] text-zinc-400">
            full-tail unrecovered {aedShort(m.unrecoveredProgrammeAed)} · commitments at ledger end {aedShort(m.remainingFinancialCommitmentsAed)}
          </span>
        </Item>
      </Section>

      <Section title="Modeled timing assumptions" caption="Change any input — every milestone re-dates itself instantly against the window">
        <TimingControls />
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <IntegrityChip label={`Consulting window: 6 months · Jan–Jun 2027 · mobilisation Dec 2026 · scheduled investment ${aedNum(PROGRAMME_SCHEDULED_TOTAL)}`} tone="neutral" />
        </Item>
      </Section>
    </Reveal>
  );
}
