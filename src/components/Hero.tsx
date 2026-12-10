import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Button } from "./ui";
import { site, waLink } from "../config/site";


export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-bg",
        { scale: 1.25, yPercent: -6 },
        { scale: 1.02, yPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-28 pt-32 md:pb-[8vh]">
      <img src="/img/B1-studio-clean.webp" alt="Black hypercar in the KasCar studio under orange hexagon lights" className="hero-bg absolute inset-0 h-full w-full object-cover" />
      {/* lighter shading so the car stays bright; just enough on the left for the wordmark */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="relative w-full px-[5vw]">
        <h1 data-lines className="font-display uppercase leading-[0.82] tracking-tight">
          <span className="line-mask">
            <span className="text-[30vw] md:text-[15vw]">
              KAS<span className="text-flame">CAR</span>
            </span>
          </span>
          <span className="line-mask">
            <span className="block text-[7.2vw] leading-[1.2] text-white/90 md:text-[3.4vw]">Detailing · Ceramic · Colour PPF</span>
          </span>
        </h1>
        <p data-reveal className="mt-5 max-w-md text-white/70">Detailing, ceramic coating & colour PPF — done properly.</p>
        <div data-reveal className="mt-7 flex flex-wrap gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book your detail</Button>
          <Button to="packages" variant="ghost">Packages</Button>
        </div>
        <p data-reveal className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span><span className="text-flame">★</span> {site.rating.score} Google</span>
          <span className="h-3 w-px bg-white/25" />
          <span>{site.stats.cars} cars detailed</span>
          <span className="h-3 w-px bg-white/25" />
          <span>Since {site.stats.since}</span>
        </p>
      </div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute bottom-6 right-[5vw] hidden flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50 md:flex">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_1.8s_ease-in-out_infinite] bg-flame" />
        </span>
      </div>
    </section>
  );
}
