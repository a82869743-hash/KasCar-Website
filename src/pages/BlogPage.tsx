import { PageHero, usePageTitle } from "../components/ui";
import { PostCard } from "../components/Blog";
import { posts } from "../config/blog";

export default function BlogPage() {
  usePageTitle("Blog");
  return (
    <>
      <PageHero kicker="Blog" title={["Car care", <span className="text-flame">journal.</span>]} sub="Honest advice on coatings, PPF, detailing and keeping your car looking new — from the KasCar studio." img="/img/C3-polish.webp" />
      <section className="bg-black px-[5vw] py-20 md:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
