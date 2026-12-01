"use client";

import { useState, type ReactNode } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe2,
  ListChecks,
  Route,
  ShieldCheck,
  TriangleAlert,
  Users,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IntegrityChip, KV, SourceChip } from "../primitives";
import { PORTFOLIO, evidenceFor, type AccountOpportunity, type AccountView, type EvidenceEntry } from "@/data/commercial";
import { aed, aedNum, pct } from "@/lib/format";

/* ---------------- local formatting helpers ---------------- */

const aedRange = (lo: number, hi: number): string => `AED ${aedNum(lo)} – ${aedNum(hi)}`;

function splitTitle(t: string): { heading: string; body: string } {
  const i = t.indexOf("\n");
  if (i === -1) return { heading: t.trim(), body: "" };
  return { heading: t.slice(0, i).trim(), body: t.slice(i + 1).trim() };
}

function splitPackage(pkg: string): { name: string; tag: string | null } {
  const i = pkg.lastIndexOf("/");
  if (i === -1) return { name: pkg.trim(), tag: null };
  const tail = pkg.slice(i + 1).trim();
  if (tail === "Entry" || tail === "Core") return { name: pkg.slice(0, i).trim(), tag: tail };
  return { name: pkg.trim(), tag: null };
}

function joinSegments(raw: string): string {
  return raw
    .split(/\s*\|\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
    .join("  ·  ");
}

/* ---------------- small presentational helpers ---------------- */

function GroupLabel({ children }: { children: string }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-900">{children}</p>;
}

function OppRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="py-2.5 first:pt-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{k}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-700">{v}</p>
    </div>
  );
}

function ExternalSource({ value }: { value?: string }) {
  const v = (value ?? "").trim();
  if (!v) return <span className="text-zinc-300">—</span>;
  if (/^https?:\/\//.test(v)) {
    return (
      <a
        href={v}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex max-w-[260px] items-center gap-1 font-mono text-[10px] text-achala underline decoration-achala/30 break-all"
      >
        <ExternalLink className="h-3 w-3 shrink-0" />
        {v}
      </a>
    );
  }
  return <span className="font-mono text-[10px] leading-snug text-zinc-500">{v}</span>;
}

function EvidenceLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-1 inline-flex items-start gap-1 text-achala underline decoration-achala/30 text-xs break-all"
    >
      <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
      {url}
    </a>
  );
}

function GTile({
  label,
  value,
  sub,
  children,
}: {
  label: string;
  value: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative flex flex-col rounded-xl border border-zinc-200 bg-white p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{label}</p>
      <p className="mt-2 font-mono text-lg font-semibold tracking-tight text-zinc-950 md:text-xl">{value}</p>
      {sub ? <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{sub}</p> : null}
      {children ? <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div> : null}
      <span className="absolute left-0 top-5 h-8 w-[3px] rounded-full bg-zinc-200" />
    </div>
  );
}

/* ---------------- tab panels ---------------- */

function ThesisTab({ account }: { account: AccountView }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-5 py-2">
      <KV k="Account acquisition thesis" v={account.thesis} />
      <KV
        k="Company context"
        v={
          <div>
            <p className={`text-sm leading-relaxed text-zinc-800 ${open ? "" : "line-clamp-6"}`}>
              {account.companyContext}
            </p>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-achala"
            >
              {open ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" /> Show less
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" /> Show more
                </>
              )}
            </button>
          </div>
        }
      />
      <KV
        k="Website & industry"
        v={
          <span className="inline-flex items-center gap-2">
            <Globe2 className="h-3.5 w-3.5 shrink-0 text-achala" />
            <span className="font-mono text-xs text-zinc-600">{joinSegments(account.website)}</span>
          </span>
        }
      />
    </div>
  );
}

