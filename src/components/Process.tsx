import { useEffect, useRef } from "react";
import { gsap } from "../lib/smooth";
import { Kicker, Title } from "./ui";

const STEPS = [
  {
    img: "/img/C1-inspect.webp",
    title: "Inspect",
    text: "Every panel measured with a paint-depth gauge and mapped under studio lights — so we know exactly how much clear coat we can safely work with.",
    tags: ["Paint depth", "Defect map", "Written report"],
  },
  {
    img: "/img/C2-wash.webp",
    title: "Wash",
    text: "Snow-foam pre-soak, two-bucket hand wash, iron fallout removal and clay bar. Nothing bonded to the paint survives.",
    tags: ["Snow foam", "Decon", "Clay bar"],
  },
  {
    img: "/img/C3-polish.webp",
    title: "Correct",
    text: "One to three stages of machine polishing remove swirls, holograms and oxidation — measured removal, never guesswork.",
    tags: ["1–3 stage", "Swirl removal", "Mirror finish"],
  },
  {
    img: "/img/C4-coat.webp",
    title: "Protect",
    text: "Ceramic, graphene or PPF locks the finish in. You leave with the car looking its best and an aftercare guide to keep it that way.",
    tags: ["10H ceramic", "Graphene", "PPF"],
  },
];

/** Pinned horizontal scroll through the four process steps. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".step-img").forEach((img) =>
        gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true } }),
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={root} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="px-[5vw]">
          <Kicker>After you book</Kicker>
          <Title className="mt-3 text-[12vw] md:text-[6vw]" lines={[<>Four steps. <span className="text-flame">Zero shortcuts.</span></>]} />
        </div>
        <div ref={track} className="mt-10 flex w-max gap-6 px-[5vw] will-change-transform">
          {STEPS.map((s, i) => (
            <article key={s.title} className="group relative flex h-[58vh] w-[85vw] shrink-0 overflow-hidden rounded-3xl border border-line bg-coal md:w-[62vw]">
              <div className="relative w-1/2 overflow-hidden max-md:hidden">
                <img src={s.img} alt={s.title} className="step-img h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-coal" />
              </div>
              <img src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 md:hidden" loading="lazy" />
              <div className="relative flex flex-1 flex-col justify-between p-7 md:p-10">
                <span className="stroke-flame font-display text-8xl leading-none md:text-9xl">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-5xl uppercase md:text-6xl">{s.title}</h3>
                  <p className="mt-4 max-w-md text-sm text-white/70 md:text-base">{s.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
          <div className="flex w-[40vw] shrink-0 items-center font-display text-6xl uppercase text-white/10 md:text-8xl">
            Then you drive.
          </div>
        </div>
      </div>
    </section>
  );
}
