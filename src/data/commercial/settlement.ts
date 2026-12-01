import { usdToAed, FX_USD_AED, type SourceRef } from "./fx";
import { ASSURANCE, computeAssurance } from "./assurance";
import { PROGRAMME_SCHEDULED_TOTAL } from "./cash";

/**
 * M6 — Commission / refund reconciliation and settlement frameworks A, B, C.
 *
 * Verified constants (Document A §10.5, §12.1): gross retainer 72,000; SDR
 * allocation 12,000 (excluded from personal earnings AND the refund base);
 * eligible personal fees 60,000; refund cap 42,000 (70% of personal fees);
 * commission 2.85% uncapped on qualifying net value, payable within 30 days of
 * corresponding collections.
 *
 * Guardrails enforced in code:
 *  - SDR compensation, operating advances and reimbursable expenses never
 *    enter consultant personal earnings.
 *  - Accrued-but-unpaid commission is never presented as cash received.
 *  - Option B offsets only *unpaid* commission — paid commission is never
 *    clawed back, nothing is automatically forfeited.
 *  - Option A (the submitted proposal) is the default reference position.
 *    Options B and C are discussion frameworks requiring mutual written
 *    agreement — they do not change the submitted terms unilaterally.
 */

const r2 = (v: number) => Math.round(v * 100) / 100;

export const SETTLEMENT_BASE = {
  targetAed: usdToAed(ASSURANCE.targetUsd), // 1,836,250
  grossCompensationAed: ASSURANCE.grossRetainer, // 72,000
  sdrAllocationAed: ASSURANCE.sdrAllocation, // 12,000 — never personal earnings
  personalFeesAed: ASSURANCE.personalFees, // 60,000
  refundCapAed: ASSURANCE.fullTermCap, // 42,000
  commissionPct: ASSURANCE.commission.pct, // 2.85
  scheduledFundingAed: PROGRAMME_SCHEDULED_TOTAL, // 178,048
} as const;

export interface SettlementInput {
  /** Eligible signed business, AED (net qualifying, Table 4 basis). */
  achievedAed: number;
  /** Approved dependency relief, AED (§11.3). */
  reliefAed: number;
  /** Months of the personal retainer actually paid (0–6). */
  monthsPaid: number;
  /** Accepted asset-acceptance reductions, % (max 10, Table 52). */
  assetReductionPct: number;
  /** Qualifying value collected to date, AED — drives commission eligibility. */
  collectionsAed: number;
  /** Commission already paid to the consultant, AED. */
  commissionPaidAed: number;
}

export const SETTLEMENT_DEFAULTS: SettlementInput = {
  achievedAed: usdToAed(200000), // the CEO's worked example: USD 200,000
  reliefAed: 0,
  monthsPaid: 6,
  assetReductionPct: 0,
  collectionsAed: usdToAed(120000), // modeled: collections lag signings
  commissionPaidAed: 0,
};

export interface OptionResult {
  id: "A" | "B" | "C";
  name: string;
  /** Achala pays the consultant (AED) — net cash flow at settlement. */
  achalaPaysAed: number;
  /** The consultant pays Achala (AED) — net cash flow at settlement. */
  consultantPaysAed: number;
  /** Consultant's net personal position: fees retained + commission accrued − refund. */
  consultantNetAed: number;
  /** Cash the consultant has actually received (fees paid + commission paid − refund paid). */
  consultantCashReceivedAed: number;
  /** Achala's residual programme expenditure: scheduled funding − refund + commission paid. */
  achalaNetExpenditureAed: number;
  guardNotes: string[];
}

export interface SettlementResult {
  // -- the shared 16-line statement (user's §8 list) --
  targetAed: number;
  effectiveTargetAed: number;
  achievedAed: number;
  achievementPct: number;
  shortfallPct: number;
  grossCompensationAed: number;
  sdrAllocationAed: number;
  eligiblePersonalFeesAed: number;
  maximumRefundAed: number;
  achievementLinkedRefundAed: number;
  commissionAccruedAed: number;
  commissionEligibleAed: number;
  commissionPaidAed: number;
  outstandingCommissionAed: number;
  refundLiabilityAed: number;
  notes: string[];
  options: Record<"A" | "B" | "C", OptionResult>;
  assuranceNotes: string[];
}

