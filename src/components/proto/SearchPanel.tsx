import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUpLeft, ChevronRight, Clock, FolderOpen, Info, Loader2, Phone, Search, TrendingUp, X } from "lucide-react";
import { PHONE } from "@/data/fw65";
import { DISCOVERY, accessoryPrice } from "@/data/discovery";
import { searchHash } from "@/lib/catalog";
import { cardPrice } from "@/lib/commerce";
import { POPULAR, highlight, search, suggest, type DiscoveryItem } from "@/lib/discovery";
import { formatLei } from "@/lib/pricing";
import { ALL_FOOTWEAR } from "./Cards";
import { useStore } from "./store";
import { useOverlayBack } from "./useOverlayBack";

const RECENT_KEY = "so-proto-recent-search";
const tel = PHONE.replace(/\s/g, "");
const CATEGORIES = [
  { label: "Încălțăminte de protecție", href: "#/incaltaminte" },
  { label: "Îmbrăcăminte de lucru", href: "https://www.safetyone.ro/imbracaminte.html" },
  { label: "Mănuși de protecție", href: "https://www.safetyone.ro/produse/manusi-de-protectie" },
  { label: "Protecție personală", href: "https://www.safetyone.ro/protectie-personala.html" },
];

export function readRecent(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}
export function saveRecent(q: string) {
  const t = q.trim();
  if (!t) return;
  const next = [t, ...readRecent().filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 5);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}

/** Goes to an in-app hash or an outside page. The hash is set before overlays close. */
export function openHref(href: string) {
  if (href.startsWith("#")) window.location.hash = href.slice(1);
  else window.location.href = href;
}

