import { describe, expect, it } from "vitest";
import { ACCESSORIES, FW65 } from "@/data/fw65";
import { COMMERCE, computeOrder, type CartLine, type CatalogProduct } from "@/lib/commerce";

const catalog: Record<string, CatalogProduct> = {
  FW65: { code: "FW65", name: FW65.name, image: "", tiers: FW65.tiers, variants: FW65.sizes },
  ...Object.fromEntries(ACCESSORIES.map((a) => [a.code, { code: a.code, name: a.name, image: "", tiers: [{ min: 1, label: "1", withVat: a.withVat, withoutVat: a.withoutVat }] }])),
};
const fw = (size: string, qty: number): CartLine => ({ id: `FW65-${size}`, code: "FW65", size, qty });
const order = (lines: CartLine[], o: Partial<Parameters<typeof computeOrder>[0]> = {}) => computeOrder({ lines, catalog, ...o });

describe("commerce rules", () => {
  it("1. one pair FW65: 1-piece price, no discount, shipping unknown", () => {
    const t = order([fw("42", 1)]);
    expect(t.productsWith).toBe(360.87);
    expect(t.productsWithout).toBe(298.24);
    expect(t.vatAmount).toBe(62.63);
    expect(t.shipping).toBeNull();
    expect(t.grand).toBe(360.87);
  });
  it("2. totals do not depend on the VAT display preference (no vat input)", () => {
    expect(order([fw("42", 2)]).grand).toBe(721.74);
  });
  it("3/4. 4 → 5 pieces reaches 5–19 tier, back to 4 drops it", () => {
    expect(order([fw("42", 4)]).tierDiscountWithout).toBe(0);
    const five = order([fw("42", 5)]);
    expect(five.productsWithout).toBe(1416.6);
    expect(five.tierDiscountWithout).toBe(74.6);
  });
  it("5. sizes count together with the model rule, apart with the sku rule", () => {
    const lines = [fw("42", 3), fw("43", 2)];
    expect(order(lines, { scope: "MODEL_AGGREGATED" }).productsWithout).toBe(1416.6);
    expect(order(lines, { scope: "SKU_INDIVIDUAL" }).productsWithout).toBe(1491.2);
  });
  it("6. free shipping from 2.000 lei without VAT", () => {
    expect(order([fw("42", 6)], { ship: "gls" }).shipping).toBe(22);
    const t = order([fw("42", 8)], { ship: "gls" });
    expect(t.free).toBe(true);
    expect(t.shipping).toBe(0);
  });
  it("7. COD over the limit is unavailable; under it adds the fee", () => {
    const small = order([fw("42", 2)], { ship: "gls", pay: "ramburs" });
    expect(small.pays.find((p) => p.id === "ramburs")?.available).toBe(true);
    expect(small.codFee).toBe(COMMERCE.cod.feeWithVat);
    expect(small.grand).toBe(721.74 + 22 + 5.5);
    const big = order([fw("42", 3)], { ship: "gls", pay: "ramburs" });
    expect(big.pays.find((p) => p.id === "ramburs")?.available).toBe(false);
    expect(big.codFee).toBe(0);
  });
  it("8. changing delivery changes cost; lockers refuse COD", () => {
    expect(order([fw("42", 1)], { ship: "easybox" }).shipping).toBe(17);
    const t = order([fw("42", 1)], { ship: "easybox", pay: "ramburs" });
    expect(t.pays.find((p) => p.id === "ramburs")?.available).toBe(false);
    expect(order([fw("42", 11)]).ships.find((s) => s.id === "easybox")?.available).toBe(false);
  });
  it("OP: 2% off products, only for companies", () => {
    const t = order([fw("42", 1)], { ship: "gls", pay: "op", buyer: "pj" });
    expect(t.opDiscountWithout).toBe(5.96);
    expect(t.productsWith).toBe(353.65);
    expect(order([fw("42", 1)], { buyer: "pf" }).pays.find((p) => p.id === "op")?.available).toBe(false);
  });
  it("delivery depends on variant and quantity", () => {
    expect(order([{ id: "SK18", code: "SK18", qty: 1 }]).lead).toEqual(COMMERCE.lead.inStock);
    expect(order([fw("44", 1)]).lead).toEqual(COMMERCE.lead.onOrder);
    expect(order([fw("42", 13)]).lead).toEqual(COMMERCE.lead.onOrder);
  });
  it("10. grand total = products + shipping + fees", () => {
    const t = order([fw("42", 2), { id: "SK18", code: "SK18", qty: 1 }], { ship: "easybox", pay: "card" });
    expect(t.grand).toBe(Math.round((t.productsWith + 17) * 100) / 100);
  });
});

