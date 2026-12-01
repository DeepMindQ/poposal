import { usdToAed, type SourceRef } from "./fx";
import { FUNDING_TOTAL } from "./investment";
import { ASSURANCE } from "./assurance";

/**
 * Programme cash ledger, reinvestment and timing scenarios.
 *
 * Single-flow money principle: ONE physical account. Every dirham of customer
 * collection passes the same ordered waterfall — delivery expenditure →
 * partner share → commission → (split) reinvestment-eligible surplus /
 * retained working-capital buffer. Investment recovery is a DERIVED cumulative
 * measure (min(invested, net operating cash)) — never a simultaneous draw.
 * The same collection therefore cannot fund delivery, count as recovered
 * investment and appear as reinvestment cash at the same time.
 *
 * Verified anchors: programme funding calendar (Doc A Table 47), route mix and
 * closure calendar (Doc A §4/§9.2). All collection timing, margin and advance
 * parameters are MODELED and labelled as such.
 */

/* ---------------- verified programme funding calendar ---------------- */

/**
 * The engagement, stated precisely:
 *   · month 0 (Dec 2026)  — mobilisation: incorporation, insurance, advance, travel
 *   · months 1–6 (Jan–Jun 2027) — THE SIX MONTHS OF CONSULTING (4 Jan – 2 Jul 2027)
 *   · month 7 onward      — post-engagement collections tail; no consulting, no programme spend
 * Table 47 funds exactly the seven calendar months above: AED 178,048.
 */
/** Dec 2026 … Jun 2027 scheduled programme need (Table 47). July onward: 0. */
export const PROGRAMME_NEEDS: number[] = [41860, 12698, 24698, 24698, 24698, 24698, 24698];
export const PROGRAMME_SCHEDULED_TOTAL = FUNDING_TOTAL.scheduled; // 178,048
export const PROGRAMME_CEILING = FUNDING_TOTAL.ceiling; // 179,672
/** Consulting months inside the mandate: January–June 2027. */
export const CONSULTING_MONTHS = 6;
/** Ledger index of the final consulting month (Jun 27); close-out 2 Jul 2027. */
export const MANDATE_END_MONTH = 6;

export const MONTH_LABELS = [
  "Dec 26", "Jan 27", "Feb 27", "Mar 27", "Apr 27", "May 27", "Jun 27", "Jul 27",
  "Aug 27", "Sep 27", "Oct 27", "Nov 27", "Dec 27", "Jan 28", "Feb 28", "Mar 28",
  "Apr 28", "May 28", "Jun 28", "Jul 28", "Aug 28", "Sep 28", "Oct 28", "Nov 28", "Dec 28", "Jan 29",
];
export const PROGRAMME_MONTHS = 7; // Dec–Jun; Jul onward is close-out / collections tail

/**
 * Presentation window: every chart and monthly table on screen stops at the
 * close-out month (Jul 27, index 7). The engagement runs to 2 July 2027 and
 * nothing is charted beyond it. Collections that land after close-out stay in
 * the totals as the post-window recovery tail and are reported as figures,
 * never drawn as extra months.
 */
export const DISPLAY_END_MONTH = 7;
export const DISPLAY_MONTHS = DISPLAY_END_MONTH + 1;

/* ---------------- default deal set (verified route mix, Table 11 / §9.2) ---------------- */

export interface DealSpec {
  id: string;
  name: string;
  route: string;
  month: number; // signing month index (0 = Dec 26)
  grossUsd: number;
  partner: boolean; // partner-route deal — partner share applies
}

