// ─────────────────────────────────────────────────────────────
//  Blog posts. Each gets a page at /blog/<slug>. Newest first.
//  A body block is either a paragraph (string) or a heading ({ h }).
// ─────────────────────────────────────────────────────────────
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  img: string;
  date: string; // YYYY-MM-DD
  read: string;
  tag: string;
  body: (string | { h: string })[];
};

export const posts: Post[] = [
  {
    slug: "car-detailing-vadodara-guide",
    title: "Car detailing in Vadodara: what a professional detail actually includes",
    excerpt: "Wash, decon, polish, protect. A step-by-step look at a proper detail, and why Vadodara's dust and sun make it worth doing right.",
    img: "/img/C1-inspect.webp",
    date: "2026-12-13",
    read: "5 min read",
    tag: "Detailing",
    body: [
      "\"Detailing\" gets used for everything from a quick wash to a full paint correction. If you're looking for car detailing in Vadodara, it helps to know what a professional detail should include, so you can compare studios properly and know what you're paying for.",
      { h: "1. Inspection under proper lights" },
      "A good detail starts with looking, not washing. Every panel is checked under studio lights for swirls, scratches, water spots, stone chips and paint thickness. This decides what the car needs, and stops a studio from polishing paint that doesn't need it.",
      { h: "2. Safe wash and decontamination" },
      "Vadodara's dust, construction grit and monsoon mud are abrasive. Rubbing them off with a sponge is how swirl marks are made. A proper detail uses a snow-foam pre-wash to soften the dirt, a two-bucket hand wash, then an iron fallout remover and clay bar to lift the particles that a normal wash leaves bonded to the paint.",
      { h: "3. Paint correction" },
      "This is the step that brings back the gloss. Machine polishing levels the clear coat to remove swirls, haze and light scratches. Some cars need a single stage; older or darker cars often need two or more. It's skilled work. Done badly, it thins your clear coat; done right, the paint looks deeper than it did on day one.",
      { h: "4. Protection" },
      "Polished paint needs protecting, especially under the Gujarat sun. Depending on your budget and how you drive, that's a wax or sealant for short-term shine, a ceramic or graphene coating for years of gloss and easy washing, or PPF for real protection against stone chips.",
      { h: "5. Interior" },
      "A full detail doesn't stop at the paint. Vacuuming, steam or extraction cleaning for seats and carpets, leather cleaning and conditioning, and a careful wipe-down of the dashboard, vents and screens without leaving a greasy shine.",
      { h: "6. Wheels, glass and trims" },
      "Wheels get iron-removed and cleaned behind the spokes, glass is cleaned streak-free, and faded black plastics are restored rather than just dressed.",
      { h: "How often should you detail?" },
      "Most cars in Vadodara benefit from a full detail once a year, with regular safe washes in between. If your car is coated, a maintenance wash every few months keeps the coating working like new.",
      { h: "Get it checked" },
      "Drop by the KasCar studio on Gotri – Vasna Road or send a few photos on WhatsApp. We'll tell you honestly what your car needs, and what it doesn't.",
    ],
  },
  {
    slug: "is-ppf-worth-it-india",
    title: "Is PPF worth it in India? Heat, dust and highway chips explained",
    excerpt: "Paint protection film costs more than a coating. Here's when it pays for itself on Indian roads, and when it doesn't.",
    img: "/img/B4-macro.webp",
    date: "2026-12-12",
    read: "4 min read",
    tag: "Protection",
    body: [
      "Paint protection film (PPF) is the most expensive way to protect your paint, so it's fair to ask whether it's worth it. On Indian roads, for the right car and the right owner, the answer is usually yes. Here's how to decide.",
      { h: "What Indian roads do to paint" },
      "Highway gravel and stones flicked up by trucks chip bonnets and bumpers. Narrow parking means door dings and scuffs. Dust gets wiped off dry and leaves swirls. And strong sun bakes bird droppings and tree sap into the clear coat within hours.",
      "A coating helps with the last two. Only PPF physically stops the first two.",
      { h: "What PPF actually is" },
      "PPF is a clear, flexible urethane film laid over your paint. It absorbs stone chips and light scratches that would otherwise reach the paint, and its top layer self-heals fine swirl marks with heat, which the Indian summer provides for free. Your original paint stays untouched underneath, and the film can be removed cleanly later.",
      { h: "When PPF is worth it" },
      "It makes most sense if you do regular highway drives, if you've bought a new car and want to keep the factory paint perfect, if the car is premium or a colour that's hard to repaint and match, or if you plan to sell and want the best resale value.",
      { h: "When a coating may be enough" },
      "If the car mostly does short city runs, is parked under cover, and your main goal is gloss and easy washing, a ceramic or graphene coating gives great results for less.",
      { h: "Full body or partial?" },
      "You don't have to cover the whole car. Many owners protect the high-impact areas (front bumper, bonnet, fenders, mirrors and door edges) and coat the rest. It's the best protection for your budget.",
      { h: "What makes a good PPF job" },
      "The film is only as good as the install. Look for a dust-controlled PPF room, paint correction before the film goes on, wrapped edges with no visible seams, and a proper post-heat. At KasCar every install is done by hand in our dedicated PPF room.",
      { h: "Want an honest answer for your car?" },
      "Send us your car model and how you drive on WhatsApp. We'll recommend PPF, a coating, or both, whichever actually makes sense.",
    ],
  },
  {
    slug: "ceramic-coating-vs-ppf",
    title: "Ceramic coating vs PPF: which one does your car need?",
    excerpt: "Both protect your paint — but in very different ways. Here's how to choose, or why many owners do both.",
    img: "/img/B5-ppf-hand.webp",
    date: "2026-12-10",
    read: "4 min read",
    tag: "Protection",
    body: [
      "It's the most common question we get at the studio. Ceramic coating and paint protection film (PPF) both protect your paint, but they solve different problems — so the right answer depends on how you use your car.",
      { h: "What ceramic coating does" },
      "A ceramic coating is a thin, hard layer that bonds to your clear coat. It gives deep gloss, makes water bead and roll off, and stops dirt, bird droppings and road grime from sticking. Washing becomes faster and the car stays cleaner for longer.",
      "What it can't do is stop physical impacts. A stone chip on the highway will still chip the paint underneath a coating.",
      { h: "What PPF does" },
      "PPF is a clear urethane film laid over the paint. It's thick enough to absorb stone chips, light scratches and scuffs, and its top layer self-heals minor swirl marks with heat. It's real physical protection — your original paint stays untouched underneath.",
      { h: "So which one?" },
      "If you mostly drive in the city and want gloss and easy cleaning, ceramic or graphene coating is a great choice. If you do highway runs, have a new or expensive car, or want to keep the original paint perfect for resale, PPF is worth it.",
      "Many owners combine them: PPF on high-impact areas like the bumper, bonnet and mirrors, and a coating on the rest — or a coating on top of the film for extra gloss and easier washing.",
      { h: "Not sure?" },
      "Bring the car in or send us a few photos on WhatsApp. We'll look at the paint and how you drive, and recommend honestly.",
    ],
  },
  {
    slug: "maintain-ceramic-coating",
    title: "How to maintain a ceramic-coated car (and keep the gloss for years)",
    excerpt: "A coating makes washing easier — but how you wash still matters. Simple habits that keep the shine.",
    img: "/img/C2-wash.webp",
    date: "2026-12-03",
    read: "3 min read",
    tag: "Care",
    body: [
      "A ceramic coating is tough, but it isn't magic. The way you wash and park the car decides how long it keeps that day-one gloss and water beading.",
      { h: "Wash every 1–2 weeks" },
      "Don't let dirt sit for weeks. Regular washing keeps contamination from bonding to the coating, and a coated car washes clean quickly.",
      { h: "Use a pH-neutral shampoo" },
      "Harsh detergents and strong cleaners can wear down a coating faster. A pH-neutral car shampoo is all you need.",
      { h: "Skip brush-type automatic washes" },
      "The spinning brushes put swirl marks into the paint and coating. A hand wash with a clean microfiber mitt — or a proper foam wash at a detailing studio — is far safer.",
      { h: "Dry with microfiber" },
      "Letting water dry in the sun leaves mineral spots. Dry with a soft microfiber towel or a blower.",
      { h: "Remove bird droppings quickly" },
      "The coating buys you time, but droppings and tree sap should still come off as soon as you can.",
      { h: "Get a maintenance wash" },
      "A professional maintenance wash every few months decontaminates the surface and tops up the protection, keeping the coating performing like new.",
    ],
  },
  {
    slug: "heat-control-film-summer",
    title: "Beat the summer heat: why heat control film is worth it",
    excerpt: "A hot cabin, a struggling AC and faded interiors — heat control film fixes all three.",
    img: "/img/B6-golden-hour.webp",
    date: "2026-11-26",
    read: "3 min read",
    tag: "Comfort",
    body: [
      "Gujarat summers are hard on cars and the people inside them. Park in the sun for an hour and the cabin turns into an oven, the AC takes ages to catch up, and the dashboard and seats slowly fade.",
      { h: "What heat control film does" },
      "Heat control film is applied to the inside of your windows. Quality films reject a large share of the sun's heat and block harmful UV rays, while still letting you see clearly.",
      { h: "The benefits" },
      "A cooler cabin when you get in, less load on the AC, protection for your skin from UV, and interiors that don't fade or crack as quickly. Glare is reduced too, which makes driving more comfortable.",
      { h: "Choosing the right film" },
      "Not all films are equal — cheap films can bubble, turn purple or reduce visibility. We help you choose a film for the right balance of heat rejection and visibility, and install it cleanly with no bubbles.",
      "Want to know which film suits your car? Message us on WhatsApp.",
    ],
  },
  {
    slug: "colour-ppf-vs-wrap",
    title: "Colour PPF vs vinyl wrap: changing your car's colour the right way",
    excerpt: "Both change the colour without paint. One also protects it. Here's the difference.",
    img: "/img/B3-purple.webp",
    date: "2026-11-19",
    read: "4 min read",
    tag: "Customisation",
    body: [
      "Want a new colour without repainting? You have two great options: colour PPF and vinyl wrap. Both are reversible and both look stunning when installed well — but they're not the same.",
      { h: "Vinyl wrap" },
      "Vinyl is thinner and comes in a huge range of colours and finishes — gloss, satin, matte, carbon, chrome. It's perfect for full colour changes, black roofs, de-chroming and accents, and it's the budget-friendly way to customise.",
      { h: "Colour PPF" },
      "Colour PPF is paint protection film with colour built in. It's thicker, self-healing and absorbs stone chips and scratches — so you get a new colour and real paint protection in one.",
      { h: "Which should you pick?" },
      "If you want to experiment with a look or change only parts of the car, vinyl is a great fit. If you want a full colour change that also protects the paint long-term, colour PPF is the premium choice.",
      "Try colours on our website's car builder, then visit the studio to see the real samples under our lights.",
    ],
  },
];

export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);
export const fmtDate = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
