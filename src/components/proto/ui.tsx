import { useEffect, type ReactNode } from "react";
import { Phone, ShoppingCart, X, ChevronLeft } from "lucide-react";
import { PHONE, img } from "@/data/fw65";
import { formatDate, formatLei, totalLabel } from "@/lib/pricing";
import { useStore, useTotals } from "./store";

export function VatToggle() {
  const { vat, setVat } = useStore();
  return (
    <div role="group" aria-label="Afișare prețuri" className="flex h-11 shrink-0 rounded-full bg-muted p-1 text-xs font-semibold">
      {(["fara", "cu"] as const).map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={vat === v}
          onClick={() => setVat(v)}
          className={`min-w-16 rounded-full px-2 transition-colors ${vat === v ? "bg-foreground text-background" : "text-muted-foreground"}`}
        >
          {v === "fara" ? "fără TVA" : "cu TVA"}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { go } = useStore();
  const { count } = useTotals();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-white/10 bg-ink px-3 text-white">
      <button type="button" onClick={() => go("produs")} aria-label="SafetyOne" className="shrink-0">
        <img src={img("logo.png")} alt="SafetyOne" width={44} height={44} className="h-11 w-11 rounded-md" />
      </button>
      <div className="ml-auto">
        <VatToggle />
      </div>
      <button
        type="button"
        onClick={() => go("cos")}
        aria-label={`Coș, ${count} produse`}
        className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10"
      >
        <ShoppingCart className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
            {count}
          </span>
        )}
      </button>
    </header>
  );
}

export function CheckoutHeader() {
  const { go } = useStore();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 bg-ink px-3 text-white">
      <img src={img("logo.png")} alt="SafetyOne" width={40} height={40} className="h-10 w-10 shrink-0 rounded-md" />
      <button type="button" onClick={() => go("cos")} className="flex h-11 items-center gap-1 px-1 text-sm font-medium">
        <ChevronLeft className="h-4 w-4" /> Înapoi la coș
      </button>
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="ml-auto flex h-11 items-center gap-1.5 text-sm font-semibold text-primary">
        <Phone className="h-4 w-4" /> {PHONE}
      </a>
    </header>
  );
}

export function Todo({ children }: { children: ReactNode }) {
  return <span className="rounded bg-todo px-1 font-mono text-[11px] leading-tight text-todo-foreground">{children}</span>;
}

export function FreeShippingBar() {
  const { remaining, free } = useTotals();
  const pct = Math.min(100, ((2000 - remaining) / 2000) * 100);
  return (
    <div className="rounded-xl bg-muted p-3">
      <p className="text-sm font-medium">
        {free ? (
          <>✓ Ai transport gratuit</>
        ) : (
          <>
            Mai ai <strong>{formatLei(remaining)}</strong> + TVA până la transport gratuit
          </>
        )}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-background" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full transition-all ${free ? "bg-success" : "bg-primary"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function DeliveryLine({ days, date }: { days: number; date: Date }) {
  return (
    <p className="text-sm">
      <span className="font-semibold">Livrare estimată: {formatDate(date)}</span>{" "}
      <span className="text-muted-foreground">({days === 2 ? "1–2" : "maximum 7"} zile lucrătoare)</span>
    </p>
  );
}

export function Summary({ t, pendingShipping = "se alege la livrare" }: { t: ReturnType<typeof useTotals>; pendingShipping?: string }) {
  return (
    <dl className="space-y-1.5 text-sm">
      {t.opDiscount > 0 && (
        <div className="flex justify-between text-success">
          <dt>Reducere OP −2%</dt>
          <dd>−{formatLei(t.opDiscount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt>Total fără TVA</dt>
        <dd>{formatLei(t.productsWithout)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>TVA</dt>
        <dd>{formatLei(t.vatAmount)}</dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt>Transport (cu TVA)</dt>
        <dd>{t.shipping === null ? pendingShipping : t.shipping === 0 ? "gratuit" : formatLei(t.shipping)}</dd>
      </div>
      <div className="flex justify-between border-t pt-2 text-base font-bold">
        <dt>{totalLabel(t.shipping)}</dt>
        <dd>{formatLei(t.grand)}</dd>
      </div>
    </dl>
  );
}

export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button type="button" aria-label="Închide" className="absolute inset-0 bg-black/50 animate-in fade-in" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className="relative max-h-[88vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl bg-background p-4 pb-6 animate-in slide-in-from-bottom">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Închide" className="grid h-11 w-11 place-items-center rounded-full bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
