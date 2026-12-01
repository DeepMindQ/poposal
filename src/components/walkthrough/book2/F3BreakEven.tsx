"use client";

/**
 * Book II · F3 — Commercial break-even & investment recovery.
 * FOUR distinct milestones, never conflated:
 *   1. Commercial achievement        — eligible signed vs target
 *   2. Economic break-even           — accrual contribution ≥ programme investment
 *   3. Cash-flow break-even          — net operating cash ≥ programme investment
 *   4. Operational self-funding      — no fresh capital ever again
 * February's USD 25K milestone is 5% pace — explicitly NOT break-even.
 */

import { useMemo, useState } from "react";
import { Line, LineChart, CartesianGrid, Legend, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Target, Scale, Banknote, Rocket, Info } from "lucide-react";
import { Reveal, Item, Section, SourceChip, IntegrityChip, StatTile } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, TipBox } from "../charts";
import { ModuleHeader, TimingControls, MonthChip, monthLabel } from "./chrome";
import { useCashStore } from "@/lib/cash-store";
import { computeLedger, DEFAULT_DEALS, PROGRAMME_NEEDS, PROGRAMME_SCHEDULED_TOTAL, LEDGER_NOTES } from "@/data/commercial";
import { aed, aedShort, aedNum, pct, usdSource } from "@/lib/format";

const MILESTONES = [
  {
    icon: Target,
    name: "Commercial target achievement",
    definition: "Eligible signed business against the AED 1,836,250 objective — a sales measure, not a financial one.",
    formula: "Cumulative eligible signed ÷ target — recognised when the last qualifying contract lands.",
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
    formula: "fresh(m) = 0 for all m ≥ that month, sustained through the collections tail.",
  },
];

