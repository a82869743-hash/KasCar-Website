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
    <section id="hero" ref={root} className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black pb-28 pt-32 md:pb-[8vh]">
      {/* photo fills the top ~3/4 so the car ends above the centred text */}
      <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden md:h-[76%]">
        {/* keep the laptop framing on wide screens: fixed proportion, centred, edges fade to black */}
        <div className="absolute inset-0 md:inset-auto md:inset-y-0 md:left-1/2 md:aspect-[2.1/1] md:max-w-full md:-translate-x-1/2 md:[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <img src="/img/B1-studio-clean.webp" alt="Black hypercar in the KasCar studio under orange hexagon lights" className="hero-bg absolute inset-0 h-full w-full object-cover object-[center_75%]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="relative w-full px-[5vw] text-center">
        <h1 data-lines className="font-display uppercase leading-[1] tracking-tight">
          <span className="line-mask">
            <span className="text-[8.5vw] text-white md:text-[3.6vw]">
              Detailing <span className="text-flame">·</span> Ceramic <span className="text-flame">·</span> Colour PPF
            </span>
          </span>
        </h1>
        <p data-reveal className="mx-auto mt-3 max-w-md text-white/70">Detailing, ceramic coating & colour PPF — done properly.</p>
        <div data-reveal className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book your detail</Button>
          <Button to="packages" variant="ghost">Packages</Button>
        </div>
        <p data-reveal className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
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
