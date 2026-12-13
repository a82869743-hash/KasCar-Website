import { useState, type FormEvent } from "react";
import { Button, Kicker, PageHero, Title, usePageTitle } from "../components/ui";
import { site, waLink } from "../config/site";

const WHY = [
  ["Proven studio format", "A studio layout with work bays, a PPF room and a washing bay that's already running in Vadodara."],
  ["Training", "Hands-on training for your team in detailing, coatings and film installation."],
  ["Brand & marketing", "The KasCar name, identity and launch support to bring customers in from day one."],
  ["Products & suppliers", "Access to the coatings, films and tools we use, through our supplier network."],
  ["Systems & process", "Our step-by-step service processes, so every studio delivers the same quality."],
  ["Ongoing support", "Guidance on operations, pricing and growth after you open."],
];

const STEPS = [
  ["Enquire", "Fill the form below or message us on WhatsApp."],
  ["Discussion", "We get to know you, your city and your plans."],
  ["Site evaluation", "We review your location and space together."],
  ["Agreement", "Clear terms, signed once everything makes sense for both sides."],
  ["Setup & training", "Studio fit-out guidance and training for your team."],
  ["Launch", "Grand opening with KasCar launch support."],
];

const LOOKING = ["Passion for cars and customer service", "A suitable space on a well-connected road", "Willingness to follow the KasCar process", "Investment capacity for setup and operations"];

function FranchiseForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const msg = ["Hi KasCar! I'm interested in a KasCar franchise.", "", `Name: ${d.name}`, `Phone: ${d.phone}`, `City: ${d.city}`, `Space available: ${d.space}`, d.note ? `About me: ${d.note}` : ""].join("\n");
    window.open(waLink(msg), "_blank");
    setSent(true);
  };
  const field = "w-full rounded-xl border border-line bg-black/60 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition focus:border-flame";
  return (
    <form onSubmit={submit} data-reveal className="grid gap-4 rounded-3xl border border-line bg-coal/80 p-7 backdrop-blur-xl md:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
        <input name="phone" required type="tel" placeholder="Phone number" className={field} autoComplete="tel" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="city" required placeholder="City" className={field} />
        <select name="space" aria-label="Do you have a space?" className={field} defaultValue="Yes, I have a space">
          <option>Yes, I have a space</option>
          <option>Looking for a space</option>
          <option>Not yet</option>
        </select>
      </div>
      <textarea name="note" rows={3} placeholder="Tell us a little about yourself" className={field} />
      <Button type="submit" className="justify-center">Send enquiry on WhatsApp</Button>
      <p className="text-center font-mono text-[10px] uppercase tracking-widest text-mute">
        {sent ? "WhatsApp opened — hit send and our team will get back to you." : `Or email ${site.email}`}
      </p>
    </form>
  );
}

export default function Franchise() {
  usePageTitle("Franchise");
  return (
    <>
      <PageHero
        kicker="Franchise"
        title={["Own a", <span className="text-flame">KasCar studio.</span>]}
        sub="Bring the KasCar experience to your city. Partner with us and open a premium car care studio backed by our brand, training and process."
        img="/img/gallery/g12.webp"
      >
        <div data-reveal className="mt-8"><Button to="franchise-form">Enquire now</Button></div>
      </PageHero>

      <section className="hex-bg bg-black px-[5vw] py-20 md:py-28">
        <Kicker>Why partner with us</Kicker>
        <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["What you", <span className="text-flame">get.</span>]} />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([t, d], i) => (
            <div key={t} data-reveal className="rounded-3xl border border-line bg-coal p-8">
              <span className="font-mono text-xs text-flame">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-3xl uppercase">{t}</h3>
              <p className="mt-2 text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-coal px-[5vw] py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Kicker>How it works</Kicker>
            <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["From enquiry", <span className="text-flame">to opening.</span>]} />
            <ol className="mt-10 grid gap-3">
              {STEPS.map(([t, d], i) => (
                <li key={t} data-reveal className="flex gap-5 rounded-2xl border border-line bg-black p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-flame font-mono text-xs font-bold text-black">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl uppercase">{t}</h3>
                    <p className="text-sm text-white/60">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Kicker>Who we're looking for</Kicker>
            <ul className="mt-6 grid gap-3">
              {LOOKING.map((l) => (
                <li key={l} data-reveal className="flex items-center gap-4 border-b border-line pb-4 text-lg">
                  <span className="text-flame">✓</span> {l}
                </li>
              ))}
            </ul>
            <div data-reveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl border border-line">
              <img src="/img/gallery/g02.webp" alt="Inside a KasCar studio" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section id="franchise-form" className="relative overflow-hidden px-[5vw] py-20 md:py-28">
        <img src="/img/gallery/g05.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Kicker>Franchise enquiry</Kicker>
            <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Let's build", <span className="text-flame">together.</span>]} />
            <p data-reveal className="mt-6 max-w-md text-white/70">Share a few details and our team will contact you to discuss the opportunity, investment and next steps.</p>
          </div>
          <FranchiseForm />
        </div>
      </section>
    </>
  );
}
