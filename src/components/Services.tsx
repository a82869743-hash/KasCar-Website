import type { MouseEvent } from "react";
import { Kicker, Title } from "./ui";

const SERVICES = [
  { title: "Ceramic Coating", text: "A hard, hydrophobic glass layer — water beads, dirt slides off and the wet-look gloss lasts for years.", price: "14,999", tag: "Most booked" },
  { title: "Colour PPF", text: "Self-healing urethane film in eight colours. Change the look and armour the paint in one go.", price: "49,999", tag: "New" },
  { title: "Paint Correction", text: "Machine polishing that removes swirls, oxidation and light scratches to reveal a true mirror finish.", price: "7,999" },
  { title: "Interior Detailing", text: "Steam, extraction, leather conditioning and odour removal — a cabin that feels factory fresh.", price: "3,499" },
  { title: "Graphene Coating", text: "Next-gen coating with better heat dispersion and fewer water spots. Built for daily drivers.", price: "19,999" },
  { title: "Wheels, Glass & Trim", text: "Wheel coating, glass repellent, headlight restoration and trim revival — the finishing touches.", price: "1,999" },
];

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function Services() {
  return (
    <section id="services" className="hex-bg relative bg-black px-[5vw] py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Kicker>What we do</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={["Services built", <span className="text-flame">for obsessives.</span>]} />
        </div>
        <p data-reveal className="max-w-sm text-white/60">
          Prices shown are starting prices for hatchbacks and sedans. SUVs and exotics are quoted after inspection.
        </p>
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            data-reveal
            onMouseMove={spot}
            className="group relative flex min-h-80 flex-col overflow-hidden rounded-3xl border border-line bg-coal/80 p-8 backdrop-blur transition-colors duration-500 hover:border-flame/60"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,122,0,.16), transparent 45%)" }}
            />
            <div className="relative flex items-start justify-between">
              <span className="font-mono text-xs text-flame">0{i + 1}</span>
              {s.tag && <span className="rounded-full bg-flame/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-flame">{s.tag}</span>}
            </div>
            <h3 className="relative mt-10 font-display text-4xl uppercase">{s.title}</h3>
            <p className="relative mt-3 flex-1 text-sm text-white/65">{s.text}</p>
            <div className="relative mt-8 flex items-end justify-between border-t border-line pt-5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-mute">Starting at</span>
              <span className="font-display text-3xl">₹{s.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