export const DEFAULT_DEALS: DealSpec[] = [
  { id: "feb-inbound", name: "Feb UAE campaign inbound", route: "Campaign inbound", month: 2, grossUsd: 25000, partner: false },
  { id: "mar-relationship", name: "Mar relationship-led win", route: "Relationships & referrals", month: 3, grossUsd: 100000, partner: false },
  { id: "apr-partner", name: "Apr partner-led win", route: "UAE delivery partners", month: 4, grossUsd: 125000, partner: true },
  { id: "apr-demand", name: "Apr funded demand win", route: "Funded demand / procurement", month: 4, grossUsd: 25000, partner: false },
  { id: "may-direct", name: "May direct strategic win", route: "Direct strategic", month: 5, grossUsd: 75000, partner: false },
  { id: "may-warm", name: "May warm referral win", route: "Relationships & referrals", month: 5, grossUsd: 50000, partner: false },
  { id: "jun-partner", name: "Jun partner-led win", route: "UAE delivery partners", month: 6, grossUsd: 62500, partner: true },
  { id: "jun-demand", name: "Jun active demand win", route: "Funded demand / procurement", month: 6, grossUsd: 50000, partner: false },
  { id: "jun-direct", name: "Jun direct win", route: "Direct strategic", month: 6, grossUsd: 25000, partner: false },
];
export const DEFAULT_DEALS_NOTE =
  "Verified nine-win route mix and monthly closure calendar (Doc A §4.1 Table 11, §9.2 Table 37). Deal values are Achala net qualifying targets, the objective basis this application applies consistently (Table 4): partner-route gross contracts gross up at the modeled 20% partner share, so Apr USD 125K gross is 100K net and Jun USD 62.5K gross is 50K net. The documented mix therefore delivers exactly the USD 500,000 net objective. Signing shape is verified; every collection-timing parameter below it is modeled.";

/* ---------------- modeled configuration ---------------- */

export interface CashConfig {
  /** Customer advance % of contract value invoiced at mobilisation. */
  advancePct: number;
  /** Customer payment terms (days from invoice). */
  paymentTermsDays: number;
  /** Additional collection delay (days beyond terms). */
  collectionDelayDays: number;
  /** Delivery contribution margin (gross value minus delivery cost, %). */
  marginPct: number;
  /** Mobilisation lag — signing to delivery start (months). */
  mobilisationMonths: number;
  /** Delivery duration of each engagement (months). */
  deliveryMonths: number;
  /** Partner share on partner-route deals (% of gross). */
  partnerSharePct: number;
  /** Share of operating surplus eligible to fund future programme months (%). */
  reinvestEligibilityPct: number;
  /** Partial-collections stress: 70% on time, 30% delayed +60 days. */
  partialCollections: boolean;
}

export const CASH_DEFAULTS: CashConfig = {
  advancePct: 20,
  paymentTermsDays: 45,
  collectionDelayDays: 30,
  marginPct: 25,
  mobilisationMonths: 1,
  deliveryMonths: 4,
  partnerSharePct: 20,
  reinvestEligibilityPct: 80,
  partialCollections: false,
};

export const CASH_CONFIG_NOTE =
  "All of these are illustrative assumptions, clearly labeled. The reference documents set no customer payment terms, delivery margins or advance percentages. Defaults are the approved discussion set; challenge any of them on screen.";

export const CASH_CONFIG_RANGES = {
  advancePct: [0, 50] as const,
  paymentTermsDays: [0, 90] as const,
  collectionDelayDays: [0, 90] as const,
  marginPct: [10, 45] as const,
  mobilisationMonths: [0, 3] as const,
  deliveryMonths: [2, 12] as const,
  partnerSharePct: [0, 35] as const,
  reinvestEligibilityPct: [50, 100] as const,
};

/* ---------------- deal-level cash-flow construction ---------------- */

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Add `amount` at fractional month `t` split across the two adjacent buckets. */
function spreadAt(arr: number[], t: number, amount: number) {
  const i = Math.floor(t);
  const f = t - i;
  const lo = amount * (1 - f);
  const hi = amount * f;
  if (i >= 0 && i < arr.length) arr[i] += lo;
  if (i + 1 >= 0 && i + 1 < arr.length) arr[i + 1] += hi;
}

export interface DealFlow {
  spec: DealSpec;
  grossAed: number;
  partnerShareAed: number;
  netAed: number;
  /** Accrual contribution recognized in proportion to invoices issued. */
  accrualContributionAed: number;
  invoices: number[];
  collections: number[];
  delivery: number[];
  partnerPayout: number[];
  commissionCash: number[];
}

