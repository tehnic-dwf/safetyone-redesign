import { useEffect, type ReactNode } from "react";
import { Phone, ShoppingCart, X, ChevronLeft } from "lucide-react";
import { PHONE, img } from "@/data/fw65";
import { formatDate, formatLei, totalLabel } from "@/lib/pricing";
import { COMMERCE, leadDaysText, type LeadTime } from "@/lib/commerce";
import { type Totals, useStore, useTotals } from "./store";

export function VatToggle() {
  const { vat, setVat } = useStore();
  return (
    <div role="group" aria-label="Afișare prețuri" className="flex h-11 shrink-0 rounded-full bg-muted p-1 text-xs font-semibold">
      {(["cu", "fara"] as const).map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={vat === v}
          onClick={() => setVat(v)}
          className={`min-w-16 rounded-full px-2 transition-colors ${vat === v ? "bg-foreground text-background" : "text-muted-foreground"}`}
        >
          {v === "fara" ? "Fără TVA" : "Cu TVA"}
        </button>
      ))}
    </div>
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

export function FreeShippingBar() {
  const { remaining: remainingWithout, free, productsWith } = useTotals();
  const { vat } = useStore();
  const remaining = vat === "cu" ? Math.max(0, Math.round((COMMERCE.freeShippingFromWithVat - productsWith) * 100) / 100) : remainingWithout;
  const T = COMMERCE.freeShippingFromWithoutVat;
  const pct = Math.min(100, ((T - remainingWithout) / T) * 100);
  return (
    <div className="rounded-xl bg-muted p-3">
      <p className="text-sm font-medium">
        {free ? (
          <>✓ Ai transport gratuit</>
        ) : (
          <>
            Mai ai <strong>{formatLei(remaining)}</strong>{vat === "cu" ? " cu TVA" : " + TVA"} până la transport gratuit
          </>
        )}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-background" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full transition-all ${free ? "bg-success" : "bg-primary"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function DeliveryLine({ lead, date }: { lead: LeadTime; date: Date }) {
  return (
    <p className="text-sm">
      <span className="font-semibold">Livrare estimată: {formatDate(date)}</span>{" "}
      <span className="text-muted-foreground">({leadDaysText(lead)})</span>
    </p>
  );
}

function Row({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex justify-between gap-2 ${className}`}>
      <dt>{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}

/** Same breakdown on every screen, whatever the VAT display preference. */
export function Summary({ t, pendingShipping = "se alege la livrare" }: { t: Totals; pendingShipping?: string }) {
  return (
    <dl className="space-y-1.5 text-sm">
      <Row label="Subtotal fără TVA" value={formatLei(t.listWithout)} />
      {t.tierDiscountWithout > 0 && <Row className="text-success" label="Reducere cantitate" value={`−${formatLei(t.tierDiscountWithout)}`} />}
      {t.opDiscountWithout > 0 && <Row className="text-success" label={`Reducere OP −${Math.round(COMMERCE.opDiscount * 100)}%`} value={`−${formatLei(t.opDiscountWithout)}`} />}
      {(t.tierDiscountWithout > 0 || t.opDiscountWithout > 0) && <Row label="Total fără TVA" value={formatLei(t.productsWithout)} />}
      <Row label="TVA" value={formatLei(t.vatAmount)} />
      <Row label="Livrare (cu TVA)" value={t.shipping === null ? pendingShipping : t.shipping === 0 ? "gratuit" : formatLei(t.shipping)} />
      {t.codFee > 0 && <Row label="Taxă plată la livrare" value={formatLei(t.codFee)} />}
      <Row className="border-t pt-2 text-base font-bold" label={totalLabel(t.shipping)} value={formatLei(t.grand)} />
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
