/**
 * Project records. Replace the image files in /public/images with real
 * before/after photographs (same filenames) and set `sampleImages: false`
 * once the photos are genuine DROPS work.
 *
 * VERIFY: project titles, locations and areas are taken from the design PDF.
 */

export type ProjectCategory =
  | "terrace"
  | "basement"
  | "water-tank"
  | "epoxy-floor"
  | "injection-grouting";

export const projectFilters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "terrace", label: "Terrace" },
  { value: "basement", label: "Basement" },
  { value: "water-tank", label: "Water tank" },
  { value: "epoxy-floor", label: "Epoxy floor" },
  { value: "injection-grouting", label: "Injection grouting" },
];

export type Project = {
  id: string;
  title: string;
  location: string;
  system: string;
  area?: string;
  categories: ProjectCategory[];
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  /** true while the photos are representative stock images, not DROPS work. */
  sampleImages: boolean;
};

export const projects: Project[] = [
  {
    id: "terrace-g4-vesu",
    title: "Terrace leakage — G+4 apartment",
    location: "Vesu, Surat",
    system: "PU membrane",
    area: "6,200 sq ft",
    categories: ["terrace"],
    before: { src: "/images/project-terrace-before.jpg", alt: "Cracked terrace surface before treatment" },
    after: { src: "/images/project-terrace-after.jpg", alt: "PU membrane being sprayed on the terrace" },
    sampleImages: true,
  },
  {
    id: "basement-parking-adajan",
    title: "Basement parking — seepage + epoxy floor",
    location: "Adajan",
    system: "Injection grouting + PU epoxy",
    categories: ["basement", "injection-grouting", "epoxy-floor"],
    before: { src: "/images/project-basement-before.jpg", alt: "Basement floor before coating" },
    after: { src: "/images/project-basement-after.jpg", alt: "Epoxy coating being applied to the floor" },
    sampleImages: true,
  },
  {
    id: "podium-pal",
    title: "Under-construction tower — podium",
    location: "Pal",
    system: "Positive-side membrane",
    categories: [],
    before: { src: "/images/project-podium-before.jpg", alt: "Tower structure under construction" },
    after: { src: "/images/project-podium-after.jpg", alt: "Completed residential buildings" },
    sampleImages: true,
  },
  {
    id: "society-tanks-dindoli",
    title: "Society water tanks",
    location: "Dindoli",
    system: "Potable epoxy coating",
    area: "6 tanks",
    categories: ["water-tank"],
    before: { src: "/images/project-tanks-before.jpg", alt: "Worker preparing the site before tank work" },
    after: { src: "/images/project-tanks-after.jpg", alt: "Society water tanks after coating" },
    sampleImages: true,
  },
];

/** Three highlighted projects on the home page (from the design PDF). */
export const recentProjects = [
  {
    title: "Terrace PU coating — residential tower",
    meta: "Vesu, Surat · 8,500 sq ft",
    image: "/images/project-recent-terrace-tower.jpg",
    alt: "PU coating being sprayed on a residential terrace",
    sampleImages: true,
  },
  {
    title: "Epoxy floor coating — warehouse",
    meta: "Sachin GIDC · 22,000 sq ft",
    image: "/images/project-recent-warehouse-epoxy.jpg",
    alt: "Epoxy coating being applied across a warehouse floor",
    sampleImages: true,
  },
  {
    title: "Potable tank coating",
    meta: "Dindoli society · 6 tanks",
    image: "/images/project-recent-potable-tanks.jpg",
    alt: "Society water storage tanks",
    sampleImages: true,
  },
];
