export type Category = "wigs" | "bundles" | "care";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number; // price at the default length
  lengths?: { inches: number; price: number }[];
  defaultLength?: number;
  image: string; // AI-generated product photo (listed on /ai-credits)
  short: string;
  description: string;
  details: string[];
  bestseller?: boolean;
};

const wigLengths = (base: number, from: number, to: number, step = 2, perStep = 20) => {
  const out: { inches: number; price: number }[] = [];
  for (let i = from, k = 0; i <= to; i += step, k++) out.push({ inches: i, price: base + k * perStep });
  return out;
};

export const products: Product[] = [
  {
    slug: "body-wave-wig",
    name: "Body Wave Wig",
    category: "wigs",
    price: 249,
    lengths: wigLengths(209, 14, 26),
    defaultLength: 18,
    image: "/images/products/body-wave-wig.jpg",
    short: "Soft, bouncy S-wave with a natural hairline.",
    description:
      "Our signature body wave: glossy, full and easy to restyle. A 13×4 HD lace front melts into most skin tones and the pre-plucked hairline means it is ready to wear out of the box.",
    details: ["100% human hair, cuticle-aligned", "13×4 HD lace front", "180% density", "Medium cap with adjustable band"],
    bestseller: true,
  },
  {
    slug: "hd-lace-frontal-straight",
    name: "HD Lace Frontal Straight Wig",
    category: "wigs",
    price: 279,
    lengths: wigLengths(239, 18, 30),
    defaultLength: 22,
    image: "/images/products/hd-lace-frontal-straight.jpg",
    short: "Bone-straight, ear-to-ear HD lace.",
    description:
      "Sleek and swingy with an ear-to-ear 13×6 HD frontal, so you can part it anywhere. Heat-safe up to 180°C for curls or a silk press finish.",
    details: ["100% human hair", "13×6 HD lace frontal", "200% density", "Free part"],
    bestseller: true,
  },
  {
    slug: "glueless-loose-wave",
    name: "Glueless Loose Wave Wig",
    category: "wigs",
    price: 269,
    lengths: wigLengths(229, 16, 26),
    defaultLength: 20,
    image: "/images/products/glueless-loose-wave.jpg",
    short: "Wear-and-go. No glue, no gel, no fuss.",
    description:
      "Pre-cut lace, elastic band and four combs: put it on in under five minutes. The easiest first wig if you are new to units.",
    details: ["100% human hair", "5×5 pre-cut HD closure", "180% density", "Beginner friendly"],
    bestseller: true,
  },
  {
    slug: "deep-wave-wig",
    name: "Deep Wave Wig",
    category: "wigs",
    price: 259,
    lengths: wigLengths(199, 18, 28),
    defaultLength: 24,
    image: "/images/products/deep-wave-wig.jpg",
    short: "Defined, voluminous curls that hold.",
    description:
      "Tight, defined deep waves with serious volume. Refresh with water and a leave-in; the curl pattern springs back after every wash.",
    details: ["100% human hair", "13×4 HD lace front", "200% density", "Curl pattern holds after washing"],
    bestseller: true,
  },
  {
    slug: "sleek-bob-wig",
    name: "Sleek Bob Wig",
    category: "wigs",
    price: 189,
    lengths: wigLengths(169, 10, 14),
    defaultLength: 12,
    image: "/images/products/sleek-bob-wig.jpg",
    short: "A sharp, blunt-cut bob for everyday polish.",
    description: "Chin-skimming and low-maintenance. Pre-cut and pre-styled, with a 4×4 closure for a neat middle part.",
    details: ["100% human hair", "4×4 closure", "150% density", "Pre-cut blunt ends"],
  },
  {
    slug: "kinky-straight-bundles",
    name: "Kinky Straight Bundles (3 pack)",
    category: "bundles",
    price: 159,
    lengths: wigLengths(139, 14, 24, 2, 15),
    defaultLength: 18,
    image: "/images/products/kinky-straight-bundles.jpg",
    short: "Blow-out texture that blends with natural hair.",
    description: "Three bundles with a coarse, blown-out texture made to blend with relaxed or natural leave-out.",
    details: ["100% human hair", "3 bundles, ~100 g each", "Double weft, minimal shedding", "Can be coloured"],
  },
  {
    slug: "silk-wig-care-kit",
    name: "Silk Wig Care Kit",
    category: "care",
    price: 39,
    image: "/images/products/silk-wig-care-kit.jpg",
    short: "Shampoo, conditioner, leave-in and a wide-tooth comb.",
    description: "Everything you need to wash and condition a human-hair unit without stripping it. Sulphate-free.",
    details: ["250 ml shampoo + conditioner", "150 ml leave-in", "Wide-tooth comb", "Sulphate- and paraben-free"],
  },
  {
    slug: "satin-bonnet-stand-set",
    name: "Satin Bonnet & Wig Stand Set",
    category: "care",
    price: 24,
    image: "/images/products/satin-bonnet-stand-set.jpg",
    short: "Store it right, keep it soft for longer.",
    description: "A double-layer satin bonnet and a collapsible wig stand. Stops tangles and keeps the shape between wears.",
    details: ["Double-layer satin", "Adjustable band", "Foldable stand", "Travel pouch"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "wigs", label: "Wigs" },
  { id: "bundles", label: "Bundles" },
  { id: "care", label: "Hair care" },
];
