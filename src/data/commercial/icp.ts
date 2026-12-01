import { FX_USD_AED, usdToAed, type SourceRef } from "./fx";

/**
 * M1 — Dynamic Ideal Customer Profile & addressable-market engine.
 *
 * Integrity classes (the three used throughout Book II):
 *  - VERIFIED              Document A/B/C figure.
 *  - DISCUSSION REFERENCE  Figure from the CEO conversation, flagged for
 *                          independent verification — never a Document figure.
 *  - MODELED               Explicit, labelled planning assumption. Bands only,
 *                          never a point estimate presented as fact.
 *
 * Hard rule (approved architecture): the 813-account coverage from Document A
 * §3.1 is a proposed execution allocation. ICP controls NEVER shrink or grow
 * it — they move the modeled addressable band and the coverage-concentration
 * indicator only. No verified company-level intersection data (employees ×
 * revenue × industry × technology) exists in the reference documents, so no
 * precise eligible count is ever presented as verified.
 */

/* ---------------- discussion-reference demography ---------------- */

export const UAE_DEMOGRAPHY = {
  registeredBusinesses: 1_400_000,
  integrity:
    "Discussion reference — approximately 1.4 million registered UAE businesses, subject to independent verification. Not a Document A/B/C figure and never mixed into verified counts.",
} as const;

/* ---------------- ICP state ---------------- */

export interface IcpState {
  /** Employee-strength gate (min employees). */
  minEmployees: number;
  /** Annual-revenue gate in AED. */
  minRevenueAed: number;
  /** 100% non-IT end-customer organisations — fixed principle, not toggleable. */
  nonItOnly: true;
  /** IT / SI / tech providers routed to the partner framework — fixed. */
  itToPartnerTrack: true;
  /** Number of emirates covered (1–7). */
  emirates: number;
  /** Qualitative fit scores, 0–100 (modeled). */
  technologyDemand: number;
  outsourcingSuitability: number;
  procurementAccessibility: number;
  decisionMakerAccess: number;
  recurringPotential: number;
}

export const ICP_DEFAULTS: IcpState = {
  minEmployees: 500,
  minRevenueAed: 36_725_000, // USD 10,000,000 × 3.6725 — the approved floor
  nonItOnly: true,
  itToPartnerTrack: true,
  emirates: 7,
  technologyDemand: 50,
  outsourcingSuitability: 50,
  procurementAccessibility: 50,
  decisionMakerAccess: 50,
  recurringPotential: 50,
};

/* ---------------- modeled gates & bands ---------------- */

export const EMPLOYEE_GATES = [
  { min: 100, label: "100+", shareLow: 0.025, shareHigh: 0.040 },
  { min: 250, label: "250+", shareLow: 0.012, shareHigh: 0.020 },
  { min: 500, label: "500+", shareLow: 0.005, shareHigh: 0.009 },
  { min: 1000, label: "1,000+", shareLow: 0.0025, shareHigh: 0.0045 },
  { min: 2000, label: "2,000+", shareLow: 0.0010, shareHigh: 0.0018 },
  { min: 5000, label: "5,000+", shareLow: 0.0003, shareHigh: 0.0006 },
] as const;

/** Modeled share of registered businesses at or above each employee gate. */
export const EMPLOYEE_GATES_NOTE =
  "Modeled bands — enterprise share of the registered-business population. Not verified data: the reference documents contain no company-level employee × revenue × industry intersection. Bands are adjustable judgment aids, clearly separated from verified counts.";

export const REVENUE_GATES_AED = [10_000_000, 25_000_000, 36_725_000, 50_000_000, 100_000_000] as const;

/** Modeled consistency — share of the size-gate population that also passes the revenue gate. */
function revenueConsistency(gateAed: number): { low: number; high: number } {
  if (gateAed <= 25_000_000) return { low: 0.85, high: 0.95 };
  if (gateAed <= 36_725_000) return { low: 0.75, high: 0.90 };
  if (gateAed <= 50_000_000) return { low: 0.70, high: 0.85 };
  return { low: 0.45, high: 0.65 };
}

const NON_IT_SHARE = { low: 0.92, high: 0.95 };

