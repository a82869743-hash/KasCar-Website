import { useEffect, useRef } from "react";
import { gsap, scrollToId } from "../lib/smooth";
import { site, waLink } from "../config/site";
import { Button } from "./ui";

const LINKS = [
  ["hero", "Home"],
  ["process", "Process"],
  ["services", "Services"],
  ["ppf", "Colour PPF"],
  ["packages", "Packages"],
  ["book", "Book"],
  ["visit", "Visit"],
] as const;

/** Footer: CTA, links, and the car rolling in to park in front of a glowing KASCAR wordmark. */
export default function Footer() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: stage.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
      tl.fromTo(".ft-word", { yPercent: 25, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "power2.out", duration: 1 }, 0)
        .fromTo(".ft-car", { xPercent: -130, filter: "blur(6px)" }, { xPercent: 0, filter: "blur(0px)", ease: "power3.out", duration: 0.85 }, 0)
        .fromTo(".ft-wheel", { rotation: -900, opacity: 1 }, { rotation: 0, ease: "power3.out", duration: 0.85 }, 0)
        // parked: drop the spinning overlays so the real wheels & calipers show
        .to(".ft-wheel", { opacity: 0, duration: 0.15 }, 0.85);
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-black">
      {/* CTA */}
      <div className="flex flex-col items-start justify-between gap-8 px-[5vw] pt-24 md:flex-row md:items-end">
        <h2 className="font-display text-[13vw] uppercase leading-[0.85] md:text-[6vw]">
          Ready when
          <br />
          <span className="text-flame">you are.</span>
        </h2>
        <div className="flex flex-wrap gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a detail.")}>Book on WhatsApp</Button>
          <Button href={`tel:${site.phone.replace(/\s/g, "")}`} variant="ghost">{site.phone}</Button>
        </div>
      </div>

      {/* links */}
      <div className="mt-16 flex flex-col gap-8 border-y border-line px-[5vw] py-8 md:flex-row md:items-center md:justify-between">
        <nav className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          {LINKS.map(([id, l]) => (
            <button key={id} onClick={() => scrollToId(id)} className="transition-colors hover:text-flame">
              {l}
            </button>
          ))}
        </nav>
        <div className="flex gap-3">
          {(
            [
              ["IG", site.socials.instagram, "Instagram"],
              ["YT", site.socials.youtube, "YouTube"],
              ["FB", site.socials.facebook, "Facebook"],
            ] as const
          ).map(([short, href, label]) => (
            <a
              key={short}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-line font-mono text-xs transition hover:border-flame hover:bg-flame hover:text-black"
            >
              {short}
            </a>
          ))}
        </div>
      </div>

      {/* wordmark stage */}
      <div ref={stage} className="relative h-[60vw] min-h-[260px] overflow-hidden md:h-[42vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-[12%] mx-auto h-[45%] w-[70%] rounded-[50%] bg-flame/25 blur-[90px]" />
        <p
          className="ft-word pointer-events-none absolute inset-x-0 top-[2%] select-none text-center font-display text-[27vw] leading-[0.8]"
          style={{
            WebkitTextStroke: "1.5px rgba(255,122,0,.55)",
            color: "transparent",
            backgroundImage: "linear-gradient(180deg, rgba(255,122,0,.35) 0%, rgba(255,122,0,.05) 70%, transparent 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          KASCAR
        </p>
        <div className="absolute inset-x-0 bottom-[8%] flex justify-center">
        <div className="ft-car relative w-[88vw] md:w-[64vw]">
          <img src="/img/car-cutout-white.webp" alt="" className="relative block w-full" loading="lazy" draggable={false} />
          {[
            { x: 19.77, y: 68.95 },
            { x: 78.5, y: 69.2 },
          ].map((w, i) => (
            <img
              key={i}
              src="/img/wheel-cutout.webp"
              alt=""
              loading="lazy"
              className="ft-wheel absolute aspect-square w-[15.63%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${w.x}%`, top: `${w.y}%` }}
              draggable={false}
            />
          ))}
          <div className="absolute -bottom-3 left-[8%] h-6 w-[84%] rounded-[50%] bg-black/80 blur-md" />
        </div>
        </div>
      </div>

      <div className="flex justify-between px-[5vw] pb-6 font-mono text-[10px] uppercase tracking-widest text-mute">
        <span>© {new Date().getFullYear()} {site.name} · {site.tagline}</span>
        <button onClick={() => scrollToId("top")} className="hover:text-flame">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
