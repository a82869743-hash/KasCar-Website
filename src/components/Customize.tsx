import { useEffect, useRef, useState } from "react";
import { Kicker, Title, Button } from "./ui";
import { waLink } from "../config/site";

// ─── Options (hex colours, all editable) ───────────────────────
type Opt = { name: string; hex: string | null };
const PAINTS: Opt[] = [
  { name: "Pearl White", hex: null },
  { name: "Gloss Black", hex: "#0b0b0d" },
  { name: "Nardo Grey", hex: "#7d8184" },
  { name: "Racing Red", hex: "#b10f1c" },
  { name: "Sunset Orange", hex: "#ff6a00" },
  { name: "Miami Blue", hex: "#1aa3dc" },
  { name: "Midnight Blue", hex: "#16295a" },
  { name: "British Green", hex: "#0f3a28" },
  { name: "Acid Lime", hex: "#93c712" },
  { name: "Royal Purple", hex: "#5a2687" },
  { name: "Liquid Gold", hex: "#c39a45" },
];
const MATCH = "match", CARBON = "carbon";
/** Panels (bonnet, roof…) can follow the body, go carbon, or take any paint. */
const PANEL: Opt[] = [{ name: "Body colour", hex: MATCH }, { name: "Carbon fibre", hex: CARBON }, ...PAINTS];
const WINGS: Opt[] = [
  { name: "Carbon fibre", hex: null },
  { name: "Body colour", hex: MATCH },
  { name: "Gloss Black", hex: "#0b0b0d" },
  { name: "Orange", hex: "#ff6a00" },
  { name: "Red", hex: "#b10f1c" },
];
const FINISHES = ["Gloss", "Satin", "Matte"] as const;
const ACCENTS: Opt[] = [
  { name: "Orange", hex: null },
  { name: "Black", hex: "#111114" },
  { name: "Red", hex: "#d0141f" },
  { name: "Gold", hex: "#d4a64a" },
  { name: "Blue", hex: "#1f6fe0" },
  { name: "White", hex: "#f2f2f2" },
];
const WHEELS: Opt[] = [
  { name: "Gloss Black", hex: null },
  { name: "Gunmetal", hex: "#5b6066" },
  { name: "Silver", hex: "#cfd3d6" },
  { name: "Bronze", hex: "#9c6a32" },
  { name: "Gold", hex: "#c9a24a" },
  { name: "White", hex: "#eeeeee" },
];
const CALIPERS: Opt[] = [
  { name: "Orange", hex: null },
  { name: "Red", hex: "#d5121e" },
  { name: "Yellow", hex: "#f2c200" },
  { name: "Blue", hex: "#1f6fe0" },
  { name: "Green", hex: "#2fbf4a" },
  { name: "Black", hex: "#141416" },
];
const ADDONS = ["Ceramic coating", "Graphene coating", "Clear PPF", "Heat control film", "Sunroof PPF", "Ambient lighting", "Dashcam", "Seat covers", "Floor mats"];

// Parts: ids match the R channel of /img/custom/car-parts.png (id × 40)
const PARTS = [
  { key: "body", label: "Body", id: 1 },
  { key: "bonnet", label: "Bonnet", id: 2 },
  { key: "roof", label: "Roof", id: 3 },
  { key: "mirror", label: "Mirrors", id: 4 },
  { key: "bumper", label: "Front bumper", id: 5 },
  { key: "wing", label: "Rear wing", id: 6 },
  { key: "accent", label: "Accents", id: 0 },
  { key: "wheel", label: "Wheels", id: 0 },
  { key: "caliper", label: "Calipers", id: 0 },
  { key: "extras", label: "Accessories", id: 0 },
] as const;
type PartKey = (typeof PARTS)[number]["key"];
type ColourKey = Exclude<PartKey, "extras">;
const LISTS: Record<ColourKey, Opt[]> = {
  body: PAINTS, bonnet: PANEL, roof: PANEL, mirror: PANEL, bumper: PANEL, wing: WINGS, accent: ACCENTS, wheel: WHEELS, caliper: CALIPERS,
};

type Build = Record<ColourKey, number> & { finish: number; wingOn: boolean; addons: string[] };
const START: Build = { body: 0, bonnet: 0, roof: 0, mirror: 0, bumper: 0, wing: 0, accent: 0, wheel: 0, caliper: 0, finish: 0, wingOn: true, addons: [] };
const PANEL_KEYS = ["body", "bonnet", "roof", "mirror", "bumper"] as const;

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

type Data = { base: Uint8ClampedArray; noWing: Uint8ClampedArray; mask: Uint8ClampedArray; rims: Uint8ClampedArray; parts: Uint8ClampedArray; w: number; h: number };

