// Items the prototype search can show: all footwear with full prices, the four FW65
// accessories, and the clothing/PPE products whose photo is copied in public/prototype/cat-products.
import products from "./products.json";
import { ACCESSORIES, img } from "./fw65";
import { ALL_FOOTWEAR } from "@/components/proto/Cards";
import type { DiscoveryItem } from "@/lib/discovery";

const LOCAL = ["2208", "A080", "A146", "C070", "C470", "C733", "ES466", "GL14", "PW369", "S463", "S903", "SO13", "SO14", "T400"];
type Raw = { code: string; name: string; category: string; sourceUrl: string };

export const DISCOVERY: DiscoveryItem[] = [
  ...ALL_FOOTWEAR.map((f) => ({
    code: f.code, name: f.name, image: f.image, url: f.url, internal: f.internal,
    role: f.type === "Bombeuri/Overshoe" ? ("accessory" as const) : ("main" as const),
    group: "incaltaminte" as const, type: f.type, cls: f.cls, sizes: f.sizes,
  })),
  ...ACCESSORIES.map((a) => ({
    code: a.code, name: a.name, image: a.image, url: "#/produs/fw65", role: "accessory" as const, group: "incaltaminte" as const, type: "Accesorii",
  })),
  ...(products as Raw[])
    .filter((p) => LOCAL.includes(p.code))
    .map((p) => ({
      code: p.code, name: p.name, image: img(`cat-products/${p.code.toLowerCase()}.webp`), url: p.sourceUrl,
      role: "main" as const, group: p.category === "protectie-personala" || /manusa/i.test(p.name) ? ("protectie" as const) : ("imbracaminte" as const),
    })),
];

export const accessoryPrice = (code: string) => ACCESSORIES.find((a) => a.code === code);
