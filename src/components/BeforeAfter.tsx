import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Kicker } from "./ui";

/** Pinned before/after: an orange polishing line sweeps across as you scroll. */
export default function BeforeAfter() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 } });
      // one shared 0..1 timeline: wipe runs 5%→90% of the scroll, labels swap near the end
      tl.fromTo(".ba-after", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", duration: 0.85 }, 0.05)
        .fromTo(".ba-line", { left: "0%" }, { left: "100%", ease: "none", duration: 0.85 }, 0.05)
        .fromTo(".ba-pct", { textContent: 0 }, { textContent: 100, snap: { textContent: 1 }, ease: "none", duration: 0.85 }, 0.05)
        .to(".ba-before-label", { opacity: 0, ease: "none", duration: 0.1 }, 0.7)
        .fromTo(".ba-after-label", { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.1 }, 0.8)
        .to({}, { duration: 0.1 }, 0.9);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="transformation" ref={root} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="absolute left-[5vw] top-[12vh] z-10">
          <Kicker>The transformation</Kicker>
          <h2 className="mt-3 font-display text-[12vw] uppercase leading-[0.85] md:text-[6vw]">
            Swirls to <span className="text-flame">glass.</span>
          </h2>
        </div>
        <div className="relative mx-auto mt-[10vh] w-[min(92vw,1500px,135vh)]">
          <img src="/img/A6-swirls.webp" alt="Car paint full of swirl marks before correction" className="block w-full" />
          <img src="/img/A7-ceramic.webp" alt="Car paint after correction and ceramic coating" className="ba-after absolute inset-0 w-full" style={{ clipPath: "inset(0 100% 0 0)" }} />
          <div className="ba-line pointer-events-none absolute inset-y-[-6%] w-[3px] -translate-x-1/2 bg-flame shadow-[0_0_30px_8px_rgba(255,122,0,.6)]">
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-flame bg-black/70 font-mono text-[10px] backdrop-blur">
              <span className="ba-pct">0</span>%
            </span>
          </div>
        </div>
        <div className="absolute bottom-[8vh] left-[5vw] right-[5vw] flex justify-between font-mono text-xs uppercase tracking-[0.3em]">
          <span className="ba-before-label text-white/60">Before · swirls & haze</span>
          <span className="ba-after-label text-flame">After · corrected + ceramic</span>
        </div>
      </div>
    </section>
  );
}
