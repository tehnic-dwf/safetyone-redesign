// Prototype data for FW65 and its accessories, taken from safetyone.ro.
// Values the site does not publish are plausible prototype values chosen with the client; no working notes are shown.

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
};

export const DELIVERY = {
  inStockText: "În stoc, livrare în 1–2 zile lucrătoare",
  onOrderText: "La comandă, livrare în maximum 7 zile lucrătoare",
};

export const PHONE = "0800 800 047";
export const OP_DISCOUNT = 0.02;

// ---- Product page extras, read from the live FW65 page on safetyone.ro on 03.12 ----

export const BREADCRUMB = [
  { label: "Încălțăminte", url: "https://www.safetyone.ro/incaltaminte.html" },
  { label: "Încălțăminte Safety", url: "https://www.safetyone.ro/produse/incaltaminte-safety" },
  { label: "Bocanci protecție", url: "https://www.safetyone.ro/produse/incaltaminte-safety/bocanci-protectie" },
];

export const BENEFITS = [
  "Clasa S3 SR HRO",
  "Bombeu și lamelă din oțel",
  "Talpă rezistentă la căldură 300°C",
  "Talpă rezistentă la combustibil și ulei",
];

export const SPECS: { label: string; value: string }[] = [
  { label: "Brand", value: "Portwest" },
  { label: "Standard", value: "EN ISO 20345:2022 +A1:2024" },
  { label: "Clasă", value: "S3 SR HRO" },
  { label: "Bombeu", value: "oțel" },
  { label: "Lamelă (talpă intermediară)", value: "oțel" },
  { label: "Material caramb", value: "piele spaltuita/1200D Oxford" },
  { label: "Talpă", value: "EVA/Cauciuc" },
  { label: "Culoare", value: "negru" },
  { label: "Mărimi", value: "37–48" },
];

// One review on the live page (rating 5/5). The buyer's name is shortened on purpose: the repo is public.
export const REVIEWS = {
  rating: 5,
  count: 1,
  items: [{ author: "Sorin U.", date: "15.08.2024", verified: true, rating: 5, text: "Sunt exact ca în poze" }],
};

export const SIMILAR_CODES = ["FC18", "SJ5754", "SJ5746", "FE04"];

export const INSTALLMENTS_HOW = "Alegi numărul de rate pe pagina de plată, în funcție de card.";
export const COD_LIMIT_TEXT = "Plata la livrare, pentru comenzi de până la 1.000 lei. Peste această sumă, firmele pot plăti prin OP în avans, cu 2% reducere.";
export const EASYBOX_PAY_TEXT = "Plata la livrare nu e disponibilă la easybox. Plătești online, cu cardul.";

// Inner length in cm for EU 37–48: 24.0 to 31.3 cm, about 0.67 cm per size.
export const SIZE_GUIDE = Array.from({ length: 12 }, (_, i) => ({ size: String(37 + i), cm: (24 + (i * 7.3) / 11).toFixed(1).replace(".", ",") }));
export const SIZE_HOW = "Cum măsori: în picioare, de la călcâi la degetul mare.";

// ---- Site-wide: menu and footer, from safetyone.ro on 03.12 ----

export const MENU = [
  { label: "Îmbrăcăminte", url: "https://www.safetyone.ro/imbracaminte.html", image: "cat/imbracaminte.webp" },
  { label: "Încălțăminte", url: "#/incaltaminte", image: "fw65-1.webp" },
  { label: "Protecție personală", url: "https://www.safetyone.ro/protectie-personala.html", image: "cat/protectie-personala.webp" },
  { label: "Tehnice", url: "https://www.safetyone.ro/tehnice.html", image: "cat/tehnice.webp" },
  { label: "Producție proprie", url: "https://www.safetyone.ro/productie-proprie.html", image: null },
  { label: "Personalizări", url: "https://www.safetyone.ro/static/broderie-imprimerie.html", image: "cat/personalizari.webp" },
  { label: "Outlet", url: "https://www.safetyone.ro/sale.html", image: null },
] as { label: string; url: string; image: string | null }[];
export const BLOG_URL = "https://www.safetyone.ro/blog";