/** Relevance band from the five qualitative fit scores (average, mapped to 0.3–0.8). */
export function relevanceBand(state: IcpState): { low: number; high: number } {
  const avg =
    (state.technologyDemand +
      state.outsourcingSuitability +
      state.procurementAccessibility +
      state.decisionMakerAccess +
      state.recurringPotential) /
    5;
  const mid = 0.3 + (avg / 100) * 0.5; // avg 50 → 0.55
  return { low: Math.max(0.1, mid - 0.15), high: Math.min(0.9, mid + 0.15) };
}

/* ---------------- addressable-market computation ---------------- */

export interface AddressableResult {
  /** Modeled eligible-enterprise band. */
  low: number;
  high: number;
  /** Share of registered businesses that clear every gate. */
  penetrationLow: number;
  penetrationHigh: number;
  /** 813 ÷ modeled band — coverage-concentration indicator. */
  concentrationLow: number;
  concentrationHigh: number;
  verdict: "comfortable" | "ambitious" | "over-concentrated" | "allocation-exceeds-band";
  verdictNote: string;
  /** Explanation lines shown under the funnel. */
  steps: { label: string; low: number; high: number; note: string }[];
}

const VERIFIED_ALLOCATION = 813;

export function computeAddressable(state: IcpState): AddressableResult {
  const gate = EMPLOYEE_GATES.find((g) => g.min === state.minEmployees) ?? EMPLOYEE_GATES[2];
  const sizeLow = UAE_DEMOGRAPHY.registeredBusinesses * gate.shareLow;
  const sizeHigh = UAE_DEMOGRAPHY.registeredBusinesses * gate.shareHigh;

  const nonItLow = sizeLow * NON_IT_SHARE.low;
  const nonItHigh = sizeHigh * NON_IT_SHARE.high;

  const emirateFraction = Math.min(1, Math.max(1, state.emirates) / 7);
  const geoLow = nonItLow * emirateFraction;
  const geoHigh = nonItHigh * emirateFraction;

  const cons = revenueConsistency(state.minRevenueAed);
  const revLow = geoLow * cons.low;
  const revHigh = geoHigh * cons.high;

  const rel = relevanceBand(state);
  const low = Math.round(revLow * rel.low);
  const high = Math.round(revHigh * rel.high);

  const concentrationLow = high > 0 ? (VERIFIED_ALLOCATION / high) * 100 : Infinity; // conservative: vs high end
  const concentrationHigh = low > 0 ? (VERIFIED_ALLOCATION / low) * 100 : Infinity; // stressed: vs low end

  let verdict: AddressableResult["verdict"];
  let verdictNote: string;
  if (VERIFIED_ALLOCATION > high) {
    verdict = "allocation-exceeds-band";
    verdictNote =
      "The 813 proposed allocation exceeds even the optimistic end of the modeled band — revisit coverage quotas or the ICP gates before committing execution plans.";
  } else if (concentrationLow > 35) {
    verdict = "over-concentrated";
    verdictNote =
      "813 sits above roughly a third of the modeled band's low end — a concentration risk worth an explicit management call before coverage quotas are committed.";
  } else if (concentrationLow > 15) {
    verdict = "ambitious";
    verdictNote =
      "813 represents a demanding but plausible share of the modeled band — an execution allocation that leadership should stress-test against field evidence.";
  } else {
    verdict = "comfortable";
    verdictNote =
      "813 sits well inside the modeled band — the allocation leaves addressable depth beyond the proposed coverage quota.";
  }

  return {
    low,
    high,
    penetrationLow: (low / UAE_DEMOGRAPHY.registeredBusinesses) * 100,
    penetrationHigh: (high / UAE_DEMOGRAPHY.registeredBusinesses) * 100,
    concentrationLow,
    concentrationHigh,
    verdict,
    verdictNote,
    steps: [
      { label: "Registered businesses (discussion ref)", low: UAE_DEMOGRAPHY.registeredBusinesses, high: UAE_DEMOGRAPHY.registeredBusinesses, note: "Discussion reference — subject to independent verification" },
      { label: `Enterprise gate: ${gate.label} employees`, low: Math.round(sizeLow), high: Math.round(sizeHigh), note: "Modeled band" },
      { label: "Non-IT end-customer organisations", low: Math.round(nonItLow), high: Math.round(nonItHigh), note: "Modeled 92–95% non-IT share; IT/SI routed to partner track" },
      { label: `Geography: ${state.emirates}/7 emirates`, low: Math.round(geoLow), high: Math.round(geoHigh), note: "Proportional modeled approximation" },
      { label: "Revenue gate + cross-consistency", low: Math.round(revLow), high: Math.round(revHigh), note: "Modeled consistency band — no verified intersection data" },
      { label: "Achala-capability relevance", low, high, note: "Five qualitative fit scores, mapped to a modeled relevance band" },
    ],
  };
}

