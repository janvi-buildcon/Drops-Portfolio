/** The 5-step process from the design PDF. `detail` is used on the /process page. */
export const processSteps = [
  {
    title: "Free inspection",
    summary: "Moisture check & leak source",
    detail:
      "We visit your site, check moisture and trace where the water is actually entering before recommending anything.",
  },
  {
    title: "Quotation",
    summary: "Area, system & clear price",
    detail:
      "You receive a written quotation with the measured area, the recommended system and a clear price.",
  },
  {
    title: "Surface prep",
    summary: "Cleaning, crack filling, primer",
    detail:
      "The surface is cleaned, cracks and joints are filled or injected, and a primer is applied so the system bonds properly.",
  },
  {
    title: "Application",
    summary: "PU / epoxy system by experts",
    detail: "Our trained applicators apply the PU or epoxy system as specified in your quotation.",
  },
  {
    title: "Water test & warranty",
    summary: "Ponding test + warranty card",
    detail:
      "Where applicable, the treated area is water-tested (ponding test) and you receive a warranty card for the work.",
  },
] as const;
