import { useState } from "react";
import { Link } from "react-router-dom";
import { Kicker, Title } from "./ui";

// The four specialities on the KasCar signboard.
const ITEMS = [
  { title: "Paint Protection Film", tag: "PPF", slug: "paint-protection-film", img: "/img/B5-ppf-hand.webp", text: "Clear, self-healing film that keeps your factory paint safe from chips and scratches." },
  { title: "Graphene & Ceramic", tag: "Coatings", slug: "graphene-coating", img: "/img/C4-coat.webp", text: "Glass-hard coatings for deep gloss, water beading and easy washing — graphene for fewer water spots and better heat resistance." },
  { title: "Heat Control Film", tag: "Heat film", slug: "heat-control-film", img: "/img/services/heat-control-film.webp", text: "Window film that keeps the cabin cooler, blocks UV and cuts glare." },
  { title: "Exterior & Interior Restoration", tag: "Restoration", slug: "exterior-interior-detailing", img: "/img/S4-interior.webp", text: "Paint correction outside, deep cleaning inside — your car, brought back to its best." },
];

/** "Our specialization": four big rows; the hovered/tapped one shows its photo. */
export default function Specialization() {
  const [on, setOn] = useState(0);
  return (
    <section id="specialization" className="relative overflow-hidden bg-black px-[5vw] py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Kicker>Our specialization</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["What we're", <span className="text-flame">known for.</span>]} />
          <ul className="mt-10 border-t border-line">
            {ITEMS.map((it, i) => (
              <li key={it.slug} data-reveal className="border-b border-line">
                <Link
                  to={`/services/${it.slug}`}
                  onMouseEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  className="group flex items-center gap-5 py-6 md:py-7"
                >
                  <span className={`font-mono text-xs transition-colors ${on === i ? "text-flame" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className={`block font-display text-3xl uppercase leading-none transition-colors md:text-5xl ${on === i ? "text-white" : "text-white/45"}`}>{it.title}</span>
                    <span className={`grid transition-[grid-template-rows] duration-500 ${on === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-sm text-white/65 md:text-base">{it.text}</span>
                      </span>
                    </span>
                  </span>
                  <span className={`text-2xl transition-all duration-300 ${on === i ? "translate-x-0 text-flame opacity-100" : "-translate-x-2 opacity-0"}`}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line max-lg:hidden">
          {ITEMS.map((it, i) => (
            <img
              key={it.slug}
              src={it.img}
              alt={it.title}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${on === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute bottom-6 left-6 rounded-full bg-flame px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-black">{ITEMS[on].tag}</span>
        </div>
      </div>
    </section>
  );
}
