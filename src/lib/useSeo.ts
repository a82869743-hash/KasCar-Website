import { useEffect } from "react";
import { headEntries, pageMeta } from "../config/seo";

/** Keeps <title>, description, canonical, share tags and structured data in step with the page. */
export function useSeo(pathname: string) {
  useEffect(() => {
    const m = pageMeta(pathname);
    document.title = m.title;
    for (const [kind, key, value] of headEntries(m)) {
      const sel = kind === "link" ? `link[rel="${key}"]` : `meta[${kind === "meta-name" ? "name" : "property"}="${key}"]`;
      let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(sel);
      if (!el) {
        el = document.createElement(kind === "link" ? "link" : "meta") as HTMLMetaElement | HTMLLinkElement;
        if (kind === "link") (el as HTMLLinkElement).rel = key;
        else el.setAttribute(kind === "meta-name" ? "name" : "property", key);
        document.head.appendChild(el);
      }
      if (kind === "link") (el as HTMLLinkElement).href = value;
      else (el as HTMLMetaElement).content = value;
    }
    let ld = document.getElementById("ld-json") as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "ld-json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(m.jsonLd.length === 1 ? m.jsonLd[0] : m.jsonLd);
  }, [pathname]);
}
