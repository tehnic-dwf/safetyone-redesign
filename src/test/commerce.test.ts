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
    expect(order(lines, { scope: "model" }).productsWithout).toBe(1416.6);
    expect(order(lines, { scope: "sku" }).productsWithout).toBe(1491.2);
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
