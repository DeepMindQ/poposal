import type { SourceRef } from "./fx";

/**
 * Target Market & Achala ICP
 * Source: Document A §3 (Market segmentation and account intelligence)
 * The real market scenario: an 813-company UAE universe in 8 industry groups
 * and 3 engagement tiers. No invented statistics; qualitative context only.
 */
export const UNIVERSE = {
  total: 813,
  tiers: { t1: 50, t2: 213, t3: 550 },
  basis:
    "The 813-company universe is grouped by fit with Achala's delivery capabilities, identifiable technology demand and plausible access. Tier allocations are proposed quotas, not a verified directory.",
  source: { doc: "A", location: "§3.1 Table 7" } as SourceRef,
  industries: [
    { name: "BFSI / insurance", t1: 10, t2: 32, t3: 70, total: 112 },
    { name: "Manufacturing / industrial", t1: 8, t2: 38, t3: 84, total: 130 },
    { name: "Retail / distribution / food", t1: 7, t2: 32, t3: 91, total: 130 },
    { name: "Logistics / supply chain", t1: 6, t2: 27, t3: 75, total: 108 },
    { name: "Healthcare / pharma", t1: 5, t2: 25, t3: 60, total: 90 },
    { name: "Automotive / mobility", t1: 5, t2: 22, t3: 48, total: 75 },
    { name: "Energy / oilfield services", t1: 5, t2: 22, t3: 48, total: 75 },
    { name: "Real estate / property", t1: 4, t2: 15, t3: 74, total: 93 },
  ],
  tierStandards: [
    {
      tier: "Tier 1",
      count: 50,
      depth: "Five stakeholder roles per account; two validated commercial hypotheses, sponsor map, buying process and individual proposition.",
    },
    {
      tier: "Tier 2",
      count: 213,
      depth: "Three relevant roles; research trigger, reference fit, initial scope and targeted messaging.",
    },
    {
      tier: "Tier 3",
      count: 550,
      depth: "Two roles; sector fit, relevant business signal and segmented activation; promote when demand is validated.",
    },
  ],
  accountRecord:
    "For each account: observed business signal, question to validate, relevant stakeholder, applicable Achala delivery evidence, source date and next activation step.",
  partners: {
    prospective: 75,
    strategicPlans: 50,
    note: "We hold strategic account plans for 50 priority enterprises. 75 prospective delivery partners are in progressive verification.",
    source: { doc: "A", location: "Executive summary" } as SourceRef,
  },
  promotion: {
    promote: [
      "A relevant stakeholder acknowledges a specific requirement",
      "Access to the purchasing process is granted",
      "A funded work package is introduced",
    ],
    deprioritise: [
      "No viable sponsor",
      "Incompatible delivery scope",
      "No credible funding path",
      "Procurement timing beyond the mandate",
    ],
    rule: "Reclassification keeps an attractive company name from consuming sales effort it has not earned.",
    source: { doc: "A", location: "§3.4" } as SourceRef,
  },
  context: {
    label: "Qualitative market context",
    integrity: "Directional context only; no invented statistics. Source: Document A market structure.",
    points: [
      "The UAE's diversification agenda keeps enterprise investment flowing into digital platforms, automation and data-driven operations across BFSI, logistics, energy, healthcare and real estate.",
      "Digital-government services, cashless-economy initiatives and GCC trade integration sustain demand for integration, assurance and analytics work packages.",
      "Most of the 813 companies run multi-vendor estates, so bounded, evidence-led entry scopes fit their procurement reality better than broad platform replacements.",
      "Achala's published delivery evidence (automotive engineering, finance interfaces, OCR workflows, BI dashboards) maps onto all eight industry groups targeted here.",
    ],
  },
} as const;
