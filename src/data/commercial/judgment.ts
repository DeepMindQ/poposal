import { usdToAed, FX_USD_AED, type SourceRef } from "./fx";
import { ASSURANCE } from "./assurance";
import { FUNDING_TOTAL } from "./investment";

/**
 * CEO judgment calculators — engines for the interactive management tools.
 *
 * Anchoring rules (same as the rest of the portal):
 *  - Every contractual figure traces to Document A (funding ceiling, refund cap,
 *    commission rate, objective).
 *  - Planning assumptions that are NOT in Document A (contribution margin,
 *    deal pricing construction) are exported with explicit assumption notes so
 *    the interface can label them honestly.
 *  - Presentation values are AED; USD survives only in source-style contexts.
 */

/* ================= 1. Achievement exposure engine ================= */
/**
 * Answers the CEO question: "If the consultant lands X, what do we recover,
 * what do we pay in commission, and what is left at risk?"
 *
 * Uses the full-term base refund formula (relief = 0, assets = 0) — the
 * relief / asset-adjustment mechanics live in the refund engine (computeAssurance).
 * Residual exposure = funding ceiling − refund due (both Document A figures).
 */
export interface ExposureResult {
  achievedUsd: number;
  achievedAed: number;
  achievementPct: number;
  refundAed: number;
  commissionAccruedUsd: number;
  commissionAccruedAed: number;
  residualExposureAed: number;
}

const r2 = (v: number) => Math.round(v * 100) / 100;

export function computeExposure(achievedUsd: number): ExposureResult {
  const achieved = Math.max(0, Math.min(1_000_000, achievedUsd));
  const target = ASSURANCE.targetUsd;
  const achievementPct = r2((achieved / target) * 100);
  const refundAed = r2(ASSURANCE.fullTermCap * Math.max(0, (target - achieved) / target));
  const commissionAccruedUsd = r2((achieved * ASSURANCE.commission.pct) / 100);
  return {
    achievedUsd: achieved,
    achievedAed: usdToAed(achieved),
    achievementPct,
    refundAed,
    commissionAccruedUsd,
    commissionAccruedAed: usdToAed(commissionAccruedUsd),
    residualExposureAed: r2(FUNDING_TOTAL.ceiling - refundAed),
  };
}

/** Interactive curve: achievement 0–125% in 12.5% steps. Click-to-judge in the chart. */
export const EXPOSURE_CURVE: { achievementPct: number; refundAed: number; commissionAed: number }[] = Array.from(
  { length: 11 },
  (_, i) => {
    const achievementPct = i * 12.5;
    const achievedUsd = (achievementPct / 100) * ASSURANCE.targetUsd;
    return {
      achievementPct,
      refundAed: computeExposure(achievedUsd).refundAed,
      commissionAed: computeExposure(achievedUsd).commissionAccruedAed,
    };
  }
);

export const EXPOSURE_NOTES = {
  refundBasis: "Full-term base formula — AED 42,000 × max(0, shortfall ÷ 500,000), before dependency relief and accepted-asset adjustments (those live in the refund engine above).",
  commissionBasis: `${ASSURANCE.commission.pct}% uncapped on qualifying net Achala commitments — accrued on signed value, payable within 30 days of corresponding collections, regardless of target achievement.`,
  residualBasis: "Funding ceiling (AED 179,672) minus the refund due at this achievement — the programme money still at risk after recovery. Commission is a separate contingent cost, excluded from the ceiling by Document A.",
  source: { doc: "A", location: "§10.5 Table 49; §12.1" } as SourceRef,
};

/* ================= 2. Investment recovery engine ================= */
/**
 * Answers the CEO question: "How much signed business repays the programme
 * investment?" — economic break-even, NOT cash-flow break-even.
 *
 * requiredNetUsd satisfies: contribution margin × net contract value = ceiling,
 * with the ceiling converted to USD at the fixed 3.6725 planning rate.
 */
export interface RecoveryResult {
  marginPct: number;
  requiredNetUsd: number;
  requiredNetAed: number;
  pctOfObjective: number;
}

