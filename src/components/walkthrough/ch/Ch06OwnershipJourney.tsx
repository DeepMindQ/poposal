"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Item, Section, SourceChip, IntegrityChip } from "../primitives";
import { OWNERSHIP_STAGES, OWNERSHIP_NOTES, type OwnershipStage } from "@/data/commercial";

type Phase = OwnershipStage["phase"];
type PhaseFilter = "All" | Phase;

/** The five ownership phases, in journey order. */
const PHASES: Phase[] = ["Market & target", "Acquire", "Qualify & shape", "Close", "Deliver & grow"];

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------------- stage card (rail / list) ---------------- */

function StageCard({
  stage,
  selected,
  onSelect,
}: {
  stage: OwnershipStage;
  selected: boolean;
  onSelect: (id: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(stage.id)}
      aria-current={selected ? "true" : undefined}
      className={`group relative w-full shrink-0 cursor-pointer rounded-xl border p-5 text-left transition-colors md:w-[188px] ${
        selected ? "border-achala/40 bg-[#fdf5f5]" : "border-zinc-200 bg-white hover:border-zinc-300"
      }`}
    >
      <span
        className={`absolute left-0 top-5 h-8 w-[3px] rounded-full transition-opacity ${
          selected ? "bg-achala opacity-100" : "bg-zinc-300 opacity-0 group-hover:opacity-100"
        }`}
      />
      <p className={`font-mono text-sm font-semibold ${selected ? "text-achala" : "text-zinc-400"}`}>{pad(stage.id)}</p>
      <p className="mt-1.5 text-xs font-semibold leading-snug text-zinc-950">{stage.stage}</p>
      <p className="mt-2.5 text-[10px] uppercase tracking-wider text-zinc-400">{stage.phase}</p>
    </button>
  );
}

/* ---------------- the 22-stage ownership journey ---------------- */

export default function Ch06OwnershipJourney() {
  const [filter, setFilter] = useState<PhaseFilter>("All");
  const [selectedId, setSelectedId] = useState<number>(1);

  const selected = OWNERSHIP_STAGES.find((s) => s.id === selectedId) ?? OWNERSHIP_STAGES[0];

  /** Phase groups in journey order, honouring the active phase filter. */
  const groups = PHASES.map((phase, index) => ({
    phase,
    index,
    stages: OWNERSHIP_STAGES.filter((s) => s.phase === phase && (filter === "All" || filter === phase)),
  })).filter((g) => g.stages.length > 0);

  const applyFilter = (next: PhaseFilter) => {
    setFilter(next);
    // Keep the detail panel on a visible card when the phase changes.
    if (next !== "All") {
      const stillVisible = OWNERSHIP_STAGES.some((s) => s.id === selectedId && s.phase === next);
      if (!stillVisible) {
        const first = OWNERSHIP_STAGES.find((s) => s.phase === next);
        if (first) setSelectedId(first.id);
      }
    }
  };

  return (
    <>
      <Section
        title="Commercial ownership — the full 22-stage model"
        caption="One owner from segmentation to account expansion — click any stage to inspect what the consultant owns, its methodology anchor and its artifact"
        right={<IntegrityChip label="Anchored to Doc C methodology gates" tone="neutral" />}
      >
        {/* stat row + phase filters */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="flex items-baseline gap-1.5">
              <span className="font-mono text-sm font-semibold text-zinc-950">{OWNERSHIP_STAGES.length}</span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">stages</span>
            </p>
            <span className="text-zinc-300">·</span>
            <p className="flex items-baseline gap-1.5">
              <span className="font-mono text-sm font-semibold text-zinc-950">{PHASES.length}</span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">phases</span>
            </p>
            <span className="text-zinc-300">·</span>
            <p className="flex items-baseline gap-1.5">
              <span className="font-mono text-sm font-semibold text-achala">1</span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">owner</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["All", ...PHASES] as PhaseFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => applyFilter(f)}
                className={`h-9 cursor-pointer rounded-md border px-3 font-mono text-xs font-semibold transition-colors ${
                  filter === f
                    ? "border-achala bg-[#fdf2f2] text-achala"
                    : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* the journey rail — horizontal on desktop, vertical on mobile, grouped by phase */}
        <div className="achala-scroll flex flex-col gap-5 md:flex-row md:items-stretch md:gap-6 md:overflow-x-auto md:pb-2">
          {groups.map((g, gi) => (
            <div
              key={g.phase}
              className={`flex flex-col gap-2 md:shrink-0 ${gi > 0 ? "md:border-l md:border-dashed md:border-zinc-300 md:pl-6" : ""}`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[10px] font-semibold text-achala">{pad(g.index + 1)}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-900">{g.phase}</span>
                <span className="font-mono text-[10px] text-zinc-400">
                  {g.stages.length} {g.stages.length === 1 ? "stage" : "stages"}
                </span>
              </div>
              <div className="flex flex-col gap-2.5 md:flex-row md:gap-2.5">
                {g.stages.map((s) => (
                  <StageCard key={s.id} stage={s} selected={s.id === selected.id} onSelect={setSelectedId} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 hidden font-mono text-[10px] text-zinc-400 md:block">
          Scroll the rail horizontally — the journey runs stage 01 → {pad(OWNERSHIP_STAGES.length)}.
        </p>

        {/* detail panel for the selected stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 border-b border-zinc-100 pb-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-achala">
                    Stage {pad(selected.id)} · Phase {pad(PHASES.indexOf(selected.phase) + 1)} — {selected.phase}
                  </p>
                  <h4 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-950">{selected.stage}</h4>
                </div>
                <p className="font-mono text-[10px] text-zinc-400">
                  Stage {selected.id} of {OWNERSHIP_STAGES.length}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    What the consultant owns
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">{selected.owns}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    Methodology anchor
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-600">{selected.anchor}</p>
                </div>
                <div className="rounded-lg border border-achala/25 bg-[#fdf5f5] p-4 md:col-span-2 lg:col-span-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-achala">Artifact produced</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-900">{selected.artifact}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* thesis strip */}
        <Item className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:gap-10">
            <div className="flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-900">The thesis</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{OWNERSHIP_NOTES.thesis}</p>
            </div>
            <div className="lg:max-w-sm lg:border-l lg:border-zinc-100 lg:pl-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Lead generation, for contrast
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{OWNERSHIP_NOTES.leadGen}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4">
            <IntegrityChip label="Comprehensive commercial ownership — 22 stages, not lead generation" tone="neutral" />
            <SourceChip source={OWNERSHIP_NOTES.source} />
          </div>
        </Item>
      </Section>
    </>
  );
}
