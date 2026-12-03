import type { Accessory, PriceTier, Stock } from "@/data/fw65";

export type VatMode = "fara" | "cu";

export const round2 = (n: number) => Math.round(n * 100) / 100;

export function tierIndex(tiers: readonly PriceTier[], qty: number): number {
  let idx = 0;
  tiers.forEach((t, i) => {
    if (qty >= t.min) idx = i;
  });
  return idx;
}

export function unitPrice(tiers: readonly PriceTier[], qty: number, vat: VatMode): number {
  const t = tiers[tierIndex(tiers, qty)]!;
  return vat === "cu" ? t.withVat : t.withoutVat;
}

/** Total and saving versus the 1-piece price, both from the displayed prices. */
export function lineTotal(tiers: readonly PriceTier[], qty: number, vat: VatMode) {
  const first = tiers[0]!;
  const base = vat === "cu" ? first.withVat : first.withoutVat;
  const unit = unitPrice(tiers, qty, vat);
  return { unit, total: round2(unit * qty), saving: round2((base - unit) * qty) };
}

export function remainingToFree(subtotalWithoutVat: number, threshold: number): number {
  return Math.max(0, round2(threshold - subtotalWithoutVat));
}

export function shippingCost(subtotalWithoutVat: number, threshold: number, baseCost: number) {
  return subtotalWithoutVat >= threshold ? 0 : baseCost;
}

/** Accessories that best fill the gap to free shipping come first. */
export function orderAccessories(list: readonly Accessory[], remaining: number): Accessory[] {
  if (remaining <= 0) return [...list];
  return [...list].sort(
    (a, b) => Math.abs(remaining - a.withoutVat) - Math.abs(remaining - b.withoutVat),
  );
}

export function applyOpDiscount(amount: number, rate: number) {
  const discount = round2(amount * rate);
  return { discount, total: round2(amount - discount) };
}

export function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d;
}

/** One delivery term for the whole order: the slowest item decides. */
export function deliveryDays(stocks: readonly Stock[]): number {
  return stocks.some((s) => s === "la_comanda") ? 7 : 2;
}

export const formatLei = (n: number) =>
  `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });

/** Delivery options, cheapest first; free shipping makes every option 0. */
export function sortShipOptions<T extends { cost: number }>(options: readonly T[], free: boolean): T[] {
  return options.map((o) => ({ ...o, cost: free ? 0 : o.cost })).sort((a, b) => a.cost - b.cost);
}

/** Amount to pay: products plus shipping only once a delivery option is known. */
export function grandTotal(productsWithVat: number, shipping: number | null): number {
  return round2(productsWithVat + (shipping ?? 0));
}

/** Label for the total, saying whether shipping is included. */
export function totalLabel(shipping: number | null): string {
  if (shipping === null) return "Total de plată (fără transport)";
  return shipping === 0 ? "Total de plată (transport gratuit)" : "Total de plată (cu transport)";
}
