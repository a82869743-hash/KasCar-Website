import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { waLink } from "../config/site";
import { getLenis } from "../lib/smooth";

/**
 * Customisation studio. Every option is a real studio render of the same car (same camera),
 * layered on a canvas through soft part masks, so any mix of paint, wheels, calipers, bonnet,
 * wing and accents stays photographic. New looks sweep in under a line of light.
 */
const IMG = "/img/build/";
type Opt = { name: string; sub: string; swatch: string; file: string | null };

const PAINTS: Opt[] = [
  { name: "Pearl White", sub: "Factory", swatch: "linear-gradient(135deg,#fff,#d9dde0)", file: "paint-white" },
  { name: "Gloss Black", sub: "Colour PPF", swatch: "#0b0b0d", file: "paint-black" },
  { name: "Satin Black", sub: "Satin PPF", swatch: "linear-gradient(135deg,#2a2a2e,#141416)", file: "paint-satin-black" },
  { name: "Nardo Grey", sub: "Colour PPF", swatch: "#7d8184", file: "paint-nardo" },
  { name: "Liquid Chrome", sub: "Chrome wrap", swatch: "linear-gradient(135deg,#f4f4f4,#6d6f73 55%,#d9d9d9)", file: "paint-chrome" },
  { name: "Racing Red", sub: "Colour PPF", swatch: "#b3121c", file: "paint-red" },
  { name: "Laguna Blue", sub: "Colour PPF", swatch: "#2b8fb3", file: "paint-blue" },
  { name: "British Green", sub: "Metallic wrap", swatch: "#123d2c", file: "paint-green" },
  { name: "Royal Purple", sub: "Metallic wrap", swatch: "#5b2a8c", file: "paint-purple" },
];
const BONNETS: Opt[] = [
  { name: "Body colour", sub: "Matches paint", swatch: "", file: null },
  { name: "Carbon fibre", sub: "Exposed weave", swatch: "repeating-linear-gradient(45deg,#141417 0 2px,#34343a 2px 4px)", file: "bonnet-carbon" },
];
const WHEELS: Opt[] = [
  { name: "Gloss Black", sub: "As shown", swatch: "#0b0b0d", file: null },
  { name: "Gunmetal", sub: "Powder coat", swatch: "#4f5458", file: "wheel-gunmetal" },
  { name: "Silver", sub: "Machined", swatch: "linear-gradient(135deg,#f2f2f2,#9da1a5)", file: "wheel-silver" },
  { name: "Bronze", sub: "Satin bronze", swatch: "#8c6236", file: "wheel-bronze" },
  { name: "Gold", sub: "Gloss gold", swatch: "#c9a24a", file: "wheel-gold" },
];
const CALIPERS: Opt[] = [
  { name: "Orange", sub: "As shown", swatch: "#ff6a00", file: null },
  { name: "Red", sub: "High-temp paint", swatch: "#d5121e", file: "cal-red" },
  { name: "Yellow", sub: "High-temp paint", swatch: "#f2c200", file: "cal-yellow" },
  { name: "Blue", sub: "High-temp paint", swatch: "#1f5fe0", file: "cal-blue" },
];
const WINGS: Opt[] = [
  { name: "GT wing", sub: "Carbon, fitted", swatch: "repeating-linear-gradient(45deg,#141417 0 2px,#34343a 2px 4px)", file: null },
  { name: "No wing", sub: "Clean rear deck", swatch: "transparent", file: "no-wing" },
];
const ACCENTS: Opt[] = [
  { name: "Orange", sub: "As shown", swatch: "#ff6a00", file: null },
  { name: "Gloss Black", sub: "Stealth trim", swatch: "#0b0b0d", file: "accent-black" },
];
const ADDONS = ["Ceramic coating", "Graphene coating", "Clear PPF", "Heat control film", "Sunroof PPF", "Ambient lighting", "Dashcam", "Seat covers", "Floor mats"];

type Key = "paint" | "bonnet" | "wheel" | "caliper" | "wing" | "accent";
const LISTS: Record<Key, Opt[]> = { paint: PAINTS, bonnet: BONNETS, wheel: WHEELS, caliper: CALIPERS, wing: WINGS, accent: ACCENTS };
const LABEL: Record<Key, string> = { paint: "Paint", bonnet: "Bonnet", wheel: "Wheels", caliper: "Calipers", wing: "Rear wing", accent: "Accents" };
/** overlay order (bottom → top) and the mask each one is cut through */
const LAYERS: Exclude<Key, "paint">[] = ["wheel", "caliper", "accent", "bonnet", "wing"];

