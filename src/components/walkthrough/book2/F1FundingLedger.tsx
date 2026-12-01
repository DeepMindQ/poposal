"use client";

/**
 * Funding screen: programme funding & cash ledger.
 * The 14-concept monthly statement on the verified Table 47 calendar, with the
 * single-account waterfall visible month by month. Signed, invoiced,
 * collected, contributed and reinvestable are five states of the same dirham.
 */

import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ReferenceLine, Tooltip, XAxis, YAxis } from "recharts";
import { Info, Wallet, ArrowDownToLine, Landmark, RefreshCcw } from "lucide-react";
import { Reveal, Item, Section, StatTile, SourceChip, IntegrityChip } from "../primitives";
import { ChartFrame, ACHART, axisTick, aedTick, TipBox } from "../charts";
import { ModuleHeader, TimingControls, monthLabel } from "./chrome";
import { useCashStore } from "@/lib/cash-store";
import {
  computeLedger,
  DEFAULT_DEALS,
  DEFAULT_DEALS_NOTE,
  LEDGER_NOTES,
  PROGRAMME_NEEDS,
  PROGRAMME_SCHEDULED_TOTAL,
  PROGRAMME_CEILING,
} from "@/data/commercial";
import { aed, aedShort, aedNum, usdSource } from "@/lib/format";

