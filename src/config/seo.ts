// ─────────────────────────────────────────────────────────────
//  Search & AI-search info for every page: Google title, description, share image
//  and structured data (schema.org). Used when the site is built (so every page
//  ships as real HTML) and again in the browser when you move between pages.
// ─────────────────────────────────────────────────────────────
import { faqs, googleReviewsLink, site } from "./site";
import { services, getService } from "./services";
import { serviceSeo } from "./serviceSeo";
import { posts, getPost } from "./blog";
import { reviews } from "./reviews";

/** Live domain, no trailing slash. Set VITE_SITE_URL in .env (e.g. https://kascar.in). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://kas-car-website.vercel.app").replace(/\/+$/, "");

const BRAND = "KasCar";
const DEFAULT_IMG = "/og.jpg";
const PHONE = site.phone.replace(/\s/g, "");

/** Neighbourhoods customers come from — used in schema and on the site. */
export const areasServed = [
  "Gotri", "Vasna Road", "Bhayli", "Sevasi", "Alkapuri", "Akota", "Race Course", "Old Padra Road",
  "Tandalja", "Manjalpur", "Sama", "Karelibaug", "Fatehgunj", "Nizampura", "Waghodia Road", "Harni",
];

export type Meta = {
  path: string;
  title: string; // full <title>
  description: string;
  image: string; // absolute URL
  type: "website" | "article";
  noindex?: boolean;
  jsonLd: object[];
};

const abs = (p: string) => (p.startsWith("http") ? p : SITE_URL + p);
const url = (path: string) => SITE_URL + (path === "/" ? "/" : path);
const clip = (s: string, n = 158) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

// ── shared schema ─────────────────────────────────────────────
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function business() {
  const written = reviews.filter((r) => r.text);
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "AutoWash"],
    "@id": BUSINESS_ID,
    name: site.legalName,
    alternateName: [BRAND, "KASCAR", "KasCar Automotive", "KasCar Vadodara"],
    slogan: site.tagline,
    founder: { "@type": "Person", name: "Kaushik" },
    description:
      "Premium car and bike detailing studio in Vadodara offering ceramic coating, graphene coating, paint protection film (PPF), colour PPF, heat control film, sunroof PPF, premium car wash, interior and exterior detailing, vinyl wraps, denting & painting, accessories, customisation and modification. Bike PPF, colour PPF and coatings too.",
    url: url("/"),
    telephone: PHONE,
    email: site.email,
    image: [abs(DEFAULT_IMG), abs("/img/B1-studio-clean.webp")],
    logo: abs("/logo-dark.svg"),
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opp. Taste of Carnival, Beside HP Petrol Pump, Near Nilamber Circle, Gotri – Vasna Road",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      postalCode: "391410",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 22.2991538, longitude: 73.1390862 },
    hasMap: googleReviewsLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: [{ "@type": "City", name: "Vadodara" }, ...areasServed.map((a) => ({ "@type": "Place", name: `${a}, Vadodara` }))],
    knowsAbout: services.map((s) => s.title),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: url(`/services/${s.slug}`) },
    })),
    aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.score, reviewCount: site.rating.count, bestRating: "5", worstRating: "1" },
    review: written.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: r.text,
      publisher: { "@type": "Organization", name: "Google" },
    })),
    sameAs: [googleReviewsLink, ...Object.values(site.socials).filter(Boolean)],
  };
}

const website = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: url("/"),
  name: `${BRAND} — Car Detailing, Ceramic Coating & PPF in Vadodara`,
  alternateName: site.legalName,
  inLanguage: "en-IN",
  publisher: { "@id": BUSINESS_ID },
});

const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url(path),
  })),
});

const faqPage = (list: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const webPage = (type: string, path: string, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${url(path)}#webpage`,
  url: url(path),
  name,
  description,
  inLanguage: "en-IN",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": BUSINESS_ID },
});

