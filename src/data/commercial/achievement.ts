import { FX_USD_AED, usdToAed, type SourceRef } from "./fx";
import { ASSURANCE } from "./assurance";
import { computeLedger, DEFAULT_DEALS, CASH_DEFAULTS, PROGRAMME_SCHEDULED_TOTAL, type CashConfig } from "./cash";
import { computeSettlement, SETTLEMENT_BASE } from "./settlement";

/**
 * M7 — CEO-level achievement scenario grid.
 * Nine levels (0 → 125%) × the full financial picture, each level running the
 * single-account cash ledger (M3) with the default timing assumptions and the
 * settlement engine (M6) at that achievement. Equally weighted toward
 * underperformance and delay — the objective is not to celebrate the plan.
 */

const r2 = (v: number) => Math.round(v * 100) / 100;

export const ACHIEVEMENT_LEVELS = [0, 15, 25, 40, 50, 60, 75, 100, 125] as const;

export interface AchievementRow {
  level: number;
  /** Eligible (net qualifying) contract value signed, AED. */
  signedNetAed: number;
  /** Modeled collections to the end of the ledger horizon. */
  collectionsAed: number;
  /** Cumulative accrual project contribution (margin − partner − commission). */
  accrualContributionAed: number;
  programmeInvestmentAed: number;
  /** Programme months funded from internal eligible surplus. */
  customerFundedReinvestmentAed: number;
  /** Additional fresh capital from Achala. */
  freshCapitalAed: number;
  commissionAccruedAed: number;
  commissionPaidAed: number;
  conditionalRefundAed: number;
  /** Option A settlement: the two net legs. */
  achalaPaysAed: number;
  consultantPaysAed: number;
  /** Consultant net position: fees retained + commission accrued − refund. */
  consultantEarningsAed: number;
  /** Cash the consultant actually received: fees paid + commission paid − refund. */
  consultantCashReceivedAed: number;
  /** Scheduled funding − refund + commission paid. */
  achalaNetExpenditureAed: number;
  /** Operations net cash (collections − delivery − partner − commission). */
  netOperatingCashAed: number;
  economicBreakEvenMonth: number | null;
  cashFlowBreakEvenMonth: number | null;
  selfFundingMonth: number | null;
  /** One-line reading for the CEO. */
  reading: string;
}

export function achievementScenario(levelPct: number, config: CashConfig = CASH_DEFAULTS): AchievementRow {
  const scale = levelPct / 100;
  const deals = DEFAULT_DEALS.map((d) => ({ ...d, grossUsd: r2(d.grossUsd * scale) }));
  const ledger = computeLedger(deals, config);

  const achievedAed = r2(scale * SETTLEMENT_BASE.targetAed);
  const settlement = computeSettlement({
    achievedAed,
    reliefAed: 0,
    monthsPaid: 6,
    assetReductionPct: 0,
    collectionsAed: ledger.totals.collectionsAed,
    commissionPaidAed: ledger.totals.commissionCashAed,
  });
  const A = settlement.options.A;

  const m = ledger.milestones;
  const monthLabel = (idx: number | null) => (idx === null ? "—" : ["Dec 26","Jan 27","Feb 27","Mar 27","Apr 27","May 27","Jun 27","Jul 27","Aug 27","Sep 27","Oct 27","Nov 27","Dec 27","Jan 28","Feb 28","Mar 28","Apr 28","May 28","Jun 28","Jul 28","Aug 28","Sep 28"][idx] ?? `M${idx}`);

  const reading =
    levelPct === 0
      ? "No business: the full AED 178,048 remains fresh capital, the AED 42,000 refund lands at settlement and commission is zero — the floor case."
      : levelPct >= 100
        ? `${levelPct === 100 ? "Plan delivered" : "Overachievement"}: operations generate ${r2((ledger.totals.netOperatingCashAed / PROGRAMME_SCHEDULED_TOTAL) * 100).toFixed(0)}% of the programme investment in net cash; fresh capital ${ledger.totals.freshAed > 0 ? `still required (AED ${Math.round(ledger.totals.freshAed).toLocaleString()})` : "fully avoided"}; recovery completes ${monthLabel(m.cashFlowBreakEvenMonth) !== "—" ? monthLabel(m.cashFlowBreakEvenMonth) : "beyond the horizon"}.`
        : `Below plan: signed AED ${Math.round(achievedAed).toLocaleString()} still generates AED ${Math.round(ledger.totals.collectionsAed).toLocaleString()} of modeled collections; refund of AED ${Math.round(settlement.achievementLinkedRefundAed).toLocaleString()} lands at settlement; fresh capital AED ${Math.round(ledger.totals.freshAed).toLocaleString()}.`;

  return {
    level: levelPct,
    signedNetAed: ledger.totals.signedNetAed,
    collectionsAed: ledger.totals.collectionsAed,
    accrualContributionAed: ledger.totals.accrualContributionAed,
    programmeInvestmentAed: PROGRAMME_SCHEDULED_TOTAL,
    customerFundedReinvestmentAed: ledger.totals.reinvestedAed,
    freshCapitalAed: ledger.totals.freshAed,
    commissionAccruedAed: ledger.totals.commissionAccruedAed,
    commissionPaidAed: ledger.totals.commissionCashAed,
    conditionalRefundAed: settlement.achievementLinkedRefundAed,
    achalaPaysAed: A.achalaPaysAed,
    consultantPaysAed: A.consultantPaysAed,
    consultantEarningsAed: A.consultantNetAed,
    consultantCashReceivedAed: A.consultantCashReceivedAed,
    achalaNetExpenditureAed: A.achalaNetExpenditureAed,
    netOperatingCashAed: ledger.totals.netOperatingCashAed,
    economicBreakEvenMonth: m.economicBreakEvenMonth,
    cashFlowBreakEvenMonth: m.cashFlowBreakEvenMonth,
    selfFundingMonth: m.selfFundingMonth,
    reading,
  };
}

export const ACHIEVEMENT_GRID: AchievementRow[] = ACHIEVEMENT_LEVELS.map((l) => achievementScenario(l));

export const ACHIEVEMENT_NOTES = {
  basis: `Each level scales the verified nine-win route mix by the achievement ratio and runs the same single-account ledger under the default timing assumptions. Signing shape is verified (Doc A §4.1/§9.2); collections, margins and advances remain the labeled modeled set. Objective AED ${SETTLEMENT_BASE.targetAed.toLocaleString("en-US")} (USD ${ASSURANCE.targetUsd.toLocaleString("en-US")} × ${FX_USD_AED}).`,
  equity: "Underperformance rows are first-class: the CEO sees commission vs refund interplay, fresh-capital exposure and recovery timing at every level — including no business at all.",
  source: { doc: "A", location: "Table 3; §4.1; §9.2; §10.5 — timing assumptions modeled" } as SourceRef,
};
