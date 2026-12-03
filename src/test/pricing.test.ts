import { describe, expect, it } from "vitest";
import { ACCESSORIES, FW65 } from "@/data/fw65";
import {
  addWorkingDays,
  applyOpDiscount,
  grandTotal,
  sortShipOptions,
  totalLabel,
  deliveryDays,
  lineTotal,
  orderAccessories,
  remainingToFree,
  shippingCost,
  tierIndex,
} from "@/lib/pricing";

describe("quantity tiers", () => {
  it("picks 1–4, 5–19, 20+", () => {
    expect(tierIndex(FW65.tiers, 4)).toBe(0);
    expect(tierIndex(FW65.tiers, 5)).toBe(1);
    expect(tierIndex(FW65.tiers, 19)).toBe(1);
    expect(tierIndex(FW65.tiers, 20)).toBe(2);
  });
  it("totals 5 pieces with saving from displayed prices (fără TVA)", () => {
    const r = lineTotal(FW65.tiers, 5, "fara");
    expect(r.total).toBe(1416.6);
    expect(r.saving).toBe(74.6);
  });
  it("uses the cu TVA set without computing VAT", () => {
    expect(lineTotal(FW65.tiers, 1, "cu").unit).toBe(360.87);
  });
});

describe("free shipping", () => {
  it("is free from 2000 lei + TVA", () => {
    expect(shippingCost(2000, 2000, 22)).toBe(0);
    expect(shippingCost(1999.99, 2000, 22)).toBe(22);
    expect(remainingToFree(1416.6, 2000)).toBe(583.4);
  });
  it("orders accessories by how well they fill the gap", () => {
    expect(orderAccessories(ACCESSORIES, 25)[0]!.code).toBe("FC81");
  });
});

describe("checkout", () => {
  it("OP discount is 2%", () => {
    expect(applyOpDiscount(1000, 0.02)).toEqual({ discount: 20, total: 980 });
  });
  it("delivery: 2 working days in stock, 7 on order, weekends skipped", () => {
    expect(deliveryDays(["in_stoc"])).toBe(2);
    expect(deliveryDays(["in_stoc", "la_comanda"])).toBe(7);
    const fri = new Date(2026, 11, 4);
    expect(addWorkingDays(fri, 2).getDate()).toBe(8);
  });
});

describe("shipping in totals", () => {
  it("cart total excludes shipping until a delivery option is chosen", () => {
    expect(grandTotal(1714.05, null)).toBe(1714.05);
    expect(totalLabel(null)).toBe("Total de plată (fără transport)");
  });
  it("adds the chosen option's cost", () => {
    expect(grandTotal(1714.05, 17)).toBe(1731.05);
  });
  it("orders delivery options cheapest first", () => {
    const r = sortShipOptions([{ method: "gls", cost: 22 }, { method: "easybox", cost: 17 }], false);
    expect(r.map((o) => o.method)).toEqual(["easybox", "gls"]);
  });
});
