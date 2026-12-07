// Formatting helpers and older helpers; all commercial calculations live in src/lib/commerce.
import type { Accessory, Stock } from "@/data/fw65";
export { round2, tierIndex, unitPrice, lineTotal, addWorkingDays, type VatMode } from "@/lib/commerce";
import { round2 } from "@/lib/commerce";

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
