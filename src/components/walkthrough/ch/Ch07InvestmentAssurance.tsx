"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Coins, Landmark, ReceiptText, ShieldCheck, Info } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ComposedChart, Line, XAxis, YAxis } from "recharts";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Reveal, Item, ChapterHeader, Section, SourceChip, IntegrityChip, StatTile, KV, AnimatedNumber } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, tip } from "../charts";
import Ch07Judgment from "./Ch07Judgment";
import { aed, aedNum, aedShort, usdSource } from "@/lib/format";
import {
  ONE_TIME_ITEMS,
  ONE_TIME_TOTAL,
  ONE_TIME_NOTES,
  MONTHLY_OPERATING,
  MONTHLY_OPERATING_TOTAL,
  SUBSCRIPTIONS,
  SUBSCRIPTION_NOTES,
  RECURRING_TOTAL,
  PAYMENTS_DECEMBER,
  DECEMBER_TOTAL,
  PAYMENTS_JANUARY,
  JANUARY_TOTAL,
  PAYMENTS_MONTHLY,
  MONTHLY_PATTERN,
  PAYMENTS_CLOSE,
  FUNDING_TOTAL,
  ASSURANCE,
  computeAssurance,
  usdToAed,
} from "@/data/commercial";

const PRESET_LEVELS = [0, 20, 50, 80, 100];

/** Table 49 ladder for the interactive refund chart. */
const REFUND_LADDER = ASSURANCE.presetLevels.map((level, i) => ({
  level: level as number,
  levelLabel: `${level}%`,
  refundAed: ASSURANCE.presetRefunds[i],
}));

/** Table 47 as an interactive funding curve — scheduled payments only. */
const FUNDING_CHART = (() => {
  const rows = [
    { month: "Dec '26", paymentAed: DECEMBER_TOTAL },
    { month: "Jan '27", paymentAed: JANUARY_TOTAL },
    ...PAYMENTS_MONTHLY.map((m) => ({ month: m.month.slice(0, 3), paymentAed: MONTHLY_PATTERN.total })),
  ];
  let cum = 0;
  return rows.map((r) => {
    cum += r.paymentAed;
    return { ...r, cumulativeAed: cum };
  });
})();

