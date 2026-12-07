import { useEffect, useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, FileText, Menu, Phone, ShoppingCart, User } from "lucide-react";
import { BLOG_URL, FW65, MENU, PHONE, img } from "@/data/fw65";
import { ALL_FOOTWEAR } from "./Cards";
import { labelOf } from "./CategoryScreen";
import { SearchBox } from "./SearchPanel";
import { useStore, useTotals } from "./store";
import { Sheet } from "./ui";
import { useOverlayBack } from "./useOverlayBack";

const tel = PHONE.replace(/\s/g, "");
/** Footwear subcategories: the site's third category level, with the number of products in the prototype list. */
const FOOTWEAR_TYPES = [...new Set(ALL_FOOTWEAR.map((i) => i.type))]
  .map((t) => ({ type: t, n: ALL_FOOTWEAR.filter((i) => i.type === t).length }))
  .sort((a, b) => b.n - a.n);

export function SiteHeader() {
  const { go, vat, hash } = useStore();
  const { count } = useTotals();
  const [menu, setMenu] = useState(false);
  const [level, setLevel] = useState<string | null>(null);
  const [account, setAccount] = useState(false);
  const [vatOpen, setVatOpen] = useState(false);
  const closeMenu = () => { setMenu(false); setLevel(null); };
  useOverlayBack(menu, closeMenu);
  // Links inside the menu change the hash; the menu closes after that, so Back history stays right.
  useEffect(() => closeMenu(), [hash]);
  useOverlayBack(account, () => setAccount(false));
  useOverlayBack(vatOpen, () => setVatOpen(false));
  return (
    <>
      <header className="sticky top-0 z-30 bg-ink text-white">
        <div className="flex h-16 items-center gap-1 px-2">
          <button type="button" onClick={() => setMenu(true)} aria-label="Meniu" className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
            <Menu className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => go("acasa")} aria-label="SafetyOne, acasă" className="shrink-0">
            <img src={img("logo.png")} alt="SafetyOne" width={44} height={44} className="h-11 w-11 rounded-md" />
          </button>
          <button type="button" onClick={() => setVatOpen(true)} aria-label={`Prețuri ${vat === "fara" ? "fără TVA" : "cu TVA"}, schimbă`} className="ml-auto flex h-11 shrink-0 items-center">
            <span className="flex h-8 items-center gap-1 rounded-full border border-white/30 px-3 text-xs font-semibold">
              {vat === "fara" ? "fără TVA" : "cu TVA"} <ChevronDown className="h-3.5 w-3.5" />
            </span>
          </button>
          <a href="https://www.safetyone.ro/login" aria-label="Contul meu" className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
            <User className="h-5 w-5" />
          </a>
          <button type="button" onClick={() => go("cos")} aria-label={`Coș, ${count} ${count === 1 ? "produs" : "produse"}`} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">{count}</span>
            )}
          </button>
        </div>
        <SearchBox />
      </header>
      <GuaranteeBar />

      <Sheet open={menu} onClose={closeMenu} title={level ?? "Meniu"}>
        {level === "Încălțăminte" ? (
          <div>
            <button type="button" onClick={() => setLevel(null)} className="-mt-1 mb-1 flex h-11 items-center gap-1 text-sm font-semibold text-muted-foreground">
              <ChevronLeft className="h-4 w-4" /> Înapoi la meniu
            </button>
            <ul className="divide-y">
              <li>
                <a href="#/incaltaminte" onClick={() => sessionStorage.removeItem("so-proto-list:incaltaminte")} className="flex h-12 items-center justify-between font-bold">
                  Toată încălțămintea <span className="text-sm font-normal text-muted-foreground">{ALL_FOOTWEAR.length}</span>
                </a>
              </li>
              {FOOTWEAR_TYPES.map((t) => (
                <li key={t.type}>
                  <a href={`#/incaltaminte?tip=${encodeURIComponent(t.type)}`} onClick={() => sessionStorage.removeItem("so-proto-list:incaltaminte")} className="flex h-12 items-center justify-between">
                    {labelOf("type", t.type)} <span className="text-sm text-muted-foreground">{t.n}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <ul className="divide-y">
              {MENU.map((m) =>
                m.label === "Încălțăminte" ? (
                  <li key={m.label}>
                    <button type="button" onClick={() => setLevel(m.label)} className="flex h-12 w-full items-center justify-between font-semibold">
                      {m.label} <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </button>
                  </li>
                ) : (
                  <li key={m.label}>
                    <a href={m.url} className="flex h-12 items-center font-semibold">{m.label}</a>
                  </li>
                ),
              )}
              <li><a href={BLOG_URL} className="flex h-12 items-center font-semibold">Blog și ghiduri</a></li>
              <li><button type="button" onClick={() => { closeMenu(); setAccount(true); }} className="flex h-12 w-full items-center gap-2 font-semibold"><User className="h-5 w-5" /> Contul meu</button></li>
            </ul>
            <div className="mt-4 rounded-2xl bg-muted p-4">
              <p className="text-sm font-bold">Ai nevoie de ajutor la alegere?</p>
              <a href={`tel:${tel}`} className="mt-2 flex h-11 items-center gap-2 font-bold"><Phone className="h-4 w-4" /> {PHONE} · apel gratuit</a>
              <a href={FW65.offerUrl} className="flex h-11 items-center gap-2 text-sm font-semibold"><FileText className="h-4 w-4" /> Solicită ofertă pentru firmă</a>
            </div>
          </>
        )}
      </Sheet>
      <Sheet open={account} onClose={() => setAccount(false)} title="Cont">
        <p className="text-sm">Poți comanda și fără cont: completezi datele o singură dată, la finalizarea comenzii.</p>
      </Sheet>
      <Sheet open={vatOpen} onClose={() => setVatOpen(false)} title="Afișare prețuri">
        <VatChoice onDone={() => setVatOpen(false)} />
      </Sheet>
    </>
  );
}

export function GuaranteeBar() {
  const items = ["Retur 30 de zile", "Plata la livrare"];
  return (
    <ul aria-label="Garanții" className="flex flex-wrap justify-center gap-x-3 gap-y-0.5 whitespace-nowrap border-b bg-primary/15 px-2 py-1.5 text-[11px] font-semibold">
      {items.map((t) => (
        <li key={t} className="flex shrink-0 items-center gap-1"><Check className="h-3.5 w-3.5 text-success" />{t}</li>
      ))}
      <li className="flex shrink-0 items-center gap-1"><Check className="h-3.5 w-3.5 text-success" /><a href={`tel:${tel}`}>{PHONE} gratuit</a></li>
    </ul>
  );
}

function VatChoice({ onDone }: { onDone?: () => void }) {
  const { setVat, vat } = useStore();
  const pick = (v: "fara" | "cu") => { setVat(v); onDone?.(); };
  return (
    <div className="grid gap-2">
      {(["cu", "fara"] as const).map((v) => (
        <button key={v} type="button" aria-pressed={vat === v} onClick={() => pick(v)} className={`flex min-h-14 items-center justify-between rounded-xl border-2 border-foreground px-4 font-bold ${vat === v ? "bg-foreground text-background" : ""}`}>
          {v === "cu" ? "Cu TVA" : "Fără TVA"} {vat === v && <Check className="h-5 w-5" />}
        </button>
      ))}
      <p className="mt-1 text-xs text-muted-foreground">Schimbă doar afișarea prețurilor. Factura pe firmă sau pe persoană fizică o alegi la finalizarea comenzii.</p>
    </div>
  );
}
