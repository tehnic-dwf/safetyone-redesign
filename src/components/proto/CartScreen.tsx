import { Minus, Plus } from "lucide-react";
import { ACCESSORIES } from "@/data/fw65";
import { cheapestShipping } from "@/lib/commerce";
import { formatLei, orderAccessories, totalLabel } from "@/lib/pricing";
import { useStore, useTotals } from "./store";
import { AccessoryRow } from "./AddedSheet";
import { DeliveryLine, FreeShippingBar, Summary } from "./ui";

export function CartScreen() {
  const { vat, setQty, remove, go } = useStore();
  const t = useTotals();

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
      <h1 className="text-2xl font-bold">Coșul tău <span className="text-base font-normal text-muted-foreground">({t.count} produse)</span></h1>
      <FreeShippingBar />
      <DeliveryLine lead={t.lead} date={t.date} />

      <ul className="divide-y rounded-xl border">
        {t.priced.map((l) => (
          <li key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-3">
            <img src={l.image} alt="" width={72} height={72} className="h-18 w-18 rounded-lg bg-white object-contain" />
            <div className="min-w-0 space-y-2">
              <div>
                <p className="text-sm font-semibold leading-snug">{l.name}</p>
                <p className="text-xs text-muted-foreground">{l.code}{l.size ? ` · Mărime ${l.size}` : ""} · {formatLei(vat === "cu" ? l.unitWith : l.unitWithout)}/buc.{l.unitWithout < l.listWithout / l.qty ? " · preț cantitate" : ""}</p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 items-center rounded-lg border">
                  <button type="button" aria-label={`Scade ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)} className="grid h-11 w-11 place-items-center"><Minus className="h-4 w-4" /></button>
                  <span className="w-8 text-center font-bold" aria-label="Cantitate">{l.qty}</span>
                  <button type="button" aria-label={`Crește ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)} className="grid h-11 w-11 place-items-center"><Plus className="h-4 w-4" /></button>
                </div>
                <p className="text-sm font-bold">{formatLei(vat === "cu" ? l.totalWith : l.totalWithout)}</p>
              </div>
              <button type="button" onClick={() => remove(l.id)} className="-ml-2 h-11 px-2 text-sm font-medium text-destructive underline underline-offset-4">Șterge</button>
            </div>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="font-bold">Completează comanda</h2>
        <ul className="divide-y">{orderAccessories(ACCESSORIES, t.remaining).map((a) => <AccessoryRow key={a.code} code={a.code} />)}</ul>
      </section>

      <section className="rounded-xl bg-muted p-4">
        <Summary t={t} pendingShipping={`de la ${formatLei(cheapestShipping())}`} />
        {t.shipping === null && <p className="mt-2 text-xs text-muted-foreground">Costul exact al transportului se stabilește la pasul de livrare. Gratuit peste 2.000 lei + TVA.</p>}
      </section>

      <button type="button" onClick={() => go("produs")} className="h-11 w-full text-sm font-semibold underline underline-offset-4">Continuă cumpărăturile</button>

      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[430px] items-center gap-3 border-t bg-background/95 p-3 backdrop-blur">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-xs text-muted-foreground">{totalLabel(t.shipping)}</p>
          <p className="text-lg font-extrabold">{formatLei(t.grand)}</p>
        </div>
        <button type="button" onClick={() => go("checkout")} className="h-12 shrink-0 rounded-xl bg-primary px-4 font-bold text-primary-foreground">Continuă spre livrare</button>
      </div>
    </main>
  );
}
