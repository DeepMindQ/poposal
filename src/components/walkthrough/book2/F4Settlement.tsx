"use client";

/**
 * Book II · F4 — Commission / refund reconciliation & settlement frameworks.
 * The 16-line settlement statement plus Options A / B / C, each with both
 * parties' positions, incentives and contractual implications. Option A — the
 * submitted proposal — is the default reference position; B and C are
 * discussion frameworks requiring mutual written agreement.
 */

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Scale, Info, Handshake, ArrowLeftRight } from "lucide-react";
import { Reveal, Item, Section, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import { Slider } from "@/components/ui/slider";
import { ModuleHeader } from "./chrome";
import {
  computeSettlement,
  SETTLEMENT_DEFAULTS,
  SETTLEMENT_BASE,
  SETTLEMENT_NOTES,
  OPTION_COMPARISON,
} from "@/data/commercial";
import { usdToAed } from "@/data/commercial/fx";
import { aed, aedShort, aedNum, pct, usdSource } from "@/lib/format";

const ACHIEVED_PRESETS_USD = [0, 100000, 200000, 300000, 400000, 500000, 625000];

export default function F4Settlement() {
  const [achievedUsd, setAchievedUsd] = useState(200000);
  const [collectionsUsd, setCollectionsUsd] = useState(120000);
  const [commissionPaidAed, setCommissionPaidAed] = useState(0);

  const achievedAed = usdToAed(achievedUsd);
  const collectionsAed = usdToAed(collectionsUsd);

  const S = useMemo(
    () =>
      computeSettlement({
        achievedAed,
        reliefAed: 0,
        monthsPaid: 6,
        assetReductionPct: 0,
        collectionsAed,
        commissionPaidAed,
      }),
    [achievedAed, collectionsAed, commissionPaidAed]
  );

  const [option, setOption] = useState<"A" | "B" | "C">("A");
  const O = S.options[option];
  const cmp = OPTION_COMPARISON[option];

  const statement: { k: string; v: string; mono?: boolean; note?: string }[] = [
    { k: "Agreed commercial target", v: aed(S.targetAed), mono: true, note: "USD 500,000 × 3.6725 — no relief applied in this calculator" },
    { k: "Actual eligible signed business", v: aed(S.achievedAed), mono: true, note: "Net qualifying value (Table 4 basis)" },
    { k: "Target achievement", v: pct(S.achievementPct, 1), mono: true },
    { k: "Commercial shortfall", v: pct(S.shortfallPct, 1), mono: true },
    { k: "Gross consulting compensation", v: aed(S.grossCompensationAed), mono: true, note: "Six months × AED 12,000" },
    { k: "Included SDR compensation", v: aed(S.sdrAllocationAed), mono: true, note: "Inside the retainer — never personal earnings, never in the refund base" },
    { k: "Eligible personal consulting compensation", v: aed(S.eligiblePersonalFeesAed), mono: true, note: "Six months × AED 10,000" },
    { k: "Maximum eligible refund", v: aed(S.maximumRefundAed), mono: true, note: "70% of personal fees, capped at AED 42,000 (full term)" },
    { k: "Achievement-linked refund", v: aed(S.achievementLinkedRefundAed), mono: true, note: "42,000 × shortfall % — full-term base formula" },
    { k: "Commission accrued", v: aed(S.commissionAccruedAed), mono: true, note: "2.85% × net qualifying signed value" },
    { k: "Commission eligible against collections", v: aed(S.commissionEligibleAed), mono: true, note: "2.85% × qualifying collections — payment follows cash, not signatures" },
    { k: "Commission already paid", v: aed(S.commissionPaidAed), mono: true, note: "Within 30 days of corresponding collections" },
    { k: "Outstanding commission", v: aed(S.outstandingCommissionAed), mono: true, note: "Accrued minus paid — accrual is never treated as cash received" },
    { k: "Conditional refund liability", v: aed(S.refundLiabilityAed), mono: true, note: "Settled by 30 July 2027, subject to §11.3 relief and Table 52 asset adjustments" },
    { k: "Final settlement payable by either party", v: `${option} — Achala pays ${aedShort(O.achalaPaysAed)} · consultant pays ${aedShort(O.consultantPaysAed)}`, mono: true },
    { k: "Consultant's net personal earnings", v: aed(O.consultantNetAed), mono: true, note: `Cash actually received to date: ${aedShort(O.consultantCashReceivedAed)}` },
    { k: "Achala's residual programme expenditure", v: aed(O.achalaNetExpenditureAed), mono: true, note: "Scheduled funding − refund + commission paid — mandate economics; delivery economics live in F1–F3" },
  ];

  return (
    <Reveal className="space-y-2">
      <ModuleHeader
        num="F4"
        kicker="Book II · Financial simulator — module 04"
        title="Commission & refund reconciliation — three settlement frameworks"
        lead="The CEO's question, answered structurally: should the 2.85% commission and the voluntary performance refund settle independently, or as one conversation? Option A is the submitted proposal and stays the default reference position; Options B and C exist to be negotiated, not imposed."
      />

      <Section
        title="Settlement inputs — judgment controls"
        caption="Set achievement, collections and commission already paid; the statement and all three options recompute instantly"
        right={<IntegrityChip label="Constants verified from Doc A §10.5 / §12.1" tone="neutral" />}
      >
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="space-y-6 border-b border-zinc-100 p-6 lg:col-span-1 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex items-baseline justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Eligible signed business</label>
                  <span className="font-mono text-xs text-zinc-500">{usdSource(achievedUsd)}</span>
                </div>
                <Slider value={[Math.min(achievedUsd, 625000)]} min={0} max={625000} step={25000} onValueChange={(v) => setAchievedUsd(v[0])} className="mt-3 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala" aria-label="Eligible signed business" />
                <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">The CEO&apos;s worked example sits at USD 200,000 — 40% achievement, 60% shortfall.</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Qualifying collections to date</label>
                  <span className="font-mono text-xs text-zinc-500">{usdSource(collectionsUsd)}</span>
                </div>
                <Slider value={[Math.min(collectionsUsd, 625000)]} min={0} max={625000} step={25000} onValueChange={(v) => setCollectionsUsd(v[0])} className="mt-3 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala" aria-label="Qualifying collections to date" />
                <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">Collections gate commission payment — 2.85% within 30 days of cash, not of signature.</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700">Commission already paid</label>
                  <span className="font-mono text-xs text-zinc-500">{aedShort(commissionPaidAed)}</span>
                </div>
                <Slider value={[commissionPaidAed]} min={0} max={Math.round(S.commissionAccruedAed)} step={1000} onValueChange={(v) => setCommissionPaidAed(v[0])} className="mt-3 [&_[data-slot=slider-range]]:bg-zinc-800 [&_[data-slot=slider-thumb]]:border-zinc-700" aria-label="Commission already paid" />
                <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">Paid commission is never clawed back in any option — the offset guard in B and C.</p>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {ACHIEVED_PRESETS_USD.map((u) => (
                  <button key={u} onClick={() => setAchievedUsd(u)} aria-pressed={achievedUsd === u} className={`h-8 rounded-md border font-mono text-[10px] font-semibold transition-colors ${achievedUsd === u ? "border-achala bg-[#fdf2f2] text-achala" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"}`}>
                    {u === 0 ? "0" : `${u / 1000}K`}
                  </button>
                ))}
              </div>
              <SourceChip source={SETTLEMENT_NOTES.source} />
            </div>

            <div className="relative p-6 lg:col-span-2">
              <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">The settlement statement</p>
              <div className="achala-scroll mt-3 max-h-[420px] overflow-y-auto pr-1">
                {statement.map((row) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-6 border-b border-zinc-100 py-2.5">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-700">{row.k}</p>
                      {row.note ? <p className="mt-0.5 text-[10px] leading-relaxed text-zinc-400">{row.note}</p> : null}
                    </div>
                    <p className={`shrink-0 text-xs ${row.mono ? "font-mono font-semibold text-zinc-950" : "text-zinc-700"}`}>{row.v}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-zinc-400">{SETTLEMENT_NOTES.doubleRecovery}</p>
            </div>
          </div>
        </Item>
      </Section>

      <Section
        title="Settlement frameworks — A, B, C"
        caption="Select a framework to inspect; the default reference position is always A"
        right={<IntegrityChip label={SETTLEMENT_NOTES.default} tone="amber" />}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(["A", "B", "C"] as const).map((id) => {
            const o = S.options[id];
            const isActive = option === id;
            return (
              <button
                key={id}
                onClick={() => setOption(id)}
                aria-pressed={isActive}
                className={`rounded-xl border p-5 text-left transition-all ${isActive ? "border-achala bg-[#fdf5f5] shadow-[0_10px_36px_-16px_rgba(211,0,0,0.5)]" : "border-zinc-200 bg-white hover:border-zinc-300"}`}
              >
                <div className="flex items-baseline justify-between">
                  <p className={`text-sm font-semibold ${isActive ? "text-achala" : "text-zinc-900"}`}>{o.name}</p>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">{id}</span>
                </div>
                <div className="mt-4 space-y-1.5 font-mono text-[11px]">
                  <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">Achala pays</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(o.achalaPaysAed))}</span></p>
                  <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">Consultant pays</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(o.consultantPaysAed))}</span></p>
                  <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">Consultant net</span><span className="font-semibold text-achala">{aedNum(Math.round(o.consultantNetAed))}</span></p>
                  <p className="flex justify-between text-zinc-600"><span className="text-zinc-400">Achala net expenditure</span><span className="font-semibold text-zinc-900">{aedNum(Math.round(o.achalaNetExpenditureAed))}</span></p>
                </div>
                {id === "A" ? <p className="mt-3 rounded-full border border-zinc-300 bg-white px-2.5 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wider text-zinc-500">Default reference position</p> : null}
                {id === "B" ? <p className="mt-3 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wider text-amber-700">Requires mutual written agreement</p> : null}
                {id === "C" ? <p className="mt-3 rounded-full border border-achala/30 bg-[#fdf2f2] px-2.5 py-0.5 text-center text-[9px] font-semibold uppercase tracking-wider text-achala">Alternative — negotiate & approve</p> : null}
              </button>
            );
          })}
        </div>

        <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="border-b border-zinc-100 px-5 py-3">
            <p className="flex items-center gap-2 text-xs font-semibold text-zinc-950">
              <Scale className="h-4 w-4 text-achala" /> Option {option} — {O.name}: guardrails and implications
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="space-y-3 border-b border-zinc-100 p-5 lg:border-b-0 lg:border-r">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Calculation guardrails — enforced in code</p>
              {O.guardNotes.map((g) => (
                <p key={g} className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" /> {g}
                </p>
              ))}
            </div>
            <div className="p-5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Comparison matrix</p>
              <dl className="mt-3 space-y-2">
                {[
                  ["Achala's position", cmp.achalaPosition],
                  ["Consultant's position", cmp.consultantPosition],
                  ["Commission treatment", cmp.commissionTreatment],
                  ["Refund treatment", cmp.refundTreatment],
                  ["Cash settlement", cmp.cashSettlement],
                  ["Incentives", cmp.incentives],
                  ["Accountability", cmp.accountability],
                  ["Advantages", cmp.advantages],
                  ["Disadvantages", cmp.disadvantages],
                  ["Contractual", cmp.contractual],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[130px_1fr] gap-3 border-b border-zinc-100 pb-2 last:border-b-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">{k}</dt>
                    <dd className="text-[11px] leading-relaxed text-zinc-600">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Item>

        <Item className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-semibold text-zinc-900">Both parties at {pct(S.achievementPct, 0)} achievement — the reconciliation view</p>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Fees retained (A)</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950"><AnimatedNumber value={S.eligiblePersonalFeesAed - S.achievementLinkedRefundAed} format={(v) => aedShort(v)} /></p>
            </div>
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Commission accrued</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950"><AnimatedNumber value={S.commissionAccruedAed} format={(v) => aedShort(v)} /></p>
            </div>
            <div className="rounded-lg border border-achala/25 bg-[#fdf5f5] p-3">
              <p className="text-[10px] uppercase tracking-wider text-achala">Consultant net (selected option)</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-achala"><AnimatedNumber value={O.consultantNetAed} format={(v) => aedShort(v)} /></p>
            </div>
            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">Achala net (selected option)</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950"><AnimatedNumber value={O.achalaNetExpenditureAed} format={(v) => aedShort(v)} /></p>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">{SETTLEMENT_NOTES.example.note}</p>
        </Item>
      </Section>

      <Section title="Why these three frameworks exist" caption="The CEO's observation in one screen — commission earned while a refund is due">
        <Item className="grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-white p-6 lg:grid-cols-3">
          <div className="lg:border-r lg:border-zinc-100 lg:pr-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-zinc-900"><Handshake className="h-4 w-4 text-achala" /> The observation</p>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">At {usdSource(200000)} signed: commission accrued {aedShort(S.commissionAccruedAed)} while a refund of {aedShort(S.achievementLinkedRefundAed)} is due — money moves both directions at settlement. Not a contradiction: commission rewards value created; the refund bounds the fee outcome on the missed target. Whether the two should interact is a legitimate commercial question.</p>
          </div>
          <div className="lg:border-r lg:border-zinc-100 lg:pr-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-zinc-900"><ArrowLeftRight className="h-4 w-4 text-achala" /> The discipline</p>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">Whatever the choice: SDR compensation never enters personal earnings; accrual is never treated as cash; paid commission is never clawed back; earned commission is never automatically forfeited; no option double-recovers or double-deducts. These are enforced in the calculation logic itself, not in the copy.</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-zinc-900"><motion.span className="inline-block h-4 w-4 rounded-full border-2 border-achala" /> The decision framing</p>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">A costs nothing to adopt — it is the submitted proposal. B is a settlement-hygiene variant needing a signature. C re-architects the incentive relationship and needs real negotiation: measurement of R, relief treatment and corridor bounds. The walkthrough presents all three; nothing changes without mutual written agreement.</p>
          </div>
        </Item>
      </Section>
    </Reveal>
  );
}
