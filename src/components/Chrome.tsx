import { useEffect, useRef } from "react";
import { mapsLink, site, waLink } from "../config/site";

/** Thin orange line at the top showing how far down the page you are. */
export function ProgressLine() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={bar} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-ember to-flame" />;
}

const WA_ICON = (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
  </svg>
);

/** Desktop: floating WhatsApp button. Phones: a bottom bar with Call / WhatsApp / Directions. */
export function ContactDock({ visible }: { visible: boolean }) {
  const wa = waLink("Hi KasCar! I'd like to know more about your detailing services.");
  const show = visible ? "opacity-100" : "pointer-events-none opacity-0";
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-all duration-500 hover:scale-110 md:grid ${show}`}
      >
        {WA_ICON}
      </a>
      <nav
        aria-label="Quick contact"
        className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-2xl border border-line bg-black/85 font-mono text-[10px] uppercase tracking-[0.15em] shadow-2xl backdrop-blur-xl transition-all duration-500 md:hidden ${show}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex flex-col items-center gap-1 py-3 text-white/80">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          Call
        </a>
        <a href={wa} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 bg-[#25d366] py-3 text-black">
          {WA_ICON}
          WhatsApp
        </a>
        <a href={mapsLink} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-3 text-white/80">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Directions
        </a>
      </nav>
    </>
  );
}
