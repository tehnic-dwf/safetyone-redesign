// Demo search for the prototype: a few representative behaviours (exact code, product type,
// synonyms, no diacritics, common typos, exact safety class, size, colour/domain, help topics).
// It is NOT a search engine; DEVELOPER_HANDOFF.md lists what the real one must do.
import { normalize } from "./catalog";

export type DiscoveryItem = {
  code: string;
  name: string;
  image: string;
  url: string;
  internal?: boolean | undefined;
  /** main = what people search for; accessory = laces, insoles, overshoes. */
  role: "main" | "accessory";
  group: "incaltaminte" | "imbracaminte" | "protectie";
  type?: string;
  cls?: string | null;
  sizes?: readonly string[];
};

export type Chip = { kind: "tip" | "clasa" | "marime" | "culoare" | "domeniu"; label: string; token: string };
export type Category = { label: string; href: string };
export type InfoLink = { label: string; href: string };
export type SearchResult = {
  query: string;
  corrected: string | null;
  exact: DiscoveryItem | null;
  products: DiscoveryItem[];
  chips: Chip[];
  categories: Category[];
  info: InfoLink[];
  /** Attribute asked for but not present in the demo data (e.g. a colour), shown as an honest note. */
  pending: string[];
};

const FOOTWEAR_CAT: Category = { label: "Încălțăminte de protecție", href: "#/incaltaminte" };
const BOOTS_CAT: Category = { label: "Bocanci de protecție", href: "#/incaltaminte?tip=Bocanci%20protectie" };
const CLOTHING_CAT: Category = { label: "Îmbrăcăminte de lucru", href: "https://www.safetyone.ro/imbracaminte.html" };
const HORECA_CAT: Category = { label: "HoReCa: tunici și șorțuri", href: "https://www.safetyone.ro/seturi/safety-iarna-2026-2027.html" };
const MEDICAL_CAT: Category = { label: "Medical: halate și costume", href: "https://www.safetyone.ro/seturi/safety-iarna-2026-2027.html" };
const PPE_CAT: Category = { label: "Mănuși de protecție", href: "https://www.safetyone.ro/produse/manusi-de-protectie" };

/** Product-type words: every spelling (plural, no diacritics, synonym) points to one intent. */
type TypeIntent = { label: string; words: string[]; test: (i: DiscoveryItem) => boolean; cats: Category[] };
const TYPES: TypeIntent[] = [
  {
    label: "Bocanci",
    words: ["bocanci", "bocanc", "bocancii", "ghete", "gheata", "ghetele", "boots"],
    test: (i) => i.type === "Bocanci protectie" || i.type === "Cizme protectie",
    cats: [FOOTWEAR_CAT, BOOTS_CAT],
  },
  { label: "Încălțăminte", words: ["incaltaminte", "incaltaminte de protectie"], test: (i) => i.group === "incaltaminte", cats: [FOOTWEAR_CAT] },
  { label: "Sandale", words: ["sandale", "sandala"], test: (i) => i.type === "Sandale protectie", cats: [FOOTWEAR_CAT] },
  { label: "Saboți", words: ["saboti", "sabot"], test: (i) => !!i.type?.startsWith("Saboti"), cats: [FOOTWEAR_CAT] },
  { label: "Pantofi", words: ["pantofi", "pantof", "adidasi"], test: (i) => !!i.type?.startsWith("Pantofi"), cats: [FOOTWEAR_CAT] },
  { label: "Mănuși", words: ["manusi", "manusa", "manusile"], test: (i) => /\bmanusa\b/.test(normalize(i.name)), cats: [PPE_CAT] },
  { label: "Tunică", words: ["tunica", "tunici", "tunicile"], test: (i) => /\btunica\b/.test(normalize(i.name)), cats: [HORECA_CAT, CLOTHING_CAT] },
  { label: "Halat", words: ["halat", "halate"], test: (i) => /\bhalat\b/.test(normalize(i.name)), cats: [MEDICAL_CAT, CLOTHING_CAT] },
  { label: "Jachetă", words: ["jacheta", "jachete", "geaca", "geci"], test: (i) => /\bjacheta\b/.test(normalize(i.name)), cats: [CLOTHING_CAT] },
];

