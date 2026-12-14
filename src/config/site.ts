// ─────────────────────────────────────────────────────────────
//  KasCar business details — edit these and the whole site updates.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "KasCar",
  legalName: "KASCAR Automotive",
  tagline: "Where automotive excellence begins",
  phone: "+91 99093 97050",
  whatsapp: "919909397050", // international format, digits only
  email: "info@kascar.in",
  address: "KASCAR Automotive, Opp. Taste of Carnival, Beside HP Petrol Pump, Near Nilamber Circle, Gotri – Vasna Road, Vadodara 391410",
  addressLines: ["KASCAR Automotive", "Opp. Taste of Carnival, Beside HP Petrol Pump", "Near Nilamber Circle, Gotri – Vasna Road", "Vadodara, Gujarat 391410"],
  city: "Vadodara",
  // Google Maps search for the studio
  mapsQuery: "KASCAR Automotive, Gotri Vasna Road, Near Nilamber Circle, Vadodara 391410",
  hours: [{ days: "Open daily", time: "10:00 AM – 8:00 PM" }],
  hoursShort: "10 AM – 8 PM",
  // Google Business rating — update when it changes
  rating: { score: "5.0", count: 11 },
  // add links when available — empty ones are hidden
  socials: { instagram: "", youtube: "", facebook: "" } as Record<string, string>,
};

export const timeSlots = ["Morning (10–1)", "Afternoon (1–4)", "Evening (4–8)"];

// Edit freely — these show in the FAQ above the booking form.
export const faqs = [
  { q: "Where is KasCar located?", a: "KASCAR Automotive is on Gotri – Vasna Road in Vadodara, near Nilamber Circle, opposite Taste of Carnival and beside the HP petrol pump. Tap Directions for Google Maps." },
  { q: "How much do ceramic coating and PPF cost in Vadodara?", a: "It depends on your car's size, the paint's condition and the package. Send your car model on WhatsApp and we'll share an exact quote and the next free slot." },
  { q: "Do you work on bikes too?", a: "Yes. Along with cars, we do bike PPF, colour PPF, and ceramic and graphene coating. Send your bike model on WhatsApp for a quote." },
  { q: "Do you offer pick & drop?", a: "Yes. Pick & drop is available — mention it when you book on WhatsApp and we'll schedule a time that suits you." },
  { q: "What are your timings?", a: "The studio is open from 10 AM to 8 PM. Booking ahead on WhatsApp or a call is the best way to get your slot." },
  { q: "How long does a service take?", a: "A premium wash is done the same day. Detailing usually takes a day, while ceramic, graphene and PPF jobs need extra time for prep and curing — we'll give you an exact timeline when you book." },
  { q: "Will PPF damage my factory paint?", a: "No. Quality PPF is laid on clean, decontaminated paint and can be removed later without harming it — it actually protects the paint underneath." },
  { q: "Ceramic coating or PPF — which do I need?", a: "Ceramic gives gloss and easy cleaning; PPF physically protects against chips and scratches. Many owners do PPF on high-impact areas and ceramic on top. We'll inspect your car and recommend honestly." },
  { q: "How do I maintain a coated car?", a: "Wash every 1–2 weeks with a pH-neutral shampoo and avoid brush-type automatic washes. We'll give you an aftercare guide with every coating." },
];

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery || site.address)}`;
// the studio's own Google listing (opens straight on KASCAR AUTOMOTIVE)
export const googleReviewsLink = "https://www.google.com/maps?cid=8152715277516637248";
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=14&output=embed`;
