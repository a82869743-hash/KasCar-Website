import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Button } from "./ui";
import { waLink } from "../config/site";

const STATS = [
  ["1500+", "Cars detailed"],
  ["9H", "Ceramic hardness"],
  ["5 yr", "Protection plans"],
  ["4.9★", "Google rating"],
];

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
    <section id="hero" ref={root} className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-[8vh] pt-32">
      <img src="/img/B1-studio-clean.webp" alt="Black hypercar in the KasCar studio under orange hexagon lights" className="hero-bg absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

      <div className="relative w-full px-[5vw]">
        <p data-reveal className="font-mono text-xs uppercase tracking-[0.3em] text-flame">
          Detailing · Ceramic Coating · Colour PPF
        </p>
        <h1 data-lines className="mt-5 font-display text-[16vw] uppercase leading-[0.85] md:text-[10vw]">
          <span className="line-mask"><span>Showroom shine.</span></span>
          <span className="line-mask"><span>Every single</span></span>
          <span className="line-mask"><span className="text-flame">drive.</span></span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div data-reveal className="max-w-md">
            <p className="text-base text-white/75 md:text-lg">
              KasCar restores, perfects and protects your paint — studio-grade products, trained hands and a finish you
              will notice from across the parking lot.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book your detail</Button>
              <Button to="packages" variant="ghost">View packages</Button>
            </div>
          </div>
          <dl data-reveal className="grid grid-cols-2 gap-x-10 gap-y-5 md:grid-cols-4">
            {STATS.map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl md:text-5xl">{v}</dt>
                <dd className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
