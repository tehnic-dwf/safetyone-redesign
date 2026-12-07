import { COMMERCE, type BuyerType, type PayMethod } from "./config";

export type PayOption = { id: PayMethod; available: boolean; reason?: string };

const lei = (n: number) => n.toLocaleString("ro-RO", { maximumFractionDigits: 2 });

/** `amountBeforeFee` is products + shipping, with VAT, before any COD fee. */
export function payOptions(o: { amountBeforeFee: number; locker: boolean; buyer: BuyerType }): PayOption[] {
  const cod: PayOption = { id: "ramburs", available: true };
  if (o.locker && !COMMERCE.cod.lockerAllowed) Object.assign(cod, { available: false, reason: "Plata la livrare nu e disponibilă la locker." });
  else if (o.amountBeforeFee > COMMERCE.cod.limitWithVat)
    Object.assign(cod, { available: false, reason: `Plata la livrare e disponibilă pentru comenzi de până la ${lei(COMMERCE.cod.limitWithVat)} lei. Plătește cu cardul sau, pentru firme, prin OP.` });
  const op: PayOption = { id: "op", available: true };
  if (COMMERCE.opCompanyOnly && o.buyer !== "pj") Object.assign(op, { available: false, reason: "Disponibil pentru firme." });
  return [cod, { id: "card", available: true }, op];
}

export const installmentsEligible = (amountWithVat: number) => amountWithVat >= COMMERCE.installmentsMinWithVat;
