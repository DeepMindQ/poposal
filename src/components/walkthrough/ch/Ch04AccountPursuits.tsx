"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Globe2, Layers, ListChecks } from "lucide-react";
import { Reveal, Item, ChapterHeader, StatTile, Section, SourceChip, IntegrityChip } from "../primitives";
import { DossierTabs } from "./Ch04DossierTabs";
import { ACCOUNTS, PORTFOLIO, FX_USD_AED } from "@/data/commercial";
import { aed, aedNum, aedShort, usdSource } from "@/lib/format";

const aedRange = (lo: number, hi: number): string => `AED ${aedNum(lo)} – ${aedNum(hi)}`;

function joinSegments(raw: string): string {
  return raw
    .split(/\s*\|\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
    .join("  ·  ");
}

export default function Ch04() {
  const [selected, setSelected] = useState<number>(0);
  const acct = ACCOUNTS[selected] ?? ACCOUNTS[0];

  const largest = ACCOUNTS.reduce((m, a) => (a.potentialHighAed > m.potentialHighAed ? a : m), ACCOUNTS[0]);
  const smallest = ACCOUNTS.reduce((m, a) => (a.potentialHighAed < m.potentialHighAed ? a : m), ACCOUNTS[0]);

  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="04"
        kicker="Chapter 04 · Account preparedness"
        title="Ten accounts, twenty opportunity hypotheses — prepared for pursuit, honestly labelled"
        lead={`${usdSource(PORTFOLIO.lowUsd)} – ${usdSource(PORTFOLIO.highUsd)} of research hypotheses across ten prepared dossiers, shown in AED at the fixed planning rate. This is explicitly not qualified pipeline: every dossier carries a thesis, evidence with source URLs, a buying centre, a five-stage play and hour-based sizing — all held at hypothesis until validated in the field.`}
      />

      <Section
        title="Portfolio at a glance"
        caption="Document C · 00 Account Portfolio — the arithmetic of prepared hypotheses, not won business"
        right={<SourceChip source={PORTFOLIO.source} />}
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatTile
            accent
            value={`${aedShort(PORTFOLIO.lowAed)} – ${aedShort(PORTFOLIO.highAed)}`}
            label="Net non-overlapping potential"
            sub={`${usdSource(PORTFOLIO.lowUsd)} – ${usdSource(PORTFOLIO.highUsd)} converted at ${FX_USD_AED} — planning range, not forecast`}
            source={PORTFOLIO.source}
          />
          <StatTile
            value={String(PORTFOLIO.hypotheses)}
            label="Opportunity hypotheses"
            sub="2 per account — each with thesis, evidence, buying centre, play and hour-based sizing"
          />
          <StatTile
            value={aed(largest.potentialHighAed)}
            label={`Largest dossier · ${largest.name}`}
            sub={`${largest.industry} — potential high, converted from ${usdSource(largest.potentialHighUsd)}`}
          />
          <StatTile
            value={aed(smallest.potentialHighAed)}
            label={`Smallest dossier · ${smallest.name}`}
            sub={`${smallest.industry} — potential high, converted from ${usdSource(smallest.potentialHighUsd)}`}
          />
        </div>
        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <IntegrityChip label="Not validated" tone="red" />
          <IntegrityChip label="Research hypotheses — not pipeline" tone="amber" />
          <span className="text-[11px] leading-relaxed text-zinc-500">
            {PORTFOLIO.integrity}
          </span>
        </Item>
      </Section>

      <Section
        title="Select an account dossier"
        caption="Ten prepared dossiers — select to inspect thesis, evidence, buying centre, play and sizing"
        right={<IntegrityChip label={`${ACCOUNTS.length} accounts · ${PORTFOLIO.hypotheses} hypotheses`} tone="neutral" />}
      >
        <Item className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {ACCOUNTS.map((a, i) => {
            const active = i === selected;
            return (
              <motion.button
                key={a.id}
                type="button"
                onClick={() => setSelected(i)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-pressed={active}
                className={`relative flex flex-col rounded-xl border p-4 text-left transition-shadow duration-200 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] ${
                  active
                    ? "border-achala bg-[#fdf2f2] shadow-[0_8px_28px_-16px_rgba(211,0,0,0.45)]"
                    : "border-zinc-200 bg-white hover:border-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      active ? "bg-achala text-white" : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {a.id}
                  </span>
                  <span
                    className={`text-[10px] font-medium uppercase tracking-wider ${
                      active ? "text-achala" : "text-zinc-400"
                    }`}
                  >
                    {a.industry}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug text-zinc-950">{a.name}</p>
                <p className="mt-2 font-mono text-xs text-zinc-900">
                  {aedRange(a.potentialLowAed, a.potentialHighAed)}
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-wider text-zinc-500">{a.qualification}</p>
                <span
                  className={`absolute left-0 top-4 h-8 w-[3px] rounded-full ${
                    active ? "bg-achala" : "bg-zinc-200"
                  }`}
                />
              </motion.button>
            );
          })}
        </Item>
      </Section>

      <Section
        title="Dossier detail"
        caption="Thesis · priorities · evidence · opportunities · buying centre · play · sizing & replication"
        right={
          <div className="flex flex-wrap items-center gap-2">
            <IntegrityChip label="Hypothesis — no verified procurement requirement" tone="amber" />
            <span className="font-mono text-[11px] text-zinc-400">
              Dossier {acct.id} / {String(ACCOUNTS.length).padStart(2, "0")}
            </span>
          </div>
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={acct.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                      {acct.id}
                    </span>
                    <h4 className="text-xl font-semibold tracking-tight text-zinc-950">{acct.name}</h4>
                    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                      <Compass className="mr-1 h-3 w-3 text-achala" />
                      {acct.industry}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                    <Globe2 className="h-3.5 w-3.5 shrink-0 text-achala" />
                    <span className="font-mono">{joinSegments(acct.website)}</span>
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-900">
                    <Layers className="h-3.5 w-3.5 text-achala" />
                    {aedRange(acct.potentialLowAed, acct.potentialHighAed)}
                    <span className="text-[10px] font-normal text-zinc-400">
                      source USD {aedNum(acct.potentialLowUsd)}–{aedNum(acct.potentialHighUsd)}
                    </span>
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <IntegrityChip label="Hypothesis — no verified procurement requirement" tone="amber" />
                  <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                    Qualification: {acct.qualification}
                  </span>
                </div>
              </div>
              <div className="mt-4 rounded-r-lg border-l-[3px] border-achala bg-zinc-50 px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-achala">Acquisition thesis</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{acct.thesis}</p>
              </div>
            </div>

            <DossierTabs account={acct} />

            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <ListChecks className="h-4 w-4 shrink-0 text-achala" />
              <p className="text-xs leading-relaxed text-zinc-600">
                Dossier {acct.id} — {acct.name} · qualification status{" "}
                <span className="font-semibold text-zinc-900">{acct.qualification}</span> ·{" "}
                {acct.currentStatus}
              </p>
              <IntegrityChip label="Not contacted / not qualified" tone="neutral" />
            </div>
          </motion.div>
        </AnimatePresence>
      </Section>
    </Reveal>
  );
}
