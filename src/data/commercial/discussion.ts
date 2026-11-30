/**
 * Chapter 08 — Management Discussion
 * Structured framework for the CEO/CGO conversation + export reference figures.
 */
export const DECISIONS_TO_CONFIRM: { title: string; detail: string }[] = [
  {
    title: "Approve the UAE mandate and funding calendar",
    detail: "AED 178,048 scheduled gross funding; AED 179,672 planned ceiling including the AED 1,624 approval-only reserve. Monthly pattern AED 24,698 (February–June); no December retainer.",
  },
  {
    title: "Agree commission and voluntary refund terms before mobilisation",
    detail: "Uncapped 2.85% commission on qualifying net Achala commitments signed by 2 July 2027, payable within 30 days of corresponding collections. Voluntary refund: up to 70% of personal fees, capped at AED 42,000, proportionate to shortfall.",
  },
  {
    title: "Confirm CGO-led offshore support and delegated sales authority",
    detail: "Offshore CGO as single point of contact; named delivery/presales owners; delegated pricing authority within agreed thresholds.",
  },
  {
    title: "Confirm the ten-account pursuit portfolio and priorities",
    detail: "USD 459,300–848,800 (AED 1.69M–3.12M) of planning hypotheses across ten dossiers — qualification, not pipeline. Confirm which accounts lead the first 90 days.",
  },
];

export const UNRESOLVED_MATTERS: { title: string; owner: string }[] = [
  { title: "Approved rate card and fully loaded delivery cost", owner: "Achala finance / delivery" },
  { title: "Margin thresholds and partner-discount policy", owner: "CGO / finance" },
  { title: "Stakeholder role reconfirmation across all ten accounts", owner: "Onsite Sales Consultant" },
  { title: "Entry-fee credit policy (default AED 0, editable per account)", owner: "CGO / finance" },
  { title: "Document C source re-verification (carried forward, not independently rechecked)", owner: "SDR / Sales Consultant" },
];

export const NEXT_STEPS: { step: string; owner: string }[] = [
  { step: "Approve mandate, funding calendar and commercial terms", owner: "Management" },
  { step: "Mobilisation: sign, incorporate, fund (5–13 December)", owner: "Management / finance" },
  { step: "Incorporation funded 7 December; activation launches 14 December", owner: "Onsite Sales Consultant" },
  { step: "Deployment to Dubai 30 December; field execution from 4 January", owner: "Onsite Sales Consultant" },
  { step: "Weekly evidence, deadline and commercial-impact log", owner: "Offshore CGO" },
];

export const EXPORT_REFERENCE_FIGURES: { label: string; value: string; source: string }[] = [
  { label: "New-business objective", value: "AED 1,836,250 (USD 500,000 × 3.6725)", source: "Doc A §1.1" },
  { label: "Scheduled gross funding", value: "AED 178,048 (Dec 41,860 · Jan 12,698 · Feb–Jun 24,698 × 5)", source: "Doc A §10.4 Table 47" },
  { label: "Planned funding ceiling", value: "AED 179,672 (incl. AED 1,624 approval-only reserve)", source: "Doc A Table 3" },
  { label: "Gross consulting retainer", value: "AED 72,000 = AED 60,000 personal + AED 12,000 SDR", source: "Doc A §10.5" },
  { label: "Voluntary refund cap", value: "AED 42,000 (70% of personal fees; full term)", source: "Doc A §10.5 Table 49" },
  { label: "Commission", value: "2.85% uncapped, net Achala commitments signed by 2 Jul 2027", source: "Doc A Executive summary" },
  { label: "Strategic account portfolio", value: "USD 459,300–848,800 → AED 1,686,779–3,117,218 (20 hypotheses, not pipeline)", source: "Doc C 00 Account Portfolio" },
  { label: "Market universe", value: "813 UAE companies · 8 industry groups · 3 tiers (50/213/550)", source: "Doc A §3.1 Table 7" },
];
