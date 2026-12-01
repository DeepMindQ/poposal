"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Handshake,
  Network,
  Target,
  ClipboardCheck,
  Megaphone,
  CalendarDays,
  Users,
  Radio,
  Headset,
  type LucideIcon,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";
import { Reveal, Item, ChapterHeader, Section, StatTile, SourceChip, IntegrityChip } from "../primitives";
import { ChartFrame, ACHART, tip, axisTick, aedTick } from "../charts";
import { ROUTES, ROUTE_TOTAL, CALENDAR, CALENDAR_NOTE, FUNNEL, AWARENESS, usdToAed, type Route } from "@/data/commercial";
import { aed, aedShort, usdSource, pct } from "@/lib/format";

const ROUTE_ICONS: LucideIcon[] = [Handshake, Network, Target, ClipboardCheck, Megaphone];
const ROUTE_SHORT = ["Relationships & referrals", "Delivery partners", "Direct strategic", "Funded demand", "Campaign inbound"];
const BAR_SHADES = ["bg-achala", "bg-achala/70", "bg-zinc-900", "bg-zinc-600", "bg-zinc-400"];
const TOUCH_SCALE_MAX = 15000;
const TOP_ROUTE_USD = Math.max(...ROUTES.map((r) => r.targetUsd));

/** Source-value presentation for illustrative deal chips — USD survives only inside source-style chips. */
const usdK = (v: number) => `USD ${v / 1000}K`;