export function SearchBox() {
  const { query, setQuery } = useStore();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState(query);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useOverlayBack(open, () => setOpen(false));

  useEffect(() => setTerm(query), [query]);
  useEffect(() => {
    if (!open) return;
    setRecent(readRecent());
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  // Short simulated wait so the loading state is visible, as with a real search service.
  const [shown, setShown] = useState(term);
  useEffect(() => {
    if (term === shown) return;
    setLoading(true);
    const t = setTimeout(() => { setShown(term); setLoading(false); setActive(-1); }, 180);
    return () => clearTimeout(t);
  }, [term, shown]);

  const res = useMemo(() => search(DISCOVERY, shown), [shown]);
  const sugg = useMemo(() => suggest(DISCOVERY, shown), [shown]);
  const hasTerm = shown.trim().length > 0;

  const run = (q: string) => {
    const t = q.trim();
    if (!t) return;
    saveRecent(t);
    setQuery(t);
    const r = search(DISCOVERY, t);
    if (r.exact) return pick(r.exact);
    openHref(searchHash(t));
    setOpen(false);
    input.current?.blur();
  };
  const pick = (p: DiscoveryItem) => {
    openHref(p.internal ? "#/produs/fw65" : p.url);
    setOpen(false);
    input.current?.blur();
  };
  const go = (href: string) => {
    openHref(href);
    setOpen(false);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const el = active >= 0 ? panel.current?.querySelectorAll<HTMLElement>("[data-opt]")[active] : null;
    if (el) return el.click();
    run(term);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); input.current?.blur(); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = panel.current?.querySelectorAll("[data-opt]").length ?? 0;
    if (!n) return;
    setActive((a) => (e.key === "ArrowDown" ? (a + 1) % n : (a - 1 + n) % n));
  };
  useEffect(() => {
    panel.current?.querySelectorAll<HTMLElement>("[data-opt]")[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  let i = -1;
  const opt = () => {
    i += 1;
    return { "data-opt": "", id: `so-opt-${i}`, role: "option", "aria-selected": active === i, className: active === i ? "bg-muted" : "" } as const;
  };

  return (
    <div className="px-3 pb-3">
      <form role="search" onSubmit={onSubmit} className={`flex h-11 items-center gap-2 rounded-lg bg-white px-3 text-foreground ${open ? "ring-2 ring-primary" : ""}`}>
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          ref={input}
          type="search"
          enterKeyHint="search"
          aria-label="Caută"
          role="combobox"
          aria-expanded={open}
          aria-controls="so-search-panel"
          aria-activedescendant={active >= 0 ? `so-opt-${active}` : undefined}
          autoComplete="off"
          placeholder="Caută produs, cod sau clasă de protecție"
          value={term}
          onChange={(e) => { setTerm(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-sm placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        {term && (
          <button type="button" aria-label="Șterge termenul" onClick={() => { setTerm(""); setShown(""); input.current?.focus(); }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground">
            <X className="h-4 w-4" />
          </button>
        )}
        {open && (
          <button type="button" onClick={() => { setOpen(false); setTerm(query); }} className="h-9 shrink-0 pl-1 text-sm font-semibold text-foreground">
            Renunță
          </button>
        )}
      </form>

      {open && (
        <div id="so-search-panel" ref={panel} role="listbox" aria-label="Rezultate căutare" className="absolute inset-x-0 top-full flex h-[calc(100dvh-7.5rem)] flex-col bg-background text-foreground shadow-xl">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-28">
            {loading && (
              <p className="flex items-center gap-2 pt-3 text-sm text-muted-foreground" role="status"><Loader2 className="h-4 w-4 animate-spin" /> Se caută…</p>
            )}

            {!hasTerm && (
              <>
                {recent.length > 0 && (
                  <Section title="Căutări recente" action={<button type="button" onClick={() => { localStorage.removeItem(RECENT_KEY); setRecent([]); }} className="h-8 text-xs font-semibold underline">Șterge istoricul</button>}>
                    {recent.map((r) => (
                      <Row key={r} {...opt()} onClick={() => run(r)} icon={<Clock className="h-4 w-4" />}>{r}</Row>
                    ))}
                  </Section>
                )}
                <Section title="Căutări populare">
                  <div className="flex flex-wrap gap-2 pt-1">
                    {POPULAR.map((p) => (
                      <button key={p} type="button" {...opt()} onClick={() => run(p)} className="flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-medium">
                        <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" /> {p}
                      </button>
                    ))}
                  </div>
                </Section>
                <Section title="Categorii">
                  {CATEGORIES.map((c) => (
                    <Row key={c.label} {...opt()} onClick={() => go(c.href)} icon={<FolderOpen className="h-4 w-4" />} end={<ChevronRight className="h-4 w-4" />}>{c.label}</Row>
                  ))}
                </Section>
              </>
            )}

            {hasTerm && !loading && (
              <>
                {res.corrected && (
                  <p className="pt-3 text-sm">Afișăm rezultate pentru <strong>„{res.corrected}”</strong>.</p>
                )}
                {sugg.length > 0 && (
                  <Section title="Sugestii de căutare">
                    {sugg.map((s) => (
                      <Row key={s} {...opt()} onClick={() => run(s)} icon={<Search className="h-4 w-4" />}
                        end={<button type="button" tabIndex={-1} aria-label={`Completează cu ${s}`} onClick={(e) => { e.stopPropagation(); setTerm(s + " "); input.current?.focus(); }} className="grid h-9 w-9 place-items-center"><ArrowUpLeft className="h-4 w-4" /></button>}>
                        {highlight(s, shown).map((p, k) => <span key={k} className={p.match ? "" : "font-bold"}>{p.text}</span>)}
                      </Row>
                    ))}
                  </Section>
                )}
                {res.categories.length > 0 && (
                  <Section title="Categorii">
                    {res.categories.map((c) => (
                      <Row key={c.label} {...opt()} onClick={() => go(c.href)} icon={<FolderOpen className="h-4 w-4" />} end={<ChevronRight className="h-4 w-4" />}>{c.label}</Row>
                    ))}
                  </Section>
                )}
                {res.info.length > 0 && (
                  <Section title="Informații utile">
                    {res.info.map((c) => (
                      <Row key={c.label} {...opt()} onClick={() => go(c.href)} icon={<Info className="h-4 w-4" />} end={<ChevronRight className="h-4 w-4" />}>{c.label}</Row>
                    ))}
                  </Section>
                )}
                {res.products.length > 0 && (
                  <Section title="Produse relevante">
                    <ul className="divide-y">
                      {res.products.slice(0, 4).map((p) => (
                        <li key={p.code}><ProductRow item={p} {...opt()} onClick={() => pick(p)} /></li>
                      ))}
                    </ul>
                  </Section>
                )}
                {!res.products.length && !res.info.length && (
                  <div className="pt-5">
                    <p className="font-bold">Nu am găsit produse pentru „{shown.trim()}”.</p>
                    <p className="mt-1 text-sm text-muted-foreground">Încearcă un alt termen sau cere ajutorul unui consultant.</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {POPULAR.slice(0, 4).map((p) => (
                        <button key={p} type="button" {...opt()} onClick={() => run(p)} className="h-10 rounded-full border px-3 text-sm font-medium">{p}</button>
                      ))}
                    </div>
                    <a href={`tel:${tel}`} className="mt-3 flex h-11 items-center gap-2 font-bold"><Phone className="h-4 w-4" /> Sună gratuit: {PHONE}</a>
                  </div>
                )}
              </>
            )}
          </div>
          {hasTerm && !loading && res.products.length > 0 && (
            <div className="border-t bg-background p-3">
              <button type="button" onClick={() => run(shown)} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-bold text-primary-foreground">
                Vezi toate rezultatele ({res.products.length}) <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border-b pb-2 pt-4 last:border-b-0">
      <div className="flex h-8 items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Row({ icon, end, children, className = "", ...rest }: { icon: React.ReactNode; end?: React.ReactNode; children: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} tabIndex={-1} className={`-mx-2 grid min-h-11 cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-2 text-[15px] ${className}`}>
      <span className="text-muted-foreground">{icon}</span>
      <span className="truncate">{children}</span>
      <span className="text-muted-foreground">{end}</span>
    </div>
  );
}

function ProductRow({ item, className = "", ...rest }: { item: DiscoveryItem; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  const { vat } = useStore();
  const card = ALL_FOOTWEAR.find((c) => c.code === item.code);
  const acc = accessoryPrice(item.code);
  const p = card ? cardPrice(card, vat) : null;
  const vatLabel = vat === "cu" ? "cu TVA" : "fără TVA";
  return (
    <div {...rest} tabIndex={-1} className={`-mx-2 grid cursor-pointer grid-cols-[64px_minmax(0,1fr)] gap-3 rounded-lg px-2 py-2.5 ${className}`}>
      <img src={item.image} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-lg border bg-white object-contain" />
      <div className="min-w-0">
        <p className="line-clamp-2 text-sm font-semibold leading-snug">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.code}{item.cls ? ` · ${item.cls}` : ""}</p>
        {p ? (
          <>
            <p className="mt-0.5 text-base font-extrabold leading-tight">{formatLei(p.unit)} <span className="text-xs font-normal text-muted-foreground">/ buc. {vatLabel}</span></p>
            <p className="text-xs text-muted-foreground">de la {p.bulkMin} buc.: {formatLei(p.bulk)}</p>
          </>
        ) : acc ? (
          <p className="mt-0.5 text-base font-extrabold leading-tight">{formatLei(vat === "cu" ? acc.withVat : acc.withoutVat)} <span className="text-xs font-normal text-muted-foreground">/ buc. {vatLabel}</span></p>
        ) : (
          <p className="mt-0.5 text-xs font-semibold text-muted-foreground">Vezi prețul și disponibilitatea</p>
        )}
      </div>
    </div>
  );
}
