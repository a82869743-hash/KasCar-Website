import { Kicker, Title } from "./ui";
import { reviews, site } from "../config/site";

const Card = ({ r }: { r: (typeof reviews)[number] }) => (
  <figure className="w-[340px] shrink-0 rounded-3xl border border-line bg-coal p-7 md:w-[420px]">
    <div className="text-flame">★★★★★</div>
    <blockquote className="mt-4 text-lg leading-snug text-white/90">“{r.text}”</blockquote>
    <figcaption className="mt-6 flex items-center justify-between border-t border-line pt-4">
      <div>
        <p className="font-semibold">{r.name}</p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-mute">{r.car}</p>
      </div>
      <span className="rounded-full bg-flame/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-flame">{r.service}</span>
    </figcaption>
  </figure>
);

export default function Reviews() {
  const half = Math.ceil(reviews.length / 2);
  const rows = [reviews.slice(0, half), reviews.slice(half)];
  return (
    <section id="reviews" className="relative overflow-hidden bg-black pb-12 pt-20 md:pb-16 md:pt-28">
      <div className="flex flex-col justify-between gap-8 px-[5vw] md:flex-row md:items-end">
        <div>
          <Kicker>Reviews</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[7vw]" lines={["Owners", <span className="text-flame">talk.</span>]} />
        </div>
        <div data-reveal className="flex items-center gap-5">
          <span className="font-display text-8xl leading-none">{site.rating.score}</span>
          <div>
            <p className="text-xl text-flame">★★★★★</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-mute">{site.rating.count} Google reviews</p>
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        {rows.map((row, i) => (
          <div key={i} className={`flex w-max gap-5 ${i ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
            {[...row, ...row, ...row, ...row].map((r, j) => (
              <Card key={j} r={r} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
