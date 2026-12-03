import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ACCESSORIES, FW65, OP_DISCOUNT, SHIPPING, type Stock } from "@/data/fw65";
import {
  addWorkingDays,
  deliveryDays,
  grandTotal,
  lineTotal,
  remainingToFree,
  round2,
  type VatMode,
} from "@/lib/pricing";

export type Screen = "produs" | "cos" | "checkout" | "confirmare";

export type CartLine = { id: string; code: string; size?: string; qty: number };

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
};

const Ctx = createContext<Store | null>(null);
const KEY = "so-proto";

const hashToScreen = (h: string): Screen =>
  h === "#/cos" ? "cos" : h === "#/checkout" ? "checkout" : h === "#/confirmare" ? "confirmare" : "produs";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [vat, setVat] = useState<VatMode>("fara");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [screen, setScreen] = useState<Screen>("produs");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as { vat?: VatMode; lines?: CartLine[] };
        if (s.vat) setVat(s.vat);
        if (s.lines) setLines(s.lines);
      }
    } catch {
      /* ignore */
    }
    const sync = () => {
      setScreen(hashToScreen(window.location.hash));
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    setReady(true);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (ready) sessionStorage.setItem(KEY, JSON.stringify({ vat, lines }));
  }, [vat, lines, ready]);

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
    window.location.hash = s === "produs" ? "#/" : `#/${s}`;
  }, []);

  const value = useMemo(
    () => ({ vat, setVat, lines, add, setQty, remove, clear, screen, go }),
    [vat, lines, add, setQty, remove, clear, screen, go],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}

export type PricedLine = CartLine & {
  name: string;
  image: string;
  unitWith: number;
  unitWithout: number;
  totalWith: number;
  totalWithout: number;
  stock: Stock;
};

export function priceLine(l: CartLine): PricedLine {
  if (l.code === FW65.code) {
    const w = lineTotal(FW65.tiers, l.qty, "cu");
    const wo = lineTotal(FW65.tiers, l.qty, "fara");
    const stock = FW65.sizes.find((s) => s.size === l.size)?.stock ?? "in_stoc";
    return { ...l, name: FW65.name, image: FW65.images[0], unitWith: w.unit, unitWithout: wo.unit, totalWith: w.total, totalWithout: wo.total, stock };
  }
  const a = ACCESSORIES.find((x) => x.code === l.code)!;
  return {
    ...l,
    name: a.name,
    image: a.image,
    unitWith: a.withVat,
    unitWithout: a.withoutVat,
    totalWith: round2(a.withVat * l.qty),
    totalWithout: round2(a.withoutVat * l.qty),
    stock: "in_stoc",
  };
}

export type ShipMethod = "easybox" | "gls";
export type PayMethod = "ramburs" | "card" | "op";

export function useTotals(opts?: { ship?: ShipMethod | null; pay?: PayMethod }) {
  const { lines } = useStore();
  const priced = lines.map(priceLine);
  const sumWithout = round2(priced.reduce((s, l) => s + l.totalWithout, 0));
  const sumWith = round2(priced.reduce((s, l) => s + l.totalWith, 0));
  const op = opts?.pay === "op";
  const factor = op ? 1 - OP_DISCOUNT : 1;
  const productsWithout = round2(sumWithout * factor);
  const productsWith = round2(sumWith * factor);
  const opDiscount = op ? round2(sumWith - productsWith) : 0;
  const remaining = remainingToFree(sumWithout, SHIPPING.freeFromWithoutVat);
  const free = remaining === 0 && lines.length > 0;
  // Shipping is unknown (null) until a delivery option is chosen in checkout.
  const ship = opts?.ship ?? null;
  const shipping: number | null = free ? 0 : ship === null ? null : ship === "easybox" ? SHIPPING.easyboxFrom : SHIPPING.courierFrom;
  const days = deliveryDays(priced.map((l) => l.stock));
  const date = addWorkingDays(new Date(), days);
  return {
    priced,
    count: priced.reduce((s, l) => s + l.qty, 0),
    sumWithout,
    sumWith,
    productsWithout,
    productsWith,
    vatAmount: round2(productsWith - productsWithout),
    opDiscount,
    remaining,
    free,
    shipping,
    grand: grandTotal(productsWith, shipping),
    days,
    date,
  };
}
