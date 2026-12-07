import { ChevronRight, FileText, Phone, Search, X } from "lucide-react";
import { FW65, PHONE } from "@/data/fw65";
import { DISCOVERY, accessoryPrice } from "@/data/discovery";
import { normalize, searchHash } from "@/lib/catalog";
import { POPULAR, search } from "@/lib/discovery";
import { ALL_FOOTWEAR, SimpleCard, type CardItem } from "./Cards";
import { Listing, useListing } from "./CategoryScreen";
import { Footer } from "./Footer";
import { openHref, saveRecent } from "./SearchPanel";
import { useStore } from "./store";

const tel = PHONE.replace(/\s/g, "");
const SHOP_CATEGORIES = [
  { label: "Încălțăminte de protecție", href: "#/incaltaminte" },
  { label: "Îmbrăcăminte de lucru", href: "https://www.safetyone.ro/imbracaminte.html" },
  { label: "Protecție personală", href: "https://www.safetyone.ro/protectie-personala.html" },
];

export function ResultsScreen() {
  const { query, go } = useStore();
  const r = search(DISCOVERY, query);
  const footwear = r.products.map((p) => ALL_FOOTWEAR.find((c) => c.code === p.code)).filter(Boolean) as CardItem[];
  const others = r.products.filter((p) => !footwear.some((c) => c.code === p.code));
  const listing = useListing(`cautare:${normalize(query)}`, footwear);
  const shownQuery = r.corrected ?? query;
  const drop = (token: string) => {
    const next = normalize(shownQuery).split(/\s+/).filter((w) => w !== token).join(" ");
    if (next) { saveRecent(next); openHref(searchHash(next)); } else go("acasa");
  };

  return (
    <main>
      <div className="space-y-3 px-4 pt-3">
        <nav aria-label="Cale de navigare" className="text-xs text-muted-foreground">
          <button type="button" onClick={() => go("acasa")} className="h-8 underline-offset-2 hover:underline">Acasă</button> › <span>Căutare</span>
        </nav>
        {r.products.length > 0 || r.info.length > 0 ? (
          <>
            <div>
              <h1 className="text-2xl font-bold leading-tight">Rezultate pentru «{shownQuery}»</h1>
              {r.corrected && (
                <p className="mt-1 text-sm text-muted-foreground">Ai căutat „{query}”. <button type="button" onClick={() => document.querySelector<HTMLInputElement>('input[aria-label="Caută"]')?.focus()} className="font-semibold text-foreground underline">Modifică termenul</button></p>
              )}
            </div>

            {r.chips.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground">Am înțeles că cauți:</p>
                <ul className="mt-1.5 flex flex-wrap gap-2" aria-label="Criterii recunoscute">
                  {r.chips.map((c) => (
                    <li key={c.token}>
                      <button type="button" onClick={() => drop(c.token)} aria-label={`Elimină ${c.label} din căutare`} className="flex h-9 items-center gap-1 rounded-full border-2 border-foreground pl-3 pr-2 text-xs font-bold">
                        {c.label} <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                {r.pending.includes("culoare") && (
                  <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs">Nu avem imaginea acestei culori. Îți arătăm mai jos produsele potrivite ca alternativă; culoarea o alegi pe pagina produsului.</p>
                )}
              </div>
            )}

            {r.info.length > 0 && (
              <ul className="divide-y rounded-2xl border">
                {r.info.map((i) => (
                  <li key={i.label}>
                    <a href={i.href} className="flex min-h-12 items-center justify-between gap-2 px-4 font-semibold">{i.label} <ChevronRight className="h-4 w-4 shrink-0" /></a>
                  </li>
                ))}
              </ul>
            )}

            {footwear.length > 0 && <Listing items={footwear} listing={listing} />}

            {others.length > 0 && (
              <section aria-label="Alte produse" className="space-y-2">
                {(footwear.length > 0 || r.pending.includes("culoare")) && <h2 className="pt-2 text-lg font-bold">{r.pending.includes("culoare") ? "Alternative în altă culoare" : "Alte produse potrivite"}</h2>}
                {footwear.length === 0 && <p className="text-sm text-muted-foreground"><span className="font-bold text-foreground">{others.length}</span> {others.length === 1 ? "produs" : "produse"}</p>}
                <ul className="grid grid-cols-2 gap-2">
                  {others.map((o) => (
                    <li key={o.code} className="flex"><SimpleCard code={o.code} name={o.name} image={o.image} url={o.url} price={accessoryPrice(o.code)} className="w-full" /></li>
                  ))}
                </ul>
              </section>
            )}
          </>
        ) : (
          <NoResults query={query} />
        )}
      </div>
      <Footer />
    </main>
  );
}

function NoResults({ query }: { query: string }) {
  const run = (q: string) => { saveRecent(q); openHref(searchHash(q)); };
  return (
    <section aria-labelledby="nr-h" className="space-y-5 pb-4">
      <div>
        <h1 id="nr-h" className="text-2xl font-bold leading-tight">Niciun rezultat pentru «{query}»</h1>
        <p className="mt-2 text-sm">Nu am găsit produse pentru această căutare. Încearcă un alt termen sau cere ajutorul unui consultant.</p>
      </div>
      <button type="button" onClick={() => document.querySelector<HTMLInputElement>('input[aria-label="Caută"]')?.focus()} className="flex h-12 w-full items-center gap-2 rounded-xl border-2 border-foreground px-4 text-left font-semibold">
        <Search className="h-4 w-4" /> Modifică termenul „{query}”
      </button>
      <div>
        <h2 className="text-sm font-bold">Încearcă una dintre aceste căutări</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {POPULAR.map((p) => <button key={p} type="button" onClick={() => run(p)} className="h-10 rounded-full border px-3 text-sm font-medium">{p}</button>)}
        </div>
      </div>
      <div>
        <h2 className="text-sm font-bold">Sau caută în categorii</h2>
        <ul className="mt-1 divide-y">
          {SHOP_CATEGORIES.map((c) => (
            <li key={c.label}><a href={c.href} className="flex h-12 items-center justify-between font-semibold">{c.label} <ChevronRight className="h-4 w-4" /></a></li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl bg-ink p-5 text-white">
        <h2 className="text-lg font-bold">Te ajută un consultant</h2>
        <p className="mt-1 text-sm text-white/85">Spune-ne ce produs, clasă de protecție sau mărime cauți și îți trimitem variantele potrivite.</p>
        <a href={`tel:${tel}`} className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-bold text-primary-foreground"><Phone className="h-4 w-4" /> Sună gratuit: {PHONE}</a>
        <a href={FW65.offerUrl} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-white font-bold"><FileText className="h-4 w-4" /> Solicită ofertă</a>
      </div>
    </section>
  );
}
