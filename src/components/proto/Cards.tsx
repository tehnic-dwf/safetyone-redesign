import { FOOTWEAR, type CatalogItem } from "@/data/catalog";
import { FW65, TODO, type PriceTier } from "@/data/fw65";
import { formatLei } from "@/lib/pricing";
import { useStore } from "./store";
import { Todo } from "./ui";

export type CardItem = CatalogItem & { internal?: boolean; bulkWithoutVat?: number };

const [T1, , T20] = FW65.tiers as unknown as [PriceTier, PriceTier, PriceTier];

/** FW65 as a list item, from the 18.11 prices in fw65.ts. */
export const FW65_ITEM: CardItem = {
  code: FW65.code,
  name: FW65.name,
  url: "#/produs/fw65",
  image: FW65.images[0],
  withVat: T1.withVat,
  withoutVat: T1.withoutVat,
  bulk: { min: T20.min, withVat: T20.withVat },
  bulkWithoutVat: T20.withoutVat,
  sizes: FW65.sizes.map((s) => s.size),
  type: "Bocanci protectie",
  cls: "S3",
  internal: true,
};

export const ALL_FOOTWEAR: CardItem[] = [FW65_ITEM, ...FOOTWEAR];
export const byCodes = (codes: string[]) => codes.map((c) => ALL_FOOTWEAR.find((i) => i.code === c)!).filter(Boolean);

export function ProductCard({ item, className = "" }: { item: CardItem; className?: string }) {
  const { vat, go } = useStore();
  const unit = vat === "cu" ? item.withVat : item.withoutVat;
  const bulk =
    vat === "fara" && item.bulkWithoutVat !== undefined
      ? `${formatLei(item.bulkWithoutVat)} fără TVA`
      : `${formatLei(item.bulk.withVat)} cu TVA`;
  const body = (
    <>
      <img src={item.image} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full rounded-lg bg-white object-contain" />
      <p className="mt-2 text-[11px] font-semibold tracking-wider text-muted-foreground">{item.code}{item.cls ? ` · ${item.cls}` : ""}</p>
      <p className="line-clamp-2 min-h-10 text-sm font-medium leading-snug">{item.name}</p>
      <p className="mt-1 text-lg font-extrabold leading-tight">{formatLei(unit)}</p>
      <p className="text-[11px] text-muted-foreground">/ buc. {vat === "cu" ? "cu TVA" : "fără TVA"}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">de la {item.bulk.min} buc.: {bulk}</p>
      {item.sizes.length === 0 && <p className="mt-1"><Todo>{TODO("mărimi")}</Todo></p>}
    </>
  );
  const cls = `block rounded-xl border p-2 text-left ${className}`;
  return item.internal ? (
    <button type="button" onClick={() => go("produs")} className={cls} aria-label={`${item.code} ${item.name}`}>{body}</button>
  ) : (
    <a href={item.url} className={cls}>{body}</a>
  );
}

