import type { SourceRef } from "./fx";

/**
 * Chapter 01 — Executive Overview
 * Source: Document A (UAE GTM, Sales & Revenue Generation Proposal)
 */
export const OBJECTIVE = {
  usd: 500000,
  aed: 1836250, // USD 500,000 x 3.6725
  fx: 3.6725,
  label: "New-business objective",
  scope: "Only new-logo UAE business counts unless scope is amended. GCC awareness remains a separate workstream.",
  engagement: {
    model: "180-day onsite sales consulting programme",
    consultant: "Onsite Sales Consultant leads UAE GTM, sales and revenue generation from Dubai",
    cgo: "Offshore Chief Growth Officer (CGO) is Achala's single point of contact for delivery, presales, pricing and management coordination",
    sdr: "Dedicated India-based SDR included in the retainer",
  },
  dates: [
    { date: "05 Dec 2026", label: "Agreement signing & mandate approval", phase: "Mobilisation" },
    { date: "14 Dec 2026", label: "Outreach begins — UAE appointments + GCC awareness launch", phase: "Activation" },
    { date: "30 Dec 2026", label: "One-way Hyderabad–Dubai travel; January advance funded before departure", phase: "Deployment" },
    { date: "04 Jan 2027", label: "Physical execution begins in UAE", phase: "Field execution" },
    { date: "02 Jul 2027", label: "Engagement close-out and expense reconciliation", phase: "Close" },
    { date: "30 Jul 2027", label: "Voluntary performance refund settlement (if applicable)", phase: "Settlement" },
  ],
  eligibility: {
    included: [
      { text: "Binding PO, signed SOW or enforceable agreement for a new logo", source: { doc: "A", location: "§1.2 Table 4" } as SourceRef },
      { text: "Committed minimum resource duration, fixed scope or managed service value; paid assessment or PO", source: { doc: "A", location: "§1.2 Table 4" } as SourceRef },
    ],
    excluded: [
      { text: "Verbal approval, non-binding LOI, submitted proposal or empanelment without committed spend", source: { doc: "A", location: "§1.2 Table 4" } as SourceRef },
      { text: "Uncommitted extensions, unpaid trials, taxes", source: { doc: "A", location: "§1.2 Table 4" } as SourceRef },
    ],
    rule: "Signed net value only. No double counting across routes or opportunities.",
  },
  termsSnapshot: {
    funding: { aed: 178048, label: "Scheduled gross funding", source: { doc: "A", location: "§10.4 Table 47" } as SourceRef },
    ceiling: { aed: 179672, label: "Planned funding ceiling (incl. AED 1,624 approval-only reserve)", source: { doc: "A", location: "Table 3" } as SourceRef },
    retainer: { aed: 72000, label: "Gross consulting retainer (AED 60,000 personal + AED 12,000 SDR)", source: { doc: "A", location: "§10.5" } as SourceRef },
    commission: { pct: 2.85, label: "Uncapped commission on qualifying net Achala commitments", source: { doc: "A", location: "Executive summary" } as SourceRef },
    refundCap: { aed: 42000, label: "Voluntary refund cap (70% of personal fees, full term)", source: { doc: "A", location: "§10.5 Table 49" } as SourceRef },
  },
  approvalAsk: [
    "Approve the UAE mandate and the funding calendar",
    "Agree the 2.85% commission and the voluntary refund terms before mobilisation",
    "Confirm CGO-led offshore support and delegated sales authority",
  ],
} as const;
