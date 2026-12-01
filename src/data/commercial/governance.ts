/**
 * Chapter 06 — Execution & Governance
 * Source: Document A §8 (mobilisation and 180-day execution), §11 (governance, Tables 50–51)
 */
export const RESPONSIBILITIES: { owner: string; responsibility: string }[] = [
  {
    owner: "Onsite Sales Consultant",
    responsibility: "Own acquisition, discovery, pricing proposals, negotiations, opportunity records and closures.",
  },
  {
    owner: "Dedicated SDR (India)",
    responsibility: "Verify data, schedule appointments, manage targeted and regional campaigns, record responses and maintain CRM.",
  },
  {
    owner: "Chief Growth Officer (offshore)",
    responsibility: "Single point of contact for the onsite consultant; assign owners, coordinate finance/presales/delivery, resolve dependencies and escalate to CEO.",
  },
  {
    owner: "Offshore delivery / presales",
    responsibility: "Named owner, feasible scope, estimates, approved references, technical proof and mobilisation readiness.",
  },
  {
    owner: "Management / finance",
    responsibility: "Incorporation, funds, commercial authority, pricing decisions, contracting, compliance and escalation.",
  },
];

export const RISKS: { risk: string; mitigation: string }[] = [
  { risk: "Licence or legal work status delayed", mitigation: "Provider escalation; accurate announcement; lawful remote alternatives; management review." },
  { risk: "Weak customer access", mitigation: "Revise offer; prioritise relationship and SI routes; adjust target cohorts." },
  { risk: "Unavailable technical resources", mitigation: "Named owner and feasible start date; no unsupported promises." },
  { risk: "Slow price or contracting approval", mitigation: "Agreed turnaround; record customer deadline and escalate." },
  { risk: "Bulk campaign cost / eligibility", mitigation: "Approve platform, data rights and capacity before send; reduce volume if necessary." },
  { risk: "Budget / advance delay", mitigation: "Reconcile balances and notify management before expenditure is incurred." },
  { risk: "Long procurement cycle", mitigation: "Sponsor-backed action plan and replacement qualified coverage." },
];

export const RISK_ESCALATION =
  "The CGO logs evidence, deadlines and commercial impact weekly. If licence issuance, funding release, offshore capacity or approvals slip by more than 10 productive working days, extend the target period by the verified delay or scale the refund target proportionately (§11.3). Record smaller affected deals too.";

export const PHASES: { phase: string; window: string; items: string[] }[] = [
  {
    phase: "Mobilisation",
    window: "5–13 December 2026",
    items: [
      "Agreement signing and mandate approval (5 December)",
      "File incorporation; company trade licence initiated (7 December funding)",
      "Readiness review with leadership, delivery and finance",
      "Eligible first campaigns confirmed",
    ],
  },
  {
    phase: "Commercial activation",
    window: "14–29 December 2026",
    items: [
      "Personal announcement and warm outreach",
      "UAE appointments scheduled; GCC awareness launched",
      "Dedicated SDR triage and approved campaigns in parallel",
    ],
  },
  {
    phase: "Deployment",
    window: "30 December – 3 January",
    items: [
      "One-way Hyderabad–Dubai travel (30 December)",
      "Housing, local SIM, equipment and communication setup (31 December) — no December consulting retainer",
      "Holiday/weekend readiness buffer (1–3 January)",
    ],
  },
  {
    phase: "UAE field execution",
    window: "4 January – 2 July 2027",
    items: [
      "Rolling two-week customer diary; travel outside Dubai triggered by confirmed appointments or a material live opportunity",
      "Weekly execution cadence with CGO (January–April, April–May, May–2 July blocks)",
      "Monthly commercial milestones tracked against the closure calendar",
    ],
  },
  {
    phase: "Close-out and settlement",
    window: "2–30 July 2027",
    items: [
      "Completion and expense reconciliation (2 July)",
      "Voluntary performance refund settlement, if triggered (30 July)",
    ],
  },
];

export const OPERATING_RHYTHM = {
  diary: "The UAE field consultant maintains a rolling two-week customer diary.",
  travel: "Travel outside Dubai is triggered by confirmed appointments or a material live opportunity; Abu Dhabi, Sharjah and Ras Al Khaimah visits follow the same rule.",
  cadence: "Weekly execution blocks: January–April (build coverage), April–May (convert qualified demand), May–2 July (close and reconcile).",
};
