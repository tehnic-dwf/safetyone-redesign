import { Check, FileText, Star } from "lucide-react";
import { BENEFITS, BREADCRUMB, FW65, REVIEWS, SPECS } from "@/data/fw65";
import { useStore } from "./store";

export function Breadcrumb() {
  const { go } = useStore();
  return (
    <nav aria-label="Cale de navigare" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-1">
        <li><button type="button" onClick={() => go("acasa")} className="h-8 underline-offset-2 hover:underline">Acasă</button></li>
        {BREADCRUMB.map((b) => (
          <li key={b.label} className="flex items-center gap-1"><span aria-hidden>›</span><a href={b.url} className="flex h-8 items-center underline-offset-2 hover:underline">{b.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export function Benefits() {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
      {BENEFITS.map((b) => (
        <li key={b} className="flex items-start gap-1.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{b}</li>
      ))}
    </ul>
  );
}

export function Stars({ value, size = "h-4 w-4" }: { value: number; size?: string }) {
  return (
    <span className="flex" aria-label={`Nota ${value} din 5`} role="img">
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`${size} ${n <= value ? "fill-primary text-primary" : "text-muted-foreground"}`} />)}
    </span>
  );
}

export function SpecsTable() {
  return (
    <section aria-labelledby="specs" className="space-y-3">
      <h2 id="specs" className="text-lg font-bold">Specificații</h2>
      <table className="w-full overflow-hidden rounded-xl text-sm">
        <tbody>
          {SPECS.map((s, i) => (
            <tr key={s.label} className={i % 2 ? "" : "bg-muted"}>
              <th scope="row" className="w-2/5 px-3 py-2 text-left font-semibold">{s.label}</th>
              <td className="px-3 py-2">{s.value.startsWith("[") ? <span className="rounded bg-todo px-1 font-mono text-[11px] text-todo-foreground">{s.value}</span> : s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <h3 className="font-semibold">Caracteristici</h3>
        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">{FW65.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
      <p className="text-sm">{FW65.description}</p>
      <a href={FW65.datasheet} className="flex h-11 items-center gap-2 text-sm font-semibold underline"><FileText className="h-4 w-4" /> Deschide fișa tehnică (PDF)</a>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="recenzii" aria-labelledby="reviews" className="scroll-mt-40 space-y-3">
      <h2 id="reviews" className="text-lg font-bold">Recenzii</h2>
      <div className="flex items-center gap-2">
        <span className="text-3xl font-extrabold">{REVIEWS.rating}</span>
        <div><Stars value={REVIEWS.rating} /><p className="text-xs text-muted-foreground">{REVIEWS.count} recenzie</p></div>
      </div>
      <ul className="space-y-2">
        {REVIEWS.items.map((r) => (
          <li key={r.author + r.date} className="rounded-xl border p-3 text-sm">
            <div className="flex items-center justify-between gap-2"><span className="font-semibold">{r.author}</span><span className="text-xs text-muted-foreground">{r.date}</span></div>
            {r.verified && <p className="flex items-center gap-1 text-xs font-semibold text-success"><Check className="h-3.5 w-3.5" /> Achiziție verificată</p>}
            <div className="mt-1"><Stars value={r.rating} size="h-3.5 w-3.5" /></div>
            <p className="mt-1">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