const DOMAINS: Record<string, { label: string; test: (i: DiscoveryItem) => boolean }> = {
  bucatar: { label: "Bucătar (HoReCa)", test: (i) => /\b(bucatar|brutar|sort)\b/.test(normalize(i.name)) },
  medical: { label: "Medical", test: (i) => /\b(medical|medicala|medicali)\b/.test(normalize(i.name)) },
};
const COLOURS: Record<string, string> = { alb: "Albă", alba: "Albă", albe: "Albă", negru: "Neagră", neagra: "Neagră", negri: "Neagră" };
const CLASSES = ["s1p", "s1", "s3s", "s3l", "s3", "s5", "sb", "ob", "o1", "o2"];

const INFO: { words: string[]; link: InfoLink }[] = [
  { words: ["retur", "returnare", "schimb"], link: { label: "Retur în 30 de zile, cu formular online", href: "https://www.safetyone.ro/static/politica-de-retur-si-de-retragere-din-contract.html" } },
  { words: ["livrare", "transport", "curier", "easybox"], link: { label: "Livrare și costuri de transport", href: "https://www.safetyone.ro/static/livrare.html" } },
  { words: ["factura", "facturare", "cui"], link: { label: "Termeni și condiții: facturare", href: "https://www.safetyone.ro/static/termeni-conditii.html" } },
  { words: ["personalizare", "broderie", "logo", "serigrafie"], link: { label: "Personalizare cu logo în atelierul propriu", href: "https://www.safetyone.ro/static/broderie-imprimerie.html" } },
];

/** Vocabulary the typo check may correct to. */
const VOCAB = [...TYPES.flatMap((t) => t.words), ...Object.keys(DOMAINS), ...INFO.flatMap((i) => i.words)].filter((w) => !w.includes(" "));

export function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)] as number[]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i]![j] = Math.min(d[i]![j]!, d[i - 2]![j - 2]! + 1);
    }
  return d[a.length]![b.length]!;
}

/** Corrects a word of 5+ letters when exactly one vocabulary word is 1 edit away. */
export function correctWord(w: string): string | null {
  if (w.length < 5 || VOCAB.includes(w)) return null;
  const near = [...new Set(VOCAB.filter((v) => Math.abs(v.length - w.length) <= 1 && editDistance(v, w) === 1))];
  return near.length === 1 ? near[0]! : null;
}

const wordHit = (hay: string, w: string) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(hay);