export function computeSettlement(input: SettlementInput): SettlementResult {
  const achievedUsd = input.achievedAed / FX_USD_AED;
  const reliefUsd = input.reliefAed / FX_USD_AED;

  const assurance = computeAssurance({
    achievedUsd,
    reliefUsd,
    monthsPaid: input.monthsPaid,
    assetReductionPct: input.assetReductionPct,
  });

  const effectiveTargetAed = r2(assurance.effectiveTargetUsd * FX_USD_AED);
  const achievementPct = assurance.achievementPct;
  const shortfallPct = r2(Math.max(0, 100 - achievementPct));
  const refundAed = r2(assurance.finalRefundAed);

  const months = Math.min(6, Math.max(0, input.monthsPaid));
  const eligiblePersonalFeesAed = r2(months * ASSURANCE.personalFeePerMonth);
  const capMonths = months < 6 ? r2(Math.min(ASSURANCE.fullTermCap, 0.7 * eligiblePersonalFeesAed)) : ASSURANCE.fullTermCap;

  const commissionAccruedAed = r2((input.achievedAed * ASSURANCE.commission.pct) / 100);
  const commissionEligibleAed = r2((input.collectionsAed * ASSURANCE.commission.pct) / 100);
  const commissionPaidAed = r2(Math.max(0, input.commissionPaidAed));
  const outstandingCommissionAed = r2(Math.max(0, commissionAccruedAed - commissionPaidAed));

  const notes: string[] = [
    "Signed value, invoiced revenue, recognised revenue and collections are distinct — this statement never treats accrued commission as cash received.",
    "SDR compensation (AED 12,000 inside the gross retainer), operating advances and reimbursable business expenses are excluded from consultant personal earnings and from the refund base.",
  ];
  if (commissionPaidAed > commissionAccruedAed) {
    notes.push("Commission paid exceeds the amount accrued on the stated signed value — reconcile the inputs; eligibility is capped at collections.");
  }

  /* ---------- Option A — the submitted proposal ---------- */
  // Commission and refund settle independently, per Documents A §10.5 / §12.1.
  const AConsultantNet = r2(eligiblePersonalFeesAed - refundAed + commissionAccruedAed);
  const AConsultantCash = r2(eligiblePersonalFeesAed + commissionPaidAed - refundAed);
  const A: OptionResult = {
    id: "A",
    name: "Original proposed settlement",
    achalaPaysAed: outstandingCommissionAed,
    consultantPaysAed: refundAed,
    consultantNetAed: AConsultantNet,
    consultantCashReceivedAed: AConsultantCash,
    achalaNetExpenditureAed: r2(SETTLEMENT_BASE.scheduledFundingAed - refundAed + commissionPaidAed),
    guardNotes: [
      "Commission and the voluntary refund are calculated and settled independently, exactly as submitted (Doc A §10.5, §12.1).",
      "The refund is a bounded fee adjustment (max AED 42,000), not a revenue guarantee; commission is earned on qualifying net value regardless of target achievement.",
    ],
  };

  /* ---------- Option B — mutually agreed commission offset ---------- */
  // Offset limited to UNPAID ELIGIBLE commission; paid commission is never clawed back.
  const outstandingEligible = r2(Math.max(0, commissionEligibleAed - commissionPaidAed));
  const offsettable = r2(Math.min(outstandingCommissionAed, outstandingEligible));
  const offset = r2(Math.max(0, Math.min(refundAed, offsettable)));
  const BConsultantPays = r2(Math.max(0, refundAed - offset));
  const BAchalaPays = r2(Math.max(0, outstandingCommissionAed - offset));
  const B: OptionResult = {
    id: "B",
    name: "Mutually agreed commission offset",
    achalaPaysAed: BAchalaPays,
    consultantPaysAed: BConsultantPays,
    consultantNetAed: r2(eligiblePersonalFeesAed - refundAed + commissionAccruedAed),
    consultantCashReceivedAed: r2(eligiblePersonalFeesAed + commissionPaidAed - BConsultantPays),
    achalaNetExpenditureAed: r2(SETTLEMENT_BASE.scheduledFundingAed - refundAed + commissionPaidAed),
    guardNotes: [
      `Offset applied: ${offset > 0 ? "yes" : "none available"} — only accrued-but-unpaid eligible commission can offset the refund liability (subject to mutual written agreement).`,
      "Paid commission is never clawed back; earned commission is never forfeited; the net settlement preserves both parties' entitlements.",
      "One net payment settles both directions — no double counting, no duplicate deduction.",
    ],
  };

  /* ---------- Option C — integrated performance settlement ---------- */
  // Fee retention scales linearly with achievement R, floored so the at-risk
  // amount never exceeds the same AED 42,000 cap as Option A; commission is
  // untouched (fully earned on absolute qualifying value, payable on collections).
  const R = Math.min(1, Math.max(0, achievementPct / 100));
  const retainedFees = r2(Math.min(SETTLEMENT_BASE.personalFeesAed, Math.max(SETTLEMENT_BASE.personalFeesAed - SETTLEMENT_BASE.refundCapAed, SETTLEMENT_BASE.personalFeesAed * R)));
  const refundEquivalent = r2(SETTLEMENT_BASE.personalFeesAed - retainedFees);
  const C: OptionResult = {
    id: "C",
    name: "Integrated performance settlement",
    achalaPaysAed: outstandingCommissionAed,
    consultantPaysAed: refundEquivalent,
    consultantNetAed: r2(retainedFees + commissionAccruedAed),
    consultantCashReceivedAed: r2(months * ASSURANCE.personalFeePerMonth + commissionPaidAed - refundEquivalent),
    achalaNetExpenditureAed: r2(SETTLEMENT_BASE.scheduledFundingAed - refundEquivalent + commissionPaidAed),
    guardNotes: [
      `Fee retention: AED ${retainedFees.toLocaleString("en-US")} of AED 60,000 — linear in achievement (R = ${(R * 100).toFixed(1)}%), floored at AED 18,000 so the at-risk amount never exceeds the same AED 42,000 cap as the submitted terms.`,
      "Commission is deliberately untouched: 2.85% on absolute qualifying value, payable on collections — selling effort is never taxed by the fee-adjustment mechanic.",
      "Alternative framework only — requires negotiation and mutual written approval. The submitted proposal (Option A) remains the default reference position until revised.",
      "An optional negotiated corridor (floor / cap on total consultant value) can bound extremes for both parties — a discussion parameter, not an imposed formula.",
    ],
  };

  return {
    targetAed: SETTLEMENT_BASE.targetAed,
    effectiveTargetAed,
    achievedAed: r2(input.achievedAed),
    achievementPct,
    shortfallPct,
    grossCompensationAed: SETTLEMENT_BASE.grossCompensationAed,
    sdrAllocationAed: SETTLEMENT_BASE.sdrAllocationAed,
    eligiblePersonalFeesAed,
    maximumRefundAed: capMonths,
    achievementLinkedRefundAed: refundAed,
    commissionAccruedAed,
    commissionEligibleAed,
    commissionPaidAed,
    outstandingCommissionAed,
    refundLiabilityAed: refundAed,
    notes,
    options: { A, B, C },
    assuranceNotes: assurance.notes,
  };
}

