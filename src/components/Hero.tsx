import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Button } from "./ui";
import { googleReviewsLink, site, waLink } from "../config/site";


const SMALL_SCREEN = typeof window !== "undefined" && Math.min(innerWidth, innerHeight) < 768 && innerWidth < 1024;
const REDUCED = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero({ ready = true }: { ready?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // car drives in, film is laid on — plays once after the loader, then holds on the glossy car
  useEffect(() => {
    const v = video.current;
    if (!ready || !v) return;
    v.play().catch(() => { v.currentTime = v.duration || 0; });
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-bg",
        { scale: 1.04, yPercent: -3 },
        { scale: 1, yPercent: 3, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black pb-28 pt-32 md:pb-[8vh]">
      {/* photo fills the top ~3/4 so the car ends above the centred text */}
      <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden md:h-[76%]">
        {REDUCED ? (
          <img src="/video/hero-ppf-end.webp" alt="Black hypercar with fresh paint protection film in the KasCar studio" className="hero-bg absolute inset-0 h-full w-full object-cover object-[center_75%]" />
        ) : (
          <video
            ref={video}
            className="hero-bg absolute inset-0 h-full w-full object-cover object-[center_75%]"
            src={SMALL_SCREEN ? "/video/hero-ppf-sm.mp4" : "/video/hero-ppf.mp4"}
            poster="/video/hero-ppf-start.webp"
            muted
            playsInline
            preload="auto"
            aria-label="Black hypercar drives into the KasCar studio and gets paint protection film applied"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

      <div className="relative w-full px-[5vw] text-center">
        <h1 data-lines className="font-display uppercase leading-[1] tracking-tight">
          <span className="line-mask">
            <span className="text-[8.5vw] text-white md:text-[3.6vw]">
              Detailing <span className="text-flame">·</span> Customisation<span className="hidden sm:inline"> <span className="text-flame">·</span> </span><br className="sm:hidden" />Colour PPF
            </span>
          </span>
        </h1>
        <p data-reveal className="mx-auto mt-3 max-w-md text-white/70">PPF, coatings and custom work for cars & bikes, done properly in Vadodara.</p>
        <div data-reveal className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book your detail</Button>
          <Button link="/services" variant="ghost">Services</Button>
        </div>
        <p data-reveal className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
          <a href={googleReviewsLink} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
            <span className="text-flame">★★★★★</span> {site.rating.score} Google · {site.rating.count} reviews
          </a>
          <span className="h-3 w-px bg-white/25" />
          <span>Gotri, {site.city}</span>
          <span className="h-3 w-px bg-white/25" />
          <span>Pick & drop available</span>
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
