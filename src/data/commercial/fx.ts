/**
 * Achala UAE Executive Walkthrough — currency policy
 *
 * Presentation layer is AED-only. USD source values from Documents A/B/C are
 * converted exactly once, here, at data-module load (build-time constant rate).
 * No component may convert currency. USD values survive only as source
 * traceability metadata rendered in "source chips".
 */
export const FX_USD_AED = 3.6725;

/** Convert a USD source value to AED, decimal-safe (2dp), never negative. */
export function usdToAed(usd: number): number {
  if (!Number.isFinite(usd)) return 0;
  const v = Math.round(Math.max(0, usd) * FX_USD_AED * 100) / 100;
  return v;
}

/** Source reference attached to every significant figure. */
export interface SourceRef {
  doc: "A" | "B" | "C" | "Brief";
  location: string;
  usd?: number;
  note?: string;
}
