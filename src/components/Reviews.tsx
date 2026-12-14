import { Kicker, Title } from "./ui";
import { googleReviewsLink, site } from "../config/site";
import { reviews, type Review } from "../config/reviews";

const Stars = ({ className = "" }: { className?: string }) => (
  <span aria-label="5 out of 5 stars" className={`tracking-[0.15em] text-flame ${className}`}>★★★★★</span>
);

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

function Card({ r }: { r: Review }) {
  return (
    <figure data-reveal className="mb-4 w-[78vw] shrink-0 snap-start break-inside-avoid rounded-3xl border border-line bg-coal p-6 transition-colors hover:border-flame/50 sm:w-[60vw] md:w-auto">
      <div className="flex items-center justify-between">
        <Stars className="text-sm" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Google</span>
      </div>
      <blockquote className="mt-4 text-base leading-snug text-white/90 md:text-lg">“{r.text}”</blockquote>
      {r.note && <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/35">{r.note}</p>}
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-flame/15 font-display text-sm text-flame">{initials(r.name)}</span>
        <span className="min-w-0">
          <span className="block truncate font-semibold capitalize">{r.name.toLowerCase()}</span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
            {[r.guide && "Local Guide", r.tag].filter(Boolean).join(" · ") || "Google review"}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Real Google reviews, word for word from the listing. */
export default function Reviews() {
  const written = reviews.filter((r) => r.text);
  const starsOnly = reviews.filter((r) => !r.text);
  return (
    <section id="reviews" className="relative overflow-hidden bg-black py-20 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[40vw] w-[40vw] rounded-full bg-flame/10 blur-[120px]" />
      <div className="relative grid gap-12 px-[5vw] lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>Google reviews</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[6vw] lg:text-[5vw]" lines={["Don't take", <span className="text-flame">our word.</span>]} />
          <div data-reveal className="mt-8 flex items-end gap-5">
            <span className="font-display text-[22vw] leading-[0.8] md:text-[9rem]">{site.rating.score}</span>
            <span className="pb-2">
              <Stars className="block text-2xl" />
              <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">{site.rating.count} reviews on Google</span>
            </span>
          </div>
          <p data-reveal className="mt-6 max-w-sm text-white/60">
            Every single review is five stars. These are real customers, quoted exactly as they wrote it on Google.
          </p>
          <a
            data-reveal
            href={googleReviewsLink}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-flame"
          >
            See them on Google <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </a>
        </div>

        <div className="min-w-0">
          <div
            className="-mx-[5vw] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[5vw] pb-2 [scrollbar-width:none] md:mx-0 md:block md:columns-2 md:gap-4 md:overflow-visible md:px-0 xl:columns-3"
          >
            {written.map((r) => (
              <Card key={r.name} r={r} />
            ))}
          </div>
          {starsOnly.length > 0 && (
            <p data-reveal className="mt-4 px-0 font-mono leading-relaxed text-[11px] uppercase tracking-[0.2em] text-white/45">
              <Stars className="mr-2" /> Also rated five stars by {starsOnly.map((r) => r.name).join(" & ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
