import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToId } from "../lib/smooth";

/** Small orange label above section titles, e.g. "02 — Process". */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p data-reveal className={`font-mono text-xs uppercase tracking-[0.3em] text-flame ${className}`}>
      {children}
    </p>
  );
}

/** Huge display title whose lines slide up when scrolled into view. */
export function Title({
  lines,
  className = "",
  as: Tag = "h2",
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag data-lines className={`font-display uppercase leading-[0.9] tracking-tight ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  to?: string; // section id to smooth-scroll to
  link?: string; // internal page, e.g. "/contact"
  variant?: "solid" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({ children, href, to, link, variant = "solid", className = "", onClick, type }: BtnProps) {
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold uppercase tracking-wider transition-transform duration-300 hover:-translate-y-0.5";
  const look =
    variant === "solid"
      ? "bg-flame text-black shadow-[0_10px_40px_-10px_rgba(255,122,0,.8)]"
      : "border border-white/20 text-white hover:border-flame";
  const inner = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
      <span className="relative">{children}</span>
      <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
    </>
  );
  const cls = `${base} ${look} ${className}`;
  if (link)
    return (
      <Link to={link} className={cls}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <button type={type ?? "button"} className={cls} onClick={onClick ?? (to ? () => scrollToId(to) : undefined)}>
      {inner}
    </button>
  );
}

/** Sets the browser tab title for a page. */
let defaultDesc: string | null = null;
export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | KasCar Vadodara` : "KasCar — Car Detailing, Ceramic Coating & PPF in Vadodara";
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) return;
    defaultDesc ??= meta.content;
    meta.content = description || defaultDesc;
  }, [title, description]);
}

const SECTION: Record<string, string> = { services: "Services", gallery: "Gallery", about: "About", franchise: "Franchise", contact: "Contact", blog: "Blog", customize: "Customise" };

/**
 * Top banner on every inner page: full-bleed photo that settles in with a slow push,
 * a single sheen of light, breadcrumb, and the title rising line by line.
 * Runs on CSS alone so it shows the moment the page mounts.
 */
export function PageHero({ kicker, title, sub, img, children }: { kicker: string; title: ReactNode[]; sub?: ReactNode; img: string; children?: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const [, section = "", rest] = useLocation().pathname.split("/");
  const deep = Boolean(rest);
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);
  return (
    <section className={`kc-hero grain relative isolate flex min-h-[78svh] items-end overflow-hidden bg-black px-[5vw] pb-14 pt-36 md:min-h-[88svh] md:pb-16 ${loaded ? "is-in" : ""}`}>
      <img
        ref={ref}
        src={img}
        alt=""
        fetchPriority="high"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className="kc-hero-img absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="kc-hero-sheen pointer-events-none absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/40 to-black/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,transparent_35%,rgba(0,0,0,.55))]" />

      {/* side rail */}
      <div className="kc-hero-fade absolute right-[5vw] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex" style={{ animationDelay: ".9s" }}>
        <span className="h-24 w-px bg-gradient-to-b from-transparent to-white/40" />
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/50 [writing-mode:vertical-rl]">KasCar · Vadodara</span>
        <span className="h-24 w-px bg-gradient-to-t from-transparent to-white/40" />
      </div>

      <div className="relative w-full">
        <nav aria-label="Breadcrumb" className="kc-hero-fade mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50" style={{ animationDelay: ".15s" }}>
          <Link to="/" className="transition-colors hover:text-flame">Home</Link>
          <span className="h-px w-6 bg-white/30" />
          {deep ? (
            <Link to={"/" + section} className="text-white/80 transition-colors hover:text-flame">
              {SECTION[section] ?? section}
            </Link>
          ) : (
            <span className="text-white/80">{SECTION[section] ?? kicker}</span>
          )}
        </nav>
        <p className="kc-hero-fade font-mono text-xs uppercase tracking-[0.3em] text-flame" style={{ animationDelay: ".25s" }}>
          {kicker}
        </p>
        <h1 className="mt-4 max-w-6xl font-display text-[14vw] uppercase leading-[0.88] tracking-tight md:text-[7.5vw]">
          {title.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[0.04em]">
              <span className="kc-hero-line block" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
                {l}
              </span>
            </span>
          ))}
        </h1>
        {sub && (
          <p className="kc-hero-fade mt-6 max-w-xl text-base text-white/75 md:text-lg" style={{ animationDelay: ".6s" }}>
            {sub}
          </p>
        )}
        {children && (
          <div className="kc-hero-fade" style={{ animationDelay: ".75s" }}>
            {children}
          </div>
        )}
        <div className="mt-10 flex items-center justify-between gap-6">
          <span className="kc-hero-rule h-px flex-1 origin-left bg-gradient-to-r from-flame via-white/25 to-transparent" />
          <span className="kc-hero-fade flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50" style={{ animationDelay: "1s" }}>
            Scroll <span className="relative block h-8 w-px overflow-hidden bg-white/15"><span className="kc-hero-drip absolute inset-x-0 top-0 h-1/2 bg-flame" /></span>
          </span>
        </div>
      </div>
    </section>
  );
}