/* ---------------- ICP attribute model (all 20+ attributes) ---------------- */

export interface IcpControl {
  id: string;
  label: string;
  kind: "gate" | "slider" | "numeric";
  /** How it participates: "numeric" enters the funnel; "gate" is pass/fail; "context" is informational. */
  participates: "numeric" | "gate" | "context";
  detail: string;
  fixed?: boolean;
}

export const ICP_ATTRIBUTE_FAMILIES: { family: string; caption: string; controls: IcpControl[] }[] = [
  {
    family: "Size & economics",
    caption: "Hard numeric gates — enter the modeled funnel",
    controls: [
      { id: "minEmployees", label: "Employee strength", kind: "numeric", participates: "numeric", detail: "Minimum employee count. Default 500+ — below this, enterprises fall outside Achala's delivery economics for this mandate.", fixed: false },
      { id: "minRevenueAed", label: "Annual company revenue", kind: "numeric", participates: "numeric", detail: "Minimum annual revenue. Default AED 36.725M (USD 10M × 3.6725) — the approved floor.", fixed: false },
    ],
  },
  {
    family: "Industry & geography",
    caption: "Fixed principles of the submitted mandate",
    controls: [
      { id: "nonItOnly", label: "Industry classification", kind: "gate", participates: "numeric", detail: "100% non-IT end-customer organisations. IT companies, technology service providers and system integrators are excluded from the direct ICP and evaluated under the partner acquisition framework.", fixed: true },
      { id: "emirates", label: "Emirate coverage", kind: "numeric", participates: "numeric", detail: "All seven emirates by default. Coverage step-down is a modeled proportional approximation.", fixed: false },
    ],
  },
  {
    family: "Technology & capability fit",
    caption: "Matched against Achala's verified capabilities only — no assumed capabilities",
    controls: [
      { id: "technologyDemand", label: "Enterprise technology demand", kind: "slider", participates: "numeric", detail: "Identifiable technology demand in Achala's published service lines. Feeds the relevance band." },
      { id: "outsourcingSuitability", label: "Outsourcing & offshore suitability", kind: "slider", participates: "numeric", detail: "Suitability of the account's work for offshore delivery — the model underlying Document A's delivery economics." },
      { id: "techLandscape", label: "Enterprise technology landscape", kind: "gate", participates: "gate", detail: "Qualification gate at account level: multi-vendor estate profile and platform fit are recorded per company in the account record (Doc A §3.2)." },
      { id: "enterpriseApps", label: "Existing enterprise applications", kind: "gate", participates: "gate", detail: "Qualification gate: recorded per account — relevant platforms, versions and integration posture." },
      { id: "cloudMaturity", label: "Cloud & data infrastructure maturity", kind: "gate", participates: "gate", detail: "Qualification gate: readiness for the bounded, evidence-led entry scopes that fit UAE procurement reality." },
      { id: "digitalMaturity", label: "Digital transformation maturity", kind: "gate", participates: "gate", detail: "Qualification gate: where the enterprise sits on its transformation agenda — read as a business signal, never invented statistics." },
      { id: "investmentPotential", label: "Technology investment potential", kind: "gate", participates: "gate", detail: "Qualification gate: funded work package potential — validated in the field, held as hypothesis until confirmed." },
      { id: "capabilityAlignment", label: "Alignment with Achala's verified capabilities", kind: "gate", participates: "gate", detail: "Hard gate — matched only against Achala's independently verifiable service evidence, case studies and credentials (Doc C dossier methodology).", fixed: true },
    ],
  },
  {
    family: "Accessibility & procurement",
    caption: "Judged per account in the pursuit dossiers — modeled here as fit scores",
    controls: [
      { id: "procurementAccessibility", label: "Procurement accessibility", kind: "slider", participates: "numeric", detail: "Realistic access to the purchasing process. Feeds the relevance band." },
      { id: "decisionMakerAccess", label: "Decision-maker accessibility", kind: "slider", participates: "numeric", detail: "Access to economic buyers and sponsors. Feeds the relevance band." },
      { id: "existingProviders", label: "Existing technology service providers", kind: "gate", participates: "gate", detail: "Qualification gate: incumbent landscape — displacement risk and coexistence strategy recorded per account." },
      { id: "vendorOnboarding", label: "Vendor onboarding requirements", kind: "gate", participates: "gate", detail: "Qualification gate: registration, compliance and onboarding burden mapped before pursuit depth is committed." },
      { id: "regulatory", label: "Regulatory & compliance requirements", kind: "gate", participates: "gate", detail: "Qualification gate: sector regulation (BFSI, healthcare, energy) recorded as part of the account record." },
    ],
  },
  {
    family: "Engagement potential",
    caption: "Commercial shape of the relationship pursued",
    controls: [
      { id: "engagementSize", label: "Potential engagement size", kind: "gate", participates: "gate", detail: "Qualification gate: bounded entry scopes sized for the published USD 18–28 band and milestone-priced growth." },
      { id: "profitability", label: "Commercial profitability", kind: "gate", participates: "gate", detail: "Qualification gate: contribution-margin discipline — validated with Achala finance before quoting." },
      { id: "references", label: "Reference & credential alignment", kind: "gate", participates: "gate", detail: "Qualification gate: relevant Achala references matched per pursuit (Doc C §07)." },
      { id: "transformationNeed", label: "Business transformation requirements", kind: "gate", participates: "gate", detail: "Qualification gate: observed transformation agenda that Achala's verified services can actually serve." },
      { id: "recurringPotential", label: "Potential for recurring business", kind: "slider", participates: "numeric", detail: "Account-expansion and cross-sell potential — feeds the relevance band and the account-growth thesis." },
    ],
  },
];

