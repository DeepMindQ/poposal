/**
 * Single source of truth — centralised AED-normalised commercial data.
 * Presentation components import ONLY from this module.
 */
export * from "./fx";
export * from "./objective";
export * from "./market";
export * from "./routes";
export * from "./governance";
export * from "./investment";
export * from "./assurance";
export * from "./engagement";
export * from "./judgment";
export * from "./discussion";
export { ACCOUNTS, PORTFOLIO, type AccountView, type AccountOpportunity } from "./accounts";
export { EVIDENCE_REGISTER, evidenceFor, type EvidenceEntry } from "./evidence";
