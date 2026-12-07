import { COMMERCE, type LeadTime } from "./config";

export type Stock = "in_stoc" | "la_comanda" | "indisponibil";
export type Variant = { size: string; stock: Stock; ownQty: number };

export function variantLead(code: string, v: Variant, qty: number): LeadTime | null {
  if (v.stock === "indisponibil") return null;
  const o = COMMERCE.productLead[code];
  const fromStock = v.stock === "in_stoc" && qty <= v.ownQty;
  return fromStock ? o?.inStock ?? COMMERCE.lead.inStock : o?.onOrder ?? COMMERCE.lead.onOrder;
}

export const slowest = (leads: readonly LeadTime[]): LeadTime =>
  leads.reduce<LeadTime>((a, b) => (b.max > a.max ? b : a), { max: 0 });

export const leadDaysText = (l: LeadTime) => (l.min ? `${l.min}–${l.max} zile lucrătoare` : `maximum ${l.max} zile lucrătoare`);

export function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d;
}
