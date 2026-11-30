"use client";

import { Check, X, Landmark, Handshake, TrendingUp, ShieldCheck, CalendarDays, IndianRupee, ArrowLeftRight } from "lucide-react";
import { Reveal, Item, ChapterHeader, StatTile, Section, SourceChip, IntegrityChip, KV } from "../primitives";
import { OBJECTIVE, INR_RECONCILIATION, FEB_MILESTONE } from "@/data/commercial";
import { aed } from "@/lib/format";

export default function Ch01() {
  const t = OBJECTIVE.termsSnapshot;
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="01"
        kicker="Chapter 01 · The mandate"
        title="A defined new-logo target with evidence-based commercial success criteria"
        lead="The Onsite Sales Consultant leads UAE GTM, sales and revenue generation from Dubai, with the offshore Chief Growth Officer as Achala's single point of contact. Only new-logo UAE business counts; GCC awareness remains a separate workstream."
      />

      <Section title="The commercial mandate" caption="What this engagement commits to deliver">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            accent
            animate
            rawValue={OBJECTIVE.aed}
            value={aed(OBJECTIVE.aed)}
            label="New-business objective"
            sub="USD 500,000 converted at 3.6725 — qualifying net new-logo value signed by 2 July 2027"
            source={{ doc: "A", location: "§1.1", usd: 500000 }}
          />
          <StatTile value="180 days" label="Onsite execution window" sub="Physical execution 4 January – 2 July 2027 inclusive, from Dubai" source={{ doc: "A", location: "§1.1" }} />
          <StatTile value="9 wins" label="Across five acquisition routes" sub="Illustrative deal mix reconciled to the monthly closure calendar" source={{ doc: "A", location: "§4.1 Table 11" }} />
          <StatTile value="813" label="UAE target universe" sub="8 industry groups × 3 engagement tiers — proposed quotas, not a verified directory" source={{ doc: "A", location: "§3.1 Table 7" }} />
        </div>
      </Section>

      <Section title="Engagement model" caption="Who does what — single point of contact discipline">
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

      <Section title="180-day arc" caption="From signing to settlement — presenter walkthrough strip">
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
        right={<IntegrityChip label="Signed net value only — no double counting" tone="neutral" />}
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

      <Section title="Commercial terms snapshot" caption="Every figure AED — source shown">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatTile value={aed(t.funding.aed)} label={t.funding.label} sub="December 41,860 · January 12,698 · February–June 24,698 each" source={t.funding.source} />
          <StatTile value={aed(t.ceiling.aed)} label="Planned funding ceiling" sub="Includes the AED 1,624 approval-only reserve; excludes commission and delivery costs" source={t.ceiling.source} />
          <StatTile value={aed(t.retainer.aed)} label="Gross consulting retainer" sub="AED 60,000 personal fees + AED 12,000 SDR allocation — SDR included in the retainer" source={t.retainer.source} />
          <StatTile accent value={`${t.commission.pct}%`} label={t.commission.label} sub="Uncapped; payable within 30 days of corresponding collections, regardless of achievement" source={t.commission.source} />
          <StatTile accent value={aed(t.refundCap.aed)} label="Voluntary refund cap" sub="Up to 70% of eligible personal consulting fees, proportionate to shortfall" source={t.refundCap.source} />
          <Item whileHover={{ y: -3 }} className="flex flex-col justify-between rounded-xl border border-zinc-950 bg-zinc-950 p-5 text-white transition-shadow hover:shadow-xl">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                <ShieldCheck className="h-3.5 w-3.5 text-achala" /> The decision being asked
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

      <Section title="Mandate definition" caption="Scope boundaries restated verbatim from the proposal">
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

      <Section
        title="CEO discussion figures — reconciled, not replaced"
        caption="The INR examples from the leadership conversation mapped against the documented AED schedule"
        right={<IntegrityChip label="Discussion context — the AED schedule governs every calculator" tone="amber" />}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Item whileHover={{ y: -3 }} className="rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <IndianRupee className="h-4 w-4 text-achala" /> INR ~45 lakh total
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">{INR_RECONCILIATION.note}</p>
          </Item>
          <Item whileHover={{ y: -3 }} className="rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <ArrowLeftRight className="h-4 w-4 text-achala" /> INR 8 lakh / month example
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">{INR_RECONCILIATION.monthly}</p>
          </Item>
          <Item whileHover={{ y: -3 }} className="rounded-xl border border-achala/25 bg-[#fdf5f5] p-5 transition-shadow hover:shadow-lg">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-achala">
              <CalendarDays className="h-4 w-4" /> The February milestone — {aed(FEB_MILESTONE.aed)}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">{FEB_MILESTONE.note}</p>
          </Item>
        </div>
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <IntegrityChip label={INR_RECONCILIATION.integrity} tone="neutral" />
          <SourceChip source={{ doc: "A", location: "§10.4 Table 47 — the authoritative money schedule" }} />
        </Item>
      </Section>
    </Reveal>
  );
}