// ── page by page ──────────────────────────────────────────────
type Simple = { title: string; description: string; image?: string; label: string; type?: string };
const SIMPLE: Record<string, Simple> = {
  "/services": {
    title: "Car Detailing Services in Vadodara: Coating, PPF & Wraps",
    description: `${services.length} car care services under one roof in Vadodara, with PPF and coatings for bikes too: ceramic & graphene coating, PPF, colour PPF, heat control film, wash, detailing, wraps, denting & painting and more.`,
    image: "/img/B1-studio-clean.webp",
    label: "Services",
    type: "CollectionPage",
  },
  "/gallery": {
    title: "Gallery: Our Detailing Studio & Work in Vadodara",
    description: "Inside KasCar's car detailing studio on Gotri – Vasna Road, Vadodara: dedicated bays, three PPF installation spaces, a separate washing bay and studio lighting.",
    image: "/img/gallery/g05.webp",
    label: "Gallery",
    type: "CollectionPage",
  },
  "/about": {
    title: "About KasCar: Premium Car Care Studio in Vadodara",
    description: "KASCAR (Kaushik's Car): 4+ years, 5,000+ vehicles served, a 5,000 sq. ft. studio with 3 PPF spaces on Gotri – Vasna Road, Vadodara. Detailing, PPF, coatings and more.",
    image: "/img/B6-golden-hour.webp",
    label: "About",
    type: "AboutPage",
  },
  "/franchise": {
    title: "Car Detailing Studio Franchise: Partner with KasCar",
    description: "Open a premium car detailing studio with KasCar. Partner with us for brand, training and a proven process for coatings, PPF and detailing.",
    image: "/img/build/paint-chrome.webp",
    label: "Franchise",
  },
  "/contact": {
    title: "Contact & Directions: KasCar, Gotri – Vasna Road, Vadodara",
    description: `Call ${site.phone}, WhatsApp or visit KasCar near Nilamber Circle, Gotri – Vasna Road, Vadodara. Open daily ${site.hoursShort}. Pick & drop available.`,
    image: "/img/build/paint-red.webp",
    label: "Contact",
    type: "ContactPage",
  },
  "/customize": {
    title: "Car Customiser: Try Colour PPF, Wheels & Calipers Online",
    description: "Build your car's look online: try paint and colour PPF shades, wheels, calipers, rear wing and accents, then book it at KasCar Vadodara.",
    image: "/img/build/paint-white.webp",
    label: "Customise",
  },
  "/blog": {
    title: "Car Care Blog: Detailing, Ceramic Coating & PPF Advice",
    description: "Honest advice on ceramic and graphene coating, PPF, detailing and car care in Indian conditions, from the KasCar studio in Vadodara.",
    image: "/img/C3-polish.webp",
    label: "Blog",
    type: "Blog",
  },
};

const withBrand = (t: string) => (t.includes(BRAND) ? t : `${t} | ${BRAND}`);

/** Everything a page needs in <head>, for any path. */
export function pageMeta(rawPath: string): Meta {
  const path = rawPath.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/";
  const base = [business(), website()];

  if (path === "/") {
    const title = "Car Detailing, Ceramic Coating & PPF in Vadodara | KasCar";
    const description =
      "KasCar, Gotri – Vasna Road, Vadodara: ceramic & graphene coating, PPF and colour PPF for cars & bikes, detailing, wraps, denting & painting. 5.0★ on Google.";
    return { path, title, description, image: abs(DEFAULT_IMG), type: "website", jsonLd: [...base, webPage("WebPage", path, title, description), faqPage(faqs)] };
  }

  const [, a, b] = path.split("/");

  if (a === "services" && b) {
    const s = getService(b);
    if (s) {
      const seo = serviceSeo[s.slug];
      const title = withBrand(seo?.title ?? `${s.title} in Vadodara`);
      const description = clip(seo?.description ?? `${s.short} ${s.title} at KasCar, Gotri – Vasna Road, Vadodara.`);
      const ld: object[] = [
        ...base,
        webPage("WebPage", path, title, description),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url(path)}#service`,
          name: s.title,
          serviceType: s.title,
          description: s.intro,
          image: abs(s.img),
          url: url(path),
          provider: { "@id": BUSINESS_ID },
          areaServed: { "@type": "City", name: "Vadodara" },
          audience: { "@type": "Audience", audienceType: s.ideal },
        },
        crumbs([["Services", "/services"], [s.title, path]]),
      ];
      if (seo?.faqs.length) ld.push(faqPage(seo.faqs));
      return { path, title, description, image: abs(s.img), type: "website", jsonLd: ld };
    }
  }

  if (a === "blog" && b) {
    const p = getPost(b);
    if (p) {
      const title = withBrand(p.title);
      const description = clip(p.excerpt);
      return {
        path,
        title,
        description,
        image: abs(p.img),
        type: "article",
        jsonLd: [
          ...base,
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url(path)}#article`,
            headline: p.title,
            description: p.excerpt,
            image: abs(p.img),
            datePublished: p.date,
            dateModified: p.date,
            inLanguage: "en-IN",
            articleSection: p.tag,
            wordCount: p.body.map((x) => (typeof x === "string" ? x : x.h)).join(" ").split(/\s+/).length,
            author: { "@type": "Organization", name: site.legalName, url: url("/") },
            publisher: { "@id": BUSINESS_ID },
            mainEntityOfPage: url(path),
          },
          crumbs([["Blog", "/blog"], [p.title, path]]),
        ],
      };
    }
  }

  const simple = SIMPLE[path];
  if (simple) {
    const title = withBrand(simple.title);
    const ld: object[] = [...base, webPage(simple.type ?? "WebPage", path, title, simple.description), crumbs([[simple.label, path]])];
    if (path === "/services")
      ld.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: url(`/services/${s.slug}`) })),
      });
    if (path === "/blog")
      ld.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: url(`/blog/${p.slug}`) })),
      });
    return { path, title, description: simple.description, image: abs(simple.image ?? DEFAULT_IMG), type: "website", jsonLd: ld };
  }

  return {
    path,
    title: `Page not found | ${BRAND}`,
    description: "This page doesn't exist. Head back to KasCar for car detailing, ceramic coating and PPF in Vadodara.",
    image: abs(DEFAULT_IMG),
    type: "website",
    noindex: true,
    jsonLd: base,
  };
}

