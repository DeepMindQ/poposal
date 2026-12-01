import { usdToAed } from "./fx";
import raw from "./accounts.json";

/** Raw JSON shape produced by the document extraction pipeline (Documents B + C). */
export interface RawOpportunityRow {
  key: string;
  o1: string;
  o2: string;
}
export interface RawSizingRow {
  id: string;
  package: string;
  mix: string;
  hoursLow: number | null;
  hoursHigh: number | null;
  rateLow: number | null;
  rateHigh: number | null;
  valueLow: number | null;
  valueHigh: number | null;
  basis: string;
}
export interface RawStakeholder {
  id: string;
  name: string;
  designation: string;
  status: string;
  source: string;
}
export interface RawReviewRow {
  key: string;
  o1: string;
  o2: string;
}
export interface RawAccount {
  id: string;
  name: string;
  meta: string;
  potentialLow: number | null;
  potentialHigh: number | null;
  qualification: string;
  thesis: string;
  companyContext: string;
  website: string;
  priorities: { id: string; title: string; body: string; source: string }[];
  challenges: { id: string; title: string; body: string; source: string }[];
  evidence: { id: string; signal: string; status: string; url: string }[];
  opportunities: RawOpportunityRow[];
  strengths: { opp: string; service: string; case: string; fit: string; url: string }[];
  serviceCatalogue: string;
  stakeholders: RawStakeholder[];
  o1Engagement: string;
  o2Engagement: string;
  approvalPath: string;
  play: { stage: string; o1: string; o2: string }[];
  nextAction: string;
  currentStatus: string;
  sizing: RawSizingRow[];
  totalLow: number | null;
  totalHigh: number | null;
  totalBasis: string;
  entryCreditLow: number;
  entryCreditHigh: number;
  netLow: number | null;
  netHigh: number | null;
  pricingAssumptions: string;
  marginCheck: string;
  peer1: string;
  peer2: string;
  peerPattern1: string;
  peerPattern2: string;
  referenceUse: string;
  assumptions: Record<string, { text: string; source: string }>;
  review: RawReviewRow[];
  priorityCriteria: { criterion: string; weight: number }[];
  approval: { key: string; low: string | number | null; high: string | number | null; basis: string }[];
}

const accounts = raw.accounts as unknown as RawAccount[];

export interface AccountOpportunity {
  id: string;
  name: string;
  signal: string;
  discoveryQuestion: string;
  scope: string;
  measures: string;
  buyingRoute: string;
  engagement: string;
  decisionPath: string;
  status: string;
  sizing: (RawSizingRow & { valueLowAed: number; valueHighAed: number })[];
}

export interface AccountView {
  id: string;
  name: string;
  industry: string;
  meta: string;
  potentialLowUsd: number;
  potentialHighUsd: number;
  potentialLowAed: number;
  potentialHighAed: number;
  qualification: string;
  thesis: string;
  companyContext: string;
  website: string;
  priorities: { id: string; title: string; body: string; source: string }[];
  challenges: { id: string; title: string; body: string; source: string }[];
  evidence: { id: string; signal: string; status: string; url: string }[];
  opportunities: AccountOpportunity[];
  strengths: { opp: string; service: string; case: string; fit: string; url: string }[];
  serviceCatalogue: string;
  stakeholders: RawStakeholder[];
  o1Engagement: string;
  o2Engagement: string;
  approvalPath: string;
  play: { stage: string; o1: string; o2: string }[];
  nextAction: string;
  currentStatus: string;
  totalLowUsd: number;
  totalHighUsd: number;
  totalLowAed: number;
  totalHighAed: number;
  entryCreditLow: number;
  entryCreditHigh: number;
  netLowAed: number;
  netHighAed: number;
  pricingAssumptions: string;
  marginCheck: string;
  peers: { name: string; pattern: string }[];
  referenceUse: string;
  assumptions: Record<string, { text: string; source: string }>;
  review: RawReviewRow[];
  priorityCriteria: { criterion: string; weight: number }[];
  approval: { key: string; low: string | number | null; high: string | number | null; basis: string }[];
}

function industryOf(meta: string): string {
  const parts = meta.split("•").map((s) => s.trim());
  return parts[1] ?? "—";
}

function opportunityKey(rows: RawOpportunityRow[], key: string, side: "o1" | "o2"): string {
  return rows.find((r) => r.key === key)?.[side] ?? "";
}

function nameOf(rawName: string, fallback: string): string {
  const m = rawName.match(/\|\s*(.+)$/);
  return m ? m[1].trim() : fallback;
}

