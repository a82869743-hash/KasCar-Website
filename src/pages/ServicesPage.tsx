import { PageHero, Kicker, Title, Button, usePageTitle } from "../components/ui";
import { ServiceCard } from "../components/Services";
import { services } from "../config/services";
import { waLink } from "../config/site";

export default function ServicesPage() {
  usePageTitle("Services");
  return (
    <>
      <PageHero
        kicker="Services"
        title={["Everything your", <span className="text-flame">car needs.</span>]}
        sub={`${services.length} services under one roof in Vadodara — from a premium wash to PPF, wraps and full customisation. Tap any service to see the complete process.`}
        img="/img/B1-studio-clean.webp"
      />
      <section className="hex-bg bg-black px-[5vw] py-20 md:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </section>
      <section className="border-t border-line bg-coal px-[5vw] py-20 md:py-24">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker>Not sure what you need?</Kicker>
            <Title className="mt-3 text-[12vw] md:text-[5vw]" lines={["Send us a photo.", <span className="text-flame">We'll guide you.</span>]} />
            <p data-reveal className="mt-5 max-w-md text-white/65">Share a few pictures of your car on WhatsApp and we'll recommend the right service. Pick & drop available.</p>
          </div>
          <div data-reveal className="flex flex-wrap gap-3">
            <Button href={waLink("Hi KasCar! I'm not sure which service my car needs. Can you help?")}>Ask on WhatsApp</Button>
            <Button link="/contact" variant="ghost">Contact</Button>
          </div>
        </div>
      </section>
    </>
  );
}