type Build = Record<Key, number> & { addons: string[] };
const START: Build = { paint: 0, bonnet: 0, wheel: 0, caliper: 0, wing: 0, accent: 0, addons: [] };

// ─── Steps (camera = focus point on a 1600×900 frame + zoom) ──
type Cam = [x: number, y: number, zoom: number];
const STEPS: { id: string; title: string; sub: string; key: Key | null; cam: Cam }[] = [
  { id: "paint", title: "Paint", sub: "Colour PPF, wraps & chrome", key: "paint", cam: [800, 500, 1] },
  { id: "bonnet", title: "Bonnet", sub: "Body colour or carbon", key: "bonnet", cam: [1180, 520, 1.7] },
  { id: "wheels", title: "Wheels", sub: "Choose your rim finish", key: "wheel", cam: [860, 590, 2] },
  { id: "calipers", title: "Calipers", sub: "Brake caliper colour", key: "caliper", cam: [840, 600, 2.4] },
  { id: "wing", title: "Rear wing", sub: "Fitted or removed", key: "wing", cam: [400, 400, 2] },
  { id: "accents", title: "Accents", sub: "Trim & splitter colour", key: "accent", cam: [930, 600, 1.35] },
  { id: "extras", title: "Protection & extras", sub: "Add to your build", key: null, cam: [800, 500, 1] },
];
const HOME: Cam = [800, 500, 1];
const FW = 1600, FH = 900;

const cache = new Map<string, Promise<HTMLImageElement>>();
const img = (name: string) => {
  if (!cache.has(name))
    cache.set(
      name,
      new Promise((res, rej) => {
        const i = new Image();
        i.decoding = "async";
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = IMG + name + (name.startsWith("mask-") ? ".png" : ".webp");
      }),
    );
  return cache.get(name)!;
};

/** The wing-off layer shows body under the old wing, so it comes in each paint. */
const layerFile = (k: Exclude<Key, "paint">, b: Build) => {
  const f = LISTS[k][b[k]].file!;
  const p = PAINTS[b.paint].file!;
  return k === "wing" && p !== "paint-white" ? "nowing-" + p.slice(6) : f;
};

/** Compose a build onto ctx from the renders + masks. */
async function compose(ctx: CanvasRenderingContext2D, b: Build, off: CanvasRenderingContext2D) {
  const base = await img(PAINTS[b.paint].file!);
  const layers = await Promise.all(
    LAYERS.filter((k) => LISTS[k][b[k]].file).map(async (k) => [await img(layerFile(k, b)), await img("mask-" + k)] as const),
  );
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(base, 0, 0, FW, FH);
  for (const [layer, mask] of layers) {
    off.globalCompositeOperation = "source-over";
    off.clearRect(0, 0, FW, FH);
    off.drawImage(layer, 0, 0, FW, FH);
    off.globalCompositeOperation = "destination-in";
    off.drawImage(mask, 0, 0, FW, FH);
    ctx.drawImage(off.canvas, 0, 0);
  }
}

