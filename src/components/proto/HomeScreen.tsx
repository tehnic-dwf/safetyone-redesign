import { useState } from "react";
import type { ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";
import { BLOG_URL, FW65, HOME, img } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { cardPrice, savingPercent } from "@/lib/commerce";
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
            <button type="button" onClick={() => go("incaltaminte")} className="h-12 rounded-xl bg-primary px-5 font-bold text-primary-foreground">Vezi încălțămintea de protecție</button>
            <a href={FW65.offerUrl} className="flex h-12 items-center rounded-xl border-2 border-white px-4 font-bold">Solicită ofertă</a>
          </div>
        </div>
      </section>

      <CartShortcut />
      <PartnersSection />
      <CategoriesSection />
      <RecentlyViewed />

      <section aria-labelledby="top-h" className="px-4 pt-8">
        <h2 id="top-h" className="text-xl font-bold">Bocanci S3 cei mai căutați</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {top.map((it) => (
            <li key={it.code}><TopCard item={it} /></li>
          ))}
        </ul>
      </section>

      <ReviewsSection />

      <section aria-labelledby="b2b-h" className="mx-4 mt-8 rounded-2xl bg-ink p-5 text-white">
        <h2 id="b2b-h" className="text-xl font-bold">Echipezi o întreagă echipă?</h2>
        <p className="mt-1 text-sm text-white/80">Pentru firme care comandă pentru mai mulți angajați.</p>
        <ul className="mt-4 space-y-3 text-sm">
          {[
            ["Prețuri pe cantitate", "Prețul la cantitate apare pe fiecare produs, lângă prețul pe bucată"],
            ["Factură pe firmă", "Datele firmei se completează din CUI"],
            ["Personalizare cu logo", "Broderie și imprimare în atelierul propriu"],
            ["Ofertă pentru comenzi mari", "Primești prețul pentru lista ta de produse"],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span><span className="font-bold">{t}</span><span className="block text-white/75">{d}</span></span></li>
          ))}
        </ul>
        <div className="mt-5 grid gap-2">
          <a href={FW65.offerUrl} className="flex h-12 items-center justify-center rounded-xl bg-primary px-5 font-bold text-primary-foreground">Solicită ofertă</a>
          <a href={FW65.sicapUrl} className="flex h-12 items-center justify-center rounded-xl border-2 border-white px-4 font-bold">Descoperă echipamentele pentru firme</a>
        </div>
      </section>

      <CustomSection />
      <MoreSection />
      <RangesSection />
      <GuideSection />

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
      <p className="mt-1 text-lg font-extrabold leading-tight">{formatLei(cardPrice(item, vat).unit)} <span className="text-xs font-normal text-muted-foreground">/buc.</span></p>
      <p className="text-xs font-semibold text-success"><span className={item.internal ? "" : "text-muted-foreground"}>{item.internal ? `de la ${FW65.tiers[1]!.min} buc. −${savingPercent(FW65.tiers[0]!.withoutVat, FW65.tiers[1]!.withoutVat)}%` : "Vezi disponibilitatea"}</span></p>
    </>
  );
  const cls = "block h-full w-full rounded-xl border p-2 text-left";
  return item.internal ? (
    <button type="button" onClick={() => go("produs")} className={cls} aria-label={`${item.code} ${item.name}`}>{body}</button>
  ) : (
    <a href={item.url} className={cls}>{body}</a>
  );
}

const SLIDER = "no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2";
const CARD_W = "w-[62%] shrink-0 snap-start";

function Slider({ label, children }: { label: string; children: ReactNode }) {
  return <ul aria-label={label} className={SLIDER}>{children}</ul>;
}

