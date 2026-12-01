"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Home, LibraryBig } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Cover from "./Cover";
import Library from "./Library";
import Ch01 from "./ch/Ch01ExecutiveOverview";
import Ch02 from "./ch/Ch02TargetMarket";
import Ch03 from "./ch/Ch03RevenueStrategy";
import Ch04 from "./ch/Ch04AccountPursuits";
import Ch05 from "./ch/Ch05EngagementModels";
import Ch06 from "./ch/Ch06ExecutionGovernance";
import Ch07 from "./ch/Ch07InvestmentAssurance";
import Ch08 from "./ch/Ch08ManagementDiscussion";
import F1 from "./book2/F1FundingLedger";
import F2 from "./book2/F2TimingScenarios";
import F3 from "./book2/F3BreakEven";
import F4 from "./book2/F4Settlement";
import F5 from "./book2/F5AchievementGrid";

export interface Screen {
  num: string;
  title: string;
  short: string;
  book: "I" | "II";
  bookLabel: string;
}

export const SCREENS: Screen[] = [
  { num: "01", title: "Executive Overview", short: "Overview", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "02", title: "Target Market & Dynamic ICP", short: "Target Market", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "03", title: "Revenue Acquisition Strategy", short: "Revenue Strategy", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "04", title: "Illustrative Account Pursuits — The Approach", short: "Accounts", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "05", title: "Commercial Engagement Models", short: "Engagement", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "06", title: "Execution, Governance & Commercial Ownership", short: "Execution", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "07", title: "Investment & Performance Assurance", short: "Investment", book: "I", bookLabel: "Book I · Commercial walkthrough" },
  { num: "F1", title: "Programme Funding & Cash Ledger", short: "Funding Ledger", book: "II", bookLabel: "Book II · Financial simulator" },
  { num: "F2", title: "Collections, Reinvestment & Timing Scenarios", short: "Timing Scenarios", book: "II", bookLabel: "Book II · Financial simulator" },
  { num: "F3", title: "Break-Even Milestones & Recovery", short: "Break-Even", book: "II", bookLabel: "Book II · Financial simulator" },
  { num: "F4", title: "Settlement Frameworks — Commission & Refund", short: "Settlement", book: "II", bookLabel: "Book II · Financial simulator" },
  { num: "F5", title: "Achievement Scenario Grid", short: "Scenarios", book: "II", bookLabel: "Book II · Financial simulator" },
  { num: "08", title: "Management Discussion", short: "Discussion", book: "I", bookLabel: "The conversation" },
];

