# Commerce rules (internal)

All values live in `src/lib/commerce/config.ts`; every price and total is computed by `computeOrder` in `src/lib/commerce`. Screens never compute prices.

Status: VALIDATED = confirmed by SafetyOne · ASSUMPTION = read on safetyone.ro, not confirmed · DEMO = placeholder chosen for the prototype · TO_VALIDATE = rule SafetyOne must decide.

| Rule | Value | Source | Status |
|---|---|---|---|
| FW65 prices (1 / 5–19 / 20+), with and without VAT | 360,87 / 342,81 / 324,77 cu TVA; 298,24 / 283,32 / 268,41 fără TVA | product page, 18.11 | ASSUMPTION |
| Accessory prices with VAT, 1 piece | SK18 41,64 · FC81 28,10 · FC86 10,29 · BL120 6,53 | product pages, 03.12 | ASSUMPTION |
| Accessory prices without VAT | SK18 34,41 · FC81 23,22 · FC86 8,50 · BL120 5,40 | with-VAT / 1,21, stored once | DEMO |
| Card bulk price without VAT | with-VAT bulk / 1,21, stored once | calculated | DEMO |
| Tier scope | `MODEL_AGGREGATED` (alternative `SKU_INDIVIDUAL`) | — | TO_VALIDATE |
| Free shipping | from 2.000 lei without VAT, products after discounts | site | ASSUMPTION |
| Free shipping message with VAT | remaining shown against 2.420 lei with VAT when the display is with VAT | calculated (2.000 + 21%) | TO_VALIDATE |
| Easybox / GLS Locker / Curier GLS | 17 / 17 / 22 lei with VAT | site (GLS Locker not published) | ASSUMPTION / DEMO / ASSUMPTION |
| Locker capacity | max 10 pieces (inclusive) | — | DEMO |
| COD fee | 5,50 lei with VAT | site | ASSUMPTION |
| COD limit | ≤ 1.000 lei with VAT, products + shipping, before fee | site text | ASSUMPTION |
| COD at lockers | not available | site test | ASSUMPTION |
| OP discount | 2% on products, not shipping | site | ASSUMPTION (base TO_VALIDATE) |
| OP only for companies | yes | — | TO_VALIDATE |
| Installments | from 300 lei with VAT (inclusive) | — | DEMO |
| Lead time | in stock 1–2 working days; on order max 7 | site wording | ASSUMPTION |
| FW65 lead time | max 7 working days | product page | TO_VALIDATE |
| Stock per size | 12 pairs on in-stock sizes | — | DEMO |
| Availability of other products | unknown: card shows "Vezi disponibilitatea", no lead time | — | — |
| Return | 30 days, online form | site | ASSUMPTION |

## Tier scope
- `MODEL_AGGREGATED`: quantities of all sizes of one model add up (3 × 42 + 2 × 43 = 5 → 342,81 lei each, 1.714,05 lei).
- `SKU_INDIVIDUAL`: each size on its own (3 × 42 and 2 × 43 stay at 360,87 lei, 1.804,35 lei).
Switch with `COMMERCE.tierScope`.

## Thresholds (all inclusive at the value)
Tier 5 and 20 pieces; COD ≤ 1.000 lei; free shipping ≥ 2.000 lei without VAT; locker ≤ 10 pieces; installments ≥ 300 lei.

## Rounding
- Half-up to 2 decimals (`round2`), applied to each line (unit × quantity) and to each total.
- VAT is never computed from a rate at runtime: VAT = with-VAT products total − without-VAT products total, both from stored prices.
- OP discount is applied to both product totals, then rounded.
- Grand total = products with VAT + shipping + COD fee, rounded.
- PDP, added-to-cart panel, cart and checkout all read the same `computeOrder` result, so they cannot differ.

## VAT display
The VAT display choice (`so-proto-vat`, default with VAT) only changes how prices are shown. It is independent of the buyer type chosen in checkout and never changes invoicing. There is no mandatory "Pentru firmă / Pentru mine" dialog.
