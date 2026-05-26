export function formatCents(cents: number, currency = "USD"): string {
  const v = (cents / 100).toFixed(2);
  if (currency === "USD") return `$${v}`;
  if (currency === "EUR") return `€${v}`;
  return `${currency} ${v}`;
}
export function platformFeeCents(grossCents: number, bps: number): number {
  if (grossCents <= 0 || bps <= 0) return 0;
  return Math.round((grossCents * bps) / 10_000);
}
export function netPayoutCents(grossCents: number, feeBps: number): number {
  return grossCents - platformFeeCents(grossCents, feeBps);
}
export function splitEvenly(grossCents: number, n: number): number[] {
  if (n <= 0) return [];
  const base = Math.floor(grossCents / n);
  const remainder = grossCents - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < remainder ? 1 : 0));
}
