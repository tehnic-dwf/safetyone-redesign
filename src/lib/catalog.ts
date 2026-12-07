// Pure helpers for the prototype's search, footwear filters, tier savings and hash routing.

export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

export type Searchable = { code: string; name: string };

/** An exact product code (any case) goes straight to that product. */
export function exactCode<T extends Searchable>(items: readonly T[], q: string): T | undefined {
  const n = normalize(q).replace(/\s+/g, "");
  if (!n) return undefined;
  return items.find((i) => normalize(i.code) === n);
}

/** Every word of the query must appear in the code or name. */
export function searchItems<T extends Searchable>(items: readonly T[], q: string, limit = 5): T[] {
  const words = normalize(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return items
    .filter((i) => {
      const hay = normalize(`${i.code} ${i.name}`);
      return words.every((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(hay));
    })
    .slice(0, limit);
}

export type PriceBand = { id: string; label: string; min: number; max: number };
/** Per-piece price bands, without VAT. */
export const PRICE_BANDS: PriceBand[] = [
  { id: "0-150", label: "0–150 lei", min: 0, max: 150 },
  { id: "151-300", label: "151–300 lei", min: 150.000001, max: 300 },
  { id: "300+", label: "peste 300 lei", min: 300.000001, max: Infinity },
];
export const bandOf = (withoutVat: number) =>
  PRICE_BANDS.find((b) => withoutVat >= b.min && withoutVat <= b.max)!.id;

/** Optional attributes are read from the product name on the site (see DEVELOPER_HANDOFF.md). */
export type Filterable = {
  cls: string | null; sizes: readonly string[]; type: string; withoutVat: number;
  code?: string; name?: string; inStock?: boolean;
};
export type FilterKey = "cls" | "size" | "type" | "price" | "esd" | "season" | "material" | "brand" | "avail";
export type Filters = Record<FilterKey, string[]>;
export const FILTER_KEYS: FilterKey[] = ["cls", "size", "type", "price", "esd", "season", "material", "brand", "avail"];
export const emptyFilters = (): Filters => ({ cls: [], size: [], type: [], price: [], esd: [], season: [], material: [], brand: [], avail: [] });

const nameOf = (i: Filterable) => normalize(i.name ?? "");
/** Brand from the product code: SJ… are Safety Jogger, the other codes Portwest. */
export const brandOf = (code = "") => (/^SJ/i.test(code) ? "Safety Jogger" : "Portwest");

export function valuesOf(item: Filterable, key: FilterKey): string[] {
  if (key === "cls") return item.cls ? [item.cls] : [];
  if (key === "size") return [...item.sizes];
  if (key === "type") return [item.type];
  if (key === "price") return [bandOf(item.withoutVat)];
  if (key === "esd") return /\besd\b/.test(nameOf(item)) ? ["ESD"] : [];
  if (key === "season") return /\b(iarna|winter|alaska|extreme)/.test(nameOf(item)) ? ["Iarnă"] : [];
  if (key === "material") {
    const n = nameOf(item);
    return [...(/\bpiele\b/.test(n) ? ["Piele"] : []), ...(/\btextil/.test(n) ? ["Textil"] : [])];
  }
  if (key === "brand") return [brandOf(item.code)];
  return item.inStock ? ["În stoc"] : [];
}

/** Within a group values are OR-ed; groups are AND-ed. `skip` ignores one group (for its counts). */
export function matches(item: Filterable, f: Filters, skip?: FilterKey): boolean {
  return (Object.keys(f) as FilterKey[]).every((k) => {
    if (k === skip || f[k].length === 0) return true;
    const v = valuesOf(item, k);
    return f[k].some((x) => v.includes(x));
  });
}

/** Count per value of one group, given the other active groups. */
export function facetCounts(items: readonly Filterable[], f: Filters, key: FilterKey): Map<string, number> {
  const m = new Map<string, number>();
  for (const it of items) {
    if (!matches(it, f, key)) continue;
    for (const v of valuesOf(it, key)) m.set(v, (m.get(v) ?? 0) + 1);
  }
  return m;
}

/** Saving of a tier versus the 1-piece price, from the displayed prices, whole percent. */
export { savingPercent } from "@/lib/commerce/price";

export type Screen = "acasa" | "produs" | "incaltaminte" | "cautare" | "cos" | "checkout" | "confirmare";
const HASH: Record<Screen, string> = {
  acasa: "#/",
  produs: "#/produs/fw65",
  incaltaminte: "#/incaltaminte",
  cautare: "#/cautare",
  cos: "#/cos",
  checkout: "#/checkout",
  confirmare: "#/confirmare",
};
export const screenToHash = (s: Screen) => HASH[s];
export function hashToScreen(h: string): Screen {
  const path = h.split("?")[0]!.toLowerCase();
  const hit = (Object.keys(HASH) as Screen[]).find((s) => s !== "acasa" && HASH[s] === path);
  return hit ?? "acasa";
}

/** The search term carried by #/cautare?q=… */
export function hashQuery(h: string): string {
  const q = h.split("?")[1];
  return q ? (new URLSearchParams(q).get("q") ?? "") : "";
}
export const searchHash = (q: string) => `#/cautare?q=${encodeURIComponent(q.trim())}`;
