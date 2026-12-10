import { Button, Kicker, Title } from "./ui";
import { waLink } from "../config/site";

const PLANS = [
  { name: "Fresh", price: "2,499", time: "3 hrs", items: ["Snow-foam & hand wash", "Wheel & tyre deep clean", "Interior vacuum & wipe-down", "Glass inside & out", "Tyre dressing"] },
  {
    name: "Gloss",
    price: "9,999",
    time: "1 day",
    featured: true,
    items: ["Everything in Fresh", "Full decontamination & clay", "1-stage paint correction", "Interior deep clean & steam", "6-month sealant"],
  },
  { name: "Armour", price: "24,999", time: "2–3 days", items: ["Everything in Gloss", "2-stage paint correction", "9H ceramic coating — 3 yrs", "Wheel & glass coating", "Free first maintenance wash"] },
];

export default function Packages() {
  return (
    <section id="packages" className="relative bg-black px-[5vw] py-32">
      <div className="text-center">
        <Kicker>Packages</Kicker>
        <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={[<>Pick your <span className="text-flame">level of shine.</span></>]} />
        <p data-reveal className="mx-auto mt-5 max-w-md text-white/60">Hatchback & sedan prices. SUVs and exotics quoted after a free inspection.</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <article
            key={p.name}
            data-reveal
            className={`relative flex flex-col rounded-3xl border p-9 ${
              p.featured ? "border-flame bg-gradient-to-b from-flame/15 to-coal shadow-[0_40px_120px_-40px_rgba(255,122,0,.6)] lg:-translate-y-4" : "border-line bg-coal"
            }`}
          >
            {p.featured && <span className="absolute -top-3 left-9 rounded-full bg-flame px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">Most popular</span>}
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-4xl uppercase">{p.name}</h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-mute">{p.time}</span>
            </div>
            <p className="mt-6 font-display text-6xl">
              <span className="align-top text-2xl text-flame">₹</span>
              {p.price}
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {p.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-line pb-3 text-sm text-white/75">
                  <span className="text-flame">✓</span>
                  {it}
                </li>
              ))}
            </ul>
            <Button className="mt-9 justify-center" variant={p.featured ? "solid" : "ghost"} href={waLink(`Hi KasCar! I'd like to book the ${p.name} package.`)}>
              Book {p.name}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
