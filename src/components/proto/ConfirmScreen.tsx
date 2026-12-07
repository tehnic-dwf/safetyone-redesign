import { useEffect, useState } from "react";
import { CheckCircle2, Circle, PackageSearch } from "lucide-react";
import { PHONE } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { useStore } from "./store";
import { Sheet } from "./ui";

type Saved = {
  grand: number; count: number; delivery: string; ship?: string; shipCost?: number | null; pay?: string;
  lines?: { name: string; code: string; size?: string; qty: number }[];
};

export function ConfirmScreen() {
  const { go } = useStore();
  const [o, setO] = useState<Saved | null>(null);
  const [track, setTrack] = useState(false);
  useEffect(() => {
    const raw = sessionStorage.getItem("so-proto-order");
    if (raw) setO(JSON.parse(raw) as Saved);
  }, []);
  const groups = Object.values((o?.lines ?? []).reduce<Record<string, NonNullable<Saved["lines"]>>>((m, l) => ((m[l.code] ??= []).push(l), m), {}));
  return (
    <main className="space-y-4 px-4 py-8">
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
        <h1 className="mt-2 text-2xl font-bold">Mulțumim, comanda a fost trimisă</h1>
        <p className="text-sm text-muted-foreground">Comanda nr. SO-100245 · confirmarea vine pe email</p>
      </div>
      {o && (
        <div className="space-y-3 rounded-xl bg-muted p-4 text-sm">
          {groups.length > 0 && (
            <ul className="space-y-2 border-b pb-3">
              {groups.map((g) => (
                <li key={g[0]!.code}>
                  <p className="font-semibold leading-snug">{g[0]!.code} — {g[0]!.name}</p>
                  <p className="text-muted-foreground">{g.map((l) => (l.size ? `Mărimea ${l.size} × ${l.qty}` : `${l.qty} buc.`)).join(" · ")}</p>
                </li>
              ))}
            </ul>
          )}
          <dl className="space-y-1">
            <div className="flex justify-between gap-3"><dt>Cantitate</dt><dd className="font-semibold">{o.count} buc.</dd></div>
            {o.ship && <div className="flex justify-between gap-3"><dt>Livrare</dt><dd className="text-right font-semibold">{o.ship}{o.shipCost != null && ` · ${o.shipCost === 0 ? "gratuit" : formatLei(o.shipCost)}`}</dd></div>}
            <div className="flex justify-between gap-3"><dt>Termen</dt><dd className="text-right">{o.delivery}</dd></div>
            {o.pay && <div className="flex justify-between gap-3"><dt>Plată</dt><dd className="text-right font-semibold">{o.pay}</dd></div>}
            {o.pay?.startsWith("Ordin") && <div className="flex justify-between gap-3"><dt>Status</dt><dd className="text-right font-semibold text-warning-foreground">În așteptarea plății</dd></div>}
            <div className="flex justify-between gap-3 border-t pt-2 text-base"><dt className="font-bold">{o.pay?.startsWith("Ordin") ? "Total de achitat" : o.pay?.startsWith("Plată la livrare") ? "Total de achitat la livrare" : "Total plătit"}</dt><dd className="font-extrabold">{formatLei(o.grand)}</dd></div>
          </dl>
        </div>
      )}
      <button type="button" onClick={() => setTrack(true)} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-foreground font-bold"><PackageSearch className="h-5 w-5" />Urmărește comanda</button>
      <button type="button" onClick={() => go("acasa")} className="h-14 w-full rounded-xl bg-primary font-bold text-primary-foreground">Înapoi la magazin</button>
      <p className="text-center text-sm">Întrebări? <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-semibold underline">{PHONE}</a>, apel gratuit</p>
      <Sheet open={track} onClose={() => setTrack(false)} title="Comanda SO-100245">
        <ol className="space-y-3 text-sm">
          {[["Comandă primită", true], ["În pregătire în depozit", false], ["Predată curierului", false], ["Livrată", false]].map(([label, done]) => (
            <li key={label as string} className="flex items-center gap-2">
              {done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
              <span className={done ? "font-semibold" : "text-muted-foreground"}>{label as string}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">Primești numărul de urmărire AWB pe email când coletul pleacă din depozit.</p>
      </Sheet>
    </main>
  );
}