function PrioritiesTab({ account }: { account: AccountView }) {
  return (
    <div className="achala-scroll max-h-[420px] overflow-y-auto pr-1">
      <GroupLabel>Strategic priorities</GroupLabel>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
        {account.priorities.map((p) => {
          const t = splitTitle(p.title);
          return (
            <div key={p.id} className="rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex items-center gap-2">
                <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {p.id}
                </span>
                <p className="text-sm font-semibold leading-snug text-zinc-950">{t.heading}</p>
              </div>
              {t.body ? <p className="mt-2 text-xs leading-relaxed text-zinc-600">{t.body}</p> : null}
              <p className="mt-2 font-mono text-[10px] text-zinc-400">{p.source}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-6">
        <GroupLabel>Business challenges</GroupLabel>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          {account.challenges.map((c) => {
            const t = splitTitle(c.title);
            return (
              <div key={c.id} className="rounded-xl border border-zinc-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <span className="rounded border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-600">
                    {c.id}
                  </span>
                  <p className="text-sm font-semibold leading-snug text-zinc-950">{t.heading}</p>
                </div>
                {t.body ? <p className="mt-2 text-xs leading-relaxed text-zinc-600">{t.body}</p> : null}
                <p className="mt-2 font-mono text-[10px] text-zinc-400">{c.source}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EvidenceTab({ account }: { account: AccountView }) {
  const register: EvidenceEntry[] = evidenceFor(account.id);
  return (
    <div className="space-y-5">
      <div>
        <GroupLabel>Recorded account evidence</GroupLabel>
        <div className="mt-3 space-y-3">
          {account.evidence.map((e) => (
            <div key={e.id} className="rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {e.id}
                </span>
                <span className="inline-flex items-center rounded-full border border-zinc-300 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                  {e.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-800">{e.signal}</p>
              <EvidenceLink url={e.url} />
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Evidence register — classification & boundaries</GroupLabel>
        <div className="mt-3 space-y-3">
          {register.map((r) => (
            <div key={r.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 ring-1 ring-zinc-200">
                  {r.id}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                    r.classification === "Recorded Achala capability"
                      ? "border-achala/30 bg-[#fdf2f2] text-achala"
                      : "border-zinc-300 bg-white text-zinc-600"
                  }`}
                >
                  {r.classification}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">{r.location}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-800">{r.signal}</p>
              <EvidenceLink url={r.url} />
              <p className="mt-2 text-[11px] italic text-zinc-500">{r.boundary}</p>
            </div>
          ))}
        </div>
      </div>

      <IntegrityChip label="Recorded sources — not independently reverified in latest revision" tone="amber" />
    </div>
  );
}

function OpportunityCard({
  account,
  opportunity,
  index,
}: {
  account: AccountView;
  opportunity: AccountOpportunity;
  index: number;
}) {
  const oppId = `${account.id}-O${index + 1}`;
  return (
    <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#fdf2f2] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-achala">
            {oppId}
          </span>
          <p className="text-sm font-semibold tracking-tight text-zinc-950">{opportunity.name}</p>
        </div>
        <IntegrityChip label="Hypothesis" tone="amber" />
      </div>

      <div className="mt-3 divide-y divide-zinc-100">
        <OppRow k="Business signal" v={opportunity.signal} />
        <OppRow k="Discovery question" v={opportunity.discoveryQuestion} />
        <OppRow k="Proposed scope" v={opportunity.scope} />
        <OppRow k="Target measures" v={opportunity.measures} />
        <OppRow k="Buying route" v={opportunity.buyingRoute} />
        <OppRow k="Commercial status" v={opportunity.status} />
      </div>

      <div className="mt-4 border-t border-zinc-200 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
          Hour-based sizing — {oppId}
        </p>
        <div className="achala-scroll mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2 pr-3">Engagement ID</th>
                <th className="py-2 pr-3">Work package</th>
                <th className="py-2 pr-3">Resource mix</th>
                <th className="py-2 pr-3">Hours</th>
                <th className="py-2 pr-3">Rate</th>
                <th className="py-2">Value</th>
              </tr>
            </thead>
            <tbody>
              {opportunity.sizing.map((s) => {
                const pkg = splitPackage(s.package);
                return (
                  <tr key={s.id} className="border-b border-zinc-100 align-top last:border-b-0">
                    <td className="py-3 pr-3 font-mono text-[11px] text-zinc-700">{s.id}</td>
                    <td className="py-3 pr-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-medium leading-snug text-zinc-900">{pkg.name}</span>
                        {pkg.tag ? (
                          <span
                            className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                              pkg.tag === "Entry"
                                ? "border-zinc-300 bg-zinc-50 text-zinc-600"
                                : "border-achala/30 bg-[#fdf2f2] text-achala"
                            }`}
                          >
                            {pkg.tag}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[10px] leading-snug text-zinc-400">{s.basis}</p>
                    </td>
                    <td className="py-3 pr-3 text-xs leading-snug text-zinc-600">{s.mix}</td>
                    <td className="py-3 pr-3 font-mono text-xs text-zinc-900">
                      {s.hoursLow}–{s.hoursHigh} h
                    </td>
                    <td className="py-3 pr-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] tracking-tight text-zinc-500">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-achala" />
                        USD {s.rateLow}–{s.rateHigh} /h
                      </span>
                    </td>
                    <td className="py-3">
                      <p className="font-mono text-xs text-zinc-950">{aedRange(s.valueLowAed, s.valueHighAed)}</p>
                      <p className="mt-0.5 text-[10px] text-zinc-400">
                        source USD {aedNum(s.valueLow ?? 0)}–{aedNum(s.valueHigh ?? 0)}
                      </p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function OpportunitiesTab({ account }: { account: AccountView }) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {account.opportunities.map((o, i) => (
          <OpportunityCard key={`${account.id}-O${i + 1}`} account={account} opportunity={o} index={i} />
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-900">
            <TriangleAlert className="h-4 w-4" /> Margin gate
          </p>
          <IntegrityChip label="Gate before any quote" tone="amber" />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-amber-900">{account.marginCheck}</p>
      </div>
    </div>
  );
}

function BuyingCentreTab({ account }: { account: AccountView }) {
  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <GroupLabel>Stakeholders — buying centre map</GroupLabel>
          <IntegrityChip label="All roles require reconfirmation before engagement" tone="amber" />
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Stakeholder</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Professional source</th>
                </tr>
              </thead>
              <tbody>
                {account.stakeholders.map((s) => (
                  <tr key={s.id} className="border-b border-zinc-100 last:border-b-0">
                    <td className="px-4 py-3 font-mono text-[11px] text-zinc-500">{s.id}</td>
                    <td className="px-4 py-3 text-xs font-medium text-zinc-950">{s.name}</td>
                    <td className="px-4 py-3 text-xs leading-snug text-zinc-600">{s.designation}</td>
                    <td className="px-4 py-3">
                      <IntegrityChip label="Reconfirm role" tone="neutral" />
                    </td>
                    <td className="px-4 py-3">
                      <ExternalSource value={s.source || s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
            <Route className="h-3.5 w-3.5 text-achala" />
            <span>
              <span className="font-mono text-achala">{account.id}-O1</span> priority engagement
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">{account.o1Engagement}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
            <Route className="h-3.5 w-3.5 text-achala" />
            <span>
              <span className="font-mono text-achala">{account.id}-O2</span> priority engagement
            </span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">{account.o2Engagement}</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
          <ShieldCheck className="h-3.5 w-3.5 text-achala" /> Approval & sponsorship
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-700">{account.approvalPath}</p>
      </div>
    </div>
  );
}

function PlayTab({ account }: { account: AccountView }) {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="hidden border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 md:grid md:grid-cols-[170px_1fr_1fr] md:gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Stage</span>
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-achala">
            {account.id}-O1 · {account.opportunities[0]?.name}
          </span>
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-achala">
            {account.id}-O2 · {account.opportunities[1]?.name}
          </span>
        </div>
        {account.play.map((s, i) => (
          <div
            key={s.stage}
            className="border-b border-zinc-100 p-4 last:border-b-0 md:grid md:grid-cols-[170px_1fr_1fr] md:gap-4"
          >
            <div className="flex items-center gap-2 md:flex-col md:items-start">
              <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-900">{s.stage}</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 md:mt-0">{s.o1}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 md:mt-0">{s.o2}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
            <ListChecks className="h-3.5 w-3.5 text-achala" /> Next action / owner
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">{account.nextAction}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-900">
              <Users className="h-3.5 w-3.5 text-achala" /> Current status
            </p>
            <IntegrityChip label="Not contacted / not qualified" tone="neutral" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">{account.currentStatus}</p>
        </div>
      </div>
    </div>
  );
}

function SizingTab({ account }: { account: AccountView }) {
  const sheet = evidenceFor(account.id)[0]?.location.split("!")[0] ?? PORTFOLIO.source.location;
  const entryEqual = account.entryCreditLow === account.entryCreditHigh;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <GTile
          label="Account total — both hypotheses"
          value={aedRange(account.totalLowAed, account.totalHighAed)}
          sub={`source USD ${aedNum(account.totalLowUsd)}–${aedNum(account.totalHighUsd)}`}
        >
          <SourceChip source={{ doc: "C", location: sheet }} />
        </GTile>
        <GTile
          label="Entry-fee credit"
          value={entryEqual ? aed(account.entryCreditLow) : aedRange(account.entryCreditLow, account.entryCreditHigh)}
          sub="Default planning input — no entry fee assumed until a partner or entry engagement is agreed"
        >
          <IntegrityChip label="Editable planning input" tone="neutral" />
        </GTile>
        <GTile
          label="Net non-overlapping potential"
          value={aedRange(account.netLowAed, account.netHighAed)}
          sub="Account total less entry-fee credit — planning arithmetic only"
        >
          <IntegrityChip label="Planning range, not forecast" tone="amber" />
        </GTile>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white px-5 py-2">
        <KV k="Pricing assumptions" v={account.pricingAssumptions} />
        <KV
          k="Margin check"
          v={
            <span className="inline-flex flex-wrap items-center gap-2">
              <span>{account.marginCheck}</span>
              <IntegrityChip label="Margin gate" tone="amber" />
            </span>
          }
        />
      </div>

      <div>
        <GroupLabel>Regional reference-led acquisition</GroupLabel>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          {account.peers.map((p, i) => (
            <div key={`${p.name}-${i}`} className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <span className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  P{i + 1}
                </span>
                <p className="text-sm font-semibold tracking-tight text-zinc-950">{p.name}</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{p.pattern}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
          <p className="text-xs leading-relaxed text-zinc-600">{account.referenceUse}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <SourceChip source={{ doc: "C", location: "§09" }} />
            <SourceChip source={{ doc: "B", location: "V4.0" }} />
          </div>
        </div>
      </div>

      <div>
        <GroupLabel>Decision review</GroupLabel>
        <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll max-h-[360px] overflow-y-auto px-4">
            {account.review.map((r) => (
              <div
                key={r.key}
                className="grid grid-cols-1 gap-1 border-b border-zinc-100 py-3 last:border-b-0 md:grid-cols-[190px_1fr_1fr] md:gap-4"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{r.key}</p>
                <p className="text-xs leading-relaxed text-zinc-700">{r.o1}</p>
                <p className="text-xs leading-relaxed text-zinc-700">{r.o2}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs leading-relaxed text-zinc-600">
              Weighted priority:{" "}
              <span className="font-semibold text-zinc-900">Not assessed — completed after validation</span>
            </p>
            <IntegrityChip label="Not assessed" tone="amber" />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {account.priorityCriteria.map((c) => (
              <span
                key={c.criterion}
                className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-500"
              >
                {c.criterion} × {pct(c.weight)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- dossier tabs ---------------- */

const TAB_ITEMS: { value: string; label: string }[] = [
  { value: "thesis", label: "A · Thesis" },
  { value: "priorities", label: "B · Priorities" },
  { value: "evidence", label: "C · Evidence" },
  { value: "opportunities", label: "D · Opportunities" },
  { value: "buying", label: "E · Buying centre" },
  { value: "play", label: "F · Sales play" },
  { value: "sizing", label: "G · Sizing & replication" },
];

export function DossierTabs({ account }: { account: AccountView }) {
  return (
    <Tabs defaultValue="thesis" className="mt-6">
      <div className="achala-scroll overflow-x-auto pb-1">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1">
          {TAB_ITEMS.map((t) => (
            <TabsTrigger
              key={t.value}
              value={t.value}
              className="h-8 flex-none rounded-md px-3 font-mono text-xs text-zinc-600 data-[state=active]:bg-white data-[state=active]:text-achala data-[state=active]:shadow-sm"
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="thesis" className="pt-4">
        <ThesisTab account={account} />
      </TabsContent>
      <TabsContent value="priorities" className="pt-4">
        <PrioritiesTab account={account} />
      </TabsContent>
      <TabsContent value="evidence" className="pt-4">
        <EvidenceTab account={account} />
      </TabsContent>
      <TabsContent value="opportunities" className="pt-4">
        <OpportunitiesTab account={account} />
      </TabsContent>
      <TabsContent value="buying" className="pt-4">
        <BuyingCentreTab account={account} />
      </TabsContent>
      <TabsContent value="play" className="pt-4">
        <PlayTab account={account} />
      </TabsContent>
      <TabsContent value="sizing" className="pt-4">
        <SizingTab account={account} />
      </TabsContent>
    </Tabs>
  );
}

export default DossierTabs;
