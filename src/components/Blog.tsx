import { Link } from "react-router-dom";
import { Button, Kicker, Title } from "./ui";
import { fmtDate, posts, type Post } from "../config/blog";

export function PostCard({ p }: { p: Post }) {
  return (
    <Link to={`/blog/${p.slug}`} data-reveal className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-coal transition-colors hover:border-flame/60">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
        <span className="absolute left-5 top-5 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-flame">{p.tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{fmtDate(p.date)} · {p.read}</p>
        <h3 className="mt-3 font-display text-3xl uppercase leading-[1.05] transition-colors group-hover:text-flame">{p.title}</h3>
        <p className="mt-3 flex-1 text-sm text-white/60">{p.excerpt}</p>
        <span className="mt-6 font-mono text-[11px] uppercase tracking-widest text-flame">Read article →</span>
      </div>
    </Link>
  );
}

/** Home: latest three posts. */
export default function Blog() {
  return (
    <section id="blog" className="relative bg-black px-[5vw] py-20 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Kicker>From the studio</Kicker>
          <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Car care", <span className="text-flame">journal.</span>]} />
        </div>
        <div data-reveal><Button link="/blog" variant="ghost">All articles</Button></div>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {posts.slice(0, 3).map((p) => (
          <PostCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
