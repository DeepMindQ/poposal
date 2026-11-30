"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gavel,
  CircleHelp,
  UserCheck,
  Route,
  Plus,
  Trash2,
  FileDown,
  FileText,
  HardDriveDownload,
  Loader2,
  CheckCircle2,
  ArrowUp,
} from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Reveal, Item, ChapterHeader, Section, SourceChip, IntegrityChip } from "../primitives";
import { useDiscussion, KIND_LABELS, type EntryKind } from "@/lib/discussion-store";
import { exportMeetingSummaryPdf, exportMeetingSummaryMarkdown, downloadMarkdown } from "@/lib/export-pdf";
import { DECISIONS_TO_CONFIRM, UNRESOLVED_MATTERS, NEXT_STEPS, EXPORT_REFERENCE_FIGURES, BOOK2_DECISIONS, BOOK2_UNRESOLVED, BOOK2_REFERENCE_FIGURES } from "@/data/commercial";

const KIND_ICONS: Record<EntryKind, typeof Gavel> = {
  decision: Gavel,
  unresolved: CircleHelp,
  action: UserCheck,
  nextStep: Route,
};

export default function Ch08() {
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="08"
        kicker="Chapter 08 · The conversation"
        title="Structured management discussion — decisions, unresolved matters, owners and next steps"
        lead="This chapter closes both books. Book I set the commercial strategy; Book II set the financial simulator — ICP gates, reinvestment policy, settlement approach and timing assumptions. Capture what is agreed as it happens; the meeting summary exports in one click."
      />

      <DecisionFramework />
      <Book2DecisionFramework />
      <DiscussionCapture />
      <ExportPanel />
      <ReferenceFigures />
    </Reveal>
  );
}

/* ---------------- decisions to confirm ---------------- */

