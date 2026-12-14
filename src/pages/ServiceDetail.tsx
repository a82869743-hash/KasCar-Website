import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap } from "../lib/smooth";
import { Button, Kicker, PageHero, Title } from "../components/ui";
import { ServiceCard } from "../components/Services";
import { getService, services } from "../config/services";
import { serviceSeo } from "../config/serviceSeo";
import { site, waLink } from "../config/site";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  const steps = useRef<HTMLOListElement>(null);

  // the orange line fills as you scroll through the process
  useEffect(() => {
    if (!steps.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".step-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: steps.current, start: "top 70%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".step-dot").forEach((d) =>
        gsap.fromTo(d, { backgroundColor: "#232327", color: "#9a9aa3" }, { backgroundColor: "#ff7a00", color: "#000", duration: 0.3, scrollTrigger: { trigger: d, start: "top 62%", toggleActions: "play none none reverse" } }),
      );
    }, steps);
    return () => ctx.revert();
  }, [slug]);

  if (!s) return <NotFound />;
  const idx = services.indexOf(s);
  const more = [1, 2, 3].map((k) => services[(idx + k) % services.length]);
  const enquire = waLink(`Hi KasCar! I'm interested in ${s.title}. Can you share details and a quote?`);

  return (
    <>
      <PageHero
        kicker={`Service ${String(idx + 1).padStart(2, "0")} / ${services.length}`}
        title={s.title.split(" & ").length > 1 ? [s.title.split(" & ")[0] + " &", <span className="text-flame">{s.title.split(" & ")[1]}</span>] : [<span className="text-flame">{s.title}</span>]}
        sub={s.short}
        img={s.img}
      >
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          <Button href={enquire}>Enquire on WhatsApp</Button>
          <Button href={`tel:${site.phone.replace(/\s/g, "")}`} variant="ghost">Call {site.phone}</Button>
        </div>
      </PageHero>

      {/* overview */}
      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Kicker>Overview</Kicker>
            <p data-reveal className="mt-5 text-xl leading-relaxed text-white/85 md:text-2xl">{s.intro}</p>
            <p data-reveal className="mt-8 border-l-2 border-flame pl-5 text-white/65">
              <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-flame">Ideal for</span>
              {s.ideal}
            </p>
          </div>
          <div>
            <Kicker>What you get</Kicker>
            <ul className="mt-5 grid gap-3">
              {s.benefits.map((b) => (
                <li key={b} data-reveal className="flex items-center gap-4 rounded-2xl border border-line bg-coal px-6 py-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-flame text-sm font-bold text-black">✓</span>
                  <span className="text-lg">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="hex-bg border-t border-line bg-black px-[5vw] py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker>The process</Kicker>
            <Title className="mt-3 text-[13vw] md:text-[5.5vw]" lines={[`${s.steps.length} steps.`, <span className="text-flame">No shortcuts.</span>]} />
            <p data-reveal className="mt-6 max-w-sm text-white/60">This is exactly what happens to your car, from the moment it rolls into the studio to the moment you get the keys back.</p>
          </div>
          <ol ref={steps} className="relative">
            <span className="absolute bottom-6 left-[19px] top-6 w-px bg-line" />
            <span className="step-fill absolute bottom-6 left-[19px] top-6 w-px origin-top bg-flame" />
            {s.steps.map((st, i) => (
              <li key={st.title} data-reveal className="relative flex gap-6 pb-10 last:pb-0">
                <span className="step-dot relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-line font-mono text-xs text-mute">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-2xl border border-line bg-coal p-6 md:p-7">
                  <h3 className="font-display text-3xl uppercase md:text-4xl">{st.title}</h3>
                  <p className="mt-3 text-white/65">{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* questions people ask (also given to Google & AI search as FAQ data) */}
      {serviceSeo[s.slug]?.faqs.length ? (
        <section className="border-t border-line bg-black px-[5vw] py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Kicker>{s.title} FAQ</Kicker>
              <Title className="mt-3 text-[13vw] md:text-[5vw]" lines={["Good", <span className="text-flame">questions.</span>]} />
              <p data-reveal className="mt-6 max-w-sm text-white/60">What Vadodara car owners ask us most about {s.title.toLowerCase()}.</p>
            </div>
            <div className="border-t border-line">
              {serviceSeo[s.slug].faqs.map((f, i) => (
                <details key={f.q} data-reveal open={i === 0} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-2xl uppercase transition-colors group-open:text-flame md:text-3xl">{f.q}</h3>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-all duration-300 group-open:rotate-45 group-open:border-flame group-open:bg-flame group-open:text-black">+</span>
                  </summary>
                  <p className="max-w-xl pb-6 text-white/65">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* CTA */}
      <section className="relative overflow-hidden px-[5vw] py-20 md:py-28">
        <img src="/img/B1-studio-clean.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="relative max-w-2xl">
          <Kicker>Book {s.title}</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Ready to", <span className="text-flame">book?</span>]} />
          <p data-reveal className="mt-5 text-white/70">Message us your car model and we'll share the price and the next available slot. Pick & drop available · Open {site.hoursShort}.</p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Button href={enquire}>Get a quote</Button>
            <Button link="/contact" variant="ghost">Visit the studio</Button>
          </div>
        </div>
      </section>

      {/* more */}
      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <Title className="text-[11vw] md:text-[4.5vw]" lines={["More", <span className="text-flame">services</span>]} />
          <Link to="/services" className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-flame">All services →</Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {more.map((m) => (
            <ServiceCard key={m.slug} s={m} i={services.indexOf(m)} />
          ))}
        </div>
      </section>
    </>
  );
}
