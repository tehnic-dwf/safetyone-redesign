import { useMemo, useState } from "react";
import { Ban, Clock, Minus, Plus, PackageCheck } from "lucide-react";
import { FW65 } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { COMMERCE, computeOrder, type CartLine } from "@/lib/commerce";
import { CATALOG, useStore } from "./store";
import { Sheet } from "./ui";

// Demo selection shown on first open (sizes 41/42/43 → 12 pieces).
const DEMO: Record<string, number> = { "41": 3, "42": 4, "43": 5 };

export type TeamPick = { size: string; qty: number };

export function StockBadge({ stock }: { stock: string }) {
  if (stock === "in_stoc") return <span className="flex items-center gap-1 text-xs font-semibold text-success"><PackageCheck className="h-3.5 w-3.5" />În stoc</span>;
  if (stock === "la_comanda") return <span className="flex items-center gap-1 text-xs font-semibold text-warning-foreground"><Clock className="h-3.5 w-3.5" />La comandă · max. 7 zile</span>;
  return <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground"><Ban className="h-3.5 w-3.5" />Indisponibil</span>;
}

export function TeamSheet({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: (picks: TeamPick[]) => void }) {
  const { vat, add } = useStore();
  const [q, setQ] = useState<Record<string, number>>(DEMO);
  const set = (s: string, n: number) => setQ((p) => ({ ...p, [s]: Math.max(0, Math.min(999, n)) }));
  const picks = FW65.sizes.filter((s) => (q[s.size] ?? 0) > 0).map((s) => ({ size: s.size, qty: q[s.size]! }));
  // Same calculation as cart and checkout: the selection is priced through computeOrder.
  const o = useMemo(() => {
    const lines: CartLine[] = picks.map((p) => ({ id: `${FW65.code}-${p.size}`, code: FW65.code, size: p.size, qty: p.qty }));
    return computeOrder({ lines, catalog: CATALOG });
  }, [JSON.stringify(picks)]); // eslint-disable-line react-hooks/exhaustive-deps
  const w = vat === "cu";
  const total = w ? o.productsWith : o.productsWithout;
  const list = w ? o.listWith : o.listWithout;
  const saving = Math.round((list - total) * 100) / 100;
  const unit = o.lines[0] ? (w ? o.lines[0].unitWith : o.lines[0].unitWithout) : (w ? FW65.tiers[0]!.withVat : FW65.tiers[0]!.withoutVat);
  const uniform = o.lines.every((l) => l.unitWith === o.lines[0]?.unitWith);

  const confirm = () => {
    picks.forEach((p) => add(FW65.code, p.qty, p.size));
    onAdded(picks);
  };

  return (
    <Sheet open={open} onClose={onClose} title="Comandă pentru echipă">
      <div className="-mt-1 flex items-center gap-3">
        <img src={FW65.images[0]} alt="" width={56} height={56} className="h-14 w-14 rounded-lg border bg-white object-contain" />
        <div className="min-w-0 text-sm leading-snug">
          <p className="font-semibold">{FW65.name}</p>
          <p className="text-muted-foreground">{FW65.code} · {FW65.brand}</p>
        </div>
      </div>
      {COMMERCE.tierScope === "MODEL_AGGREGATED" && (
        <p className="mt-3 rounded-lg bg-primary/20 px-3 py-2 text-sm">Combină mărimile: prețul pe cantitate se calculează din totalul bucăților.</p>
      )}
      <div className="mt-3 flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground"><span>Mărime / stoc</span><span>Cantitate</span></div>
      <ul className="divide-y">
        {FW65.sizes.map((s) => {
          const n = q[s.size] ?? 0;
          const out = s.stock === "indisponibil";
          return (
            <li key={s.size} className="flex items-center justify-between gap-2 py-2">
              <div className="min-w-0">
                <p className={`text-lg font-bold ${out ? "text-muted-foreground line-through" : ""}`}>{s.size}</p>
                <StockBadge stock={s.stock} />
              </div>
              {!out && (
                <div className="flex items-center gap-1">
                  <button type="button" aria-label={`Scade mărimea ${s.size}`} disabled={n === 0} onClick={() => set(s.size, n - 1)} className="grid h-11 w-11 place-items-center rounded-full border disabled:opacity-40"><Minus className="h-4 w-4" /></button>
                  <input aria-label={`Cantitate mărimea ${s.size}`} inputMode="numeric" value={n} onChange={(e) => set(s.size, Number(e.target.value.replace(/\D/g, "")) || 0)} className={`w-10 bg-transparent text-center text-lg font-bold ${n ? "" : "text-muted-foreground"}`} />
                  <button type="button" aria-label={`Crește mărimea ${s.size}`} onClick={() => set(s.size, n + 1)} className="grid h-11 w-11 place-items-center rounded-full border"><Plus className="h-4 w-4" /></button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="sticky -bottom-6 -mx-4 -mb-6 mt-2 border-t bg-background p-3 pb-4 shadow-[0_-8px_24px_-12px_oklch(0_0_0/0.25)]">
        <dl className="space-y-1 rounded-xl bg-muted p-3 text-sm">
          <div className="flex justify-between"><dt>Total selectat</dt><dd className="font-bold">{o.count} buc. / {picks.length} {picks.length === 1 ? "mărime" : "mărimi"}</dd></div>
          <div className="flex justify-between"><dt>Preț unitar</dt><dd className="font-semibold">{uniform ? `${formatLei(unit)}` : "pe mărime"}</dd></div>
          {saving > 0 && <div className="flex justify-between font-semibold text-success"><dt>Economisești</dt><dd>{formatLei(saving)}</dd></div>}
          <div className="flex items-end justify-between border-t pt-2"><dt className="leading-tight"><span className="text-base font-bold">Total</span><span className="block text-xs text-muted-foreground">{w ? "TVA inclus" : "fără TVA"}</span></dt><dd className="text-xl font-extrabold">{formatLei(total)}</dd></div>
        </dl>
        <button type="button" disabled={o.count === 0} onClick={confirm} className="mt-2 h-14 w-full rounded-xl bg-primary text-base font-bold text-primary-foreground disabled:opacity-50">
          {o.count === 0 ? "Alege cel puțin o mărime" : `Adaugă ${o.count} ${o.count === 1 ? "bucată" : "bucăți"} în coș`}
        </button>
        <a href={FW65.offerUrl} className="mt-2 flex h-11 items-center justify-center rounded-xl border text-sm font-semibold">Solicită ofertă pentru echipă</a>
      </div>
    </Sheet>
  );
}
