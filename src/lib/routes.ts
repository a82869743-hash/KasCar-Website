import { services } from "../config/services";
import { posts } from "../config/blog";

/**
 * Each inner page's code and hero image, so both can be fetched before the
 * visitor clicks (and during the loader on a direct visit).
 */
export const pageImports = {
  services: () => import("../pages/ServicesPage"),
  service: () => import("../pages/ServiceDetail"),
  gallery: () => import("../pages/Gallery"),
  about: () => import("../pages/About"),
  franchise: () => import("../pages/Franchise"),
  contact: () => import("../pages/Contact"),
  customize: () => import("../pages/CustomizePage"),
  blog: () => import("../pages/BlogPage"),
  post: () => import("../pages/BlogPost"),
  notFound: () => import("../pages/NotFound"),
};

const HEROES: Record<string, string> = {
  "/services": "/img/B1-studio-clean.webp",
  "/gallery": "/img/gallery/g05.webp",
  "/about": "/img/B6-golden-hour.webp",
  "/franchise": "/img/build/paint-chrome.webp",
  "/contact": "/img/build/paint-red.webp",
  "/blog": "/img/C3-polish.webp",
  "/customize": "/img/build/paint-white.webp",
};

/** The page's code chunk and its hero image, for a path. */
export function pageAssets(path: string): { chunk?: () => Promise<unknown>; hero?: string } {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/") return {};
  const [, a, b] = p.split("/");
  if (a === "services" && b) return { chunk: pageImports.service, hero: services.find((s) => s.slug === b)?.img };
  if (a === "blog" && b) return { chunk: pageImports.post, hero: posts.find((s) => s.slug === b)?.img };
  const chunk = (pageImports as Record<string, () => Promise<unknown>>)[a];
  return { chunk, hero: HEROES[p] };
}

const warmed = new Set<string>();
/** Start fetching a page (code + hero image). Safe to call many times. */
export function warmPage(path: string) {
  if (warmed.has(path)) return;
  warmed.add(path);
  const { chunk, hero } = pageAssets(path);
  chunk?.().catch(() => warmed.delete(path));
  if (hero) {
    const i = new Image();
    i.decoding = "async";
    i.src = hero;
  }
}