export function search(items: readonly DiscoveryItem[], raw: string): SearchResult {
  const query = raw.trim();
  const empty: SearchResult = { query, corrected: null, exact: null, products: [], chips: [], categories: [], info: [], pending: [] };
  let words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return empty;

  // A. exact product code
  const exact = words.length === 1 ? (items.find((i) => normalize(i.code) === words[0]) ?? null) : null;

  // E. typo correction, word by word
  let corrected: string | null = null;
  if (!exact) {
    const fixed = words.map((w) => correctWord(w) ?? w);
    if (fixed.some((w, i) => w !== words[i])) {
      corrected = fixed.join(" ");
      words = fixed;
    }
  }

  // F. help topics
  const info = INFO.filter((i) => words.some((w) => i.words.includes(w))).map((i) => i.link);

  const chips: Chip[] = [];
  const pending: string[] = [];
  const tests: ((i: DiscoveryItem) => boolean)[] = [];
  const rest: string[] = [];
  let categories: Category[] = [];
  let typed = false;
  for (const w of words) {
    const t = TYPES.find((x) => x.words.includes(w));
    if (t) {
      if (!typed) { chips.push({ kind: "tip", label: t.label, token: w }); tests.push(t.test); categories = t.cats; typed = true; }
      continue;
    }
    if (CLASSES.includes(w)) {
      const cls = w.toUpperCase();
      chips.push({ kind: "clasa", label: `Clasă ${cls}`, token: w });
      tests.push((i) => i.cls === cls); // exact class only: S3 never matches S3S, S3L or S1P
      continue;
    }
    if (/^(3[5-9]|4[0-9])$/.test(w)) {
      chips.push({ kind: "marime", label: `Mărimea ${w}`, token: w });
      tests.push((i) => !!i.sizes?.includes(w));
      continue;
    }
    if (DOMAINS[w]) {
      chips.push({ kind: "domeniu", label: DOMAINS[w]!.label, token: w });
      tests.push(DOMAINS[w]!.test);
      continue;
    }
    if (COLOURS[w]) {
      chips.push({ kind: "culoare", label: `Culoare: ${COLOURS[w]!.toLowerCase()}`, token: w });
      pending.push("culoare");
      continue;
    }
    if (["de", "din", "pentru", "cu", "protectie"].includes(w) && (typed || chips.length)) continue;
    if (INFO.some((i) => i.words.includes(w))) continue;
    rest.push(w);
  }

  let products: DiscoveryItem[] = [];
  if (exact) products = [exact];
  else if (tests.length || rest.length) {
    products = items.filter((i) => tests.every((t) => t(i)) && rest.every((w) => wordHit(normalize(`${i.code} ${i.name} ${i.type ?? ""}`), w)));
  }
  // B. main products before accessories, then the original catalog order
  products = [...products].sort((a, b) => (a.role === b.role ? 0 : a.role === "main" ? -1 : 1));
  if (exact) categories = exact.group === "incaltaminte" ? [FOOTWEAR_CAT] : [];
  if (!categories.length && products.length) {
    const g = products[0]!.group;
    categories = g === "incaltaminte" ? [FOOTWEAR_CAT] : g === "protectie" ? [PPE_CAT] : [CLOTHING_CAT];
  }
  if (!products.length && !info.length) categories = [];
  return { query, corrected, exact, products, chips, categories, info, pending };
}

/** Suggestions shown while typing; each one is kept only if it really returns products. */
export const SUGGESTIONS = [
  "bocanci de protecție", "bocanci S3", "bocanci de iarnă", "bocanci ESD", "bocanci S3 42",
  "tunică bucătar albă", "tunică bucătar", "mănuși de protecție", "mănuși de iarnă", "halat medical",
  "sandale de protecție", "saboți medicali", "pantofi de protecție",
];
export const POPULAR = ["bocanci S3", "tunică bucătar", "mănuși de protecție", "halat medical", "FW65"];

export function suggest(items: readonly DiscoveryItem[], raw: string, limit = 4): string[] {
  const words = normalize(raw).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const fixed = words.map((w) => correctWord(w) ?? w);
  return SUGGESTIONS.filter((s) => {
    const sw = normalize(s).split(/\s+/);
    const ok = fixed.every((w, i) => (i === fixed.length - 1 ? sw.some((x) => x.startsWith(w)) : sw.includes(w) || TYPES.some((t) => t.words.includes(w) && t.words.includes(sw[0]!))));
    return ok && search(items, s).products.length > 0;
  }).slice(0, limit);
}

/** Splits a suggestion into the part the user typed (plain) and the rest (bold), for highlighting. */
export function highlight(text: string, typed: string): { text: string; match: boolean }[] {
  const t = normalize(typed);
  const n = normalize(text);
  if (t && n.startsWith(t)) return [{ text: text.slice(0, t.length), match: true }, { text: text.slice(t.length), match: false }];
  return [{ text, match: false }];
}

/** Sorting by the 1-piece price shown on the card; unpriced products go last. */
export type SortKey = "recomandate" | "pret-asc" | "pret-desc";
export function sortByUnit<T>(list: readonly T[], key: SortKey, unit: (t: T) => number | null): T[] {
  if (key === "recomandate") return [...list];
  const dir = key === "pret-asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    const x = unit(a), y = unit(b);
    if (x === null) return y === null ? 0 : 1;
    if (y === null) return -1;
    return (x - y) * dir;
  });
}
