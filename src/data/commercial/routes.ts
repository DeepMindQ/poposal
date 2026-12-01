import { usdToAed, type SourceRef } from "./fx";

/**
 * Chapter 03 — Revenue Acquisition Strategy
 * Source: Document A §4 (five acquisition routes), §9 (revenue architecture)
 */
export interface Route {
  name: string;
  dealsUsd: number[];
  targetUsd: number;
  targetAed: number;
  wins: number;
  focus: string;
}

export const ROUTES: Route[] = [
  {
    name: "Relationships and executive referrals",
    dealsUsd: [100000, 50000],
    targetUsd: 150000,
    targetAed: usdToAed(150000),
    wins: 2,
    focus: "Warm introductions through Achala's network and executive referrals; highest-trust entry point.",
  },
  {
    name: "UAE delivery partners",
    dealsUsd: [100000, 50000],
    targetUsd: 150000,
    targetAed: usdToAed(150000),
    wins: 2,
    focus: "Local delivery partners where a UAE footprint is decisive; pursue funded work packages where the model is competitive.",
  },
  {
    name: "Direct strategic acquisition",
    dealsUsd: [75000, 25000],
    targetUsd: 100000,
    targetAed: usdToAed(100000),
    wins: 2,
    focus: "Direct pursuit of the ten prepared strategic accounts and other Tier-1 enterprises.",
  },
  {
    name: "Funded demand / procurement",
    dealsUsd: [50000, 25000],
    targetUsd: 75000,
    targetAed: usdToAed(75000),
    wins: 2,
    focus: "Respond to funded demand and procurement activity; Achala's offshore engineering and consulting capacity is the initial advantage.",
  },
  {
    name: "UAE campaign inbound",
    dealsUsd: [25000],
    targetUsd: 25000,
    targetAed: usdToAed(25000),
    wins: 1,
    focus: "Targeted GCC-wide campaigns converting inbound interest into bounded scopes.",
  },
];

export const ROUTE_TOTAL = {
  targetUsd: 500000,
  targetAed: usdToAed(500000),
  wins: 9,
  note: "Relationship and SI routes carry USD 300K of the target; direct, procurement and inbound routes contribute the balance.",
  integrity: "Illustrative deal mix — not booked pipeline.",
  source: { doc: "A", location: "§4.1 Table 11" } as SourceRef,
};

export interface MonthMilestone {
  month: string;
  closures: string;
  newSignedUsd: number;
  cumulativeUsd: number;
  cumulativeAed: number;
}

const cum = [0, 25000, 125000, 250000, 375000, 500000];
const monthDefs = [
  { month: "January", closures: "Scope early work; close earlier if available." },
  { month: "February", closures: "USD 25K UAE inbound." },
  { month: "March", closures: "USD 100K relationship-led." },
  { month: "April", closures: "USD 100K partner + USD 25K active demand." },
  { month: "May", closures: "USD 75K direct + USD 50K warm." },
  { month: "June", closures: "USD 50K partner + USD 50K active + USD 25K direct." },
];

export const CALENDAR: MonthMilestone[] = monthDefs.map((m, i) => ({
  ...m,
  newSignedUsd: i === 0 ? 0 : cum[i] - cum[i - 1],
  cumulativeUsd: cum[i],
  cumulativeAed: usdToAed(cum[i]),
}));

export const CALENDAR_NOTE = {
  text: "The sequence reconciles with the nine-deal acquisition mix. No particular customer or route is assumed to close in a given month; actual opportunities replace placeholders as evidence emerges. Final close-out through 2 July.",
  source: { doc: "A", location: "§9.2 Table 37" } as SourceRef,
};

export const FUNNEL = {
  qualifiedUsd: 2500000,
  qualifiedAed: usdToAed(2500000),
  opportunities: 40,
  coverage: "5x",
  conversionPct: 20,
  investmentMultiple: "10.22x",
  multipleNote: "Targeted contract value ÷ base programme investment ceiling (AED 179,672); a ratio, not profitability, net return or ROI.",
  source: { doc: "A", location: "Table 3" } as SourceRef,
};

export const AWARENESS = {
  window: "14 December – 30 June",
  addressableContacts: 100000,
  touchesMin: 8000,
  touchesMax: 12000,
  note: "GCC-wide awareness runs from 14 December to 30 June: addressable universe up to 100,000 contacts, with 8,000–12,000 targeted touches across eligible cohorts, subject to capacity and permissions (§6.3).",
  sdr: "Dedicated India-based SDR: verifies data, schedules appointments, manages targeted and regional campaigns, records responses and maintains CRM.",
  source: { doc: "A", location: "Executive summary; §6" } as SourceRef,
};
