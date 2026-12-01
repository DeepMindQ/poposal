"use client";

/**
 * Scenarios screen: CEO-level achievement scenario grid.
 * Nine levels (0 → 125%), each running the full ledger + settlement stack:
 * value, collections, contribution, reinvestment, fresh capital, commission,
 * refund, settlement, earnings, expenditure and all four milestones.
 * Underperformance is a first-class row, and that is the point.
 */

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Tooltip, XAxis, YAxis } from "recharts";
import { Grid3x3, TrendingUp } from "lucide-react";
import { Reveal, Item, Section, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, TipBox } from "../charts";
import { ModuleHeader, TimingControls, MonthChip, monthLabel } from "./chrome";
import { useCashStore } from "@/lib/cash-store";
import { ACHIEVEMENT_LEVELS, achievementScenario, ACHIEVEMENT_NOTES } from "@/data/commercial";
import { aed, aedShort, aedNum, pct } from "@/lib/format";

export default function F5AchievementGrid() {
  const cfg = useCashStore();
  const grid = useMemo(
    () => ACHIEVEMENT_LEVELS.map((l) => achievementScenario(l, { ...cfg })),
    [cfg]
  );
  const [open, setOpen] = useState<number>(100);
  const row = grid.find((g) => g.level === open) ?? grid[7];

  const barData = grid.map((g) => ({
    level: `${g.level}%`,
    fresh: Math.round(g.freshCapitalAed),
    reinvested: Math.round(g.customerFundedReinvestmentAed),
    refund: Math.round(g.conditionalRefundAed),
  }));

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F5"
        kicker="Outcome scenarios"
        title="Achievement scenario grid, from no business to overachievement"
        lead="Every level, no business through overachievement, runs through the same ledger and settlement engine: collections, contribution, reinvestment, fresh capital, commission against refund, settlement, both parties' positions and the four break-even milestones. Underperformance is a row like any other, and it gets the same treatment. Click any row to expand the full picture."
      />

      <Section
        title="The grid: nine levels, one engine"
        caption="Every row runs the single-account ledger at that signing level under the current timing assumptions"
        right={<IntegrityChip label={ACHIEVEMENT_NOTES.equity} tone="neutral" />}
      >
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[1020px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                  {["Level", "Eligible signed", "Collections (modeled)", "Contribution", "Reinvested", "Fresh capital", "Commission accrued / paid", "Refund", "Consultant net", "Achala net", "BE (econ / cash)", "Self-funding"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grid.map((g) => {
                  const isOpen = g.level === open;
                  return (
                    <tr
                      key={g.level}
                      onClick={() => setOpen(g.level)}
                      className={`cursor-pointer border-b border-zinc-100 text-xs transition-colors ${isOpen ? "bg-[#fdf5f5]" : "hover:bg-zinc-50/70"}`}
                    >
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold ${g.level >= 100 ? "text-achala" : g.level === 0 ? "text-zinc-400" : "text-zinc-800"}`}>
                          {g.level === 0 ? "no business" : `${g.level}%`}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-zinc-700">{aedShort(g.signedNetAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-600">{aedShort(g.collectionsAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-600">{aedShort(g.accrualContributionAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-600">{g.customerFundedReinvestmentAed > 0 ? aedShort(g.customerFundedReinvestmentAed) : "—"}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-achala">{aedShort(g.freshCapitalAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-600">{aedShort(g.commissionAccruedAed)} <span className="text-zinc-300">/</span> {aedShort(g.commissionPaidAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-600">{g.conditionalRefundAed > 0 ? aedShort(g.conditionalRefundAed) : "—"}</td>
                      <td className="px-4 py-3 font-mono text-zinc-800">{aedShort(g.consultantEarningsAed)}</td>
                      <td className="px-4 py-3 font-mono text-zinc-800">{aedShort(g.achalaNetExpenditureAed)}</td>
                      <td className="px-4 py-3 font-mono text-[10px] text-zinc-500">
                        {g.economicBreakEvenMonth !== null ? monthLabel(g.economicBreakEvenMonth) : "—"} <span className="text-zinc-300">/</span> {g.cashFlowBreakEvenMonth !== null ? monthLabel(g.cashFlowBreakEvenMonth) : "—"}
                      </td>
                      <td className="px-4 py-3 font-mono text-[10px] text-zinc-500">{g.selfFundingMonth !== null ? monthLabel(g.selfFundingMonth) : "not in mandate"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Item>
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <SourceChip source={ACHIEVEMENT_NOTES.source} />
          <span className="text-[10px] leading-relaxed text-zinc-400">{ACHIEVEMENT_NOTES.basis}</span>
        </Item>
      </Section>

      <Section
        title={`Expanded picture: ${row.level === 0 ? "no business" : `${row.level}% achievement`}`}
        caption="The full financial statement for the selected level"
        right={<IntegrityChip label="Same engine, same assumptions, one variable" tone="neutral" />}
      >
        <AnimatePresence mode="wait">
          <motion.div key={row.level} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
              <Item className="rounded-xl border border-zinc-200 bg-white p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Eligible contract value</p>
                <p className="mt-1 font-mono text-lg font-semibold text-zinc-950"><AnimatedNumber value={row.signedNetAed} format={(v) => aedShort(v)} /></p>
                <p className="mt-0.5 text-[10px] text-zinc-400">{pct(row.level, 0)} of the objective</p>
              </Item>
              <Item className="rounded-xl border border-zinc-200 bg-white p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Modeled collections</p>
                <p className="mt-1 font-mono text-lg font-semibold text-zinc-950"><AnimatedNumber value={row.collectionsAed} format={(v) => aedShort(v)} /></p>
                <p className="mt-0.5 text-[10px] text-zinc-400">across the window plus collections tail, current timing</p>
              </Item>
              <Item className="rounded-xl border border-zinc-200 bg-white p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Project contribution</p>
                <p className="mt-1 font-mono text-lg font-semibold text-zinc-950"><AnimatedNumber value={row.accrualContributionAed} format={(v) => aedShort(v)} /></p>
                <p className="mt-0.5 text-[10px] text-zinc-400">accrual basis</p>
              </Item>
              <Item className="rounded-xl border border-zinc-200 bg-white p-4">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Customer-funded reinvestment</p>
                <p className="mt-1 font-mono text-lg font-semibold text-zinc-950"><AnimatedNumber value={row.customerFundedReinvestmentAed} format={(v) => aedShort(v)} /></p>
                <p className="mt-0.5 text-[10px] text-zinc-400">programme months funded internally</p>
              </Item>
              <Item className="rounded-xl border border-achala/25 bg-[#fdf5f5] p-4">
                <p className="text-[10px] uppercase tracking-wider text-achala">Additional fresh capital</p>
                <p className="mt-1 font-mono text-lg font-semibold text-achala"><AnimatedNumber value={row.freshCapitalAed} format={(v) => aedShort(v)} /></p>
                <p className="mt-0.5 text-[10px] text-achala/70">vs {aed(178048)} programme schedule</p>
              </Item>
            </div>

            <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
              <div className="border-b border-zinc-100 px-5 py-3">
                <p className="text-xs font-semibold text-zinc-950">Settlement and positions: Option A (the submitted terms)</p>
              </div>
              <div className="grid grid-cols-1 divide-y divide-zinc-100 md:grid-cols-3 md:divide-y-0 md:divide-x">
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Commission & refund</p>
                  <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">accrued</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.commissionAccruedAed))}</span></p>
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">paid (modeled)</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.commissionPaidAed))}</span></p>
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">conditional refund</span><span className="font-semibold text-achala">{aedNum(Math.round(row.conditionalRefundAed))}</span></p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Consultant</p>
                  <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">net earnings</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.consultantEarningsAed))}</span></p>
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">cash received</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.consultantCashReceivedAed))}</span></p>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-zinc-400">Cash received = fees paid + commission paid − refund; accrual is never presented as cash.</p>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Achala</p>
                  <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">net programme expenditure</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.achalaNetExpenditureAed))}</span></p>
                    <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">operations net cash</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(row.netOperatingCashAed))}</span></p>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-zinc-400">Mandate economics (funding − refund + commission); delivery economics sit with the ledger screens.</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-zinc-100 bg-zinc-50 px-5 py-3">
                <MonthChip label="Economic BE" month={row.economicBreakEvenMonth} tone="accent" />
                <MonthChip label="Cash-flow BE" month={row.cashFlowBreakEvenMonth} />
                <MonthChip label="Self-funding" month={row.selfFundingMonth} tone={row.selfFundingMonth === null ? "muted" : "accent"} />
                <span className="ml-auto text-[10px] leading-relaxed text-zinc-400">{row.reading}</span>
              </div>
            </Item>
          </motion.div>
        </AnimatePresence>
      </Section>

      <Section title="Fresh capital and refund across the grid" caption="How the exposure and the settlement move together as achievement steps from zero upward">
        <ChartFrame
          title="Fresh capital vs customer-funded reinvestment vs conditional refund"
          caption="Stacked against each level of achievement; the refund fades as the fresh-capital requirement grows"
          height={260}
        >
          <BarChart data={barData} margin={{ left: 6, right: 12, top: 8, bottom: 2 }}>
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="level" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={0} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName="Level" fmt={(v) => aedShort(v)} />} />
            <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} iconSize={8} />
            <Bar dataKey="fresh" name="Fresh capital (total)" stackId="a" fill="url(#gradAccent)" barSize={26} />
            <Bar dataKey="reinvested" name="Customer-funded reinvestment" stackId="a" fill="url(#gradSoft)" barSize={26} />
            <Bar dataKey="refund" name="Conditional refund (Option A)" fill={ACHART.soft} radius={[3, 3, 0, 0]} barSize={26} />
          </BarChart>
        </ChartFrame>
      </Section>

      <Section title="Modeled timing assumptions" caption="The shared assumption set: every row of the grid re-runs on change">
        <TimingControls />
      </Section>
    </Reveal>
  );
}