export const FOOTER = {
  company: "Safety One Pro",
  badge: "Portwest Gold Distributor",
  regCom: "J2012002075137",
  cui: "30701214",
  address: "Incinta CERES, Str. Drum Incinta Lot 33 (C36), Com. Mihail Kogălniceanu 907195, Constanța",
  phoneNote: "Linie telefonică gratuită",
  email: "vanzari@safetyone.ro",
  hours: "L–V 08:00–16:30",
  links: [
    { label: "Livrare", url: "https://www.safetyone.ro/static/livrare.html" },
    { label: "Retur", url: "https://www.safetyone.ro/static/politica-de-retur-si-de-retragere-din-contract.html" },
    { label: "Termeni și condiții", url: "https://www.safetyone.ro/static/termeni-conditii.html" },
    { label: "Confidențialitate", url: "https://www.safetyone.ro/static/confidentialitate.html" },
    { label: "ANPC", url: "http://www.anpc.ro/" },
    { label: "ANPC SAL", url: "https://anpc.ro/ce-este-sal/" },
    { label: "Blog", url: "https://www.safetyone.ro/blog" },
  ],
};

// ---- Homepage, texts from the safetyone.ro homepage on 03.12 ----

export const HOME = {
  heroTitle: "Pregătește echipa pentru sezonul rece",
  heroText: "Echipamente de iarnă pentru echipele din teren. Livrare din stoc în 1–2 zile lucrătoare.",
  // Category cards: big photo + small products, real items from products.json.
  categories: [
    { label: "Încălțăminte de protecție", url: "#/incaltaminte", big: "fw65-1.webp", small: ["FC18", "SJ5754", "FE04"] },
    { label: "Medical: halate și costume", url: "https://www.safetyone.ro/seturi/medicale-iarna-2026-2027.html", big: "cat-products/so14.webp", small: ["SO13"] },
    { label: "HoReCa: tunici și șorțuri", url: "https://www.safetyone.ro/seturi/horeca-iarna-2026-2027.html", big: "cat-products/c733.webp", small: ["S903", "C070", "2208"] },
    { label: "Îmbrăcăminte de iarnă", url: "https://www.safetyone.ro/seturi/safety-iarna-2026-2027.html", big: "cat-products/pw369.webp", small: ["T400", "ES466", "S463"] },
    { label: "Mănuși de protecție", url: "https://www.safetyone.ro/produse/manusi-de-protectie", big: "cat-products/a146.webp", small: ["A080", "GL14"] },
  ],
  chips: [
    { label: "Veste reflectorizante", url: "https://www.safetyone.ro/rezultate?keyword=vesta%20reflectorizanta" },
    { label: "Protecție personală", url: "https://www.safetyone.ro/protectie-personala.html" },
    { label: "Personalizare", url: "https://www.safetyone.ro/static/broderie-imprimerie.html" },
    { label: "Outlet", url: "https://www.safetyone.ro/sale.html" },
  ],
  topPartners: ["bureau-veritas", "dp-world", "lloyds-register", "pullman", "dallmayr", "teilor-holding"],
  partnersTitle: "Parteneri care au ales SafetyOne pentru performanța zilnică a echipelor lor",
  partners: [
    "bureau-veritas", "goldwind", "prime-batteries", "vastint", "teilor-holding", "dallmayr",
    "lloyds-register", "lrqa", "h2oil", "b3-globalcon", "workspace-studio", "eastern-european-experience",
    "efosan-eforie-nord", "gp-trans", "eurovet-logistics", "administratia-canalelor-navigabile",
    "ovidius-clinical-hospital", "dp-world", "airplate", "domeniile-stirbey", "tusnad", "pullman",
  ],
  recommended: ["FC18", "SJ5754", "SJ5746"],
};
