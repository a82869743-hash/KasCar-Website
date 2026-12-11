import type { MouseEvent } from "react";
import { Kicker, Title } from "./ui";
import { waLink } from "../config/site";

// Swap any img for a dedicated photo later (e.g. /img/S4-interior.webp).
const SERVICES = [
  { title: "Ceramic Coating", img: "/img/B4-macro.webp", text: "A hard, hydrophobic glass layer — water beads, dirt slides off and the wet-look gloss lasts for years.", price: "14,999", tag: "Most booked" },
  { title: "Colour PPF", img: "/img/B5-ppf-hand.webp", text: "Self-healing urethane film in eight colours. Change the look and armour the paint in one go.", price: "49,999", tag: "New" },
  { title: "Paint Correction", img: "/img/C3-polish.webp", text: "Machine polishing that removes swirls, oxidation and light scratches to reveal a true mirror finish.", price: "7,999" },
  { title: "Interior Detailing", img: "/img/S4-interior.webp", text: "Steam, extraction, leather conditioning and odour removal — a cabin that feels factory fresh.", price: "3,499" },
  { title: "Graphene Coating", img: "/img/C4-coat.webp", text: "Next-gen coating with better heat dispersion and fewer water spots. Built for daily drivers.", price: "19,999" },
  { title: "Wheels, Glass & Trim", img: "/img/A2-wheel.webp", text: "Wheel coating, glass repellent, headlight restoration and trim revival — the finishing touches.", price: "1,999" },
];

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function Services() {
  return (
    <section id="services" className="hex-bg relative bg-black px-[5vw] py-20 md:py-28">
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
          <a
            key={s.title}
            href={waLink(`Hi KasCar! I'm interested in ${s.title}. Can you share details and a quote?`)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${s.title} on WhatsApp`}
            data-reveal
            onMouseMove={spot}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-coal transition-colors duration-500 hover:border-flame/60"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/20 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6">
                <span className="rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-flame backdrop-blur">0{i + 1}</span>
                {s.tag && <span className="rounded-full bg-flame px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">{s.tag}</span>}
              </div>
              <h3 className="absolute bottom-4 left-7 right-7 font-display text-4xl uppercase leading-none">{s.title}</h3>
            </div>
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,122,0,.14), transparent 45%)" }}
            />
            <div className="relative flex flex-1 flex-col px-7 pb-7 pt-3">
              <p className="flex-1 text-sm text-white/65">{s.text}</p>
              <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-mute">Starting at</span>
                  <span className="font-display text-3xl">₹{s.price}</span>
                </div>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-flame">
                  Enquire <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
