import type { TierScope } from "./config";

export type VatMode = "fara" | "cu";
export type PriceTier = { min: number; label: string; withVat: number; withoutVat: number };

/**
 * Rounding rule (see COMMERCE_RULES.md): every amount is rounded half-up to 2 decimals
 * once per cart line (unit × qty) and once per total. VAT is never derived from a rate:
 * it is the difference between the stored with-VAT and without-VAT totals.
 */
export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function tierIndex(tiers: readonly PriceTier[], qty: number): number {
  let idx = 0;
  tiers.forEach((t, i) => {
    if (qty >= t.min) idx = i;
  });
  return idx;
}

export const pick = (p: { withVat: number; withoutVat: number }, vat: VatMode) => (vat === "cu" ? p.withVat : p.withoutVat);

export function unitPrice(tiers: readonly PriceTier[], qty: number, vat: VatMode): number {
  return pick(tiers[tierIndex(tiers, qty)]!, vat);
}

/** Line of `qty` pieces priced at the tier reached by `tierQty` (defaults to qty). */
export function linePrice(tiers: readonly PriceTier[], qty: number, vat: VatMode, tierQty = qty) {
  const base = pick(tiers[0]!, vat);
  const unit = unitPrice(tiers, tierQty, vat);
  return { unit, total: round2(unit * qty), list: round2(base * qty), saving: round2((base - unit) * qty) };
}

/** Kept for existing callers: total and saving at the line's own tier. */
export function lineTotal(tiers: readonly PriceTier[], qty: number, vat: VatMode) {
  const { unit, total, saving } = linePrice(tiers, qty, vat);
  return { unit, total, saving };
}

/** Quantity that decides the tier for one cart line. */
export function tierQuantity(lines: readonly { id: string; code: string; qty: number }[], line: { id: string; code: string; qty: number }, scope: TierScope) {
  if (scope === "SKU_INDIVIDUAL") return line.qty;
  return lines.filter((l) => l.code === line.code).reduce((s, l) => s + l.qty, 0);
}

/** Pieces missing to the next tier, or null at the top tier. */
export function toNextTier(tiers: readonly PriceTier[], qty: number) {
  const next = tiers[tierIndex(tiers, qty) + 1];
  return next ? { missing: next.min - qty, tier: next } : null;
}

export function savingPercent(base: number, price: number) {
  return Math.round(((base - price) / base) * 100);
}

/** Price shown on a product card: 1 piece, plus the largest-quantity price. */
export function cardPrice(item: { withVat: number; withoutVat: number; bulk: { min: number; withVat: number; withoutVat: number } }, vat: VatMode) {
  return { unit: pick(item, vat), bulk: pick(item.bulk, vat), bulkMin: item.bulk.min };
}
