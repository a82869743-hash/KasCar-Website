import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { Button, Kicker, Title } from "./ui";
import { getService, services, type Service } from "../config/services";

// Home page picks, in KasCar's order (each opens its service page).
const HOME: { slug: string; title?: string; short?: string }[] = [
  { slug: "paint-protection-film" },
  { slug: "ceramic-coating", title: "Ceramic & Graphene Coating", short: "Glass-hard coatings for deep gloss, water beading and easy washing. Graphene adds fewer water spots and better heat resistance." },
  { slug: "heat-control-film" },
  { slug: "customisation", title: "Modification & Customisation", short: "Styling, accents and performance-look upgrades, planned with you and fitted in-house." },
  { slug: "colour-ppf" },
];
const homeCards: Service[] = HOME.map((h) => ({ ...getService(h.slug)!, ...(h.title ? { title: h.title } : {}), ...(h.short ? { short: h.short } : {}) }));

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Service cards — each opens its own page with the full process. */
export function ServiceCard({ s, i, className = "", big = false }: { s: (typeof services)[number]; i: number; className?: string; big?: boolean }) {
  return (
    <Link
      to={`/services/${s.slug}`}
      data-reveal
      onMouseMove={spot}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-coal transition-colors duration-500 hover:border-flame/60 ${className}`}
    >
      <div className={`relative overflow-hidden ${big ? "aspect-[4/3] lg:aspect-[16/9]" : "aspect-[4/3]"}`}>
        <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/20 to-transparent" />
        <span className="absolute left-6 top-6 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-flame backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="absolute bottom-4 left-7 right-7 font-display text-4xl uppercase leading-none">{s.title}</h3>
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,122,0,.14), transparent 45%)" }}
      />
      <div className="relative flex flex-1 flex-col px-7 pb-7 pt-3">
        <p className="flex-1 text-sm text-white/65">{s.short}</p>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5 font-mono text-[11px] uppercase tracking-widest">
          <span className="text-mute">{s.steps.length} step process</span>
          <span className="flex items-center gap-2 text-flame">
            See process <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Services() {
  return (
    <section id="services" className="hex-bg relative bg-black px-[5vw] py-20 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Kicker>What we do</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={["Services built", <span className="text-flame">for obsessives.</span>]} />
        </div>
        <p data-reveal className="max-w-sm text-white/60">
          {services.length} services under one roof. Tap any service to see exactly how we do it, step by step.
        </p>
      </div>
      {/* five on the home page: two wide on top, three below */}
      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {homeCards.map((s, i) => (
          <ServiceCard key={s.slug} s={s} i={i} big={i < 2} className={i < 2 ? `lg:col-span-3 ${i === 0 ? "md:col-span-2" : ""}` : "lg:col-span-2"} />
        ))}
      </div>
      <div data-reveal className="mt-12 flex justify-center">
        <Button link="/services">All {services.length} services</Button>
      </div>
    </section>
  );
}
