import { useRef, useState } from "react";
import { FW65, GALLERY_MISSING } from "@/data/fw65";
import { Todo } from "./ui";

type Frame = { src: string } | { missing: string };
const FRAMES: Frame[] = [...FW65.images.map((src) => ({ src })), ...GALLERY_MISSING.map((missing) => ({ missing }))];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goTo = (n: number) => ref.current?.scrollTo({ left: n * ref.current.clientWidth, behavior: "smooth" });
  return (
    <div className="relative bg-white">
      <div ref={ref} onScroll={onScroll} aria-label="Galerie foto" className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        {FRAMES.map((f, n) => (
          <div key={n} className="aspect-square w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${n + 1} din ${FRAMES.length}`}>
            {"src" in f ? (
              <img src={f.src} alt={n === 0 ? FW65.name : `${FW65.name}, fotografia ${n + 1}`} width={1100} height={1100} fetchPriority={n === 0 ? "high" : "auto"} loading={n === 0 ? "eager" : "lazy"} className="h-full w-full object-contain" />
            ) : (
              <div className="grid h-full w-full place-items-center bg-muted p-6 text-center"><Todo>{f.missing}</Todo></div>
            )}
          </div>
        ))}
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-semibold text-white">{i + 1}/{FRAMES.length}</span>
      <div className="absolute inset-x-0 bottom-1 flex justify-center">
        {FRAMES.map((_, n) => (
          <button key={n} type="button" onClick={() => goTo(n)} aria-label={`Fotografia ${n + 1}`} aria-current={n === i} className="grid h-8 w-6 place-items-center">
            <span className={`h-2 rounded-full transition-all ${n === i ? "w-5 bg-foreground" : "w-2 bg-foreground/30"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
