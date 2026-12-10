import { scrollToId } from "../lib/smooth";
import { site, waLink } from "../config/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-black px-[5vw] pt-20">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="max-w-sm text-2xl leading-snug">Premium detailing, ceramic coating & colour PPF — done properly, every time.</p>
          <a href={waLink("Hi KasCar!")} target="_blank" rel="noreferrer" className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.25em] text-flame hover:underline">
            Chat on WhatsApp →
          </a>
        </div>
        <div className="grid gap-2 text-sm text-white/60">
          {[["process", "Process"], ["services", "Services"], ["ppf", "Colour PPF"], ["packages", "Packages"], ["visit", "Visit"]].map(([id, l]) => (
            <button key={id} onClick={() => scrollToId(id)} className="text-left hover:text-flame">{l}</button>
          ))}
        </div>
        <div className="grid content-start gap-2 text-sm text-white/60">
          <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-flame">Instagram</a>
          <a href={site.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-flame">YouTube</a>
          <a href={site.socials.facebook} target="_blank" rel="noreferrer" className="hover:text-flame">Facebook</a>
          <span className="mt-3 text-white">{site.phone}</span>
        </div>
      </div>
      <div className="mt-16 flex justify-between font-mono text-[10px] uppercase tracking-widest text-mute">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <button onClick={() => scrollToId("top")} className="hover:text-flame">Back to top ↑</button>
      </div>
      <p className="pointer-events-none mt-6 select-none text-center font-display text-[27vw] leading-[0.75] text-white/[0.04]">
        KAS<span className="text-flame/20">CAR</span>
      </p>
    </footer>
  );
}
