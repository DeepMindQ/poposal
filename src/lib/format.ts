/** AED-only presentation formatting. USD never renders in the presentation layer
 *  except inside explicit "source" chips. */

export function aed(value: number, opts?: { decimals?: boolean }): string {
  const decimals = opts?.decimals ?? false;
  const hasFraction = Math.abs(value % 1) > 0.001;
  const d = decimals || hasFraction ? 2 : 0;
  return `AED ${value.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  })}`;
}

export function aedShort(value: number): string {
  if (Math.abs(value) >= 1000000) {
    const m = value / 1000000;
    return `AED ${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2)}M`;
  }
  if (Math.abs(value) >= 1000) {
    const k = value / 1000;
    return `AED ${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K`;
  }
  return `AED ${value.toLocaleString("en-US")}`;
}

export function aedNum(value: number, opts?: { decimals?: boolean }): string {
  const decimals = opts?.decimals ?? false;
  const hasFraction = Math.abs(value % 1) > 0.001;
  const d = decimals || hasFraction ? 2 : 0;
  return value.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

/** For source chips only: renders the USD origin of a converted figure. */
export function usdSource(value: number): string {
  return `USD ${value.toLocaleString("en-US")}`;
}

export function pct(value: number, decimals = 0): string {
  return `${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}%`;
}
