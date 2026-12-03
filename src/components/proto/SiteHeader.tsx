import { useState, type FormEvent } from "react";
import { Menu, Phone, RotateCcw, Search, ShoppingCart, Truck, User, Wallet, X } from "lucide-react";
import products from "@/data/products.json";
import { BLOG_URL, MENU, PHONE, img } from "@/data/fw65";
import { exactCode, searchItems } from "@/lib/catalog";
import { useStore, useTotals } from "./store";
import { Sheet, VatToggle } from "./ui";

type Hit = { code: string; name: string; url: string; internal?: boolean };
const SEARCHABLE: Hit[] = [
  { code: "FW65", name: "Bocanci Steelite™ Taskforce S3 HRO", url: "#/produs/fw65", internal: true },
  ...(products as { code: string; name: string; sourceUrl: string }[])
    .filter((p) => p.code !== "FW65")
    .map((p) => ({ code: p.code, name: p.name, url: p.sourceUrl })),
];
const tel = PHONE.replace(/\s/g, "");

function Badge() {
  return <span className="rounded bg-todo px-1.5 py-0.5 text-[10px] font-bold uppercase text-todo-foreground">Prototip</span>;
}

export function SiteHeader() {
  const { go } = useStore();
  const { count } = useTotals();
  const [menu, setMenu] = useState(false);
  const [account, setAccount] = useState(false);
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
          <div className="ml-auto"><VatToggle /></div>
          <button type="button" onClick={() => setAccount(true)} aria-label="Cont" className="grid h-11 w-11 shrink-0 place-items-center rounded-full">
            <User className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go("cos")} aria-label={`Coș, ${count} produse`} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">{count}</span>
            )}
          </button>
        </div>
        <SearchBox />
      </header>
      <GuaranteeBar />

      <Sheet open={menu} onClose={() => setMenu(false)} title="Meniu">
        <p className="mb-2"><Badge /></p>
        <ul className="divide-y">
          {MENU.map((m) => (
            <li key={m.label}>
              <a href={m.url} onClick={() => setMenu(false)} className="flex h-12 items-center font-semibold">{m.label}</a>
            </li>
          ))}
          <li><a href={BLOG_URL} className="flex h-12 items-center font-semibold">Blog</a></li>
        </ul>
      </Sheet>
      <Sheet open={account} onClose={() => setAccount(false)} title="Cont">
        <p className="text-sm"><Badge /> Contul nu face parte din prototip. Comanda se poate plasa fără cont.</p>
      </Sheet>
    </>
  );
}

function SearchBox() {
  const { query, setQuery, go } = useStore();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const hits = searchItems(SEARCHABLE, query);

  const openHit = (h: Hit) => {
    setOpen(false);
    if (h.internal) go("produs");
    else window.location.href = h.url;
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const exact = exactCode(SEARCHABLE, query);
    if (exact) return openHit(exact);
    setSubmitted(true);
    setOpen(true);
  };
  const runSuggestion = (q: string) => {
    setQuery(q);
    setSubmitted(true);
    setOpen(true);
  };
  const show = open && query.trim().length > 0 && (submitted || query.trim().length >= 2);

  return (
    <div className="relative px-3 pb-3">
      <form role="search" onSubmit={onSubmit} className="flex h-11 items-center gap-2 rounded-lg bg-white px-3 text-foreground">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          enterKeyHint="search"
          aria-label="Caută"
          placeholder="Caută după produs, cod sau clasă (ex. S3, FW65)"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSubmitted(false); setOpen(true); }}
          onFocus={() => setOpen(true)}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-xs placeholder:text-muted-foreground"
        />
        {query && (
          <button type="button" aria-label="Șterge căutarea" onClick={() => { setQuery(""); setOpen(false); }} className="grid h-9 w-9 place-items-center">
            <X className="h-4 w-4" />
          </button>
        )}
      </form>
      {show && (
        <div className="absolute inset-x-3 top-12 z-40 rounded-xl border bg-background p-3 text-foreground shadow-xl">
          <div className="mb-2 flex items-center justify-between"><Badge /><button type="button" onClick={() => setOpen(false)} className="h-9 px-2 text-sm underline">Închide</button></div>
          {hits.length > 0 ? (
            <ul className="divide-y">
              {hits.map((h) => (
                <li key={h.code}>
                  <button type="button" onClick={() => openHit(h)} className="flex min-h-12 w-full items-center gap-2 py-1 text-left text-sm">
                    <span className="w-16 shrink-0 font-bold">{h.code}</span><span className="line-clamp-2 min-w-0">{h.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-3 text-sm">
              <p className="font-semibold">Nu am găsit „{query.trim()}”.</p>
              <div>
                <p className="text-muted-foreground">Încearcă:</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  <button type="button" onClick={() => runSuggestion("bocanci S3")} className="h-10 rounded-full border px-3 font-medium">bocanci S3</button>
                  {MENU.map((m) => (
                    <a key={m.label} href={m.url} onClick={() => setOpen(false)} className="flex h-10 items-center rounded-full border px-3 font-medium">{m.label}</a>
                  ))}
                </div>
              </div>
              <a href={`tel:${tel}`} className="flex h-11 items-center gap-2 font-bold"><Phone className="h-4 w-4" /> Sună gratuit: {PHONE}</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function GuaranteeBar() {
  const items = [
    { icon: RotateCcw, text: "Retur în 30 de zile" },
    { icon: Wallet, text: "Plata la livrare" },
    { icon: Truck, text: "Transport gratuit peste 2.000 lei + TVA" },
    { icon: Phone, text: `${PHONE}, apel gratuit`, href: `tel:${tel}` },
  ];
  return (
    <ul aria-label="Garanții" className="flex gap-4 overflow-x-auto whitespace-nowrap border-b bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground [scrollbar-width:none]">
      {items.map(({ icon: Icon, text, href }) => (
        <li key={text} className="flex shrink-0 items-center gap-1.5">
          <Icon className="h-4 w-4" />
          {href ? <a href={href} className="underline-offset-2 hover:underline">{text}</a> : text}
        </li>
      ))}
    </ul>
  );
}

export function AudienceDialog() {
  const { audienceChosen, chooseAudience, screen } = useStore();
  if (audienceChosen || !["acasa", "produs", "incaltaminte"].includes(screen)) return null;
  return (
    <Sheet open onClose={() => chooseAudience()} title="Cumperi pentru firmă sau pentru tine?">
      <div className="grid gap-2">
        <button type="button" onClick={() => chooseAudience("fara")} className="min-h-14 rounded-xl bg-foreground px-4 text-left font-bold text-background">
          Pentru firmă<span className="block text-xs font-normal opacity-80">Prețuri fără TVA</span>
        </button>
        <button type="button" onClick={() => chooseAudience("cu")} className="min-h-14 rounded-xl border-2 border-foreground px-4 text-left font-bold">
          Pentru mine<span className="block text-xs font-normal text-muted-foreground">Prețuri cu TVA</span>
        </button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Poți schimba oricând din comutatorul TVA din header.</p>
    </Sheet>
  );
}
