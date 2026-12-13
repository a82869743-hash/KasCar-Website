import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { waLink } from "../config/site";

// ─── Options (hex colours, all editable) ───────────────────────
type Opt = { name: string; hex: string | null; sub: string };
const PAINTS: Opt[] = [
  { name: "Pearl White", hex: null, sub: "Factory" },
  { name: "Gloss Black", hex: "#0b0b0d", sub: "Colour PPF" },
  { name: "Nardo Grey", hex: "#7d8184", sub: "Colour PPF" },
  { name: "Racing Red", hex: "#b10f1c", sub: "Colour PPF" },
  { name: "Sunset Orange", hex: "#ff6a00", sub: "Colour PPF" },
  { name: "Miami Blue", hex: "#1aa3dc", sub: "Colour PPF" },
  { name: "Midnight Blue", hex: "#16295a", sub: "Metallic wrap" },
  { name: "British Green", hex: "#0f3a28", sub: "Metallic wrap" },
  { name: "Acid Lime", hex: "#93c712", sub: "Colour PPF" },
  { name: "Royal Purple", hex: "#5a2687", sub: "Metallic wrap" },
  { name: "Liquid Gold", hex: "#c39a45", sub: "Satin wrap" },
];
const MATCH = "match", CARBON = "carbon";
const PANEL: Opt[] = [
  { name: "Body colour", hex: MATCH, sub: "Matches paint" },
  { name: "Carbon fibre", hex: CARBON, sub: "Forged look" },
  ...PAINTS.slice(1).map((p) => ({ ...p, sub: "Contrast" })),
];
const WINGS: Opt[] = [
  { name: "Carbon fibre", hex: null, sub: "As shown" },
  { name: "Body colour", hex: MATCH, sub: "Painted" },
  { name: "Gloss Black", hex: "#0b0b0d", sub: "Painted" },
  { name: "Orange", hex: "#ff6a00", sub: "Painted" },
  { name: "Red", hex: "#b10f1c", sub: "Painted" },
];
const FINISHES = ["Gloss", "Satin", "Matte"] as const;
const ACCENTS: Opt[] = [
  { name: "Orange", hex: null, sub: "As shown" },
  { name: "Black", hex: "#111114", sub: "Stealth" },
  { name: "Red", hex: "#d0141f", sub: "Wrap" },
  { name: "Gold", hex: "#d4a64a", sub: "Wrap" },
  { name: "Blue", hex: "#1f6fe0", sub: "Wrap" },
  { name: "White", hex: "#f2f2f2", sub: "Wrap" },
];
const WHEELS: Opt[] = [
  { name: "Gloss Black", hex: null, sub: "As shown" },
  { name: "Gunmetal", hex: "#5b6066", sub: "Powder coat" },
  { name: "Silver", hex: "#cfd3d6", sub: "Powder coat" },
  { name: "Bronze", hex: "#9c6a32", sub: "Powder coat" },
  { name: "Gold", hex: "#c9a24a", sub: "Powder coat" },
  { name: "White", hex: "#eeeeee", sub: "Powder coat" },
];
const CALIPERS: Opt[] = [
  { name: "Orange", hex: null, sub: "As shown" },
  { name: "Red", hex: "#d5121e", sub: "High-temp paint" },
  { name: "Yellow", hex: "#f2c200", sub: "High-temp paint" },
  { name: "Blue", hex: "#1f6fe0", sub: "High-temp paint" },
  { name: "Green", hex: "#2fbf4a", sub: "High-temp paint" },
  { name: "Black", hex: "#141416", sub: "High-temp paint" },
];
const ADDONS = ["Ceramic coating", "Graphene coating", "Clear PPF", "Heat control film", "Sunroof PPF", "Ambient lighting", "Dashcam", "Seat covers", "Floor mats"];

type Key = "body" | "bonnet" | "roof" | "mirror" | "bumper" | "wing" | "accent" | "wheel" | "caliper";
const LISTS: Record<Key, Opt[]> = { body: PAINTS, bonnet: PANEL, roof: PANEL, mirror: PANEL, bumper: PANEL, wing: WINGS, accent: ACCENTS, wheel: WHEELS, caliper: CALIPERS };
const LABEL: Record<Key, string> = { body: "Paint", bonnet: "Bonnet", roof: "Roof", mirror: "Mirrors", bumper: "Front bumper", wing: "Rear wing", accent: "Accents", wheel: "Wheels", caliper: "Calipers" };

