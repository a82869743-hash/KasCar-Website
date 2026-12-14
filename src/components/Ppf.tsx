import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "../lib/smooth";
import ScrollSequence from "./ScrollSequence";
import { Button, Title } from "./ui";
import { waLink } from "../config/site";

const COLOURS = [
  { id: "orange", name: "Burnt Orange", sub: "Gloss colour PPF", hex: "#e8650f" },
  { id: "satin-black", name: "Satin Black", sub: "Satin colour PPF", hex: "#1c1c1e" },
  { id: "nardo", name: "Nardo Grey", sub: "Gloss colour PPF", hex: "#7d8287" },
  { id: "white", name: "Pearl White", sub: "Gloss colour PPF", hex: "#e9e6df" },
  { id: "blue", name: "Sky Blue", sub: "Gloss colour PPF", hex: "#3aa6e8" },
  { id: "purple", name: "Satin Purple", sub: "Satin colour PPF", hex: "#7b2fd0" },
  { id: "lime", name: "Lime Green", sub: "Gloss colour PPF", hex: "#9be22a" },
  { id: "gold", name: "Gold Chrome", sub: "Chrome film", hex: "#d4a017" },
];

const src = (i: number) => `/img/B3-${COLOURS[i].id}.webp`;

/** "Pick your wrap": colour cards on the left; a line of light sweeps the new film over the car. */
function ColourPicker() {
  const [active, setActive] = useState(0);
  const [layers, setLayers] = useState({ under: 0, over: 0, n: 0 });
  const over = useRef<HTMLImageElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // preload every film so a pick swaps instantly
    COLOURS.forEach((_, i) => (new Image().src = src(i)));
  }, []);

  // run the sweep after the new image is in the "over" layer
  useLayoutEffect(() => {
    if (!layers.n) return;
    tl.current?.kill();
    tl.current = gsap
      .timeline({ onComplete: () => setLayers((l) => ({ ...l, under: l.over })) })
      .fromTo(over.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power2.inOut" }, 0)
      .fromTo(line.current, { top: "0%", opacity: 1 }, { top: "100%", duration: 1.1, ease: "power2.inOut" }, 0)
      .to(line.current, { opacity: 0, duration: 0.25 });
  }, [layers.n]);

  const pick = (i: number) => {
    if (i === active) return;
    setActive(i);
    // whatever is showing now becomes the base, the new film sweeps over it
    setLayers((l) => ({ under: l.n ? l.over : l.under, over: i, n: l.n + 1 }));
  };

  const c = COLOURS[active];
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* the car */}
      <div className="absolute inset-x-0 top-[8%] h-[52%] lg:inset-y-0 lg:left-[26%] lg:right-0 lg:top-0 lg:h-auto">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,#000_14%,#000_92%,transparent)]">
          <img src={src(layers.under)} alt={`KasCar hypercar wrapped in ${COLOURS[layers.under].name}`} className="absolute inset-0 h-full w-full object-cover" />
          <img ref={over} src={src(layers.over)} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: layers.n ? undefined : "inset(0 0 100% 0)" }} />
          <div ref={line} className="pointer-events-none absolute inset-x-[6%] h-px opacity-0" style={{ background: "linear-gradient(90deg,transparent,#fff 20%,#fff 80%,transparent)", boxShadow: "0 0 18px 3px rgba(255,255,255,.75), 0 0 60px 14px rgba(255,122,0,.35)" }} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-black via-black/80 to-transparent lg:block" />

      {/* title + colour cards */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-[5vw] pb-[96px] md:pb-[5vh] lg:inset-y-0 lg:right-auto lg:flex lg:w-[460px] lg:flex-col lg:justify-center lg:pb-[4vh] lg:pl-[5vw] lg:pr-0 lg:pt-[88px] lg:box-content">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">Colour PPF · Studio</p>
        <h3 className="mt-2 font-display text-[14vw] uppercase leading-[0.85] lg:text-[min(4.6vw,9vh)]">
          Pick your <span className="text-flame">wrap.</span>
        </h3>
        <div className="-mx-[5vw] mt-5 flex snap-x gap-2 overflow-x-auto px-[5vw] pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-1.5 lg:overflow-visible lg:px-0">
          {COLOURS.map((col, i) => (
            <button
              key={col.id}
              onClick={() => pick(i)}
              aria-label={`Wrap colour: ${col.name}`}
              aria-pressed={i === active}
              className={`flex shrink-0 snap-start items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300 lg:min-w-0 lg:py-[min(1.1vh,10px)] ${
                i === active ? "border-white bg-white text-black" : "border-white/10 bg-black/40 text-white backdrop-blur hover:border-white/35"
              }`}
            >
              <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-black/20" style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${col.hex} 55%, white), ${col.hex} 60%)` }} />
              <span>
                <span className="block whitespace-nowrap text-sm font-semibold leading-tight">{col.name}</span>
                <span className={`block whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] ${i === active ? "text-black/55" : "text-white/45"}`}>{col.sub}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4 lg:mt-[2.5vh]">
          <Button href={waLink(`Hi KasCar! I'd like a quote for ${c.name} colour PPF on my car.`)}>Book {c.name}</Button>
          <Link to="/customize" className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-flame">
            Build the full car →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Ppf() {
  const hand = useRef<HTMLDivElement>(null);
  const pickerLayer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hand-img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: hand.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, hand);
    return () => ctx.revert();
  }, []);

  return (
    <div id="ppf">

      <ScrollSequence
        name="V4-ppf-wrap"
        length={5}
        onProgress={(p) => {
          const el = pickerLayer.current;
          if (!el) return;
          const o = Math.min(1, Math.max(0, (p - 0.72) / 0.08));
          el.style.opacity = String(o);
          el.style.pointerEvents = o > 0.6 ? "auto" : "none";
        }}
        overlay={
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[28vh] bg-gradient-to-b from-black to-transparent" />
          </>
        }
        captions={[
          {
            from: 0,
            to: 0.4,
            className: "left-[6%] top-[18%]",
            content: (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">Paint protection film</p>
                <h2 className="mt-3 font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                  Coloured <span className="text-flame">PPF</span>
                </h2>
                <p className="mt-4 max-w-sm text-white/70">A new colour that also protects your paint — and peels off clean whenever you want.</p>
              </div>
            ),
          },
          {
            from: 0.4,
            to: 0.72,
            className: "left-[6%] top-[18%]",
            content: (
              <p className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">
                Black in.
                <br />
                <span className="text-flame">Orange out.</span>
              </p>
            ),
          },
        ]}
      >
        {/* after the wrap finishes, the same stage turns into the colour picker */}
        <div ref={pickerLayer} className="absolute inset-0 z-20" style={{ opacity: 0, pointerEvents: "none" }}>
          <ColourPicker />
        </div>
      </ScrollSequence>

      <section ref={hand} className="relative grid min-h-screen items-center overflow-hidden bg-black md:grid-cols-2">
        {/* soft join with the colour picker above */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-black to-transparent" />
        <div className="relative h-[60vh] overflow-hidden md:h-full">
          <img src="/img/B5-ppf-hand.webp" alt="Gloved hand squeegeeing orange paint protection film onto a headlight" className="hand-img absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent md:bg-gradient-to-r md:from-transparent md:to-black" />
        </div>
        <div className="px-[5vw] py-20 md:pl-12">
          <Title className="text-[14vw] md:text-[6vw]" lines={["No paint.", <span className="text-flame">Laid by hand.</span>]} />
          <ul className="mt-10 grid gap-5">
            {[
              ["Self-healing", "Light scratches disappear with heat from the sun."],
              ["Reversible", "Peels off clean — your factory paint stays untouched."],
              ["Dedicated PPF room", "Installed in a sealed, dust-controlled room."],
              ["Edge-wrapped", "Tucked panel edges, no visible seams."],
            ].map(([t, d]) => (
              <li key={t} data-reveal className="flex gap-4 border-b border-line pb-5">
                <span className="mt-1 text-flame">◆</span>
                <div>
                  <p className="font-display text-2xl uppercase">{t}</p>
                  <p className="text-sm text-white/60">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
