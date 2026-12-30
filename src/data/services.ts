/**
 * Service content. One entry = one card on /services and one /services/[slug] page.
 *
 * `system.verified` — true only for content taken from the design PDF
 * (terrace waterproofing). Other services carry typical-process placeholder
 * text that MUST be reviewed by the business before launch; until then the
 * page shows a "final system confirmed after inspection" note.
 *
 * `calculator.ratePerSqFt` — leave null until a real indicative rate is approved.
 * When null, the calculator shows "Rate shared after site inspection".
 */

export type ServiceIcon =
  | "injection"
  | "terrace"
  | "basement"
  | "tank"
  | "coating"
  | "shield";

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIcon;
  summary: string;
  heroText: string;
  image: string;
  imageAlt: string;
  /** Value used to preselect the "Problem" / "Service" field in enquiry forms. */
  enquiryLabel: string;
  system: { steps: string[]; verified: boolean };
  benefits: { title: string; items: string[]; verified: boolean };
  calculator: {
    areaLabel: string;
    systemName: string;
    ratePerSqFt: number | null;
    warranty: string;
  };
  faqs: Faq[];
};

const inspectionFaq: Faq = {
  question: "Is the site inspection really free?",
  answer:
    "Yes. We visit the site, check where the water is coming from and recommend a system. You receive a clear quotation afterwards — there is no obligation to go ahead.",
};

const warrantyFaq: Faq = {
  question: "What does warranty cover?",
  answer:
    "Warranty terms depend on the system used and the site condition. The exact period and coverage are written in your quotation and on the warranty card you receive after the water test.",
};

