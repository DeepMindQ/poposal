import { usdToAed, type SourceRef } from "./fx";

/**
 * Chapter 05 — Commercial Engagement Models
 * Source: Document C §01 Commercial Methodology; Document A §7 + per-account pricing framework
 */
export const METHODOLOGY: { step: string; evidence: string; decision: string; control: string; role: string }[] = [
  { step: "01 Research", evidence: "Original SAIF, official announcements and recorded public sources", decision: "Identify observable business signals", control: "Retain filename, cell and URL; confirm recency", role: "SDR / Sales Consultant" },
  { step: "02 Interpret", evidence: "Observed signal and potential business effect", decision: "Define what might create a serviceable gap", control: "Distinguish fact from inference; state counter-hypothesis", role: "Sales Consultant" },
  { step: "03 Establish fit", evidence: "Achala published service / nearest case", decision: "Choose relevant bounded scope", control: "Do not imply specialist credentials or available capacity", role: "Offshore CGO / delivery" },
  { step: "04 Select / reject", evidence: "Alternative offerings, incumbent ownership, access constraints", decision: "Prioritise conditional entry; reject or defer broad scope", control: "Document why and what would reverse the decision", role: "Sales Consultant" },
  { step: "05 Access / qualify", evidence: "Current role, owner, sponsor, authority, requirements, budget", decision: "Decide whether to invest in discovery", control: "No implied relationship or validated demand", role: "Sales Consultant / SDR" },
  { step: "06 Assess priority", evidence: "Evidence-supported 1–5 scores", decision: "Compare qualified opportunities", control: "Leave unknowns blank; score is not conversion probability", role: "Sales Consultant / CGO" },
  { step: "07 Approve economics", evidence: "Scope, effort, rate, overlap, discount, delivery cost", decision: "Bid / no bid and approved margin", control: "No margin if cost or threshold is missing", role: "CGO / finance" },
  { step: "08 Pursue or pause", evidence: "Signed commitment or verified disqualification", decision: "Obtain PO/SOW or stop", control: "Recognise signed net value only; no double counting", role: "Sales Consultant / CGO" },
];

export const EVIDENCE_CLASSES: { name: string; definition: string }[] = [
  { name: "Recorded public signal", definition: "The original workbook records a public reference; publication and interpretation require verification before use." },
  { name: "Recorded Achala capability", definition: "Existing service/case reference, not proof of domain-specific delivery or available staff." },
  { name: "Baseline SAIF", definition: "Raw historical research; preserve attribution and reconfirm roles and facts." },
  { name: "Commercial inference", definition: "Reasoned interpretation of a signal; counter-hypothesis recorded." },
  { name: "Opportunity hypothesis", definition: "Potential bounded engagement, not customer demand or pipeline." },
  { name: "Internal validation pending", definition: "Delivery, security, margin or authority not confirmed." },
  { name: "Customer validated", definition: "Only after direct documented confirmation; none established in this revision." },
  { name: "AI-assisted preparation", definition: "AI assisted research synthesis, structuring and drafting. Commercial judgements remain proposals to be challenged and validated; no invented historical activity." },
];

export const PRICING = {
  bandUsdLow: 18,
  bandUsdHigh: 28,
  bandAedLow: usdToAed(18),
  bandAedHigh: usdToAed(28),
  basis: "Hourly rates are proposed blended offshore customer-facing billing rates. No approved Achala rate card or loaded cost has been provided.",
  exclusions: "Travel, taxes, third-party licences and major onsite effort are excluded.",
  marginGate: "Do not quote until delivery validates hours, resource availability, fully loaded cost, utilisation, required margin, and any partner discount.",
  source: { doc: "C", location: "Every account §08 Pricing assumptions" } as SourceRef,
};

export const ENGAGEMENT_PATTERN = {
  entry: {
    name: "Entry — paid assessment",
    definition: "Assessment, baseline and agreed demonstration. Bounded scope (one journey / one workflow / one channel), synthetic data, agreed measures before the demo.",
  },
  core: {
    name: "Core — bounded implementation",
    definition: "Bounded implementation and acceptance testing. Milestone-priced, acceptance criteria agreed, signed PO/SOW before mobilisation.",
  },
  credit: {
    name: "Entry-fee credit / overlap",
    definition: "Editable adjustment if entry fees are credited toward implementation. Default is AED 0 — core and entry are separate only if not credited or overlapping.",
  },
  rules: [
    "Trade scope, not arbitrary discounts.",
    "Reduce scope or interfaces before reducing fees.",
    "Agree acceptance criteria and measures before any demonstration.",
    "Proceed only with a business sponsor, measurable gap, budget/approval route and suitable delivery scope.",
    "If an incumbent covers the need, offer co-delivery or a separate work package — never a platform replacement pitch.",
  ],
};

export const PRIORITY_CRITERIA: { criterion: string; weight: number }[] = [
  { criterion: "Strength of buying trigger", weight: 0.2 },
  { criterion: "Achala delivery evidence", weight: 0.2 },
  { criterion: "Decision-maker accessibility", weight: 0.15 },
  { criterion: "Incumbent entry feasibility", weight: 0.15 },
  { criterion: "Purchasing-cycle fit", weight: 0.1 },
  { criterion: "Commercial value", weight: 0.1 },
  { criterion: "Delivery feasibility", weight: 0.05 },
  { criterion: "Reference-led value", weight: 0.05 },
];

export const PRIORITY_RULE =
  "Score 1 (weak) to 5 (strong) only where there is evidence. Leave unknowns blank. Weighted percentage appears only when every criterion has a score. A score is not a sales probability. Not assessed in this revision — completed after validation.";
