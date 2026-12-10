import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/smooth";
import ScrollSequence from "./ScrollSequence";
import { Button, Kicker, Title } from "./ui";
import { waLink } from "../config/site";

const COLOURS = [
  { id: "orange", name: "Gloss Burnt Orange", hex: "#e8650f" },
  { id: "satin-black", name: "Satin Black", hex: "#1c1c1e" },
  { id: "nardo", name: "Nardo Grey", hex: "#7d8287" },
  { id: "white", name: "Pearl White", hex: "#e9e6df" },
  { id: "blue", name: "Gloss Sky Blue", hex: "#3aa6e8" },
  { id: "purple", name: "Satin Purple", hex: "#7b2fd0" },
  { id: "lime", name: "Lime Green", hex: "#9be22a" },
  { id: "gold", name: "Gold Chrome", hex: "#d4a017" },
];

/** Full-screen colour picker: a silky film curtain sweeps down and changes the car. */
function ColourPicker() {
  const [active, setActive] = useState(0);
  const [curtain, setCurtain] = useState(COLOURS[0].hex);
  const shown = useRef(0);
  const busy = useRef(false);
  const queued = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const curtainEl = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(0);

  // Only changes when a swatch is clicked. A click during a sweep is queued, not lost.
  const pick = (i: number) => {
    if (busy.current) {
      queued.current = i;
      setActive(i);
      return;
    }
    if (i === shown.current) return;
    busy.current = true;
    setActive(i);
    setCurtain(COLOURS[i].hex);
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        const next = queued.current;
        queued.current = null;
        if (next !== null && next !== shown.current) pick(next);
      },
    });
    tl.fromTo(curtainEl.current, { yPercent: -120 }, { yPercent: 0, duration: 0.5, ease: "power2.in" })
      .call(() => {
        shown.current = i;
        setVisible(i);
      })
      .to(curtainEl.current, { yPercent: 120, duration: 0.6, ease: "power2.out" });
  };

  useLayoutEffect(() => {
    gsap.set(curtainEl.current, { yPercent: -120 });
  }, []);

  useEffect(() => {
    // preload all colours so a click swaps instantly behind the curtain
    COLOURS.forEach((c) => (new Image().src = `/img/B3-${c.id}.webp`));
  }, []);

  const c = COLOURS[active];
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden bg-black">
      {COLOURS.map((col, i) => (
        <img
          key={col.id}
          src={`/img/B3-${col.id}.webp`}
          alt={`KasCar hypercar wrapped in ${col.name}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === visible ? "opacity-100" : "opacity-0"}`}
          loading="lazy"
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/50" />

      {/* the film curtain */}
      <div ref={curtainEl} className="pointer-events-none absolute inset-x-0 -top-[10%] h-[120%]">
        <div
          className="absolute inset-0"
          style={{
            background: `repeating-linear-gradient(90deg, ${curtain} 0%, color-mix(in srgb, ${curtain} 55%, white) 3%, ${curtain} 6.5%, color-mix(in srgb, ${curtain} 60%, black) 10%, ${curtain} 13%)`,
          }}
        />
        <svg className="absolute -bottom-[60px] left-0 h-[61px] w-full" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0 0 H1200 V18 C1100 60 1000 2 900 30 C800 58 700 6 600 32 C500 58 400 4 300 30 C200 56 100 8 0 34Z" fill={curtain} />
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-8 px-[5vw] pb-[7vh] [text-shadow:0_2px_30px_rgba(0,0,0,.6)] md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display text-[14vw] uppercase leading-[0.85] md:text-[7vw]">
            Eight colours.
            <br />
            <span className="text-flame">Pick one.</span>
          </h3>
        </div>
        <div className="md:text-right">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-white/80 md:justify-end">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.hex }} /> {c.name}
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            {COLOURS.map((col, i) => (
              <button
                key={col.id}
                onClick={() => pick(i)}
                aria-label={col.name}
                className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${i === active ? "scale-110 border-white" : "border-white/20"}`}
                style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${col.hex} 55%, white), ${col.hex} 60%)` }}
              />
            ))}
          </div>
          <Button className="mt-6 [text-shadow:none]" href={waLink(`Hi KasCar! I'd like a quote for ${c.name} colour PPF on my car.`)}>
            Book {c.name}
          </Button>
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
      <section className="relative overflow-hidden bg-black px-[5vw] pb-24 pt-32">
        <div className="pointer-events-none absolute -right-[10%] top-1/3 h-[60%] w-[60%] rounded-full bg-flame/10 blur-[140px]" />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Kicker>Colour PPF & wraps</Kicker>
            <Title className="mt-3 text-[14vw] md:text-[8vw] lg:text-[6.2vw]" lines={["Hate the colour?", <span className="text-flame">Change it.</span>]} />
            <p data-reveal className="mt-6 max-w-md text-white/65">
              Colour PPF changes the look and protects the factory paint underneath. Peel it off any day — the original is perfect.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-2">
              {["Self-healing", "Reversible", "10-year film"].map((t) => (
                <span key={t} className="rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* colour teaser: four of the eight finishes */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {COLOURS.filter((c) => ["satin-black", "orange", "blue", "lime"].includes(c.id)).map((c, i) => (
              <div key={c.id} className={i % 2 ? "translate-y-8" : ""}>
              <figure data-reveal className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <img
                  src={`/img/B3-${c.id}.webp`}
                  alt={`Hypercar wrapped in ${c.name}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-[1.35] object-cover transition-transform duration-700 group-hover:scale-[1.45]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <figcaption className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 backdrop-blur">
                  <span className="h-2 w-2 rounded-full" style={{ background: c.hex }} />
                  {c.name}
                </figcaption>
              </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            content: <p className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">Black in.</p>,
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
              ["10-year film", "Premium urethane with a written warranty."],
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