function DecisionFramework() {
  const add = useDiscussion((s) => s.add);
  return (
    <Section title="Decisions sought today" caption="Record each decision as it is agreed — one click adds it to the meeting summary">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DECISIONS_TO_CONFIRM.map((d) => (
          <Item key={d.title} whileHover={{ y: -3 }} className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
            <p className="flex items-start gap-2.5 text-sm font-semibold leading-snug text-zinc-950">
              <Gavel className="mt-0.5 h-4 w-4 shrink-0 text-achala" /> {d.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">{d.detail}</p>
            <div className="mt-auto pt-4">
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1.5 rounded-full border-zinc-200 text-xs hover:border-achala hover:text-achala"
                onClick={() => {
                  add("decision", d.title);
                  toast.success("Decision recorded", { description: d.title });
                }}
              >
                <Plus className="h-3.5 w-3.5" /> Record as agreed
              </Button>
            </div>
          </Item>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Book II decisions to confirm ---------------- */

function Book2DecisionFramework() {
  const add = useDiscussion((s) => s.add);
  return (
    <Section title="Book II decisions sought today" caption="From the financial simulator — record each as agreed when the room lands on it">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {BOOK2_DECISIONS.map((d) => (
          <Item key={d.title} whileHover={{ y: -3 }} className="flex flex-col rounded-xl border border-achala/25 bg-[#fdf5f5] p-5 transition-shadow hover:shadow-lg">
            <p className="flex items-start gap-2.5 text-sm font-semibold leading-snug text-zinc-950">
              <Gavel className="mt-0.5 h-4 w-4 shrink-0 text-achala" /> {d.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">{d.detail}</p>
            <div className="mt-auto pt-4">
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1.5 rounded-full border-achala/30 text-xs text-achala hover:bg-[#fdf2f2]"
                onClick={() => {
                  add("decision", d.title);
                  toast.success("Decision recorded", { description: d.title });
                }}
              >
                <Plus className="h-3.5 w-3.5" /> Record as agreed
              </Button>
            </div>
          </Item>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- live capture ---------------- */

function DiscussionCapture() {
  const { entries, meetingDate, attendees, add, remove, clearKind, setMeta } = useDiscussion();
  const [drafts, setDrafts] = useState<Record<EntryKind, { text: string; owner: string; when: string }>>({
    decision: { text: "", owner: "", when: "" },
    unresolved: { text: "", owner: "", when: "" },
    action: { text: "", owner: "", when: "" },
    nextStep: { text: "", owner: "", when: "" },
  });

  const kinds: EntryKind[] = ["decision", "unresolved", "action", "nextStep"];

  const submit = (kind: EntryKind) => {
    const d = drafts[kind];
    if (!d.text.trim()) {
      toast.error("Enter the discussion point first");
      return;
    }
    add(kind, d.text, d.owner, d.when);
    setDrafts((s) => ({ ...s, [kind]: { text: "", owner: "", when: "" } }));
    toast.success(`${KIND_LABELS[kind]} captured`);
  };

  return (
    <Section
      title="Live discussion capture"
      caption="Stored locally in this browser (localStorage) — nothing leaves the room"
      right={<IntegrityChip label="Private & local — export to share" tone="neutral" />}
    >
      <Item className="mb-4 grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-2">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Meeting date</label>
          <Input value={meetingDate} onChange={(e) => setMeta({ meetingDate: e.target.value })} placeholder="e.g. 5 December 2026" className="mt-1 border-zinc-300" />
        </div>
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Attendees</label>
          <Input value={attendees} onChange={(e) => setMeta({ attendees: e.target.value })} placeholder="Mr. Rajesh Raju (CEO), Mr. Srinivas Adur (CGO)…" className="mt-1 border-zinc-300" />
        </div>
      </Item>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {kinds.map((kind) => {
          const Icon = KIND_ICONS[kind];
          const list = entries.filter((e) => e.kind === kind);
          const d = drafts[kind];
          return (
            <Item key={kind} className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-900">
                  <Icon className="h-4 w-4 text-achala" /> {KIND_LABELS[kind]}s
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-500">{list.length}</span>
                </p>
                {list.length > 0 ? (
                  <button onClick={() => clearKind(kind)} className="text-[10px] text-zinc-400 hover:text-achala">clear</button>
                ) : null}
              </div>

              <div className="achala-scroll mt-3 max-h-44 space-y-2 overflow-y-auto pr-1">
                {list.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-zinc-200 px-3 py-3 text-center text-[11px] text-zinc-400">
                    Nothing captured yet.
                  </p>
                ) : (
                  list.map((e) => (
                    <motion.div key={e.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="group flex items-start gap-2 rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs leading-relaxed text-zinc-800">{e.text}</p>
                        {(e.owner || e.when) && (
                          <p className="mt-0.5 font-mono text-[10px] text-zinc-500">
                            {[e.owner, e.when].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                      <button onClick={() => remove(e.id)} className="mt-0.5 text-zinc-300 transition-colors hover:text-achala" aria-label="Remove entry">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              <div className="mt-3 space-y-2 border-t border-zinc-100 pt-3">
                <Input value={d.text} onChange={(e) => setDrafts((s) => ({ ...s, [kind]: { ...d, text: e.target.value } }))} placeholder="Discussion point…" className="border-zinc-300 text-xs" />
                <div className="flex gap-2">
                  <Input value={d.owner} onChange={(e) => setDrafts((s) => ({ ...s, [kind]: { ...d, owner: e.target.value } }))} placeholder="Owner" className="border-zinc-300 text-xs" />
                  <Input value={d.when} onChange={(e) => setDrafts((s) => ({ ...s, [kind]: { ...d, when: e.target.value } }))} placeholder={kind === "action" ? "Due" : "When"} className="w-28 border-zinc-300 text-xs" />
                  <Button size="sm" onClick={() => submit(kind)} className="h-9 shrink-0 gap-1 rounded-md bg-zinc-950 px-3 text-xs hover:bg-achala">
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                </div>
              </div>
            </Item>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- export panel ---------------- */

function ExportPanel() {
  const { entries } = useDiscussion();
  const [busy, setBusy] = useState<"pdf" | "md" | null>(null);

  const doPdf = async () => {
    setBusy("pdf");
    try {
      const { fileName } = await exportMeetingSummaryPdf();
      toast.success("PDF downloaded", { description: fileName });
    } catch {
      toast.error("PDF export failed — please retry");
    } finally {
      setBusy(null);
    }
  };

  const doMd = async () => {
    setBusy("md");
    try {
      const md = await exportMeetingSummaryMarkdown();
      const fileName = downloadMarkdown(md);
      toast.success("Markdown downloaded", { description: fileName });
    } catch {
      toast.error("Markdown export failed — please retry");
    } finally {
      setBusy(null);
    }
  };

  return (
    <Section title="Meeting summary export" caption="One click — professionally formatted, generated entirely in this browser">
      <Item className="overflow-hidden rounded-xl border border-zinc-950 bg-zinc-950">
        <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Management Discussion Summary</p>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-zinc-400">
              Includes discussion points, decisions recorded, unresolved matters, action owners, agreed next steps and the
              AED-verified commercial reference figures. PDF is built with the embedded jsPDF library — no server, no internet.
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[11px] text-zinc-500">
              <HardDriveDownload className="h-3.5 w-3.5" /> {entries.length} {entries.length === 1 ? "entry" : "entries"} captured · autosaved locally
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button onClick={doPdf} disabled={busy !== null} className="h-11 gap-2 rounded-full bg-achala px-6 text-sm font-semibold text-white hover:bg-achala-deep disabled:opacity-70">
              {busy === "pdf" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />}
              Download PDF
            </Button>
            <Button onClick={doMd} disabled={busy !== null} variant="outline" className="h-11 gap-2 rounded-full border-zinc-700 bg-transparent px-6 text-sm font-semibold text-zinc-200 hover:border-zinc-400 hover:bg-zinc-900 hover:text-white">
              {busy === "md" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              Markdown
            </Button>
          </div>
        </div>
      </Item>
    </Section>
  );
}

/* ---------------- reference figures ---------------- */

function ReferenceFigures() {
  return (
    <Section title="AED-verified commercial reference" caption="Every figure the discussion relied on — carried into the export">
      <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="achala-scroll overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Reference</th>
                <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Value</th>
                <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Source</th>
              </tr>
            </thead>
            <tbody>
              {EXPORT_REFERENCE_FIGURES.map((f) => (
                <tr key={f.label} className="border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50/60">
                  <td className="px-5 py-3 text-xs font-medium text-zinc-900">{f.label}</td>
                  <td className="px-5 py-3 font-mono text-xs text-zinc-800">{f.value}</td>
                  <td className="px-5 py-3 font-mono text-[10px] text-zinc-400">{f.source}</td>
                </tr>
              ))}
              {BOOK2_REFERENCE_FIGURES.map((f) => (
                <tr key={f.label} className="border-b border-zinc-100 bg-[#fdf5f5]/40 last:border-b-0 hover:bg-[#fdf5f5]/70">
                  <td className="px-5 py-3 text-xs font-medium text-zinc-900">{f.label}</td>
                  <td className="px-5 py-3 font-mono text-xs text-zinc-800">{f.value}</td>
                  <td className="px-5 py-3 font-mono text-[10px] text-zinc-400">{f.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Item>

      <Item className="mt-8 flex flex-col items-center rounded-xl border border-zinc-200 bg-white p-8 text-center">
        <p className="text-sm font-semibold text-zinc-950">Unresolved matters and owners</p>
        <div className="mx-auto mt-4 grid max-w-3xl grid-cols-1 gap-2 text-left sm:grid-cols-2">
          {UNRESOLVED_MATTERS.map((u) => (
            <button
              key={u.title}
              onClick={() => {
                useDiscussion.getState().add("unresolved", u.title, u.owner);
                toast.success("Unresolved matter captured");
              }}
              className="flex items-start gap-2 rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2.5 text-left transition-colors hover:border-achala/40 hover:bg-[#fdf5f5]"
            >
              <CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              <span className="text-[11px] leading-relaxed text-zinc-700">
                {u.title} <span className="block font-mono text-[10px] text-zinc-400">owner: {u.owner}</span>
              </span>
            </button>
          ))}
          {BOOK2_UNRESOLVED.map((u) => (
            <button
              key={u.title}
              onClick={() => {
                useDiscussion.getState().add("unresolved", u.title, u.owner);
                toast.success("Unresolved matter captured");
              }}
              className="flex items-start gap-2 rounded-lg border border-achala/20 bg-[#fdf5f5] px-3 py-2.5 text-left transition-colors hover:border-achala/40 hover:bg-[#fdf2f2]"
            >
              <CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-achala" />
              <span className="text-[11px] leading-relaxed text-zinc-700">
                {u.title} <span className="block font-mono text-[10px] text-zinc-400">owner: {u.owner}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-xs leading-relaxed text-zinc-500">
          Agreed next steps to confirm: {NEXT_STEPS.map((n) => n.step.split(":")[0]).join(" · ")}.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <SourceChip source={{ doc: "Brief", location: "Deliverables · Chapters 01–08" }} />
          <IntegrityChip label="Presenter in control — no timers" tone="neutral" />
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1 text-[11px] text-zinc-500 hover:border-achala hover:text-achala">
            <ArrowUp className="h-3 w-3" /> Back to top
          </button>
        </div>
      </Item>
    </Section>
  );
}
