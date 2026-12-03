import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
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

      <CategoriesSection />
      <PartnersSection />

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

function CategoriesSection() {
  const { go } = useStore();
  return (
    <section aria-labelledby="cat-h" className="pt-6">
      <div className="px-4">
        <h2 id="cat-h" className="text-xl font-bold">Cumpără pe categorii</h2>
        <p className="text-sm text-muted-foreground">Cele mai căutate pe telefon</p>
      </div>
      <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2">
        {HOME.categories.map((c) => {
          const inner = (
            <>
              <span className="relative block bg-white">
                <img src={img(c.big)} alt="" width={250} height={220} loading="lazy" className="h-[220px] w-full object-contain p-3" />
                <span className="absolute inset-x-2 bottom-2 rounded-lg bg-ink/90 px-3 py-2 text-sm font-bold text-white">{c.label}</span>
              </span>
              <span className="flex items-center gap-2 border-t p-2">
                {c.small.map((code) => (
                  <img key={code} src={img(`cat-products/${code.toLowerCase()}.webp`)} alt={code} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-md border bg-white object-contain" />
                ))}
                <ChevronRight aria-hidden className="ml-auto h-5 w-5 text-muted-foreground" />
              </span>
            </>
          );
          const cls = "block w-full overflow-hidden rounded-2xl border text-left";
          return (
            <li key={c.label} className="w-[250px] shrink-0 snap-start">
              {c.url === "#/incaltaminte" ? (
                <button type="button" onClick={() => go("incaltaminte")} className={cls}>{inner}</button>
              ) : (
                <a href={c.url} className={cls}>{inner}</a>
              )}
            </li>
          );
        })}
      </ul>
      <ul className="mt-2 flex flex-wrap gap-2 px-4">
        {HOME.chips.map((c) => (
          <li key={c.label}>
            <a href={c.url} className="flex h-11 items-center rounded-full border-2 border-ink px-4 text-sm font-semibold">{c.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PartnersSection() {
  const [open, setOpen] = useState(false);
  const rest = HOME.partners.filter((p) => !HOME.topPartners.includes(p));
  const shown = open ? [...HOME.topPartners, ...rest] : HOME.topPartners;
  return (
    <section aria-labelledby="part-h" className="px-4 pt-8">
      <h2 id="part-h" className="text-xl font-bold">Echipăm companii de top</h2>
      <p className="text-sm text-muted-foreground">{HOME.partnersTitle}</p>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {shown.map((p) => (
          <li key={p} className="grid h-16 place-items-center rounded-lg border bg-white p-1.5">
            <img src={img(`partners-dark/${p}-logo.svg`)} alt={p.replace(/-/g, " ")} width={110} height={52} loading="lazy" className="max-h-full max-w-full object-contain" />
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mx-auto mt-1 flex h-11 items-center gap-1 px-3 text-sm font-semibold text-muted-foreground">
        {open ? "Arată mai puțin" : <>și încă {rest.length} companii <ChevronRight aria-hidden className="h-4 w-4" /></>}
      </button>
      <p className="flex items-center gap-2 text-sm font-bold">
        <img src={img("logo.png")} alt="SafetyOne" width={28} height={28} className="h-7 w-7 rounded" /> Portwest Gold Distributor
      </p>
    </section>
  );
}
