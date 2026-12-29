export type WhyChooseUsItem = {
  title: string;
  description: string;
};

/**
 * Proposed training commitments for this concept, to be confirmed by the
 * school. These are intentions, not verified claims.
 */
export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Clear, calm instruction",
    description:
      "Explain each skill before you practise it, then coach you through it at a pace that suits you.",
  },
  {
    title: "Practical, road-focused learning",
    description:
      "Build skills around the situations you meet every day, from moving off smoothly to handling junctions and traffic.",
  },
  {
    title: "Confidence built step by step",
    description:
      "Progress comes from repetition and honest feedback, not pressure. Every lesson should leave you with a clear next step.",
  },
  {
    title: "An accessible Ikorodu location",
    description:
      "Find us at Banjoko Bus Stop along Baiyeku Road in Igbogbo, Ikorodu, Lagos.",
  },
];

export const homeTestimonialNote = {
  title: "Real feedback, not invented quotes.",
  description:
    "We have not published sample testimonials on this concept. Once the school shares reviews it can verify, they will appear here. No names, star ratings or review counts have been invented.",
};

export const vehiclePendingFields: { label: string; value: string }[] = [
  { label: "Vehicle make and model", value: "To be confirmed" },
  { label: "Transmission type", value: "To be confirmed" },
  { label: "Training features", value: "To be confirmed" },
  { label: "Fleet size", value: "To be confirmed" },
];

export const homeLocation = {
  title: "Find us at Banjoko Bus Stop",
  description:
    "The school is located along Baiyeku Road in Igbogbo, Ikorodu. Open the address in Google Maps for directions, and confirm the exact entrance with the school before your first visit.",
};
