import { describe, expect, it } from "vitest";
import { FW65 } from "@/data/fw65";
import {
  bandOf,
  emptyFilters,
  exactCode,
  facetCounts,
  hashToScreen,
  matches,
  savingPercent,
  searchItems,
} from "@/lib/catalog";

const items = [
  { code: "FW65", name: "Bocanci Steelite Taskforce S3 HRO", cls: "S3", sizes: ["41", "42"], type: "Bocanci protectie", withoutVat: 298.24 },
  { code: "FC18", name: "Bocanci de protectie Apex S3S ESD", cls: "S3S", sizes: ["42"], type: "Bocanci protectie", withoutVat: 238.68 },
  { code: "SJ4273", name: "Saboti BESTLIGHT1 OB", cls: "OB", sizes: ["38"], type: "Saboti Medicali", withoutVat: 76.72 },
];

describe("search", () => {
  it("an exact code, any case, goes straight to the product", () => {
    expect(exactCode(items, "fw65")?.code).toBe("FW65");
    expect(exactCode(items, "FW6")).toBeUndefined();
  });
  it("finds products by class, S3 including S3S", () => {
    expect(searchItems(items, "S3").map((i) => i.code)).toEqual(["FW65", "FC18"]);
    expect(searchItems(items, "bocanci s3").map((i) => i.code)).toEqual(["FW65", "FC18"]);
    expect(searchItems(items, "saboti s3")).toEqual([]);
  });
  it("returns nothing for an unknown term", () => {
    expect(searchItems(items, "xyz")).toEqual([]);
  });
});

describe("footwear filters", () => {
  it("puts per-piece prices without VAT in bands", () => {
    expect(bandOf(150)).toBe("0-150");
    expect(bandOf(150.01)).toBe("151-300");
    expect(bandOf(300.5)).toBe("300+");
  });
  it("combines groups with AND and values with OR", () => {
    const f = { ...emptyFilters(), cls: ["S3", "S3S"], size: ["41"] };
    expect(items.filter((i) => matches(i, f)).map((i) => i.code)).toEqual(["FW65"]);
  });
  it("counts each value given the other active groups", () => {
    const f = { ...emptyFilters(), type: ["Bocanci protectie"] };
    const sizes = facetCounts(items, f, "size");
    expect(sizes.get("42")).toBe(2);
    expect(sizes.get("38")).toBeUndefined();
  });
});

describe("tier savings", () => {
  it("shows −5% and −10% from the displayed FW65 prices", () => {
    const [one, five, twenty] = FW65.tiers.map((t) => t);
    if (!one || !five || !twenty) throw new Error("tiers missing");
    expect(savingPercent(one.withoutVat, five.withoutVat)).toBe(5);
    expect(savingPercent(one.withoutVat, twenty.withoutVat)).toBe(10);
    expect(savingPercent(one.withVat, five.withVat)).toBe(5);
    expect(savingPercent(one.withVat, twenty.withVat)).toBe(10);
  });
});

describe("hash routing", () => {
  it("opens the homepage at #/ and the product page directly", () => {
    expect(hashToScreen("")).toBe("acasa");
    expect(hashToScreen("#/")).toBe("acasa");
    expect(hashToScreen("#/produs/fw65")).toBe("produs");
    expect(hashToScreen("#/incaltaminte")).toBe("incaltaminte");
    expect(hashToScreen("#/cos")).toBe("cos");
  });
});

describe("quantity price on cards", () => {
  it("has a stored without-VAT value equal to the with-VAT value / 1.21", async () => {
    const { FOOTWEAR } = await import("@/data/catalog");
    const fd05 = FOOTWEAR.find((i) => i.code === "FD05")!;
    expect(fd05.bulk.withVat).toBe(280.21);
    expect(fd05.bulk.withoutVat).toBe(231.58);
    for (const i of FOOTWEAR) expect(Math.abs(i.bulk.withoutVat * 1.21 - i.bulk.withVat)).toBeLessThan(0.01);
  });
});
