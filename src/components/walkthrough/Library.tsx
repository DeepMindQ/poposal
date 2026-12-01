"use client";

import Image from "next/image";
import { FileText, ExternalLink, ShieldCheck, CheckCircle2, BookMarked } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { SourceChip } from "./primitives";

const SOURCES = [
  {
    code: "Doc A",
    title: "UAE GTM, Sales and Revenue Generation Proposal",
    role: "Governs commercial terms, investment, funding calendar and performance assurance.",
    ref: "180-day onsite sales consulting programme · Private & Confidential",
  },
  {
    code: "Doc B",
    title: "Strategic Account Acquisition Playbook — Final V4.0 (November 2026)",
    role: "Governs account intelligence: per-account thesis, buying centre, sales plays and replication strategy.",
    ref: "10 accounts × two-page spreads · Middle East new-logo acquisition",
  },
  {
    code: "Doc C",
    title: "Strategic Account Working Thesis (workbook, 13 worksheets)",
    role: "Governs opportunity assumptions: thesis, evidence register, sizing, decision review and approval scenarios.",
    ref: "USD research values normalised to AED at 3.6725 at data-preparation time",
  },
];

const VALIDATION = [
  "Objective: AED 1,836,250 = USD 500,000 × 3.6725 (Doc A §1.1) — verified",
  "Funding: 41,860 + 12,698 + 24,698×5 = AED 178,048 (Table 47) — verified",
  "Ceiling: 178,048 + 1,624 reserve = AED 179,672 (Table 3) — verified",
  "Refund: AED 42,000 × max(0, (500K − achieved)/500K); Table 49 levels 0/20/50/80/100% — verified",
  "Relief example: USD 100K relief, USD 250K signed vs USD 400K target → 62.5% → AED 15,750 — verified",
  "Portfolio: ten account sizing rows sum exactly to account totals; portfolio USD 459,300–848,800 — verified",
  "Currency: AED-only presentation; one-time USD→AED conversion in the data layer; no runtime conversion — verified",
];

const DELIVERABLES = [
  "Interactive executive proposal walkthrough — eight chapters",
  "Ten strategic account dossiers with evidence traceability",
  "Performance assurance illustration (single validated calculator)",
  "Management discussion summary — one-click PDF + Markdown export",
  "Centralised AED-only commercial data architecture",
  "Financial reconciliation and validation matrix",
  "Assumptions, discrepancies and limitations register",
];

export default function Library({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="achala-scroll w-full overflow-y-auto bg-[#fafafa] p-0 sm:max-w-lg" side="right">
        <SheetHeader className="achala-ink-hero relative space-y-3 border-b border-white/10 p-5 text-left">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-white p-1.5">
              <Image src="/achala-logo.png" alt="Achala IT Solutions logo" width={92} height={36} className="h-6 w-auto" />
            </span>
            <SheetTitle className="text-base text-white">Supporting Document Library</SheetTitle>
          </div>
          <SheetDescription className="text-xs leading-relaxed text-zinc-400">
            Every significant figure in this walkthrough is traceable to one of the three source documents below.
            USD research values were normalised to AED once, at data-preparation time (3.6725).
          </SheetDescription>
          <div className="achala-rule-gradient absolute inset-x-0 bottom-0 opacity-80" />
        </SheetHeader>

        <div className="mt-6 space-y-4 px-4">
          {SOURCES.map((s) => (
            <div key={s.code} className="achala-card-lift rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md bg-[#fdf2f2] px-2 py-0.5 font-mono text-[11px] font-bold text-achala">{s.code}</span>
                <FileText className="h-4 w-4 text-zinc-300" />
              </div>
              <p className="mt-2 text-sm font-semibold leading-snug text-zinc-900">{s.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{s.role}</p>
              <p className="mt-2 border-t border-zinc-100 pt-2 text-[11px] text-zinc-400">{s.ref}</p>
            </div>
          ))}
        </div>

        <Separator className="mx-4 mt-7 w-[calc(100%-2rem)]" />

        <div className="mt-6 px-4">
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-900">
            <ShieldCheck className="h-4 w-4 text-achala" /> Financial reconciliation — key results
          </h4>
          <ul className="mt-3 space-y-2">
            {VALIDATION.map((v) => (
              <li key={v} className="flex gap-2 text-xs leading-relaxed text-zinc-600">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
                {v}
              </li>
            ))}
          </ul>
        </div>

        <Separator className="mx-4 mt-7 w-[calc(100%-2rem)]" />

        <div className="mt-6 px-4 pb-10">
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-900">
            <BookMarked className="h-4 w-4 text-achala" /> Deliverables in this walkthrough
          </h4>
          <ul className="mt-3 space-y-2">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex gap-2 text-xs leading-relaxed text-zinc-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800">
            Integrity note: Document C figures are research hypotheses, not qualified pipeline. All contacts and roles
            require reconfirmation; recorded source references were retained but not independently reverified in the
            latest workbook revision.
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] text-zinc-400">
            <ExternalLink className="h-3 w-3" /> Evidence source URLs open from Chapter 04 · Evidence tab
            <SourceChip source={{ doc: "C", location: "02 Evidence Register · 42 entries" }} className="ml-auto" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
