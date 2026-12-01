"use client";

import { useMemo } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";
import { Check, X, Landmark, Handshake, TrendingUp, ShieldCheck, CalendarDays } from "lucide-react";
import { Reveal, Item, ChapterHeader, StatTile, Section, SourceChip, IntegrityChip, KV } from "../primitives";
import { ChartFrame, ACHART, axisTick, tip, aedTick } from "../charts";
import { OBJECTIVE, DEFAULT_DEALS, ACHIEVEMENT_GRID } from "@/data/commercial";
import { aed } from "@/lib/format";

/** Documented partner share (Table 11 note): partner-route gross nets down 20%. */
const PARTNER_NET_SHARE = 0.8;

/** Monthly closure calendar — Feb–Jun 2027, derived from the verified nine-win mix. */
const CALENDAR = (() => {
  const labels = ["Feb 27", "Mar 27", "Apr 27", "May 27", "Jun 27"];
  const perMonth = labels.map((label, i) => {
    const month = i + 2;
    const netUsd = DEFAULT_DEALS.filter((d) => d.month === month).reduce(
      (a, d) => a + (d.partner ? d.grossUsd * PARTNER_NET_SHARE : d.grossUsd),
      0
    );
    return { label, monthAed: netUsd * OBJECTIVE.fx };
  });
  let running = 0;
  return perMonth.map((m) => {
    running += m.monthAed;
    return { ...m, cumAed: running, targetAed: OBJECTIVE.aed };
  });
})();

/** Nine-win route mix — net qualifying AED per acquisition route. */
const ROUTE_MIX = (() => {
  const map = new Map<string, { netUsd: number; wins: number }>();
  for (const d of DEFAULT_DEALS) {
    const net = d.partner ? d.grossUsd * PARTNER_NET_SHARE : d.grossUsd;
    const row = map.get(d.route) ?? { netUsd: 0, wins: 0 };
    row.netUsd += net;
    row.wins += 1;
    map.set(d.route, row);
  }
  const rows = [...map.entries()]
    .map(([route, r]) => ({ route, netAed: r.netUsd * OBJECTIVE.fx, wins: r.wins }))
    .sort((a, b) => b.netAed - a.netAed);
  const max = rows[0]?.netAed ?? 0;
  return rows.map((r) => ({ ...r, isTop: r.netAed === max }));
})();

/** Short labels for the route chart. */
const ROUTE_SHORT = (r: string) =>
  r.replace("Relationships & referrals", "Relationships")
    .replace("UAE delivery partners", "Delivery partners")
    .replace("Funded demand / procurement", "Funded demand")
    .replace("Campaign inbound", "Campaign inbound");

/** Achievement sensitivity — signed net value across the nine scenario levels. */
const SENSITIVITY = ACHIEVEMENT_GRID.map((r) => ({
  level: `${r.level}%`,
  signedAed: r.signedNetAed,
  targetAed: OBJECTIVE.aed,
}));

