import { FOOTWEAR, type CatalogItem } from "@/data/catalog";
import { FW65, type PriceTier } from "@/data/fw65";
import { brandOf, valuesOf } from "@/lib/catalog";
import { formatLei } from "@/lib/pricing";
import { cardPrice } from "@/lib/commerce";
import { useStore } from "./store";

export type CardItem = CatalogItem & { internal?: boolean; note?: string; inStock?: boolean };

const [T1, , T20] = FW65.tiers as unknown as [PriceTier, PriceTier, PriceTier];

/** FW65 as a list item, from the 18.11 prices in fw65.ts. */
export const FW65_ITEM: CardItem = {
  code: FW65.code,
  name: FW65.name,
  url: "#/produs/fw65",
  image: FW65.images[0],
  withVat: T1.withVat,
  withoutVat: T1.withoutVat,
  bulk: { min: T20.min, withVat: T20.withVat, withoutVat: T20.withoutVat },
  sizes: FW65.sizes.map((s) => s.size),
  type: "Bocanci protectie",
  cls: "S3",
  internal: true,
  // FW65 is the only product with stock data in the prototype.
  inStock: true,
};

export const ALL_FOOTWEAR: CardItem[] = [FW65_ITEM, ...FOOTWEAR];
export const byCodes = (codes: string[]) => codes.map((c) => ALL_FOOTWEAR.find((i) => i.code === c)!).filter(Boolean);

/** Card for comparing products: image, name, code · brand, up to 2 attributes, 1-piece price, quantity price, availability. */
export function ProductCard({ item, className = "" }: { item: CardItem; className?: string }) {
  const { vat, go } = useStore();
  const p = cardPrice(item, vat);
  const f = { ...item, code: item.code, name: item.name };
  const attrs = [item.cls ? `Clasă ${item.cls}` : null, ...valuesOf(f, "esd"), ...valuesOf(f, "season")].filter(Boolean).slice(0, 2) as string[];
  const body = (
    <>
      <img src={item.image} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full rounded-lg bg-white object-contain" />
      <p className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold leading-snug">{item.name}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{item.code} · {brandOf(item.code)}</p>
      {attrs.length > 0 && (
        <ul className="mt-1.5 flex flex-wrap gap-1" aria-label="Caracteristici">
          {attrs.map((a) => <li key={a} className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-semibold">{a}</li>)}
        </ul>
      )}
      <p className="mt-auto pt-2 text-lg font-extrabold leading-tight">{formatLei(p.unit)}</p>
      <p className="text-[11px] text-muted-foreground">/ buc. {vat === "cu" ? "cu TVA" : "fără TVA"}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">de la {p.bulkMin} buc.: <span className="font-semibold text-foreground">{formatLei(p.bulk)}</span></p>
      <p className={`mt-1 text-[11px] font-semibold ${item.inStock ? "text-success" : "text-muted-foreground"}`}>{item.inStock ? "În stoc" : "Vezi disponibilitatea"}</p>
    </>
  );
  const cls = `flex flex-col rounded-xl border bg-background p-2 text-left ${className}`;
  return item.internal ? (
    <button type="button" onClick={() => go("produs")} className={cls} aria-label={`${item.code} ${item.name}`}>{body}</button>
  ) : (
    <a href={item.url} className={cls}>{body}</a>
  );
}

/** Card for products without full price data in the prototype (clothing, PPE, accessories). */
export function SimpleCard({ code, name, image, url, price, className = "" }: { code: string; name: string; image: string; url: string; price?: { withVat: number; withoutVat: number } | undefined; className?: string }) {
  const { vat } = useStore();
  return (
    <a href={url} className={`flex flex-col rounded-xl border bg-background p-2 text-left ${className}`}>
      <img src={image} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full rounded-lg bg-white object-contain" />
      <p className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold leading-snug">{name}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{code} · Portwest</p>
      {price ? (
        <>
          <p className="mt-auto pt-2 text-lg font-extrabold leading-tight">{formatLei(vat === "cu" ? price.withVat : price.withoutVat)}</p>
          <p className="text-[11px] text-muted-foreground">/ buc. {vat === "cu" ? "cu TVA" : "fără TVA"}</p>
        </>
      ) : (
        <p className="mt-auto pt-2 text-sm font-semibold">Vezi prețul și disponibilitatea</p>
      )}
    </a>
  );
}
