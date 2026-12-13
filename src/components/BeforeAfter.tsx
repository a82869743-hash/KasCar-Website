import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { gsap } from "../lib/smooth";

const SWIRLS = 3375;

/**
 * "Erase every swirl": a full-bleed paint close-up. Drag the polishing line
 * across and the swirl counter falls to zero.
 */
export default function BeforeAfter() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(0.06); // 0..1, clean on the left of the line
  const dragging = useRef(false);
  const touched = useRef(false);

  // a one-time demo sweep when the section first comes into view
  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched.current) return;
        io.disconnect();
        const s = { v: 0.06 };
        gsap.to(s, { v: 0.58, duration: 2.4, ease: "power2.inOut", delay: 0.3, onUpdate: () => !touched.current && setSplit(s.v) });
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    const ctx = gsap.context(() => {
      gsap.fromTo(".sw-zoom", { scale: 1.45 }, { scale: 1.25, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const move = (e: RPointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    setSplit(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  const down = (e: RPointerEvent) => {
    touched.current = true;
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    move(e);
  };

  const left = Math.round(SWIRLS * Math.pow(1 - split, 1.6));
  const pct = Math.round(split * 100);

  return (
    <section id="transformation" ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black">
      <div
        ref={stage}
        className="absolute inset-0 cursor-ew-resize touch-pan-y select-none"
        onPointerDown={down}
        onPointerMove={(e) => dragging.current && move(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* each photo has the same zoom; the cut is made in screen space so it sits exactly on the line */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="sw-zoom absolute inset-0 origin-[50%_42%] will-change-transform">
            <img src="/img/A6-swirls.webp" alt="Black paint full of swirl marks before correction" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" draggable={false} />
          </div>
        </div>
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }}>
          <div className="sw-zoom absolute inset-0 origin-[50%_42%] will-change-transform">
            <img src="/img/A7-ceramic.webp" alt="The same paint after machine polishing and ceramic coating" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" draggable={false} />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,.75))]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black via-black/60 to-transparent" />

        {/* the polishing line */}
        <div className="pointer-events-none absolute inset-y-0 w-px bg-white/80 shadow-[0_0_24px_4px_rgba(255,122,0,.55)]" style={{ left: `${split * 100}%` }}>
          <span className="absolute left-1/2 top-[40%] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 bg-black/50 text-white backdrop-blur-md">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
          <span className="absolute right-9 top-[40%] mt-[17px] whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-flame" style={{ opacity: split > 0.12 ? 1 : 0 }}>
            After
          </span>
          <span className="absolute left-9 top-[40%] mt-[17px] whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-white/70" style={{ opacity: split < 0.88 ? 1 : 0 }}>
            Before
          </span>
        </div>
      </div>

      {/* counter, top right */}
      <div className="pointer-events-none absolute right-[5vw] top-[14vh] text-right md:top-[16vh]">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/50">Swirls remaining</p>
        <p className="mt-1 font-display text-[18vw] leading-none tabular-nums md:text-[9vw]">{left.toLocaleString("en-IN")}</p>
        <div className="ml-auto mt-3 h-px w-40 bg-white/15">
          <div className="h-full bg-flame shadow-[0_0_10px_#ff7a00]" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-flame">{pct}% corrected</p>
      </div>

      {/* title, bottom left */}
      <div className="pointer-events-none absolute bottom-[96px] left-[5vw] md:bottom-[8vh] right-[5vw]">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">Paint correction · Machine polish</p>
        <h2 className="mt-3 font-display text-[16vw] uppercase leading-[0.85] md:text-[7.5vw]">
          Erase every
          <br />
          <span className="text-flame">swirl.</span>
        </h2>
        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm text-white/70 md:text-base">
            Multi-stage machine polishing levels the clear coat until the swirls are gone, then ceramic locks the gloss in.
          </p>
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
            <span className="inline-block h-px w-8 bg-white/40" /> Drag the line to polish
          </p>
        </div>
      </div>
    </section>
  );
}
