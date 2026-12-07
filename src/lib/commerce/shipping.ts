import { round2 } from "./price";
import { COMMERCE, type ShipMethod } from "./config";

export type ShipOption = { id: ShipMethod; label: string; locker: boolean; cost: number; available: boolean; reason?: string };

export function remainingToFree(productsWithout: number) {
  return Math.max(0, round2(COMMERCE.freeShippingFromWithoutVat - productsWithout));
}

/** Every delivery option with its cost and eligibility, cheapest first. */
export function shipOptions(productsWithout: number, pieces: number): ShipOption[] {
  const free = pieces > 0 && remainingToFree(productsWithout) === 0;
  return COMMERCE.shipping
    .map((s) => {
      const tooBig = s.locker && pieces > COMMERCE.lockerMaxPieces;
      const o: ShipOption = { id: s.id, label: s.label, locker: s.locker, cost: free ? 0 : s.costWithVat, available: !tooBig };
      if (tooBig) o.reason = `Pentru comenzi de până la ${COMMERCE.lockerMaxPieces} produse`;
      return o;
    })
    .sort((a, b) => a.cost - b.cost);
}

export const cheapestShipping = () => Math.min(...COMMERCE.shipping.map((s) => s.costWithVat));
