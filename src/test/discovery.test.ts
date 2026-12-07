import { describe, expect, it } from "vitest";
import { DISCOVERY } from "@/data/discovery";
import { correctWord, search, sortByUnit, suggest } from "@/lib/discovery";
import { emptyFilters, hashQuery, hashToScreen, matches, searchHash } from "@/lib/catalog";
import { ALL_FOOTWEAR } from "@/components/proto/Cards";

const codes = (q: string) => search(DISCOVERY, q).products.map((p) => p.code);

describe("demo search scenarios", () => {
  it("exact code FW65 comes first", () => {
    expect(codes("fw65")[0]).toBe("FW65");
    expect(search(DISCOVERY, "FW65").exact?.code).toBe("FW65");
  });
  it("'bocanci' lists boots, never laces, insoles or socks", () => {
    const r = codes("bocanci");
    expect(r[0]).toBe("FW65");
    expect(r).not.toContain("BL120");
    expect(r).not.toContain("SK18");
  });
  it("main products rank before accessories in a free-text search", () => {
    const r = search(DISCOVERY, "protectie").products;
    const firstAcc = r.findIndex((p) => p.role === "accessory");
    const lastMain = r.map((p) => p.role).lastIndexOf("main");
    if (firstAcc >= 0) expect(firstAcc).toBeGreaterThan(lastMain);
  });
  it("ghete is a synonym of bocanci", () => {
    expect(codes("ghete")).toEqual(codes("bocanci"));
  });
  it("works without diacritics", () => {
    expect(codes("manusi")).toEqual(codes("mănuși"));
    expect(codes("manusi").length).toBeGreaterThan(0);
    expect(codes("tunica")).toEqual(codes("tunică"));
  });
  it("corrects a common typo", () => {
    expect(correctWord("bocnaci")).toBe("bocanci");
    const r = search(DISCOVERY, "bocnaci");
    expect(r.corrected).toBe("bocanci");
    expect(r.products.map((p) => p.code)).toEqual(codes("bocanci"));
  });
  it("S3 matches class S3 exactly, not S3S, S3L or S1P", () => {
    const r = search(DISCOVERY, "S3").products;
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.cls === "S3")).toBe(true);
  });
  it("bocanci S3 42: type, exact class and size", () => {
    const r = search(DISCOVERY, "bocanci S3 42");
    expect(r.chips.map((c) => c.kind)).toEqual(["tip", "clasa", "marime"]);
    expect(r.products.length).toBeGreaterThan(0);
    expect(r.products.every((p) => p.cls === "S3" && p.sizes?.includes("42"))).toBe(true);
  });
  it("tunică bucătar albă: type and domain, colour not in demo data", () => {
    const r = search(DISCOVERY, "tunică bucătar albă");
    expect(r.chips.map((c) => c.kind)).toEqual(["tip", "domeniu", "culoare"]);
    expect(r.products.map((p) => p.code)).toEqual(["C733"]);
    expect(r.pending).toEqual(["culoare"]);
  });
  it("help topics link to the real pages", () => {
    expect(search(DISCOVERY, "retur").info[0]?.href).toContain("retur");
    expect(search(DISCOVERY, "livrare").info[0]?.href).toContain("livrare");
  });
  it("unknown term returns nothing", () => {
    const r = search(DISCOVERY, "zzqq");
    expect(r.products).toEqual([]);
    expect(r.categories).toEqual([]);
  });
  it("suggestions only when they return products", () => {
    const s = suggest(DISCOVERY, "boc");
    expect(s).toContain("bocanci S3");
    for (const x of s) expect(search(DISCOVERY, x).products.length).toBeGreaterThan(0);
  });
});

describe("listing", () => {
  it("sorts by the 1-piece price, unpriced last", () => {
    const l = [{ p: 30 }, { p: null }, { p: 10 }];
    expect(sortByUnit(l, "pret-asc", (x) => x.p).map((x) => x.p)).toEqual([10, 30, null]);
    expect(sortByUnit(l, "pret-desc", (x) => x.p).map((x) => x.p)).toEqual([30, 10, null]);
  });
  it("ESD and season filters read the product name", () => {
    const esd = ALL_FOOTWEAR.filter((i) => matches(i, { ...emptyFilters(), esd: ["ESD"] })).map((i) => i.code);
    expect(esd).toContain("FC18");
    expect(esd).not.toContain("FW65");
    const avail = ALL_FOOTWEAR.filter((i) => matches(i, { ...emptyFilters(), avail: ["În stoc"] })).map((i) => i.code);
    expect(avail).toEqual(["FW65"]);
  });
  it("search route keeps the term", () => {
    const h = searchHash("bocanci S3");
    expect(hashToScreen(h)).toBe("cautare");
    expect(hashQuery(h)).toBe("bocanci S3");
  });
});
