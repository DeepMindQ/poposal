"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Home, LibraryBig } from "lucide-react";
import { Button } from "@/components/ui/button";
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

export type ScreenGroup = "commercials" | "simulator" | "discussion";

export interface Screen {
  key: string;
  title: string;
  short: string;
  group: ScreenGroup;
}

export const GROUP_LABEL: Record<ScreenGroup, string> = {
  commercials: "Commercials",
  simulator: "Simulator",
  discussion: "Discussion",
};

export const SCREENS: Screen[] = [
  { key: "overview", title: "Executive Overview", short: "Overview", group: "commercials" },
  { key: "target-market", title: "Target Market & Dynamic ICP", short: "Target Market", group: "commercials" },
  { key: "revenue-strategy", title: "Revenue Acquisition Strategy", short: "Revenue Strategy", group: "commercials" },
  { key: "accounts", title: "Illustrative Account Pursuits", short: "Accounts", group: "commercials" },
  { key: "engagement", title: "Commercial Engagement Models", short: "Engagement", group: "commercials" },
  { key: "execution", title: "Execution, Governance & Commercial Ownership", short: "Execution", group: "commercials" },
  { key: "investment", title: "Investment & Performance Assurance", short: "Investment", group: "commercials" },
  { key: "funding", title: "Programme Funding & Cash Ledger", short: "Funding Ledger", group: "simulator" },
  { key: "timing", title: "Collections, Reinvestment & Timing Scenarios", short: "Timing Scenarios", group: "simulator" },
  { key: "break-even", title: "Break-Even Milestones & Recovery", short: "Break-Even", group: "simulator" },
  { key: "settlement", title: "Settlement Frameworks: Commission & Refund", short: "Settlement", group: "simulator" },
  { key: "scenarios", title: "Achievement Scenario Grid", short: "Scenarios", group: "simulator" },
  { key: "discussion", title: "Management Discussion", short: "Discussion", group: "discussion" },
];

const GROUPS: ScreenGroup[] = ["commercials", "simulator", "discussion"];

