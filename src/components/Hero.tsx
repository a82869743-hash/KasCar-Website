import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Button } from "./ui";
import { waLink } from "../config/site";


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
        <h1 data-lines className="font-display text-[13vw] uppercase leading-[0.88] md:text-[6vw]">
          <span className="line-mask"><span>Showroom shine.</span></span>
          <span className="line-mask"><span className="text-flame">Every drive.</span></span>
        </h1>
        <p data-reveal className="mt-5 max-w-md text-white/70">Detailing, ceramic coating & colour PPF — done properly.</p>
        <div data-reveal className="mt-7 flex flex-wrap gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book your detail</Button>
          <Button to="packages" variant="ghost">Packages</Button>
        </div>
      </div>
    </section>
  );
}
