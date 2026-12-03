import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PHONE } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { useStore } from "./store";

export function ConfirmScreen() {
  const { go } = useStore();
  const [o, setO] = useState<{ grand: number; count: number; delivery: string } | null>(null);
  useEffect(() => {
    const raw = sessionStorage.getItem("so-proto-order");
    if (raw) setO(JSON.parse(raw) as { grand: number; count: number; delivery: string });
  }, []);
  return (
    <main className="space-y-4 px-4 py-10 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
      <h1 className="text-2xl font-bold">Mulțumim, comanda a fost trimisă</h1>
      <p className="text-sm text-muted-foreground">Comanda nr. TEST-0001 (date de test)</p>
      {o && (
        <div className="rounded-xl bg-muted p-4 text-left text-sm">
          <p className="flex justify-between"><span>{o.count} produse</span><strong>{formatLei(o.grand)}</strong></p>
          <p className="mt-1">Livrare: {o.delivery}</p>
        </div>
      )}
      <p className="text-sm">Întrebări? <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-semibold underline">{PHONE}</a>, apel gratuit</p>
      <button type="button" onClick={() => go("produs")} className="h-14 w-full rounded-xl bg-primary font-bold text-primary-foreground">Înapoi la magazin</button>
    </main>
  );
}
