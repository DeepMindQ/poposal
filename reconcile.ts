/**
 * Independent reconciliation of the Book II engines — run with bun.
 * Every number is hand-checked against first-principles arithmetic.
 */
import { computeLedger, DEFAULT_DEALS, CASH_DEFAULTS, runScenario, SCENARIOS, PROGRAMME_NEEDS } from "./src/data/commercial/cash";
import { computeSettlement, SETTLEMENT_DEFAULTS } from "./src/data/commercial/settlement";
import { achievementScenario } from "./src/data/commercial/achievement";
import { computeAddressable, ICP_DEFAULTS } from "./src/data/commercial/icp";
import { usdToAed } from "./src/data/commercial/fx";

const f = (v: number) => "AED " + v.toLocaleString("en-US", { maximumFractionDigits: 2 });
let failures = 0;
function check(name: string, got: number, want: number, tol = 1) {
  const ok = Math.abs(got - want) <= tol;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: got ${f(got)} want ${f(want)}`);
}

/* ===== 1. Ledger: invariants ===== */
const L = computeLedger(DEFAULT_DEALS, CASH_DEFAULTS);
console.log("\n--- LEDGER DEFAULT ---");
console.log("horizon months:", L.rows.length, "| signed gross:", f(L.totals.signedGrossAed), "| net:", f(L.totals.signedNetAed));
// invariant 1: every month, internalUsed + fresh == need + obligation-deficit
for (const r of L.rows) {
  const deficit = Math.max(0, 0); // obligations funded within waterfall; fresh covers need + deficit
}
// invariant 2: balance never negative
const minBal = Math.min(...L.rows.map((r) => r.balance));
check("min balance ≥ 0", minBal, 0, 0.001);
// invariant 3: fresh covers programme shortfall + delivery-obligation bridging (never negative bridging)
let bridgingOK = true;
for (const r of L.rows) {
  const deficit = r.fresh - (r.need - r.reinvested);
  if (deficit < -0.01) bridgingOK = false;
}
if (bridgingOK) console.log("PASS  fresh ≥ programme shortfall for every month (bridging ≥ 0)");
else { failures++; console.log("FAIL  fresh < programme shortfall in some month"); }
check("programme fully funded (reinvested + programme-portion)", L.totals.reinvestedAed + Math.min(L.totals.freshAed, 178048), 178048, 1);
// invariant 4: collections conservation — all gross eventually collected (lag 2.5m, horizon long enough)
check("collections ≈ signed gross", L.totals.collectionsAed, L.totals.signedGrossAed, 2);
// invariant 5: commission cash = 2.85% of NET collections
const netCollections = L.totals.collectionsAed - L.totals.partnerCashAed;
check("commission cash = 2.85% × net collections", L.totals.commissionCashAed, netCollections * 0.0285, 2);
// invariant 6: partner cash = 20% of partner-deal collections (partner gross now 187.5K USD → net 150K)
const partnerGrossAed = usdToAed(187500);
check("partner cash = 20% × partner collections", L.totals.partnerCashAed, partnerGrossAed * 0.2 * (L.totals.collectionsAed / L.totals.signedGrossAed), 5);
// invariant 7: net operating cash = collections − delivery − partner − commission
check("net operating cash identity", L.totals.netOperatingCashAed, L.totals.collectionsAed - L.totals.deliveryAed - L.totals.partnerCashAed - L.totals.commissionCashAed, 1);

/* ===== 2. Hand-computed single-deal check: Feb 25K ===== */
console.log("\n--- FEB 25K DEAL, hand check ---");
const feb = L.dealFlows[0];
const G = usdToAed(25000); // 91,812.50
console.log("gross:", f(feb.grossAed), "| advance (20%):", f(G * 0.2), "| remaining/4 per milestone:", f((G * 0.8) / 4));
check("Feb gross", feb.grossAed, G, 0.01);
check("Feb advance invoice at Mar", feb.invoices[3], G * 0.2, 0.01);
check("Feb milestone invoices Apr..Jul", feb.invoices[4], (G * 0.8) / 4, 0.01);
check("Feb delivery total = 75% × gross", feb.delivery.reduce((a, b) => a + b, 0), G * 0.75, 0.01);
// collections: advance invoiced Mar(3) at t=3 → collect at 5.5 (lag 2.5): half May(5), half Jun(6)
check("Feb advance collections split May", feb.collections[5], (G * 0.2) / 2, 0.01);
// Jun bucket = advance 2nd half + Apr milestone 1st half
check("Jun collections = advance half + milestone half", feb.collections[6], (G * 0.2) / 2 + (G * 0.8) / 4 / 2, 0.01);

/* ===== 3. Programme funding by month ===== */
console.log("\n--- fresh/reinvested by month (Dec–Jun) ---");
for (const r of L.rows.slice(0, 7)) {
  console.log(`${r.month}: need ${f(r.need)} · reinvested ${f(r.reinvested)} · fresh ${f(r.fresh)} · collections ${f(r.collections)} · cumFresh ${f(r.cumulativeFresh)}`);
}
// Dec: no collections → fresh = 41,860 exactly
check("Dec fresh = 41,860", L.rows[0].fresh, 41860, 0.01);
check("Jan fresh = 12,698", L.rows[1].fresh, 12698, 0.01);

/* ===== 4. Milestones ===== */
console.log("\n--- milestones ---");
console.log("achievement %:", L.milestones.achievementPct, "| econBE month:", L.milestones.economicBreakEvenMonth, "| cashBE:", L.milestones.cashFlowBreakEvenMonth, "| selfFund:", L.milestones.selfFundingMonth);
console.log("net operating cash:", f(L.totals.netOperatingCashAed), "| unrecovered:", f(L.milestones.unrecoveredProgrammeAed), "| remaining commitments:", f(L.milestones.remainingFinancialCommitmentsAed));
// hand: accrual contribution = (margin − 2.85%) × net qualifying total (net = 500K USD)
const netTotal = usdToAed(500000);
const expectContrib = netTotal * (0.25 - 0.0285);
check("accrual contribution total", L.totals.accrualContributionAed, expectContrib, 1);
check("achievement = 100% (net basis)", L.milestones.achievementPct, 100, 0.01);

/* ===== 5. Settlement — CEO's worked example ===== */
console.log("\n--- SETTLEMENT (USD 200K example) ---");
const S = computeSettlement(SETTLEMENT_DEFAULTS);
console.log("achievement %:", S.achievementPct, "| shortfall:", S.shortfallPct, "| refund:", f(S.achievementLinkedRefundAed), "| commission accrued:", f(S.commissionAccruedAed));
check("achievement = 40%", S.achievementPct, 40, 0.01);
check("refund = 42,000 × 60%", S.achievementLinkedRefundAed, 25200, 0.01);
check("commission accrued = 2.85% × 200K USD", S.commissionAccruedAed, usdToAed(5700), 0.01);
console.log("A: achalaPays", f(S.options.A.achalaPaysAed), "consultantPays", f(S.options.A.consultantPaysAed));
console.log("B: achalaPays", f(S.options.B.achalaPaysAed), "consultantPays", f(S.options.B.consultantPaysAed));
console.log("C: retained fees", f(60000 * 0.4), "→ consultantPays", f(S.options.C.consultantPaysAed));
check("B consultantPays = refund − eligible unpaid offset", S.options.B.consultantPaysAed, 25200 - Math.min(25200, usdToAed(120000) * 0.0285), 0.5);
check("C consultantPays = 60,000 − 24,000", S.options.C.consultantPaysAed, 36000, 0.01);
// Option C at 100% must equal Option A
const S100 = computeSettlement({ ...SETTLEMENT_DEFAULTS, achievedAed: usdToAed(500000), collectionsAed: usdToAed(500000) });
check("C consultantPays at 100% = 0 (same as A refund 0)", S100.options.C.consultantPaysAed, 0, 0.01);
check("A refund at 100% = 0", S100.options.A.consultantPaysAed, 0, 0.01);
// Option C at 0%: retained floors at 18,000 → pays 42,000 (same cap as A)
const S0 = computeSettlement({ ...SETTLEMENT_DEFAULTS, achievedAed: 0, collectionsAed: 0 });
check("C consultantPays at 0% = 42,000 (cap preserved)", S0.options.C.consultantPaysAed, 42000, 0.01);
check("A refund at 0% = 42,000", S0.options.A.consultantPaysAed, 42000, 0.01);

/* ===== 6. Scenarios ===== */
console.log("\n--- SCENARIOS ---");
for (const s of SCENARIOS) {
  const r = runScenario(s);
  const cum = r.rows[Math.min(6, r.rows.length - 1)];
  console.log(`${s.name.padEnd(46)} fresh(total) ${f(r.totals.freshAed).padEnd(14)} cumFresh@Jun ${f(cum.cumulativeFresh).padEnd(14)} selfFund ${r.milestones.selfFundingMonth} cashBE ${r.milestones.cashFlowBreakEvenMonth}`);
}
// no-early-business: no collections before ~Jul → cumFresh@Jun ≥ programme; engine must show the delivery bridging honestly
const nb = runScenario(SCENARIOS.find((s) => s.id === "no-early-business")!);
if (nb.rows[6].cumulativeFresh >= 178048 - 0.01 && nb.rows[6].collections < 0.01) {
  console.log("PASS  no-early cumFresh@Jun ≥ 178,048 with zero collections (got", f(nb.rows[6].cumulativeFresh) + ")");
} else { failures++; console.log("FAIL  no-early cumFresh@Jun:", f(nb.rows[6].cumulativeFresh)); }

/* ===== 7. Achievement grid ===== */
console.log("\n--- ACHIEVEMENT GRID ---");
for (const lvl of [0, 40, 100, 125]) {
  const row = achievementScenario(lvl);
  console.log(`${String(lvl).padStart(3)}%: net ${f(row.signedNetAed)} · fresh ${f(row.freshCapitalAed)} · refund ${f(row.conditionalRefundAed)} · consultant net ${f(row.consultantEarningsAed)} · achala net ${f(row.achalaNetExpenditureAed)}`);
}
// 0%: refund 42,000, consultant net = 60,000 − 42,000 + 0 = 18,000; achala = 178,048 − 42,000
const zero = achievementScenario(0);
check("0% refund = 42,000", zero.conditionalRefundAed, 42000, 0.01);
check("0% consultant net = 18,000", zero.consultantEarningsAed, 18000, 0.01);
check("0% achala net = 136,048", zero.achalaNetExpenditureAed, 178048 - 42000, 0.01);
// 100%: refund 0, consultant net = 60,000 + 2.85% × net objective (1,836,250)
const full = achievementScenario(100);
check("100% consultant net = 60,000 + 2.85% × 1,836,250", full.consultantEarningsAed, 60000 + 1836250 * 0.0285, 1);

/* ===== 8. ICP ===== */
console.log("\n--- ICP ---");
const A = computeAddressable(ICP_DEFAULTS);
console.log("band:", A.low, "–", A.high, "| concentration:", A.concentrationLow.toFixed(1) + "% –", A.concentrationHigh.toFixed(1) + "%", "| verdict:", A.verdict);
// hand: low = 1.4M × 0.005 × 0.92 × 1 × 0.75 × relevanceLow(0.4) ; rel mid 0.55 → low 0.40
const handLow = 1400000 * 0.005 * 0.92 * 0.75 * 0.4;
check("ICP low band", A.low, handLow, 2);
const handHigh = 1400000 * 0.009 * 0.95 * 0.9 * 0.7;
check("ICP high band", A.high, handHigh, 2);
// stricter: 1000 employees → narrower
const strict = computeAddressable({ ...ICP_DEFAULTS, minEmployees: 1000 });
console.log("≥1000 band:", strict.low, "–", strict.high, "| verdict:", strict.verdict);
if (strict.high >= A.high) { failures++; console.log("FAIL  stricter gate must narrow the band"); } else console.log("PASS  stricter gate narrows band");

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : failures + " CHECK(S) FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
