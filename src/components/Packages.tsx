import { useState } from "react";
import { Button, Kicker, Title } from "./ui";
import { waLink } from "../config/site";

const SIZES = ["Hatchback", "Sedan", "SUV"] as const;
type Size = (typeof SIZES)[number];

// ⚠️ SAMPLE PRICES — set your real prices per car size.
const PLANS = [
  {
    name: "Fresh",
    price: { Hatchback: "2,499", Sedan: "2,999", SUV: "3,499" },
    time: "3 hrs",
    badge: "",
    items: ["Snow-foam & hand wash", "Wheel & tyre deep clean", "Interior vacuum & wipe-down", "Glass inside & out", "Tyre dressing"],
  },
  {
    name: "Gloss",
    price: { Hatchback: "9,999", Sedan: "11,999", SUV: "13,999" },
    time: "1 day",
    featured: true,
    badge: "Most popular",
    items: ["Everything in Fresh", "Full decontamination & clay", "1-stage paint correction", "Interior deep clean & steam", "6-month sealant"],
  },
  {
    name: "Armour",
    price: { Hatchback: "24,999", Sedan: "29,999", SUV: "34,999" },
    time: "2–3 days",
    badge: "Best value",
    items: ["Everything in Gloss", "2-stage paint correction", "9H ceramic coating — 3 yrs", "Wheel & glass coating", "Free first maintenance wash"],
  },
];

// what each plan includes, for the compare table
const FEATURES: [string, boolean, boolean, boolean][] = [
  ["Snow-foam & hand wash", true, true, true],
  ["Wheel & tyre deep clean", true, true, true],
  ["Interior vacuum & glass", true, true, true],
  ["Decontamination & clay", false, true, true],
  ["Paint correction", false, true, true],
  ["Interior deep clean & steam", false, true, true],
  ["Paint protection", false, true, true],
  ["9H ceramic coating (3 yrs)", false, false, true],
  ["Wheel & glass coating", false, false, true],
  ["Free maintenance wash", false, false, true],
];

export default function Packages() {
  const [size, setSize] = useState<Size>("Hatchback");
  const [compare, setCompare] = useState(false);

  const pill = (on: boolean) =>
    `rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${on ? "bg-flame text-black" : "text-white/60 hover:text-white"}`;

  return (
    <section id="packages" className="relative bg-black px-[5vw] pb-20 pt-12 md:pb-28 md:pt-16">
      <div className="text-center">
        <Kicker>Packages</Kicker>
        <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={[<>Pick your <span className="text-flame">level of shine.</span></>]} />
        <p data-reveal className="mx-auto mt-5 max-w-md text-white/60">Pick your car size. Exotics and modified cars are quoted after a free inspection.</p>

        <div data-reveal className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <div role="tablist" aria-label="Car size" className="inline-flex rounded-full border border-line bg-coal p-1">
            {SIZES.map((s) => (
              <button key={s} role="tab" aria-selected={s === size} onClick={() => setSize(s)} className={pill(s === size)}>
                {s}
              </button>
            ))}
          </div>
          <button onClick={() => setCompare((c) => !c)} className="rounded-full border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-flame hover:text-white">
            {compare ? "Show cards" : "Compare all"}
          </button>
        </div>
      </div>

      {compare ? (
        <div className="mx-auto mt-14 max-w-5xl overflow-x-auto rounded-3xl border border-line bg-coal">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="p-5 font-mono text-[10px] font-normal uppercase tracking-widest text-mute">{size}</th>
                {PLANS.map((p) => (
                  <th key={p.name} className={`p-5 text-center ${p.featured ? "bg-flame/10" : ""}`}>
                    <span className="block font-display text-3xl uppercase">{p.name}</span>
                    <span className="font-display text-xl text-flame">₹{p.price[size]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map(([f, ...has]) => (
                <tr key={f} className="border-b border-line/60 last:border-0">
                  <td className="p-4 pl-5 text-white/75">{f}</td>
                  {has.map((h, i) => (
                    <td key={i} className={`p-4 text-center ${PLANS[i].featured ? "bg-flame/10" : ""}`}>
                      {h ? <span className="text-flame">✓</span> : <span className="text-white/20">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-5 font-mono text-[10px] uppercase tracking-widest text-mute">Time</td>
                {PLANS.map((p) => (
                  <td key={p.name} className={`p-5 text-center font-mono text-xs ${p.featured ? "bg-flame/10" : ""}`}>
                    {p.time}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mx-auto mt-16 grid max-w-6xl gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-3xl border p-9 ${
                p.featured ? "border-flame bg-gradient-to-b from-flame/15 to-coal shadow-[0_40px_120px_-40px_rgba(255,122,0,.6)] lg:-translate-y-4" : "border-line bg-coal"
              }`}
            >
              {p.badge && (
                <span className={`absolute -top-3 left-9 rounded-full px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${p.featured ? "bg-flame text-black" : "border border-flame bg-black text-flame"}`}>
                  {p.badge}
                </span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-4xl uppercase">{p.name}</h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-mute">{p.time}</span>
              </div>
              <p className="mt-6 font-display text-6xl">
                <span className="align-top text-2xl text-flame">₹</span>
                {p.price[size]}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-mute">{size}</p>
              <ul className="mt-8 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 border-b border-line pb-3 text-sm text-white/75">
                    <span className="text-flame">✓</span>
                    {it}
                  </li>
                ))}
              </ul>
              <Button className="mt-9 justify-center" variant={p.featured ? "solid" : "ghost"} href={waLink(`Hi KasCar! I'd like to book the ${p.name} package for my ${size.toLowerCase()}.`)}>
                Book {p.name}
              </Button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