/* ---------------- comparison matrix (§9 requirement) ---------------- */

export const OPTION_COMPARISON: Record<"A" | "B" | "C", {
  achalaPosition: string;
  consultantPosition: string;
  commissionTreatment: string;
  refundTreatment: string;
  cashSettlement: string;
  incentives: string;
  accountability: string;
  advantages: string;
  disadvantages: string;
  contractual: string;
}> = {
  A: {
    achalaPosition: "Pays commission on collections; receives the voluntary refund if triggered. Simple, documented exposure on both sides.",
    consultantPosition: "Keeps fees minus a bounded refund (max AED 42,000); commission fully earned on qualifying value.",
    commissionTreatment: "Independent — accrued at 2.85% on net qualifying value, paid within 30 days of corresponding collections, regardless of achievement.",
    refundTreatment: "Independent — AED 42,000 × shortfall % (with §11.3 relief, shorter-term caps and Table 52 asset adjustments), settled by 30 July 2027.",
    cashSettlement: "Two separate legs: commission out (per collections) and refund in (at settlement).",
    incentives: "Selling continues even at low achievement (commission protects effort); the refund bounds the fee downside for Achala.",
    accountability: "The 70% fee-at-risk refund is the accountability instrument; commission carries no achievement condition by design.",
    advantages: "Exactly as submitted — zero renegotiation cost; both mechanisms already documented; predictable settlement date.",
    disadvantages: "At low achievement Achala pays commission while recovering only a fraction via refund — the CEO's exact observation; two mechanisms interact opaquely at settlement.",
    contractual: "The submitted proposal as it stands — the default reference position.",
  },
  B: {
    achalaPosition: "One net settlement at close: refund liability reduced by unpaid eligible commission, or top-up paid if commission exceeds the refund.",
    consultantPosition: "Unpaid commission is applied against the refund; paid commission is untouched; earned value is never forfeited.",
    commissionTreatment: "Accrues as in Option A; only the unpaid portion is offsettable — payment timing becomes a settlement variable.",
    refundTreatment: "Same calculation as Option A, then reduced by the agreed offset at settlement.",
    cashSettlement: "Single net payment in whichever direction the balance falls.",
    incentives: "Similar to A on selling effort; adds timing discipline — both parties want collections closed before settlement.",
    accountability: "Preserved — the refund obligation still lands, partly self-funded from the consultant's own unpaid commission.",
    advantages: "Removes the awkward optics of paying commission while collecting a refund; one net figure for finance; no forfeiture.",
    disadvantages: "Requires mutual written agreement; needs clean records of commission paid vs accrued; Achala's cash recovery timing shifts.",
    contractual: "Supplemental written agreement to the submitted terms; the underlying formulae unchanged.",
  },
  C: {
    achalaPosition: "Fee outflow scales with achievement — the programme's people cost self-adjusts to commercial outcome, capped by the same AED 42,000 at-risk bound.",
    consultantPosition: "Fees retained linearly with achievement (floored at AED 18,000); commission fully earned on absolute qualifying value; optional negotiated corridor bounds extremes.",
    commissionTreatment: "Untouched from Option A — deliberately protected so selling effort is never taxed by the settlement mechanic.",
    refundTreatment: "Replaced by integrated fee retention: retained = 60,000 × R (floored at 18,000), which preserves the identical 70% / AED 42,000 at-risk discipline at every achievement level.",
    cashSettlement: "Retainer already paid monthly; the adjustment settles as one line at close.",
    incentives: "Strongest alignment — every point of achievement directly moves the consultant's fee outcome while commission still rewards absolute value creation.",
    accountability: "Continuous and proportional rather than binary; the floor prevents punitive outcomes at very low achievement.",
    advantages: "One integrated instrument instead of two interacting ones; achievement-driven people cost; symmetric caps preserved.",
    disadvantages: "Not the submitted deal — requires negotiation and written approval; needs agreed measurement of R and treatment of relief; corridor bounds must be negotiated.",
    contractual: "Alternative framework for discussion only — presented to enable an informed decision, not to unilaterally vary the submitted proposal.",
  },
};

export const SETTLEMENT_NOTES = {
  default: "Option A — the submitted proposal — is the default reference position. Options B and C are management-discussion frameworks: nothing changes without mutual written agreement.",
  doubleRecovery: "No option permits double recovery, duplicate deduction or automatic forfeiture of earned commission — enforced in the calculation logic, not just the copy.",
  example: {
    label: "CEO discussion example",
    achievedUsd: 200000,
    note: "USD 200,000 signed against the USD 500,000 objective: 40% achievement, 60% shortfall, commission USD 5,700 (AED 20,933.25), refund AED 25,200 under the full-term base formula — the exact case the CEO raised.",
  },
  source: { doc: "A", location: "§10.5 Tables 48–49; §11.3; §12.1" } as SourceRef,
};
