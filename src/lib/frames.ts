// Image cache + preloading for scroll-scrubbed frame sequences.

export type SequenceName =
  | "V1-detail-story"
  | "V2-wash-spray"
  | "V4-ppf-wrap"
  | "V5-door-exit";

export const SEQUENCES: Record<SequenceName, number> = {
  "V1-detail-story": 96,
  "V2-wash-spray": 192,
  "V4-ppf-wrap": 120,
  "V5-door-exit": 70,
};

// Phones get a lighter 720px set (about 40% of the size).
const SMALL = typeof window !== "undefined" && Math.min(window.innerWidth, window.innerHeight) < 768 && window.innerWidth < 1024;
const BASE = SMALL ? "/seq-sm" : "/seq";

export const frameUrl = (name: SequenceName, i: number) =>
  `${BASE}/${name}/${String(i + 1).padStart(3, "0")}.webp`;

const cache = new Map<string, HTMLImageElement>();
const pending = new Map<string, Promise<HTMLImageElement>>();

export function loadImage(url: string): Promise<HTMLImageElement> {
  const hit = cache.get(url);
  if (hit) return Promise.resolve(hit);
  const inflight = pending.get(url);
  if (inflight) return inflight;
  const p = new Promise<HTMLImageElement>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      // decode off the main thread before it's drawn, so scrubbing never stalls on a fresh frame
      const done = () => (cache.set(url, img), resolve(img));
      img.decode ? img.decode().then(done, done) : done();
    };
    img.onerror = () => resolve(img); // never block the page on one bad frame
    img.src = url;
  });
  pending.set(url, p);
  return p;
}

export const cached = (url: string) => cache.get(url);

// Scroll videos wait until the loader is done so they don't fight the first screen for bandwidth.
let markReady: () => void = () => {};
export const siteReady = new Promise<void>((r) => (markReady = r));
export const markSiteReady = () => markReady();

/** Loads every frame of a sequence, reporting progress 0..1. */
export async function loadSequence(name: SequenceName, onProgress?: (p: number) => void) {
  const count = SEQUENCES[name];
  let done = 0;
  await Promise.all(
    Array.from({ length: count }, (_, i) =>
      loadImage(frameUrl(name, i)).then(() => onProgress?.(++done / count)),
    ),
  );
}