export default function Ch01() {
  const t = OBJECTIVE.termsSnapshot;
  const totalWins = useMemo(() => DEFAULT_DEALS.length, []);

  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="01"
        kicker="The mandate"
        title="A defined new-logo target, with success criteria backed by evidence"
        lead="The Onsite Sales Consultant runs UAE GTM and revenue generation from Dubai; the offshore Chief Growth Officer is Achala's single point of contact. Only new-logo UAE business counts toward the objective. GCC awareness stays a separate workstream."
      />

      <Section title="The commercial mandate" caption="What this engagement commits to deliver">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            accent
            animate
            rawValue={OBJECTIVE.aed}
            value={aed(OBJECTIVE.aed)}
            label="New-business objective"
            sub="USD 500,000 converted at 3.6725. Qualifying net new-logo value signed by 2 July 2027"
            source={{ doc: "A", location: "§1.1", usd: 500000 }}
          />
          <StatTile value="180 days" label="Onsite execution window" sub="Physical execution 4 January – 2 July 2027 inclusive, from Dubai" source={{ doc: "A", location: "§1.1" }} />
          <StatTile value="9 wins" label="Across five acquisition routes" sub="Illustrative deal mix reconciled to the monthly closure calendar" source={{ doc: "A", location: "§4.1 Table 11" }} />
          <StatTile value="813" label="UAE target universe" sub="8 industry groups × 3 engagement tiers; proposed quotas, not a verified directory" source={{ doc: "A", location: "§3.1 Table 7" }} />
        </div>
      </Section>

      <Section
        title="Objective, visualised"
        caption="Signing shape and route mix from the verified nine-win calendar; sensitivity from the scenario engine"
        right={<IntegrityChip label="Signing shape verified · timings modeled" tone="neutral" />}
      >
        <div className="space-y-4">
          <ChartFrame
            title="Closure calendar — monthly and cumulative net signings"
            caption={`Monthly bars are that month's new qualifying contracts; the line is the running total against the ${aed(OBJECTIVE.aed)} objective, signed by 2 July 2027`}
            height={270}
            footnote="Derived from Doc A §4.1 Table 11 and §9.2 Table 37. Values are Achala net qualifying targets (partner-route gross contracts net down at the modeled 20% partner share), the objective basis applied consistently across this walkthrough."
          >
            <ComposedChart data={CALENDAR} margin={{ top: 12, right: 12, bottom: 0, left: 8 }}>
              <defs>
                <linearGradient id="ch01Cum" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ACHART.accent} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={ACHART.accent} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={ACHART.grid} vertical={false} />
              <XAxis dataKey="label" tick={axisTick} axisLine={{ stroke: ACHART.faint }} tickLine={false} />
              <YAxis yAxisId="left" tick={axisTick} tickFormatter={aedTick} axisLine={false} tickLine={false} width={54} />
              <YAxis yAxisId="right" orientation="right" tick={axisTick} tickFormatter={aedTick} axisLine={false} tickLine={false} width={54} />
              {tip("Month", (v) => aed(v))}
              <Bar yAxisId="left" dataKey="monthAed" name="Signed in month" fill="url(#gradInk)" radius={[4, 4, 0, 0]} maxBarSize={44} />
              <Area yAxisId="right" type="monotone" dataKey="cumAed" name="Cumulative" stroke={ACHART.accent} strokeWidth={2.5} fill="url(#ch01Cum)" dot={{ r: 3, fill: ACHART.accent, strokeWidth: 0 }} activeDot={{ r: 4.5 }} />
              <ReferenceLine yAxisId="right" y={OBJECTIVE.aed} stroke={ACHART.accentDeep} strokeDasharray="5 4" strokeOpacity={0.7}
                label={{ value: `Objective ${aed(OBJECTIVE.aed)}`, position: "insideTopRight", fontSize: 10, fill: ACHART.accentDeep }} />
            </ComposedChart>
          </ChartFrame>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ChartFrame
              title={`${totalWins}-win route mix — net qualifying value by route`}
              caption="Relationships and delivery partners carry half the objective; every route closes at least one win"
              height={262}
              footnote="Net qualifying AED per acquisition route (Table 11). Partner-route bars reflect the modeled 20% partner share; the documented mix delivers exactly the USD 500,000 net objective."
            >
              <BarChart data={ROUTE_MIX} layout="vertical" margin={{ top: 4, right: 40, bottom: 0, left: 8 }}>
                <CartesianGrid stroke={ACHART.grid} horizontal={false} />
                <XAxis type="number" tick={axisTick} tickFormatter={aedTick} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="route" tickFormatter={ROUTE_SHORT} tick={{ ...axisTick, fontSize: 10.5, fill: "#52525b" }} width={112} axisLine={{ stroke: ACHART.faint }} tickLine={false} />
                {tip("Route", (v) => aed(v))}
                <Bar dataKey="netAed" name="Net qualifying value" radius={[0, 4, 4, 0]} maxBarSize={26}>
                  {ROUTE_MIX.map((r, i) => (
                    <Cell key={r.route} fill={r.isTop ? "url(#gradAccent)" : "url(#gradInk)"} fillOpacity={r.isTop ? 1 : 0.88} />
                  ))}
                </Bar>
              </BarChart>
            </ChartFrame>

            <ChartFrame
              title="Achievement sensitivity — what partial delivery means"
              caption="Signed net value across the nine scenario levels (0% – 125%); the engine behind the scenario grid"
              height={262}
              footnote="Each level scales the verified nine-win route mix and re-runs the single-account cash ledger with default timing assumptions (§9.2). The 100% mark is the contractual objective."
            >
              <ComposedChart data={SENSITIVITY} margin={{ top: 12, right: 12, bottom: 0, left: 8 }}>
                <defs>
                  <linearGradient id="ch01Sens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={ACHART.ink} stopOpacity={0.34} />
                    <stop offset="100%" stopColor={ACHART.ink} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={ACHART.grid} vertical={false} />
                <XAxis dataKey="level" tick={axisTick} axisLine={{ stroke: ACHART.faint }} tickLine={false} />
                <YAxis tick={axisTick} tickFormatter={aedTick} axisLine={false} tickLine={false} width={54} />
                {tip("Achievement", (v) => aed(v))}
                <Area type="monotone" dataKey="signedAed" name="Signed net value" stroke={ACHART.ink} strokeWidth={2.5} fill="url(#ch01Sens)" dot={{ r: 3, fill: ACHART.ink, strokeWidth: 0 }} activeDot={{ r: 4.5, fill: ACHART.accent }} />
                <ReferenceLine x="100%" stroke={ACHART.accent} strokeDasharray="5 4" strokeOpacity={0.7}
                  label={{ value: "Objective", position: "insideTopRight", fontSize: 10, fill: ACHART.accentDeep }} />
              </ComposedChart>
            </ChartFrame>
          </div>
        </div>
      </Section>

      <Section title="Engagement model" caption="Who does what, under a single point of contact">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: Landmark, k: "Onsite Sales Consultant", v: OBJECTIVE.engagement.consultant },
            { icon: Handshake, k: "Offshore CGO", v: OBJECTIVE.engagement.cgo },
            { icon: TrendingUp, k: "Dedicated SDR", v: OBJECTIVE.engagement.sdr },
          ].map((row) => (
            <Item key={row.k} whileHover={{ y: -3 }} className="rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
              <row.icon className="h-5 w-5 text-achala" />
              <p className="mt-3 text-sm font-semibold text-zinc-950">{row.k}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{row.v}</p>
            </Item>
          ))}
        </div>
      </Section>

      <Section title="180-day arc" caption="From signing to settlement">
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <div className="flex min-w-[760px] items-stretch divide-x divide-zinc-100">
              {OBJECTIVE.dates.map((d, i) => (
                <div key={d.date} className="relative flex-1 p-4">
                  <span className="font-mono text-[10px] font-semibold text-achala">{d.date}</span>
                  <p className="mt-1.5 text-xs font-semibold leading-snug text-zinc-900">{d.phase}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{d.label}</p>
                  {i < OBJECTIVE.dates.length - 1 && (
                    <span className="absolute right-0 top-1/2 hidden h-px w-2 -translate-y-1/2 bg-zinc-200 lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Item>
      </Section>

      <Section
        title="What qualifies toward the objective"
        caption="Counted only when it is contractually real"
        right={<IntegrityChip label="Signed net value only, no double counting" tone="neutral" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950 text-white"><Check className="h-3 w-3" /></span>
              Included
            </p>
            <ul className="mt-4 space-y-3">
              {OBJECTIVE.eligibility.included.map((e) => (
                <li key={e.text} className="text-sm leading-relaxed text-zinc-700">
                  {e.text}
                  <div className="mt-1"><SourceChip source={e.source} /></div>
                </li>
              ))}
            </ul>
          </Item>
          <Item className="rounded-xl border border-zinc-200 bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-200 text-zinc-600"><X className="h-3 w-3" /></span>
              Excluded
            </p>
            <ul className="mt-4 space-y-3">
              {OBJECTIVE.eligibility.excluded.map((e) => (
                <li key={e.text} className="text-sm leading-relaxed text-zinc-700">
                  {e.text}
                  <div className="mt-1"><SourceChip source={e.source} /></div>
                </li>
              ))}
            </ul>
          </Item>
        </div>
      </Section>

      <Section title="Commercial terms snapshot" caption="Every figure in AED, with its source">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatTile value={aed(t.funding.aed)} label={t.funding.label} sub="December 41,860 · January 12,698 · February–June 24,698 each" source={t.funding.source} />
          <StatTile value={aed(t.ceiling.aed)} label="Planned funding ceiling" sub="Includes the AED 1,624 approval-only reserve; excludes commission and delivery costs" source={t.ceiling.source} />
          <StatTile value={aed(t.retainer.aed)} label="Gross consulting retainer" sub="AED 60,000 personal fees + AED 12,000 SDR allocation; the SDR sits inside the retainer" source={t.retainer.source} />
          <StatTile accent value={`${t.commission.pct}%`} label={t.commission.label} sub="Uncapped; payable within 30 days of corresponding collections, regardless of achievement" source={t.commission.source} />
          <StatTile accent value={aed(t.refundCap.aed)} label="Voluntary refund cap" sub="Up to 70% of eligible personal consulting fees, proportionate to shortfall" source={t.refundCap.source} />
          <Item whileHover={{ y: -3 }} className="flex flex-col justify-between rounded-xl border border-zinc-950 bg-zinc-950 p-5 text-white transition-shadow hover:shadow-xl">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                <ShieldCheck className="h-3.5 w-3.5 text-achala" /> The ask
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                Approve the UAE mandate, funding calendar, CGO-led offshore support and delegated sales authority.
                Agree the commission and voluntary refund terms before mobilisation.
              </p>
            </div>
            <p className="mt-4 font-mono text-[11px] text-zinc-500">Doc A · Executive summary</p>
          </Item>
        </div>
      </Section>

      <Section title="Mandate definition" caption="Scope boundaries, quoted from the proposal">
        <Item className="rounded-xl border border-zinc-200 bg-white px-5 py-2">
          <KV k="Scope" v={OBJECTIVE.scope} />
          <KV k="Reporting & attribution" v="Revenue attribution follows the qualification rules: binding PO / signed SOW / enforceable agreement; committed minimum resource duration, fixed scope or managed service value." />
          <KV k="Single point of contact" v={OBJECTIVE.engagement.cgo} />
          <KV k="Approval sought" v={
            <ul className="space-y-1.5">
              {OBJECTIVE.approvalAsk.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" /> {a}
                </li>
              ))}
            </ul>
          } />
        </Item>
      </Section>
    </Reveal>
  );
}
