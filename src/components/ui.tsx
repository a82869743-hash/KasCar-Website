import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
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
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | KasCar Vadodara` : "KasCar — Car Detailing, Ceramic Coating & PPF in Vadodara";
  }, [title]);
}

/** Top banner used on every inner page. */
export function PageHero({ kicker, title, sub, img, children }: { kicker: string; title: ReactNode[]; sub?: ReactNode; img: string; children?: ReactNode }) {
  return (
    <section className="grain relative isolate flex min-h-[70svh] items-end overflow-hidden bg-black px-[5vw] pb-16 pt-36 md:min-h-[78svh] md:pb-20">
      <img src={img} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-black/5" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
      <div className="max-w-5xl">
        <Kicker>{kicker}</Kicker>
        <Title as="h1" className="mt-4 text-[14vw] md:text-[7.5vw]" lines={title} />
        {sub && <p data-reveal className="mt-6 max-w-xl text-lg text-white/75">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