/** Every real page on the site (sitemap + prerender). */
export function allPaths(): { path: string; priority: string; lastmod?: string }[] {
  const newest = posts.map((p) => p.date).sort().at(-1);
  return [
    { path: "/", priority: "1.0", lastmod: newest },
    { path: "/services", priority: "0.9", lastmod: newest },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: "0.9", lastmod: newest })),
    { path: "/customize", priority: "0.7" },
    { path: "/gallery", priority: "0.6" },
    { path: "/about", priority: "0.6" },
    { path: "/contact", priority: "0.8" },
    { path: "/blog", priority: "0.7", lastmod: newest },
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: "0.6", lastmod: p.date })),
    { path: "/franchise", priority: "0.4" },
  ];
}

/** /llms.txt — a plain-text brief of the business for AI assistants (ChatGPT, Perplexity, Gemini, Claude). */
export function llmsTxt(): string {
  const L: string[] = [];
  L.push(`# ${site.legalName} (KasCar)`);
  L.push("");
  L.push(`> Premium car and bike detailing studio in Vadodara, Gujarat, India. Ceramic coating, graphene coating, paint protection film (PPF), colour PPF, heat control film, sunroof PPF, premium car wash, interior & exterior detailing, vinyl wraps, denting & painting, accessories, customisation and modification. Also bike PPF, colour PPF, ceramic and graphene coating for bikes. Rated ${site.rating.score}★ on Google (${site.rating.count} reviews).`);
  L.push("");
  L.push("## Key facts");
  L.push(`- Address: ${site.address}`);
  L.push(`- Phone / WhatsApp: ${site.phone}`);
  L.push(`- Email: ${site.email}`);
  L.push(`- Hours: ${site.hours.map((h) => `${h.days} ${h.time}`).join("; ")}`);
  L.push("- Founded by Kaushik; the name KASCAR means \"Kaushik's Car\"");
  L.push("- 4+ years in automotive detailing and paint protection; 5,000+ vehicles served");
  L.push("- 5,000 sq. ft. facility with 3 dedicated PPF installation spaces");
  L.push("- Pick & drop available");
  L.push(`- Google listing: ${googleReviewsLink}`);
  L.push(`- Areas: customers come from across Vadodara, including ${areasServed.join(", ")}`);
  L.push("- Prices depend on the car's size, paint condition and package; quotes are given on WhatsApp after sharing the car model.");
  L.push("");
  L.push("## Services");
  for (const s of services) L.push(`- [${s.title}](${url(`/services/${s.slug}`)}): ${s.short}`);
  L.push("");
  L.push("## Frequently asked questions");
  for (const f of faqs) L.push(`- ${f.q} ${f.a}`);
  for (const s of services) for (const f of serviceSeo[s.slug]?.faqs ?? []) L.push(`- ${f.q} ${f.a}`);
  L.push("");
  L.push("## What customers say (Google reviews, verbatim)");
  for (const r of reviews.filter((r) => r.text)) L.push(`- "${r.text}" — ${r.name}`);
  L.push("");
  L.push("## Articles");
  for (const p of posts) L.push(`- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.excerpt}`);
  L.push("");
  L.push("## Pages");
  L.push(`- [Services](${url("/services")})`);
  L.push(`- [Online car customiser](${url("/customize")})`);
  L.push(`- [Gallery](${url("/gallery")})`);
  L.push(`- [About](${url("/about")})`);
  L.push(`- [Contact & directions](${url("/contact")})`);
  L.push(`- [Franchise](${url("/franchise")})`);
  L.push("");
  return L.join("\n");
}

// ── <head> tags ───────────────────────────────────────────────
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The tags that change per page, as [kind, key, value]. One list for build time and the browser. */
export function headEntries(m: Meta): ["meta-name" | "meta-prop" | "link", string, string][] {
  const canonical = url(m.path);
  return [
    ["meta-name", "description", m.description],
    ["meta-name", "robots", m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"],
    ["link", "canonical", canonical],
    ["meta-prop", "og:type", m.type],
    ["meta-prop", "og:site_name", BRAND],
    ["meta-prop", "og:locale", "en_IN"],
    ["meta-prop", "og:title", m.title],
    ["meta-prop", "og:description", m.description],
    ["meta-prop", "og:url", canonical],
    ["meta-prop", "og:image", m.image],
    ["meta-name", "twitter:card", "summary_large_image"],
    ["meta-name", "twitter:title", m.title],
    ["meta-name", "twitter:description", m.description],
    ["meta-name", "twitter:image", m.image],
  ];
}

/** Static HTML for <head> (build time). */
export function headHtml(m: Meta): string {
  const tags = headEntries(m).map(([k, key, v]) =>
    k === "link" ? `<link rel="${key}" href="${esc(v)}" />` : `<meta ${k === "meta-name" ? "name" : "property"}="${key}" content="${esc(v)}" />`,
  );
  const ld = JSON.stringify(m.jsonLd.length === 1 ? m.jsonLd[0] : m.jsonLd).replace(/</g, "\\u003c");
  return [`<title>${esc(m.title)}</title>`, ...tags, `<script type="application/ld+json" id="ld-json">${ld}</script>`].join("\n    ");
}
