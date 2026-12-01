import raw from "./evidence.json";

export interface EvidenceEntry {
  id: string;
  account: string;
  classification: string;
  signal: string;
  url: string;
  location: string;
  boundary: string;
}

export const EVIDENCE_REGISTER = raw as unknown as EvidenceEntry[];

export function evidenceFor(accountId: string): EvidenceEntry[] {
  return EVIDENCE_REGISTER.filter((e) => e.id.startsWith(`${accountId}-`));
}
