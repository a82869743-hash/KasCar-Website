import { Button, Kicker, PageHero, Title } from "../components/ui";
import { site } from "../config/site";

const STATS = [
  ["4+", "Years in detailing & paint protection"],
  ["5,000+", "Vehicles served"],
  ["5,000", "Sq. ft. facility"],
  ["3", "Dedicated PPF installation spaces"],
];

const STUDIO = [
  { img: "/img/gallery/g09.webp", title: "Dedicated work bays", text: "Separate bays for detailing and coating, so every car gets space, light and time." },
  { img: "/img/gallery/g08.webp", title: "Three PPF spaces", text: "Three closed, dedicated spaces just for film installation — the cleanest way to lay PPF." },
  { img: "/img/gallery/g14.webp", title: "Separate washing bay", text: "Washing happens in its own bay, away from coating and film work." },
  { img: "/img/gallery/g06.webp", title: "Studio grid lighting", text: "Bright grid lights across the ceiling reveal every swirl and defect — nothing gets missed." },
];

const DIFFERENT = [
  ["Everything under one roof", "Detailing, paint protection, coatings, accessories, customisation and modifications — one place for everything your car needs."],
  ["Expertise & craftsmanship", "Skilled hands, specialised workspaces and advanced equipment, with meticulous work on every panel."],
  ["Quality without compromise", "Quality products and fixed, professional processes — the same high standard on every car."],
  ["Customer first", "Transparency and honest recommendations. We'd rather earn a long-term relationship than sell a bigger package."],
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="About KASCAR"
        title={["More than", <span className="text-flame">automotive care.</span>]}
        sub={`A commitment to excellence. Premium detailing, PPF, coatings and customisation for cars and bikes on Gotri – Vasna Road, ${site.city}.`}
        img="/img/B6-golden-hour.webp"
      />

      {/* the name */}
      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Our story</Kicker>
            <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["“It's your car,", <span className="text-flame">Kaushik.”</span>]} />
            <div data-reveal className="mt-6 grid gap-4 text-lg text-white/70">
              <p>Customers handing over their keys to our founder, Kaushik, would often say just that. That trust gave us our name: <span className="text-white">KASCAR — Kaushik's Car.</span></p>
              <p>Detailing is where it all began, and it's still our forte. What started as a passion has grown into a destination where every automotive need meets expertise and a proper customer experience — premium detailing, paint protection film, ceramic coatings, accessories, customisation and modifications, all under one roof.</p>
            </div>
          </div>
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
            <img src="/img/gallery/g02.webp" alt="KASCAR studio bays and PPF installation space" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* at a glance */}
      <section className="border-t border-line bg-black px-[5vw] py-16 md:py-20">
        <Kicker>KASCAR at a glance</Kicker>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} data-reveal className="bg-coal p-7 md:p-10">
              <p className="font-display text-[14vw] leading-none text-flame md:text-[5vw]">{n}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* the studio */}
      <section className="hex-bg border-t border-line bg-black px-[5vw] py-20 md:py-28">
        <Kicker>The studio</Kicker>
        <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["5,000 sq. ft.", <span className="text-flame">made for detail.</span>]} />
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

      {/* what makes us different */}
      <section className="border-t border-line bg-coal px-[5vw] py-20 md:py-28">
        <Kicker>What makes KASCAR different</Kicker>
        <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["Why owners", <span className="text-flame">trust us.</span>]} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {DIFFERENT.map(([t, d], i) => (
            <div key={t} data-reveal className="bg-black p-8 md:p-10">
              <span className="font-mono text-xs text-flame">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-3xl uppercase">{t}</h3>
              <p className="mt-2 text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* philosophy */}
      <section className="border-t border-line bg-black px-[5vw] py-24 md:py-36">
        <Kicker>Our philosophy</Kicker>
        <blockquote data-reveal className="mt-6 max-w-5xl font-display text-[10vw] uppercase leading-[0.95] md:text-[5.2vw]">
          Promises create expectations. <span className="text-flame">Workmanship builds trust.</span>
        </blockquote>
        <p data-reveal className="mt-8 max-w-xl text-lg text-white/65">
          Every car that comes in carries an expectation, and every car we hand back carries our responsibility. Every car matters, every detail counts, and every relationship is worth building.
        </p>
      </section>

      {/* vision */}
      <section className="relative overflow-hidden border-t border-line px-[5vw] py-20 md:py-28">
        <img src="/img/B1-studio-clean.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        <div className="relative max-w-2xl">
          <Kicker>Our vision</Kicker>
          <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["Beyond one", <span className="text-flame">location.</span>]} />
          <p data-reveal className="mt-5 text-lg text-white/70">
            We're building KASCAR into India's leading multi-brand automotive care and customisation chain — places where owners can protect, enhance and personalise their vehicles with complete confidence, in every city.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Button link="/services">Our services</Button>
            <Button link="/franchise" variant="ghost">Partner with us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
