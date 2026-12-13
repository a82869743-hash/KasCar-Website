import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { faqs, site } from "./config/site";

// Always open at the very top: no browser scroll memory, no jump to a #hash.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.scrollTo(0, 0);
window.addEventListener("beforeunload", () => window.scrollTo(0, 0));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Local business info for Google (built from src/config/site.ts).
const ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: site.legalName,
    description: "Car detailing, ceramic & graphene coating, PPF, colour PPF, wraps and more in Vadodara.",
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Opp. Taste of Carnival, Beside HP Petrol Pump, Near Nilamber Circle, Gotri – Vasna Road",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      postalCode: "391410",
      addressCountry: "IN",
    },
    image: location.origin + "/og.jpg",
    logo: location.origin + "/logo-dark.svg",
    url: location.origin,
    sameAs: Object.values(site.socials).filter(Boolean),
    openingHours: "Mo-Su 10:00-20:00",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
]);
document.head.appendChild(ld);

