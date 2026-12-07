import { useState, type ReactNode } from "react";
import { Check, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { COMMERCE, leadDaysText } from "@/lib/commerce";
import { formatDate, formatLei } from "@/lib/pricing";
import { useStore, useTotals, type PayMethod, type ShipMethod } from "./store";
import { Summary, VatToggle } from "./ui";

const LOCKERS: Record<string, string[]> = {
  easybox: ["Easybox Centru", "Easybox Gară", "Easybox Mall"],
  gls_locker: ["GLS Locker Piața Victoriei", "GLS Locker Obor"],
};

function Field(props: {
  label: string;
  name: string;
  autoComplete: string;
  type?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{props.label}</span>
      <input
        name={props.name}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        {...(props.inputMode ? { inputMode: props.inputMode } : {})}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className="mt-1 h-12 w-full rounded-lg border bg-background px-3 text-base outline-hidden focus:border-foreground"
      />
    </label>
  );
}

function Step({ n, title, done, open, summary, onEdit, children }: { n: number; title: string; done: boolean; open: boolean; summary: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className="rounded-xl border">
      {open ? (
        <div className="p-4">
          <h2 className="mb-3 flex items-center gap-2 font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-xs text-background">{n}</span>{title}</h2>
          {children}
        </div>
      ) : (
        <button type="button" onClick={onEdit} disabled={!done} className="grid min-h-14 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-4 text-left disabled:opacity-50">
          <span className={`grid h-7 w-7 place-items-center rounded-full text-xs ${done ? "bg-success text-white" : "bg-muted"}`}>{done ? <Check className="h-4 w-4" /> : n}</span>
          <span className="min-w-0"><span className="block font-bold">{title}</span>{done && <span className="block truncate text-xs text-muted-foreground">{summary}</span>}</span>
          {done && <span className="text-sm font-semibold underline">Modifică</span>}
        </button>
      )}
    </section>
  );
}

export function CheckoutScreen() {
  const { go, clear } = useStore();
  const [step, setStep] = useState(1);
  const [type, setType] = useState<"pf" | "pj">("pj");
  const [f, setF] = useState({ given: "", family: "", email: "", tel: "", company: "", cui: "", regCom: "", address: "", city: "", county: "", postal: "" });
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const [ship, setShip] = useState<ShipMethod | null>(null);
  const [locker, setLocker] = useState<string | null>(null);
  const [pay, setPay] = useState<PayMethod | null>(null);
  const [openSum, setOpenSum] = useState(false);
  const [openPaySum, setOpenPaySum] = useState(false);
  const [busy, setBusy] = useState(false);
  const t = useTotals({ ship, pay, buyer: type });

  const anaf = () => setF((p) => ({ ...p, company: "Construct Activ SRL", regCom: "J13/1245/2015", address: p.address || "Str. Mircea cel Bătrân nr. 12", city: p.city || "București", county: p.county || "București" }));
  const shipInfo = t.ships.find((o) => o.id === ship);
  const isLocker = !!shipInfo?.locker;
  const payInfo = (id: PayMethod) => t.pays.find((p) => p.id === id)!;
  // A choice that stops being allowed (locker, COD limit, buyer type) is cleared at once.
  if (pay && !payInfo(pay).available) setPay(null);
  if (shipInfo && !shipInfo.available) setShip(null);
  const deliveryText = `${leadDaysText(t.lead)} · estimat ${formatDate(t.date)}`;

  const place = () => {
    if (busy) return;
    setBusy(true);
    sessionStorage.setItem("so-proto-order", JSON.stringify({
      grand: t.grand, count: t.count, delivery: deliveryText,
      ship: isLocker ? `${shipInfo?.label ?? ""}${locker ? ` · ${locker}` : ""}` : shipInfo?.label ?? "",
      shipCost: t.shipping, pay: pay === "ramburs" ? "Plată la livrare (ramburs)" : pay === "card" ? "Card online" : "Ordin de plată în avans",
      lines: t.priced.map((l) => ({ name: l.name, code: l.code, size: l.size, qty: l.qty })),
    }));
    window.setTimeout(() => {
      clear();
      go("confirmare");
    }, 1200);
  };

  const payOpt = (id: PayMethod, title: string, note: ReactNode, disabled = false) => (
    <label key={id} className={`flex min-h-14 items-start gap-3 rounded-lg border p-3 ${pay === id ? "border-foreground bg-muted" : ""} ${disabled ? "opacity-60" : ""}`}>
      <input type="radio" name="pay" className="mt-1 h-5 w-5 accent-foreground" disabled={disabled} checked={pay === id} onChange={() => setPay(id)} />
      <span className="text-sm"><span className="block font-semibold">{title}</span><span className="block text-muted-foreground">{note}</span></span>
    </label>
  );

  return (
    <main className="space-y-3 px-4 pb-48 pt-3">
      <div className="rounded-xl bg-muted">
        <div className="flex items-center gap-2 p-2 pl-3">
          <button type="button" onClick={() => setOpenSum((v) => !v)} aria-expanded={openSum} className="flex h-11 min-w-0 flex-1 items-center gap-1 text-left text-sm">
            <span className="min-w-0 leading-tight"><span className="block font-bold">Total {formatLei(t.grand)}{t.shipping === null ? " (fără transport)" : ""}</span><span className="block">{t.count} {t.count === 1 ? "produs" : "produse"}</span></span><ChevronDown className={`h-4 w-4 shrink-0 ${openSum ? "rotate-180" : ""}`} />
          </button>
          <VatToggle />
        </div>
        {openSum && (
          <div className="space-y-3 border-t p-3">
            <ul className="space-y-1 text-sm">{t.priced.map((l) => <li key={l.id} className="flex justify-between gap-2"><span className="truncate">{l.qty} × {l.name}{l.size ? ` (${l.size})` : ""}</span></li>)}</ul>
            <Summary t={t} />
          </div>
        )}
      </div>

      <Step n={1} title="Date de facturare" done={step > 1} open={step === 1} onEdit={() => setStep(1)} summary={type === "pj" ? f.company || f.cui : `${f.given} ${f.family}`}>
        <div className="mb-3 grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-sm font-semibold">
          {(["pj", "pf"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={type === v} onClick={() => setType(v)} className={`h-11 rounded-full ${type === v ? "bg-foreground text-background" : ""}`}>{v === "pj" ? "Firmă" : "Persoană fizică"}</button>
          ))}
        </div>
        <p className="mb-3 flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-sm font-semibold text-success"><CheckCircle2 className="h-4 w-4 shrink-0" />Comanzi fără cont, doar cu datele de livrare.</p>
        <div className="space-y-3">
          {type === "pj" && (
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
                <Field label="CUI" name="cui" autoComplete="off" value={f.cui} onChange={set("cui")} />
                <button type="button" onClick={anaf} className="h-12 rounded-lg border-2 border-foreground px-3 text-sm font-bold">Preia date ANAF</button>
              </div>
              <Field label="Denumire firmă" name="organization" autoComplete="organization" value={f.company} onChange={set("company")} />
              <Field label="Nr. Reg. Com." name="regcom" autoComplete="off" value={f.regCom} onChange={set("regCom")} />
            </>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Field label="Prenume" name="given-name" autoComplete="given-name" value={f.given} onChange={set("given")} />
            <Field label="Nume" name="family-name" autoComplete="family-name" value={f.family} onChange={set("family")} />
          </div>
          <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set("email")} />
          <Field label="Telefon" name="tel" type="tel" inputMode="tel" autoComplete="tel" value={f.tel} onChange={set("tel")} />
          <Field label="Adresă" name="address" autoComplete="street-address" value={f.address} onChange={set("address")} />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Localitate" name="city" autoComplete="address-level2" value={f.city} onChange={set("city")} />
            <Field label="Județ" name="county" autoComplete="address-level1" value={f.county} onChange={set("county")} />
          </div>
          <Field label="Cod poștal" name="postal" inputMode="numeric" autoComplete="postal-code" value={f.postal} onChange={set("postal")} />
          <button type="button" onClick={() => setStep(2)} className="h-12 w-full rounded-xl bg-foreground font-bold text-background">Continuă spre livrare</button>
        </div>
      </Step>

      <Step n={2} title="Livrare" done={step > 2} open={step === 2} onEdit={() => setStep(2)} summary={isLocker ? locker ?? shipInfo?.label ?? "" : ship === "gls" ? `Curier GLS la ${f.address || "adresa de facturare"}` : ""}>
        <div className="space-y-2">
          {t.ships.map((o) => (
            <label key={o.id} className={`flex min-h-14 items-start gap-3 rounded-lg border p-3 ${ship === o.id ? "border-foreground bg-muted" : ""} ${o.available ? "" : "opacity-60"}`}>
              <input type="radio" name="ship" className="mt-1 h-5 w-5 accent-foreground" disabled={!o.available} checked={ship === o.id} onChange={() => { setShip(o.id); setLocker(null); }} />
              <span className="min-w-0 flex-1 text-sm">
                <span className="flex justify-between font-semibold"><span>{o.label}</span><span>{o.cost === 0 ? "gratuit" : `de la ${formatLei(o.cost)}`}</span></span>
                <span className="block text-muted-foreground">{o.reason ?? deliveryText}</span>
                {o.locker && COMMERCE.cod.lockerAllowed === false && <span className="block text-muted-foreground">Fără plată la livrare</span>}
              </span>
            </label>
          ))}
          {ship && isLocker && (
            <fieldset className="space-y-1 rounded-lg bg-muted p-3">
              <legend className="text-sm font-semibold">Alege lockerul</legend>
              {(LOCKERS[ship] ?? []).map((l) => (
                <label key={l} className="flex min-h-11 items-center gap-2 text-sm"><input type="radio" name="locker" className="h-5 w-5 accent-foreground" checked={locker === l} onChange={() => setLocker(l)} />{l}</label>
              ))}
              {locker && <p className="flex items-center gap-1 text-sm font-semibold text-success"><Check className="h-4 w-4" /> Locker verificat: disponibil</p>}
            </fieldset>
          )}
          <p className="text-xs text-muted-foreground">Adresa scrisă la pasul 1 rămâne și se folosește pentru facturare.</p>
          <button type="button" disabled={ship === null || (isLocker && !locker)} onClick={() => setStep(3)} className="h-12 w-full rounded-xl bg-foreground font-bold text-background disabled:opacity-40">Continuă spre plată</button>
        </div>
      </Step>

      <Step n={3} title="Plată" done={false} open={step === 3} onEdit={() => setStep(3)} summary="">
        <div className="space-y-2">
          {payOpt("ramburs", "Plată la livrare (ramburs)", payInfo("ramburs").reason ?? `Taxă plată la livrare ${formatLei(COMMERCE.cod.feeWithVat)}. Pentru comenzi de până la ${formatLei(COMMERCE.cod.limitWithVat)}.`, !payInfo("ramburs").available)}
          {payOpt("card", "Card online", "Plătești cu cardul la finalizarea comenzii")}
          {payOpt("op", "Ordin de plată (OP) în avans – firme", payInfo("op").reason ?? `Reducere ${Math.round(COMMERCE.opDiscount * 100)}% la plata prin OP în avans`, !payInfo("op").available)}
        </div>
      </Step>

      {step === 3 && (
        <div className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] border-t bg-background p-3 shadow-[0_-8px_24px_-12px_oklch(0_0_0/0.25)]">
          <button type="button" onClick={() => setOpenPaySum((v) => !v)} aria-expanded={openPaySum} className="flex h-11 w-full items-center justify-between gap-2 text-left">
            <span className="font-bold">Total de plată {formatLei(t.grand)}{t.shipping === null ? " (fără transport)" : ""}</span>
            <span className="flex shrink-0 items-center gap-1 text-sm font-semibold underline">Detalii <ChevronDown className={`h-4 w-4 ${openPaySum ? "rotate-180" : ""}`} /></span>
          </button>
          {openPaySum && <div className="max-h-[40vh] overflow-y-auto border-t pt-2"><Summary t={t} /></div>}
          <button type="button" disabled={!pay || busy} onClick={place} className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-primary-foreground disabled:opacity-60">
            {busy ? <><Loader2 className="h-5 w-5 animate-spin" /> Se procesează…</> : pay ? `Plasează comanda · ${formatLei(t.grand)}` : "Alege metoda de plată"}
          </button>
        </div>
      )}
    </main>
  );
}
