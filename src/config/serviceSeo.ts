// ─────────────────────────────────────────────────────────────
//  Search info for each service page: the Google title, the description under it,
//  and short questions & answers (shown on the page, and given to Google and AI search).
//  Keep answers true for KasCar. No prices here: they depend on the car.
// ─────────────────────────────────────────────────────────────
export type ServiceSeo = { title: string; description: string; faqs: { q: string; a: string }[] };

const QUOTE = "It depends on your car's size, the paint's condition and the package you choose. Send your car model on WhatsApp (99093 97050) and we'll share an exact quote.";

export const serviceSeo: Record<string, ServiceSeo> = {
  "ceramic-coating": {
    title: "Ceramic Coating for Cars & Bikes in Vadodara",
    description: "Ceramic coating for cars and bikes in Vadodara at KasCar: paint correction, deep gloss, water beading and easy washing. Gotri – Vasna Road. Pick & drop available.",
    faqs: [
      { q: "What is ceramic coating?", a: "Ceramic coating is a liquid layer that bonds to your car's clear coat and hardens into a thin, glass-like shell. It adds gloss, makes water bead and roll off, and stops dirt from sticking, so the car stays cleaner and washes faster." },
      { q: "How much does ceramic coating cost in Vadodara?", a: QUOTE },
      { q: "How long does ceramic coating last?", a: "It depends on the coating and how the car is washed. Coatings are rated from about one year up to several years. We'll tell you exactly what the coating we recommend is rated for, and how to keep it at its best." },
      { q: "Does ceramic coating stop scratches and stone chips?", a: "It resists light wash marks and makes the paint harder to stain, but it does not stop stone chips or deep scratches. For chip protection you need paint protection film (PPF). Many owners do PPF on the front and ceramic over the rest." },
      { q: "Do you do ceramic coating for bikes?", a: "Yes. We coat bikes as well as cars: the tank, fairings, fenders and painted panels get the same prep and coating, so they stay glossy and easy to clean. Send your bike model on WhatsApp (99093 97050) for a quote." },
      { q: "Is paint correction needed before ceramic coating?", a: "Usually yes. The coating locks in whatever is under it, so swirls and light scratches are polished out first. We inspect the paint under studio lights and only correct what it needs." },
    ],
  },
  "graphene-coating": {
    title: "Graphene Coating for Cars & Bikes in Vadodara",
    description: "Graphene coating for cars and bikes in Vadodara: slicker than ceramic, fewer water spots, made for Indian heat. Prep, paint correction and curing in-studio at KasCar.",
    faqs: [
      { q: "What is graphene coating?", a: "Graphene coating is a paint coating reinforced with graphene. Compared with a standard ceramic coating it is slicker, spreads heat better and tends to leave fewer water spots, which suits cars in the Indian sun." },
      { q: "Graphene vs ceramic coating: which is better?", a: "Both protect and add gloss. Graphene is the newer option with better slickness and fewer water spots, and is a good pick for daily drivers parked outdoors. Ceramic is proven and great for well-kept cars. We'll recommend one after seeing your car." },
      { q: "How much does graphene coating cost in Vadodara?", a: QUOTE },
      { q: "Can you do graphene coating on a bike?", a: "Yes. We work on bikes as well as cars. Graphene coating on a bike's tank and panels keeps them glossy and makes cleaning easier. Send your bike model on WhatsApp (99093 97050) for a quote." },
      { q: "Can graphene coating go on top of PPF?", a: "Yes. A coating over PPF makes the film easier to clean and adds gloss. Tell us when you book and we'll plan both together." },
    ],
  },
  "paint-protection-film": {
    title: "Car & Bike PPF in Vadodara: Paint Protection Film",
    description: "Clear, self-healing paint protection film (PPF) for cars and bikes in Vadodara. Full-body or front-end PPF against chips and scratches, in KasCar's PPF room.",
    faqs: [
      { q: "What is PPF on a car?", a: "PPF (paint protection film) is a clear urethane film laid over the paint. It takes the hit from stone chips, light scratches and stains, and light swirl marks in the top layer heal with heat. Your original paint stays protected underneath." },
      { q: "How much does PPF cost in Vadodara?", a: "It depends on the film, whether you cover the full body or only high-impact areas like the bumper and bonnet, and your car's size. Send your car model on WhatsApp (99093 97050) and we'll share an exact quote." },
      { q: "Will PPF damage my factory paint?", a: "No. Quality PPF is laid on clean, decontaminated paint and can be removed later without harming factory paint. It protects the paint underneath." },
      { q: "Full-body PPF or partial PPF?", a: "Full-body PPF protects every painted panel. Partial (front-end) PPF covers the areas that take the most chips: bumper, bonnet, fenders and mirrors. Highway drivers and new cars often go full-body; we'll help you choose." },
      { q: "Do you do PPF for bikes?", a: "Yes. Bike PPF protects the tank, fairings and painted panels from scratches, knee and boot rub and chips. Send your bike model on WhatsApp (99093 97050) and we'll quote for the parts you want covered." },
      { q: "Does PPF turn yellow?", a: "Good-quality modern PPF is made to resist yellowing. Cheap films can yellow in the sun, which is why the film choice matters. We'll show you the film before we start." },
    ],
  },
  "colour-ppf": {
    title: "Colour PPF for Cars & Bikes in Vadodara",
    description: "Change your car's colour with colour PPF in Vadodara: gloss, satin and matte shades that protect the paint and peel off clean. See colours at KasCar studio.",
    faqs: [
      { q: "What is colour PPF?", a: "Colour PPF is paint protection film that comes in a colour. It changes the look of your car, in gloss, satin or matte finishes, while protecting the paint like clear PPF. It can be removed later and the original paint is untouched." },
      { q: "Colour PPF vs vinyl wrap: what's the difference?", a: "Both change the colour. Colour PPF is thicker, self-healing and protects against chips; vinyl wrap is thinner and mainly cosmetic. Colour PPF costs more but protects more." },
      { q: "How much does colour PPF cost in Vadodara?", a: QUOTE },
      { q: "Can I get colour PPF on my bike?", a: "Yes. Colour PPF works on bikes too: change the colour of the tank and panels while protecting the paint underneath, and peel it off later if you change your mind." },
      { q: "Can I see colour PPF shades before choosing?", a: "Yes. Visit the studio to see samples, or try colours on our online customiser first and bring your shortlist." },
    ],
  },
  "heat-control-film": {
    title: "Heat Control Film for Car Windows in Vadodara",
    description: "Heat control window film for cars in Vadodara: a cooler cabin, UV protection and less glare. Precision-cut and installed bubble-free at KasCar.",
    faqs: [
      { q: "What does heat control film do?", a: "Heat control film is applied to the inside of the windows. It rejects part of the sun's heat and UV rays, so the cabin stays cooler, the interior fades less and the AC works less hard." },
      { q: "Does heat control film block visibility?", a: "We help you pick a film that balances heat rejection with clear visibility. Tell us how you use the car and we'll suggest the right film." },
      { q: "How much does heat control film cost in Vadodara?", a: QUOTE },
      { q: "How long should windows stay up after installation?", a: "The film needs a little time to settle. We'll tell you at handover how long to keep the windows up for the film you chose." },
    ],
  },
  "sunroof-ppf": {
    title: "Sunroof PPF & Sunroof Protection in Vadodara",
    description: "Protect your sunroof glass with sunroof PPF in Vadodara: guards against scratches and chips and helps reduce heat. Cut to fit and installed at KasCar.",
    faqs: [
      { q: "What is sunroof PPF?", a: "Sunroof PPF is protective film cut to the exact shape of your sunroof glass. It guards against scratches and chips, helps reduce heat, and stays clear." },
      { q: "Is sunroof PPF worth it?", a: "If your car has a panoramic or regular sunroof and is parked outdoors, yes. Sunroof glass is expensive to replace, and the film protects it from scratches and the sun." },
      { q: "How much does sunroof PPF cost in Vadodara?", a: QUOTE },
    ],
  },
  "premium-car-wash": {
    title: "Premium Car Wash in Vadodara: Foam & Hand Wash",
    description: "Swirl-safe premium car wash in Vadodara: snow foam, two-bucket hand wash, wheels and interior vacuum in KasCar's dedicated wash bay. Safe for coated and PPF cars.",
    faqs: [
      { q: "What is included in a premium car wash?", a: "Pre-rinse, snow foam, a two-bucket hand wash with pH-neutral shampoo, wheels and tyres, microfiber and blower drying, then interior vacuum, dashboard wipe, glass and tyre dressing." },
      { q: "Is a foam wash safe for ceramic-coated and PPF cars?", a: "Yes. Our premium wash uses pH-neutral shampoo and soft microfiber, which is the safe way to wash coated and PPF cars." },
      { q: "How long does a premium car wash take?", a: "A premium wash is done the same day. Book ahead on WhatsApp for a slot." },
      { q: "How often should I wash my car in Vadodara?", a: "Every one to two weeks for most cars, more often in the monsoon or after highway trips, so dust and grime don't bond to the paint." },
    ],
  },
  "exterior-interior-detailing": {
    title: "Car Detailing, Polishing & Interior Cleaning in Vadodara",
    description: "Full car detailing in Vadodara: machine polishing, interior cleaning, seat and carpet shampoo, stain and odour removal, inside and out at KasCar, Gotri – Vasna Road.",
    faqs: [
      { q: "What does full car detailing include?", a: "Inspection, foam wash and decontamination, machine polishing to remove swirls and dullness, interior vacuum and dusting, deep cleaning of seats, carpets and roof liner, leather care, trim dressing and a paint sealant." },
      { q: "How much does car detailing cost in Vadodara?", a: QUOTE },
      { q: "How long does car detailing take?", a: "A full detail usually takes about a day. We'll confirm the timeline when you book." },
      { q: "Can detailing remove stains and bad smells from the interior?", a: "Most stains and odours come out with shampooing, steaming and leather cleaning. We'll check the cabin first and tell you honestly what can be removed." },
    ],
  },
  "vinyl-wrap": {
    title: "Car Wrapping & Vinyl Wrap in Vadodara",
    description: "Vinyl car wraps in Vadodara: full wraps, black roof wraps, de-chrome and accents in any colour or finish. Hand-laid and post-heated at KasCar.",
    faqs: [
      { q: "What is a vinyl car wrap?", a: "A vinyl wrap is a thin film laid over the paint to change its colour or finish. It can cover the whole car or just parts like the roof, mirrors or chrome trims, and it can be removed later." },
      { q: "How much does a car wrap cost in Vadodara?", a: QUOTE },
      { q: "Does a wrap damage the paint?", a: "A quality wrap applied and removed properly doesn't damage factory paint. It also shields the paint from light wear while it's on." },
      { q: "Can I wrap only the roof?", a: "Yes. Black roof wraps, mirror caps and de-chrome are popular partial wraps." },
    ],
  },
  "denting-painting": {
    title: "Car Denting & Painting in Vadodara",
    description: "Car denting and painting in Vadodara: dents, scratches and panel damage repaired, colour-matched and polished to a factory-like finish at KasCar.",
    faqs: [
      { q: "Do you repair scratches and dents?", a: "Yes. Dents are pulled and shaped back, then the area is prepped, colour-matched, painted in base and clear coat, and polished so it blends with the rest of the car." },
      { q: "Will the new paint match my car's colour?", a: "Paint is matched to your car's exact shade, then the repair is cut and polished so it blends with the panels around it." },
      { q: "How much does denting and painting cost in Vadodara?", a: "It depends on the damage. Send photos of the damage on WhatsApp (99093 97050) and we'll give you an estimate." },
    ],
  },
  accessories: {
    title: "Car Accessories Fitting in Vadodara",
    description: "Quality car accessories in Vadodara, chosen for your car and fitted neatly with clean wiring. Get advice and fitting in one place at KasCar.",
    faqs: [
      { q: "Do you fit car accessories?", a: "Yes. Tell us what you need and we'll suggest options that fit your car and budget, then fit them with clean wiring and finishing." },
      { q: "Can you suggest accessories for a new car?", a: "Yes. New car owners often set up protection and comfort together. We'll suggest what's worth doing for your model." },
    ],
  },
  customisation: {
    title: "Car Customisation in Vadodara",
    description: "Car customisation in Vadodara: styling, colour accents and one-off details, planned with you and done in-house at KasCar. Try ideas on our online customiser.",
    faqs: [
      { q: "What kind of customisation do you do?", a: "Styling, colour accents, wraps, caliper and trim details, and one-off ideas. We plan the look with you, then carry it out in the studio." },
      { q: "Can I preview my car's new look?", a: "Yes. Try paint, wheels, calipers and accents on our online customiser, then bring your build to the studio." },
    ],
  },
  modification: {
    title: "Car Modification in Vadodara",
    description: "Car modification in Vadodara: styling and performance-look upgrades with clean, professional fitment, planned as one complete look at KasCar.",
    faqs: [
      { q: "What car modifications do you do?", a: "Styling and performance-look upgrades, planned as one complete look and fitted by our team, with a detail before handover." },
      { q: "Do you help choose the right parts?", a: "Yes. We discuss the look you want, suggest the right parts for your car, and source and fit them." },
    ],
  },
};
