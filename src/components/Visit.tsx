import { Button, Kicker, Title } from "./ui";
import { mapsEmbed, mapsLink, site, waLink } from "../config/site";

const SOCIALS = [
  ["Instagram", site.socials.instagram, "Reels of every detail"],
  ["YouTube", site.socials.youtube, "Full transformations"],
  ["Facebook", site.socials.facebook, "Offers & updates"],
] as const;

const IG = ["/img/B4-macro.webp", "/img/B3-lime.webp", "/img/C3-polish.webp", "/img/S4-interior.webp", "/img/B3-blue.webp", "/img/B5-ppf-hand.webp"];

/** Directions, hours and socials. */
export default function Visit() {
  return (
    <section id="visit" className="relative bg-coal px-[5vw] py-20 md:py-28">
      <Kicker>Visit the studio</Kicker>
      <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={["Find us.", <span className="text-flame">Follow us.</span>]} />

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
            <p className="mt-2 text-lg">{site.address}</p>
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
              <Button href={`tel:${site.phone.replace(/\s/g, "")}`} variant="ghost">Call</Button>
            </div>
          </div>

          <div data-reveal className="grid gap-3">
            {SOCIALS.map(([name, href, sub]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-line bg-black px-6 py-5 transition-colors hover:border-flame">
                <div>
                  <p className="font-display text-2xl uppercase">{name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-mute">{sub}</p>
                </div>
                <span className="text-2xl text-flame transition-transform group-hover:-rotate-45">→</span>
              </a>
            ))}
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

      {/* Instagram strip — swap these for your latest posts */}
      <div className="mt-20">
        <div className="flex items-end justify-between gap-4">
          <p data-reveal className="font-display text-3xl uppercase md:text-5xl">
            Latest on <span className="text-flame">Instagram</span>
          </p>
          <a data-reveal href={site.socials.instagram} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-flame">
            {site.instagramHandle} →
          </a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {IG.map((src) => (
            <a key={src} data-reveal href={site.socials.instagram} target="_blank" rel="noreferrer" aria-label="Open KasCar on Instagram" className="group relative aspect-square overflow-hidden rounded-xl border border-line">
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-black/50 font-mono text-[10px] uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">View</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
