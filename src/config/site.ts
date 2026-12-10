// ─────────────────────────────────────────────────────────────
//  KasCar business details — edit these and the whole site updates.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "KasCar",
  tagline: "Premium detailing & paint protection",
  phone: "+91 00000 00000",
  whatsapp: "910000000000", // international format, digits only
  email: "hello@kascar.in",
  address: "Your studio address, City, State",
  // Google Maps search for your studio, e.g. "KasCar, Alkapuri, Vadodara". Leave empty to show a placeholder.
  mapsQuery: "",
  hours: [
    { days: "Mon – Sat", time: "9:00 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    facebook: "https://facebook.com/",
  },
  rating: { score: "4.9", count: "320+" }, // ⚠️ SAMPLE — use your real Google rating
  // ⚠️ SAMPLE — shown under the hero. Use real numbers.
  stats: { cars: "500+", since: "2019" },
  instagramHandle: "@kascar",
};

export const timeSlots = ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–8)"];

// Edit freely — these show in the FAQ above the booking form.
export const faqs = [
  { q: "How long does a detail take?", a: "A Fresh wash takes about 3 hours. Gloss is a full day, and ceramic coating or PPF takes 2–3 days so every layer can cure properly." },
  { q: "Do you pick up and drop the car?", a: "Yes — pickup and drop is available within the city. Mention it when you book on WhatsApp and we'll schedule it." },
  { q: "What warranty do I get?", a: "Ceramic coatings come with a written warranty of up to 3 years and colour PPF up to 10 years, backed by the film manufacturer." },
  { q: "Is EMI available?", a: "Yes, no-cost EMI is available on coatings and PPF through most credit cards. Ask us for the options." },
  { q: "Will PPF damage my factory paint?", a: "No. Quality PPF peels off clean and actually protects the paint underneath from chips, scratches and UV." },
  { q: "How do I maintain a ceramic coating?", a: "Wash every 1–2 weeks with a pH-neutral shampoo and avoid automatic brush washes. Your first maintenance wash with us is free on Armour." },
];

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery || site.address)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=14&output=embed`;

// ⚠️ SAMPLE REVIEWS — replace with your real Google reviews before going live.
export const reviews = [
  { name: "Customer A", car: "BMW 3 Series", service: "Ceramic Coating", text: "Five-year-old car looks better than the day I bought it. Water just slides off now." },
  { name: "Customer B", car: "Hyundai Creta", service: "Paint Correction", text: "They walked me through every swirl mark under the lights before starting. Super transparent team." },
  { name: "Customer C", car: "Thar", service: "Interior Detailing", text: "Pet hair and coffee stains everywhere — it came back smelling and looking brand new." },
  { name: "Customer D", car: "Mercedes C-Class", service: "Colour PPF", text: "Went satin black with PPF. Edges are invisible, people think it's factory paint." },
  { name: "Customer E", car: "Kia Seltos", service: "Gloss Package", text: "Booked on WhatsApp, got a pickup the same day. The gloss is unreal." },
  { name: "Customer F", car: "Toyota Fortuner", service: "Armour Package", text: "Three months later and it still beads like day one. Worth every rupee." },
];
