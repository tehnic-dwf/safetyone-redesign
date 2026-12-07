import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ACCESSORIES, FW65 } from "@/data/fw65";
import { addWorkingDays, computeOrder, type BuyerType, type CartLine, type CatalogProduct, type PayMethod, type ShipMethod, type VatMode } from "@/lib/commerce";

import { hashQuery, hashToScreen, screenToHash, type Screen } from "@/lib/catalog";
export type { Screen, CartLine, PayMethod, ShipMethod };

type Store = {
  vat: VatMode;
  setVat: (v: VatMode) => void;
  lines: CartLine[];
  add: (code: string, qty: number, size?: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  screen: Screen;
  go: (s: Screen) => void;
  query: string;
  setQuery: (q: string) => void;
  /** Product codes opened in this browser, newest first (only FW65 has a page in the prototype). */
  viewed: string[];
  /** Current location hash, so screens can remount when only its parameters change. */
  hash: string;
};

const Ctx = createContext<Store | null>(null);
// The VAT display preference and the cart are stored apart; neither is a cookie nor tied to consent.
const VAT_KEY = "so-proto-vat";
const CART_KEY = "so-proto-cart";
const VIEWED_KEY = "so-proto-viewed";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [vat, setVat] = useState<VatMode>("cu");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [screen, setScreen] = useState<Screen>("acasa");
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const [viewed, setViewed] = useState<string[]>([]);
  const [hash, setHash] = useState("");

  useEffect(() => {
    try {
      const v = localStorage.getItem(VAT_KEY);
      if (v === "cu" || v === "fara") setVat(v);
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => CATALOG[l.code]));
      const vw = localStorage.getItem(VIEWED_KEY);
      if (vw) setViewed((JSON.parse(vw) as string[]).filter((c) => CATALOG[c]));
    } catch {
      /* ignore */
    }
    const sync = () => {
      const sc = hashToScreen(window.location.hash);
      setScreen(sc);
      setHash(window.location.hash);
      if (sc === "cautare") setQuery(hashQuery(window.location.hash));
      if (sc === "produs") setViewed((v) => [FW65.code, ...v.filter((c) => c !== FW65.code)].slice(0, 6));
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    setReady(true);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(VAT_KEY, vat);
  }, [vat, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(VIEWED_KEY, JSON.stringify(viewed));
  }, [viewed, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((code: string, qty: number, size?: string) => {
    setLines((prev) => {
      const id = size ? `${code}-${size}` : code;
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
      return [...prev, size ? { id, code, size, qty } : { id, code, qty }];
    });
  }, []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))),
    [],
  );
  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const go = useCallback((s: Screen) => {
    window.location.hash = screenToHash(s);
  }, []);

  const value = useMemo(
    () => ({ vat, setVat, lines, add, setQty, remove, clear, screen, go, query, setQuery, viewed, hash }),
    [vat, lines, add, setQty, remove, clear, screen, go, query, viewed, hash],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}

/** Products that can be in the prototype cart. */
export const CATALOG: Record<string, CatalogProduct> = {
  [FW65.code]: { code: FW65.code, name: FW65.name, image: FW65.images[0], tiers: FW65.tiers, variants: FW65.sizes },
  ...Object.fromEntries(
    ACCESSORIES.map((a) => [a.code, { code: a.code, name: a.name, image: a.image, tiers: [{ min: 1, label: "1 buc.", withVat: a.withVat, withoutVat: a.withoutVat }] }]),
  ),
};

export function useTotals(opts?: { ship?: ShipMethod | null; pay?: PayMethod | null; buyer?: BuyerType }) {
  const { lines } = useStore();
  const o = computeOrder({ lines, catalog: CATALOG, ship: opts?.ship ?? null, pay: opts?.pay ?? null, buyer: opts?.buyer ?? "pf" });
  return { ...o, priced: o.lines, date: addWorkingDays(new Date(), o.lead.max) };
}
export type Totals = ReturnType<typeof useTotals>;
