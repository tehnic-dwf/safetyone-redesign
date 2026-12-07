import { Check, Plus } from "lucide-react";
import { ACCESSORIES, FW65 } from "@/data/fw65";
import { formatLei, orderAccessories } from "@/lib/pricing";
import { useStore, useTotals } from "./store";
import { FreeShippingBar, Sheet } from "./ui";

export function AccessoryRow({ code, compact, onAdded }: { code: string; compact?: boolean; onAdded?: () => void }) {
  const { add, vat, lines } = useStore();
  const a = ACCESSORIES.find((x) => x.code === code)!;
  const inCart = lines.some((l) => l.code === code);
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2">
      <img src={a.image} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-lg bg-white object-contain" />
      <div className="min-w-0">
        <p className={`text-sm font-medium leading-snug ${compact ? "line-clamp-1" : "line-clamp-2"}`}>{a.name}</p>
        <p className="text-sm font-bold">{formatLei(vat === "cu" ? a.withVat : a.withoutVat)}</p>
      </div>
      <button
        type="button"
        onClick={() => { add(code, 1); onAdded?.(); }}
        aria-label={`Adaugă ${a.name}`}
        className="flex h-11 shrink-0 items-center gap-1 rounded-full border-2 border-foreground px-3 text-sm font-bold"
      >
        {inCart ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />} {inCart ? "Adăugat" : "Adaugă"}
      </button>
    </li>
  );
}

export function AddedSheet({ open, onClose, picks }: { open: boolean; onClose: () => void; picks?: { size: string; qty: number }[] | undefined }) {
  const { go, vat } = useStore();
  const t = useTotals();
  const fw = t.priced.filter((l) => l.code === FW65.code);
  const last = fw.at(-1);
  const w = vat === "cu";
  const shown = picks && picks.length ? picks : last ? [{ size: last.size!, qty: last.qty }] : [];
  const pieces = shown.reduce((n, p) => n + p.qty, 0);
  const sum = shown.reduce((s, p) => { const l = fw.find((x) => x.size === p.size); return s + (l ? (w ? l.unitWith : l.unitWithout) * p.qty : 0); }, 0);
  const picksAcc = orderAccessories(ACCESSORIES, t.remaining).slice(0, 3);
  return (
    <Sheet open={open} onClose={onClose} title="Adăugat în coș">
      {last && (
        <div className="flex items-start gap-3 rounded-xl border p-2">
          <img src={last.image} alt="" width={64} height={64} className="h-16 w-16 rounded-lg bg-white object-contain" />
          <div className="min-w-0 flex-1 text-sm">
            <p className="flex items-center gap-1 font-semibold text-success"><Check className="h-4 w-4 shrink-0" /> <span className="line-clamp-2">{last.name}</span></p>
            {shown.length === 1 ? (
              <p className="text-muted-foreground">Mărime {shown[0]!.size} · {shown[0]!.qty} buc.</p>
            ) : (
              <p className="text-muted-foreground">{shown.map((p) => `${p.size} × ${p.qty}`).join(" · ")}</p>
            )}
            <p className="mt-1 flex justify-between"><span>{pieces} buc. adăugate</span><strong>{formatLei(sum)}</strong></p>
          </div>
        </div>
      )}
      <p className="mt-3 flex justify-between text-sm">
        <span>Subtotal coș ({t.count} {t.count === 1 ? "produs" : "produse"})</span>
        <strong>{formatLei(w ? t.productsWith : t.productsWithout)} {w ? "cu TVA" : "fără TVA"}</strong>
      </p>
      <div className="mt-3"><FreeShippingBar /></div>
      <div className="mt-4 grid gap-2">
        <button type="button" onClick={() => go("checkout")} className="h-14 rounded-xl bg-primary font-bold text-primary-foreground">Finalizează comanda</button>
        <button type="button" onClick={() => go("cos")} className="h-12 rounded-xl border-2 border-foreground font-bold">Vezi coșul</button>
        <button type="button" onClick={onClose} className="h-11 text-sm font-semibold underline underline-offset-4">Continuă cumpărăturile</button>
      </div>
      <h3 className="mt-4 text-sm font-bold">Se potrivesc cu bocancii</h3>
      <ul className="divide-y">{picksAcc.map((a) => <AccessoryRow key={a.code} code={a.code} compact />)}</ul>
    </Sheet>
  );
}
