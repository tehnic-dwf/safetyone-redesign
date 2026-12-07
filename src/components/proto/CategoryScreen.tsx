import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { FILTER_KEYS, PRICE_BANDS, emptyFilters, facetCounts, matches, valuesOf, type FilterKey, type Filters } from "@/lib/catalog";
import { cardPrice } from "@/lib/commerce";
import { sortByUnit, type SortKey } from "@/lib/discovery";
import { ALL_FOOTWEAR, ProductCard, type CardItem } from "./Cards";
import { Footer } from "./Footer";
import { useStore } from "./store";
import { Sheet } from "./ui";
import { useOverlayBack } from "./useOverlayBack";

// Order agreed with the client: Clasă, Mărime, Tip, Preț; then the attributes read from product names.
const GROUPS: { key: FilterKey; title: string; open: boolean }[] = [
  { key: "cls", title: "Clasă de protecție", open: true },
  { key: "size", title: "Mărime", open: true },
  { key: "type", title: "Tip", open: false },
  { key: "price", title: "Preț / buc. fără TVA", open: false },
  { key: "esd", title: "Antistatic (ESD)", open: false },
  { key: "season", title: "Sezon", open: false },
  { key: "material", title: "Material", open: false },
  { key: "brand", title: "Brand", open: false },
  { key: "avail", title: "Disponibilitate", open: false },
];
const QUICK: { key: FilterKey; value: string; label: string }[] = [
  { key: "cls", value: "S3", label: "S3" },
  { key: "esd", value: "ESD", label: "ESD" },
  { key: "season", value: "Iarnă", label: "Iarnă" },
  { key: "avail", value: "În stoc", label: "În stoc" },
];
const SORTS: { id: SortKey; label: string }[] = [
  { id: "recomandate", label: "Recomandate" },
  { id: "pret-asc", label: "Preț crescător" },
  { id: "pret-desc", label: "Preț descrescător" },
];

const sizeSort = (a: string, b: string) => parseFloat(a) - parseFloat(b) || a.localeCompare(b);
const TYPE_LABEL: Record<string, string> = {
  "Bocanci protectie": "Bocanci de protecție", "Bombeuri/Overshoe": "Bombeuri și galoși", "Cizme protectie": "Cizme de protecție",
  "Pantofi HoReCa": "Pantofi HoReCa", "Pantofi Medicali": "Pantofi medicali", "Pantofi protectie": "Pantofi de protecție",
  "Saboti Medicali": "Saboți medicali", "Saboti protectie": "Saboți de protecție", "Sandale protectie": "Sandale de protecție",
};
export const labelOf = (key: FilterKey, v: string) =>
  key === "price" ? PRICE_BANDS.find((b) => b.id === v)!.label : key === "type" ? (TYPE_LABEL[v] ?? v) : key === "size" ? `Mărimea ${v}` : key === "cls" ? `Clasă ${v}` : v;

