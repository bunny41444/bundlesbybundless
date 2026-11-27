export type Service = {
  slug: string;
  name: string;
  from: number | null; // null = free
  duration: string;
  summary: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "consultation",
    name: "Free consultation",
    from: null,
    duration: "20 minutes, studio or video call",
    summary: "Not sure which length, texture or cap size? We'll match you to the right unit.",
    includes: ["Face-shape and lifestyle chat", "Cap size measurement", "Personal wig shortlist"],
  },
  {
    slug: "custom-unit",
    name: "Custom wig unit",
    from: 320,
    duration: "10–14 working days",
    summary: "Made to order: your length, density, texture, lace and cap size.",
    includes: ["Choice of texture and length", "Hand-tied HD lace", "Pre-plucked and bleached knots"],
  },
  {
    slug: "installation",
    name: "Studio installation",
    from: 65,
    duration: "About 90 minutes",
    summary: "Melted lace and a styled finish, ready for the day.",
    includes: ["Lace cut and melt", "Baby hairs laid", "Style of your choice"],
  },
  {
    slug: "revamp",
    name: "Wig revamp",
    from: 45,
    duration: "48-hour turnaround",
    summary: "Bring a tired unit back to life.",
    includes: ["Wash and deep condition", "Re-pluck and re-tint lace", "Restyle and curl"],
  },
  {
    slug: "colouring",
    name: "Colour service",
    from: 60,
    duration: "3–5 working days",
    summary: "Honey blonde, ginger, highlights or a soft balayage on any unit.",
    includes: ["Strand test first", "Toning and bond treatment", "Care advice for coloured hair"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// Label used in the contact form's topic dropdown for a service.
export const topicFor = (slug?: string) => {
  const s = slug ? getService(slug) : undefined;
  if (!s) return "Choosing a wig";
  return s.from === null ? `Book: ${s.name}` : `Quote: ${s.name}`;
};