export default function Customize({ page = false }: { page?: boolean }) {
  const [b, setB] = useState<Build>(START);
  const [step, setStep] = useState(-1); // -1 intro · 0..N-1 steps · N summary
  const [ready, setReady] = useState(false);
  const [split, setSplit] = useState(0.5);
  const section = useRef<HTMLElement>(null);
  const cvA = useRef<HTMLCanvasElement>(null);
  const cvB = useRef<HTMLCanvasElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLCanvasElement | null>(null);
  const offRef = useRef<CanvasRenderingContext2D | null>(null);
  const hit = useRef<Partial<Record<Key, Uint8ClampedArray>>>({});
  const job = useRef(0);
  const N = STEPS.length;
  const summary = step === N;

  // on phones the panel is long: bring the car back into view when the step changes
  useEffect(() => {
    const el = section.current;
    if (step < 0 || !el || window.innerWidth >= 1024) return;
    const top = el.getBoundingClientRect().top;
    if (top >= -4) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -64, duration: 0.9 });
    else window.scrollTo({ top: window.scrollY + top - 64, behavior: "smooth" });
  }, [step]);
  const cur = step >= 0 && step < N ? STEPS[step] : null;

  // warm up when the section gets close: base + masks first, the rest in the background
  useEffect(() => {
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        await Promise.all(["paint-white", ...LAYERS.map((k) => "mask-" + k)].map(img));
        // small copies of the masks so a tap on the car can find the part under it
        const c = document.createElement("canvas");
        c.width = 400;
        c.height = 225;
        const x = c.getContext("2d", { willReadFrequently: true })!;
        for (const k of LAYERS) {
          x.clearRect(0, 0, 400, 225);
          x.drawImage(await img("mask-" + k), 0, 0, 400, 225);
          hit.current[k] = x.getImageData(0, 0, 400, 225).data;
        }
        setReady(true);
        const rest = Object.values(LISTS).flatMap((l) => l.map((o) => o.file).filter(Boolean) as string[]);
        const idle = (cb: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(cb) : setTimeout(cb, 300));
        idle(() => rest.forEach((f) => img(f)));
      },
      { rootMargin: "120% 0px" },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // compose on every change; the new look sweeps in under a line of light
  useEffect(() => {
    if (!ready) return;
    const id = ++job.current;
    const cvs = front.current === cvA.current ? cvB.current : cvA.current;
    if (!cvs) return;
    if (!offRef.current) {
      const o = document.createElement("canvas");
      o.width = FW;
      o.height = FH;
      offRef.current = o.getContext("2d")!;
    }
    (async () => {
      cvs.width = FW;
      cvs.height = FH;
      await compose(cvs.getContext("2d")!, b, offRef.current!);
      if (id !== job.current) return; // a newer choice won
      const old = front.current;
      cvs.getAnimations().forEach((a) => a.cancel());
      cvs.style.zIndex = "2";
      cvs.style.opacity = "1";
      if (old) old.style.zIndex = "1";
      front.current = cvs;
      if (!old || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (old) old.style.opacity = "0";
        return;
      }
      const dur = 1000, easing = "cubic-bezier(.65,0,.35,1)";
      cvs.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], { duration: dur, easing }).onfinish = () => {
        if (front.current === cvs) old.style.opacity = "0";
      };
      line.current?.animate(
        [
          { top: "10%", opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.85 },
          { top: "92%", opacity: 0 },
        ],
        { duration: dur, easing },
      );
    })();
  }, [b, ready]);

  const choose = (k: Key, i: number) => setB((x) => ({ ...x, [k]: i }));
  const name = (k: Key) => LISTS[k][b[k]].name;

  // camera
  const cam: Cam = summary || step < 0 ? HOME : cur!.cam;
  const [cx, cy, z] = cam;
  const camStyle = { transform: `scale(${z}) translate(${(0.5 - cx / FW) * 100}%, ${(0.5 - cy / FH) * 100}%)` };

  // tap the car to jump to that part
  const onStage = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ready || summary || step < 0) return;
    const rc = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rc.left) / rc.width) * 400), y = Math.floor(((e.clientY - rc.top) / rc.height) * 225);
    if (x < 0 || y < 0 || x >= 400 || y >= 225) return;
    const i = (y * 400 + x) * 4 + 3;
    const order: Key[] = ["caliper", "wheel", "accent", "bonnet", "wing"];
    const k = order.find((p) => (hit.current[p]?.[i] ?? 0) > 110);
    const target = k ?? (y > 70 && y < 150 && x > 70 && x < 360 ? "paint" : null);
    if (target) setStep(STEPS.findIndex((s) => s.key === target));
  };

  // before / after drag on the summary (box covers 12–88% of the frame)
  const dragBox = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const rc = e.currentTarget.getBoundingClientRect();
    setSplit(0.12 + Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)) * 0.76);
  };

  const rows: [string, string][] = (Object.keys(LISTS) as Key[]).map((k) => [LABEL[k], name(k)]);
  const msg = `Hi KasCar! I built this look on your website:\n\n${rows.map(([l, v]) => `${l}: ${v}`).join("\n")}${b.addons.length ? `\nAdd-ons: ${b.addons.join(", ")}` : ""}\n\nCan you tell me what it would take to do this on my car?`;
  const btn = "rounded-md px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.25em] transition-colors";
  const tick = (on: boolean) => (
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] transition-all ${on ? "bg-flame text-black" : "border border-white/15 text-transparent"}`}>✓</span>
  );
  const cardCls = (on: boolean) =>
    `flex items-center gap-3 rounded-lg border px-3 py-3 text-left transition-all duration-300 ${on ? "border-flame bg-flame/[0.08] shadow-[0_0_24px_-8px_rgba(255,122,0,.6)]" : "border-white/10 bg-black/50 hover:border-white/30"}`;
  const swatchOf = (k: Key, o: Opt) => (k === "bonnet" && !o.file ? PAINTS[b.paint].swatch : o.swatch);

  return (
    <section id="customize" ref={section} className={`relative overflow-x-clip bg-black ${page ? "pt-16 lg:pt-0" : ""}`}>
      <div className="relative flex flex-col lg:block lg:h-[100svh] lg:min-h-[700px]">
        {/* progress */}
        <div className="absolute inset-x-0 top-0 z-30 h-px bg-white/10">
          <div className="h-full bg-flame shadow-[0_0_12px_#ff7a00] transition-[width] duration-700" style={{ width: `${((step + 1) / (N + 1)) * 100}%` }} />
        </div>

        {/* ── Stage ── */}
        <div className={`overflow-hidden bg-black lg:absolute lg:inset-0 lg:h-auto ${step < 0 ? "relative h-[70svh] min-h-[420px]" : summary ? "relative h-[46svh] min-h-[280px]" : "sticky top-[64px] z-10 h-[38svh] min-h-[240px]"}`}>
          <div className="absolute left-1/2 top-1/2 aspect-[16/9] w-[190%] -translate-x-1/2 -translate-y-1/2 sm:w-[130%] lg:left-[62%] lg:w-[84%]">
            <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.7,0,.2,1)] will-change-transform" style={camStyle}>
              <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_12%,#000_74%,transparent_98%)]" onClick={onStage}>
                <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent_0%,#000_12%,#000_90%,transparent_100%)]">
                  <img src={IMG + "paint-white.webp"} alt="Supercar in the KasCar studio" className="absolute inset-0 h-full w-full" />
                  {[cvA, cvB].map((r, i) => (
                    <canvas key={i} ref={r} aria-hidden className="absolute inset-0 h-full w-full opacity-0" />
                  ))}
                  {summary && (
                    <img src={IMG + "paint-white.webp"} alt="" className="pointer-events-none absolute inset-0 z-[3] h-full w-full" style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }} />
                  )}
                  <div ref={line} className="pointer-events-none absolute inset-x-[10%] top-0 z-[4] h-[2px] -translate-y-1/2 bg-white opacity-0 shadow-[0_0_16px_4px_rgba(255,255,255,.8),0_0_60px_12px_rgba(255,122,0,.5)]" />
                </div>
              </div>
              {summary && (
                <div className="absolute inset-x-[12%] inset-y-0 z-10 cursor-ew-resize touch-none" onPointerDown={dragBox} onPointerMove={dragBox}>
                  <div className="absolute inset-y-[22%] w-px bg-flame shadow-[0_0_10px_#ff7a00]" style={{ left: `${((split - 0.12) / 0.76) * 100}%` }}>
                    <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame text-sm font-bold text-black">⇆</span>
                    <span className="absolute -left-16 top-0 font-mono text-[9px] uppercase tracking-[0.25em] text-white/70">Before</span>
                    <span className="absolute left-3 top-0 font-mono text-[9px] uppercase tracking-[0.25em] text-flame">After</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-black via-black/60 to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-black to-transparent" />

          {/* intro: centred on phones, a left column beside the car on desktop */}
          <div className={`absolute inset-0 z-20 flex flex-col items-center justify-end px-6 pb-8 text-center transition-opacity duration-700 lg:items-start lg:justify-center lg:pb-0 lg:px-[5vw] lg:pt-[72px] lg:text-left ${step < 0 ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent lg:bg-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/60 lg:to-transparent lg:[background-size:60%_100%] lg:bg-no-repeat" />
            <div className="relative lg:w-[min(480px,36vw)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-flame">KasCar customisation studio</p>
              <h2 className="mt-3 font-display text-[14vw] uppercase leading-[0.85] tracking-tight lg:text-[min(5.2vw,10.5vh)]">
                Build your <br className="hidden lg:block" />
                <span className="text-flame">look.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-white/70 md:text-base lg:mx-0 lg:mt-[2vh]">Paint, carbon, wheels, calipers, wing, accents. See it on the car, then send it to us.</p>
              <div className="mt-[3vh] hidden grid-cols-2 gap-1.5 lg:grid">
                {STEPS.map((st, i) => (
                  <button key={st.id} onClick={() => setStep(i)} className={`group flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3.5 py-[min(1.2vh,10px)] text-left backdrop-blur transition-colors hover:border-flame/60 ${i === STEPS.length - 1 ? "col-span-2" : ""}`}>
                    <span>
                      <span className="block font-mono text-[9px] tracking-[0.2em] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                      <span className="block text-sm font-semibold leading-tight">{st.title}</span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/45 transition-colors group-hover:text-flame">
                      {st.key ? `${LISTS[st.key].length} options` : `${ADDONS.length} add-ons`}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:mt-[3vh] lg:justify-start">
                <button onClick={() => setStep(0)} className={`bg-flame text-black hover:bg-white ${btn}`}>
                  Start building →
                </button>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 lg:inline">About a minute · Free</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Step panel ── */}
        {cur && (
          <div className="relative z-20 flex flex-col px-[5vw] pb-10 pt-2 lg:absolute lg:bottom-[7%] lg:left-[5vw] lg:top-[11%] lg:w-[400px] lg:px-0 lg:pb-0 lg:pt-0">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-flame">
                Step {String(step + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">KasCar studio</p>
            </div>
            <h3 key={cur.id} className="kc-rise mt-2 font-display text-5xl uppercase leading-none md:text-6xl">{cur.title}</h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">{cur.sub}</p>

            <div
              key={cur.id + "-list"}
              data-lenis-prevent
              className={`kc-rise kc-scroll mt-6 grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-2 overflow-y-auto overscroll-contain pr-1 ${(cur.key ? LISTS[cur.key].length : ADDONS.length) > 5 ? "lg:grid-cols-2" : "lg:grid-cols-1"}`}
            >
              {cur.key &&
                LISTS[cur.key].map((o, i) => {
                  const k = cur.key!;
                  const on = b[k] === i;
                  return (
                    <button key={o.name} onClick={() => choose(k, i)} aria-pressed={on} aria-label={`${LABEL[k]}: ${o.name}`} className={cardCls(on)}>
                      <span className={`h-6 w-6 shrink-0 rounded-full ring-1 ${o.swatch === "transparent" ? "border border-dashed border-white/40 ring-transparent" : "ring-white/20"}`} style={{ background: swatchOf(k, o) }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold leading-tight">{o.name}</span>
                        <span className="block truncate font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">{o.sub}</span>
                      </span>
                      {tick(on)}
                    </button>
                  );
                })}
              {cur.id === "extras" &&
                ADDONS.map((a) => {
                  const on = b.addons.includes(a);
                  return (
                    <button key={a} onClick={() => setB((x) => ({ ...x, addons: on ? x.addons.filter((y) => y !== a) : [...x.addons, a] }))} aria-pressed={on} className={`justify-between ${cardCls(on)}`}>
                      <span className="text-[13px] font-semibold leading-tight">{a}</span>
                      {tick(on)}
                    </button>
                  );
                })}
            </div>

            <div className="mt-5 flex gap-2">
              <button onClick={() => setStep(step - 1)} className={`border border-white/15 text-white/70 hover:border-white/40 hover:text-white ${btn}`}>
                ← Back
              </button>
              <button onClick={() => setStep(step + 1)} className={`flex-1 truncate bg-flame text-black hover:bg-white ${btn}`}>
                {step === N - 1 ? "Build summary →" : `Next · ${STEPS[step + 1].title} →`}
              </button>
            </div>
          </div>
        )}

        {/* step index (desktop) */}
        {cur && (
          <div className="absolute bottom-[7%] right-[5vw] z-20 hidden items-center gap-5 lg:flex">
            {STEPS.map((s, i) => (
              <button key={s.id} onClick={() => setStep(i)} className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${i === step ? "text-flame" : i < step ? "text-white/60 hover:text-white" : "text-white/30 hover:text-white"}`}>
                {s.title.split(" ")[0]}
              </button>
            ))}
          </div>
        )}

        {/* ── Summary ── */}
        {summary && (
          <div className="kc-rise relative z-20 flex flex-col px-[5vw] pb-12 lg:absolute lg:bottom-[7%] lg:left-[5vw] lg:top-[11%] lg:w-[380px] lg:px-0 lg:pb-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">Your configuration</p>
            <h3 className="mt-2 font-display text-5xl uppercase leading-[0.9] md:text-6xl">Build summary</h3>
            <p className="mt-3 font-display text-3xl uppercase leading-none text-flame">{name("paint")}</p>
            <ul className="mt-5 divide-y divide-white/[0.07] rounded-lg border border-white/10 bg-black/60 text-sm">
              {rows.slice(1).map(([l, v]) => (
                <li key={l} className="flex items-center justify-between px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{l}</span>
                  <span className="font-semibold">{v}</span>
                </li>
              ))}
              {b.addons.length > 0 && (
                <li className="px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Add-ons</span>
                  <p className="mt-1 font-semibold text-flame">{b.addons.join(" · ")}</p>
                </li>
              )}
            </ul>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">Drag across the car to compare before / after</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setStep(0)} className={`border border-white/15 text-white/70 hover:border-white/40 hover:text-white ${btn}`}>
                Edit
              </button>
              <a href={waLink(msg)} target="_blank" rel="noreferrer" className={`flex-1 bg-flame text-center text-black hover:bg-white ${btn}`}>
                Reserve this build →
              </a>
            </div>
            <button
              onClick={() => {
                setB(START);
                setStep(0);
              }}
              className="mt-3 self-start font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 hover:text-flame"
            >
              Start over ↺
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