export const ICP_NOTES = {
  funnel:
    "Top-down modeled funnel against the discussion reference of ~1.4M registered businesses. Every stage is a labeled band, not a verified count — the reference documents contain no company-level intersection data.",
  allocation:
    "The 813-company coverage (Doc A §3.1) is a proposed execution allocation, not a verified market population. ICP gates never scale it — the concentration indicator below is the honest bridge between the two.",
  partnerTrack:
    "IT companies, technology service providers and system integrators are excluded from the direct end-customer ICP and evaluated separately under the partner acquisition framework (75 prospective delivery partners under progressive verification, Doc A).",
  source: { doc: "Brief", location: "Approved architecture — ICP engine; demography is discussion reference" } as SourceRef,
};

/* ---------------- M2 — coverage & capacity arithmetic ---------------- */

/** Derived from verified tier standards (Doc A §3.3): T1 5 roles, T2 3, T3 2. */
export const STAKEHOLDER_RECORDS = {
  t1: 50 * 5,
  t2: 213 * 3,
  t3: 550 * 2,
  get total() {
    return 50 * 5 + 213 * 3 + 550 * 2;
  },
  note: "250 + 639 + 1,100 = 1,989 stakeholder records — derived arithmetic from the verified tier standards, not an estimated count.",
  source: { doc: "A", location: "§3.3 Table 8 tier standards" } as SourceRef,
};

/** Verified SDR touch band (Doc A §6.3) and awareness universe. */
export const SDR_CAPACITY = {
  touchesLow: 8000,
  touchesHigh: 12000,
  addressableContacts: 100000,
  note: "8,000–12,000 targeted touches across eligible cohorts of up to 100,000 addressable contacts, subject to capacity and permissions.",
  source: { doc: "A", location: "§6.3; executive summary" } as SourceRef,
};

/** Modeled consultant meeting capacity — labeled assumption. */
export const CONSULTANT_CAPACITY = {
  meetingsPerWeekDefault: 12,
  weeks: 25, // 4 Jan – 2 Jul field window
  note: "Modeled assumption on top of the verified rolling two-week diary (Doc A §8): the field consultant sustains roughly 12 customer meetings per week across a 25-week field window. Adjust to stress-test.",
  source: { doc: "A", location: "§8 rolling diary (basis); rate is modeled" } as SourceRef,
};

export { FX_USD_AED, usdToAed };
