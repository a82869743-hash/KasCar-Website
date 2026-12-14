import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, scrollToId } from "../lib/smooth";
import { mapsLink, site, waLink } from "../config/site";
import { services } from "../config/services";
import { areasServed } from "../config/seo";
import { Button } from "./ui";
import { PAGES } from "./Nav";

/** Footer: CTA, links, and the car rolling in to park in front of a glowing KASCAR wordmark. */
export default function Footer() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: stage.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
      tl.fromTo(".ft-word", { yPercent: 25, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "power2.out", duration: 1 }, 0)
        .fromTo(".ft-car", { xPercent: -130 }, { xPercent: 0, ease: "power3.out", duration: 0.85 }, 0)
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
      <div className="mt-16 grid gap-10 border-y border-line px-[5vw] py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/logo.svg" alt="KasCar" className="h-10 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm text-white/55">{site.tagline}. Premium car care studio in {site.city}.</p>
        </div>
        <nav className="grid content-start gap-3 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          <p className="text-flame">Pages</p>
          {PAGES.map(([to, l]) => (
            <Link key={to} to={to} className="transition-colors hover:text-white">{l}</Link>
          ))}
        </nav>
        <nav className="grid content-start gap-3 text-sm text-white/60">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-flame">Services</p>
          {services.map((x) => (
            <Link key={x.slug} to={`/services/${x.slug}`} className="transition-colors hover:text-white">{x.title}</Link>
          ))}
          <Link to="/services" className="text-white hover:text-flame">All services →</Link>
        </nav>
        <div className="grid content-start gap-3 text-sm text-white/60">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-flame">Studio</p>
          <a href={mapsLink} target="_blank" rel="noreferrer" className="hover:text-white">{site.addressLines.slice(1).join(", ")}</a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
          <p>{site.hours[0].days} · {site.hours[0].time}</p>
          <p className="text-white">Pick & drop available</p>
        </div>
      </div>

      {/* wordmark stage */}
      <div ref={stage} className="relative h-[60vw] min-h-[260px] overflow-hidden md:h-[42vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-[12%] mx-auto h-[45%] w-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,122,0,.28),transparent)]" />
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
          <img src="/img/car-cutout.webp" alt="" className="relative block w-full" loading="lazy" draggable={false} />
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

      <p className="px-[5vw] pb-4 text-xs leading-relaxed text-white/40">
        Car detailing, ceramic coating & PPF for car owners across Vadodara: {areasServed.join(" · ")}.
      </p>
      <div className="flex justify-between px-[5vw] pb-28 font-mono md:pb-6 text-[10px] uppercase tracking-widest text-mute">
        <span>© {new Date().getFullYear()} {site.legalName}</span>
        <button onClick={() => scrollToId("top")} className="hover:text-flame">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
