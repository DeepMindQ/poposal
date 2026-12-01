import { FX_USD_AED, type SourceRef } from "./fx";
import { FUNDING_TOTAL } from "./investment";

/**
 * Book II reference figures for the management-discussion chapter and the
 * PDF export. The documented AED schedule is the single authoritative money
 * model for every calculator in this application.
 */

/** Book II additions to the meeting-export reference figures. */
export const BOOK2_REFERENCE_FIGURES: { label: string; value: string; source: string }[] = [
  { label: "Programme funding calendar (verified)", value: "Dec 41,860 · Jan 12,698 · Feb–Jun 24,698 × 5 = AED 178,048", source: "Doc A §10.4 Table 47" },
  { label: "UAE registered businesses (discussion ref)", value: "≈ 1,400,000 — subject to independent verification", source: "Discussion reference" },
  { label: "ICP default gates", value: "≥ 500 employees · ≥ AED 36.725M revenue · 100% non-IT · all 7 emirates", source: "Approved architecture" },
  { label: "813-company coverage", value: "Proposed execution allocation (50 / 213 / 550) — not a verified population", source: "Doc A §3.1 Table 7" },
  { label: "Modeled addressable band (defaults)", value: "≈ 1,600–7,000 enterprises — modeled, not verified", source: "ICP engine" },
  { label: "Default timing assumptions", value: "20% advance · net-45 · 30-day collection delay · 25% margin · 1-month mobilisation · 4-month delivery · 80% reinvestment eligibility", source: "Approved defaults — modeled" },
  { label: "Settlement options", value: "A — as submitted (default) · B — agreed commission offset · C — integrated performance settlement", source: "Management-discussion frameworks" },
];

export const BOOK2_DECISIONS: { title: string; detail: string }[] = [
  {
    title: "Confirm the ICP gates and addressable-band framing",
    detail: "Default gates ≥500 employees, ≥AED 36.725M revenue, 100% non-IT end customers, all seven emirates; the modeled addressable band stays labeled as modeled and the 813 coverage as a proposed execution allocation.",
  },
  {
    title: "Agree the reinvestment policy interpretation",
    detail: "Eligible surplus (default 80% of operating cash after delivery, partner and commission obligations) funds subsequent programme months; the retained buffer and the single-account waterfall prevent double counting.",
  },
  {
    title: "Choose the settlement approach for negotiation",
    detail: "Option A (as submitted) remains the default reference position. Options B (agreed commission offset) and C (integrated performance settlement) are on the table only by mutual written agreement.",
  },
  {
    title: "Set the collection-timing assumptions to plan against",
    detail: "The default modeled set: 20% advances, net-45 terms, 30-day collection delay, 25% contribution margin. Stress the funding plan with the delay scenarios before committing the calendar.",
  },
];

export const BOOK2_UNRESOLVED: { title: string; owner: string }[] = [
  { title: "Verified UAE enterprise demography (registered count and size distribution)", owner: "Independent verification" },
  { title: "Actual customer payment terms and advance practice per target account", owner: "Field validation" },
  { title: "Achala delivery contribution margin and fully loaded cost basis", owner: "Achala finance / delivery" },
  { title: "Option B/C settlement appetite and negotiated corridor bounds", owner: "CEO / CGO / consultant" },
];

export { FX_USD_AED, FUNDING_TOTAL };