function buildDealFlow(spec: DealSpec, cfg: CashConfig, horizon: number): DealFlow {
  const grossAed = usdToAed(spec.grossUsd);
  const partnerShareAed = spec.partner ? r2((grossAed * cfg.partnerSharePct) / 100) : 0;
  const netAed = r2(grossAed - partnerShareAed);
  const commissionAccrued = r2((netAed * ASSURANCE.commission.pct) / 100);
  // Accrual contribution: margin on Achala's net qualifying value minus commission.
  // Partner-route delivery cost applies to the net share only — the partner's own
  // share funds the partner's delivery. No cost double-counting between the two.
  const accrualContributionAed = r2(((netAed * cfg.marginPct) / 100) - commissionAccrued);

  const invoices: number[] = Array(horizon).fill(0);
  const collections: number[] = Array(horizon).fill(0);
  const delivery: number[] = Array(horizon).fill(0);

  // The customer is invoiced on the full gross contract.
  const start = spec.month + cfg.mobilisationMonths;
  const advance = (grossAed * cfg.advancePct) / 100;
  spreadAt(invoices, start, advance);
  const remaining = grossAed - advance;
  const perMilestone = remaining / cfg.deliveryMonths;
  for (let k = 1; k <= cfg.deliveryMonths; k++) spreadAt(invoices, start + k, perMilestone);

  const lag = (cfg.paymentTermsDays + cfg.collectionDelayDays) / 30;
  for (let t = 0; t < horizon; t++) {
    if (invoices[t] <= 0) continue;
    if (cfg.partialCollections) {
      spreadAt(collections, t + lag, invoices[t] * 0.7);
      spreadAt(collections, t + lag + 2, invoices[t] * 0.3);
    } else {
      spreadAt(collections, t + lag, invoices[t]);
    }
  }

  // Delivery expenditure: (1 − margin) × net qualifying value, over the delivery window.
  const deliveryCost = (netAed * (100 - cfg.marginPct)) / 100;
  for (let k = 0; k < cfg.deliveryMonths; k++) spreadAt(delivery, start + k + 0.5, deliveryCost / cfg.deliveryMonths);

  const partnerPayout: number[] = Array(horizon).fill(0);
  const commissionCash: number[] = Array(horizon).fill(0);
  const netFactor = grossAed > 0 ? netAed / grossAed : 0;
  for (let m = 0; m < horizon; m++) {
    if (collections[m] > 0) {
      partnerPayout[m] = r2((collections[m] / grossAed) * partnerShareAed);
      commissionCash[m] = r2((collections[m] * netFactor * ASSURANCE.commission.pct) / 100);
    }
  }
  return { spec, grossAed, partnerShareAed, netAed, accrualContributionAed, invoices, collections, delivery, partnerPayout, commissionCash };
}

/* ---------------- the single-account ledger ---------------- */

export interface LedgerRow {
  m: number;
  month: string;
  inProgramme: boolean;
  need: number;
  invoices: number;
  collections: number;
  delivery: number;
  partner: number;
  commission: number;
  /** Internal eligible surplus applied to this month's programme need. */
  reinvested: number;
  /** Fresh capital injected by Achala this month (programme + delivery bridging). */
  fresh: number;
  /** Fresh capital portion funding the programme need (need − reinvested). */
  freshProgramme: number;
  /** Fresh capital portion bridging delivery/partner/commission timing deficits. */
  freshBridging: number;
  /** End-of-month internal balance (eligible + retained pools). */
  balance: number;
  eligiblePool: number;
  retainedPool: number;
  cumulativeFresh: number;
  cumulativeInvestment: number;
  cumulativeNetOperatingCash: number;
}

export interface LedgerResult {
  config: CashConfig;
  deals: DealSpec[];
  rows: LedgerRow[];
  dealFlows: DealFlow[];
  totals: {
    signedGrossAed: number;
    signedNetAed: number;
    partnerShareAed: number;
    commissionAccruedAed: number;
    commissionCashAed: number;
    invoicesAed: number;
    collectionsAed: number;
    deliveryAed: number;
    partnerCashAed: number;
    accrualContributionAed: number;
    netOperatingCashAed: number;
    reinvestedAed: number;
    freshAed: number;
  };
  milestones: {
    achievementPct: number;
    economicBreakEvenMonth: number | null;
    cashFlowBreakEvenMonth: number | null;
    selfFundingMonth: number | null;
    peakCashExposureAed: number;
    unrecoveredProgrammeAed: number;
    remainingFinancialCommitmentsAed: number;
    recoveryNote: string;
    /** Window-scoped measures — evaluated at the 2 Jul 2027 close-out. */
    windowMeasures: {
      /** First month any customer cash arrives. */
      firstCollectionMonth: number | null;
      /** Cumulative net operating cash at the window end (Jun 27). */
      netOperatingCashAed: number;
      /** Cumulative fresh capital injected at the window end (Jun 27). */
      freshAed: number;
      /** Programme investment not yet recovered at close-out. */
      unrecoveredProgrammeAed: number;
      /** Customer collections that land strictly after the window. */
      postWindowCollectionsAed: number;
      /** Portion of the objective signed inside the six consulting months. */
      signedInWindowPct: number;
    };
  };
}

