import Customize from "../components/Customize";
import { Button, Kicker, usePageTitle } from "../components/ui";
import { site } from "../config/site";

const STEPS = [
  ["Build it", "Choose colours, carbon parts, wheels, calipers and accessories on the car above."],
  ["Send it", "One tap sends your build to us on WhatsApp — no forms, no waiting on hold."],
  ["See it for real", "Visit the studio to see real film and paint samples, then we book your car in."],
];

export default function CustomizePage() {
  usePageTitle("Customisation studio");
  return (
    <>
      <Customize page />
      <section className="border-t border-white/10 bg-black px-[5vw] py-20 md:py-28">
        <Kicker>How it works</Kicker>
        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <div key={t} data-reveal className="bg-coal p-8 md:p-10">
              <p className="font-mono text-xs text-flame">0{i + 1}</p>
              <p className="mt-6 font-display text-3xl uppercase md:text-4xl">{t}</p>
              <p className="mt-3 text-white/60">{d}</p>
            </div>
          ))}
        </div>
        <div data-reveal className="mt-12 flex flex-wrap items-center gap-4">
          <Button link="/services/colour-ppf">Colour PPF</Button>
          <Button link="/services/vinyl-wrap" variant="ghost">Vinyl wrap</Button>
          <Button link="/contact" variant="ghost">Visit {site.name}</Button>
        </div>
      </section>
    </>
  );
}