/** Interactive car builder: recolours the studio photo panel by panel from soft masks. */
export default function Customize({ page = false }: { page?: boolean }) {
  const [b, setB] = useState<Build>(START);
  const [part, setPart] = useState<PartKey>("body");
  const [flash, setFlash] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const section = useRef<HTMLElement>(null);
  const cvA = useRef<HTMLCanvasElement>(null);
  const cvB = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement | null>(null);
  const [touched, setTouched] = useState(false);
  const [open, setOpen] = useState<PartKey | null>("body");
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // phones: once the car pins under the nav, fill the strip above it so nothing shows through
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 80), { rootMargin: "-69px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const data = useRef<Data | null>(null);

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
          x.imageSmoothingEnabled = false;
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

  // repaint whenever the build changes
  useEffect(() => {
    const d = data.current;
    const cvs = front.current === cvA.current ? cvB.current : cvA.current;
    if (!d || !cvs) return;
    const raf = requestAnimationFrame(() => {
      if (cvs.width !== d.w) {
        cvs.width = d.w;
        cvs.height = d.h;
      }
      const ctx = cvs.getContext("2d")!;
      const out = ctx.createImageData(d.w, d.h);
      const o = out.data, mask = d.mask, rims = d.rims, parts = d.parts;
      const base = b.wingOn ? d.base : d.noWing;
      const fin = b.finish;
      const specK = [0.9, 0.38, 0.1][fin];

      // resolve each panel id → colour | "c" (carbon) | null (original white)
      const bodyHex = PAINTS[b.body].hex;
      const panel: (number[] | "c" | null)[] = [null];
      for (const k of PANEL_KEYS) {
        const hex = k === "body" ? bodyHex : PANEL[b[k]].hex === MATCH ? bodyHex : PANEL[b[k]].hex;
        panel.push(hex === CARBON ? "c" : hex ? rgb(hex) : null);
      }
      const wHex = WINGS[b.wing].hex;
      const wing = wHex === MATCH ? (bodyHex ? rgb(bodyHex) : [0.93, 0.93, 0.94]) : wHex ? rgb(wHex) : null;
      const accent = ACCENTS[b.accent].hex ? rgb(ACCENTS[b.accent].hex!) : null;
      const wheel = WHEELS[b.wheel].hex ? rgb(WHEELS[b.wheel].hex!) : null;
      const cal = CALIPERS[b.caliper].hex ? rgb(CALIPERS[b.caliper].hex!) : null;
      const hiId = PARTS.find((p) => p.key === part)!.id;
      const hi = flash > 0 && hiId > 0;
      const w = d.w;

      for (let i = 0, px = 0; i < o.length; i += 4, px++) {
        let r = base[i] / 255, g = base[i + 1] / 255, bl = base[i + 2] / 255;
        const L = 0.299 * r + 0.587 * g + 0.114 * bl;
        const id = Math.round(parts[i] / 40);
        const mp = mask[i] / 255, ma = mask[i + 1] / 255, mc = mask[i + 2] / 255, mr = rims[i] / 255;
        const mw = b.wingOn ? parts[i + 1] / 255 : 0;

        // paint panels: shade the new colour by the original lighting, keep highlights
        if (mp > 0.01 && id > 0 && id < 6) {
          const c = panel[id];
          if (c || fin) {
            let nr: number, ng: number, nb: number;
            if (c === "c") {
              const v = weave(px % w, (px / w) | 0) * 0.085 + 0.018;
              const sh = 0.5 + 1.1 * L;
              const sp = ss(L, 0.8, 0.99) * 0.5;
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
        // rear wing (dark carbon): lift into the chosen colour, keep its shading
        if (mw > 0.01 && wing && ma < 0.5) {
          const k = Math.min(1.1, 0.25 + L * 2.6);
          const sp = ss(L, 0.35, 0.8) * 0.45;
          r += (wing[0] * k + sp - r) * mw;
          g += (wing[1] * k + sp - g) * mw;
          bl += (wing[2] * k + sp - bl) * mw;
        }
        // orange trims and calipers: same brightness, new colour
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
        // dark rims: lift into the chosen metal, keep the spoke shading
        if (mr > 0.01 && wheel) {
          const k = Math.min(1.15, 0.22 + L * 2.4);
          const sp = ss(L, 0.45, 0.85) * 0.5;
          r += (wheel[0] * k + sp - r) * mr;
          g += (wheel[1] * k + sp - g) * mr;
          bl += (wheel[2] * k + sp - bl) * mr;
        }
        // brief orange glow on the part being edited
        if (hi && id === hiId && (mp > 0.3 || mw > 0.3)) {
          r += (1 - r) * 0.22;
          g += (0.48 - g) * 0.22;
          bl += (0 - bl) * 0.22;
        }
        o[i] = r * 255;
        o[i + 1] = g * 255;
        o[i + 2] = bl * 255;
        o[i + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
      // crossfade: new render fades in over the old one
      const old = front.current;
      cvs.style.zIndex = "2";
      cvs.style.opacity = "1";
      if (old) {
        old.style.zIndex = "1";
        setTimeout(() => {
          if (front.current !== old) old.style.opacity = "0";
        }, 420);
      }
      front.current = cvs;
    });
    return () => cancelAnimationFrame(raf);
  }, [b, loaded, flash, part]);

  const pick = (k: PartKey) => {
    setPart(k);
    setOpen(k);
    setFlash((f) => f + 1);
  };
  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(0), 650);
    return () => clearTimeout(t);
  }, [flash]);

  // tap the car to choose the part under your finger
  const onCanvas = (e: React.MouseEvent<HTMLDivElement>) => {
    const d = data.current;
    if (!d) return;
    const rc = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rc.left) / rc.width) * d.w), y = Math.round(((e.clientY - rc.top) / rc.height) * d.h);
    const i = (y * d.w + x) * 4;
    setTouched(true);
    if (d.rims[i] > 100) return pick("wheel");
    if (d.mask[i + 2] > 100) return pick("caliper");
    if (d.mask[i + 1] > 100) return pick("accent");
    const id = Math.round(d.parts[i] / 40);
    const hit = PARTS.find((p) => p.id === id && id > 0);
    if (hit) pick(hit.key);
  };

  const set = <K extends keyof Build>(k: K, v: Build[K]) => {
    setTouched(true);
    setB((x) => ({ ...x, [k]: v }));
  };
  const name = (k: ColourKey) => (k === "wing" && !b.wingOn ? "Removed" : LISTS[k][b[k]].name);
  const label = (k: PartKey) => PARTS.find((p) => p.key === k)!.label;
  const summary = (Object.keys(LISTS) as ColourKey[]).map((k) => [label(k), name(k) + (k === "body" ? `, ${FINISHES[b.finish]}` : "")]);
  const msg = `Hi KasCar! I built this look on your website:\n\n${summary.map(([l, v]) => `${l}: ${v}`).join("\n")}${b.addons.length ? `\nAdd-ons: ${b.addons.join(", ")}` : ""}\n\nCan you tell me what it would take to do this on my car?`;
  const swatchBg = (k: ColourKey, o: Opt) =>
    o.hex === MATCH
      ? (PAINTS[b.body].hex ?? "linear-gradient(135deg,#fff,#d9dde0)")
      : o.hex === CARBON || (k === "wing" && o.hex === null)
        ? "repeating-linear-gradient(45deg,#141417 0 2px,#2e2e34 2px 4px)"
        : (o.hex ?? (PANEL.includes(o) || k === "body" ? "linear-gradient(135deg,#fff,#d9dde0)" : k === "wheel" ? "#0b0b0d" : "#ff7a00"));
  const current = (k: PartKey) =>
    k === "extras" ? (b.addons.length ? `${b.addons.length} selected` : "None") : name(k);
  const dot = (k: PartKey) => (k === "extras" || (k === "wing" && !b.wingOn) ? null : swatchBg(k, LISTS[k][b[k]]));
  const seg = (on: boolean) =>
    `rounded-full py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${on ? "bg-white text-black" : "text-white/60 hover:text-white"}`;
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${on ? "border-flame bg-flame/10 text-flame" : "border-white/10 text-white/70 hover:border-white/30 hover:text-white"}`;
  const reset = () => {
    setB(START);
    pick("body");
  };

  return (
    <section id="customize" ref={section} className={`relative overflow-x-clip bg-black px-[5vw] ${page ? "pb-24 pt-32 md:pt-40" : "py-20 md:py-28"}`}>
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-0 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,122,0,0.09),transparent)]" />
      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Kicker>Customisation studio</Kicker>
          {page ? (
            <Title as="h1" className="mt-3 text-[14vw] md:text-[7vw]" lines={["Build your", <span className="text-flame">look.</span>]} />
          ) : (
            <Title className="mt-3 text-[13vw] md:text-[6vw]" lines={["Build your", <span className="text-flame">look.</span>]} />
          )}
        </div>
        <p data-reveal className="max-w-sm text-white/60">
          Paint every panel, go carbon, pick wheels and calipers, fit or remove the wing, add accessories. Tap any part of the car to start.
        </p>
      </div>

      <div className="relative mt-12 grid gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-8">
        {/* ── Stage ── */}
        <div ref={sentinel} className="absolute top-0 h-px w-px lg:hidden" />
        <div className={`sticky top-[68px] z-20 ${stuck ? "shadow-[0_-80px_0_0_#000] lg:shadow-none" : ""} -mx-[5vw] bg-black px-[5vw] pb-3 pt-2 lg:top-28 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0`}>
          <div data-reveal className="relative overflow-hidden rounded-2xl border border-white/10 bg-coal shadow-[0_40px_120px_-40px_rgba(255,122,0,0.25)] md:rounded-3xl">
            <img src="/img/B3-white.webp" alt="" className="block w-full" loading="lazy" />
            <div className="absolute inset-0 cursor-pointer" onClick={onCanvas} role="presentation">
              {[cvA, cvB].map((r, i) => (
                <canvas key={i} ref={r} aria-hidden className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[400ms] ease-out" />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-16 md:p-6 md:pt-24">
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-flame md:text-[10px]">{label(part)}</p>
                <p className="truncate font-display text-2xl uppercase leading-none md:text-4xl">{current(part)}</p>
              </div>
              <p className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 sm:block">KasCar · Build 01</p>
            </div>
            {!touched && loaded && (
              <p className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/80 md:text-[10px]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
                </span>
                Tap the car
              </p>
            )}
          </div>
        </div>

        {/* ── Spec sheet ── */}
        <div data-reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-coal">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">Your build</p>
            <button onClick={reset} className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-flame">
              Reset ↺
            </button>
          </div>

          <ul>
            {PARTS.map((p, n) => {
              const isOpen = open === p.key;
              const d = dot(p.key);
              return (
                <li key={p.key} className={`border-b border-white/[0.06] transition-colors ${isOpen ? "bg-white/[0.03]" : ""}`}>
                  <button
                    onClick={() => (isOpen ? setOpen(null) : pick(p.key))}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 px-6 py-4 text-left md:px-7"
                  >
                    <span className={`w-5 font-mono text-[10px] ${isOpen ? "text-flame" : "text-white/30"}`}>{String(n + 1).padStart(2, "0")}</span>
                    <span className={`flex-1 text-sm font-semibold uppercase tracking-[0.12em] ${isOpen ? "text-white" : "text-white/75 group-hover:text-white"}`}>{p.label}</span>
                    <span className="flex min-w-0 items-center gap-2.5 text-right text-xs text-white/50">
                      <span className="truncate">{current(p.key)}</span>
                      {d && <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20" style={{ background: d }} />}
                    </span>
                    <span className={`text-white/40 transition-transform duration-300 ${isOpen ? "rotate-45 text-flame" : ""}`}>+</span>
                  </button>

                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="px-6 pb-6 md:px-7">
                        {p.key !== "extras" && (
                          <div className="flex flex-wrap gap-3">
                            {LISTS[p.key].map((it, i) => {
                              const on = b[p.key as ColourKey] === i && !(p.key === "wing" && !b.wingOn);
                              return (
                                <button
                                  key={it.name}
                                  onClick={() => {
                                    setTouched(true);
                                    setB((x) => ({ ...x, [p.key]: i, wingOn: p.key === "wing" ? true : x.wingOn }));
                                  }}
                                  aria-label={`${p.label}: ${it.name}`}
                                  aria-pressed={on}
                                  title={it.name}
                                  className={`h-9 w-9 rounded-full transition-all duration-200 ${on ? "ring-2 ring-flame ring-offset-[3px] ring-offset-coal" : "ring-1 ring-white/15 hover:scale-110 hover:ring-white/40"}`}
                                  style={{ background: swatchBg(p.key as ColourKey, it) }}
                                />
                              );
                            })}
                          </div>
                        )}
                        {p.key === "body" && (
                          <div className="mt-5 grid grid-cols-3 rounded-full border border-white/10 p-1">
                            {FINISHES.map((f, i) => (
                              <button key={f} onClick={() => set("finish", i)} aria-pressed={b.finish === i} className={seg(b.finish === i)}>
                                {f}
                              </button>
                            ))}
                          </div>
                        )}
                        {p.key === "wing" && (
                          <div className="mt-5 grid grid-cols-2 rounded-full border border-white/10 p-1">
                            <button onClick={() => set("wingOn", true)} aria-pressed={b.wingOn} className={seg(b.wingOn)}>Fitted</button>
                            <button onClick={() => set("wingOn", false)} aria-pressed={!b.wingOn} className={seg(!b.wingOn)}>Removed</button>
                          </div>
                        )}
                        {p.key === "extras" && (
                          <div className="flex flex-wrap gap-2">
                            {ADDONS.map((a) => {
                              const on = b.addons.includes(a);
                              return (
                                <button key={a} onClick={() => set("addons", on ? b.addons.filter((x) => x !== a) : [...b.addons, a])} aria-pressed={on} className={chip(on)}>
                                  {on ? "✓ " : "+ "}
                                  {a}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="p-6 md:p-7">
            <Button href={waLink(msg)} className="w-full justify-center">
              Send my build<span className="hidden sm:inline">&nbsp;on WhatsApp</span>
            </Button>
            <p className="mt-3 text-center text-xs text-white/40">Preview only — we'll match real colour samples at the studio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