export default function F3BreakEven() {
  const cfg = useCashStore();
  const ledger = useMemo(
    () => computeLedger(DEFAULT_DEALS, { ...cfg, partialCollections: cfg.partialCollections }),
    [cfg]
  );
  const m = ledger.milestones;
  const [hoverMilestone, setHoverMilestone] = useState<number | null>(null);

  const chartData = ledger.rows.map((r) => ({
    month: r.month,
    netOperatingCash: Math.round(r.cumulativeNetOperatingCash),
    cumulativeInvestment: Math.round(r.cumulativeInvestment),
    cumulativeFresh: Math.round(r.cumulativeFresh),
    balance: Math.round(r.balance),
  }));
  const cut = chartData.slice(0, 16);

  const milestoneMonths = [null, m.economicBreakEvenMonth, m.cashFlowBreakEvenMonth, m.selfFundingMonth];

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F3"
        kicker="Book II · Financial simulator — module 03"
        title="Four break-even milestones — deliberately not conflated"
        lead="February's USD 25,000 milestone is 5% pace on the objective — it is not break-even of any kind. Achievement, economic recovery, cash recovery and self-funding are separate events with separate dates, and the CEO asked for exactly this distinction. Signed, invoiced, collected, contributed and reinvestable are five different states of the same dirham."
      />

      <Section
        title="The four milestones at the current assumptions"
        caption="Each milestone card names its own basis — hover to highlight its crossing on the chart below"
        right={<IntegrityChip label="Milestone bases are distinct by design" tone="neutral" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MILESTONES.map((ms, i) => {
            const month = milestoneMonths[i];
            const Icon = ms.icon;
            const value =
              i === 0 ? `${pct(m.achievementPct, 0)} signed` : i === 1 ? (m.economicBreakEvenMonth !== null ? monthLabel(m.economicBreakEvenMonth) : "beyond horizon") : i === 2 ? (m.cashFlowBreakEvenMonth !== null ? monthLabel(m.cashFlowBreakEvenMonth) : "beyond horizon") : m.selfFundingMonth !== null ? monthLabel(m.selfFundingMonth) : "not within mandate";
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
                    <p className={`mt-0.5 font-mono text-sm font-semibold ${month !== null && value !== "not within mandate" && value !== "beyond horizon" ? "text-achala" : "text-zinc-500"}`}>{value}</p>
                  </div>
                </div>
                </Item>
              </div>
            );
          })}
        </div>

        <Item className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold text-zinc-900">Why February is not break-even — the chain in one paragraph</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            The February milestone books {usdSource(25000)} ({aed(91812.5)}) of eligible signed value — {pct(5, 0)} of the objective. Between that signature and any cash lie mobilisation ({cfg.mobilisationMonths} month), invoicing from March, net-{cfg.paymentTermsDays} terms and a {cfg.collectionDelayDays}-day collection delay — so the first dirhams arrive around {monthLabel(Math.max(0, ledger.rows.findIndex((r) => r.collections > 0)))}. By then {pct(((ledger.rows[5].cumulativeFresh || 1) / PROGRAMME_SCHEDULED_TOTAL) * 100, 0)} of the programme investment has already been paid in. The CEO&apos;s reinvestment instinct is right in principle — surplus cash should fund subsequent months — and this module shows exactly when that becomes possible under the stated assumptions.
          </p>
        </Item>
      </Section>

      <Section
        title="Recovery trajectories"
        caption="Cumulative net operating cash and cumulative accrual contribution, against the programme investment line"
        right={<SourceChip source={LEDGER_NOTES.source} />}
      >
        <ChartFrame
          title="Cumulative measures — the crossings are the milestones"
          caption="Net operating cash (cash basis) and accrual contribution (economic basis) versus the 178,048 investment; cumulative fresh capital shown for context"
          height={300}
          footnote={m.recoveryNote}
        >
          <LineChart data={cut} margin={{ left: 6, right: 12, top: 12, bottom: 2 }}>
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={1} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName="" fmt={(v) => aedShort(v)} />} />
            <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} iconSize={8} />
            <Line dataKey="netOperatingCash" name="Cumulative net operating cash (cash basis)" type="monotone" stroke={ACHART.deep} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="cumulativeInvestment" name="Programme investment (paid)" type="linear" stroke={ACHART.accent} strokeWidth={2} dot={false} />
            <Line dataKey="cumulativeFresh" name="Cumulative fresh capital" type="monotone" stroke={ACHART.soft} strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
            {m.economicBreakEvenMonth !== null && m.economicBreakEvenMonth < 16 ? (
              <ReferenceLine x={monthLabel(m.economicBreakEvenMonth)} stroke={ACHART.mid} strokeDasharray="3 3" label={{ value: "economic BE", position: "top", fontSize: 9, fill: ACHART.mid }} />
            ) : null}
            {m.cashFlowBreakEvenMonth !== null && m.cashFlowBreakEvenMonth < 16 ? (
              <ReferenceLine x={monthLabel(m.cashFlowBreakEvenMonth)} stroke={ACHART.accent} strokeDasharray="3 3" label={{ value: "cash-flow BE", position: "top", fontSize: 9, fill: ACHART.accent }} />
            ) : null}
          </LineChart>
        </ChartFrame>

        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile value={aedShort(ledger.totals.netOperatingCashAed)} label="Net operating cash (horizon)" sub="Collections minus delivery, partner and commission — the cash the operation generates" />
          <StatTile value={aedShort(ledger.totals.accrualContributionAed)} label="Accrual contribution (horizon)" sub="Margin on net qualifying value minus commission — the economic measure" />
          <StatTile value={aedShort(m.unrecoveredProgrammeAed)} label="Unrecovered programme investment" sub="Scheduled investment minus net operating cash, floored at zero — the derived recovery discipline" />
          <StatTile value={aedShort(m.remainingFinancialCommitmentsAed)} label="Remaining financial commitments" sub="Uncollected receivables plus commission accrued but unpaid, at horizon end" />
        </div>

        <Item className="mt-4 space-y-2 rounded-xl border border-zinc-100 bg-zinc-50 p-4">
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
            The cumulative-fresh-capital line crosses the investment line because delivery bridging is injected beyond the mandate&apos;s own cost — that bridging is recoverable working capital backed by signed contracts, and the net-operating-cash line eventually pays it back.
          </p>
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
            Self-funding is measured strictly: no fresh capital for any subsequent month, including the post-mandate delivery obligations. Where it reads &quot;not within mandate&quot;, the operation still recovers later through the collections tail.
          </p>
        </Item>
      </Section>

      <Section title="Modeled timing assumptions" caption="Change any input — every milestone above re-dates itself instantly">
        <TimingControls />
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <IntegrityChip label={`Programme months: ${PROGRAMME_NEEDS.length} (Dec–Jun) · investment ${aedNum(PROGRAMME_SCHEDULED_TOTAL)}`} tone="neutral" />
        </Item>
      </Section>
    </Reveal>
  );
}
