import { useRef } from "react";
import ScrollSequence from "./ScrollSequence";

// [title, line] · each stage owns an equal slice of the scroll after a short intro
const STAGES: [string, string][] = [
  ["Jet wash", "Touchless pre-wash and a high-pressure jet blast the mud off before a mitt touches the paint."],
  ["Snow foam", "pH-neutral foam soaks in and lifts the fine grime that's left."],
  ["Decon", "Soft-water rinse, iron remover and clay. Every bonded speck, gone."],
  ["Polish", "Machine polishing removes swirls and brings back day-one depth."],
  ["Ceramic", "Locked in with ceramic. Water beads, dirt slides off, the shine stays."],
];
const INTRO = 0.1;

/** "Filthy to flawless": the studio wash takes the car from mud to gloss as you scroll. */
export default function Story() {
  const pct = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const chips = useRef<(HTMLLIElement | null)[]>([]);
  const last = useRef(-2);

  const onProgress = (p: number) => {
    const clean = Math.round(Math.min(1, Math.max(0, (p - 0.02) / 0.9)) * 100);
    if (pct.current) pct.current.textContent = String(clean);
    if (bar.current) bar.current.style.transform = `scaleX(${clean / 100})`;
    if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - p / 0.06));
    const s = p < INTRO ? -1 : Math.min(STAGES.length - 1, Math.floor(((p - INTRO) / (1 - INTRO)) * STAGES.length));
    if (s === last.current) return;
    last.current = s;
    chips.current.forEach((el, i) => {
      if (!el) return;
      el.dataset.state = i < s ? "done" : i === s ? "on" : "off";
    });
    const el = line.current;
    if (el) {
      el.style.opacity = "0";
      setTimeout(() => {
        el.textContent = s < 0 ? "Mud, dust, road film, bird drops. Bring it as it is. We take it from filthy to flawless in five stages." : STAGES[s][1];
        el.style.opacity = "1";
      }, 180);
    }
  };

  return (
    <ScrollSequence
      id="story"
      name="V2-wash-spray"
      length={5.5}
      hud={false}
      onProgress={onProgress}
      overlay={
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/70 to-transparent" />
        </>
      }
    >
      {/* title, top left */}
      <div className="pointer-events-none absolute left-[5vw] right-[5vw] top-[13vh] md:top-[16vh]">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">The KasCar wash · 5 stages</p>
        <h2 className="mt-3 font-display text-[16vw] uppercase leading-[0.82] md:text-[7.5vw]">
          Filthy to
          <br />
          <span className="text-flame">flawless.</span>
        </h2>
        <p ref={line} className="mt-5 min-h-[3em] max-w-sm text-sm text-white/75 transition-opacity duration-200 md:text-base">
          Mud, dust, road film, bird drops. Bring it as it is. We take it from filthy to flawless in five stages.
        </p>
        <p ref={hint} className="mt-2 hidden items-center md:flex gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
          <span className="inline-block h-6 w-px animate-pulse bg-flame" /> Scroll to wash it
        </p>
      </div>

      {/* clean meter + stages, bottom */}
      <div className="pointer-events-none absolute bottom-[96px] left-[5vw] md:bottom-[5vh] right-[5vw] flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="md:w-[260px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/50">Clean</p>
          <p className="font-display text-6xl leading-none tabular-nums md:text-7xl">
            <span ref={pct}>0</span>
            <span className="text-flame">%</span>
          </p>
          <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-flame shadow-[0_0_12px_#ff7a00]" />
          </div>
        </div>
        <ol className="grid grid-cols-5 gap-2 md:flex md:gap-8">
          {STAGES.map(([t], i) => (
            <li
              key={t}
              ref={(el) => {
                chips.current[i] = el;
              }}
              data-state="off"
              className="group border-t border-white/15 pt-2 transition-colors duration-500 data-[state=done]:border-white/40 data-[state=on]:border-flame"
            >
              <span className="block font-mono text-[9px] tracking-[0.2em] text-white/40 transition-colors group-data-[state=on]:text-flame">0{i + 1}</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-white/40 transition-colors group-data-[state=done]:text-white/70 group-data-[state=on]:text-white md:text-[11px]">
                {t}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </ScrollSequence>
  );
}