export const services: Service[] = [
  {
    slug: "injection-grouting",
    title: "PU / epoxy injection grouting",
    shortTitle: "Injection",
    icon: "injection",
    summary:
      "Seals cracks, honeycombs & construction joints from inside — stops seepage in walls, slabs and basements.",
    heroText:
      "Pressure injection of PU or epoxy grout to seal active leaks through cracks, honeycombs and construction joints.",
    image: "/images/service-injection-grouting.jpg",
    imageAlt: "Close-up of a deep crack running through a concrete wall",
    enquiryLabel: "Injection grouting",
    system: {
      verified: false, // REVIEW: placeholder — confirm with the site team
      steps: [
        "Leak and crack mapping",
        "Fixing injection ports (packers) along the crack",
        "Injecting PU / epoxy grout under pressure",
        "Removing packers and sealing the surface",
        "Water test of the treated area",
      ],
    },
    benefits: {
      title: "Why injection grouting?",
      verified: false, // REVIEW
      items: [
        "Treats the leak from inside the structure",
        "Little or no breaking of finishes",
        "Suitable for walls, slabs and basements",
        "Works on construction joints & honeycombs",
      ],
    },
    calculator: {
      areaLabel: "Affected area",
      systemName: "PU / epoxy grout",
      ratePerSqFt: null,
      warranty: "Shared in quotation",
    },
    faqs: [
      inspectionFaq,
      {
        question: "Can active leaks be treated?",
        answer:
          "Injection grouting is commonly used on active seepage. Our team confirms whether it is the right method for your crack or joint during the site inspection.",
      },
      {
        question: "Will you need to break tiles or plaster?",
        answer:
          "In many cases only small drill holes are needed for the injection ports. The exact work depends on where the leak is and will be explained before we start.",
      },
      warrantyFaq,
    ],
  },
  {
    slug: "terrace-waterproofing",
    title: "Terrace waterproofing",
    shortTitle: "Terrace",
    icon: "terrace",
    summary:
      "PU / elastomeric membrane systems for leak-free terraces with UV protection and long life.",
    heroText:
      "PU membrane system for leak-free terraces — residential, commercial and industrial.",
    image: "/images/service-terrace-waterproofing.jpg",
    imageAlt: "Applicator spraying a white PU waterproof membrane across a terrace",
    enquiryLabel: "Terrace leakage",
    system: {
      verified: true, // from design PDF
      steps: [
        "Surface cleaning & inspection",
        "Crack filling & injection grouting where needed",
        "Primer coat",
        "Reinforced PU membrane — 2 coats",
        "UV-resistant top coat",
        "48-hour ponding test",
      ],
    },
    benefits: {
      title: "Why PU over normal coating?",
      verified: true,
      items: [
        "Elastic — bridges hairline cracks",
        "UV & heat resistant",
        "Seamless, no joints",
        "Walkable after curing",
      ],
    },
    calculator: {
      areaLabel: "Terrace area",
      systemName: "PU membrane",
      ratePerSqFt: null,
      warranty: "Up to 10 years*",
    },
    faqs: [
      {
        question: "How long does it take?",
        answer:
          "It depends on the terrace area, the surface condition and the curing time needed between coats. We confirm the work schedule in your quotation after the site inspection.",
      },
      {
        question: "Can it be done in monsoon?",
        answer:
          "Membrane coatings need a dry surface to bond properly, so application is planned on dry days. If you have an active leak during monsoon, book an inspection and we will advise the right approach and timing.",
      },
      {
        question: "Do I need to remove tiles?",
        answer:
          "Not always. It depends on the condition of the existing tiles and where the water is entering. We check this during the inspection and explain the options.",
      },
      warrantyFaq,
    ],
  },
  {
    slug: "basement-waterproofing",
    title: "Basement waterproofing",
    shortTitle: "Basement",
    icon: "basement",
    summary:
      "Negative-side & positive-side treatment for dry basements, lift pits and retaining walls.",
    heroText:
      "Negative-side and positive-side treatment for dry basements, lift pits and retaining walls.",
    image: "/images/service-basement-waterproofing.jpg",
    imageAlt: "Empty basement with grey floor, steel staircase and support columns",
    enquiryLabel: "Basement seepage",
    system: {
      verified: false, // REVIEW
      steps: [
        "Inspection and moisture check",
        "Surface preparation",
        "Injection grouting of active leaks",
        "Negative-side or positive-side waterproofing as recommended",
        "Protection layer or finish",
        "Water test",
      ],
    },
    benefits: {
      title: "What you get",
      verified: false, // REVIEW
      items: [
        "Treatment chosen for your site condition",
        "Suitable for lift pits & retaining walls",
        "Option to treat from inside (negative side)",
        "Can be combined with epoxy flooring",
      ],
    },
    calculator: {
      areaLabel: "Basement area",
      systemName: "As per inspection",
      ratePerSqFt: null,
      warranty: "Shared in quotation",
    },
    faqs: [
      inspectionFaq,
      {
        question: "What is negative-side vs positive-side waterproofing?",
        answer:
          "Positive-side treatment is applied on the face where water comes from (usually outside the wall). Negative-side treatment is applied from inside when the outside face cannot be reached. We recommend the option that suits your structure.",
      },
      {
        question: "Can you treat a basement that is already in use?",
        answer:
          "Often yes, using negative-side and injection methods. Access, parking or storage arrangements are discussed and planned with you before work starts.",
      },
      warrantyFaq,
    ],
  },
  {
    slug: "water-tank-coating",
    title: "Water tank potable coatings",
    shortTitle: "Water tank",
    icon: "tank",
    summary:
      "Food-grade, non-toxic coatings for overhead & underground tanks — safe drinking water.",
    heroText:
      "Food-grade, non-toxic coatings for overhead and underground drinking-water tanks.",
    image: "/images/service-water-tank-coating.jpg",
    imageAlt: "Overhead and ground-level water storage tanks beside a building",
    enquiryLabel: "Water tank leakage",
    system: {
      verified: false, // REVIEW
      steps: [
        "Draining and cleaning the tank",
        "Repairing cracks and joints",
        "Primer coat",
        "Potable-grade coating as specified",
        "Curing before refilling",
        "Flushing and refilling",
      ],
    },
    benefits: {
      title: "Why a potable coating?",
      verified: false, // REVIEW
      items: [
        "Food-grade, non-toxic system",
        "Seals tank seepage",
        "Smooth surface, easier cleaning",
        "For overhead & underground tanks",
      ],
    },
    calculator: {
      areaLabel: "Tank surface area",
      systemName: "Potable coating",
      ratePerSqFt: null,
      warranty: "Shared in quotation",
    },
    faqs: [
      inspectionFaq,
      {
        question: "How long will the tank be out of use?",
        answer:
          "The tank must be empty during the work and while the coating cures. We give you the expected shutdown period in the quotation so you can plan water supply.",
      },
      {
        question: "Is the coating safe for drinking water?",
        answer:
          "We use coatings intended for potable water tanks. Product details can be shared with your quotation on request.",
      },
      warrantyFaq,
    ],
  },
  {
    slug: "pu-epoxy-coatings",
    title: "PU epoxy coatings",
    shortTitle: "Epoxy",
    icon: "coating",
    summary:
      "Seamless, chemical-resistant floor & wall coatings for factories, parking and warehouses.",
    heroText:
      "Seamless, chemical-resistant PU and epoxy floor & wall coatings for factories, parking and warehouses.",
    image: "/images/service-pu-epoxy-coatings.jpg",
    imageAlt: "Workers applying a glossy epoxy coating to a large warehouse floor",
    enquiryLabel: "Epoxy floor coating",
    system: {
      verified: false, // REVIEW
      steps: [
        "Floor inspection",
        "Mechanical surface preparation",
        "Crack and joint repair",
        "Primer coat",
        "PU / epoxy body and top coats",
        "Curing before traffic",
      ],
    },
    benefits: {
      title: "Why PU / epoxy floors?",
      verified: false, // REVIEW
      items: [
        "Seamless, dust-free surface",
        "Chemical resistant",
        "Easy to clean",
        "For factories, parking & warehouses",
      ],
    },
    calculator: {
      areaLabel: "Floor area",
      systemName: "PU / epoxy coating",
      ratePerSqFt: null,
      warranty: "Shared in quotation",
    },
    faqs: [
      inspectionFaq,
      {
        question: "Can work be done while the factory is running?",
        answer:
          "Work can often be planned area by area or during shutdowns. We discuss the sequence with you so operations are disturbed as little as possible.",
      },
      {
        question: "When can the floor be used again?",
        answer:
          "It depends on the coating system and site temperature. The curing time before foot and vehicle traffic is confirmed in your quotation.",
      },
      warrantyFaq,
    ],
  },
  {
    slug: "all-waterproofing",
    title: "All types of waterproofing",
    shortTitle: "Others",
    icon: "shield",
    summary:
      "Bathrooms, balconies, external walls, swimming pools, podiums and expansion joints.",
    heroText:
      "Bathrooms, balconies, external walls, swimming pools, podiums and expansion joints.",
    image: "/images/service-all-waterproofing.jpg",
    imageAlt: "Multi-storey building under construction",
    enquiryLabel: "Other",
    system: {
      verified: false, // REVIEW
      steps: [
        "Inspection and leak source",
        "System recommendation",
        "Surface preparation",
        "Application by trained team",
        "Water test where applicable",
      ],
    },
    benefits: {
      title: "Areas we treat",
      verified: true, // listed in design PDF
      items: [
        "Bathrooms & balconies",
        "External walls",
        "Swimming pools & podiums",
        "Expansion joints",
      ],
    },
    calculator: {
      areaLabel: "Area",
      systemName: "As per inspection",
      ratePerSqFt: null,
      warranty: "Shared in quotation",
    },
    faqs: [
      inspectionFaq,
      {
        question: "My bathroom leaks into the flat below. Can you fix it?",
        answer:
          "Yes, this is a common problem. We first find whether the water comes from joints, pipes or the floor, then recommend the right treatment.",
      },
      {
        question: "Do you work for builders and new construction?",
        answer:
          "Yes — we work for homes, societies, factories and builders, including podiums and expansion joints in new projects.",
      },
      warrantyFaq,
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
