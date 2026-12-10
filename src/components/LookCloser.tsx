import { useEffect, useRef } from "react";
import { Kicker } from "./ui";

const FACTS = [
  ["9H", "Hardness rating"],
  ["110°+", "Water contact angle"],
  ["5 yrs", "Longest protection plan"],
];

/**
 * Follows the before/after: "that glass finish is ceramic". Compact split block with
 * the water-beading clip, so it reads as part of the transformation, not a new section.
 */
export default function LookCloser() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative bg-black px-[5vw] pb-32 pt-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-line bg-coal/60 p-5 md:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div data-reveal className="relative aspect-video overflow-hidden rounded-2xl">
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
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            Water on ceramic
          </span>
        </div>
        <div className="lg:pr-6">
          <Kicker>That glass finish? Ceramic.</Kicker>
          <h3 data-reveal className="mt-3 font-display text-[12vw] uppercase leading-[0.85] md:text-[5vw]">
            Look <span className="text-flame">closer.</span>
          </h3>
          <p data-reveal className="mt-5 max-w-md text-white/70">
            Ceramic coating turns your clear coat into glass. Water beads up and rolls away, taking the dirt with it.
          </p>
          <dl data-reveal className="mt-8 grid grid-cols-3 gap-4">
            {FACTS.map(([v, l]) => (
              <div key={l} className="border-t border-white/15 pt-3">
                <dt className="font-display text-3xl md:text-4xl">{v}</dt>
                <dd className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
