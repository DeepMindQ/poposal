"use client";

/**
 * Book II · F2 — Collections, reinvestment & timing scenarios.
 * Eight timing cases: what each does to month-wise investment,
 * collections, reinvestment eligibility, fresh capital, exposure, recovery and
 * self-funding — without confusing signed business with available cash.
 */

import { useMemo, useState } from "react";
import { Line, LineChart, CartesianGrid, Legend, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Info, Clock4 } from "lucide-react";
import { Reveal, Item, Section, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, TipBox } from "../charts";
import { ModuleHeader, TimingControls, MonthChip, monthLabel } from "./chrome";
import { useCashStore } from "@/lib/cash-store";
import { computeLedger, runScenario, SCENARIOS, PROGRAMME_SCHEDULED_TOTAL, MONTH_LABELS, LEDGER_NOTES } from "@/data/commercial";
import { aed, aedShort, aedNum, pct } from "@/lib/format";

export default function F2TimingScenarios() {
  const cfg = useCashStore();
  const [active, setActive] = useState<string>("plan");

  const cashConfig = useMemo(() => ({ ...cfg }), [cfg]);
  const runs = useMemo(
    () => SCENARIOS.map((s) => ({ spec: s, ledger: runScenario(s, cashConfig) })),
    [cashConfig]
  );
  const current = runs.find((r) => r.spec.id === active) ?? runs[0];
  const L = current.ledger;
  const junRow = L.rows[6];
  const first6 = L.rows.slice(0, 7);

  /** Cumulative fresh-capital curves for every scenario — the comparison chart. */
  const curveData = MONTH_LABELS.slice(0, 16).map((_, m) => {
    const point: Record<string, number | string> = { month: monthLabel(m) };
    for (const r of runs) {
      const row = r.ledger.rows[Math.min(m, r.ledger.rows.length - 1)];
      point[r.spec.id] = Math.round(row.cumulativeFresh);
    }
    return point as { month: string } & Record<string, number>;
  });

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F2"
        kicker="Book II · Financial simulator — module 02"
        title="Timing scenarios — what delay does to Achala's funding"
        lead="Business signed in February and business cashing in February are different things. These eight selectable cases re-run the whole ledger — month-wise investment, collections, obligations, reinvestment, fresh capital, exposure, recovery and self-funding — under explicitly stated timing assumptions."
      />

      <Section
        title="Select a commercial timing scenario"
        caption="Eight selectable cases — one month of signing slip, collections slipping beyond terms, no early business, or better-than-expected advances"
        right={<IntegrityChip label="Scenarios re-run the single-account ledger" tone="neutral" />}
      >
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="grid grid-cols-1 divide-y divide-zinc-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {SCENARIOS.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  aria-pressed={isActive}
                  className={`relative p-5 text-left transition-colors ${isActive ? "bg-[#fdf5f5]" : "hover:bg-zinc-50"}`}
                >
                  <span className={`absolute left-0 top-0 h-full w-[3px] ${isActive ? "bg-achala" : "bg-transparent"}`} />
                  <p className={`text-xs font-semibold ${isActive ? "text-achala" : "text-zinc-900"}`}>{s.name}</p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">{s.description}</p>
                  {isActive ? <p className="mt-2 font-mono text-[10px] text-achala">● running</p> : null}
                </button>
              );
            })}
          </div>
        </Item>
      </Section>

      <Section
        title={`Scenario output — ${current.spec.name}`}
        caption="Month-wise investment, collections, obligations, reinvestment and fresh capital, with cumulative exposure"
        right={<SourceChip source={LEDGER_NOTES.source} />}
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Item className="rounded-xl border border-zinc-200 bg-white p-4">
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">Eligible signed value</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950"><AnimatedNumber value={L.totals.signedNetAed} format={(v) => aedShort(v)} /></p>
            <p className="mt-0.5 text-[10px] text-zinc-400">{pct(L.milestones.achievementPct, 0)} of the objective</p>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-4">
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">Fresh capital — total</p>
            <p className="mt-1 font-mono text-xl font-semibold text-achala"><AnimatedNumber value={L.totals.freshAed} format={(v) => aedShort(v)} /></p>
            <p className="mt-0.5 text-[10px] text-zinc-400">programme + delivery bridging</p>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-4">
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">Peak cumulative exposure</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950"><AnimatedNumber value={L.milestones.peakCashExposureAed} format={(v) => aedShort(v)} /></p>
            <p className="mt-0.5 text-[10px] text-zinc-400">highest cash Achala has committed</p>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-4">
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">Customer-funded reinvestment</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950"><AnimatedNumber value={L.totals.reinvestedAed} format={(v) => aedShort(v)} /></p>
            <p className="mt-0.5 text-[10px] text-zinc-400">programme months funded internally</p>
          </Item>
        </div>

        <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                  {["Month", "Need", "Invoices", "Collections", "Obligations", "Reinvested", "Fresh", "Cum. fresh", "Cum. net operating cash", "End balance"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {first6.map((r) => (
                  <tr key={r.month} className="border-b border-zinc-100 text-xs hover:bg-zinc-50/60">
                    <td className="px-4 py-3 font-semibold text-zinc-900">{r.month}{r.month === "Jun 27" ? " · consulting ends" : ""}</td>
                    <td className="px-4 py-3 font-mono text-zinc-700">{aedNum(r.need)}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.invoices > 0 ? aedNum(Math.round(r.invoices)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-700">{r.collections > 0 ? aedNum(Math.round(r.collections)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.delivery + r.partner + r.commission > 0 ? aedNum(Math.round(r.delivery + r.partner + r.commission)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600">{r.reinvested > 0 ? aedNum(Math.round(r.reinvested)) : "—"}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-achala">{aedNum(Math.round(r.fresh))}</td>
                    <td className="px-4 py-3 font-mono text-zinc-800">{aedNum(Math.round(r.cumulativeFresh))}</td>
                    <td className={`px-4 py-3 font-mono ${r.cumulativeNetOperatingCash >= 0 ? "text-zinc-700" : "text-zinc-400"}`}>{aedNum(Math.round(r.cumulativeNetOperatingCash))}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600">{aedNum(Math.round(r.balance))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-zinc-100 bg-zinc-50 px-5 py-3">
            <MonthChip label="Economic BE" month={L.milestones.economicBreakEvenMonth} tone="accent" />
            <MonthChip label="Cash-flow BE" month={L.milestones.cashFlowBreakEvenMonth} />
            <MonthChip label="Self-funding" month={L.milestones.selfFundingMonth} tone={L.milestones.selfFundingMonth === null ? "muted" : "accent"} />
            <span className="ml-auto font-mono text-[10px] text-zinc-400">
              remaining commitments {aedShort(L.milestones.remainingFinancialCommitmentsAed)} · unrecovered {aedShort(L.milestones.unrecoveredProgrammeAed)}
            </span>
          </div>
        </Item>

        <Item className="mt-4 rounded-xl border border-achala/25 bg-[#fdf5f5] p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-achala"><Clock4 className="h-4 w-4" /> The reading for {current.spec.name.toLowerCase()}</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {active === "signing-plus-1" ? (
              <>
                February&apos;s business arriving in March: signing slips a month, so invoicing, collections, reinvestment and recovery all shift with it — while the programme calendar does not. By the 2 July close-out, cumulative fresh capital is {aedShort(junRow.cumulativeFresh)} against {aedShort(PROGRAMME_SCHEDULED_TOTAL)} of programme spend alone; the delivery bridging beyond it recovers through the post-window collections tail.
              </>
            ) : active === "no-early-business" ? (
              <>
                February and March fall away entirely: the mandate runs on Achala&apos;s funding alone until April signings mobilise. No collection arrives before {monthLabel(Math.max(0, L.rows.findIndex((r) => r.collections > 0)))}, every programme month is fresh capital, and reinvestment stays zero through the mandate — the floor case that sizes the true cash risk of a slow start.
              </>
            ) : active === "early-advances" ? (
              <>
                The favourable case: 40% advances and lighter collection friction pull the first cash forward and cut total fresh capital to {aedShort(L.totals.freshAed)} — versus {aedShort(runs.find((r) => r.spec.id === "plan")!.ledger.totals.freshAed)} under the default timing. This is the practical lever: advance structure, not hope, is what funds March from February&apos;s signing.
              </>
            ) : (
              <>
                Under this timing, cumulative fresh capital peaks at {aedShort(L.milestones.peakCashExposureAed)}; collections reach {aedShort(L.totals.collectionsAed)} across the window plus tail and {aedShort(L.totals.reinvestedAed)} of programme spending is funded internally. Recovery of the programme investment is a derived measure — {L.milestones.recoveryNote}
              </>
            )}
          </p>
          <p className="mt-2 flex items-start gap-2 text-[11px] leading-relaxed text-zinc-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
            {current.spec.description} — every timing parameter behind it sits in the assumption panel below and can be challenged directly.
          </p>
        </Item>
      </Section>

      <Section title="Fresh-capital curves — all eight scenarios" caption="Interactive comparison: cumulative fresh capital injected, month by month, per scenario">
        <ChartFrame
          title="Cumulative fresh capital by scenario"
          caption="Every line is the same ledger with one timing assumption changed — the plan is the ink baseline"
          height={300}
          footnote="Programme spend alone is AED 178,048; anything above it at a given month is delivery working-capital bridging that later recovers through collections."
        >
          <LineChart data={curveData} margin={{ left: 6, right: 12, top: 12, bottom: 2 }}>
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={1} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName="" fmt={(v) => aedShort(v)} />} />
            <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} iconSize={8} />
            {SCENARIOS.map((s, i) => (
              <Line
                key={s.id}
                dataKey={s.id}
                name={s.name}
                type="monotone"
                stroke={s.id === "plan" ? ACHART.deep : s.id === active ? ACHART.accent : ACHART.soft}
                strokeWidth={s.id === "plan" || s.id === active ? 2.5 : 1}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
            <ReferenceLine y={PROGRAMME_SCHEDULED_TOTAL} stroke={ACHART.mid} strokeDasharray="4 4" label={{ value: "programme investment 178,048", position: "insideTopRight", fontSize: 9, fill: ACHART.mid }} />
            <ReferenceLine x={monthLabel(6)} stroke={ACHART.faint} label={{ value: "consulting ends · 2 Jul 27", position: "top", fontSize: 9, fill: ACHART.soft }} />
          </LineChart>
        </ChartFrame>
      </Section>

      <Section title="Modeled timing assumptions" caption="The shared assumption set — change it and every scenario above re-runs">
        <TimingControls />
      </Section>
    </Reveal>
  );
}