export default function WalkthroughApp() {
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState(0); // 0-based
  const [libraryOpen, setLibraryOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (i: number) => {
      setChapter(Math.max(0, Math.min(SCREENS.length - 1, i)));
      // reset whichever scroller is active (the window scrolls when content
      // grows beyond the flex shell; main scrolls when it is height-capped)
      scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    []
  );
  const next = useCallback(() => go(chapter + 1), [chapter, go]);
  const prev = useCallback(() => go(chapter - 1), [chapter, go]);

  const begin = useCallback(() => {
    setStarted(true);
    setChapter(0);
  }, []);

  const returnToCover = useCallback(() => setStarted(false), []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  // keyboard navigation — ignores typing inside form controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      // leave arrow keys to slider thumbs when one has focus
      if (t && t.closest('[role="slider"]')) return;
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
    const tone =
      ch.group === "commercials"
        ? "bg-achala text-white shadow-[0_10px_28px_-12px_rgba(211,0,0,0.65)]"
        : ch.group === "simulator"
          ? "bg-zinc-950 text-white shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]"
          : "bg-achala-gold text-white shadow-[0_10px_28px_-12px_rgba(185,134,47,0.6)]";
    return (
      <button
        key={ch.key}
        onClick={() => go(i)}
        aria-current={active ? "step" : undefined}
        className={`group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-all duration-200 ${
          active ? tone : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
            active ? "bg-white" : ch.group === "commercials" ? "bg-achala/40 group-hover:bg-achala" : ch.group === "simulator" ? "bg-zinc-300 group-hover:bg-zinc-500" : "bg-achala-gold/50 group-hover:bg-achala-gold"
          }`}
        />
        <span className="truncate text-[11.5px] font-medium">{ch.short}</span>
        {active ? <span className="achala-pulse-dot ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-white" /> : null}
      </button>
    );
  };

  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-[#fafafa]">
      {/* ambient page backdrop — faint brand tint corners over paper texture */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 achala-grid-paper opacity-60" />
        <div className="absolute -top-32 right-0 h-96 w-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(211,0,0,0.05),transparent)]" />
        <div className="absolute bottom-0 left-0 h-80 w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(185,134,47,0.05),transparent)]" />
      </div>
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-10">
          <button onClick={returnToCover} className="flex items-center gap-3 transition-opacity hover:opacity-75" title="Return to cover">
            {/* relative src so the logo resolves identically on GitHub Pages and local dev */}
            <img src="achala-logo.png" alt="Achala IT Solutions logo" width={104} height={40} className="h-8 w-auto" />
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 md:block">
              UAE GTM Proposal · Executive Review
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium text-zinc-600 sm:block">
              {c.group === "discussion" ? c.short : `${GROUP_LABEL[c.group]} · ${c.short}`}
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
        {/* progress line */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-200/60" aria-hidden>
          <motion.div
            className="h-full bg-gradient-to-r from-achala to-achala-gold"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 130, damping: 26 }}
          />
        </div>
      </header>

      {/* desktop contents rail */}
      <aside className="fixed bottom-[62px] left-0 top-[57px] z-30 hidden w-56 flex-col border-r border-zinc-200 bg-white/75 backdrop-blur xl:flex" aria-label="Contents">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-400">Contents</p>
          <span className="font-mono text-[10px] tabular-nums text-zinc-400">{chapter + 1} / {SCREENS.length}</span>
        </div>
        <nav className="achala-scroll flex-1 overflow-y-auto px-3 pb-4">
          {GROUPS.map((g, gi) => (
            <div key={g}>
              {gi > 0 ? <div className="mx-2.5 my-3 h-px bg-gradient-to-r from-achala/30 via-achala-gold/30 to-transparent" /> : null}
              <p
                className={`px-2.5 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                  g === "commercials" ? "text-achala" : g === "simulator" ? "text-achala-gold" : "text-zinc-400"
                }`}
              >
                {GROUP_LABEL[g]}
              </p>
              <div className="space-y-0.5">
                {SCREENS.map((s, i) => ({ s, i }))
                  .filter(({ s }) => s.group === g)
                  .map(({ s, i }) => railItem(s, i))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* screen body */}
      <main ref={scrollRef} className="achala-scroll relative flex-1 overflow-y-auto xl:pl-56">
        <AnimatePresence mode="wait">
          <motion.section
            key={chapter}
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -22, filter: "blur(4px)" }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[1480px] px-4 pb-28 pt-8 sm:px-6 md:px-10"
          >
            {body}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 backdrop-blur" aria-label="Screen navigation">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3 px-4 py-3 md:px-10">
          <Button variant="ghost" size="sm" className="h-9 shrink-0 gap-2 rounded-full text-xs" onClick={prev} disabled={chapter === 0}>
            <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">{chapter > 0 ? SCREENS[chapter - 1].short : "Start"}</span>
          </Button>

          <div className="achala-scroll min-w-0 flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Direct navigation">
            {SCREENS.map((ch, i) => (
              <span key={ch.key} className="flex items-center">
                {i > 0 && SCREENS[i - 1].group !== ch.group ? (
                  <span aria-hidden className="mx-1.5 hidden h-4 w-px shrink-0 bg-zinc-200 sm:block" />
                ) : null}
                <button
                  role="tab"
                  aria-selected={i === chapter}
                  aria-label={ch.title}
                  onClick={() => go(i)}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all ${
                    i === chapter
                      ? ch.group === "simulator"
                        ? "bg-zinc-950 text-white shadow-[0_6px_18px_-6px_rgba(0,0,0,0.6)]"
                        : "bg-achala text-white shadow-[0_6px_18px_-6px_rgba(211,0,0,0.7)]"
                      : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                  }`}
                >
                  {ch.short}
                </button>
              </span>
            ))}
          </div>

          <Button
            size="sm"
            className="h-9 shrink-0 gap-2 rounded-full bg-zinc-950 text-xs text-white hover:bg-achala"
            onClick={next}
            disabled={chapter === SCREENS.length - 1}
          >
            <span className="hidden sm:inline">{chapter < SCREENS.length - 1 ? SCREENS[chapter + 1].short : "End"}</span> <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </nav>

      <Library open={libraryOpen} onOpenChange={setLibraryOpen} />
    </div>
  );
}
