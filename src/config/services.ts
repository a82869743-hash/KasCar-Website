// ─────────────────────────────────────────────────────────────
//  Every service KasCar offers. Each one gets its own page at /services/<slug>
//  with the full process. Edit text, steps or images here.
// ─────────────────────────────────────────────────────────────
export type Service = {
  slug: string;
  title: string;
  short: string;
  img: string;
  intro: string;
  benefits: string[];
  steps: { title: string; text: string }[];
  ideal: string;
};

export const services: Service[] = [
  {
    slug: "ceramic-coating",
    title: "Ceramic Coating",
    short: "A hard glass-like layer for deep gloss, water beading and easy cleaning.",
    img: "/img/services/ceramic-coating.webp",
    intro:
      "Ceramic coating bonds a thin, hard layer of liquid glass to your paint. It deepens the gloss, makes water bead and roll off, and keeps dirt from sticking — so the car stays cleaner for longer and washes in minutes.",
    benefits: ["Deep, wet-look gloss", "Strong water beading", "Protection from UV and bird droppings", "Easier, faster washing"],
    steps: [
      { title: "Inspection", text: "We check every panel under studio lights for swirls, scratches and paint depth, and tell you exactly what the paint needs." },
      { title: "Foam wash & decontamination", text: "Snow-foam pre-wash, hand wash, iron fallout remover and clay bar to remove everything bonded to the paint." },
      { title: "Paint correction", text: "Machine polishing removes swirls and light scratches so the coating locks in a flawless finish, not the defects." },
      { title: "Panel wipe", text: "An IPA panel wipe strips polishing oils so the coating can bond directly to bare clear coat." },
      { title: "Coating application", text: "The coating is applied panel by panel, levelled and buffed under inspection lights — paint, glass, wheels and trims as per package." },
      { title: "Curing", text: "The car stays indoors while the coating cures and hardens, away from dust and water." },
      { title: "Final check & handover", text: "Final inspection under lights, then we hand over the car with an aftercare guide." },
    ],
    ideal: "New cars and well-kept cars where you want lasting gloss and easy maintenance.",
  },
  {
    slug: "graphene-coating",
    title: "Graphene Coating",
    short: "Next-gen coating with better heat resistance and fewer water spots.",
    img: "/img/services/graphene-coating.webp",
    intro:
      "Graphene coating is the next step up from ceramic. Graphene-reinforced chemistry spreads heat better and is more slick, which means fewer water spots and a coating that suits Indian sun and daily driving.",
    benefits: ["Slicker, more hydrophobic finish", "Fewer water spots", "Better heat resistance", "Rich gloss and depth"],
    steps: [
      { title: "Inspection", text: "Paint condition, depth and defects are checked panel by panel under studio lights." },
      { title: "Wash & decontamination", text: "Foam wash, hand wash, iron remover and clay bar to get the surface perfectly clean." },
      { title: "Paint correction", text: "Single or multi-stage machine polishing to remove swirls and restore clarity before coating." },
      { title: "Surface prep", text: "Panel wipe to remove all oils and residue so the graphene layer bonds fully." },
      { title: "Graphene application", text: "Applied in small sections, levelled and buffed for an even, streak-free layer." },
      { title: "Curing", text: "The car cures indoors so the coating hardens without dust or moisture." },
      { title: "Handover", text: "Final inspection and aftercare tips so the finish stays perfect." },
    ],
    ideal: "Daily drivers parked outdoors, and owners who want the most advanced coating.",
  },
  {
    slug: "paint-protection-film",
    title: "Paint Protection Film",
    short: "Clear, self-healing film that shields paint from chips, scratches and stains.",
    img: "/img/services/paint-protection-film.webp",
    intro:
      "Paint Protection Film (PPF) is a clear, flexible urethane film laid over your paint. It absorbs stone chips, light scratches and stains, and minor swirl marks heal with heat — your original paint stays factory fresh underneath.",
    benefits: ["Protection from stone chips & scratches", "Self-healing top layer", "Invisible, glossy finish", "Keeps original paint & resale value"],
    steps: [
      { title: "Inspection & consultation", text: "We inspect the paint and help you choose full-body or high-impact areas like bumper, bonnet and mirrors." },
      { title: "Deep wash & decontamination", text: "Foam wash, iron remover and clay bar — film can only stick perfectly to perfectly clean paint." },
      { title: "Paint correction", text: "Any swirls or marks are polished out first, because the film will lock in whatever is underneath." },
      { title: "Film cutting", text: "Film is cut to the exact pattern of your car's panels with edge allowance for wrapping." },
      { title: "Installation", text: "Laid by hand in our dedicated PPF room with slip solution and squeegees, edges wrapped and sealed." },
      { title: "Post-heat & edge sealing", text: "Edges and curves are heated and set so the film stays tight and doesn't lift." },
      { title: "Inspection & handover", text: "Every panel checked under lights for bubbles or lift, then handed over with care instructions." },
    ],
    ideal: "New cars, highway drivers and anyone who wants to keep the original paint perfect.",
  },
  {
    slug: "colour-ppf",
    title: "Colour PPF",
    short: "A new colour for your car that also protects the paint — and peels off clean.",
    img: "/img/services/colour-ppf.webp",
    intro:
      "Colour PPF gives your car a completely new look — gloss, satin or matte colours — with all the protection of paint protection film. Unlike paint, it's reversible: peel it off later and your original paint is untouched.",
    benefits: ["Change colour without repainting", "Full PPF protection", "Self-healing surface", "Fully reversible"],
    steps: [
      { title: "Colour consultation", text: "See samples in the studio and pick your colour and finish — gloss, satin or matte." },
      { title: "Inspection", text: "We check paint condition and plan which panels, door shuts and edges will be covered." },
      { title: "Wash & decontamination", text: "Complete foam wash, iron remover and clay bar for a surgically clean surface." },
      { title: "Disassembly", text: "Badges, handles and trims are removed where needed so the film wraps cleanly around edges." },
      { title: "Installation", text: "Film is laid panel by panel in the PPF room, stretched and squeegeed by hand." },
      { title: "Edges, reassembly & post-heat", text: "Edges are tucked and heat-set, parts refitted and the whole car post-heated." },
      { title: "Final inspection", text: "Panel-by-panel check under studio lights before handover." },
    ],
    ideal: "Owners who want a head-turning new colour without losing factory paint.",
  },
  {
    slug: "heat-control-film",
    title: "Heat Control Film",
    short: "High-performance window film that keeps the cabin cooler and blocks UV.",
    img: "/img/services/heat-control-film.webp",
    intro:
      "Heat control film is applied to the inside of your windows to cut heat and harmful UV rays. The cabin stays cooler, the AC works less, and your interiors don't fade in the sun.",
    benefits: ["Cooler cabin", "UV protection for you and the interior", "Less glare", "Less load on the AC"],
    steps: [
      { title: "Film selection", text: "We help you choose the right film for heat rejection and visibility as per your needs." },
      { title: "Glass cleaning", text: "Windows are deep cleaned inside and out — no dust or residue under the film." },
      { title: "Precision cutting", text: "Film is cut and heat-shaped to match the curve of each window." },
      { title: "Installation", text: "Applied with slip solution and squeegeed out for a bubble-free finish." },
      { title: "Drying & handover", text: "Final check and guidance on how long to keep windows up while the film settles." },
    ],
    ideal: "Every car in Indian summers — especially daily drivers and family cars.",
  },
  {
    slug: "sunroof-ppf",
    title: "Sunroof PPF",
    short: "Protective film for your sunroof glass against scratches and heat.",
    img: "/img/B5-ppf-hand.webp",
    intro:
      "The sunroof is one of the most exposed parts of the car. Sunroof PPF protects the glass from scratches, chips and bird droppings, and helps reduce heat coming in from the roof.",
    benefits: ["Scratch & chip protection", "Helps reduce heat", "Clear, invisible finish", "Easy to clean"],
    steps: [
      { title: "Inspection", text: "We check the sunroof glass and seals for any existing marks or damage." },
      { title: "Cleaning", text: "Glass and edges are deep cleaned and decontaminated." },
      { title: "Cutting", text: "Film is cut to the exact shape of your sunroof panel." },
      { title: "Installation", text: "Applied by hand and squeegeed out with no bubbles or dust." },
      { title: "Edge finishing & check", text: "Edges are sealed and the panel is checked before handover." },
    ],
    ideal: "Cars with panoramic or regular sunroofs, parked outdoors.",
  },
  {
    slug: "premium-car-wash",
    title: "Premium Car Wash",
    short: "A careful foam wash in our dedicated washing bay — safe for your paint.",
    img: "/img/C2-wash.webp",
    intro:
      "Not a quick rinse. Our premium wash uses snow foam, safe hand-wash methods and microfiber drying in a dedicated washing bay, so your car gets properly clean without new swirl marks.",
    benefits: ["Swirl-safe hand wash", "Snow foam pre-wash", "Wheels & tyres cleaned", "Interior vacuum & wipe"],
    steps: [
      { title: "Pre-rinse", text: "Loose dirt and dust are rinsed off with a pressure washer." },
      { title: "Snow foam", text: "Thick foam softens and lifts grime so it rinses away without scratching." },
      { title: "Hand wash", text: "Gentle two-bucket hand wash with a pH-neutral shampoo and microfiber mitts." },
      { title: "Wheels & tyres", text: "Wheels, arches and tyres are cleaned with dedicated brushes." },
      { title: "Drying", text: "Soft microfiber drying towels and blower — no water spots." },
      { title: "Interior & finish", text: "Vacuum, dashboard wipe, glass cleaning and tyre dressing." },
    ],
    ideal: "Regular upkeep, and coated or PPF'd cars that need a safe wash.",
  },
  {
    slug: "exterior-interior-detailing",
    title: "Exterior & Interior Detailing",
    short: "Complete restoration inside and out — paint, cabin, every corner.",
    img: "/img/services/exterior-interior-detailing.webp",
    intro:
      "A full detail brings your car back to its best. Outside, we decontaminate and polish the paint; inside, we deep clean seats, carpets and every surface. It's the reset your car deserves.",
    benefits: ["Restored gloss and colour", "Deep-cleaned cabin", "Stains and odours removed", "Trims and plastics revived"],
    steps: [
      { title: "Inspection", text: "We go over the car inside and out and agree on what needs attention." },
      { title: "Exterior wash & decon", text: "Foam wash, iron remover, tar removal and clay bar." },
      { title: "Polishing", text: "Machine polishing to remove swirls, oxidation and dullness." },
      { title: "Interior vacuum & dusting", text: "Every corner vacuumed, vents and crevices dusted out." },
      { title: "Deep cleaning", text: "Seats, carpets and roof liner shampooed or steamed; leather cleaned and conditioned." },
      { title: "Dressing & protection", text: "Plastics, trims and tyres dressed; paint protected with a sealant." },
      { title: "Final inspection", text: "Inside and out checked under lights before handover." },
    ],
    ideal: "Cars that need a full refresh — before selling, after a long trip, or just because.",
  },
  {
    slug: "vinyl-wrap",
    title: "Vinyl Wrap",
    short: "Full or partial wraps, roof wraps and accents in any colour or finish.",
    img: "/img/services/vinyl-wrap.webp",
    intro:
      "Vinyl wrapping changes the look of your car — full body, roof, bonnet, mirrors or accents — in gloss, matte, satin, carbon or chrome finishes. It's a budget-friendly way to customise, and it can be removed later.",
    benefits: ["Huge range of colours & finishes", "Full or partial wraps", "Protects paint underneath", "Removable"],
    steps: [
      { title: "Design & finish selection", text: "Choose colour, finish and which parts to wrap — we'll show you samples." },
      { title: "Wash & prep", text: "Surface is washed, decontaminated and wiped clean." },
      { title: "Disassembly", text: "Parts like badges and handles are removed where needed for clean edges." },
      { title: "Wrapping", text: "Vinyl is laid, stretched and shaped by hand panel by panel." },
      { title: "Trimming & post-heat", text: "Edges are trimmed, tucked and heat-set so the wrap holds its shape." },
      { title: "Reassembly & check", text: "Parts refitted and the whole wrap inspected before handover." },
    ],
    ideal: "Owners who want a fresh look, black roof, de-chrome or custom accents.",
  },
  {
    slug: "denting-painting",
    title: "Denting & Painting",
    short: "Dents, scratches and panel damage repaired and colour-matched.",
    img: "/img/C3-polish.webp",
    intro:
      "From small dents and scratches to panel damage, our denting and painting work brings the body back to shape and matches the paint so the repair blends in with the rest of the car.",
    benefits: ["Dents & dings removed", "Scratches repaired", "Accurate colour matching", "Smooth factory-like finish"],
    steps: [
      { title: "Damage assessment", text: "We inspect the damage and explain the repair and timeline." },
      { title: "Denting", text: "Panels are pulled and shaped back to their original form." },
      { title: "Surface prep", text: "Sanding, filler where needed and primer for a smooth, even base." },
      { title: "Colour matching", text: "Paint is matched to your car's exact shade." },
      { title: "Painting", text: "Base coat and clear coat sprayed in layers for depth and durability." },
      { title: "Polish & finish", text: "Cutting and polishing so the repaired area blends perfectly." },
    ],
    ideal: "Accident repairs, parking dents, scratches and faded panels.",
  },
  {
    slug: "accessories",
    title: "Accessories",
    short: "Quality add-ons for comfort, style and protection — fitted right.",
    img: "/img/services/accessories.webp",
    intro:
      "From seat covers and mats to lighting, infotainment and protection add-ons, we help you pick quality accessories for your car and fit them neatly.",
    benefits: ["Quality, car-specific products", "Neat professional fitting", "Advice on what suits your car", "Everything done in one place"],
    steps: [
      { title: "Consultation", text: "Tell us what you need — we suggest options that fit your car and budget." },
      { title: "Selection", text: "Pick the products and finishes you like." },
      { title: "Fitting", text: "Installed carefully with clean wiring and finishing where needed." },
      { title: "Testing & handover", text: "Everything tested and explained before you drive off." },
    ],
    ideal: "New car owners setting up their car, or anyone upgrading comfort and style.",
  },
  {
    slug: "customisation",
    title: "Customisation",
    short: "Make your car yours — styling, colour accents and one-off details.",
    img: "/img/services/customisation.webp",
    intro:
      "Customisation is about making your car unmistakably yours — colour accents, blacked-out trims, interior touches and styling details, planned together and finished to a premium standard.",
    benefits: ["Unique look for your car", "Planned with you, start to finish", "Premium materials and finish", "Done in-house"],
    steps: [
      { title: "Idea & planning", text: "We discuss your idea, references and what's possible on your car." },
      { title: "Design", text: "We finalise colours, materials and details with you." },
      { title: "Prep", text: "The car and parts are cleaned and prepared for work." },
      { title: "Execution", text: "Our team carries out the customisation in the studio." },
      { title: "Finishing & reveal", text: "Final detailing and inspection before the reveal." },
    ],
    ideal: "Enthusiasts who want their car to stand out.",
  },
  {
    slug: "modification",
    title: "Modification",
    short: "Styling and performance-look upgrades, planned and fitted properly.",
    img: "/img/build/paint-black.webp",
    intro:
      "Planning to modify your car? From body styling and lighting to wheels and exterior upgrades, we plan the build with you and fit everything neatly so it looks factory-finished.",
    benefits: ["Clean, professional fitment", "Planned as one complete look", "Quality parts", "Detailing after the build"],
    steps: [
      { title: "Consultation", text: "We understand the look you want and suggest the right parts." },
      { title: "Planning & parts", text: "Parts are finalised and sourced for your car." },
      { title: "Installation", text: "Fitted carefully by our team with attention to fit and finish." },
      { title: "Alignment & testing", text: "Everything is checked for fit, function and safety." },
      { title: "Detail & handover", text: "The car is cleaned and detailed before handover." },
    ],
    ideal: "Owners building a sportier or more rugged look.",
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);
