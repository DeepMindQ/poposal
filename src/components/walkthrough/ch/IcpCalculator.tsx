"use client";

/**
 * ICP qualification calculator, embedded in the target-market screen.
 * Adjust ~20 attributes; judge the modeled addressable band and the coverage
 * concentration against the verified 813-account execution allocation.
 * Integrity rule (enforced in the engine): gates NEVER scale the 813.
 */

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Filter, Building2, Layers, Users, RefreshCcw, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Item, Section, SourceChip, IntegrityChip, AnimatedNumber } from "../primitives";
import {
  UAE_DEMOGRAPHY,
  EMPLOYEE_GATES,
  REVENUE_GATES_AED,
  ICP_ATTRIBUTE_FAMILIES,
  ICP_NOTES,
  computeAddressable,
  STAKEHOLDER_RECORDS,
  SDR_CAPACITY,
  CONSULTANT_CAPACITY,
} from "@/data/commercial";
import { useIcpStore } from "@/lib/icp-store";
import { aed, aedNum, pct } from "@/lib/format";

const VERIFIED_ALLOCATION = 813;

function GateButtons<T extends number>({
  options,
  value,
  onChange,
  format,
  label,
}: {
  options: readonly T[];
  value: number;
  onChange: (v: T) => void;
  format: (v: T) => string;
  label: string;
}) {
  return (
    <div className="min-w-0">
      <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            aria-pressed={value === o}
            className={`h-9 rounded-md border px-3 font-mono text-xs font-semibold transition-colors ${
              value === o ? "border-achala bg-[#fdf2f2] text-achala" : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
            }`}
          >
            {format(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

function FitSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between">
        <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
        <span className="font-mono text-[11px] text-zinc-700">{value}</span>
      </div>
      <Slider
        value={[value]}
        min={0}
        max={100}
        step={5}
        onValueChange={(v) => onChange(v[0])}
        className="mt-2 [&_[data-slot=slider-range]]:bg-achala [&_[data-slot=slider-thumb]]:border-achala"
        aria-label={label}
      />
    </div>
  );
}

const VERDICT_STYLES: Record<string, { border: string; label: string }> = {
  comfortable: { border: "border-zinc-300 bg-zinc-50 text-zinc-700", label: "Comfortable depth beyond the allocation" },
  ambitious: { border: "border-amber-300 bg-amber-50 text-amber-800", label: "Ambitious; stress-test against field evidence" },
  "over-concentrated": { border: "border-achala/40 bg-[#fdf2f2] text-achala", label: "Concentration risk; needs a management call" },
  "allocation-exceeds-band": { border: "border-achala bg-achala text-white", label: "Allocation exceeds the modeled band; revisit" },
};

export default function IcpCalculator() {
  const s = useIcpStore();
  const result = useMemo(() => computeAddressable(s), [s]);

  const funnelPct = (v: number) => `${pct((v / UAE_DEMOGRAPHY.registeredBusinesses) * 100, 3)} of registered`;

  return (
    <Section
      title="ICP qualification calculator"
      caption="Set the gates and the modeled addressable band updates instantly, with the coverage-concentration judgment alongside. The 813 verified allocation is never auto-scaled."
      right={<IntegrityChip label="Modeled bands; no verified company-level intersection data" tone="amber" />}
    >
      <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="grid grid-cols-1 xl:grid-cols-5">
          {/* ---------------- controls ---------------- */}
          <div className="space-y-6 border-b border-zinc-100 p-6 xl:col-span-2 xl:border-b-0 xl:border-r">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">
                <Filter className="h-4 w-4 text-achala" /> ICP gates
              </p>
              <button onClick={s.reset} className="flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 text-[10px] text-zinc-500 hover:border-achala hover:text-achala">
                <RefreshCcw className="h-3 w-3" /> Reset to defaults
              </button>
            </div>

            <GateButtons
              label="Minimum employee strength"
              options={EMPLOYEE_GATES.map((g) => g.min)}
              value={s.minEmployees}
              onChange={(v) => s.setEmployees(v)}
              format={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K+` : `${v}+`)}
            />
            <GateButtons
              label="Minimum annual revenue (AED)"
              options={REVENUE_GATES_AED}
              value={s.minRevenueAed}
              onChange={(v) => s.setRevenue(v)}
              format={(v) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(v % 1_000_000 === 0 ? 0 : 3)}M` : `${v}`)}
            />
            <GateButtons
              label="Emirate coverage"
              options={[1, 3, 5, 7] as const}
              value={s.emirates}
              onChange={(v) => s.setEmirates(v)}
              format={(v) => (v === 7 ? "All 7" : `${v}/7`)}
            />

            <div className="space-y-4 rounded-lg border border-zinc-100 bg-zinc-50 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Qualitative fit scores (modeled)</p>
              <FitSlider label="Enterprise technology demand" value={s.technologyDemand} onChange={(v) => s.setFit("technologyDemand", v)} />
              <FitSlider label="Outsourcing & offshore suitability" value={s.outsourcingSuitability} onChange={(v) => s.setFit("outsourcingSuitability", v)} />
              <FitSlider label="Procurement accessibility" value={s.procurementAccessibility} onChange={(v) => s.setFit("procurementAccessibility", v)} />
              <FitSlider label="Decision-maker accessibility" value={s.decisionMakerAccess} onChange={(v) => s.setFit("decisionMakerAccess", v)} />
              <FitSlider label="Recurring business potential" value={s.recurringPotential} onChange={(v) => s.setFit("recurringPotential", v)} />
            </div>

            <div className="space-y-2 rounded-lg border border-achala/25 bg-[#fdf5f5] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-achala">Fixed principles, not toggleable</p>
              <p className="text-[11px] leading-relaxed text-zinc-600">100% non-IT end-customer organisations. IT companies, technology service providers and system integrators are excluded from the direct ICP and evaluated under the partner acquisition framework instead; 75 prospective delivery partners sit under progressive verification.</p>
              <p className="text-[11px] leading-relaxed text-zinc-600">Capability matching runs only against Achala&apos;s independently verifiable service evidence, case studies and delivery credentials. No assumed capabilities.</p>
            </div>

            <SourceChip source={ICP_NOTES.source} />
          </div>

          {/* ---------------- judgment panel ---------------- */}
          <div className="relative p-6 xl:col-span-3">
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-16 -translate-y-16 rounded-full bg-achala/[0.05] blur-2xl" />

            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Modeled addressable enterprise market</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-mono text-3xl font-semibold tracking-tight text-zinc-950">
                <AnimatedNumber value={result.low} format={(v) => aedNum(Math.round(v))} />
                <span className="mx-1 text-zinc-300">–</span>
                <AnimatedNumber value={result.high} format={(v) => aedNum(Math.round(v))} />
              </p>
              <p className="text-[11px] text-zinc-400">enterprises clear every gate; a band, never a verified count</p>
            </div>

            {/* funnel */}
            <div className="mt-5 space-y-1.5">
              {result.steps.map((step, i) => {
                const width = Math.max(4, (step.high / UAE_DEMOGRAPHY.registeredBusinesses) * 100);
                const widthLow = Math.max(2, (step.low / UAE_DEMOGRAPHY.registeredBusinesses) * 100);
                return (
                  <div key={step.label} className="group">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-[11px] text-zinc-600">{step.label}</p>
                      <p className="shrink-0 font-mono text-[10px] text-zinc-500">
                        {aedNum(Math.round(step.low))} – {aedNum(Math.round(step.high))}
                      </p>
                    </div>
                    <div className="relative mt-1 h-4 w-full overflow-hidden rounded-sm bg-zinc-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${width}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                        className={`h-full rounded-sm ${i === 0 ? "bg-zinc-800" : i === result.steps.length - 1 ? "bg-achala" : "bg-zinc-300"}`}
                        style={{ opacity: 0.85 }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(widthLow / width) * 100}%` }}
                          transition={{ duration: 0.5, delay: i * 0.04 + 0.1 }}
                          className={`h-full ${i === 0 ? "bg-zinc-950" : i === result.steps.length - 1 ? "bg-achala-deep" : "bg-zinc-400"}`}
                        />
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* concentration judgment */}
            <div className={`mt-5 rounded-lg border p-4 ${VERDICT_STYLES[result.verdict].border}`}>
              <p className="text-[10px] font-semibold uppercase tracking-wider">Coverage concentration: the honest bridge</p>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="font-mono text-lg font-semibold">813 ÷ band = {pct(result.concentrationLow, 0)}–{pct(result.concentrationHigh, 0)}</p>
                <span className="text-[10px] font-medium">{VERDICT_STYLES[result.verdict].label}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed opacity-90">{result.verdictNote}</p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-400"><Building2 className="h-3 w-3" /> Registered (discussion ref)</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{aedNum(UAE_DEMOGRAPHY.registeredBusinesses)}</p>
              </div>
              <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-400"><Layers className="h-3 w-3" /> Modeled penetration</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-950">{pct(result.penetrationLow, 2)}–{pct(result.penetrationHigh, 2)}</p>
              </div>
              <div className="rounded-lg border border-achala/25 bg-[#fdf5f5] p-3">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-achala"><Users className="h-3 w-3" /> Verified allocation</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-achala">{VERIFIED_ALLOCATION}, never auto-scaled</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
                {ICP_NOTES.allocation}
              </p>
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-600">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
                {ICP_NOTES.funnel}
              </p>
            </div>
          </div>
        </div>
      </Item>

      {/* ---------------- downstream coverage & capacity ---------------- */}
      <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-5 py-3">
          <p className="text-xs font-semibold text-zinc-950">Downstream coverage: what the gates connect to</p>
          <p className="mt-0.5 text-[10px] text-zinc-400">Derived arithmetic on verified tier standards and the SDR touch band; the meeting-rate is a labeled assumption</p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-zinc-100 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          <div className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Stakeholder records</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950">{aedNum(STAKEHOLDER_RECORDS.total)}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{STAKEHOLDER_RECORDS.note}</p>
          </div>
          <div className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">SDR touch capacity</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950">{aedNum(SDR_CAPACITY.touchesLow)}–{aedNum(SDR_CAPACITY.touchesHigh)}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{SDR_CAPACITY.note}</p>
          </div>
          <div className="p-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Consultant meeting capacity</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-950">~{CONSULTANT_CAPACITY.meetingsPerWeekDefault * CONSULTANT_CAPACITY.weeks}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">{CONSULTANT_CAPACITY.note}</p>
          </div>
        </div>
      </Item>

      {/* ---------------- attribute register ---------------- */}
      <Item className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-100 px-5 py-3">
          <p className="text-xs font-semibold text-zinc-950">The full attribute register: how each of the 20+ ICP attributes participates</p>
          <p className="mt-0.5 text-[10px] text-zinc-400">Numeric gates enter the funnel; qualitative gates are pass/fail at account level; fit scores shape the relevance band</p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-zinc-100 md:grid-cols-2 md:divide-y-0">
          {ICP_ATTRIBUTE_FAMILIES.map((fam) => (
            <div key={fam.family} className="border-zinc-100 p-5 md:border-r md:last:border-r-0">
              <p className="text-[11px] font-semibold text-zinc-950">{fam.family}</p>
              <p className="mt-0.5 text-[10px] text-zinc-400">{fam.caption}</p>
              <ul className="mt-3 space-y-2.5">
                {fam.controls.map((c) => (
                  <li key={c.id}>
                    <p className="flex items-center gap-2 text-xs font-medium text-zinc-800">
                      <span className={`inline-block h-1.5 w-1.5 rounded-full ${c.participates === "numeric" ? "bg-achala" : "bg-zinc-300"}`} />
                      {c.label}
                      {c.fixed ? <span className="rounded-full border border-zinc-200 px-1.5 py-px font-mono text-[9px] uppercase tracking-wide text-zinc-400">fixed</span> : null}
                    </p>
                    <p className="mt-0.5 pl-3.5 text-[11px] leading-relaxed text-zinc-500">{c.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Item>
    </Section>
  );
}
