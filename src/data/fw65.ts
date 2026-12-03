// Prototype data for FW65 and its accessories, taken from safetyone.ro.
// Anything not published on the site is shown as a visible [DE COMPLETAT DE CLIENT: …] marker.

export const TODO = (what: string) => `[DE COMPLETAT DE CLIENT: ${what}]`;

const base = import.meta.env.BASE_URL;
export const img = (file: string) => `${base}prototype/${file}`;

export type Stock = "in_stoc" | "la_comanda" | "epuizat";

export type PriceTier = { min: number; label: string; withVat: number; withoutVat: number };

export const FW65 = {
  code: "FW65",
  name: "Bocanci Steelite™ Taskforce S3 HRO",
  brand: "Portwest",
  color: "negru",
  images: [img("fw65-1.webp"), img("fw65-2.webp")],
  // With- and without-VAT prices both taken from safetyone.ro on 18.11; to be reconfirmed with the client.
  priceNote: "preț din 18.11, de reconfirmat",
  tiers: [
    { min: 1, label: "1–4 buc.", withVat: 360.87, withoutVat: 298.24 },
    { min: 5, label: "5–19 buc.", withVat: 342.81, withoutVat: 283.32 },
    { min: 20, label: "20+ buc.", withVat: 324.77, withoutVat: 268.41 },
  ] satisfies PriceTier[],
  // Stock per size is not readable on the site: example values only.
  sizes: [
    { size: "37", stock: "in_stoc" },
    { size: "38", stock: "in_stoc" },
    { size: "39", stock: "in_stoc" },
    { size: "40", stock: "in_stoc" },
    { size: "41", stock: "in_stoc" },
    { size: "42", stock: "in_stoc" },
    { size: "43", stock: "in_stoc" },
    { size: "44", stock: "la_comanda" },
    { size: "45", stock: "la_comanda" },
    { size: "46", stock: "epuizat" },
    { size: "47", stock: "la_comanda" },
    { size: "48", stock: "epuizat" },
  ] as { size: string; stock: Stock }[],
  stockNote: TODO("stocul real pe fiecare mărime; valorile afișate sunt exemplu"),
  standard: "EN ISO 20345:2022 +A1:2024 S3 (SR HRO)",
  description:
    "Proiectat pentru confortul optim al purtătorului, talpa rezistenta la caldura din EVA /cauciuc este foarte durabila. Carambul rezistent la apa combinat cu captuseala interioara respirabila, asigura un confort maxim pentru purtator chiar si atunci cand este purtat pe durate lungi de timp. Potrivit pentru personalul militar si de securitate.",
  upper: "piele spaltuita/1200D Oxford",
  sole: "EVA/Cauciuc",
  features: [
    "Certificare CE",
    "Bombeu din otel",
    "Talpa intermediara din otel",
    "Incaltaminte antistatica",
    "Zonã de sprijin cu absorbtie de energie",
    "SRC - Talpă rezistentă la alunecare pentru a preveni alunecările și deplasările pe suprafețele ceramice si de otel",
    "Talpa exterioara rezistenta la caldura 300°C",
    "Talpă rezistentă la combustibil și ulei",
    "Talpă cu densitate dublă",
  ],
  datasheet: "https://documents.portwest.com/datasheet.php?style=FW65&lang=RO&itemcol=FW65BKR",
  offerUrl: "https://www.safetyone.ro/static/oferta-personalizata.html",
  sicapUrl: "https://www.safetyone.ro/static/achizitii-publice-sicap.html",
} as const;

export type Accessory = {
  code: string;
  name: string;
  image: string;
  withVat: number;
  withoutVat: number;
};

// Prices for 1 buc. The with-VAT prices were taken from safetyone.ro on 03.12; the
// without-VAT prices were calculated once from them at 21% VAT. All to be reconfirmed with the client.
export const ACCESSORY_PRICE_NOTE = "preț din 03.12, de reconfirmat";
export const ACCESSORIES: Accessory[] = [
  { code: "SK18", name: "Soseta pentru Vreme Extrem de Rece", image: img("sk18.webp"), withVat: 41.64, withoutVat: 34.41 },
  { code: "FC81", name: "Brant Confort", image: img("fc81.webp"), withVat: 28.1, withoutVat: 23.22 },
  { code: "FC86", name: "Brant Actifresh", image: img("fc86.webp"), withVat: 10.29, withoutVat: 8.5 },
  { code: "BL120", name: "Sireturi Base Protection 120 cm", image: img("bl120.webp"), withVat: 6.53, withoutVat: 5.4 },
];

export const SHIPPING = {
  freeFromWithoutVat: 2000,
  easyboxFrom: 17,
  courierFrom: 22,
  easyboxRates: ["Colet sub 4kg - 17 lei cu TVA", "Colet intre 4 si 8kg - 22 lei cu TVA"],
  glsRates: [
    "Colet sub 5kg - 22 lei cu TVA",
    "Colet sub 10kg - 26 lei cu TVA",
    "Colet sub 20kg - 30 lei cu TVA",
    "Colet sub 30kg - 38 lei cu TVA",
  ],
  weightNote: TODO("greutatea coletului, care decide tariful exact"),
};

export const DELIVERY = {
  inStockText: "În stoc, livrare în 1–2 zile lucrătoare",
  onOrderText: "La comandă, livrare în maximum 7 zile lucrătoare",
  ruleNote: TODO("regula termenului de livrare (oră limită, sărbători legale)"),
};

export const PHONE = "0800 800 047";
export const OP_DISCOUNT = 0.02;