export function computeLedger(deals: DealSpec[], config: CashConfig): LedgerResult {
  const cfg = { ...CASH_DEFAULTS, ...config };
  const horizon = Math.max(
    PROGRAMME_MONTHS + 7,
    ...deals.map((d) => d.month + Math.ceil(cfg.mobilisationMonths + cfg.deliveryMonths + (cfg.paymentTermsDays + cfg.collectionDelayDays) / 30 + 4) + 1),
    14
  );
  const flows = deals.map((d) => buildDealFlow(d, cfg, horizon));

  const rows: LedgerRow[] = [];
  let balance = 0;
  let eligiblePool = 0;
  let retainedPool = 0;
  let cumulativeFresh = 0;
  let cumulativeInvestment = 0;
  let cumulativeNetOperatingCash = 0;
  const totals = {
    signedGrossAed: 0, signedNetAed: 0, partnerShareAed: 0, commissionAccruedAed: 0, commissionCashAed: 0,
    invoicesAed: 0, collectionsAed: 0, deliveryAed: 0, partnerCashAed: 0, accrualContributionAed: 0,
    netOperatingCashAed: 0, reinvestedAed: 0, freshAed: 0,
  };

  for (const f of flows) {
    totals.signedGrossAed += f.grossAed;
    totals.signedNetAed += f.netAed;
    totals.partnerShareAed += f.partnerShareAed;
    totals.accrualContributionAed += f.accrualContributionAed;
  }
  totals.commissionAccruedAed = r2((totals.signedNetAed * ASSURANCE.commission.pct) / 100);

  for (let m = 0; m < horizon; m++) {
    const collections = r2(flows.reduce((a, f) => a + f.collections[m], 0));
    const delivery = r2(flows.reduce((a, f) => a + f.delivery[m], 0));
    const partner = r2(flows.reduce((a, f) => a + f.partnerPayout[m], 0));
    const commission = r2(flows.reduce((a, f) => a + f.commissionCash[m], 0));
    const invoices = r2(flows.reduce((a, f) => a + f.invoices[m], 0));
    const obligations = r2(delivery + partner + commission);

    // ---- single-account waterfall ----
    // 1. cash available: collections + opening pools
    let available = balance + collections;
    // 2. pay delivery obligations; shortfall (if any) is covered by fresh capital
    let fresh = 0;
    if (available < obligations) {
      fresh = r2(obligations - available);
      available = obligations;
    }
    available = r2(available - obligations);
    // 3. surplus → eligible / retained split (modeled working-capital discipline)
    const eligibleAdd = r2((available * cfg.reinvestEligibilityPct) / 100);
    const retainedAdd = r2(available - eligibleAdd);
    eligiblePool = r2(eligiblePool + eligibleAdd);
    retainedPool = r2(retainedPool + retainedAdd);
    // 4. programme need — funded from eligible surplus first, fresh capital second
    const need = m < PROGRAMME_MONTHS ? PROGRAMME_NEEDS[m] : 0;
    const reinvested = r2(Math.min(eligiblePool, need));
    eligiblePool = r2(eligiblePool - reinvested);
    fresh = r2(fresh + (need - reinvested));
    balance = r2(eligiblePool + retainedPool);

    cumulativeFresh = r2(cumulativeFresh + fresh);
    cumulativeInvestment = r2(cumulativeInvestment + need);
    cumulativeNetOperatingCash = r2(cumulativeNetOperatingCash + collections - obligations);
    totals.netOperatingCashAed = r2(totals.netOperatingCashAed + collections - obligations);

    totals.invoicesAed += invoices;
    totals.collectionsAed += collections;
    totals.deliveryAed += delivery;
    totals.partnerCashAed += partner;
    totals.commissionCashAed += commission;
    totals.reinvestedAed += reinvested;
    totals.freshAed += fresh;

    rows.push({
      m, month: MONTH_LABELS[m] ?? `M${m}`, inProgramme: m < PROGRAMME_MONTHS, need,
      invoices, collections, delivery, partner, commission,
      reinvested, fresh, freshProgramme: r2(need - reinvested), freshBridging: r2(fresh - (need - reinvested)),
      balance, eligiblePool: r2(eligiblePool), retainedPool: r2(retainedPool),
      cumulativeFresh, cumulativeInvestment, cumulativeNetOperatingCash,
    });
  }
  Object.keys(totals).forEach((k) => {
    (totals as unknown as Record<string, number>)[k] = r2((totals as unknown as Record<string, number>)[k]);
  });

  /* ---- derived milestones (never conflated) ---- */
  const targetAed = usdToAed(ASSURANCE.targetUsd);
  const achievementPct = targetAed > 0 ? r2((totals.signedNetAed / targetAed) * 100) : 0;

  // Economic break-even: cumulative accrual contribution (recognized with invoices) ≥ scheduled programme investment
  let econBE: number | null = null;
  let cumContrib = 0;
  for (let m = 0; m < horizon; m++) {
    const contrib = flows.reduce((a, f) => {
      const frac = f.grossAed > 0 ? f.invoices[m] / f.grossAed : 0;
      return a + f.accrualContributionAed * frac;
    }, 0);
    cumContrib = r2(cumContrib + contrib);
    if (cumContrib >= PROGRAMME_SCHEDULED_TOTAL) { econBE = m; break; }
  }

  // Cash-flow break-even: cumulative net operating cash (collections − obligations) ≥ cumulative programme investment.
  // Deliberately measured against the programme investment, NOT total injected fresh capital — delivery
  // bridging is recoverable working capital, and conflating the two would double-count the recovery test.
  let cashBE: number | null = null;
  for (const row of rows) {
    if (row.cumulativeNetOperatingCash >= row.cumulativeInvestment && row.cumulativeInvestment > 0) { cashBE = row.m; break; }
  }

  // Operational self-funding: first month ≤ Jun from which no fresh capital is ever required again (incl. post-mandate obligations)
  let selfFund: number | null = null;
  for (let m = 0; m < PROGRAMME_MONTHS; m++) {
    if (PROGRAMME_NEEDS[m] === 0) continue;
    const ok = rows.slice(m).every((r) => r.fresh === 0);
    if (ok) { selfFund = m; break; }
  }

  const peakCashExposureAed = rows.reduce((a, r) => Math.max(a, r.cumulativeFresh), 0);
  // Unrecovered programme investment: scheduled investment minus operations-generated cash, floored at zero
  const unrecoveredProgrammeAed = r2(Math.max(0, PROGRAMME_SCHEDULED_TOTAL - totals.netOperatingCashAed));
  // Remaining financial commitments: uncollected receivables + commission accrued but unpaid
  const remainingFinancialCommitmentsAed = r2(
    Math.max(0, totals.signedGrossAed - totals.collectionsAed) + Math.max(0, totals.commissionAccruedAed - totals.commissionCashAed)
  );

  /* ---- window-scoped measures: the six consulting months are the mandate;
   *      everything after Jun 27 is the collections tail, not consulting. ---- */
  const winRow = rows[MANDATE_END_MONTH];
  const firstCollectionMonth = rows.find((r) => r.collections > 0)?.m ?? null;
  const postWindowCollectionsAed = r2(rows.filter((r) => r.m > MANDATE_END_MONTH).reduce((a, r) => a + r.collections, 0));
  const windowMeasures = {
    firstCollectionMonth,
    netOperatingCashAed: winRow ? winRow.cumulativeNetOperatingCash : 0,
    freshAed: winRow ? winRow.cumulativeFresh : 0,
    // Recovery inside the window floors net operating cash at zero — a negative
    // operating balance means nothing is recovered yet, never "more than invested".
    unrecoveredProgrammeAed: r2(Math.max(0, PROGRAMME_SCHEDULED_TOTAL - Math.max(0, winRow ? winRow.cumulativeNetOperatingCash : 0))),
    postWindowCollectionsAed,
    signedInWindowPct: achievementPct,
  };

  return {
    config: cfg, deals, rows, dealFlows: flows, totals,
    milestones: {
      achievementPct,
      economicBreakEvenMonth: econBE,
      cashFlowBreakEvenMonth: cashBE,
      selfFundingMonth: selfFund,
      peakCashExposureAed,
      unrecoveredProgrammeAed,
      remainingFinancialCommitmentsAed,
      windowMeasures,
      recoveryNote:
        "Recovery is a derived measure: min(cumulative programme investment, cumulative net operating cash). It is never a simultaneous cash draw alongside reinvestment; the single-account waterfall guarantees the separation. Milestones dated after Jun 27 recover through the collections tail, after consulting has ended.",
    },
  };
}

