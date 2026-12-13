import { Button, Kicker, Title } from "./ui";
import { mapsEmbed, mapsLink, site, waLink } from "../config/site";

/** Directions, hours and socials. */
export default function Visit() {
  return (
    <section id="visit" className="relative bg-coal px-[5vw] py-20 md:py-28">
      <Kicker>Visit the studio</Kicker>
      <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={["Find", <span className="text-flame">the studio.</span>]} />

      <div className="mt-16 grid gap-6 lg:grid-cols-5">
        <div data-reveal className="relative min-h-[420px] overflow-hidden rounded-3xl border border-line lg:col-span-3">
          {site.mapsQuery ? (
            <iframe
              title="KasCar studio location"
              src={mapsEmbed}
              loading="lazy"
              className="absolute inset-0 h-full w-full grayscale invert-[.92] hue-rotate-180 contrast-[.9]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="hex-bg absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black text-center">
              <span className="relative flex h-16 w-16 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-flame/30" />
                <span className="h-5 w-5 rounded-full bg-flame shadow-[0_0_30px_6px_rgba(255,122,0,.6)]" />
              </span>
              <p className="font-display text-4xl uppercase">KasCar Studio</p>
              <p className="max-w-xs text-sm text-white/60">{site.address}</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-flame/20" />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <div data-reveal className="rounded-3xl border border-line bg-black p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Address</p>
            <address className="mt-2 text-lg not-italic">
              {site.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <div className="mt-6 grid gap-2">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between border-b border-line pb-2 text-sm">
                  <span className="text-white/60">{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={mapsLink}>Get directions</Button>
              <Button link="/contact" variant="ghost">Contact</Button>
            </div>
          </div>

          <div data-reveal className="grid gap-3">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="group flex items-center justify-between rounded-2xl border border-line bg-black px-6 py-5 transition-colors hover:border-flame">
              <div>
                <p className="font-display text-2xl uppercase">{site.phone}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-mute">Call the studio</p>
              </div>
              <span className="text-2xl text-flame transition-transform group-hover:-rotate-45">→</span>
            </a>
            <a href={`mailto:${site.email}`} className="group flex items-center justify-between rounded-2xl border border-line bg-black px-6 py-5 transition-colors hover:border-flame">
              <div>
                <p className="font-display text-2xl uppercase">{site.email}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-mute">Email us</p>
              </div>
              <span className="text-2xl text-flame transition-transform group-hover:-rotate-45">→</span>
            </a>
            <a href={waLink("Hi KasCar!")} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl bg-flame px-6 py-5 text-black">
              <div>
                <p className="font-display text-2xl uppercase">WhatsApp</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-black/70">Fastest way to book</p>
              </div>
              <span className="text-2xl transition-transform group-hover:-rotate-45">→</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
