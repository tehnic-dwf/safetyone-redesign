import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATALOG_PRICE_NOTE } from "@/data/catalog";
import { FW65, TODO } from "@/data/fw65";
import { PRICE_BANDS, emptyFilters, facetCounts, matches, type FilterKey, type Filters } from "@/lib/catalog";
import { ALL_FOOTWEAR, ProductCard } from "./Cards";
import { Footer } from "./Footer";
import { useStore } from "./store";
import { Sheet, Todo } from "./ui";

const GROUPS: { key: FilterKey; title: string; open: boolean }[] = [
  { key: "cls", title: "Clasă", open: true },
  { key: "size", title: "Mărime", open: true },
  { key: "type", title: "Tip", open: false },
  { key: "price", title: "Preț / buc. fără TVA", open: false },
];

const sizeSort = (a: string, b: string) => parseFloat(a) - parseFloat(b) || a.localeCompare(b);
const labelOf = (key: FilterKey, v: string) => (key === "price" ? PRICE_BANDS.find((b) => b.id === v)!.label : v);

export function CategoryScreen() {
  const { go } = useStore();
  const [f, setF] = useState<Filters>(emptyFilters);
  const [panel, setPanel] = useState(false);
  const list = ALL_FOOTWEAR.filter((i) => matches(i, f));
  const active = (Object.keys(f) as FilterKey[]).flatMap((k) => f[k].map((v) => ({ k, v })));

  const allValues = useMemo(() => {
    const vals = (k: FilterKey) => [...new Set(ALL_FOOTWEAR.flatMap((i) => (k === "cls" ? (i.cls ? [i.cls] : []) : k === "size" ? i.sizes : k === "type" ? [i.type] : [])))];
    return {
      cls: vals("cls").sort(),
      size: vals("size").sort(sizeSort),
      type: vals("type").sort(),
      price: PRICE_BANDS.map((b) => b.id),
    } as Record<FilterKey, string[]>;
  }, []);

  const toggle = (k: FilterKey, v: string) =>
    setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  return (
    <main>
      <div className="space-y-3 px-4 pt-3">
        <nav aria-label="Cale de navigare" className="text-xs text-muted-foreground">
          <button type="button" onClick={() => go("acasa")} className="h-8 underline-offset-2 hover:underline">Acasă</button> › <span>Încălțăminte</span>
        </nav>
        <h1 className="text-2xl font-bold">Încălțăminte</h1>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{list.length} produse</p>
          <button type="button" onClick={() => setPanel(true)} className="flex h-11 items-center gap-2 rounded-full border-2 border-foreground px-4 text-sm font-bold">
            <SlidersHorizontal className="h-4 w-4" /> Filtre{active.length ? ` (${active.length})` : ""}
          </button>
        </div>
        {active.length > 0 && (
          <ul aria-label="Filtre active" className="flex flex-wrap gap-2">
            {active.map(({ k, v }) => (
              <li key={k + v}>
                <button type="button" onClick={() => toggle(k, v)} aria-label={`Elimină filtrul ${labelOf(k, v)}`} className="flex h-9 items-center gap-1 rounded-full bg-foreground pl-3 pr-2 text-xs font-semibold text-background">
                  {labelOf(k, v)} <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
            <li><button type="button" onClick={() => setF(emptyFilters())} className="h-9 px-2 text-xs font-semibold underline">Șterge toate</button></li>
          </ul>
        )}
        <ul className="grid grid-cols-2 gap-2">
          {list.map((it) => <li key={it.code}><ProductCard item={it} className="h-full" /></li>)}
        </ul>
        {list.length === 0 && <p className="py-6 text-center text-sm">Niciun produs pentru filtrele alese.</p>}
        <p><Todo>FW65: {FW65.priceNote}; celelalte: {CATALOG_PRICE_NOTE}</Todo></p>
      </div>

      <Sheet open={panel} onClose={() => setPanel(false)} title="Filtre">
        <p className="mb-2"><Todo>Ordinea finală: {TODO("ordinea întrebărilor pe care le pune consultantul")}</Todo></p>
        {GROUPS.map((g) => {
          const counts = facetCounts(ALL_FOOTWEAR, f, g.key);
          return (
            <details key={g.key} open={g.open} className="border-b py-2">
              <summary className="flex h-11 cursor-pointer list-none items-center font-bold">{g.title}</summary>
              <div className={g.key === "size" ? "grid grid-cols-4 gap-1.5" : "space-y-1"}>
                {allValues[g.key].map((v) => {
                  const n = counts.get(v) ?? 0;
                  const on = f[g.key].includes(v);
                  return (
                    <label key={v} className={`flex min-h-11 items-center gap-2 rounded-lg text-sm ${g.key === "size" ? `justify-center border ${on ? "border-foreground bg-foreground text-background" : ""}` : ""} ${n === 0 && !on ? "opacity-40" : ""}`}>
                      <input type="checkbox" checked={on} disabled={n === 0 && !on} onChange={() => toggle(g.key, v)} className={g.key === "size" ? "sr-only" : "h-5 w-5 accent-foreground"} />
                      <span>{labelOf(g.key, v)}</span>
                      <span className={g.key === "size" ? "text-[11px] opacity-70" : "ml-auto text-muted-foreground"}>({n})</span>
                    </label>
                  );
                })}
              </div>
            </details>
          );
        })}
        <button type="button" onClick={() => setPanel(false)} className="mt-4 h-12 w-full rounded-xl bg-primary font-bold text-primary-foreground">Arată {list.length} produse</button>
      </Sheet>
      <Footer />
    </main>
  );
}
