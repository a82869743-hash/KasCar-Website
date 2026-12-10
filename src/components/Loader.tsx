import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { SEQUENCES, frameUrl, loadImage } from "../lib/frames";

// Wheel centres measured on car-cutout.webp (percent of width / height).
const WHEELS = [
  { x: 19.77, y: 68.95 },
  { x: 78.5, y: 69.2 },
];
const WHEEL_SIZE = 15.63; // % of car width

const WORD = "DETAILING";
const BRAND = "KASCAR";

/** Assets the first screens need, so the site is ready when the loader leaves. */
function criticalAssets() {
  const urls = ["/img/car-cutout.webp", "/img/wheel-cutout.webp", "/img/B1-studio-clean.webp"];
  // the Story opens on the wash video
  for (let i = 0; i < SEQUENCES["V2-wash-spray"]; i++) urls.push(frameUrl("V2-wash-spray", i));
  return urls;
}

export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(root);
    const shown = { p: 0 };
    let real = 0;
    let finished = false;

    const render = () => {
      const p = shown.p;
      if (counter.current) counter.current.textContent = String(Math.round(p));
      if (fill.current) fill.current.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p / 100})`;
    };

    const ctx = gsap.context(() => {
      // ── Intro: car rolls in, wheels spinning, word fades up
      gsap.set(q(".car"), { xPercent: -140 });
      gsap.set(q(".brand-letter"), { yPercent: -115 });
      gsap.set(q(".wheel"), { opacity: 1 });
      const intro = gsap.timeline();
      intro
        .from(q(".chrome"), { opacity: 0, y: 20, duration: 0.8, stagger: 0.08, ease: "power3.out" })
        .from(q(".word-outline"), { opacity: 0, scale: 1.08, duration: 1.4, ease: "power3.out" }, 0)
        .to(q(".car"), { xPercent: 0, duration: reduce ? 0.01 : 1.6, ease: "power3.out" }, 0.2)
        .to(q(".wheel"), { rotation: 900, duration: 1.6, ease: "power3.out" }, 0.2)
        .to(q(".wheel"), { opacity: 0, duration: 0.4 }, 1.5);

      // ── Counter chases the real loading progress (min ~2.6s so it reads as a moment)
      const minTime = reduce ? 0.3 : 2.6;
      const t0 = performance.now();
      const tick = () => {
        if (finished) return;
        const timeCap = Math.min(100, ((performance.now() - t0) / 1000 / minTime) * 100);
        const target = Math.min(real * 100, timeCap);
        shown.p += (target - shown.p) * 0.12;
        if (target - shown.p < 0.4) shown.p = target;
        render();
        if (shown.p >= 100) {
          finished = true;
          reveal();
        }
      };
      gsap.ticker.add(tick);

      // ── Reveal: DETAILING drops, KASCAR rises, headlights flash, car launches
      const reveal = () => {
        gsap.ticker.remove(tick);
        const tl = gsap.timeline({ onComplete: onDone });
        tl.to(q(".chrome"), { opacity: 0, duration: 0.4 })
          .to(q(".word-letter"), { yPercent: 115, duration: 0.6, stagger: 0.035, ease: "power3.in" }, 0)
          .to(q(".brand-letter"), { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power4.out" }, 0.55)
          .to(q(".headlight"), { opacity: 1, duration: 0.08, yoyo: true, repeat: 3 }, 0.9)
          .to(q(".headlight"), { opacity: 1, duration: 0.2 }, 1.3)
          .to(q(".taillight"), { opacity: 1, duration: 0.15 }, 1.3)
          .set(q(".wheel"), { opacity: 1 }, 1.55)
          // anticipation: weight shifts back
          .to(q(".car"), { xPercent: -3, duration: 0.35, ease: "power2.out" }, 1.55)
          .to(q(".wheel"), { rotation: "-=40", duration: 0.35 }, 1.55)
          // launch
          .to(q(".car"), { xPercent: 150, duration: 1.0, ease: "power3.in" }, 1.9)
          .to(q(".wheel"), { rotation: "+=1600", duration: 1.0, ease: "power3.in" }, 1.9)
          .to(q(".car-img"), { filter: "blur(3px)", duration: 0.6, ease: "power2.in" }, 2.3)
          .fromTo(q(".trail"), { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.9, ease: "power3.in" }, 1.95)
          .to(q(".trail"), { opacity: 0, duration: 0.5 }, 2.8)
          .to(q(".brand"), { scale: 1.06, duration: 1.2, ease: "power2.out" }, 1.9)
          // curtain up
          .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.0, ease: "power4.inOut" }, 2.85);
        if (reduce) tl.timeScale(4);
      };
    }, root);

    // ── Kick off loading
    const urls = criticalAssets();
    let done = 0;
    urls.forEach((u) =>
      loadImage(u).then(() => {
        done++;
        real = done / urls.length;
      }),
    );
    // never trap the visitor behind a slow network
    const bail = window.setTimeout(() => (real = 1), 12000);

    return () => {
      window.clearTimeout(bail);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-black"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-label="Loading"
      role="status"
    >
      {/* top chrome */}
      <div className="chrome flex items-center justify-between px-[5vw] pt-7 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
        <span>
          <span className="text-white">KAS</span>
          <span className="text-flame">CAR</span> / Detailing Studio
        </span>
        <span className="hidden sm:block">Ceramic · PPF · Correction</span>
      </div>

      {/* stage */}
      <div className="relative flex flex-1 items-center justify-center">
        {/* giant word */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[62%] text-center font-display leading-none">
          <div className="brand absolute inset-0 flex justify-center text-[20vw] text-flame">
            {BRAND.split("").map((l, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <span className="brand-letter inline-block">
                  {l}
                </span>
              </span>
            ))}
          </div>
          <div className="relative text-[20vw]">
            <div className="word-outline stroke-text flex justify-center">
              {WORD.split("").map((l, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <span className="word-letter inline-block">{l}</span>
                </span>
              ))}
            </div>
            <div
              ref={fill}
              className="absolute inset-0 flex justify-center text-flame"
              style={{ clipPath: "inset(0 100% 0 0)" }}
            >
              {WORD.split("").map((l, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <span className="word-letter inline-block">{l}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* car */}
        <div className="car relative mt-[14vh] w-[min(92vw,1180px)] will-change-transform">
          <div className="trail pointer-events-none absolute right-[92%] top-[38%] h-[22%] w-[120vw] origin-right bg-gradient-to-l from-flame via-ember/40 to-transparent opacity-0 blur-md" />
          <img src="/img/car-cutout.webp" alt="KasCar hypercar" className="car-img relative block w-full" draggable={false} />
          {WHEELS.map((w, i) => (
            <img
              key={i}
              src="/img/wheel-cutout.webp"
              alt=""
              className="wheel absolute aspect-square -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{ left: `${w.x}%`, top: `${w.y}%`, width: `${WHEEL_SIZE}%` }}
              draggable={false}
            />
          ))}
          <div className="headlight pointer-events-none absolute left-[86%] top-[44%] h-[22%] w-[22%] rounded-full bg-white/70 opacity-0 mix-blend-screen blur-2xl" />
          <div className="taillight pointer-events-none absolute left-[2%] top-[30%] h-[14%] w-[10%] rounded-full bg-red-600 opacity-0 mix-blend-screen blur-xl" />
          {/* floor reflection glow */}
          <div className="absolute -bottom-6 left-[10%] h-10 w-[80%] rounded-[50%] bg-flame/20 blur-2xl" />
        </div>
      </div>

      {/* bottom chrome */}
      <div className="chrome px-[5vw] pb-7">
        <div className="flex items-end justify-between">
          <div className="font-display text-[18vw] leading-[0.8] sm:text-[9vw]">
            <span ref={counter}>0</span>
            <span className="text-flame">%</span>
          </div>
          <p className="max-w-[12rem] pb-2 text-right font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
            Prepping the studio lights
          </p>
        </div>
        <div className="mt-5 h-px w-full bg-white/10">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-flame" />
        </div>
      </div>
    </div>
  );
}

/** Returning visitors: a one-second KASCAR flash instead of the full intro. */
export function QuickLoader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const q = gsap.utils.selector(root);
    const ctx = gsap.context(() => {
      gsap.set(q(".brand-letter"), { yPercent: 115 });
      gsap
        .timeline({ onComplete: onDone })
        .to(q(".brand-letter"), { yPercent: 0, duration: 0.5, stagger: 0.04, ease: "power4.out" })
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power4.inOut" }, 0.65);
    }, root);
    // start fetching the first frames meanwhile
    criticalAssets().slice(0, 12).forEach((u) => loadImage(u));
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div ref={root} className="fixed inset-0 z-[200] grid place-items-center bg-black" style={{ clipPath: "inset(0% 0% 0% 0%)" }} aria-label="Loading" role="status">
      <div className="flex font-display text-[22vw] leading-none md:text-[14vw]">
        {BRAND.split("").map((l, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <span className={`brand-letter inline-block ${i < 3 ? "text-white" : "text-flame"}`}>{l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