function RouteCard({ route, index }: { route: Route; index: number }) {
  const Icon = ROUTE_ICONS[index] ?? Target;
  const lead = route.targetUsd === TOP_ROUTE_USD;
  const share = (route.targetUsd / ROUTE_TOTAL.targetUsd) * 100;
  return (
    <Item
      whileHover={{ y: -3 }}
      className={`rounded-xl border p-5 transition-shadow hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] ${
        lead ? "border-achala/25 bg-[#fdf5f5]" : "border-zinc-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${lead ? "text-achala" : "text-zinc-400"}`} />
          <p className="text-sm font-semibold leading-snug tracking-tight text-zinc-950">{route.name}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
            lead ? "border-achala bg-achala text-white" : "border-zinc-200 bg-zinc-50 text-zinc-600"
          }`}
        >
          {route.wins} {route.wins === 1 ? "win" : "wins"}
        </span>
      </div>
      <p className={`mt-3 font-mono text-2xl font-semibold tracking-tight ${lead ? "text-achala" : "text-zinc-950"}`}>
        {aed(route.targetAed)}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">Illustrative deals</span>
        {route.dealsUsd.map((d) => (
          <span key={d} className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            {usdK(d)}
          </span>
        ))}
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{route.focus}</p>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${share}%` }}
          transition={{ duration: 0.9, delay: 0.2 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${lead ? "bg-achala" : "bg-zinc-900"}`}
        />
      </div>
      <p className="mt-1.5 font-mono text-[10px] text-zinc-400">{pct(share)} of target</p>
    </Item>
  );
}

const ROUTE_CHART_DATA = ROUTES.map((r, i) => ({
  short: ROUTE_SHORT[i],
  route: r.name,
  targetAed: r.targetAed,
  wins: r.wins,
}));
const CALENDAR_CHART_DATA = CALENDAR.map((m) => ({
  month: m.month.slice(0, 3),
  newSignedAed: usdToAed(m.newSignedUsd),
  cumulativeAed: m.cumulativeAed,
}));

const chartClickMonth = (e: unknown, setMonth: (i: number) => void) => {
  const idx = (e as { activeTooltipIndex?: number } | null)?.activeTooltipIndex;
  if (typeof idx === "number") setMonth(idx);
};

export default function Ch03() {
  const [month, setMonth] = useState(2);
  const sel = CALENDAR[month];
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="03"
        kicker="Chapter 03 · How the number is built"
        title="Five acquisition routes, nine wins — a mix designed to be replaced by evidence as it emerges"
        lead="The relationship and SI routes carry USD 300K of the target; the direct, procurement and inbound routes contribute the balance. Every deal size below is illustrative, not booked pipeline — the mix exists to sequence effort, and actual opportunities replace it as evidence emerges."
      />

      <Section
        title="Five routes to USD 500,000"
        caption="Route mix with illustrative deal sizes — reconciled to the monthly closure calendar"
        right={<IntegrityChip label={ROUTE_TOTAL.integrity} tone="neutral" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROUTES.map((r, i) => (
            <RouteCard key={r.name} route={r} index={i} />
          ))}
        </div>

        <ChartFrame
          className="mt-4"
          title="Route composition — the objective by acquisition route"
          caption="Hover any bar to read its share; the five routes reconcile exactly to the AED 1,836,250 objective"
          right={<SourceChip source={ROUTE_TOTAL.source} />}
          height={252}
        >
          <BarChart data={ROUTE_CHART_DATA} layout="vertical" margin={{ left: 6, right: 34, top: 4, bottom: 4 }}>
            <CartesianGrid horizontal={false} stroke={ACHART.grid} />
            <XAxis type="number" tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
            <YAxis type="category" dataKey="short" width={132} tick={{ fontSize: 10, fill: ACHART.mid }} tickLine={false} axisLine={false} />
            {tip("Route", (v) => aedShort(v))}
            <Bar dataKey="targetAed" name="Route target" fill="url(#gradInk)" radius={[0, 3, 3, 0]} barSize={18} cursor="pointer" />
          </BarChart>
        </ChartFrame>

        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <SourceChip source={ROUTE_TOTAL.source} />
          <span className="text-[11px] text-zinc-400">
            Two illustrative deals per route; route totals reconcile to {aed(ROUTE_TOTAL.targetAed)} at fixed FX.
          </span>
        </Item>
      </Section>

      <Section title="Nine wins" caption="The route mix in one bar — 2 + 2 + 2 + 2 + 1">
        <Item className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-950">
              2 + 2 + 2 + 2 + 1 = <span className="text-achala">9 wins</span>
            </p>
            <p className="font-mono text-xl font-semibold tracking-tight text-zinc-950">{aed(ROUTE_TOTAL.targetAed)}</p>
          </div>
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-zinc-100">
            {ROUTES.map((r, i) => (
              <div
                key={r.name}
                className={`${BAR_SHADES[i]} h-full`}
                style={{ width: `${(r.targetUsd / ROUTE_TOTAL.targetUsd) * 100}%` }}
                title={`${ROUTE_SHORT[i]} — ${r.wins} wins`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            {ROUTES.map((r, i) => (
              <span key={r.name} className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span className={`h-1.5 w-1.5 rounded-full ${BAR_SHADES[i]}`} /> {ROUTE_SHORT[i]} · {r.wins}
              </span>
            ))}
          </div>
          <p className="mt-4 border-t border-zinc-100 pt-3 text-sm leading-relaxed text-zinc-700">{ROUTE_TOTAL.note}</p>
        </Item>
      </Section>

      <Section
        title="Monthly closure calendar"
        caption="January → June cumulative build to the target — select a month to inspect it"
      >
        <ChartFrame
          title="Cumulative build to the objective"
          caption="Interactive — click any month to load its closure plan below"
          right={<IntegrityChip label="Illustrative sequencing — not booked closures" tone="amber" />}
          height={248}
        >
          <ComposedChart
            data={CALENDAR_CHART_DATA}
            margin={{ left: 6, right: 12, top: 10, bottom: 2 }}
            onClick={(e: unknown) => chartClickMonth(e, setMonth)}
          >
            <CartesianGrid stroke={ACHART.grid} vertical={false} />
            <XAxis dataKey="month" tick={axisTick} tickLine={false} axisLine={{ stroke: ACHART.faint }} />
            <YAxis tickFormatter={aedTick} tick={axisTick} tickLine={false} axisLine={false} width={52} />
            {tip("Month", (v) => aedShort(v))}
            <Bar dataKey="newSignedAed" name="Signed in month" fill="url(#gradInk)" radius={[3, 3, 0, 0]} barSize={26} cursor="pointer" />
            <Line
              type="monotone"
              dataKey="cumulativeAed"
              name="Cumulative"
              stroke={ACHART.accent}
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: ACHART.accent, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </ComposedChart>
        </ChartFrame>

        <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          {CALENDAR.map((m, i) => {
            const active = i === month;
            return (
              <button
                key={m.month}
                onClick={() => setMonth(i)}
                className={`block w-full border-b border-zinc-100 px-5 py-3.5 text-left transition-colors last:border-b-0 ${
                  active ? "bg-[#fdf2f2]" : "hover:bg-zinc-50"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className={`font-mono text-[10px] font-semibold ${active ? "text-achala" : "text-zinc-400"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="w-16 shrink-0 text-sm font-semibold tracking-tight text-zinc-950">{m.month}</span>
                    <span className="hidden truncate text-xs text-zinc-500 sm:inline">{m.closures}</span>
                  </div>
                  <span className={`shrink-0 font-mono text-sm font-semibold ${active ? "text-achala" : "text-zinc-950"}`}>
                    {aed(m.cumulativeAed)}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(m.cumulativeUsd / ROUTE_TOTAL.targetUsd) * 100}%` }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${active ? "bg-achala" : "bg-zinc-900"}`}
                  />
                </div>
                <p className="mt-1.5 text-xs text-zinc-500 sm:hidden">{m.closures}</p>
              </button>
            );
          })}
        </Item>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={sel.month}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="rounded-xl border border-achala/25 bg-[#fdf5f5] p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-achala">New signed this month</p>
              <p className="mt-2 font-mono text-xl font-semibold tracking-tight text-zinc-950">{usdSource(sel.newSignedUsd)}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">Illustrative source value · ×3.6725 FX</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Cumulative to date</p>
              <p className="mt-2 font-mono text-xl font-semibold tracking-tight text-zinc-950">{aed(sel.cumulativeAed)}</p>
              <p className="mt-1 font-mono text-[11px] text-zinc-400">Source {usdSource(sel.cumulativeUsd)}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Closure plan</p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700">{sel.closures}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <Item className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
          <p className="text-xs leading-relaxed text-zinc-600">{CALENDAR_NOTE.text}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <IntegrityChip label="Placeholders — actual opportunities replace them as evidence emerges" tone="amber" />
            <SourceChip source={CALENDAR_NOTE.source} />
          </div>
        </Item>
      </Section>

      <Section title="Funnel economics" caption="Planning assumptions behind the target — qualified pipeline, coverage and conversion">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            accent
            animate
            rawValue={FUNNEL.qualifiedAed}
            value={aed(FUNNEL.qualifiedAed)}
            label="USD 2.5M qualified opportunity"
            sub={`AED equivalent across ${FUNNEL.opportunities} opportunities in the working pipeline`}
            source={FUNNEL.source}
          />
          <StatTile
            value={FUNNEL.coverage}
            label="Coverage of objective"
            sub="Qualified pipeline covers the new-business objective five times over"
          />
          <StatTile
            value={pct(FUNNEL.conversionPct)}
            label="Assumed value-generation conversion"
            sub="Applied to qualified opportunity to derive targeted contract value"
          />
          <StatTile
            value={FUNNEL.investmentMultiple}
            label="Targeted contract value ÷ programme investment"
            sub={FUNNEL.multipleNote}
            source={FUNNEL.source}
          />
        </div>
        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <IntegrityChip label="Ratio, not ROI" tone="amber" />
          <span className="text-[11px] text-zinc-400">Funnel figures are planning parameters, not booked pipeline.</span>
        </Item>
      </Section>

      <Section title="GCC-wide awareness" caption="Demand-generation backdrop run in parallel to direct pursuit">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Item className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <CalendarDays className="h-4 w-4 text-achala" />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Campaign window</p>
                <p className="mt-1.5 font-mono text-lg font-semibold tracking-tight text-zinc-950">{AWARENESS.window}</p>
              </div>
              <div>
                <Users className="h-4 w-4 text-achala" />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Addressable contacts</p>
                <p className="mt-1.5 font-mono text-lg font-semibold tracking-tight text-zinc-950">
                  ≤{AWARENESS.addressableContacts.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">Subject to capacity and permissions</p>
              </div>
              <div>
                <Radio className="h-4 w-4 text-achala" />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">Targeted touches</p>
                <p className="mt-1.5 font-mono text-lg font-semibold tracking-tight text-zinc-950">
                  {AWARENESS.touchesMin.toLocaleString("en-US")}–{AWARENESS.touchesMax.toLocaleString("en-US")}
                </p>
                <div className="mt-2">
                  <div className="relative h-1.5 rounded-full bg-zinc-100">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="absolute h-full rounded-full bg-achala"
                      style={{
                        left: `${(AWARENESS.touchesMin / TOUCH_SCALE_MAX) * 100}%`,
                        width: `${((AWARENESS.touchesMax - AWARENESS.touchesMin) / TOUCH_SCALE_MAX) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="relative mt-1 h-4 font-mono text-[10px] text-zinc-400">
                    <span className="absolute left-0">0</span>
                    <span className="absolute -translate-x-1/2" style={{ left: `${(AWARENESS.touchesMin / TOUCH_SCALE_MAX) * 100}%` }}>
                      {AWARENESS.touchesMin.toLocaleString("en-US")}
                    </span>
                    <span className="absolute -translate-x-1/2" style={{ left: `${(AWARENESS.touchesMax / TOUCH_SCALE_MAX) * 100}%` }}>
                      {AWARENESS.touchesMax.toLocaleString("en-US")}
                    </span>
                    <span className="absolute right-0">{TOUCH_SCALE_MAX.toLocaleString("en-US")}</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-5 border-t border-zinc-100 pt-4 text-sm leading-relaxed text-zinc-700">{AWARENESS.note}</p>
            <div className="mt-3">
              <SourceChip source={AWARENESS.source} />
            </div>
          </Item>
          <Item
            whileHover={{ y: -3 }}
            className="rounded-xl border border-achala/25 bg-[#fdf5f5] p-5 transition-shadow hover:shadow-lg"
          >
            <Headset className="h-5 w-5 text-achala" />
            <p className="mt-3 text-sm font-semibold text-zinc-950">Dedicated SDR</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{AWARENESS.sdr}</p>
          </Item>
        </div>
      </Section>
    </Reveal>
  );
}
