/**
 * Central business configuration.
 * Edit contact details, claims and navigation here — every page reads from this file.
 *
 * Items marked VERIFY come from the design PDF and should be confirmed by the
 * business owner before the site goes live.
 */

export type Metric = {
  value: string;
  label: string;
  /** Set to false to hide this claim everywhere on the site. */
  show: boolean;
};

const phoneDigits = "919726551165"; // international format, digits only

export const site = {
  brand: "DROPS",
  name: "DROPS Waterproofing Solution",
  legalName: "Horus Enterprise",
  descriptor: "Waterproofing Solution",
  positioning: "All types of waterproofing solutions",
  serviceArea: "Surat & nearby",
  city: "Surat",
  region: "Gujarat",
  country: "IN",

  /** Public site URL — used for sitemap, canonical URLs and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dropswaterproofing.in",

  contactPerson: "Kailash Bagul",
  phone: {
    display: "+91 97265 51165",
    href: `tel:+${phoneDigits}`,
  },
  email: "horusenterprise2022@gmail.com",

  /**
   * WhatsApp number in international digits-only format (no +, spaces or dashes).
   * VERIFY: set to the business phone because the design shows WhatsApp buttons next
   * to it. Change it here (or via NEXT_PUBLIC_WHATSAPP_NUMBER) if WhatsApp uses a
   * different number.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? phoneDigits,

  address: {
    line1: "51, Madhuram Arcade",
    line2: "near Madhuram Circle, Dindoli",
    city: "Surat",
    full: "51, Madhuram Arcade, near Madhuram Circle, Dindoli, Surat",
    short: "51, Madhuram Arcade, Dindoli, Surat",
    mapLabel: "Madhuram Circle, Dindoli",
  },

  /** Opens Google Maps with an address search — no coordinates are assumed. */
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Madhuram Arcade, Madhuram Circle, Dindoli, Surat, Gujarat"),
  /**
   * Optional Google Maps embed URL (Google Maps → Share → Embed a map → copy the src).
   * Leave empty to show the address card with an "Open in Google Maps" link instead.
   */
  mapEmbedUrl: process.env.NEXT_PUBLIC_MAP_EMBED_URL ?? "",

  footerBlurb:
    "Leak-proof terraces, dry basements and safe water tanks — PU & epoxy systems applied by trained applicators.",
} as const;

/** VERIFY: all four figures are taken from the design PDF. */
export const metrics: Metric[] = [
  { value: "500+", label: "Sites treated", show: true },
  { value: "10 yr", label: "Warranty*", show: true },
  { value: "24 h", label: "Site visit", show: true },
  { value: "6", label: "Expert services", show: true },
];

/** Footnote for the asterisk on the warranty metric. VERIFY wording. */
export const warrantyNote =
  "*Warranty period depends on the system used and site conditions. Exact terms are written in your quotation and warranty card.";

export const hero = {
  eyebrow: "Surat · Waterproofing experts",
  headlineLead: "Stop leaks.",
  headlineAccent: "Protect your building.",
  text: "PU & epoxy injection grouting, terrace, basement and water-tank waterproofing — done right the first time, with warranty.",
  primaryCta: "Book free site inspection",
  image: "/images/hero-terrace-waterproofing.jpg",
  imageAlt: "Applicator in protective suit spraying waterproof coating on a building terrace",
};

export const ctaBanner = {
  title: "Monsoon is coming — fix leaks now",
  text: `Free site inspection anywhere in Surat. Call ${site.contactPerson}.`,
};

export const commonProblems = {
  eyebrow: "Common problems we fix",
  title: "Seeing these signs at home?",
  image: "/images/problems-wall-crack.jpg",
  imageAlt: "Long crack running across a plastered wall",
  items: [
    { icon: "rain", label: "Terrace leakage in monsoon" },
    { icon: "wall", label: "Damp walls & peeling paint" },
    { icon: "crack", label: "Cracks in slab or walls" },
    { icon: "tank", label: "Water tank seepage" },
    { icon: "basement", label: "Wet basement / lift pit" },
    { icon: "bath", label: "Bathroom & balcony leaks" },
  ],
  cta: "Send a photo on WhatsApp",
} as const;

export const about = {
  eyebrow: "About DROPS",
  title: "Waterproofing specialists in Surat",
  text: "DROPS Waterproofing Solution (Horus Enterprise) is led by Kailash Bagul. We diagnose the real source of leakage and fix it with the right system — injection grouting, PU membranes and epoxy coatings — for homes, societies, factories and builders.",
  image: "/images/about-team-at-work.jpg",
  imageAlt: "Two workers in safety vests applying a seamless coating to a warehouse floor",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const companyLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Our process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Options for the inspection forms. */
export const problemOptions = [
  "Terrace leakage",
  "Basement seepage",
  "Water tank leakage",
  "Bathroom leakage",
  "Injection grouting",
  "Other",
] as const;

export const propertyOptions = [
  "Residential flat",
  "Bungalow",
  "Commercial",
  "Industrial",
  "Society",
  "Other",
] as const;
