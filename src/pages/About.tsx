import { Button, Kicker, PageHero, Title, usePageTitle } from "../components/ui";
import { services } from "../config/services";
import { site } from "../config/site";

const STUDIO = [
  { img: "/img/gallery/g09.webp", title: "Dedicated work bays", text: "Separate bays for detailing and coating, so every car gets space, light and time." },
  { img: "/img/gallery/g08.webp", title: "Sealed PPF room", text: "A closed, dust-controlled room just for film installation — the cleanest way to lay PPF." },
  { img: "/img/gallery/g14.webp", title: "Separate washing bay", text: "Washing happens in its own bay, away from coating and film work." },
  { img: "/img/gallery/g06.webp", title: "Studio grid lighting", text: "Bright grid lights across the ceiling reveal every swirl and defect — nothing gets missed." },
];

const VALUES = [
  ["Honest advice", "We inspect first and recommend what your car actually needs — not the most expensive package."],
  ["Process over shortcuts", "Every service follows a fixed, step-by-step process. You can see it on each service page."],
  ["Premium products", "We use quality coatings, films and tools, applied by trained hands."],
  ["Easy for you", "Book on WhatsApp, get pick & drop, and get your car back when we promise."],
];

export default function About() {
  usePageTitle("About");
  return (
    <>
      <PageHero
        kicker="About KasCar"
        title={["Where automotive", <span className="text-flame">excellence begins.</span>]}
        sub={`${site.legalName} is a premium car care studio in ${site.city} — built for people who care about their cars as much as we do.`}
        img="/img/B6-golden-hour.webp"
      />

      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Our story</Kicker>
            <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["Built for cars", <span className="text-flame">done properly.</span>]} />
            <div data-reveal className="mt-6 grid gap-4 text-lg text-white/70">
              <p>KasCar started with a simple idea: car care in {site.city} should be done the way enthusiasts would do it themselves — carefully, in a proper studio, with the right products and no shortcuts.</p>
              <p>Today our studio on Gotri – Vasna Road brings {services.length} services under one roof — from a premium wash and full detailing to ceramic and graphene coatings, paint protection film, colour PPF, wraps, denting & painting, accessories and modifications.</p>
            </div>
          </div>
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
            <img src="/img/gallery/g02.webp" alt="KasCar studio bays and PPF room" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="hex-bg border-t border-line bg-black px-[5vw] py-20 md:py-28">
        <Kicker>The studio</Kicker>
        <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["A space made", <span className="text-flame">for detail.</span>]} />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {STUDIO.map((s) => (
            <article key={s.title} data-reveal className="group overflow-hidden rounded-3xl border border-line bg-coal">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="p-7">
                <h3 className="font-display text-3xl uppercase">{s.title}</h3>
                <p className="mt-2 text-white/65">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-coal px-[5vw] py-20 md:py-28">
        <Kicker>How we work</Kicker>
        <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["What we", <span className="text-flame">stand for.</span>]} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {VALUES.map(([t, d], i) => (
            <div key={t} data-reveal className="bg-black p-8 md:p-10">
              <span className="font-mono text-xs text-flame">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-3xl uppercase">{t}</h3>
              <p className="mt-2 text-white/65">{d}</p>
            </div>
          ))}
        </div>
        <div data-reveal className="mt-14 flex flex-wrap gap-3">
          <Button link="/services">Our services</Button>
          <Button link="/gallery" variant="ghost">See the studio</Button>
        </div>
      </section>
    </>
  );
}
