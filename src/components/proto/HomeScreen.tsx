import { ArrowRight, Check } from "lucide-react";
import { FW65, HOME, MENU, img } from "@/data/fw65";
import { CATALOG_PRICE_NOTE } from "@/data/catalog";
import { ProductCard, FW65_ITEM, byCodes } from "./Cards";
import { Footer } from "./Footer";
import { useStore } from "./store";
import { Todo } from "./ui";

export function HomeScreen() {
  const { go, setVat } = useStore();
  const recommended = [FW65_ITEM, ...byCodes(HOME.recommended)];
  return (
    <main>
      <ul aria-label="De ce SafetyOne" className="flex gap-2 overflow-x-auto px-3 py-2 text-xs font-semibold [scrollbar-width:none]">
        {HOME.reasons.map((r) => (
          <li key={r} className="flex shrink-0 items-center gap-1 rounded-full bg-muted px-3 py-1.5">
            <Check className="h-3.5 w-3.5 text-success" />
            {r.startsWith("[") ? <Todo>{r}</Todo> : r}
          </li>
        ))}
      </ul>

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img src={img("hero.webp")} alt="" width={1920} height={720} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 blur-[2px]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/30" />
        <div className="px-4 pb-8 pt-10">
          <h1 className="text-3xl font-extrabold leading-tight">{HOME.heroTitle}</h1>
          <a href="#categorii" onClick={(e) => { e.preventDefault(); document.getElementById("categorii")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-5 inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground">
            Vezi categoriile <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="categorii" aria-labelledby="cat-h" className="scroll-mt-40 px-4 pt-6">
        <h2 id="cat-h" className="text-xl font-bold">Categorii</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {MENU.map((m) => (
            <li key={m.label}>
              <a href={m.url} className="block overflow-hidden rounded-xl border">
                {m.image ? (
                  <img src={img(m.image)} alt="" width={300} height={200} loading="lazy" className="aspect-[3/2] w-full bg-white object-contain" />
                ) : (
                  <div className="grid aspect-[3/2] place-items-center bg-muted p-2 text-center"><Todo>[DE COMPLETAT DE CLIENT: imagine categorie]</Todo></div>
                )}
                <span className="flex h-11 items-center px-3 text-sm font-bold">{m.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rec-h" className="pt-8">
        <div className="flex items-center justify-between px-4">
          <h2 id="rec-h" className="text-xl font-bold">Bocanci S3 recomandați</h2>
          <button type="button" onClick={() => go("incaltaminte")} className="h-11 text-sm font-semibold underline underline-offset-4">Vezi toate</button>
        </div>
        <ul className="mt-2 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {recommended.map((it) => (
            <li key={it.code} className="w-44 shrink-0 snap-start"><ProductCard item={it} className="h-full" /></li>
          ))}
        </ul>
        <p className="px-4"><Todo>{FW65.priceNote}; celelalte: {CATALOG_PRICE_NOTE}</Todo></p>
      </section>

      <section aria-labelledby="b2b-h" className="mx-4 mt-8 rounded-2xl bg-primary p-4 text-primary-foreground">
        <h2 id="b2b-h" className="text-xl font-bold">Cumperi pentru firmă?</h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" /> Prețuri afișate fără TVA</li>
          <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" /> Prețuri mai mici de la 5 bucăți</li>
          <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" /> Factură cu CUI și „Preia date ANAF” la comandă</li>
        </ul>
        <button type="button" onClick={() => setVat("fara")} className="mt-3 h-11 w-full rounded-xl bg-ink font-bold text-white">Arată prețurile fără TVA</button>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm font-semibold">
          <a href={FW65.offerUrl} className="flex min-h-11 items-center justify-center rounded-xl border-2 border-ink px-2 text-center">Ofertă personalizată</a>
          <a href={FW65.sicapUrl} className="flex min-h-11 items-center justify-center rounded-xl border-2 border-ink px-2 text-center">Achiziții publice SICAP</a>
        </div>
      </section>

      <section aria-labelledby="part-h" className="px-4 pt-8">
        <h2 id="part-h" className="text-lg font-bold leading-snug">{HOME.partnersTitle}</h2>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {HOME.partners.map((p) => (
            <li key={p} className="grid h-16 place-items-center rounded-lg border bg-white p-2">
              <img src={img(`partners/${p}-logo.svg`)} alt={p.replace(/-/g, " ")} width={100} height={40} loading="lazy" className="max-h-10 w-auto" />
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
