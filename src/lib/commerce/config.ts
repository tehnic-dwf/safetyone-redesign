// Every commercial rule of the prototype lives here. Values marked "reference" were read on
// safetyone.ro and still need confirmation from SafetyOne; values marked "demo" are
// placeholders until SafetyOne gives the real rule. Nothing here is shown as a note in the UI.

/** MODEL_AGGREGATED: the quantity tier counts every size of the same product together; SKU_INDIVIDUAL: each size (SKU) on its own. */
export type TierScope = "MODEL_AGGREGATED" | "SKU_INDIVIDUAL";

export type LeadTime = { min?: number; max: number };

export const COMMERCE = {
  /** demo: final rule to be confirmed by SafetyOne. */
  tierScope: "MODEL_AGGREGATED" as TierScope,
  /** reference: free shipping from 2.000 lei without VAT (products after discounts). */
  freeShippingFromWithoutVat: 2000,
  /** reference: the same threshold shown with VAT (2.000 + 21%), used only for the "Mai ai X lei" message. */
  freeShippingFromWithVat: 2420,
  /** reference ("1–2 zile lucrătoare" in stock, "maximum 7" on order); not validated. */
  lead: {
    inStock: { min: 1, max: 2 } as LeadTime,
    onOrder: { max: 7 } as LeadTime,
  },
  /** Per-product lead-time override. FW65 showed 7 working days on the live page: not validated. */
  productLead: { FW65: { inStock: { max: 7 } as LeadTime } } as Record<string, { inStock?: LeadTime; onOrder?: LeadTime }>,
  shipping: [
    // reference: tariffs with VAT from the site's delivery page (lowest weight band).
    { id: "easybox", label: "Sameday Easybox", costWithVat: 17, locker: true },
    // demo: GLS Locker tariff not published; same as easybox until confirmed.
    { id: "gls_locker", label: "GLS Locker", costWithVat: 17, locker: true },
    { id: "gls", label: "Curier GLS", costWithVat: 22, locker: false },
  ],
  /** demo: a locker takes orders up to this many pieces. */
  lockerMaxPieces: 10,
  cod: {
    /** reference: 5,50 lei COD fee seen on the live site. */
    feeWithVat: 5.5,
    /** reference: about 1.000 lei, compared with the amount to pay before the fee. */
    limitWithVat: 1000,
    /** reference: not available at lockers. */
    lockerAllowed: false,
  },
  /** reference: 2% for bank transfer paid in advance, applied to products (not shipping); base not validated. */
  opDiscount: 0.02,
  /** demo: OP offered only to companies. */
  opCompanyOnly: true,
  /** demo: installments shown from this amount with VAT. */
  installmentsMinWithVat: 300,
} as const;

export type ShipMethod = (typeof COMMERCE.shipping)[number]["id"];
export type PayMethod = "ramburs" | "card" | "op";
export type BuyerType = "pf" | "pj";