export const ACCOUNTS: AccountView[] = accounts.map((a) => {
  const lowUsd = a.potentialLow ?? 0;
  const highUsd = a.potentialHigh ?? 0;
  const oppRows = a.opportunities;
  const o1: AccountOpportunity = {
    id: nameOf(oppRows.find((r) => r.key === "Opportunity ID")?.o1 ?? "", "O1"),
    name: nameOf(oppRows.find((r) => r.key === "Opportunity ID")?.o1 ?? "", "Opportunity 1"),
    signal: opportunityKey(oppRows, "Business signal (prior plan)", "o1"),
    discoveryQuestion: opportunityKey(oppRows, "Discovery question", "o1"),
    scope: opportunityKey(oppRows, "Proposed scope", "o1"),
    measures: opportunityKey(oppRows, "Target business measures", "o1"),
    buyingRoute: opportunityKey(oppRows, "Initial buying route", "o1"),
    engagement: opportunityKey(oppRows, "Account-specific engagement", "o1"),
    decisionPath: opportunityKey(oppRows, "Shared decision path", "o1"),
    status: opportunityKey(oppRows, "Commercial status", "o1"),
    sizing: a.sizing
      .filter((s) => s.id.startsWith(`${a.id}-O1`))
      .map((s) => ({ ...s, valueLowAed: usdToAed(s.valueLow ?? 0), valueHighAed: usdToAed(s.valueHigh ?? 0) })),
  };
  const o2: AccountOpportunity = {
    id: nameOf(oppRows.find((r) => r.key === "Opportunity ID")?.o2 ?? "", "O2"),
    name: nameOf(oppRows.find((r) => r.key === "Opportunity ID")?.o2 ?? "", "Opportunity 2"),
    signal: opportunityKey(oppRows, "Business signal (prior plan)", "o2"),
    discoveryQuestion: opportunityKey(oppRows, "Discovery question", "o2"),
    scope: opportunityKey(oppRows, "Proposed scope", "o2"),
    measures: opportunityKey(oppRows, "Target business measures", "o2"),
    buyingRoute: opportunityKey(oppRows, "Initial buying route", "o2"),
    engagement: opportunityKey(oppRows, "Account-specific engagement", "o2"),
    decisionPath: opportunityKey(oppRows, "Shared decision path", "o2"),
    status: opportunityKey(oppRows, "Commercial status", "o2"),
    sizing: a.sizing
      .filter((s) => s.id.startsWith(`${a.id}-O2`))
      .map((s) => ({ ...s, valueLowAed: usdToAed(s.valueLow ?? 0), valueHighAed: usdToAed(s.valueHigh ?? 0) })),
  };
  const entryLowUsd = a.entryCreditLow ?? 0;
  const entryHighUsd = a.entryCreditHigh ?? 0;
  return {
    id: a.id,
    name: a.name,
    industry: industryOf(a.meta),
    meta: a.meta,
    potentialLowUsd: lowUsd,
    potentialHighUsd: highUsd,
    potentialLowAed: usdToAed(lowUsd),
    potentialHighAed: usdToAed(highUsd),
    qualification: a.qualification,
    thesis: a.thesis,
    companyContext: a.companyContext,
    website: a.website,
    priorities: a.priorities,
    challenges: a.challenges,
    evidence: a.evidence,
    opportunities: [o1, o2],
    strengths: a.strengths,
    serviceCatalogue: a.serviceCatalogue,
    stakeholders: a.stakeholders,
    o1Engagement: a.o1Engagement,
    o2Engagement: a.o2Engagement,
    approvalPath: a.approvalPath,
    play: a.play,
    nextAction: a.nextAction,
    currentStatus: a.currentStatus,
    totalLowUsd: a.totalLow ?? 0,
    totalHighUsd: a.totalHigh ?? 0,
    totalLowAed: usdToAed(a.totalLow ?? 0),
    totalHighAed: usdToAed(a.totalHigh ?? 0),
    entryCreditLow: usdToAed(entryLowUsd),
    entryCreditHigh: usdToAed(entryHighUsd),
    netLowAed: usdToAed((a.netLow ?? a.totalLow ?? 0) - entryLowUsd),
    netHighAed: usdToAed((a.netHigh ?? a.totalHigh ?? 0) - entryHighUsd),
    pricingAssumptions: a.pricingAssumptions,
    marginCheck: a.marginCheck,
    peers: [
      { name: a.peer1, pattern: a.peerPattern1 },
      { name: a.peer2, pattern: a.peerPattern2 },
    ],
    referenceUse: a.referenceUse,
    assumptions: a.assumptions,
    review: a.review,
    priorityCriteria: a.priorityCriteria,
    approval: a.approval,
  };
});

export const PORTFOLIO = {
  lowUsd: 459300,
  highUsd: 848800,
  lowAed: usdToAed(459300),
  highAed: usdToAed(848800),
  hypotheses: 20,
  integrity: "Research hypotheses, not qualified pipeline. Not validated. Managed checkpoints: qualified pipeline, customer meetings, contracted business, delivery cost and margin — none established from this workbook.",
  source: { doc: "C", location: "00 Account Portfolio" },
} as const;
