import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "../lib/smooth";
import { SEQUENCES, cached, frameUrl, loadImage, type SequenceName } from "../lib/frames";

export type Caption = {
  from: number; // scroll progress 0..1 where it appears
  to: number; // ...and disappears
  content: ReactNode;
  className?: string; // positioning
};

/** One video's frames inside a sequence; several play back to back. */
export type Segment = { name: SequenceName; start?: number; end?: number };

type Props = {
  id?: string;
  /** A single video, or use `segments` to chain several. */
  name?: SequenceName;
  segments?: Segment[];
  /** Scroll length in viewport heights. */
  length?: number;
  captions?: Caption[];
  /** Static overlay (vignettes, labels). */
  overlay?: ReactNode;
  /** Show the frame counter + progress rail. */
  hud?: boolean;
  /** Optional hook with live progress. */
  onProgress?: (p: number) => void;
  /** Extra layers inside the pinned stage (rendered on top). */
  children?: ReactNode;
  /** Skip the first N frames (e.g. a still intro in the video). */
  startFrame?: number;
};

/**
 * A pinned full-screen canvas that plays a video's frames as you scroll.
 * Frames load lazily when the section is within ~2 screens.
 */
export default function ScrollSequence({ id, name, segments, length = 4, captions = [], overlay, hud = true, onProgress, children, startFrame = 0 }: Props) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  // flatten the segments into one list of frame urls
  const segs: Segment[] = segments ?? [{ name: name!, start: startFrame }];
  const urls: string[] = [];
  const cuts: number[] = []; // index where each later segment starts
  segs.forEach((sg, k) => {
    if (k > 0) cuts.push(urls.length);
    const end = sg.end ?? SEQUENCES[sg.name];
    for (let i = sg.start ?? 0; i < end; i++) urls.push(frameUrl(sg.name, i));
  });
  const count = urls.length;
  const key = urls[0] + count;
  const state = useRef({ frame: 0, target: 0, pos: 0, drawn: -1 });

  useEffect(() => {
    const cvs = canvas.current!;
    const ctx = cvs.getContext("2d")!;
    let raf = 0;

    // nearest loaded frame to i (either side)
    const nearest = (i: number) => {
      let img = cached(urls[i]);
      for (let d = 1; !img && d < count; d++) img = (i - d >= 0 && cached(urls[i - d])) || (i + d < count && cached(urls[i + d])) || undefined;
      return img;
    };

    const draw = () => {
      raf = 0;
      const st8 = state.current;
      // ease toward the scroll position, like a scrub, so frames glide instead of jumping
      const diff = st8.target - st8.pos;
      st8.pos = Math.abs(diff) < 0.02 ? st8.target : st8.pos + diff * 0.22;
      const i0 = Math.floor(st8.pos);
      const frac = st8.pos - i0;
      const img = nearest(i0);
      if (img?.naturalWidth) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = cvs.clientWidth, h = cvs.clientHeight;
        if (cvs.width !== Math.round(w * dpr) || cvs.height !== Math.round(h * dpr)) {
          cvs.width = Math.round(w * dpr);
          cvs.height = Math.round(h * dpr);
          st8.drawn = -1;
        }
        if (st8.drawn !== st8.pos) {
          st8.drawn = st8.pos;
          // portrait screens: fit the whole frame; landscape: fill
          const cr = w / h;
          const scale = cr < 1 ? Math.min(w / img.naturalWidth, (h * 0.62) / img.naturalHeight) : Math.max(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
          const x = (w - dw) / 2, y = (h - dh) / 2 - (cr < 1 ? h * 0.04 : 0);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#000";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, x, y, dw, dh);
          // blend in the next frame for in-between positions
          const next = frac > 0.02 && i0 + 1 < count ? cached(urls[i0 + 1]) : undefined;
          if (next?.naturalWidth) {
            ctx.globalAlpha = frac;
            ctx.drawImage(next, x, y, dw, dh);
            ctx.globalAlpha = 1;
          }
          // dip to black around a cut between two videos
          const near = cuts.reduce((m, c) => Math.min(m, Math.abs(st8.pos - c + 0.5)), Infinity);
          if (near < 4) {
            ctx.fillStyle = `rgba(0,0,0,${(1 - near / 4) * 0.95})`;
            ctx.fillRect(0, 0, w, h);
          }
        }
      }
      if (st8.pos !== st8.target) request();
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    // first frame right away, the rest when we get close
    loadImage(urls[0]).then(request);
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        // coarse to fine: every 8th frame first so scrubbing works right away, then fill the gaps
        const order: number[] = [];
        const seen = new Set([0]);
        for (const step of [8, 4, 2, 1])
          for (let i = 0; i < count; i += step) if (!seen.has(i)) (seen.add(i), order.push(i));
        order.forEach((i) => loadImage(urls[i]).then(() => ((state.current.drawn = -1), request())));
      },
      { rootMargin: "500% 0px" },
    );
    io.observe(section.current!);

    const fade = 0.035;
    const apply = (p: number) => {
        state.current.target = p * (count - 1);
        state.current.frame = Math.min(count - 1, Math.round(state.current.target));
        request();
        captions.forEach((c, i) => {
          const el = capRefs.current[i];
          if (!el) return;
          const inT = c.from <= 0 ? 1 : Math.min(1, Math.max(0, (p - c.from) / fade));
          const outT = c.to >= 1 ? 1 : Math.min(1, Math.max(0, (c.to - p) / fade));
          const o = Math.min(inT, outT);
          el.style.opacity = String(o);
          el.style.transform = `translateY(${(1 - inT) * 40 - (1 - outT) * 40}px)`;
          el.style.pointerEvents = o > 0.5 ? "auto" : "none";
        });
        if (counter.current) counter.current.textContent = String(state.current.frame + 1).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleY(${p})`;
        onProgress?.(p);
    };
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    apply(st.progress);
    window.addEventListener("resize", request);
    return () => {
      st.kill();
      io.disconnect();
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <section id={id} ref={section} className="relative bg-black" style={{ height: `${length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
        {overlay}
        {captions.map((c, i) => (
          <div
            key={i}
            ref={(el) => {
              capRefs.current[i] = el;
            }}
            className={`absolute opacity-0 will-change-transform ${c.className ?? "bottom-[12%] left-[6%] max-w-xl"}`}
          >
            {c.content}
          </div>
        ))}
        {hud && (
          <div className="pointer-events-none absolute right-[3%] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 font-mono text-[11px] text-white/60 md:flex">
            <span ref={counter}>001</span>
            <div className="relative h-40 w-px bg-white/15">
              <div ref={bar} className="absolute inset-0 origin-top scale-y-0 bg-flame" />
            </div>
            <span>{String(count).padStart(3, "0")}</span>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
