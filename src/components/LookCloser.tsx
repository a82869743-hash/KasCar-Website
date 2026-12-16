import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";

// value, suffix, label
const FACTS: [number, string, string][] = [
  [10, "H", "Hardness"],
  [5, " yr", "Protection plan"],
  [110, "°+", "Water contact angle"],
];

/** "Water can't stick": full-bleed water macro with a glass card and counting stats. */
export default function LookCloser() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const nums = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    const ctx = gsap.context(() => {
      gsap.fromTo(v, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".wc-card", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 55%" } });
      FACTS.forEach(([to], i) => {
        const el = nums.current[i];
        if (!el) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: to,
          duration: 1.8,
          delay: 0.3 + i * 0.15,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: root.current, start: "top 55%" },
        });
      });
    }, root);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-black">
      <video
        ref={video}
        src="/video/V3-water-drop.mp4"
        poster="/video/V3-water-drop.webp"
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />

      <div className="wc-card absolute bottom-[96px] left-[5vw] md:bottom-[8vh] right-[5vw] max-w-[520px] rounded-2xl border border-white/15 bg-black/35 p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl md:p-9">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">Ceramic coating · Why the shine lasts</p>
        <h2 className="mt-3 font-display text-[15vw] uppercase leading-[0.85] md:text-[5.5vw]">
          Water can't
          <br />
          <span className="text-flame">stick.</span>
        </h2>
        <p className="mt-4 max-w-sm text-sm text-white/70">
          A hard glass layer bonds to your clear coat. Water beads up and rolls off, and takes the dirt with it.
        </p>
        <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
          {FACTS.map(([, suf, label], i) => (
            <div key={label}>
              <dt className="font-display text-4xl leading-none md:text-5xl">
                <span
                  ref={(el) => {
                    nums.current[i] = el;
                  }}
                >
                  0
                </span>
                <span className="text-flame">{suf}</span>
              </dt>
              <dd className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