export default function F1FundingLedger() {
  const cfg = useCashStore();
  const ledger = useMemo(
    () => computeLedger(DEFAULT_DEALS, { ...cfg, partialCollections: cfg.partialCollections }),
    [cfg]
  );
  const t = ledger.totals;
  const m = ledger.milestones;

  const programmeRows = ledger.rows.filter((r) => r.inProgramme);
  const chartData = ledger.rows.slice(0, 14).map((r) => ({
    month: r.month,
    collections: Math.round(r.collections),
    obligations: Math.round(r.delivery + r.partner + r.commission),
    need: Math.round(r.need),
    fresh: Math.round(r.fresh),
    reinvested: Math.round(r.reinvested),
  }));
  const junRow = ledger.rows[6];

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F1"
        kicker="Funding: what the programme costs"
        title="One account, every dirham traced"
        lead="The Table 47 funding calendar and the nine-win signing shape are verified; the timing chain between them is modeled, and its assumptions are laid out below. Every collection runs one ordered waterfall: delivery, then partner share, then commission, then surplus. Nothing is counted twice, and signed business never gets mistaken for cash in the bank."
      />

      <Section
        title="The ledger at a glance"
        caption="Verified funding + modeled collections under the current assumption set"
        right={<IntegrityChip label="Programme calendar verified · timing modeled" tone="amber" />}
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile accent animate rawValue={t.signedNetAed} value={aed(t.signedNetAed)} label="Eligible signed value" sub={`Gross customer contracts ${aedShort(t.signedGrossAed)} · net qualifying basis (Table 4) · ${usdSource(500000)} objective`} source={{ doc: "A", location: "§4.1; §9.2" }} />
          <StatTile animate rawValue={t.collectionsAed} value={aedShort(t.collectionsAed)} label="Customer collections (modeled)" sub={`Invoiced ${aedShort(t.invoicesAed)} across the window plus tail · ${aedShort(Math.max(0, t.signedGrossAed - t.collectionsAed))} still to collect`} />
          <StatTile animate rawValue={PROGRAMME_SCHEDULED_TOTAL} value={aed(PROGRAMME_SCHEDULED_TOTAL)} label="Scheduled programme investment" sub={`December ${aedNum(41860)} · January ${aedNum(12698)} · February–June ${aedNum(24698)} × 5 · ceiling ${aedNum(PROGRAMME_CEILING)}`} source={{ doc: "A", location: "§10.4 Table 47" }} />
          <StatTile accent animate rawValue={t.freshAed} value={aedShort(t.freshAed)} label="Total fresh capital (modeled)" sub={`Programme ${aedShort(Math.min(t.freshAed, PROGRAMME_SCHEDULED_TOTAL - t.reinvestedAed))} + delivery bridging, because collections lag deliveries`} />
        </div>
      </Section>

      <Section
        title="Monthly ledger: the fourteen concepts"
        caption="December–June programme window: what is needed, what is signed, invoiced, collected, spent, reinvested and injected"
        right={<IntegrityChip label="Single-account waterfall, no double counting" tone="neutral" />}
      >
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[920px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                  {["Month", "Programme need", "Invoices issued", "Collections", "Delivery spend", "Partner share", "Commission paid", "Reinvested (internal)", "Fresh capital", "Programme", "Bridging", "End balance"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {programmeRows.map((r) => (
                  <tr key={r.month} className={`border-b border-zinc-100 text-xs ${r.fresh === 0 && r.need > 0 ? "bg-[#fdf5f5]/60" : "hover:bg-zinc-50/60"}`}>
                    <td className="px-4 py-3 font-semibold text-zinc-900">{r.month}</td>
                    <td className="px-4 py-3 font-mono text-zinc-700">{aedNum(r.need)}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.invoices > 0 ? aedNum(Math.round(r.invoices)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-700">{r.collections > 0 ? aedNum(Math.round(r.collections)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.delivery > 0 ? aedNum(Math.round(r.delivery)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.partner > 0 ? aedNum(Math.round(r.partner)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.commission > 0 ? aedNum(Math.round(r.commission)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600">{r.reinvested > 0 ? aedNum(Math.round(r.reinvested)) : "—"}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-achala">{aedNum(Math.round(r.fresh))}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600">{r.freshProgramme > 0 ? aedNum(Math.round(r.freshProgramme)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-500">{r.freshBridging > 0 ? aedNum(Math.round(r.freshBridging)) : "—"}</td>
                    <td className="px-4 py-3 font-mono text-zinc-700">{aedNum(Math.round(r.balance))}</td>
                  </tr>
                ))}
                <tr className="border-t border-zinc-200 bg-zinc-50 font-semibold">
                  <td className="px-4 py-3 text-xs text-zinc-900">Totals (window + tail)</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(PROGRAMME_SCHEDULED_TOTAL)}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.invoicesAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.collectionsAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.deliveryAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.partnerCashAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.commissionCashAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(t.reinvestedAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-achala">{aedNum(Math.round(t.freshAed))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(Math.max(0, PROGRAMME_SCHEDULED_TOTAL - t.reinvestedAed)))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(Math.max(0, t.freshAed - (PROGRAMME_SCHEDULED_TOTAL - t.reinvestedAed))))}</td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-950">{aedNum(Math.round(ledger.rows[ledger.rows.length - 1].balance))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="border-t border-zinc-100 bg-zinc-50 px-5 py-3 text-[10px] leading-relaxed text-zinc-400">
            Programme = fresh portion funding the programme need · Bridging = fresh portion covering delivery, partner and commission timing deficits (recoverable working capital, not programme cost). End balance = internal eligible + retained pools.
          </div>
        </Item>
      </Section>

      <Section
        title="Collections vs obligations vs fresh capital"
        caption="Obligations run ahead of collections in every programme month. That timing gap decides whether the programme self-funds."
        right={<SourceChip source={LEDGER_NOTES.source} />}
      >
        <ChartFrame
          title="Monthly cash structure, Dec 26 through Mar 28"
          caption="Collections (ink) vs delivery+partner+commission obligations (light) vs fresh capital injected (accent)"
          height={280}
          footnote={DEFAULT_DEALS_NOTE}
        >
          <BarChart data={chartData} margin={{ left: 6, right: 12, top: 8, bottom: 2 }}>
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} interval={0} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            <Tooltip cursor={{ fill: "#fafafa" }} content={<TipBox labelName="" fmt={(v) => aedShort(v)} />} />
            <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} iconSize={8} />
            <Bar dataKey="collections" name="Customer collections" fill="url(#gradInk)" radius={[3, 3, 0, 0]} barSize={22} />
            <Bar dataKey="obligations" name="Delivery + partner + commission" fill={ACHART.soft} radius={[3, 3, 0, 0]} barSize={22} />
            <Bar dataKey="fresh" name="Fresh capital injected" fill="url(#gradAccent)" radius={[3, 3, 0, 0]} barSize={22}>
              {chartData.map((d, i) => (
                <Cell key={d.month} fill={d.fresh === 0 && i > 6 ? ACHART.faint : "url(#gradAccent)"} />
              ))}
            </Bar>
            <ReferenceLine x={monthLabel(6)} stroke={ACHART.mid} strokeDasharray="4 4" label={{ value: "consulting ends · 2 Jul 27", position: "top", fontSize: 9, fill: ACHART.mid }} />
          </BarChart>
        </ChartFrame>

        <Item className="mt-4 rounded-xl border border-achala/25 bg-[#fdf5f5] p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-achala">
            <Landmark className="h-4 w-4" /> February&apos;s milestone cannot fund March
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            February&apos;s milestone ({usdSource(25000)}, {aed(91812.5)}) is <span className="font-semibold">signed</span> in February and invoiced from March, but the first cash lands around {monthLabel(5)}–{monthLabel(6)}: {aedShort(9181)} to {aedShort(18363)} a month at these terms. That is too late to fund March&apos;s programme month. Under net-45 plus a 30-day delay, the first collections arrive after more than two full programme months have already been paid for. By June, cumulative fresh capital reaches {aedShort(junRow.cumulativeFresh)}, of which {aedShort(Math.max(0, PROGRAMME_SCHEDULED_TOTAL - t.reinvestedAed))} is programme money and the balance is delivery bridging that recovers later.
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
            Economic break-even lands {m.economicBreakEvenMonth !== null ? monthLabel(m.economicBreakEvenMonth) : "not in window"} · cash-flow break-even {m.cashFlowBreakEvenMonth !== null ? monthLabel(m.cashFlowBreakEvenMonth) : "not in window"} · operational self-funding {m.selfFundingMonth !== null ? monthLabel(m.selfFundingMonth) : "not in window"}, each dated against the 2 Jul 2027 close-out and never conflated. The break-even screen takes them up in full.
          </p>
        </Item>
      </Section>

      <Section title="Modeled timing assumptions" caption="The assumption ledger: every input on the table, resettable">
        <TimingControls />
      </Section>

      <Section title="The signed-value chain" caption="What the nine-win route mix actually is, and what sits behind the ledger">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900"><Wallet className="h-4 w-4 text-achala" /> Verified</p>
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-zinc-600">
              <li>Programme calendar: Dec {aedNum(41860)}, Jan {aedNum(12698)}, Feb–Jun {aedNum(24698)} × 5 (Table 47)</li>
              <li>Nine-win route mix and monthly closure calendar (Tables 11, 37)</li>
              <li>Commission 2.85% on net qualifying value, payable within 30 days of corresponding collections</li>
            </ul>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900"><ArrowDownToLine className="h-4 w-4 text-achala" /> Modeled</p>
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-zinc-600">
              <li>20% advances at mobilisation; milestones billed monthly in arrears over 4 months</li>
              <li>net-45 terms plus a 30-day collection delay: a 75-day cash chain from invoice</li>
              <li>25% contribution margin on net qualifying value; 20% partner share on the two partner-route wins</li>
            </ul>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900"><RefreshCcw className="h-4 w-4 text-achala" /> Derived honestly</p>
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-zinc-600">
              <li>Reinvestment = internal eligible surplus applied to programme months, only after obligations clear</li>
              <li>Recovery = min(invested, net operating cash), never a simultaneous draw</li>
              <li>Retained buffer = {(100 - cfg.reinvestEligibilityPct)}% of surplus, held as working capital, never counted as reinvested or recovered</li>
            </ul>
          </Item>
        </div>
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <IntegrityChip label={LEDGER_NOTES.modeled} tone="amber" />
        </Item>
      </Section>
    </Reveal>
  );
}
