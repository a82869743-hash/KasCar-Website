import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { gsap, getLenis } from "../lib/smooth";
import { warmPage } from "../lib/routes";
import { site, waLink } from "../config/site";

export const PAGES = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/customize", "Customise"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/franchise", "Franchise"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
] as const;

export default function Nav({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      gsap.to(el, { clipPath: "circle(150% at 95% 4%)", duration: 0.9, ease: "power4.inOut" });
      gsap.fromTo(
        el.querySelectorAll(".menu-item"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, stagger: 0.05, ease: "power4.out", delay: 0.25 },
      );
    } else {
      lenis?.start();
      gsap.to(el, { clipPath: "circle(0% at 95% 4%)", duration: 0.7, ease: "power4.inOut" });
    }
  }, [open]);

  const go = (path: string) => {
    setOpen(false);
    setTimeout(() => navigate(path), 300);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[5vw] transition-all duration-500 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } ${scrolled ? "bg-black/85 py-3" : "py-6"}`}
      >
        <Link to="/" onClick={() => setOpen(false)} aria-label="KasCar home" className="relative z-[60]">
          <img src="/logo.svg" alt="KasCar" className="h-8 w-auto md:h-10" />
        </Link>
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          {PAGES.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onMouseEnter={() => warmPage(to)}
              onFocus={() => warmPage(to)}
              className={({ isActive }) => `font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:text-flame ${isActive ? "text-flame" : "text-white/75"}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={waLink("Hi KasCar! I'd like to book a detail.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-flame px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-white sm:block"
          >
            Book now
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/40 backdrop-blur"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={`h-px w-5 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <div
        ref={panel}
        className="hex-bg fixed inset-0 z-[55] flex flex-col justify-between bg-coal px-[5vw] pb-10 pt-28"
        style={{ clipPath: "circle(0% at 95% 4%)" }}
      >
        <nav className="grid gap-1 sm:grid-cols-2 sm:gap-x-16">
          {PAGES.map(([id, label], i) => (
            <button key={id} onClick={() => go(id)} className="group flex items-baseline gap-4 overflow-hidden text-left">
              <span className="menu-item flex items-baseline gap-4">
                <span className="font-mono text-xs text-flame">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-5xl uppercase transition-colors group-hover:text-flame md:text-6xl">
                  {label}
                </span>
              </span>
            </button>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6 font-mono text-xs uppercase tracking-widest text-mute">
          <div>
            <p className="text-white">{site.phone}</p>
            <p>{site.email}</p>
          </div>
          <div className="max-w-xs text-right normal-case tracking-normal">
            <p>{site.addressLines.slice(1).join(", ")}</p>
            <p className="mt-1 text-white">{site.hours[0].days} · {site.hours[0].time}</p>
          </div>
        </div>
      </div>
    </>
  );
}
