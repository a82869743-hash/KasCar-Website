import { Link, useParams } from "react-router-dom";
import { Button, PageHero, usePageTitle } from "../components/ui";
import { PostCard } from "../components/Blog";
import { fmtDate, getPost, posts } from "../config/blog";
import { waLink } from "../config/site";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const p = getPost(slug);
  usePageTitle(p?.title ?? "Blog", p?.excerpt);
  if (!p) return <NotFound />;
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHero kicker={`${p.tag} · ${fmtDate(p.date)} · ${p.read}`} title={[<span className="text-[0.62em] leading-[0.95]">{p.title}</span>]} img={p.img} />
      <article className="bg-black px-[5vw] py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-xl leading-relaxed text-white/85">{p.excerpt}</p>
          <div className="mt-10 grid gap-5 text-lg leading-relaxed text-white/70">
            {p.body.map((b, i) =>
              typeof b === "string" ? <p key={i}>{b}</p> : <h2 key={i} className="mt-6 font-display text-3xl uppercase text-white md:text-4xl">{b.h}</h2>,
            )}
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-3 rounded-3xl border border-line bg-coal p-7">
            <p className="w-full font-display text-2xl uppercase">Questions about your car?</p>
            <Button href={waLink(`Hi KasCar! I just read "${p.title}" and had a question.`)}>Ask on WhatsApp</Button>
            <Button link="/services" variant="ghost">Our services</Button>
          </div>
          <Link to="/blog" className="mt-10 inline-block font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-flame">← All articles</Link>
        </div>
      </article>
      <section className="border-t border-line bg-black px-[5vw] py-20">
        <p className="font-display text-4xl uppercase md:text-5xl">Keep <span className="text-flame">reading</span></p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {more.map((m) => (
            <PostCard key={m.slug} p={m} />
          ))}
        </div>
      </section>
    </>
  );
}
