import { Check } from "lucide-react";
import { FW65, HOME, img } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { FW65_ITEM, byCodes, type CardItem } from "./Cards";
import { Footer } from "./Footer";
import { useStore } from "./store";

export function HomeScreen() {
  const { go } = useStore();
  const top: CardItem[] = [FW65_ITEM, ...byCodes(HOME.recommended)];
  return (
    <main>
      <section className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden bg-ink text-white">
        <img src={img("hero.webp")} alt="Echipă în echipament de protecție pe șantier" width={1920} height={720} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover object-[85%_center]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-transparent" />
        <div className="px-4 pb-6 pt-40">
          <h1 className="text-3xl font-extrabold leading-tight">{HOME.heroTitle}</h1>
          <p className="mt-2 text-sm text-white/90">{HOME.heroText}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => go("incaltaminte")} className="h-12 rounded-xl bg-primary px-5 font-bold text-primary-foreground">Vezi bocanci S3</button>
            <a href={FW65.offerUrl} className="flex h-12 items-center rounded-xl border-2 border-white px-4 font-bold">Ofertă pentru firmă</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="part-h" className="border-b px-4 py-4">
        <h2 id="part-h" className="text-xs text-muted-foreground">Echipăm companii de top</h2>
        <ul className="mt-2 flex gap-5 overflow-x-auto [scrollbar-width:none]">
          {HOME.partners.map((p) => (
            <li key={p} className="grid h-10 shrink-0 place-items-center">
              <img src={img(`partners/${p}-logo.svg`)} alt={p.replace(/-/g, " ")} width={90} height={32} loading="lazy" className="max-h-8 w-auto opacity-60 grayscale" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="dom-h" className="px-4 pt-6">
        <h2 id="dom-h" className="text-xl font-bold">Cumpără după domeniu</h2>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {HOME.domains.map((d) => (
            <li key={d.label}>
              <a href={d.url} className="block overflow-hidden rounded-xl border">
                <img src={img(d.image)} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full bg-white object-contain" />
                <span className="flex h-10 items-center justify-center text-sm font-bold">{d.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="top-h" className="px-4 pt-8">
        <h2 id="top-h" className="text-xl font-bold">Bocanci S3 cei mai căutați</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {top.map((it) => (
            <li key={it.code}><TopCard item={it} /></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="b2b-h" className="mx-4 mt-8 rounded-2xl bg-ink p-5 text-white">
        <h2 id="b2b-h" className="text-xl font-bold">Echipezi o firmă?</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {["Prețuri fără TVA, din prima", "Reduceri de la 5 bucăți", "Factură pe CUI, date preluate din ANAF"].map((t) => (
            <li key={t} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" /> {t}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={FW65.offerUrl} className="flex h-12 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground">Cere ofertă</a>
          <a href={FW65.sicapUrl} className="flex h-12 items-center rounded-xl border-2 border-white px-4 font-bold">Achiziții SICAP</a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TopCard({ item }: { item: CardItem }) {
  const { vat, go } = useStore();
  const body = (
    <>
      <img src={item.image} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full rounded-lg bg-white object-contain" />
      <p className="mt-2 text-[11px] font-semibold tracking-wider text-muted-foreground">{item.code}{item.cls ? ` · ${item.cls}` : ""}</p>
      <p className="line-clamp-2 min-h-10 text-sm font-bold leading-snug">{item.name}</p>
      <p className="mt-1 text-lg font-extrabold leading-tight">{formatLei(vat === "cu" ? item.withVat : item.withoutVat)} <span className="text-xs font-normal text-muted-foreground">/buc.</span></p>
      <p className="text-xs font-semibold text-success">{item.internal ? "de la 5 buc. −5%" : "în stoc · 1–2 zile"}</p>
    </>
  );
  const cls = "block h-full w-full rounded-xl border p-2 text-left";
  return item.internal ? (
    <button type="button" onClick={() => go("produs")} className={cls} aria-label={`${item.code} ${item.name}`}>{body}</button>
  ) : (
    <a href={item.url} className={cls}>{body}</a>
  );
}