export const RECOVERY_MARGINS = [15, 20, 25, 30, 35, 40] as const;

export function computeRecovery(marginPct: number): RecoveryResult {
  const m = Math.max(5, Math.min(60, marginPct)) / 100;
  const requiredNetUsd = r2(FUNDING_TOTAL.ceiling / (FX_USD_AED * m));
  return {
    marginPct,
    requiredNetUsd,
    requiredNetAed: usdToAed(requiredNetUsd),
    pctOfObjective: r2((requiredNetUsd / ASSURANCE.targetUsd) * 100),
  };
}

export const RECOVERY_NOTES = {
  assumption: "Contribution margin is a planning assumption for the discussion — Document A states no delivery costs, loaded cost or margin threshold. Achala finance must validate the real margin before this figure is relied on.",
  basis: "Net contract value at which margin × value = the AED 179,672 ceiling, converted at 3.6725. Economic recovery assumes delivery and collection; it excludes refunds, financing, overheads, taxes and the time value of money — cash recovery needs the dated cash-flow view.",
  source: { doc: "A", location: "Table 3 — ceiling; margin is a planning assumption" } as SourceRef,
};

/* ================= 3. Deal economics engine ================= */
/**
 * Answers the CEO question: "What does one concrete engagement look like, and
 * how much of the objective does it carry?"
 *
 * Fully controlled construction — no free monetary input:
 * resources × months × 160 billable hours × blended rate → gross;
 * partner share subtracted → net Achala value.
 * Rate options sit inside Document C's USD 18–28 published band.
 */
export interface DealInput {
  resources: number;
  months: number;
  rateUsd: number;
  partnerSharePct: number;
}
export interface DealResult {
  grossUsd: number;
  grossAed: number;
  partnerUsd: number;
  netUsd: number;
  netAed: number;
  pctOfObjective: number;
  commissionAccruedUsd: number;
  commissionAccruedAed: number;
}

export const DEAL_OPTIONS = {
  resources: [2, 3, 4, 5, 6, 8] as const,
  months: [3, 6, 9, 12] as const,
  /** Document C published blended offshore customer-facing band: USD 18–28 / hour. */
  ratesUsd: [18, 20, 22, 25, 28] as const,
  partnerShares: [0, 10, 15, 20, 25] as const,
  hoursPerMonth: 160,
};

export const DEAL_DEFAULTS: DealInput = { resources: 4, months: 6, rateUsd: 25, partnerSharePct: 20 };

export function computeDeal(input: DealInput): DealResult {
  const { resources, months, rateUsd, partnerSharePct } = input;
  const grossUsd = r2(resources * months * DEAL_OPTIONS.hoursPerMonth * rateUsd);
  const partnerUsd = r2((grossUsd * partnerSharePct) / 100);
  const netUsd = r2(grossUsd - partnerUsd);
  const commissionAccruedUsd = r2((netUsd * ASSURANCE.commission.pct) / 100);
  return {
    grossUsd,
    grossAed: usdToAed(grossUsd),
    partnerUsd,
    netUsd,
    netAed: usdToAed(netUsd),
    pctOfObjective: r2((netUsd / ASSURANCE.targetUsd) * 100),
    commissionAccruedUsd,
    commissionAccruedAed: usdToAed(commissionAccruedUsd),
  };
}

export const DEAL_NOTES = {
  pricing: "Blended offshore customer-facing billing rates within the published USD 18–28 band. No approved Achala rate card or loaded cost has been provided — this construction is illustrative.",
  marginGate: "Do not quote until delivery validates hours, resource availability, fully loaded cost, utilisation, required margin and any partner discount.",
  objectiveBasis: "Net Achala contract value counts toward the USD 500,000 objective under the Table 4 eligibility rules; the gross customer contract does not.",
  commissionBasis: "Commission accrues on net qualifying value at 2.85% and is payable within 30 days of corresponding collections.",
  source: { doc: "C", location: "Per-account §08 pricing assumptions; Doc A §12.1" } as SourceRef,
};
