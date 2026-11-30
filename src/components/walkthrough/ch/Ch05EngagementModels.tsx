"use client";

import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BadgeCheck, DoorOpen, Hammer, Undo2, ListChecks, type LucideIcon } from "lucide-react";
import { Reveal, Item, ChapterHeader, Section, StatTile, SourceChip, IntegrityChip, KV } from "../primitives";
import {
  METHODOLOGY,
  EVIDENCE_CLASSES,
  PRICING,
  ENGAGEMENT_PATTERN,
  PRIORITY_CRITERIA,
  PRIORITY_RULE,
} from "@/data/commercial";
import { pct } from "@/lib/format";

const PATTERN_STAGES: { icon: LucideIcon; tag: string; name: string; definition: string; accent?: boolean }[] = [
  {
    icon: DoorOpen,
    tag: "Stage 01 · Paid",
    name: ENGAGEMENT_PATTERN.entry.name,
    definition: ENGAGEMENT_PATTERN.entry.definition,
    accent: true,
  },
  {
    icon: Hammer,
    tag: "Stage 02 · Milestone-priced",
    name: ENGAGEMENT_PATTERN.core.name,
    definition: ENGAGEMENT_PATTERN.core.definition,
  },
  {
    icon: Undo2,
    tag: "Default AED 0",
    name: ENGAGEMENT_PATTERN.credit.name,
    definition: ENGAGEMENT_PATTERN.credit.definition,
  },
];

export default function Ch05() {
  const [step, setStep] = useState(0);
  const sel = METHODOLOGY[step];
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="05"
        kicker="Chapter 05 · How Achala sells"
        title="Bounded entry engagements that earn the larger scope"
        lead="Research to commercial decision is a controlled method: every hypothesis passes an eight-step process before money or time is committed. Entry engagements are paid and bounded; core scope is milestone-priced and mobilises only on a signed PO/SOW — evidence, not enthusiasm, buys the larger scope."
      />

      <Section
        title="Research to commercial decision — eight controlled steps"
        caption="Select a step — every hypothesis passes all eight before money or time is committed"
        right={<span className="font-mono text-[11px] text-zinc-400">{String(step + 1).padStart(2, "0")} / 08</span>}
      >
        <Item className="rounded-xl border border-zinc-200 bg-white p-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {METHODOLOGY.map((m, i) => {
              const active = i === step;
              return (
                <button
                  key={m.step}
                  onClick={() => setStep(i)}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    active ? "border-achala bg-achala" : "border-zinc-200 bg-white hover:border-zinc-400 hover:bg-zinc-50"
                  }`}
                >
                  <span className={`font-mono text-[10px] font-semibold ${active ? "text-white/75" : "text-achala"}`}>
                    {m.step.slice(0, 2)}
                  </span>
                  <span className={`mt-0.5 block text-[11px] font-semibold leading-tight ${active ? "text-white" : "text-zinc-900"}`}>
                    {m.step.slice(3)}
                  </span>
                </button>
              );
            })}
          </div>
        </Item>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={sel.step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 rounded-xl border border-zinc-200 bg-white p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-achala">Step {sel.step}</p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Controlled method</span>
            </div>
            <div className="mt-2">
              <KV k="Evidence required" v={sel.evidence} />
              <KV k="Decision to make" v={sel.decision} />
              <KV k="Control" v={sel.control} />
              <KV
                k="Accountable role"
                v={
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5 text-achala" /> {sel.role}
                  </span>
                }
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </Section>

      <Section
        title="Evidence classification and limits"
        caption="What each class of statement is allowed to claim"
        right={<IntegrityChip label="Customer validated — none established in this revision" tone="amber" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EVIDENCE_CLASSES.map((e, i) => (
            <Item
              key={e.name}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-lg"
            >
              <span className="font-mono text-[10px] font-semibold text-achala">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1.5 text-sm font-semibold leading-snug tracking-tight text-zinc-950">{e.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{e.definition}</p>
            </Item>
          ))}
        </div>
      </Section>

      <Section title="The engagement pattern" caption="Bounded entry that earns the larger scope — never an open-ended pitch">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {PATTERN_STAGES.map((s, i) => (
            <Fragment key={s.name}>
              {i > 0 && (
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  <ArrowRight className="h-5 w-5 shrink-0 rotate-90 text-achala lg:rotate-0" />
                </motion.div>
              )}
              <Item
                whileHover={{ y: -3 }}
                className={`flex-1 rounded-xl border p-5 transition-shadow hover:shadow-lg ${
                  s.accent ? "border-achala/25 bg-[#fdf5f5]" : "border-zinc-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <s.icon className={`h-5 w-5 ${s.accent ? "text-achala" : "text-zinc-400"}`} />
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                      s.accent ? "border-achala/30 bg-white text-achala" : "border-zinc-200 bg-zinc-50 text-zinc-500"
                    }`}
                  >
                    {s.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold leading-snug tracking-tight text-zinc-950">{s.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{s.definition}</p>
              </Item>
            </Fragment>
          ))}
        </div>

        <Item className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
            <ListChecks className="h-4 w-4 text-achala" /> Commercial discipline
          </p>
          <ul className="mt-4 space-y-2.5">
            {ENGAGEMENT_PATTERN.rules.map((r) => (
              <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-zinc-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-achala" /> {r}
              </li>
            ))}
          </ul>
        </Item>
      </Section>

      <Section title="Pricing framework" caption="Proposed blended offshore billing band — gated on validated cost">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <StatTile
            accent
            value={`AED ${Math.round(PRICING.bandAedLow)} – ${Math.round(PRICING.bandAedHigh)} / hour`}
            label="Blended offshore rate band"
            sub={`Source USD ${PRICING.bandUsdLow}–${PRICING.bandUsdHigh} per hour blended offshore, customer-facing billing rates`}
            source={PRICING.source}
          />
          <Item className="rounded-xl border border-zinc-200 bg-white px-5 py-2 lg:col-span-2">
            <KV k="Basis" v={PRICING.basis} />
            <KV k="Exclusions" v={PRICING.exclusions} />
            <KV k="Margin gate" v={PRICING.marginGate} />
          </Item>
        </div>
        <Item className="mt-4 flex flex-wrap items-center gap-2">
          <IntegrityChip label="Do not quote until cost is validated" tone="amber" />
          <span className="text-[11px] text-zinc-400">Basis and gate restated from the account pricing assumptions in Document C.</span>
        </Item>
      </Section>

      <Section title="Pursuit priority scoring" caption="Weighted 1–5 scoring — percentages appear only when every criterion has a score">
        <Item className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="grid gap-x-10 sm:grid-cols-2">
            {PRIORITY_CRITERIA.map((c, i) => {
              const top = c.weight >= 0.2;
              return (
                <div key={c.criterion} className="flex items-center justify-between gap-3 border-b border-zinc-100 py-3">
                  <span className="flex min-w-0 items-baseline gap-2.5">
                    <span className="font-mono text-[10px] font-semibold text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate text-sm text-zinc-800">{c.criterion}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      top ? "border-achala/30 bg-[#fdf2f2] text-achala" : "border-zinc-200 bg-zinc-50 text-zinc-600"
                    }`}
                  >
                    {pct(c.weight * 100)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-500">{PRIORITY_RULE}</p>
        </Item>
      </Section>
    </Reveal>
  );
}