function CategoriesSection() {
  const { go } = useStore();
  return (
    <section aria-labelledby="cat-h" className="pt-8">
      <div className="px-4">
        <h2 id="cat-h" className="text-xl font-bold">Cumpără pe categorii</h2>
        <p className="text-sm text-muted-foreground">Cele mai căutate pe telefon</p>
      </div>
      {HOME.categoryRows.map((row, i) => (
        <Slider key={i} label={`Categorii ${i + 1}`}>
          {row.map((c) => {
            const inner = (
              <>
                <img src={img(c.image)} alt="" width={300} height={300} loading="eager" decoding="async" className="block aspect-square w-full bg-white object-contain p-3" />
                <span className="block truncate border-t px-3 py-2.5 text-sm font-bold">{c.label}</span>
              </>
            );
            const cls = "block w-full overflow-hidden rounded-2xl border bg-white text-left";
            return (
              <li key={c.label} className={CARD_W}>
                {c.url === "#/incaltaminte" ? (
                  <button type="button" onClick={() => go("incaltaminte")} className={cls}>{inner}</button>
                ) : (
                  <a href={c.url} className={cls}>{inner}</a>
                )}
              </li>
            );
          })}
        </Slider>
      ))}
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

function ReviewsSection() {
  return (
    <section aria-labelledby="rev-h" className="mt-8 bg-muted/60 py-6">
      <div className="px-4">
        <h2 id="rev-h" className="text-xl font-bold">Ce spun clienții</h2>
        <p className="text-sm text-muted-foreground">Fotografii trimise de cumpărători</p>
      </div>
      <Slider label="Fotografii clienți">
        {HOME.reviews.map((r) => (
          <li key={r.image} className={CARD_W}>
            <a href={r.url} className="block overflow-hidden rounded-2xl">
              <img src={img(r.image)} alt={r.alt} width={400} height={600} loading="eager" decoding="async" className="block h-auto w-full" />
            </a>
          </li>
        ))}
      </Slider>
    </section>
  );
}

function CustomSection() {
  return (
    <section aria-labelledby="cus-h" className="mx-4 mt-8 overflow-hidden rounded-2xl border">
      <img src={img("home/personalizare.webp")} alt="Atelier de personalizare SafetyOne" width={800} height={450} loading="lazy" className="block aspect-video w-full object-cover" />
      <div className="p-4">
        <h2 id="cus-h" className="text-xl font-bold">Personalizare în atelierul propriu</h2>
        <p className="mt-1 text-sm text-muted-foreground">Broderie, serigrafie și transfer termic, cu logo-ul firmei tale.</p>
        <a href={HOME.customUrl} className="mt-3 inline-flex h-12 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground">Personalizează cu logo</a>
      </div>
    </section>
  );
}

function MoreSection() {
  return (
    <section aria-labelledby="more-h" className="pt-8">
      <h2 id="more-h" className="px-4 text-xl font-bold">Mai multe pentru echipa ta</h2>
      <Slider label="Servicii">
        {HOME.more.map((m) => (
          <li key={m.title} className={CARD_W}>
            <a href={m.url} className="block h-full overflow-hidden rounded-2xl bg-ink text-white">
              <img src={img(m.image)} alt="" width={400} height={300} loading="eager" decoding="async" className="block aspect-[4/3] w-full object-cover" />
              <span className="block p-3">
                <span className="block truncate font-bold">{m.title}</span>
                <span className="block truncate text-sm text-white/80">{m.text}</span>
                <span className="mt-2 flex items-center gap-0.5 text-sm font-bold text-primary">{m.cta} <ChevronRight aria-hidden className="h-4 w-4" /></span>
              </span>
            </a>
          </li>
        ))}
      </Slider>
    </section>
  );
}

function RangesSection() {
  return (
    <section aria-labelledby="rng-h" className="px-4 pt-8">
      <h2 id="rng-h" className="text-xl font-bold">Gamele Portwest</h2>
      <p className="text-sm text-muted-foreground">Portwest Gold Distributor</p>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {HOME.ranges.map((r) => (
          <li key={r.name}>
            <a href={r.url} className="relative block overflow-hidden rounded-xl">
              <img src={img(r.image)} alt="" width={200} height={200} loading="lazy" className="block aspect-square w-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent" />
              <span className="absolute inset-x-1 bottom-1.5 truncate text-center text-xs font-bold text-white">{r.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function GuideSection() {
  const g = HOME.guide;
  return (
    <section aria-labelledby="gd-h" className="px-4 pt-8">
      <h2 id="gd-h" className="text-xl font-bold">Ghiduri</h2>
      <a href={g.url} className="mt-3 block overflow-hidden rounded-2xl border">
        <img src={img(g.image)} alt="" width={800} height={450} loading="lazy" className="block aspect-video w-full object-cover" />
        <span className="block p-3 font-bold leading-snug">{g.title}</span>
      </a>
      <a href={BLOG_URL} className="mt-1 flex h-11 items-center gap-0.5 text-sm font-semibold">Toate ghidurile <ChevronRight aria-hidden className="h-4 w-4" /></a>
    </section>
  );
}

function PartnersSection() {
  const [open, setOpen] = useState(false);
  const rest = HOME.partners.filter((p) => !HOME.topPartners.includes(p));
  const shown = open ? [...HOME.topPartners, ...rest] : HOME.topPartners;
  return (
    <section aria-labelledby="part-h" className="px-4 pt-6">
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

/** Shown only when the cart has products: a quiet way back to it, no pop-up. */
function CartShortcut() {
  const { lines, go } = useStore();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  if (!n) return null;
  return (
    <button type="button" onClick={() => go("cos")} className="mx-4 mt-4 flex h-12 w-[calc(100%-2rem)] items-center justify-between rounded-xl border-2 border-foreground px-4 text-sm font-bold">
      <span>Ai {n} {n === 1 ? "produs" : "produse"} în coș</span> <span className="flex items-center gap-0.5">Vezi coșul <ChevronRight className="h-4 w-4" /></span>
    </button>
  );
}

/** Only products the visitor really opened; hidden when there is no history. */
function RecentlyViewed() {
  const { viewed, vat, go } = useStore();
  const items = viewed.map((c) => (c === FW65.code ? FW65_ITEM : null)).filter(Boolean) as CardItem[];
  if (!items.length) return null;
  return (
    <section aria-labelledby="rv-h" className="px-4 pt-8">
      <h2 id="rv-h" className="text-xl font-bold">Ai vizualizat recent</h2>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it.code}>
            <button type="button" onClick={() => go("produs")} className="grid w-full grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-2 text-left">
              <img src={it.image} alt="" width={64} height={64} className="h-16 w-16 rounded-lg bg-white object-contain" />
              <span className="min-w-0">
                <span className="line-clamp-2 text-sm font-semibold leading-snug">{it.name}</span>
                <span className="text-sm font-extrabold">{formatLei(cardPrice(it, vat).unit)}</span> <span className="text-xs text-muted-foreground">/ buc. {vat === "cu" ? "cu TVA" : "fără TVA"}</span>
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
