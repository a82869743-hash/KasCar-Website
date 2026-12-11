import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";

const FACTS = [
  ["9H", "Hardness rating"],
  ["110°+", "Water contact angle"],
  ["5 yrs", "Longest protection plan"],
];

/** Ceramic coating close-up: follows the before/after to explain why the shine lasts. */
export default function LookCloser() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    const ctx = gsap.context(() => {
      gsap.fromTo(".lc-title", { scale: 0.6, opacity: 0.2 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } });
    }, root);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black py-24">
      <video
        ref={video}
        src="/video/V3-water-drop.mp4"
        poster="/video/V3-water-drop.webp"
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      {/* fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black to-transparent" />
      <div className="relative px-[5vw] text-center">
        <p data-reveal className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-flame">Why the shine lasts · Ceramic coating</p>
        <h2 className="lc-title font-display text-[22vw] uppercase leading-[0.8] md:text-[14vw]">
          Look <span className="text-flame">closer.</span>
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-lg text-white/75">
          Ceramic coating turns your clear coat into glass. Water beads up and rolls away, taking the dirt with it.
        </p>
        <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-6">
          {FACTS.map(([v, l]) => (
            <div key={l} data-reveal className="border-t border-white/20 pt-4">
              <dt className="font-display text-4xl md:text-6xl">{v}</dt>
              <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
