import { useState } from "react";
import { Minus, Plus, Tag, Trash2 } from "lucide-react";
import { ACCESSORIES, FW65 } from "@/data/fw65";
import { cheapestShipping } from "@/lib/commerce";
import { formatLei, orderAccessories, totalLabel } from "@/lib/pricing";
import { useStore, useTotals } from "./store";
import { AccessoryRow } from "./AddedSheet";
import { DeliveryLine, FreeShippingBar, Summary } from "./ui";

export function CartScreen() {
  const { vat, setQty, remove, go } = useStore();
  const t = useTotals();
  const w = vat === "cu";
  const groups = Object.values(t.priced.reduce<Record<string, typeof t.priced>>((m, l) => ((m[l.code] ??= []).push(l), m), {}));

  if (t.priced.length === 0) {
    return (
      <main className="px-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Coșul e gol</h1>
        <button type="button" onClick={() => go("produs")} className="mt-6 h-14 w-full rounded-xl bg-primary font-bold text-primary-foreground">Înapoi la bocanci</button>
      </main>
    );
  }

  return (
    <main className="space-y-4 px-4 pb-32 pt-4">
      <h1 className="text-2xl font-bold">Coșul tău <span className="text-base font-normal text-muted-foreground">({t.count} {t.count === 1 ? "produs" : "produse"})</span></h1>
      <FreeShippingBar />
      <DeliveryLine lead={t.lead} date={t.date} />

      <ul className="divide-y rounded-xl border">
        {groups.map((g) => {
          const head = g[0]!;
          const multi = g.length > 1;
          const pcs = g.reduce((n, l) => n + l.qty, 0);
          const gTotal = g.reduce((n, l) => n + (w ? l.totalWith : l.totalWithout), 0);
          const gList = g.reduce((n, l) => n + (w ? l.listWith : l.listWithout), 0);
          return (
            <li key={head.code} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-3">
              <img src={head.image} alt="" width={72} height={72} className="h-18 w-18 rounded-lg bg-white object-contain" />
              <div className="min-w-0 space-y-2">
                <div>
                  <p className="text-sm font-semibold leading-snug">{head.code} — {head.name}</p>
                  <p className="text-xs text-muted-foreground">{formatLei(w ? head.unitWith : head.unitWithout)}/buc.{head.unitWithout < head.listWithout / head.qty ? " · preț cantitate" : ""}</p>
                </div>
                <ul className="space-y-1">
                  {g.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-2">
                      <span className="whitespace-nowrap text-sm">{l.size ? <>Mărimea <strong>{l.size}</strong></> : "Cantitate"}</span>
                      <div className="flex items-center gap-1">
                        <div className="flex h-11 items-center rounded-lg border">
                          <button type="button" aria-label={`Scade ${l.name}${l.size ? ` mărimea ${l.size}` : ""}`} onClick={() => setQty(l.id, l.qty - 1)} className="grid h-11 w-10 place-items-center"><Minus className="h-4 w-4" /></button>
                          <span className="w-7 text-center font-bold" aria-label="Cantitate">{l.qty}</span>
                          <button type="button" aria-label={`Crește ${l.name}${l.size ? ` mărimea ${l.size}` : ""}`} onClick={() => setQty(l.id, l.qty + 1)} className="grid h-11 w-10 place-items-center"><Plus className="h-4 w-4" /></button>
                        </div>
                        <button type="button" onClick={() => remove(l.id)} aria-label={`Șterge ${l.size ? `mărimea ${l.size}` : l.name}`} className="grid h-11 w-11 place-items-center text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-baseline justify-between gap-2 border-t pt-2 text-sm">
                  <span>{multi ? `Total: ${pcs} bucăți` : `${pcs} buc.`}</span>
                  <strong>{formatLei(gTotal)}</strong>
                </div>
                {gList - gTotal > 0.004 && <p className="text-xs font-semibold text-success">Preț de cantitate aplicat · economisești {formatLei(gList - gTotal)}</p>}
              </div>
            </li>
          );
        })}
      </ul>

      <section>
        <h2 className="font-bold">Completează comanda</h2>
        <ul className="divide-y">{orderAccessories(ACCESSORIES, t.remaining).map((a) => <AccessoryRow key={a.code} code={a.code} />)}</ul>
      </section>

      <Promo />

      <section className="rounded-xl bg-muted p-4">
        <Summary t={t} pendingShipping={`de la ${formatLei(cheapestShipping())}`} />
        {t.shipping === null && <p className="mt-2 text-xs text-muted-foreground">Costul exact al transportului se stabilește la pasul de livrare. Gratuit peste 2.000 lei + TVA.</p>}
      </section>

      <div className="grid gap-1">
        <a href={FW65.offerUrl} className="flex h-11 items-center justify-center text-sm font-semibold underline underline-offset-4">Solicită ofertă pentru produsele din coș</a>
        <button type="button" onClick={() => go("produs")} className="h-11 w-full text-sm font-semibold underline underline-offset-4">Continuă cumpărăturile</button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[430px] items-center gap-3 border-t bg-background/95 p-3 backdrop-blur">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-xs text-muted-foreground">{totalLabel(t.shipping)}</p>
          <p className="text-lg font-extrabold">{formatLei(t.grand)}</p>
        </div>
        <button type="button" onClick={() => go("checkout")} className="h-12 shrink-0 rounded-xl bg-primary px-4 font-bold text-primary-foreground">Finalizează comanda</button>
      </div>
    </main>
  );
}

function Promo() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  if (!open) return <button type="button" onClick={() => setOpen(true)} className="flex h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4"><Tag className="h-4 w-4" />Am un cod promoțional</button>;
  return (
    <form className="space-y-1" onSubmit={(e) => { e.preventDefault(); setMsg(code.trim() ? "Codul introdus nu este valid sau a expirat." : "Introdu codul promoțional."); }}>
      <label htmlFor="promo" className="text-sm font-semibold">Cod promoțional</label>
      <div className="flex gap-2">
        <input id="promo" value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setMsg(""); }} autoComplete="off" className="h-11 min-w-0 flex-1 rounded-lg border px-3 text-base uppercase" />
        <button type="submit" className="h-11 rounded-lg border-2 border-foreground px-4 text-sm font-bold">Aplică</button>
      </div>
      {msg && <p role="status" className="text-xs text-destructive">{msg}</p>}
    </form>
  );
}
