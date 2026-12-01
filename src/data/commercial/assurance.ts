/**
 * Performance assurance — the single financial calculation in the application.
 * Source: Document A §10.5 (Table 48/49), §11.3 (dependency relief, Table 52).
 *
 * Formula (full term):   baseRefund = AED 42,000 x max(0, (500,000 - achieved) / 500,000)
 * Shorter engagement:    cap at the lesser of AED 42,000 and 70% of eligible personal fees paid
 * Dependency relief:     effectiveTarget = max(0, 500,000 - approvedRelief); used as denominator and target
 * Asset acceptance:      final refund = adjusted base refund x (1 - accepted reductions), capped at 10%
 * Refunds are never negative; all money mathematics run in integer-safe steps and round to 2dp.
 */
export const ASSURANCE = {
  grossRetainer: 72000,
  personalFees: 60000,
  sdrAllocation: 12000,
  personalMonths: 6,
  personalFeePerMonth: 10000,
  fullTermCap: 42000,
  capShareOfGross: "58.33%",
  targetUsd: 500000,
  presetLevels: [0, 20, 50, 80, 100] as const,
  presetRefunds: [42000, 33600, 21000, 8400, 0],
  exclusions: [
    "Engagement commencement fee (AED 5,000)",
    "Approved business expenses",
    "Establishment costs",
  ],
  character: "A bounded fee adjustment, not an unconditional revenue guarantee.",
  settlement: "Settlement by 30 July 2027, subject to agreed dependency relief, liability cap, invoicing and tax reconciliation; any agreed extension shifts the settlement deadline to within 30 days of completion.",
  commission: {
    pct: 2.85,
    basis: "Uncapped commission on all qualifying net Achala commitments signed by 2 July 2027",
    payment: "Payable within 30 days of corresponding collections, regardless of target achievement",
    conversion: "Full-time conversion requires mutual written agreement",
  },
  assetCategories: [
    { name: "Account intelligence and CRM handover", pct: 2.5 },
    { name: "Sales enablement and marketing infrastructure", pct: 2.5 },
    { name: "Partner / vendor progress", pct: 2.5 },
    { name: "Validated pipeline and commercial handover", pct: 2.5 },
  ],
  assetCapPct: 10,
  reliefExample: {
    reliefUsd: 100000,
    achievedUsd: 250000,
    effectiveTargetUsd: 400000,
    achievementPct: 62.5,
    refundAed: 15750,
  },
} as const;

export interface AssuranceInput {
  /** Net Achala committed value in USD (Table 4 eligible). */
  achievedUsd: number;
  /** Approved dependency relief in USD (deducted from the 500K target). */
  reliefUsd: number;
  /** Months of the personal retainer actually paid (0–6). Full term = 6. */
  monthsPaid: number;
  /** Accepted asset-acceptance reductions in percent (max 10). */
  assetReductionPct: number;
}

export interface AssuranceResult {
  effectiveTargetUsd: number;
  achievementPct: number;
  baseRefundAed: number;
  capAppliedAed: number | null;
  assetReductionPct: number;
  finalRefundAed: number;
  notes: string[];
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const r4 = (v: number) => Math.round(v * 10000) / 10000;

export function computeAssurance(input: AssuranceInput): AssuranceResult {
  const { achievedUsd, reliefUsd, monthsPaid, assetReductionPct } = input;
  const notes: string[] = [];

  const effectiveTargetUsd = r2(Math.max(0, ASSURANCE.targetUsd - Math.max(0, reliefUsd)));
  if (effectiveTargetUsd === 0) {
    notes.push("Effective target is zero after relief — no refund is due under §11.3.");
    return {
      effectiveTargetUsd: 0,
      achievementPct: 0,
      baseRefundAed: 0,
      capAppliedAed: null,
      assetReductionPct: 0,
      finalRefundAed: 0,
      notes,
    };
  }

  const achievementPct = r4((Math.max(0, achievedUsd) / effectiveTargetUsd) * 100);
  const baseRefundAed = r2(ASSURANCE.fullTermCap * Math.max(0, (effectiveTargetUsd - Math.max(0, achievedUsd)) / effectiveTargetUsd));

  let refund = baseRefundAed;
  let capAppliedAed: number | null = null;

  const months = Math.min(6, Math.max(0, monthsPaid));
  if (months < 6) {
    const paid = months * ASSURANCE.personalFeePerMonth;
    const cap = r2(Math.min(ASSURANCE.fullTermCap, 0.7 * paid));
    if (cap < refund) {
      capAppliedAed = cap;
      refund = cap;
      notes.push(
        `Shorter engagement: refund capped at the lesser of AED 42,000 and 70% of eligible personal fees paid (AED ${paid.toLocaleString("en-US")} paid, cap AED ${cap.toLocaleString("en-US")}).`
      );
    }
  }

  const reduction = r2(Math.min(ASSURANCE.assetCapPct, Math.max(0, assetReductionPct)));
  const finalRefundAed = r2(Math.max(0, refund * (1 - reduction / 100)));
  if (reduction > 0) {
    notes.push(`Accepted business assets reduce the calculated refund by ${reduction}% (Table 52 categories, 10% total cap), applied after dependency relief.`);
  }

  return {
    effectiveTargetUsd,
    achievementPct,
    baseRefundAed,
    capAppliedAed,
    assetReductionPct: reduction,
    finalRefundAed,
    notes,
  };
}
