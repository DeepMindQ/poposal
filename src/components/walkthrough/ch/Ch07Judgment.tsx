"use client";

/**
 * CEO judgment tools — interactive calculators for the management discussion.
 * Every contractual figure traces to Document A; planning assumptions
 * (contribution margin, deal pricing construction) are labelled honestly.
 */

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { GaugeCircle, HandCoins, Scale, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Item, Section, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, tip } from "../charts";
import {
  ASSURANCE,
  FUNDING_TOTAL,
  EXPOSURE_NOTES,
  computeExposure,
  RECOVERY_MARGINS,
  computeRecovery,
  RECOVERY_NOTES,
  DEAL_OPTIONS,
  DEAL_DEFAULTS,
  DEAL_NOTES,
  computeDeal,
  type DealInput,
} from "@/data/commercial";
import { aed, aedShort, usdSource, pct } from "@/lib/format";

const EXPOSURE_PRESETS = [0, 20, 50, 80, 100, 125];
const SLIDER_MAX_USD = 625000;

/* ============ I. Achievement & exposure ============ */

function ExposureCalculator() {
  const [achievedUsd, setAchievedUsd] = useState(250000);
  const result = useMemo(() => computeExposure(achievedUsd), [achievedUsd]);
  const currentPct = result.achievementPct;

  /** 2.5% steps keep the click-to-judge axis fine-grained. */
  const curve = useMemo(() => {
    const pts: { achievementPct: number; refundAed: number; commissionAed: number }[] = [];
    for (let i = 0; i <= 50; i++) {
      const p = i * 2.5;
      const r = computeExposure((p / 100) * ASSURANCE.targetUsd);
      pts.push({ achievementPct: p, refundAed: r.refundAed, commissionAed: r.commissionAccruedAed });
    }
    return pts;
  }, []);

  const applyExposurePreset = (level: number) => setAchievedUsd(Math.round((level / 100) * ASSURANCE.targetUsd));

  return (
    <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* inputs */}
        <div className="space-y-6 border-b border-zinc-100 p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
          <div>
            <div className="flex items-baseline justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Eligible signed value</label>
              <span className="font-mono text-xs text-zinc-500">{usdSource(achievedUsd)}</span>
            </div>
            <Slider
              value={[Math.min(achievedUsd, SLIDER_MAX_USD)]}
              min={0}
              max={SLIDER_MAX_USD}
              step={5000}
              onValueChange={(v) => setAchievedUsd(v[0])}
              className="mt-3 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala"
              aria-label="Eligible signed value slider"
            />
            <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">
              Full-term base refund only — relief, months-paid caps and accepted-asset adjustments are exercised in the
              refund engine above; this tool judges the whole mandate at a glance.
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Achievement presets</label>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {EXPOSURE_PRESETS.map((lvl) => {
                const active = achievedUsd === Math.round((lvl / 100) * ASSURANCE.targetUsd);
                return (
                  <button
                    key={lvl}
                    onClick={() => applyExposurePreset(lvl)}
                    aria-pressed={active}
                    className={`h-9 rounded-md border font-mono text-xs font-semibold transition-colors ${
                      active ? "border-achala bg-[#fdf2f2] text-achala" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
                    }`}
                  >
                    {lvl}%
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              {EXPOSURE_NOTES.residualBasis}
            </p>
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              {EXPOSURE_NOTES.commissionBasis}
            </p>
          </div>

          <SourceChip source={EXPOSURE_NOTES.source} />
        </div>

        {/* results */}
        <div className="relative p-6 lg:col-span-3">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Achievement</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-950">{pct(currentPct, 1)}</p>
            </div>
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Refund due</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-950">{aedShort(result.refundAed)}</p>
            </div>
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Commission accrued</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-950">{aedShort(result.commissionAccruedAed)}</p>
            </div>
            <div className="rounded-lg border border-achala/25 bg-[#fdf5f5] p-3">
              <p className="text-[10px] uppercase tracking-wider text-achala">Residual exposure</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-achala">{aedShort(result.residualExposureAed)}</p>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-950">
              <AnimatedNumber value={result.residualExposureAed} format={(v) => aed(Math.round(v))} />
            </p>
            <p className="text-[11px] text-zinc-400">
              ceiling {aed(FUNDING_TOTAL.ceiling)} − refund {aed(result.refundAed, { decimals: true })} — programme money still at risk
            </p>
          </div>

          <div className="mt-4">
            <ChartFrame
              title="Refund & commission across achievement"
              caption="Interactive — click the chart to judge any achievement level; dashed marker follows the slider"
              height={200}
            >
              <LineChart
                data={curve}
                margin={{ left: 6, right: 12, top: 12, bottom: 2 }}
                onClick={(e: unknown) => {
                  const label = (e as { activeLabel?: string | number } | null)?.activeLabel;
                  const p = Number(label);
                  if (Number.isFinite(p)) setAchievedUsd(Math.round((p / 100) * ASSURANCE.targetUsd));
                }}
              >
                <CartesianGrid stroke={ACHART.grid} vertical={false} />
                <XAxis dataKey="achievementPct" type="number" domain={[0, 125]} tickFormatter={(v) => `${v}%`} tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
                <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
                {tip("Achievement", (v) => aedShort(v))}
                <Line type="monotone" dataKey="refundAed" name="Refund due" stroke={ACHART.accent} strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
                <Line type="monotone" dataKey="commissionAed" name="Commission accrued" stroke={ACHART.ink} strokeWidth={2} strokeDasharray="5 4" dot={false} activeDot={{ r: 4 }} />
                <ReferenceLine
                  x={Math.min(currentPct, 125)}
                  stroke={ACHART.soft}
                  strokeDasharray="3 3"
                  label={{ value: `${pct(currentPct, 0)} here`, position: "top", fontSize: 10, fill: ACHART.mid }}
                />
              </LineChart>
            </ChartFrame>
          </div>
        </div>
      </div>
    </Item>
  );
}

/* ============ II. Investment recovery ============ */

function RecoveryCalculator() {
  const [margin, setMargin] = useState<number>(30);
  const result = useMemo(() => computeRecovery(margin), [margin]);

  const recoveryBars = useMemo(() => RECOVERY_MARGINS.map((m) => ({ margin: m, ...computeRecovery(m) })), []);

  return (
    <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="space-y-6 border-b border-zinc-100 p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Project contribution margin</label>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {RECOVERY_MARGINS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMargin(m)}
                  aria-pressed={margin === m}
                  className={`h-9 rounded-md border font-mono text-xs font-semibold transition-colors ${
                    margin === m ? "border-achala bg-[#fdf2f2] text-achala" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
                  }`}
                >
                  {m}%
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">{RECOVERY_NOTES.assumption}</p>
          </div>

          <div className="space-y-2 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              {RECOVERY_NOTES.basis}
            </p>
          </div>
          <SourceChip source={RECOVERY_NOTES.source} />
        </div>

        <div className="relative p-6 lg:col-span-3">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />

          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Qualifying business that repays the programme ceiling</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-zinc-950">{usdSource(result.requiredNetUsd)}</p>
            <p className="font-mono text-sm text-zinc-400">{aed(result.requiredNetAed)}</p>
            <p className="font-mono text-sm font-semibold text-achala">{pct(result.pctOfObjective, 1)} of the objective</p>
          </div>

          <div className="mt-4">
            <div className="flex items-baseline justify-between text-[10px] uppercase tracking-wider text-zinc-400">
              <span>0%</span>
              <span>share of the USD 500,000 objective</span>
              <span>100%</span>
            </div>
            <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-zinc-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(result.pctOfObjective, 100)}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-achala"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              At a {margin}% contribution margin, roughly{" "}
              <span className="font-semibold text-zinc-900">{pct(result.pctOfObjective, 0)} of the objective</span> repays the
              entire {aed(FUNDING_TOTAL.ceiling)} ceiling — the balance of the mandate is the return, not the payback.
            </p>
          </div>

          <div className="mt-4">
            <ChartFrame
              title="Recovery required at each margin"
              caption="Interactive — click a bar to test that margin"
              height={180}
            >
              <BarChart
                data={recoveryBars}
                margin={{ left: 6, right: 12, top: 8, bottom: 2 }}
                onClick={(e: unknown) => {
                  const idx = (e as { activeTooltipIndex?: number } | null)?.activeTooltipIndex;
                  if (typeof idx === "number" && recoveryBars[idx]) setMargin(recoveryBars[idx].margin);
                }}
              >
                <CartesianGrid stroke={ACHART.grid} vertical={false} />
                <XAxis dataKey="margin" tickFormatter={(v) => `${v}%`} tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
                <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
                {tip("Margin", (v) => aedShort(v))}
                <Bar dataKey="requiredNetAed" name="Required net value" radius={[3, 3, 0, 0]} barSize={30} cursor="pointer">
                  {recoveryBars.map((b) => (
                    <Cell key={b.margin} fill={b.margin === margin ? ACHART.accent : ACHART.ink} />
                  ))}
                </Bar>
              </BarChart>
            </ChartFrame>
          </div>
        </div>
      </div>
    </Item>
  );
}

/* ============ III. Deal economics ============ */

function CtrlSelect({
  label,
  value,
  options,
  onChange,
  format,
}: {
  label: string;
  value: number;
  options: readonly number[];
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  return (
    <div className="min-w-0">
      <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
      <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
        <SelectTrigger className="mt-1.5 h-9 rounded-md text-xs font-mono" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={String(o)} className="text-xs font-mono">
              {format(o)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function DealCalculator() {
  const [input, setInput] = useState<DealInput>(DEAL_DEFAULTS);
  const result = useMemo(() => computeDeal(input), [input]);
  const set = (k: keyof DealInput) => (v: number) => setInput((s) => ({ ...s, [k]: v }));

  return (
    <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="space-y-5 border-b border-zinc-100 p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-2 gap-3">
            <CtrlSelect label="Engineering resources" value={input.resources} options={DEAL_OPTIONS.resources} onChange={set("resources")} format={(v) => `${v} people`} />
            <CtrlSelect label="Committed duration" value={input.months} options={DEAL_OPTIONS.months} onChange={set("months")} format={(v) => `${v} months`} />
            <CtrlSelect label="Blended rate" value={input.rateUsd} options={DEAL_OPTIONS.ratesUsd} onChange={set("rateUsd")} format={(v) => `USD ${v}/hr`} />
            <CtrlSelect label="Partner share" value={input.partnerSharePct} options={DEAL_OPTIONS.partnerShares} onChange={set("partnerSharePct")} format={(v) => `${v}%`} />
          </div>
          <p className="text-[10px] leading-relaxed text-zinc-400">
            {input.resources} × {input.months} × {DEAL_OPTIONS.hoursPerMonth} billable hours × USD {input.rateUsd} — fully
            controlled construction inside the published USD 18–28 band. No free monetary input.
          </p>

          <div className="space-y-2 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              {DEAL_NOTES.pricing}
            </p>
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              {DEAL_NOTES.marginGate}
            </p>
          </div>
          <SourceChip source={DEAL_NOTES.source} />
        </div>

        <div className="relative p-6 lg:col-span-3">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Gross customer contract</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-950">{usdSource(result.grossUsd)}</p>
              <p className="mt-0.5 font-mono text-[10px] text-zinc-400">{aed(result.grossAed)}</p>
            </div>
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Partner share</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-zinc-950">{usdSource(result.partnerUsd)}</p>
              <p className="mt-0.5 font-mono text-[10px] text-zinc-400">at {input.partnerSharePct}%</p>
            </div>
            <div className="rounded-lg border border-achala/25 bg-[#fdf5f5] p-3">
              <p className="text-[10px] uppercase tracking-wider text-achala">Net Achala contract value</p>
              <p className="mt-0.5 font-mono text-lg font-semibold text-achala">{usdSource(result.netUsd)}</p>
              <p className="mt-0.5 font-mono text-[10px] text-achala/70">{aed(result.netAed)}</p>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between text-[10px] uppercase tracking-wider text-zinc-400">
              <span>Contribution to the USD 500,000 objective</span>
              <span className="font-mono text-sm font-semibold text-zinc-950">{pct(result.pctOfObjective, 2)}</span>
            </div>
            <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-zinc-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(result.pctOfObjective, 100)}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-achala"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              One such engagement carries <span className="font-semibold text-zinc-900">{pct(result.pctOfObjective, 1)}</span>{" "}
              of the mandate; commission accrues at {ASSURANCE.commission.pct}% on the net value —{" "}
              {aed(result.commissionAccruedAed, { decimals: true })}, payable within 30 days of corresponding collections.{" "}
              {DEAL_NOTES.objectiveBasis}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
            <p className="text-[11px] leading-relaxed text-zinc-600">
              <span className="font-semibold text-zinc-900">Scale check:</span> the nine-win illustrative mix averages{" "}
              {usdSource(Math.round(ASSURANCE.targetUsd / 9))} per deal — a deal of this construction replaces{" "}
              {Math.max(1, Math.round(result.netUsd / (ASSURANCE.targetUsd / 9)))} of those wins.
            </p>
          </div>
        </div>
      </div>
    </Item>
  );
}

/* ============ container ============ */

export default function Ch07Judgment() {
  return (
    <>
      <Section
        title="CEO judgment I — achievement & exposure"
        caption="If the mandate lands at X%: what is recovered, what commission is owed, what remains at risk"
        right={
          <div className="flex items-center gap-2">
            <GaugeCircle className="h-4 w-4 text-achala" />
            <IntegrityChip label="Full-term base formula" tone="neutral" />
          </div>
        }
      >
        <ExposureCalculator />
      </Section>

      <Section
        title="CEO judgment II — investment recovery"
        caption="How much qualifying business repays the AED 179,672 ceiling, at a chosen contribution margin"
        right={
          <div className="flex items-center gap-2">
            <HandCoins className="h-4 w-4 text-achala" />
            <IntegrityChip label="Margin is a planning assumption — validate with Achala finance" tone="amber" />
          </div>
        }
      >
        <RecoveryCalculator />
      </Section>

      <Section
        title="CEO judgment III — one deal, priced honestly"
        caption="A controlled construction of a single engagement and the share of the objective it carries"
        right={
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-achala" />
            <IntegrityChip label="Illustrative — inside the published USD 18–28 band" tone="amber" />
          </div>
        }
      >
        <DealCalculator />
      </Section>
    </>
  );
}
