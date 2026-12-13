import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "../lib/smooth";
import { Button, PageHero, usePageTitle } from "../components/ui";
import { waLink } from "../config/site";

const PHOTOS = [
  ["g01", "The KasCar studio"],
  ["g02", "Bay 1, Bay 2 & the PPF room"],
  ["g03", "Inside the PPF room"],
  ["g04", "Studio front & washing bay"],
  ["g05", "Under the studio grid lights"],
  ["g06", "Detailing floor"],
  ["g07", "Ready for handover"],
  ["g08", "PPF room"],
  ["g09", "Work bays"],
  ["g10", "The studio floor"],
  ["g11", "Finished and gleaming"],
  ["g12", "KasCar Automotive, Gotri – Vasna Road"],
  ["g13", "The studio at dusk"],
  ["g14", "Washing bay"],
] as const;

export default function Gallery() {
  usePageTitle("Gallery");
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef(0);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + PHOTOS.length) % PHOTOS.length)), []);

  useEffect(() => {
    if (open === null) return;
    const lenis = getLenis();
    lenis?.stop();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      lenis?.start();
    };
  }, [open, step]);

  return (
    <>
      <PageHero
        kicker="Gallery"
        title={["Inside", <span className="text-flame">KasCar.</span>]}
        sub="Our studio on Gotri – Vasna Road, Vadodara — dedicated bays, a sealed PPF room, a separate washing bay and studio lighting that shows every detail."
        img="/img/gallery/g05.webp"
      />
      <section className="bg-black px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {PHOTOS.map(([id, cap], i) => (
            <button
              key={id}
              data-reveal
              onClick={() => setOpen(i)}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line text-left ${i === 0 ? "sm:col-span-2 lg:row-span-2 lg:aspect-auto" : ""} ${i === PHOTOS.length - 1 ? "sm:col-span-2 lg:aspect-auto" : ""}`}
              aria-label={`Open photo: ${cap}`}
            >
              <img src={`/img/gallery/${id}${i === 0 || i === PHOTOS.length - 1 ? "" : "-sm"}.webp`} alt={cap} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                <span className="font-display text-xl uppercase md:text-2xl">{cap}</span>
                <span className="font-mono text-[10px] text-flame">{String(i + 1).padStart(2, "0")}</span>
              </span>
            </button>
          ))}
        </div>
        <div data-reveal className="mt-16 flex flex-col items-center gap-5 text-center">
          <p className="font-display text-3xl uppercase md:text-5xl">See it in <span className="text-flame">person.</span></p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button link="/contact">Visit the studio</Button>
            <Button href={waLink("Hi KasCar! I saw your gallery and want to book a visit.")} variant="ghost">WhatsApp us</Button>
          </div>
        </div>
      </section>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={PHOTOS[open][1]}
          className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 font-mono text-xs uppercase tracking-widest text-white/70">
            <span>{String(open + 1).padStart(2, "0")} / {PHOTOS.length} · {PHOTOS[open][1]}</span>
            <button className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lg" aria-label="Close">✕</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
            <img src={`/img/gallery/${PHOTOS[open][0]}.webp`} alt={PHOTOS[open][1]} className="max-h-full max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-xl md:left-8" aria-label="Previous photo">←</button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-xl md:right-8" aria-label="Next photo">→</button>
          </div>
        </div>
      )}
    </>
  );
}
