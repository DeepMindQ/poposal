import { FX_USD_AED, usdToAed, type SourceRef } from "./fx";
import { FUNDING_TOTAL } from "./investment";

/**
 * CEO-discussion reconciliation (Chapter 01 note) + Book II reference figures
 * for the discussion chapter and the PDF export.
 *
 * INR figures from the CEO conversation are APPROXIMATE ILLUSTRATIVE EXAMPLES.
 * The documented AED schedule from Document A remains the single authoritative
 * money model. INR never enters any calculator — reconciliation note only.
 */

export const INR_RECONCILIATION = {
  note:
    "The CEO discussion referenced roughly INR 45 lakh across the engagement and INR 8 lakh monthly for December–February as illustrative examples. At a prevailing ~22–23 INR/AED rate (itself requiring verification), INR 45 lakh ≈ AED 196–205K — consistent in order of magnitude with the documented AED 178,048 scheduled funding / 179,672 ceiling. The documented AED figures govern every calculator in this application; the INR amounts are conversation context only.",
  monthly:
    "The INR 8 lakh/month example maps to the documented December AED 41,860, January AED 12,698 and February–June AED 24,698 schedule — front-loaded incorporation and deployment months, lighter after. INR examples never replace the Table 47 calendar.",
  integrity: "Discussion figures, not contractual amounts — subject to FX verification.",
} as const;

/** The USD 25K February milestone from the CEO discussion — exactly the documented calendar's first closure. */
export const FEB_MILESTONE = {
  usd: 25000,
  aed: usdToAed(25000),
  note:
    "The original milestone anticipates USD 25,000 of business acquisition by February — the same figure as the documented closure calendar's first booking. What the CEO's reinvestment question exposes is the timing chain after signing: mobilisation, invoicing, terms and collection delay. Signing in February does not mean cash in February — the Financial Simulator (Book II) makes that chain explicit and adjustable.",
} as const;

/** Book II additions to the meeting-export reference figures. */
export const BOOK2_REFERENCE_FIGURES: { label: string; value: string; source: string }[] = [
  { label: "Programme funding calendar (verified)", value: "Dec 41,860 · Jan 12,698 · Feb–Jun 24,698 × 5 = AED 178,048", source: "Doc A §10.4 Table 47" },
  { label: "UAE registered businesses (discussion ref)", value: "≈ 1,400,000 — subject to independent verification", source: "CEO conversation" },
  { label: "ICP default gates", value: "≥ 500 employees · ≥ AED 36.725M revenue · 100% non-IT · all 7 emirates", source: "Approved architecture" },
  { label: "813-company coverage", value: "Proposed execution allocation (50 / 213 / 550) — not a verified population", source: "Doc A §3.1 Table 7" },
  { label: "Modeled addressable band (defaults)", value: "≈ 1,600–7,000 enterprises — modeled, not verified", source: "ICP engine" },
  { label: "Default timing assumptions", value: "20% advance · net-45 · 30-day collection delay · 25% margin · 1-month mobilisation · 4-month delivery · 80% reinvestment eligibility", source: "Approved defaults — modeled" },
  { label: "Settlement options", value: "A — as submitted (default) · B — agreed commission offset · C — integrated performance settlement", source: "Management-discussion frameworks" },
  { label: "INR reconciliation", value: "INR ~45 lakh ≈ documented AED 178,048–179,672 in order of magnitude at ~22–23 INR/AED", source: "CEO conversation — context only" },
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

export const RECONCILE_SOURCE: SourceRef = { doc: "Brief", location: "Approved architecture — reconciliation matrix" };
export { FX_USD_AED, FUNDING_TOTAL };