describe("same FW65 price on every screen", () => {
  it("card (home + list), product page and cart agree at both VAT settings", async () => {
    const { FW65_ITEM } = await import("@/components/proto/Cards");
    const { cardPrice, linePrice } = await import("@/lib/commerce");
    for (const vat of ["cu", "fara"] as const) {
      const card = cardPrice(FW65_ITEM, vat).unit;
      const pdp = linePrice(FW65.tiers, 1, vat).unit;
      const o = order([fw("42", 1)]).lines[0]!;
      expect(card).toBe(pdp);
      expect(vat === "cu" ? o.unitWith : o.unitWithout).toBe(pdp);
    }
  });
});

describe("tier scope: 3 × 42 + 2 × 43", () => {
  const lines = [fw("42", 3), fw("43", 2)];
  it("MODEL_AGGREGATED: 5 pairs reach the 5–19 tier on both sizes", () => {
    const t = order(lines, { scope: "MODEL_AGGREGATED" });
    expect(t.lines.map((l) => l.unitWith)).toEqual([342.81, 342.81]);
    expect(t.productsWith).toBe(1714.05);
  });
  it("SKU_INDIVIDUAL: each size stays under 5, 1-piece price", () => {
    const t = order(lines, { scope: "SKU_INDIVIDUAL" });
    expect(t.lines.map((l) => l.unitWith)).toEqual([360.87, 360.87]);
    expect(t.productsWith).toBe(1804.35);
  });
});

describe("thresholds: just below, at, just above", async () => {
  const { tierIndex, payOptions, shipOptions, installmentsEligible, round2 } = await import("@/lib/commerce");
  it("quantity tiers 5 and 20", () => {
    expect([4, 5, 6, 19, 20, 21].map((q) => tierIndex(FW65.tiers, q))).toEqual([0, 1, 1, 1, 2, 2]);
  });
  it("COD limit 1.000 lei (amount before fee)", () => {
    const cod = (a: number) => payOptions({ amountBeforeFee: a, locker: false, buyer: "pf" })[0]!.available;
    expect([999.99, 1000, 1000.01].map(cod)).toEqual([true, true, false]);
  });
  it("free shipping from 2.000 lei without VAT", () => {
    const free = (p: number) => shipOptions(p, 1).every((o) => o.cost === 0);
    expect([1999.99, 2000, 2000.01].map(free)).toEqual([false, true, true]);
  });
  it("locker capacity 10 pieces", () => {
    const ok = (n: number) => shipOptions(100, n).find((o) => o.id === "easybox")!.available;
    expect([9, 10, 11].map(ok)).toEqual([true, true, false]);
  });
  it("installments from 300 lei with VAT", () => {
    expect([299.99, 300, 300.01].map(installmentsEligible)).toEqual([false, true, true]);
  });
  it("rounding is half-up at 2 decimals", () => {
    expect(round2(1.005)).toBe(1.01);
    expect(round2(342.81 * 3)).toBe(1028.43);
  });
  it("VAT = with-VAT total minus without-VAT total, same on every screen", () => {
    const t = order([fw("42", 3), fw("43", 2)], { ship: "gls" });
    expect(t.vatAmount).toBe(round2(t.productsWith - t.productsWithout));
    expect(t.grand).toBe(1736.05);
  });
});
