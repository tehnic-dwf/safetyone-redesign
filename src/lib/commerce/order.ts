import { COMMERCE, type BuyerType, type PayMethod, type ShipMethod, type TierScope } from "./config";
import { linePrice, round2, tierQuantity, type PriceTier } from "./price";
import { slowest, variantLead, type Stock, type Variant } from "./availability";
import { payOptions, type PayOption } from "./payment";
import { remainingToFree, shipOptions, type ShipOption } from "./shipping";
import type { LeadTime } from "./config";

export type CartLine = { id: string; code: string; size?: string; qty: number };
export type CatalogProduct = { code: string; name: string; image: string; tiers: readonly PriceTier[]; variants?: readonly Variant[] };

export type OrderLine = CartLine & {
  name: string; image: string; stock: Stock; lead: LeadTime | null;
  unitWith: number; unitWithout: number; totalWith: number; totalWithout: number; listWith: number; listWithout: number;
};

export type OrderInput = {
  lines: readonly CartLine[];
  catalog: Readonly<Record<string, CatalogProduct>>;
  ship?: ShipMethod | null;
  pay?: PayMethod | null;
  buyer?: BuyerType;
  scope?: TierScope;
};

/** The single calculation behind cart panel, cart and checkout. */
export function computeOrder(i: OrderInput) {
  const scope = i.scope ?? COMMERCE.tierScope;
  const lines: OrderLine[] = i.lines.map((l) => {
    const p = i.catalog[l.code]!;
    const tq = tierQuantity(i.lines, l, scope);
    const w = linePrice(p.tiers, l.qty, "cu", tq);
    const wo = linePrice(p.tiers, l.qty, "fara", tq);
    const v = p.variants?.find((x) => x.size === l.size) ?? { size: "", stock: "in_stoc" as Stock, ownQty: Infinity };
    return { ...l, name: p.name, image: p.image, stock: v.stock, lead: variantLead(p.code, v, l.qty),
      unitWith: w.unit, unitWithout: wo.unit, totalWith: w.total, totalWithout: wo.total, listWith: w.list, listWithout: wo.list };
  });
  const sum = (f: (l: OrderLine) => number) => round2(lines.reduce((s, l) => s + f(l), 0));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const listWithout = sum((l) => l.listWithout);
  const listWith = sum((l) => l.listWith);
  const tieredWithout = sum((l) => l.totalWithout);
  const tieredWith = sum((l) => l.totalWith);
  const op = i.pay === "op";
  const productsWithout = op ? round2(tieredWithout * (1 - COMMERCE.opDiscount)) : tieredWithout;
  const productsWith = op ? round2(tieredWith * (1 - COMMERCE.opDiscount)) : tieredWith;
  const tierDiscountWithout = round2(listWithout - tieredWithout);
  const opDiscountWithout = round2(tieredWithout - productsWithout);
  // Free shipping is judged on products before the OP discount, so choosing OP never adds shipping.
  const remaining = remainingToFree(tieredWithout);
  const free = count > 0 && remaining === 0;
  const ships: ShipOption[] = shipOptions(tieredWithout, count);
  const chosen = ships.find((s) => s.id === i.ship && s.available) ?? null;
  const shipping: number | null = free ? 0 : chosen ? chosen.cost : null;
  const amountBeforeFee = round2(productsWith + (shipping ?? 0));
  const pays: PayOption[] = payOptions({ amountBeforeFee, locker: !!chosen?.locker, buyer: i.buyer ?? "pf" });
  const codFee = i.pay === "ramburs" && pays.find((p) => p.id === "ramburs")?.available ? COMMERCE.cod.feeWithVat : 0;
  const leads = lines.map((l) => l.lead).filter((x): x is LeadTime => !!x);
  return {
    lines, count, listWithout, listWith, tierDiscountWithout, opDiscountWithout,
    productsWithout, productsWith, vatAmount: round2(productsWith - productsWithout),
    remaining, free, ships, shipping, codFee, pays,
    grand: round2(amountBeforeFee + codFee),
    lead: slowest(leads),
  };
}
export type Order = ReturnType<typeof computeOrder>;