export default function WalkthroughApp() {
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState(0); // 0-based
  const [libraryOpen, setLibraryOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (i: number) => {
      setChapter(Math.max(0, Math.min(SCREENS.length - 1, i)));
      scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
    },
    []
  );
  const next = useCallback(() => go(chapter + 1), [chapter, go]);
  const prev = useCallback(() => go(chapter - 1), [chapter, go]);

  const begin = useCallback(() => {
    setStarted(true);
    setChapter(0);
    toast.success("Presentation started", { description: "Use ← → arrow keys to move between chapters." });
  }, []);

  const returnToCover = useCallback(() => setStarted(false), []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => toast.error("Fullscreen is not available here."));
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  // keyboard navigation — ignores typing inside form controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (!started) {
        if (e.key === "Enter") begin();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "Escape" && libraryOpen) setLibraryOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, next, prev, go, begin, libraryOpen]);

  const body = useMemo(() => {
    switch (chapter) {
      case 0: return <Ch01 />;
      case 1: return <Ch02 />;
      case 2: return <Ch03 />;
      case 3: return <Ch04 />;
      case 4: return <Ch05 />;
      case 5: return <Ch06 />;
      case 6: return <Ch07 />;
      case 7: return <F1 />;
      case 8: return <F2 />;
      case 9: return <F3 />;
      case 10: return <F4 />;
      case 11: return <F5 />;
      case 12: return <Ch08 />;
      default: return null;
    }
  }, [chapter]);

  if (!started) {
    return (
      <AnimatePresence mode="wait">
        <Cover onBegin={begin} />
      </AnimatePresence>
    );
  }

  const c = SCREENS[chapter];
  const progress = (chapter / (SCREENS.length - 1)) * 100;

  const railItem = (ch: Screen, i: number) => {
    const active = i === chapter;
    const isBook2 = ch.book === "II";
    return (
      <button
        key={ch.num}
        onClick={() => go(i)}
        aria-current={active ? "step" : undefined}
        className={`group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-all duration-200 ${
          active
            ? isBook2
              ? "bg-zinc-950 text-white shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]"
              : "bg-achala text-white shadow-[0_10px_28px_-12px_rgba(211,0,0,0.65)]"
            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
        }`}
      >
        <span
          className={`w-6 shrink-0 text-center font-mono text-[10px] font-bold ${
            active ? "text-white" : isBook2 ? "text-achala/80" : "text-zinc-400 group-hover:text-zinc-700"
          }`}
        >
          {ch.num}
        </span>
        <span className="truncate text-[11px] font-medium">{ch.short}</span>
        {active ? <span className="achala-pulse-dot ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-white" /> : null}
      </button>
    );
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#fafafa]">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
          <button onClick={returnToCover} className="flex items-center gap-3 transition-opacity hover:opacity-75" title="Return to cover">
            <Image src="/achala-logo.png" alt="Achala IT Solutions logo" width={104} height={40} className="h-8 w-auto" />
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 md:block">
              Executive Proposal Walkthrough
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600 sm:block">
              {c.bookLabel}{c.book === "I" && c.num !== "08" ? ` — Chapter ${c.num}` : ``}{c.book === "II" ? ` — Module ${c.num}` : ``} · {c.short}
            </span>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-full border-zinc-200 text-xs" onClick={() => setLibraryOpen(true)}>
              <LibraryBig className="h-3.5 w-3.5" /> Library
            </Button>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-full border-zinc-200 text-xs" onClick={toggleFullscreen} title="Full screen">
              <Expand className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Full screen</span>
            </Button>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-full border-zinc-200 text-xs" onClick={returnToCover} title="Return to cover">
              <Home className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Cover</span>
            </Button>
          </div>
        </div>
        {/* chapter progress line */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-200/60" aria-hidden>
          <motion.div
            className="h-full bg-gradient-to-r from-achala to-achala-gold"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 130, damping: 26 }}
          />
        </div>
      </header>

      {/* desktop chapter rail */}
      <aside className="fixed bottom-[62px] left-0 top-[57px] z-30 hidden w-60 flex-col border-r border-zinc-200 bg-white/75 backdrop-blur xl:flex" aria-label="Chapter rail">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-400">Contents</p>
          <span className="font-mono text-[10px] tabular-nums text-zinc-400">{chapter + 1} / {SCREENS.length}</span>
        </div>
        <nav className="achala-scroll flex-1 overflow-y-auto px-3 pb-4">
          <p className="px-2.5 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-achala">Book I · Commercial</p>
          <div className="space-y-0.5">{SCREENS.slice(0, 7).map((ch, i) => railItem(ch, i))}</div>
          <div className="mx-2.5 my-3 h-px bg-gradient-to-r from-achala/40 via-achala-gold/40 to-transparent" />
          <p className="px-2.5 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-achala-gold">Book II · Simulator</p>
          <div className="space-y-0.5">{SCREENS.slice(7, 12).map((ch, i) => railItem(ch, i + 7))}</div>
          <div className="mx-2.5 my-3 h-px bg-zinc-200" />
          <p className="px-2.5 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-400">The conversation</p>
          <div className="space-y-0.5">{railItem(SCREENS[12], 12)}</div>
        </nav>
      </aside>

      {/* chapter body */}
      <main ref={scrollRef} className="achala-scroll relative flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.section
            key={chapter}
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -22, filter: "blur(4px)" }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-6xl px-4 pb-28 pt-10 md:px-8 xl:pl-64"
          >
            {body}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 backdrop-blur" aria-label="Chapter navigation">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Button variant="ghost" size="sm" className="h-9 gap-2 rounded-full text-xs" onClick={prev} disabled={chapter === 0}>
            <ArrowLeft className="h-4 w-4" /> {chapter > 0 ? SCREENS[chapter - 1].short : "Start"}
          </Button>

          <div className="achala-scroll min-w-0 flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Direct chapter navigation">
            {SCREENS.map((ch, i) => (
              <span key={ch.num} className="flex items-center gap-1">
                {i === 7 ? <span aria-hidden className="mx-1 hidden h-4 w-px bg-zinc-200 sm:block" title="Book I → Book II" /> : null}
                {i === 12 ? <span aria-hidden className="mx-1 hidden h-4 w-px bg-zinc-200 sm:block" /> : null}
                <button
                  role="tab"
                  aria-selected={i === chapter}
                  aria-label={`${ch.book === "II" ? "Book II module" : "Chapter"} ${ch.num}: ${ch.title}`}
                  onClick={() => go(i)}
                  className={`group relative flex h-8 ${ch.book === "II" ? "w-auto min-w-10 px-1.5" : "w-8"} items-center justify-center rounded-full text-[11px] font-semibold transition-all ${
                    i === chapter
                      ? "bg-achala text-white shadow-[0_6px_18px_-6px_rgba(211,0,0,0.7)]"
                      : ch.book === "II"
                        ? "border border-zinc-200 text-zinc-400 hover:border-zinc-400 hover:text-zinc-700"
                        : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                  }`}
                >
                  {ch.num}
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 text-[10px] font-medium text-zinc-700 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                    {ch.title}
                  </span>
                </button>
              </span>
            ))}
          </div>

          <Button
            size="sm"
            className="h-9 gap-2 rounded-full bg-zinc-950 text-xs text-white hover:bg-achala"
            onClick={next}
            disabled={chapter === SCREENS.length - 1}
          >
            {chapter < SCREENS.length - 1 ? SCREENS[chapter + 1].short : "End"} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </nav>

      <Library open={libraryOpen} onOpenChange={setLibraryOpen} />
    </div>
  );
}
