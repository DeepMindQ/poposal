import type { SourceRef } from "./fx";

/**
 * M8 — The 22-stage commercial ownership model (Chapter 06 extension).
 * Demonstrates comprehensive commercial ownership: the consultant runs the
 * entire enterprise-sales lifecycle — segmentation through cross-sell — not
 * lead generation and appointments. Anchors trace to Document C's methodology
 * gates and Document A's 180-day arc.
 */

export interface OwnershipStage {
  id: number;
  stage: string;
  /** Ownership phase grouping for the journey UI. */
  phase: "Market & target" | "Acquire" | "Qualify & shape" | "Close" | "Deliver & grow";
  owns: string;
  /** Document C methodology gate or Document A anchor. */
  anchor: string;
  /** Concrete artifact the stage produces. */
  artifact: string;
}

export const OWNERSHIP_STAGES: OwnershipStage[] = [
  { id: 1, stage: "Market segmentation", phase: "Market & target", owns: "Partition the 813-company universe into industry groups and engagement tiers; own the coverage plan and its quarterly correction.", anchor: "Doc A §3.1 — universe by fit, demand and access", artifact: "Segmented universe + tier standards" },
  { id: 2, stage: "Ideal Customer Profile", phase: "Market & target", owns: "Define and defend the ICP gates — size, revenue, non-IT classification, geography, capability fit — and keep the addressable estimate honest.", anchor: "Doc A §3.1–3.2; this application's ICP engine", artifact: "Qualification gates + modeled addressable band" },
  { id: 3, stage: "Account prioritisation", phase: "Market & target", owns: "Score and rank accounts on validated signals; apply promotion and deprioritisation discipline so effort follows evidence.", anchor: "Doc A §3.4 — reclassification rules", artifact: "Priority-ranked pursuit list" },
  { id: 4, stage: "Industry-specific propositions", phase: "Market & target", owns: "Translate Achala's verified service evidence into industry-shaped value language per segment — no invented statistics.", anchor: "Doc C §02 — industry analysis; Achala service evidence", artifact: "Segment proposition sheets" },
  { id: 5, stage: "Relationship-led acquisition", phase: "Acquire", owns: "Work executive referrals and Achala's network as the highest-trust entry route; own introductions end-to-end.", anchor: "Doc A §4.1 route 1 — relationships & referrals", artifact: "Introduction threads + meeting records" },
  { id: 6, stage: "Direct enterprise sales", phase: "Acquire", owns: "Run the direct pursuit of Tier-1 enterprises from first conversation to signature — the primary sales motion.", anchor: "Doc A §4.1 route 3 — direct strategic", artifact: "Account pursuit dossiers" },
  { id: 7, stage: "Partner-led acquisition", phase: "Acquire", owns: "Build the UAE delivery-partner route: joint pursuit economics, funded work packages, partner share terms.", anchor: "Doc A §4.1 route 2 — UAE delivery partners", artifact: "Partner pursuit agreements + deal sheets" },
  { id: 8, stage: "SDR-led demand generation", phase: "Acquire", owns: "Direct the dedicated India-based SDR: data verification, appointment scheduling, campaign execution, CRM hygiene.", anchor: "Doc A §6 — SDR role and campaign capacity", artifact: "Campaign calendars + qualified meeting flow" },
  { id: 9, stage: "Stakeholder mind mapping", phase: "Qualify & shape", owns: "Map the buying centre per account — five stakeholder roles at Tier 1 — and keep the map current through the pursuit.", anchor: "Doc A §3.3 tier standards; Doc C §06 stakeholder mapping", artifact: "Account stakeholder maps" },
  { id: 10, stage: "Account penetration strategy", phase: "Qualify & shape", owns: "Sequence multi-threaded entry: trigger, sponsor, access to purchasing process — the before-closure approach the dossiers demonstrate.", anchor: "Doc C §01 methodology; Ch04 worked dossiers", artifact: "Penetration plan per account" },
  { id: 11, stage: "Customer discovery", phase: "Qualify & shape", owns: "Run structured discovery: observed signal → validation question → evidence. Refuse to proceed on assumption.", anchor: "Doc C §03 discovery; §05 interpretation", artifact: "Discovery records + validated signals" },
  { id: 12, stage: "Business consulting", phase: "Qualify & shape", owns: "Frame the business problem and economic case with the customer's own numbers before any solution talk.", anchor: "Doc C methodology — consulting-first sequencing", artifact: "Business case notes" },
  { id: 13, stage: "Conceptual solutioning", phase: "Qualify & shape", owns: "Shape the solution concept against Achala's verified capabilities only — no capability is assumed beyond demonstrated evidence.", anchor: "Doc C §07 capability fit; service evidence", artifact: "Solution concept papers" },
  { id: 14, stage: "Customised presentations", phase: "Qualify & shape", owns: "Build stage-appropriate presentations — from first executive briefing to final proposal deck — tailored per stakeholder role.", anchor: "Doc C methodology — customised per stage", artifact: "Stage-specific presentation sets" },
  { id: 15, stage: "Technical validation", phase: "Close", owns: "Coordinate offshore presales for feasibility, estimates, technical proof and reference architecture — no unsupported promises.", anchor: "Doc A §8 — offshore delivery & presales ownership", artifact: "Technical validation reports" },
  { id: 16, stage: "Proposal development", phase: "Close", owns: "Own the commercial proposal document: scope, milestones, pricing construction within the published band.", anchor: "Doc C §08 pricing assumptions; deal economics discipline", artifact: "Signed-off proposals" },
  { id: 17, stage: "Commercial structuring", phase: "Close", owns: "Structure terms: advances, milestone billing, payment terms, partner shares — the model this application's ledger simulates.", anchor: "Doc A §7 commercial terms; engagement pattern", artifact: "Deal term sheets" },
  { id: 18, stage: "Procurement & negotiation", phase: "Close", owns: "Navigate vendor onboarding, procurement cycles and negotiation; record customer deadlines and escalate slips.", anchor: "Doc A §8 governance; risk escalation rules", artifact: "Negotiation records + approved contracts" },
  { id: 19, stage: "Competitive differentiation", phase: "Close", owns: "Position against incumbents and competitors on delivery evidence and bounded entry scopes — never on invented claims.", anchor: "Doc C §04 competitive analysis", artifact: "Battlecards per opportunity" },
  { id: 20, stage: "Objection handling", phase: "Close", owns: "Anticipate and resolve commercial objections: price, offshoring, capacity, references — with evidence, not persuasion alone.", anchor: "Doc C methodology — objection preparation", artifact: "Objection response library" },
  { id: 21, stage: "Contract closure & delivery handover", phase: "Deliver & grow", owns: "Close against the closure calendar and hand over to named delivery owners with feasible scope and start dates.", anchor: "Doc A §8 mobilisation readiness", artifact: "Signed contracts + handover packs" },
  { id: 22, stage: "Relationship development, cross-sell & account expansion", phase: "Deliver & grow", owns: "Grow the account after first delivery: cross-sell Achala's wider verified services, build references, develop recurring business.", anchor: "Doc A §5 engagement pattern — milestone-priced growth", artifact: "Account growth plans + expansion pipeline" },
];

export const OWNERSHIP_NOTES = {
  thesis:
    "Twenty-two owned stages from segmentation to account expansion — the mandate is comprehensive commercial ownership, not lead generation and arranged appointments. Every stage names its artifact and its methodology anchor.",
  leadGen:
    "For contrast: a lead-generation mandate would own stages 8 and part of 5. This mandate owns all twenty-two.",
  source: { doc: "C", location: "§01 commercial methodology; Doc A §3–§9; stage list from the approved architecture" } as SourceRef,
};
