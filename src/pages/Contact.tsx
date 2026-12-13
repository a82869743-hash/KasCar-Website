import { Button, Kicker, PageHero, Title, usePageTitle } from "../components/ui";
import { BookingForm } from "../components/Finale";
import { mapsEmbed, mapsLink, site, waLink } from "../config/site";

export default function Contact() {
  usePageTitle("Contact");
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const CARDS = [
    { label: "Call", value: site.phone, href: tel },
    { label: "WhatsApp", value: site.phone, href: waLink("Hi KasCar!") },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Timings", value: `${site.hours[0].days} · ${site.hours[0].time}` },
  ];
  return (
    <>
      <PageHero
        kicker="Contact"
        title={["Let's talk", <span className="text-flame">cars.</span>]}
        sub="Call, WhatsApp or drop by the studio on Gotri – Vasna Road. Pick & drop available."
        img="/img/build/paint-red.webp"
      >
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          <Button href={waLink("Hi KasCar! I'd like to book a service.")}>WhatsApp us</Button>
          <Button href={tel} variant="ghost">Call {site.phone}</Button>
        </div>
      </PageHero>

      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => {
            const inner = (
              <>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-flame">{c.label}</p>
                <p className="mt-3 break-words font-display text-2xl uppercase md:text-3xl">{c.value}</p>
              </>
            );
            return c.href ? (
              <a key={c.label} data-reveal href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-3xl border border-line bg-coal p-7 transition-colors hover:border-flame">
                {inner}
              </a>
            ) : (
              <div key={c.label} data-reveal className="rounded-3xl border border-line bg-coal p-7">{inner}</div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div data-reveal className="relative min-h-[420px] overflow-hidden rounded-3xl border border-line lg:col-span-3">
            <iframe title="KasCar studio location" src={mapsEmbed} loading="lazy" className="absolute inset-0 h-full w-full grayscale invert-[.92] hue-rotate-180 contrast-[.9]" referrerPolicy="no-referrer-when-downgrade" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-flame/20" />
          </div>
          <div data-reveal className="flex flex-col justify-between rounded-3xl border border-line bg-coal p-8 lg:col-span-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-flame">Studio address</p>
              <address className="mt-4 text-xl not-italic leading-relaxed">
                {site.addressLines.map((l, i) => (
                  <span key={l} className={`block ${i === 0 ? "font-display text-3xl uppercase" : "text-white/75"}`}>{l}</span>
                ))}
              </address>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={mapsLink}>Get directions</Button>
            </div>
          </div>
        </div>
      </section>

      <section id="book" className="hex-bg border-t border-line bg-black px-[5vw] py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Kicker>Book a service</Kicker>
            <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Book in", <span className="text-flame">a minute.</span>]} />
            <p data-reveal className="mt-6 max-w-md text-white/70">Fill this in and it opens WhatsApp with everything ready to send. We'll confirm your slot and share the price.</p>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