export default function Ch07() {
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="07"
        kicker="Chapter 07 · Investment & personal accountability"
        title="AED 178,048 scheduled funding — with the consultant's own fees at risk"
        lead="The investment framework separates establishment, recurring operations and consulting resources. Every figure below is AED as published in the proposal; the payment calendar governs actual cash flow — and the judgment tools at the end of this chapter let the CEO test achievement, recovery and deal economics directly in the meeting."
      />

      <Section title="The investment stack" caption="One-time establishment, recurring operations, technology and reserves">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* one-time */}
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <Landmark className="h-4 w-4 text-achala" /> One-time establishment
            </p>
            <div className="achala-scroll mt-3 max-h-72 overflow-y-auto pr-1">
              {ONE_TIME_ITEMS.map((it) => (
                <div key={it.item} className="flex items-baseline justify-between gap-3 border-b border-zinc-50 py-1.5 text-xs">
                  <span className="text-zinc-600">{it.item}</span>
                  <span className="font-mono text-zinc-900">{aedNum(it.aed)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t-2 border-zinc-900 pt-2.5">
              <span className="text-xs font-semibold text-zinc-950">Total one-time funding</span>
              <span className="font-mono text-base font-semibold text-achala">{aed(ONE_TIME_TOTAL)}</span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {ONE_TIME_NOTES.map((n) => (
                <li key={n} className="text-[10px] leading-relaxed text-zinc-500">· {n}</li>
              ))}
            </ul>
          </Item>

          {/* monthly operating */}
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <Coins className="h-4 w-4 text-achala" /> Recurring UAE operating
            </p>
            <div className="achala-scroll mt-3 max-h-72 overflow-y-auto pr-1">
              {MONTHLY_OPERATING.map((it) => (
                <div key={it.item} className="flex items-baseline justify-between gap-3 border-b border-zinc-50 py-1.5 text-xs">
                  <span className="text-zinc-600">{it.item}</span>
                  <span className="font-mono text-zinc-900">
                    {aedNum(it.monthly)}<span className="text-zinc-400">/mo</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-baseline justify-between border-t-2 border-zinc-900 pt-2.5">
              <span className="text-xs font-semibold text-zinc-950">Six-month recurring estimate</span>
              <span className="font-mono text-base font-semibold text-achala">{aed(RECURRING_TOTAL.recurringEstimate)}</span>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-zinc-500">
              {aed(MONTHLY_OPERATING_TOTAL.monthly)}/month × 6 · advance funding {aed(12000)}/month with {aed(1070)} monthly variance retained February–June.
            </p>
          </Item>

          {/* technology + reserves */}
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <ReceiptText className="h-4 w-4 text-achala" /> Technology & reserves
            </p>
            <div className="achala-scroll mt-3 max-h-72 overflow-y-auto pr-1">
              {SUBSCRIPTIONS.map((it) => (
                <div key={it.item} className="flex items-baseline justify-between gap-3 border-b border-zinc-50 py-1.5 text-xs">
                  <span className="text-zinc-600">{it.item}</span>
                  <span className="font-mono text-zinc-900">
                    {aedNum(it.monthly)}<span className="text-zinc-400">/mo</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5 border-t-2 border-zinc-900 pt-2.5 text-xs">
              <div className="flex justify-between"><span className="text-zinc-600">Subscriptions subtotal (Dec–Jun)</span><span className="font-mono font-semibold">{aed(SUBSCRIPTION_NOTES.subtotalTotal)}</span></div>
              <div className="flex justify-between"><span className="text-zinc-600">Operational variance cushion</span><span className="font-mono font-semibold">{aed(RECURRING_TOTAL.techCushion)}</span></div>
              <div className="flex justify-between"><span className="text-zinc-600">Approval-only reserve</span><span className="font-mono font-semibold">{aed(RECURRING_TOTAL.approvalOnlyReserve)}</span></div>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-zinc-500">
              {SUBSCRIPTION_NOTES.window}. {SUBSCRIPTION_NOTES.reserveNote}
            </p>
          </Item>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatTile accent animate rawValue={FUNDING_TOTAL.scheduled} value={aed(FUNDING_TOTAL.scheduled)} label="Scheduled gross funding" sub="Dec 41,860 · Jan 12,698 · Feb–Jun 24,698 each" source={{ doc: "A", location: "§10.4 Table 47" }} />
          <StatTile animate rawValue={FUNDING_TOTAL.approvalOnlyReserve} value={aed(FUNDING_TOTAL.approvalOnlyReserve)} label="Approval-only reserve" sub="Drawn only against approved actual requirements — not a dated obligation" />
          <StatTile animate rawValue={FUNDING_TOTAL.ceiling} value={aed(FUNDING_TOTAL.ceiling)} label="Planned funding ceiling" sub="Scheduled funding + reserve; excludes contingent commission and delivery costs" source={{ doc: "A", location: "Table 3" }} />
        </div>
      </Section>

      <Section title="Dated payment calendar" caption="Actual cash flow — no December retainer; retainers in arrears thereafter">
        <ChartFrame
          title="Scheduled funding by month"
          caption="Interactive — hover any month; the red line is the cumulative draw on the AED 178,048 schedule"
          right={<SourceChip source={{ doc: "A", location: "§10.4 Table 47" }} />}
          height={248}
        >
          <ComposedChart data={FUNDING_CHART} margin={{ left: 6, right: 12, top: 10, bottom: 2 }}>
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            {tip("Month", (v) => aedShort(v))}
            <Bar dataKey="paymentAed" name="Payment in month" fill="url(#gradInk)" radius={[3, 3, 0, 0]} barSize={30} />
            <Line
              type="monotone"
              dataKey="cumulativeAed"
              name="Cumulative"
              stroke={ACHART.accent}
              strokeWidth={2.5}
              dot={{ r: 3, fill: ACHART.accent, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </ComposedChart>
        </ChartFrame>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <div className="border-b border-zinc-100 px-5 py-3">
              <p className="text-xs font-semibold text-zinc-950">December 2026 — mobilisation funding</p>
              <p className="text-[10px] text-zinc-400">Table 45</p>
            </div>
            <div className="achala-scroll max-h-80 overflow-y-auto px-5 pb-4">
              {PAYMENTS_DECEMBER.map((p) => (
                <div key={p.date + p.purpose} className="flex items-baseline justify-between gap-3 border-b border-zinc-50 py-2 text-xs">
                  <div>
                    <span className="font-mono text-[10px] font-semibold text-achala">{p.date}</span>
                    <span className="ml-2 text-zinc-600">{p.purpose}</span>
                    {p.note ? <span className="ml-1.5 text-[10px] text-zinc-400">({p.note})</span> : null}
                  </div>
                  <span className="font-mono text-zinc-900">{aedNum(p.aed)}</span>
                </div>
              ))}
              <div className="mt-2 flex justify-between pt-1">
                <span className="text-xs font-semibold text-zinc-950">December total</span>
                <span className="font-mono text-sm font-semibold text-achala">{aed(DECEMBER_TOTAL)}</span>
              </div>
            </div>
          </Item>

          <div className="space-y-4">
            <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white px-5 py-4">
              <p className="text-xs font-semibold text-zinc-950">January 2027</p>
              {PAYMENTS_JANUARY.map((p) => (
                <div key={p.date + p.purpose} className="mt-2 flex items-baseline justify-between gap-3 border-b border-zinc-50 py-1.5 text-xs">
                  <div>
                    <span className="font-mono text-[10px] font-semibold text-achala">{p.date}</span>
                    <span className="ml-2 text-zinc-600">{p.purpose}</span>
                  </div>
                  <span className="font-mono text-zinc-900">{aedNum(p.aed)}</span>
                </div>
              ))}
              <div className="mt-1 flex justify-between pt-1">
                <span className="text-xs font-semibold text-zinc-950">January total</span>
                <span className="font-mono text-sm font-semibold text-achala">{aed(JANUARY_TOTAL)}</span>
              </div>
            </Item>

            <Item className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-xs font-semibold text-zinc-950">February – June — repeating pattern</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-zinc-50 p-2.5">
                  <p className="font-mono text-[10px] text-zinc-500">01st</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{aedNum(MONTHLY_PATTERN.advance)}</p>
                  <p className="text-[10px] text-zinc-400">Operating advance</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-2.5">
                  <p className="font-mono text-[10px] text-zinc-500">05th–07th</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{aedNum(MONTHLY_PATTERN.tools)}</p>
                  <p className="text-[10px] text-zinc-400">Tools</p>
                </div>
                <div className="rounded-lg bg-[#fdf2f2] p-2.5">
                  <p className="font-mono text-[10px] text-achala">Month-end</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{aedNum(MONTHLY_PATTERN.retainerInArrears)}</p>
                  <p className="text-[10px] text-zinc-500">Gross retainer · in arrears</p>
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-zinc-100 pt-2">
                <span className="text-xs font-semibold text-zinc-950">Monthly total</span>
                <span className="font-mono text-sm font-semibold text-achala">{aed(MONTHLY_PATTERN.total)}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PAYMENTS_MONTHLY.map((m) => (
                  <span key={m.month} className="rounded-full border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-500">
                    {m.month} · {m.retainerDate}
                  </span>
                ))}
              </div>
            </Item>

            <Item className="rounded-xl border border-zinc-200 bg-white px-5 py-4">
              {PAYMENTS_CLOSE.map((p) => (
                <div key={p.date + p.purpose} className="flex items-baseline justify-between gap-3 border-b border-zinc-50 py-1.5 text-xs last:border-b-0">
                  <div>
                    <span className="font-mono text-[10px] font-semibold text-achala">{p.date}</span>
                    <span className="ml-2 text-zinc-600">{p.purpose}</span>
                  </div>
                  <span className="font-mono text-zinc-500">{p.aed === 0 ? (p.note ? "TBD" : aedNum(0)) : aedNum(p.aed)}</span>
                </div>
              ))}
            </Item>
          </div>
        </div>
        <Item className="mt-3"><SourceChip source={{ doc: "A", location: "§10.4 Tables 45–47" }} /></Item>
      </Section>

      <Section title="Retainer anatomy & commission" caption="Personal accountability is explicit: the SDR allocation is protected; personal fees are at risk">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">Gross retainer — {aed(ASSURANCE.grossRetainer)} over the term</p>
            <div className="mt-4 flex h-12 overflow-hidden rounded-lg">
              <motion.div initial={{ width: 0 }} animate={{ width: "83.33%" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="flex items-center justify-center bg-zinc-950 text-[10px] font-semibold text-white">
                Personal · {aed(ASSURANCE.personalFees)}
              </motion.div>
              <motion.div initial={{ width: 0 }} animate={{ width: "16.67%" }} transition={{ duration: 0.8, delay: 0.15 }} className="flex items-center justify-center bg-achala text-[10px] font-semibold text-white">
                SDR {aed(ASSURANCE.sdrAllocation)}
              </motion.div>
            </div>
            <div className="mt-4 space-y-0">
              <KV k="Personal consulting fees" v={`${aed(ASSURANCE.personalFees)} — ${aed(ASSURANCE.personalFeePerMonth)} per month × 6 · the portion voluntarily placed at risk (up to 70%)`} mono />
              <KV k="Dedicated SDR allocation" v={`${aed(ASSURANCE.sdrAllocation)} — protected; India-based SDR included in the retainer, never part of the refundable base`} mono />
              <KV k="December retainer" v="No December retainer — first month operates on establishment funding alone" />
              <KV k="Ceiling boundary" v="The AED 179,672 ceiling excludes contingent sales commission and project delivery costs" />
            </div>
          </Item>

          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">Commission & settlement terms</p>
            <div className="mt-4 space-y-0">
              <KV k="Commission" v={`${ASSURANCE.commission.pct}% uncapped on all qualifying net Achala commitments signed by 2 July 2027`} mono />
              <KV k="Payment" v={ASSURANCE.commission.payment} />
              <KV k="Progression" v={ASSURANCE.commission.conversion} />
              <KV k="Refund exclusions" v={ASSURANCE.exclusions.join(" · ")} />
              <KV k="Settlement" v={ASSURANCE.settlement} />
            </div>
            <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
                {ASSURANCE.character} Refund cap equals {ASSURANCE.capShareOfGross} of the total gross retainer.
              </p>
            </div>
          </Item>
        </div>
      </Section>

      <AssuranceCalculator />

      <Ch07Judgment />

      {/* Bridge into Book II — the financial simulator */}
      <Section
        title="Where this chapter hands over — Book II"
        caption="The mandate economics are settled above; the CEO's reinvestment and recovery questions continue in the Financial Simulator"
        right={<IntegrityChip label="Book II · Financial simulator — five modules" tone="neutral" />}
      >
        <Item className="overflow-hidden rounded-xl border border-zinc-950 bg-zinc-950">
          <div className="grid grid-cols-1 gap-0 divide-y divide-zinc-800 md:grid-cols-5 md:divide-y-0 md:divide-x">
            {[
              { id: "F1", name: "Programme funding & cash ledger", detail: "Signed vs invoiced vs collected — the single-account waterfall" },
              { id: "F2", name: "Timing scenarios", detail: "Delayed signings, delayed collections, no early business — eight cases" },
              { id: "F3", name: "Break-even milestones", detail: "Achievement, economic, cash-flow and self-funding — separately dated" },
              { id: "F4", name: "Settlement frameworks", detail: "Commission and refund — Options A, B and C, both parties" },
              { id: "F5", name: "Achievement grid", detail: "No business through overachievement — the full financial picture" },
            ].map((m) => (
              <div key={m.id} className="p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-achala">{m.id}</p>
                <p className="mt-1.5 text-xs font-semibold text-white">{m.name}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">{m.detail}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 px-5 py-3">
            <p className="text-[10px] text-zinc-500">Continue with the right arrow key → Book II · Financial simulator — same verified data model, one AED engine.</p>
          </div>
        </Item>
      </Section>
    </Reveal>
  );
}

/* ==================== THE SINGLE FINANCIAL CALCULATOR ==================== */

function AssuranceCalculator() {
  const [achievedUsd, setAchievedUsd] = useState(0);
  const [reliefUsd, setReliefUsd] = useState(0);
  const [monthsPaid, setMonthsPaid] = useState(6);
  const [assets, setAssets] = useState<boolean[]>([false, false, false, false]);

  const assetReductionPct = useMemo(() => assets.filter(Boolean).length * 2.5, [assets]);
  const result = useMemo(
    () => computeAssurance({ achievedUsd, reliefUsd, monthsPaid, assetReductionPct }),
    [achievedUsd, reliefUsd, monthsPaid, assetReductionPct]
  );

  const applyPreset = (level: number) => {
    setReliefUsd(0);
    setMonthsPaid(6);
    setAssets([false, false, false, false]);
    setAchievedUsd(Math.round((level / 100) * ASSURANCE.targetUsd));
  };

  return (
    <Section
      title="Performance assurance — the refund engine"
      caption="Replicating Document A §10.5 exactly; relief, months-paid caps and accepted-asset adjustments fully bounded"
      right={
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-achala" />
          <IntegrityChip label="Bounded fee adjustment — not a revenue guarantee" tone="amber" />
        </div>
      }
    >
      <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* inputs */}
          <div className="space-y-6 border-b border-zinc-100 p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
            <div>
              <div className="flex items-baseline justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Eligible signed value</label>
                <span className="font-mono text-xs text-zinc-500">{usdSource(achievedUsd)} → {aed(usdToAed(achievedUsd))}</span>
              </div>
              <Input
                type="number"
                min={0}
                max={1000000}
                step={5000}
                value={achievedUsd}
                onChange={(e) => setAchievedUsd(Math.max(0, Math.min(1000000, Number(e.target.value) || 0)))}
                className="mt-2 border-zinc-300 font-mono"
                aria-label="Eligible signed contract value in USD"
              />
              <Slider
                value={[Math.min(achievedUsd, ASSURANCE.targetUsd)]}
                min={0}
                max={ASSURANCE.targetUsd}
                step={2500}
                onValueChange={(v) => setAchievedUsd(v[0])}
                className="mt-3 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala"
                aria-label="Eligible signed value slider"
              />
              <p className="mt-1.5 text-[10px] text-zinc-400">Net Achala committed value in USD, counted under the Table 4 eligibility rules.</p>
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Dependency relief</label>
                <span className="font-mono text-xs text-zinc-500">{usdSource(reliefUsd)}</span>
              </div>
              <Input
                type="number"
                min={0}
                max={ASSURANCE.targetUsd}
                step={5000}
                value={reliefUsd}
                onChange={(e) => setReliefUsd(Math.max(0, Math.min(ASSURANCE.targetUsd, Number(e.target.value) || 0)))}
                className="mt-2 border-zinc-300 font-mono"
                aria-label="Approved dependency relief in USD"
              />
              <p className="mt-1.5 text-[10px] text-zinc-400">Evidenced Achala-caused losses deducted from the USD 500K target (§11.3). Effective target: {usdSource(result.effectiveTargetUsd)}.</p>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Personal retainer months paid</label>
              <div className="mt-2 flex gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonthsPaid(m)}
                    className={`h-9 flex-1 rounded-md border font-mono text-xs font-semibold transition-colors ${
                      monthsPaid === m ? "border-achala bg-[#fdf2f2] text-achala" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
                    }`}
                    aria-pressed={monthsPaid === m}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-zinc-400">
                Shorter engagement caps the refund at the lesser of AED 42,000 and 70% of eligible personal fees paid ({aed(monthsPaid * ASSURANCE.personalFeePerMonth)} paid).
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Accepted business assets (Table 52)</label>
              <div className="mt-2 space-y-2">
                {ASSURANCE.assetCategories.map((c, i) => (
                  <label key={c.name} className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-700">
                    <Checkbox
                      checked={assets[i]}
                      onCheckedChange={(v) => setAssets((a) => a.map((x, j) => (j === i ? v === true : x)))}
                      className="data-[state=checked]:border-achala data-[state=checked]:bg-achala"
                    />
                    <span className="flex-1 leading-snug">{c.name}</span>
                    <span className="font-mono text-[10px] text-zinc-400">{c.pct}%</span>
                  </label>
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-zinc-400">Applied after dependency relief · total cap {ASSURANCE.assetCapPct}% · current: {assetReductionPct}%</p>
            </div>
          </div>

          {/* results */}
          <div className="relative p-6 lg:col-span-3">
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Base refund (full-term formula)</p>
            <p className="mt-1 font-mono text-[11px] text-zinc-400">
              AED 42,000 × max(0, ({usdSource(result.effectiveTargetUsd)} − {usdSource(achievedUsd)}) ÷ {usdSource(result.effectiveTargetUsd)})
            </p>

            <div className="mt-5 flex flex-wrap items-end gap-x-10 gap-y-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">Achievement</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-zinc-950">{result.achievementPct.toFixed(2)}%</p>
              </div>
              <div className="flex-1" />
              <div className="text-right">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">Final refund due</p>
                <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-achala md:text-5xl">
                  <AnimatedNumber value={result.finalRefundAed} format={(v) => `AED ${aedNum(Math.round(v * 100) / 100, { decimals: true })}`} />
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Base refund</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{aed(result.baseRefundAed, { decimals: true })}</p>
              </div>
              <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Shorter-engagement cap</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{result.capAppliedAed === null ? "Not applied" : aed(result.capAppliedAed, { decimals: true })}</p>
              </div>
              <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">Asset adjustment</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">−{result.assetReductionPct}%</p>
              </div>
            </div>

            <AnimatePresence>
              {result.notes.length > 0 && (
                <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-4 space-y-1.5 overflow-hidden">
                  {result.notes.map((n) => (
                    <li key={n} className="flex gap-2 rounded-lg bg-[#fdf5f5] px-3 py-2 text-[11px] leading-relaxed text-zinc-700">
                      <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-achala" /> {n}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            {/* Table 49 verification strip */}
            <div className="mt-6 border-t border-zinc-100 pt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Table 49 presets — click to verify against the published levels</p>
                <SourceChip source={{ doc: "A", location: "§10.5 Table 49" }} />
              </div>
              <div className="grid grid-cols-5 gap-2">
                {PRESET_LEVELS.map((lvl, i) => (
                  <button
                    key={lvl}
                    onClick={() => applyPreset(lvl)}
                    className={`rounded-lg border p-2.5 text-center transition-all hover:border-achala hover:shadow-sm ${
                      achievedUsd === Math.round((lvl / 100) * ASSURANCE.targetUsd) && reliefUsd === 0 && monthsPaid === 6 && assetReductionPct === 0
                        ? "border-achala bg-[#fdf2f2]"
                        : "border-zinc-200 bg-white"
                    }`}
                  >
                    <p className="font-mono text-[11px] font-semibold text-zinc-950">{lvl}%</p>
                    <p className="mt-0.5 font-mono text-[10px] text-achala">{aed(ASSURANCE.presetRefunds[i])}</p>
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <ChartFrame
                  title="The refund ladder — performance-linked recovery"
                  caption="Click any rung to load that scenario; red marks the rung currently loaded in the engine"
                  height={170}
                >
                  <BarChart
                    data={REFUND_LADDER}
                    margin={{ left: 6, right: 12, top: 8, bottom: 2 }}
                    onClick={(e: unknown) => {
                      const idx = (e as { activeTooltipIndex?: number } | null)?.activeTooltipIndex;
                      if (typeof idx === "number" && REFUND_LADDER[idx]) applyPreset(REFUND_LADDER[idx].level);
                    }}
                  >
                    <CartesianGrid stroke={ACHART.grid} vertical={false} />
                    <XAxis dataKey="levelLabel" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
                    <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} domain={[0, 42000]} />
                    {tip("Achievement", (v) => aedShort(v))}
                    <Bar dataKey="refundAed" name="Base refund" radius={[3, 3, 0, 0]} barSize={30} cursor="pointer">
                      {REFUND_LADDER.map((r) => (
                        <Cell
                          key={r.level}
                          fill={
                            achievedUsd === Math.round((r.level / 100) * ASSURANCE.targetUsd) && reliefUsd === 0 && monthsPaid === 6 && assetReductionPct === 0
                              ? ACHART.accent
                              : ACHART.ink
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartFrame>
              </div>
            </div>

            {/* worked example */}
            <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-[11px] leading-relaxed text-zinc-600">
                <span className="font-semibold text-zinc-900">Worked example (§11.3):</span> USD 100K relief and USD 250K signed against a USD 400K effective target yield 62.5%
                achievement and <span className="font-mono font-semibold text-achala">{aed(ASSURANCE.reliefExample.refundAed)}</span> base refund.{" "}
                <button className="ml-1 rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 hover:border-achala hover:text-achala"
                  onClick={() => { setReliefUsd(ASSURANCE.reliefExample.reliefUsd); setAchievedUsd(ASSURANCE.reliefExample.achievedUsd); setMonthsPaid(6); setAssets([false, false, false, false]); }}>
                  Try it
                </button>
              </p>
            </div>
          </div>
        </div>
      </Item>

      <Item className="mt-4 flex flex-wrap items-center gap-2">
        <SourceChip source={{ doc: "A", location: "§10.5, §11.3.4, Tables 48–52" }} />
        <IntegrityChip label="Refunds never negative · 2-dp rounding · one AED display layer" tone="neutral" />
        <span className="text-[11px] text-zinc-400">Independent validation: all five published levels and the §11.3 worked example reproduce exactly.</span>
      </Item>
    </Section>
  );
}