type Saved = { f: Filters; order: string[]; sort: SortKey };
const load = (id: string): Saved | null => {
  try {
    const raw = sessionStorage.getItem(`so-proto-list:${id}`);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
};

/** Filters, sort and scroll survive a visit to a product page and back (sessionStorage per list). */
export function useListing(id: string, items: readonly CardItem[], preset?: Partial<Filters>) {
  const [state, setState] = useState<Saved>({ f: emptyFilters(), order: [], sort: "recomandate" });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const saved = load(id);
    const base = saved ?? { f: emptyFilters(), order: [], sort: "recomandate" as SortKey };
    if (preset) for (const k of Object.keys(preset) as FilterKey[]) base.f[k] = preset[k]!;
    setState({ ...base, f: { ...emptyFilters(), ...base.f } });
    setReady(true);
    const y = Number(sessionStorage.getItem(`so-proto-scroll:${id}`) ?? 0);
    if (saved && y) requestAnimationFrame(() => window.scrollTo(0, y));
    // Leaving the list resets the scroll to the top; only positions taken on this list count.
    const own = window.location.hash;
    const onScroll = () => {
      if (window.location.hash === own) sessionStorage.setItem(`so-proto-scroll:${id}`, String(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useEffect(() => {
    if (ready) sessionStorage.setItem(`so-proto-list:${id}`, JSON.stringify(state));
  }, [state, ready, id]);

  const { vat } = useStore();
  const { f, order, sort } = state;
  const filtered = items.filter((i) => matches(i, f));
  const list = sortByUnit(filtered, sort, (i) => cardPrice(i, vat).unit);
  const active = order.map((s) => {
    const [k, ...v] = s.split(":");
    return { k: k as FilterKey, v: v.join(":") };
  });
  const toggle = (k: FilterKey, v: string) =>
    setState((p) => {
      const on = p.f[k].includes(v);
      const key = `${k}:${v}`;
      return { ...p, f: { ...p.f, [k]: on ? p.f[k].filter((x) => x !== v) : [...p.f[k], v] }, order: on ? p.order.filter((x) => x !== key) : [...p.order, key] };
    });
  const clearAll = () => setState((p) => ({ ...p, f: emptyFilters(), order: [] }));
  const setSort = (s: SortKey) => setState((p) => ({ ...p, sort: s }));
  return { f, list, active, toggle, clearAll, sort, setSort };
}

export function Listing({ items, listing, title, intro }: { items: readonly CardItem[]; listing: ReturnType<typeof useListing>; title?: string; intro?: React.ReactNode }) {
  const { f, list, active, toggle, clearAll, sort, setSort } = listing;
  const [panel, setPanel] = useState(false);
  const [focusGroup, setFocusGroup] = useState<FilterKey | null>(null);
  useOverlayBack(panel, () => setPanel(false));
  const quick = QUICK.filter((q) => items.some((i) => valuesOf(i, q.key).includes(q.value)));
  const openAt = (k: FilterKey | null) => { setFocusGroup(k); setPanel(true); };
  const last = active[active.length - 1];

  return (
    <>
      {intro}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar" aria-label="Filtre rapide">
        <button type="button" onClick={() => openAt(null)} className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-bold text-background">
          <SlidersHorizontal className="h-4 w-4" /> Filtre{active.length ? ` · ${active.length}` : ""}
        </button>
        {quick.map((q) => {
          const on = f[q.key].includes(q.value);
          return (
            <button key={q.label} type="button" aria-pressed={on} onClick={() => toggle(q.key, q.value)} className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${on ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-background"}`}>
              {q.label}
            </button>
          );
        })}
        {(["size", "price"] as const).map((k) => (
          <button key={k} type="button" onClick={() => openAt(k)} className="flex h-10 shrink-0 items-center gap-1 rounded-full border border-border bg-background px-4 text-sm font-semibold">
            {k === "size" ? "Mărime" : "Preț"} <ChevronDown className="h-4 w-4" />
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground" aria-live="polite"><span className="font-bold text-foreground">{list.length}</span> {list.length === 1 ? "produs" : "produse"}{title ? ` ${title}` : ""}</p>
        <label className="flex h-10 items-center gap-1 text-sm">
          <span className="sr-only">Sortează</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="h-10 rounded-lg border bg-background px-2 text-sm font-semibold">
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>

      {active.length > 0 && <ActiveChips active={active} toggle={toggle} clearAll={clearAll} />}

      {list.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2">
          {list.map((it) => <li key={it.code} className="flex"><ProductCard item={it} className="w-full" /></li>)}
        </ul>
      ) : (
        <div className="rounded-2xl bg-muted p-5 text-center">
          <p className="font-bold">Niciun produs nu îndeplinește toate filtrele alese.</p>
          <p className="mt-1 text-sm text-muted-foreground">Elimină un filtru ca să vezi mai multe produse. Filtrele active rămân până le schimbi tu.</p>
          {last && (
            <button type="button" onClick={() => toggle(last.k, last.v)} className="mt-4 h-11 rounded-xl bg-foreground px-5 text-sm font-bold text-background">
              Elimină ultimul filtru: {labelOf(last.k, last.v)}
            </button>
          )}
        </div>
      )}

      <Sheet open={panel} onClose={() => setPanel(false)} title="Filtre">
        <FilterGroups items={items} f={f} toggle={toggle} focus={focusGroup} />
        <div className="sticky -bottom-6 -mx-4 mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-2 border-t bg-background px-4 pb-6 pt-3">
          <button type="button" onClick={clearAll} disabled={!active.length} className="h-12 rounded-xl border px-3 text-sm font-semibold disabled:opacity-40">Șterge toate filtrele</button>
          <button type="button" onClick={() => setPanel(false)} className="h-12 rounded-xl bg-primary font-bold text-primary-foreground">Vezi {list.length} {list.length === 1 ? "produs" : "produse"}</button>
        </div>
      </Sheet>
    </>
  );
}

function ActiveChips({ active, toggle, clearAll }: { active: { k: FilterKey; v: string }[]; toggle: (k: FilterKey, v: string) => void; clearAll: () => void }) {
  return (
    <ul aria-label="Filtre active" className="flex flex-wrap gap-2">
      {active.map(({ k, v }) => (
        <li key={k + v}>
          <button type="button" onClick={() => toggle(k, v)} aria-label={`Elimină filtrul ${labelOf(k, v)}`} className="flex h-9 items-center gap-1 rounded-full bg-foreground pl-3 pr-2 text-xs font-semibold text-background">
            {labelOf(k, v)} <X className="h-3.5 w-3.5" />
          </button>
        </li>
      ))}
      <li><button type="button" onClick={clearAll} className="h-9 px-2 text-xs font-semibold underline">Șterge toate</button></li>
    </ul>
  );
}

function FilterGroups({ items, f, toggle, focus }: { items: readonly CardItem[]; f: Filters; toggle: (k: FilterKey, v: string) => void; focus: FilterKey | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (focus) ref.current?.querySelector(`[data-group="${focus}"]`)?.scrollIntoView({ block: "start" });
  }, [focus]);
  const all = useMemo(() => {
    const out = {} as Record<FilterKey, string[]>;
    for (const k of FILTER_KEYS) out[k] = k === "price" ? PRICE_BANDS.map((b) => b.id) : [...new Set(items.flatMap((i) => valuesOf(i, k)))];
    out.size.sort(sizeSort);
    out.cls.sort();
    out.type.sort();
    return out;
  }, [items]);
  return (
    <div ref={ref}>
      {GROUPS.filter((g) => all[g.key].length > 0).map((g) => {
        const counts = facetCounts(items, f, g.key);
        const n = f[g.key].length;
        return (
          <details key={g.key} data-group={g.key} open={g.open || g.key === focus || n > 0} className="border-b py-1">
            <summary className="flex h-12 cursor-pointer list-none items-center justify-between font-bold">
              <span>{g.title}{n ? <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">{n}</span> : null}</span>
              <ChevronDown aria-hidden className="h-4 w-4 text-muted-foreground" />
            </summary>
            <div className={g.key === "size" ? "grid grid-cols-4 gap-1.5 pb-3" : "space-y-0.5 pb-2"}>
              {all[g.key].map((v) => {
                const c = counts.get(v) ?? 0;
                const on = f[g.key].includes(v);
                const label = g.key === "size" || g.key === "cls" ? v : labelOf(g.key, v);
                return (
                  <label key={v} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg text-sm ${g.key === "size" ? `flex-col justify-center gap-0 border ${on ? "border-foreground bg-foreground text-background" : ""}` : ""} ${c === 0 && !on ? "text-muted-foreground" : ""}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(g.key, v)} className={g.key === "size" ? "sr-only" : "h-5 w-5 accent-foreground"} />
                    <span className={g.key === "size" ? "font-semibold leading-none" : ""}>{label}</span>
                    <span className={g.key === "size" ? "text-[10px] leading-none opacity-70" : "ml-auto text-xs text-muted-foreground"}>{c}</span>
                  </label>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}

export function CategoryScreen() {
  const { go } = useStore();
  const tip = typeof window !== "undefined" ? new URLSearchParams(window.location.hash.split("?")[1] ?? "").get("tip") : null;
  const listing = useListing("incaltaminte", ALL_FOOTWEAR, tip ? { type: [tip] } : undefined);
  return (
    <main>
      <div className="space-y-3 px-4 pt-3">
        <nav aria-label="Cale de navigare" className="text-xs text-muted-foreground">
          <button type="button" onClick={() => go("acasa")} className="h-8 underline-offset-2 hover:underline">Acasă</button> › <span>Încălțăminte</span>
        </nav>
        <div>
          <h1 className="text-2xl font-bold">Încălțăminte de protecție</h1>
          <p className="mt-1 text-sm text-muted-foreground">Compară clasa, prețul pe bucată și prețul la cantitate direct din listă.</p>
        </div>
        <Listing items={ALL_FOOTWEAR} listing={listing} />
      </div>
      <Footer />
    </main>
  );
}