/* ---------------- timing scenarios ---------------- */

export interface ScenarioSpec {
  id: string;
  name: string;
  description: string;
  config?: Partial<CashConfig>;
  /** Signing-month transform applied to the default deal set. */
  shiftMonths?: number;
  /** Remove the early (Feb/Mar) signings entirely. */
  dropEarly?: boolean;
}

export const SCENARIOS: ScenarioSpec[] = [
  {
    id: "plan",
    name: "Plan as scheduled",
    description: "The verified closure calendar with the approved default timing assumptions. This is the reference case.",
  },
  {
    id: "collections-delayed",
    name: "Signed on schedule, collections delayed",
    description: "Customers pay to contract but 45 days beyond terms: an extra 75-day total collection lag on every invoice.",
    config: { collectionDelayDays: 75 },
  },
  {
    id: "signing-plus-1",
    name: "Contract signing delayed one month",
    description: "Every closure slips one month; February business arrives in March.",
    shiftMonths: 1,
  },
  {
    id: "signing-plus-2",
    name: "Contract signing delayed two months",
    description: "Every closure slips two months, the compounding case where mobilisation and decision cycles overrun.",
    shiftMonths: 2,
  },
  {
    id: "partial-collections",
    name: "Partial customer collections",
    description: "70% of each invoice collects on schedule; 30% slips 60 days further. Receivables stress on top of terms.",
    config: { partialCollections: true },
  },
  {
    id: "front-loaded-delivery",
    name: "Higher initial delivery expenditure",
    description: "Mobilisation-heavy delivery: contribution margin of 15% instead of 25%, so early delivery months carry more cost.",
    config: { marginPct: 15 },
  },
  {
    id: "no-early-business",
    name: "No business in the initial months",
    description: "February and March signings fall away entirely; the mandate runs on Achala's funding until April.",
    dropEarly: true,
  },
  {
    id: "early-advances",
    name: "Earlier-than-expected customer advances",
    description: "40% advances negotiated and lighter collection friction (15-day delay), the favourable case worth testing.",
    config: { advancePct: 40, collectionDelayDays: 15 },
  },
];

export function runScenario(s: ScenarioSpec, baseConfig: CashConfig = CASH_DEFAULTS): LedgerResult {
  let deals = DEFAULT_DEALS;
  if (s.shiftMonths) deals = deals.map((d) => ({ ...d, month: d.month + s.shiftMonths! }));
  if (s.dropEarly) deals = deals.filter((d) => d.month >= 4);
  return computeLedger(deals, { ...baseConfig, ...(s.config ?? {}) });
}

export const LEDGER_NOTES = {
  verified: "Programme funding calendar, route mix, closure calendar and all commercial constants are Document A/B figures.",
  modeled: CASH_CONFIG_NOTE,
  waterfall:
    "Ordered waterfall on every collection: delivery expenditure → partner share → commission → split (reinvestment-eligible surplus / retained working-capital buffer). The retained buffer never funds programme months; only eligible surplus does.",
  source: { doc: "A", location: "Table 47; §4.1 Table 11; §9.2 Table 37; timing assumptions modeled" } as SourceRef,
};