type Build = Record<Key, number> & { finish: number; wingOn: boolean; addons: string[] };
const START: Build = { body: 0, bonnet: 0, roof: 0, mirror: 0, bumper: 0, wing: 0, accent: 0, wheel: 0, caliper: 0, finish: 0, wingOn: true, addons: [] };

// ─── Steps (camera = focus point on the 1672×942 photo + zoom) ──
type Cam = [x: number, y: number, zoom: number];
const STEPS = [
  { id: "paint", title: "Paint", sub: "Choose colour & finish", keys: ["body"] as Key[], cam: [850, 520, 1] as Cam },
  { id: "panels", title: "Carbon & panels", sub: "Contrast or carbon parts", keys: [] as Key[], cam: [1180, 500, 1.6] as Cam },
  { id: "wheels", title: "Wheels", sub: "Choose your rim finish", keys: ["wheel"] as Key[], cam: [880, 600, 2.1] as Cam },
  { id: "calipers", title: "Calipers", sub: "Brake caliper colour", keys: ["caliper"] as Key[], cam: [860, 605, 2.3] as Cam },
  { id: "wing", title: "Rear wing", sub: "Fit, remove or colour it", keys: ["wing"] as Key[], cam: [400, 420, 2.1] as Cam },
  { id: "accents", title: "Accents", sub: "Trim & splitter colour", keys: ["accent"] as Key[], cam: [980, 620, 1.35] as Cam },
  { id: "extras", title: "Protection & extras", sub: "Add to your build", keys: [] as Key[], cam: [850, 520, 1] as Cam },
];
const PANEL_KEYS: Key[] = ["bonnet", "roof", "mirror", "bumper"];
const PANEL_CAM: Partial<Record<Key, Cam>> = { bonnet: [1220, 490, 1.8], roof: [680, 380, 2], mirror: [720, 445, 2.4], bumper: [1240, 610, 1.8] };
const HOME: Cam = [836, 520, 1];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const ss = (x: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const load = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
/** 2×2 twill weave, 0..1 */
const weave = (x: number, y: number) => {
  const a = ((x >> 2) + (y >> 2)) & 3;
  const t = a < 2 ? ((x + y) & 3) / 3 : ((x - y + 64) & 3) / 3;
  return a < 2 ? 0.35 + 0.65 * t : 0.15 + 0.4 * t;
};
const swatch = (k: Key, o: Opt, body: number) =>
  o.hex === MATCH
    ? (PAINTS[body].hex ?? "linear-gradient(135deg,#fff,#d9dde0)")
    : o.hex === CARBON || (k === "wing" && o.hex === null)
      ? "repeating-linear-gradient(45deg,#141417 0 2px,#34343a 2px 4px)"
      : (o.hex ?? (k === "body" ? "linear-gradient(135deg,#fff,#d9dde0)" : k === "wheel" ? "#0b0b0d" : "#ff7a00"));

type Data = { base: Uint8ClampedArray; noWing: Uint8ClampedArray; mask: Uint8ClampedArray; rims: Uint8ClampedArray; parts: Uint8ClampedArray; w: number; h: number };

/** Recolour the studio photo for a build (pixel loop over soft masks). */
function paint(d: Data, b: Build, out: ImageData) {
  const o = out.data, mask = d.mask, rims = d.rims, parts = d.parts, w = d.w;
  const base = b.wingOn ? d.base : d.noWing;
  const fin = b.finish, specK = [0.9, 0.38, 0.1][fin];
  const bodyHex = PAINTS[b.body].hex;
  const panel: (number[] | "c" | null)[] = [null];
  for (const k of ["body", "bonnet", "roof", "mirror", "bumper"] as const) {
    const hex = k === "body" ? bodyHex : PANEL[b[k]].hex === MATCH ? bodyHex : PANEL[b[k]].hex;
    panel.push(hex === CARBON ? "c" : hex ? rgb(hex) : null);
  }
  const wHex = WINGS[b.wing].hex;
  const wing = wHex === MATCH ? (bodyHex ? rgb(bodyHex) : [0.93, 0.93, 0.94]) : wHex ? rgb(wHex) : null;
  const accent = ACCENTS[b.accent].hex ? rgb(ACCENTS[b.accent].hex!) : null;
  const wheel = WHEELS[b.wheel].hex ? rgb(WHEELS[b.wheel].hex!) : null;
  const cal = CALIPERS[b.caliper].hex ? rgb(CALIPERS[b.caliper].hex!) : null;

  for (let i = 0, px = 0; i < o.length; i += 4, px++) {
    let r = base[i] / 255, g = base[i + 1] / 255, bl = base[i + 2] / 255;
    const L = 0.299 * r + 0.587 * g + 0.114 * bl;
    const id = Math.round(parts[i] / 40);
    const mp = mask[i] / 255, ma = mask[i + 1] / 255, mc = mask[i + 2] / 255, mr = rims[i] / 255;
    const mw = b.wingOn ? parts[i + 1] / 255 : 0;

    if (mp > 0.01 && id > 0 && id < 6) {
      const c = panel[id];
      if (c || fin) {
        let nr: number, ng: number, nb: number;
        if (c === "c") {
          const v = weave(px % w, (px / w) | 0) * 0.085 + 0.018;
          const sh = 0.5 + 1.1 * L, sp = ss(L, 0.8, 0.99) * 0.5;
          nr = v * sh + sp;
          ng = v * sh + sp;
          nb = v * sh * 1.08 + sp;
        } else {
          const col = c ?? [0.93, 0.93, 0.94];
          const spec = ss(L, 0.74, 0.98) * specK;
          const shade = fin === 0 ? Math.min(1, L * 1.12) : fin === 1 ? 0.3 + 0.7 * L : 0.5 + 0.42 * L;
          nr = col[0] * shade + spec;
          ng = col[1] * shade + spec;
          nb = col[2] * shade + spec;
        }
        r += (nr - r) * mp;
        g += (ng - g) * mp;
        bl += (nb - bl) * mp;
      }
    }
    if (mw > 0.01 && wing && ma < 0.5) {
      const k = Math.min(1.1, 0.25 + L * 2.6), sp = ss(L, 0.35, 0.8) * 0.45;
      r += (wing[0] * k + sp - r) * mw;
      g += (wing[1] * k + sp - g) * mw;
      bl += (wing[2] * k + sp - bl) * mw;
    }
    const V = Math.max(r, g, bl);
    if (ma > 0.01 && accent) {
      const k = 0.35 + 0.75 * V;
      r += (accent[0] * k - r) * ma;
      g += (accent[1] * k - g) * ma;
      bl += (accent[2] * k - bl) * ma;
    }
    if (mc > 0.01 && cal) {
      const k = 0.35 + 0.75 * V;
      r += (cal[0] * k - r) * mc;
      g += (cal[1] * k - g) * mc;
      bl += (cal[2] * k - bl) * mc;
    }
    if (mr > 0.01 && wheel) {
      const k = Math.min(1.15, 0.22 + L * 2.4), sp = ss(L, 0.45, 0.85) * 0.5;
      r += (wheel[0] * k + sp - r) * mr;
      g += (wheel[1] * k + sp - g) * mr;
      bl += (wheel[2] * k + sp - bl) * mr;
    }
    o[i] = r * 255;
    o[i + 1] = g * 255;
    o[i + 2] = bl * 255;
    o[i + 3] = 255;
  }
}

/** Step-by-step customisation studio: camera moves to each part, colours sweep across the car. */
export default function Customize({ page = false }: { page?: boolean }) {
  const [b, setB] = useState<Build>(START);
  const [step, setStep] = useState(-1); // -1 intro · 0..N-1 steps · N summary
  const [panelKey, setPanelKey] = useState<Key>("bonnet");
  const [loaded, setLoaded] = useState(false);
  const [split, setSplit] = useState(0.5);
  const section = useRef<HTMLElement>(null);
  const cvA = useRef<HTMLCanvasElement>(null);
  const cvB = useRef<HTMLCanvasElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLCanvasElement | null>(null);
  const data = useRef<Data | null>(null);
  const N = STEPS.length;
  const summary = step === N;
  const cur = step >= 0 && step < N ? STEPS[step] : null;

  // load the photo + masks only when the section gets close
  useEffect(() => {
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const [img, m, r, p, wo] = await Promise.all(
          ["/img/B3-white.webp", "/img/custom/car-mask.png", "/img/custom/car-rims.png", "/img/custom/car-parts.png", "/img/custom/wing-off.webp"].map(load),
        );
        const w = img.naturalWidth, h = img.naturalHeight;
        const read = (i: HTMLImageElement, patch?: HTMLImageElement) => {
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const x = c.getContext("2d", { willReadFrequently: true })!;
          x.drawImage(i, 0, 0, w, h);
          if (patch) x.drawImage(patch, 200, 320);
          return x.getImageData(0, 0, w, h).data;
        };
        data.current = { base: read(img), noWing: read(img, wo), mask: read(m), rims: read(r), parts: read(p), w, h };
        setLoaded(true);
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // repaint on every change; the new look sweeps in under a line of light
  useEffect(() => {
    const d = data.current;
    if (!d) return;
    const cvs = front.current === cvA.current ? cvB.current : cvA.current;
    if (!cvs) return;
    const raf = requestAnimationFrame(() => {
      cvs.width = d.w;
      cvs.height = d.h;
      const ctx = cvs.getContext("2d")!;
      const out = ctx.createImageData(d.w, d.h);
      paint(d, b, out);
      ctx.putImageData(out, 0, 0);
      const old = front.current;
      cvs.getAnimations().forEach((a) => a.cancel());
      cvs.style.zIndex = "2";
      cvs.style.opacity = "1";
      if (old) old.style.zIndex = "1";
      front.current = cvs;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!old || reduce) {
        if (old) old.style.opacity = "0";
        return;
      }
      const dur = 950, easing = "cubic-bezier(.65,0,.35,1)";
      cvs.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], { duration: dur, easing }).onfinish = () => {
        if (front.current === cvs) old.style.opacity = "0";
      };
      line.current?.animate(
        [
          { top: "8%", opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.85 },
          { top: "92%", opacity: 0 },
        ],
        { duration: dur, easing },
      );
    });
    return () => cancelAnimationFrame(raf);
  }, [b, loaded]);

  const update = (patch: Partial<Build>) => setB((x) => ({ ...x, ...patch }));
  const choose = (k: Key, i: number) => update(k === "wing" ? { wing: i, wingOn: true } : ({ [k]: i } as Partial<Build>));
  const name = (k: Key) => (k === "wing" && !b.wingOn ? "Removed" : LISTS[k][b[k]].name);

  // camera
  const cam: Cam = summary || step < 0 ? HOME : cur!.id === "panels" ? PANEL_CAM[panelKey]! : cur!.cam;
  const [cx, cy, z] = cam;
  const camStyle = { transform: `scale(${z}) translate(${(0.5 - cx / 1672) * 100}%, ${(0.5 - cy / 942) * 100}%)` };

  // tap the car to jump to that part
  const onStage = (e: React.MouseEvent<HTMLDivElement>) => {
    const d = data.current;
    if (!d || summary || step < 0) return;
    const rc = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rc.left) / rc.width) * d.w), y = Math.round(((e.clientY - rc.top) / rc.height) * d.h);
    if (x < 0 || y < 0 || x >= d.w || y >= d.h) return;
    const i = (y * d.w + x) * 4;
    const go = (id: string, pk?: Key) => {
      if (pk) setPanelKey(pk);
      setStep(STEPS.findIndex((s) => s.id === id));
    };
    if (d.rims[i] > 100) return go("wheels");
    if (d.mask[i + 2] > 100) return go("calipers");
    if (d.mask[i + 1] > 100) return go("accents");
    const id = Math.round(d.parts[i] / 40);
    if (id === 1) go("paint");
    else if (id === 6) go("wing");
    else if (id >= 2 && id <= 5) go("panels", PANEL_KEYS[id - 2]);
  };

  // before / after drag on the summary
  // the drag box covers 12%–88% of the photo; split is a fraction of the full photo width
  const dragBox = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const rc = e.currentTarget.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width));
    setSplit(0.12 + f * 0.76);
  };

  const rows: [string, string][] = [
    ["Paint", `${name("body")} · ${FINISHES[b.finish]}`],
    ...(["bonnet", "roof", "mirror", "bumper", "wheel", "caliper", "wing", "accent"] as Key[]).map((k) => [LABEL[k], name(k)] as [string, string]),
  ];
  const msg = `Hi KasCar! I built this look on your website:\n\n${rows.map(([l, v]) => `${l}: ${v}`).join("\n")}${b.addons.length ? `\nAdd-ons: ${b.addons.join(", ")}` : ""}\n\nCan you tell me what it would take to do this on my car?`;
  const keys = cur ? (cur.id === "panels" ? [panelKey] : cur.keys) : [];
  const btn = "rounded-md px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.25em] transition-colors";
  const tick = (on: boolean) => (
    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] transition-all ${on ? "bg-flame text-black" : "border border-white/15 text-transparent"}`}>✓</span>
  );
  const cardCls = (on: boolean) =>
    `flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-all duration-300 ${on ? "border-flame bg-flame/[0.08] shadow-[0_0_24px_-8px_rgba(255,122,0,.6)]" : "border-white/10 bg-black/50 hover:border-white/30"}`;

  return (
    <section id="customize" ref={section} className={`relative overflow-x-clip bg-black ${page ? "pt-16 lg:pt-0" : ""}`}>
      <div className="relative flex flex-col lg:block lg:h-[100svh] lg:min-h-[700px]">
        {/* progress */}
        <div className="absolute inset-x-0 top-0 z-30 h-px bg-white/10">
          <div className="h-full bg-flame shadow-[0_0_12px_#ff7a00] transition-[width] duration-700" style={{ width: `${((step + 1) / (N + 1)) * 100}%` }} />
        </div>

        {/* ── Stage ── */}
        <div className={`overflow-hidden bg-black lg:absolute lg:inset-0 lg:h-auto ${step < 0 ? "relative h-[70svh] min-h-[420px]" : "sticky top-[64px] z-10 h-[38svh] min-h-[240px]"}`}>
          <div className="absolute left-1/2 top-1/2 aspect-[1672/942] w-[190%] -translate-x-1/2 -translate-y-1/2 sm:w-[130%] lg:left-[62%] lg:w-[84%]">
            <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.7,0,.2,1)] will-change-transform" style={camStyle}>
              <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_14%,#000_72%,transparent_97%)]" onClick={onStage}>
              <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent_0%,#000_12%,#000_90%,transparent_100%)]">
                <img src="/img/B3-white.webp" alt="White supercar in the KasCar studio" className="absolute inset-0 h-full w-full" />
                {[cvA, cvB].map((r, i) => (
                  <canvas key={i} ref={r} aria-hidden className="absolute inset-0 h-full w-full opacity-0" />
                ))}
                {summary && (
                  <img src="/img/B3-white.webp" alt="" className="pointer-events-none absolute inset-0 z-[3] h-full w-full" style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }} />
                )}
                <div ref={line} className="pointer-events-none absolute inset-x-[10%] top-0 z-[4] h-[2px] -translate-y-1/2 bg-white opacity-0 shadow-[0_0_16px_4px_rgba(255,255,255,.8),0_0_60px_12px_rgba(255,122,0,.5)]" />
              </div>
              </div>
              {summary && (
                <div className="absolute inset-x-[12%] inset-y-0 z-10 cursor-ew-resize touch-none" onPointerDown={dragBox} onPointerMove={dragBox}>
                  <div className="absolute inset-y-[22%] w-px bg-flame shadow-[0_0_10px_#ff7a00]" style={{ left: `${((split * 1672 - 0.12 * 1672) / (0.76 * 1672)) * 100}%` }}>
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

          {/* intro */}
          <div className={`absolute inset-0 z-20 flex flex-col items-center justify-center text-center transition-opacity duration-700 ${step < 0 ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className="pointer-events-none absolute inset-0 bg-black/55" />
            <p className="relative font-mono text-[10px] uppercase tracking-[0.4em] text-flame">KasCar customisation studio</p>
            <h2 className="relative mt-3 font-display text-[14vw] uppercase leading-[0.85] tracking-tight lg:text-[8vw]">
              Build your <span className="text-flame">look.</span>
            </h2>
            <p className="relative mt-4 max-w-md px-6 text-sm text-white/70 md:text-base">Paint, carbon, wheels, calipers, wing, accents — see it on the car, then send it to us.</p>
            <button onClick={() => setStep(0)} className={`relative mt-7 bg-flame text-black hover:bg-white ${btn}`}>
              Start building →
            </button>
          </div>
        </div>

        {/* ── Step panel ── */}
        {cur && (
          <div className="relative z-20 flex flex-col px-[5vw] pb-10 pt-2 lg:absolute lg:bottom-[7%] lg:left-[5vw] lg:top-[11%] lg:w-[360px] lg:px-0 lg:pb-0 lg:pt-0">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-flame">
                Step {String(step + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">KasCar studio</p>
            </div>
            <h3 key={cur.id} className="kc-rise mt-2 font-display text-5xl uppercase leading-none md:text-6xl">{cur.title}</h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">{cur.sub}</p>

            {cur.id === "panels" && (
              <div className="mt-5 grid grid-cols-4 gap-1 rounded-lg border border-white/10 p-1">
                {PANEL_KEYS.map((k) => (
                  <button key={k} onClick={() => setPanelKey(k)} aria-pressed={panelKey === k} className={`rounded-md py-2 text-[10px] font-semibold uppercase tracking-wider transition-colors ${panelKey === k ? "bg-white text-black" : "text-white/60 hover:text-white"}`}>
                    {k === "bumper" ? "Bumper" : LABEL[k]}
                  </button>
                ))}
              </div>
            )}

            <div key={`${cur.id}-${panelKey}`} className="kc-rise mt-5 grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-2 overflow-y-auto pr-1 [scrollbar-width:thin] lg:grid-cols-1">
              {keys.map((k) =>
                LISTS[k].map((o, i) => {
                  const on = b[k] === i && !(k === "wing" && !b.wingOn);
                  return (
                    <button key={k + o.name} onClick={() => choose(k, i)} aria-pressed={on} aria-label={`${LABEL[k]}: ${o.name}`} className={cardCls(on)}>
                      <span className="h-6 w-6 shrink-0 rounded-full ring-1 ring-white/20" style={{ background: swatch(k, o, b.body) }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold leading-tight">{o.name}</span>
                        <span className="block truncate font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">{o.sub}</span>
                      </span>
                      {tick(on)}
                    </button>
                  );
                }),
              )}
              {cur.id === "wing" && (
                <button onClick={() => update({ wingOn: !b.wingOn })} aria-pressed={!b.wingOn} className={`col-span-2 lg:col-span-1 ${cardCls(!b.wingOn)}`}>
                  <span className="h-6 w-6 shrink-0 rounded-full border border-dashed border-white/40" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold leading-tight">No wing</span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">Clean rear deck</span>
                  </span>
                  {tick(!b.wingOn)}
                </button>
              )}
              {cur.id === "extras" &&
                ADDONS.map((a) => {
                  const on = b.addons.includes(a);
                  return (
                    <button key={a} onClick={() => update({ addons: on ? b.addons.filter((x) => x !== a) : [...b.addons, a] })} aria-pressed={on} className={`justify-between ${cardCls(on)}`}>
                      <span className="text-[13px] font-semibold">{a}</span>
                      {tick(on)}
                    </button>
                  );
                })}
            </div>

            {cur.id === "paint" && (
              <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/10 p-1">
                {FINISHES.map((f, i) => (
                  <button key={f} onClick={() => update({ finish: i })} aria-pressed={b.finish === i} className={`rounded-md py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${b.finish === i ? "bg-white text-black" : "text-white/60 hover:text-white"}`}>
                    {f}
                  </button>
                ))}
              </div>
            )}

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
          <div className="kc-rise relative z-20 flex flex-col px-[5vw] pb-12 lg:absolute lg:bottom-[7%] lg:left-[5vw] lg:top-[10%] lg:w-[380px] lg:px-0 lg:pb-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-flame">Your configuration</p>
            <h3 className="mt-2 font-display text-5xl uppercase leading-[0.9] md:text-6xl">Build summary</h3>
            <p className="mt-3 font-display text-3xl uppercase leading-none text-flame">
              {name("body")} <span className="text-white/45">{FINISHES[b.finish]}</span>
            </p>
            <ul className="mt-5 min-h-0 flex-1 divide-y divide-white/[0.07] overflow-y-auto rounded-lg border border-white/10 bg-black/60 text-sm">
              {rows.slice(1).map(([l, v]) => (
                <li key={l} className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{l}</span>
                  <span className="font-semibold">{v}</span>
                </li>
              ))}
              {b.addons.length > 0 && (
                <li className="px-4 py-2.5">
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
