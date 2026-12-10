import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/smooth";
import ScrollSequence from "./ScrollSequence";
import { Kicker, Title } from "./ui";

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
  const auto = useRef(true);
  const busy = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const curtainEl = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(0);

  const pick = (i: number, manual = false) => {
    if (manual) auto.current = false;
    if (busy.current || i === shown.current) return;
    busy.current = true;
    setActive(i);
    setCurtain(COLOURS[i].hex);
    const tl = gsap.timeline({ onComplete: () => void (busy.current = false) });
    tl.fromTo(curtainEl.current, { yPercent: -120 }, { yPercent: 0, duration: 0.75, ease: "power3.in" })
      .call(() => {
        shown.current = i;
        setVisible(i);
      })
      .to(curtainEl.current, { yPercent: 120, duration: 0.9, ease: "power3.out", delay: 0.05 });
  };

  useEffect(() => {
    // preload all colours, then auto-cycle while on screen
    COLOURS.forEach((c) => (new Image().src = `/img/B3-${c.id}.webp`));
    let inView = false;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.5 });
    io.observe(root.current!);
    const t = window.setInterval(() => {
      if (inView && auto.current) pick((shown.current + 1) % COLOURS.length);
    }, 3400);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const c = COLOURS[active];
  return (
    <div ref={root} className="relative h-[100svh] overflow-hidden bg-black">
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
      <div ref={curtainEl} className="pointer-events-none absolute inset-x-0 -top-[10%] h-[120%]" style={{ transform: "translateY(-120%)" }}>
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

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 px-[5vw] pb-[7vh] md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display text-[14vw] uppercase leading-[0.85] md:text-[7vw]">
            Eight colours.
            <br />
            <span style={{ color: c.hex === "#1c1c1e" ? "#9a9aa3" : c.hex }} className="transition-colors duration-500">
              Pick one.
            </span>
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
                onClick={() => pick(i, true)}
                aria-label={col.name}
                className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${i === active ? "scale-110 border-white" : "border-white/20"}`}
                style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${col.hex} 55%, white), ${col.hex} 60%)` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Ppf() {
  const hand = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hand-img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: hand.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, hand);
    return () => ctx.revert();
  }, []);

  return (
    <div id="ppf">
      <section className="bg-black px-[5vw] pb-16 pt-32">
        <Kicker>Colour PPF & wraps</Kicker>
        <Title className="mt-3 text-[14vw] md:text-[8vw]" lines={["Hate the colour?", <span className="text-flame">Change it.</span>]} />
        <p data-reveal className="mt-6 max-w-lg text-white/65">
          Colour paint-protection film changes your car's look and shields the factory paint underneath from chips,
          scratches and UV. Peel it off any day — the original paint is perfect underneath.
        </p>
      </section>

      <ScrollSequence
        name="V4-ppf-wrap"
        length={3.5}
        overlay={<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50" />}
        captions={[
          {
            from: 0,
            to: 0.5,
            className: "left-[6%] top-[18%]",
            content: <p className="font-display text-[15vw] uppercase leading-[0.85] md:text-[8vw]">Black in.</p>,
          },
          {
            from: 0.5,
            to: 1,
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
      />

      <ColourPicker />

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
