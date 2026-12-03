import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Minus, Phone, Plus, RotateCcw, Ruler, Truck, Wallet } from "lucide-react";
import { ACCESSORIES, ACCESSORY_PRICE_NOTE, DELIVERY, FW65, INSTALLMENTS_NOTE, PHONE, REVIEWS, SHIPPING, SIMILAR_CODES, TODO } from "@/data/fw65";
import { CATALOG_PRICE_NOTE } from "@/data/catalog";
import { savingPercent } from "@/lib/catalog";
import { addWorkingDays, formatDate, formatLei, lineTotal, tierIndex } from "@/lib/pricing";
import { useStore } from "./store";
import { AccessoryRow, AddedSheet } from "./AddedSheet";
import { Gallery } from "./Gallery";
import { Benefits, Breadcrumb, Reviews, SpecsTable } from "./ProductDetails";
import { ProductCard, byCodes } from "./Cards";
import { Footer } from "./Footer";
import { Sheet, Todo } from "./ui";

export function ProductScreen() {
  const { vat, add } = useStore();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<string | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const [rates, setRates] = useState(false);
  const [showShip, setShowShip] = useState(false);
  const [guide, setGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const [sticky, setSticky] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const sizesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!!e && !e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { unit, total, saving } = lineTotal(FW65.tiers, qty, vat);
  const active = tierIndex(FW65.tiers, qty);
  const chosen = FW65.sizes.find((s) => s.size === size);
  const vatLabel = vat === "cu" ? "cu TVA" : "fără TVA";

  const onAdd = () => {
    if (!size) {
      setNeedSize(true);
      sizesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add(FW65.code, qty, size);
    setAdded(true);
  };
  const ctaLabel = size ? "Adaugă în coș" : "Alege mărimea";

  return (
    <main className="pb-28">
      <Gallery />

      <section className="space-y-4 px-4 pt-4">
        <div>
          <Breadcrumb />
          <p className="mt-1 text-xs font-semibold tracking-wider text-muted-foreground">{FW65.code} · {FW65.brand}</p>
          <h1 className="text-2xl font-bold leading-tight">{FW65.name}</h1>
          <a href="#recenzii" onClick={(e) => { e.preventDefault(); document.getElementById("recenzii")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-1 flex h-8 items-center gap-1 text-sm underline underline-offset-4">
            ★ {REVIEWS.rating}/5 · {REVIEWS.count} recenzie
          </a>
        </div>
        <Benefits />

        <div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-3xl font-extrabold">{formatLei(unit)}</span>
            <span className="text-sm text-muted-foreground">/ buc. {vatLabel}</span>
            <button type="button" onClick={() => setShowShip((v) => !v)} aria-expanded={showShip} className="flex h-11 items-center gap-0.5 text-sm font-medium underline underline-offset-4">
              plus transport <ChevronDown className={`h-4 w-4 transition-transform ${showShip ? "rotate-180" : ""}`} />
            </button>
          </div>
          <p className={`flex items-center gap-1.5 text-sm font-semibold ${chosen?.stock === "la_comanda" ? "text-warning-foreground" : "text-success"}`}>
            <Truck className="h-4 w-4 shrink-0" />
            {chosen?.stock === "la_comanda" ? DELIVERY.onOrderText : DELIVERY.inStockText}
          </p>
          {vat === "cu" && (
            <p className="text-sm">
              sau în rate fără dobândă cu cardurile partenere ·{" "}
              <button type="button" onClick={() => setRates(true)} className="h-8 font-semibold underline underline-offset-4">Vezi cum</button>
            </p>
          )}
          <Todo>{FW65.priceNote}</Todo>
          {showShip && (
            <ul className="mt-2 space-y-1 rounded-xl bg-muted p-3 text-sm">
              <li>Easybox de la {SHIPPING.easyboxFrom} lei</li>
              <li>Curier de la {SHIPPING.courierFrom} lei</li>
              <li className="font-semibold">Gratuit peste 2.000 lei + TVA</li>
            </ul>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Prețuri pe cantitate">
          {FW65.tiers.map((t, i) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setQty(t.min)}
              aria-pressed={i === active}
              className={`rounded-xl border-2 p-2.5 text-left transition-colors ${i === active ? "border-foreground bg-primary" : "border-border bg-background"}`}
            >
              <span className="block text-xs font-semibold">{t.label}{i > 0 && <> · −{savingPercent(vat === "cu" ? FW65.tiers[0]!.withVat : FW65.tiers[0]!.withoutVat, vat === "cu" ? t.withVat : t.withoutVat)}%</>}</span>
              <span className="block text-sm font-bold">{formatLei(vat === "cu" ? t.withVat : t.withoutVat)}</span>
            </button>
          ))}
        </div>

        <div ref={sizesRef} className={`rounded-xl ${needSize && !size ? "ring-3 ring-destructive ring-offset-4" : ""}`}>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">
              Mărime {size ? <span className="font-normal">· {size}</span> : needSize ? <span className="text-destructive">· alege o mărime</span> : null}
            </p>
            <button type="button" onClick={() => setGuide(true)} className="flex h-11 items-center gap-1 text-sm font-medium underline underline-offset-4">
              <Ruler className="h-4 w-4" /> Ghid mărimi
            </button>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {FW65.sizes.map((s) => {
              const out = s.stock === "epuizat";
              return (
                <button
                  key={s.size}
                  type="button"
                  disabled={out}
                  aria-pressed={size === s.size}
                  aria-label={out ? `${s.size} epuizat` : s.size}
                  onClick={() => setSize(s.size)}
                  className={`h-11 rounded-lg border text-sm font-semibold ${out ? "cursor-not-allowed border-dashed text-muted-foreground line-through opacity-60" : size === s.size ? "border-foreground bg-foreground text-background" : "border-border"}`}
                >
                  {s.size}
                </button>
              );
            })}
          </div>
          <p className="mt-1"><Todo>{FW65.stockNote}</Todo></p>
          {chosen && (
            <p className={`mt-2 flex items-center gap-1.5 text-sm font-semibold ${chosen.stock === "in_stoc" ? "text-success" : "text-warning-foreground"}`}>
              <Check className="h-4 w-4" />
              {chosen.stock === "in_stoc" ? DELIVERY.inStockText : DELIVERY.onOrderText}
              <span className="font-normal text-muted-foreground">· estimat {formatDate(addWorkingDays(new Date(), chosen.stock === "in_stoc" ? 2 : 7))}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
          <div className="flex h-14 items-center rounded-xl border">
            <button type="button" aria-label="Scade cantitatea" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-14 w-11 place-items-center"><Minus className="h-4 w-4" /></button>
            <input aria-label="Cantitate" inputMode="numeric" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1))} className="w-10 bg-transparent text-center text-base font-bold" />
            <button type="button" aria-label="Crește cantitatea" onClick={() => setQty((q) => q + 1)} className="grid h-14 w-11 place-items-center"><Plus className="h-4 w-4" /></button>
          </div>
          <button ref={ctaRef} type="button" onClick={onAdd} className="h-14 rounded-xl bg-primary text-base font-bold text-primary-foreground shadow-cta active:translate-y-px">
            {ctaLabel}
          </button>
        </div>

        <p className="text-sm">
          Total {qty} × {formatLei(unit)} = <strong>{formatLei(total)}</strong> {vatLabel}
          {saving > 0 && <span className="font-semibold text-success"> · economisești {formatLei(saving)}</span>}
        </p>

        <p className="text-sm text-muted-foreground">
          Altă cantitate?{" "}
          <a href={FW65.offerUrl} className="font-semibold text-foreground underline underline-offset-4">cere ofertă personalizată</a>{" "}
          sau <a href={FW65.sicapUrl} className="font-semibold text-foreground underline underline-offset-4">cere ofertă SICAP</a>
        </p>

        <ul className="divide-y rounded-xl border text-sm">
          <li className="flex items-center gap-3 p-3"><RotateCcw className="h-5 w-5 shrink-0" /> Retur în 30 de zile, cu formular online fără cont</li>
          <li className="flex items-center gap-3 p-3"><Wallet className="h-5 w-5 shrink-0" /> Plată la livrare sau cu cardul</li>
          <li className="flex items-center gap-3 p-3">
            <Phone className="h-5 w-5 shrink-0" />
            <span>Întrebări? <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-semibold underline">{PHONE}</a>, apel gratuit</span>
          </li>
        </ul>


        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Truck className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Livrare prin GLS sau Sameday Easybox. <Todo>{DELIVERY.ruleNote}</Todo></span>
        </div>
      </section>

      <div className="mt-8 space-y-8 px-4">
        <SpecsTable />
        <section aria-labelledby="acc">
          <h2 id="acc" className="text-lg font-bold">Accesorii potrivite</h2>
          <ul className="divide-y">{ACCESSORIES.map((a) => <AccessoryRow key={a.code} code={a.code} onAdded={() => setAdded(true)} />)}</ul>
          <Todo>{ACCESSORY_PRICE_NOTE}</Todo>
        </section>
        <Reviews />
        <section aria-labelledby="sim">
          <h2 id="sim" className="text-lg font-bold">Produse similare</h2>
          <div className="mt-2 grid grid-cols-2 gap-2">{byCodes(SIMILAR_CODES).map((it) => <ProductCard key={it.code} item={it} />)}</div>
          <p className="mt-1"><Todo>{CATALOG_PRICE_NOTE}</Todo></p>
        </section>
      </div>
      <Footer />

      <Sheet open={rates} onClose={() => setRates(false)} title="Plata în rate">
        <p className="text-sm">Rate fără dobândă cu cardurile partenere, pentru persoane fizice.</p>
        <p className="mt-2"><Todo>{INSTALLMENTS_NOTE}</Todo></p>
      </Sheet>

      {sticky && (
        <div className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[430px] items-center gap-3 border-t bg-background/95 p-3 backdrop-blur animate-in slide-in-from-bottom">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-base font-extrabold">{formatLei(unit)}<span className="text-xs font-normal text-muted-foreground"> / buc. {vatLabel}</span></p>
            <p className="truncate text-xs text-muted-foreground">{size ? `Mărime ${size} · ${qty} buc.` : "Mărime neselectată"}</p>
          </div>
          <button type="button" onClick={onAdd} className="h-12 shrink-0 rounded-xl bg-primary px-5 font-bold text-primary-foreground">{ctaLabel}</button>
        </div>
      )}

      <Sheet open={guide} onClose={() => setGuide(false)} title="Ghid mărimi">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="py-2">Mărime EU</th><th>Lungime picior (cm)</th></tr></thead>
          <tbody>
            {FW65.sizes.map((s) => (
              <tr key={s.size} className="border-b"><td className="py-2 font-semibold">{s.size}</td><td><Todo>{TODO("cm")}</Todo></td></tr>
            ))}
          </tbody>
        </table>
        <h3 className="mt-4 font-semibold">Cum măsori</h3>
        <p className="mt-1 text-sm"><Todo>{TODO("textul „Cum măsori”")}</Todo></p>
      </Sheet>

      <AddedSheet open={added} onClose={() => setAdded(false)} />
    </main>
  );
}
