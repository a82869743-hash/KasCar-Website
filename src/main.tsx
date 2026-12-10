import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "./index.css";
import App from "./App";
import { faqs, site } from "./config/site";

// Always open at the very top: no browser scroll memory, no jump to a #hash.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.scrollTo(0, 0);
window.addEventListener("beforeunload", () => window.scrollTo(0, 0));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Local business info for Google (built from src/config/site.ts).
const ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: site.name,
    description: site.tagline,
    telephone: site.phone,
    email: site.email,
    address: site.address,
    image: location.origin + "/og.jpg",
    url: location.origin,
    sameAs: Object.values(site.socials),
    openingHours: site.hours.map((h) => `${h.days} ${h.time}`),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
]);
document.head.appendChild(ld);

