// SAMPLE CONTENT. Illustrative reviews for a fictional brand, not real
// customers. Every place they appear is labelled "Sample reviews".
export const reviews = [
  { name: "Tolu A.", stars: 5, product: "Body Wave Wig", text: "The lace disappeared on me straight away and it still looks fresh after six washes." },
  { name: "Imani R.", stars: 5, product: "Glueless Loose Wave", text: "My first ever wig. On in five minutes and nobody at work could tell." },
  { name: "Chloe M.", stars: 4, product: "Deep Wave Wig", text: "So much volume. Curls bounce back after washing, just needs a good leave-in." },
];

export type ProductReview = { name: string; stars: number; date: string; title: string; text: string; length?: number };

export const productReviews: Record<string, ProductReview[]> = {
  "body-wave-wig": [
    { name: "Tolu A.", stars: 5, date: "October 2026", length: 18, title: "Melted straight away", text: "The lace disappeared on me straight away and it still looks fresh after six washes." },
    { name: "Grace O.", stars: 5, date: "September 2026", length: 22, title: "Worth every penny", text: "Soft, full to the ends and barely any shedding. The waves came back after washing." },
    { name: "Ama K.", stars: 4, date: "August 2026", length: 18, title: "Gorgeous, cap runs snug", text: "Beautiful hair. I'd go a size up on the cap if you have a fuller head of braids." },
  ],
  "hd-lace-frontal-straight": [
    { name: "Precious N.", stars: 5, date: "October 2026", length: 22, title: "That swing!", text: "Bone straight with movement. Parts anywhere and the HD lace is invisible on camera." },
    { name: "Bisi L.", stars: 5, date: "September 2026", length: 26, title: "Holds a silk press", text: "Flat-ironed it at 170°C and it stayed glossy all week." },
  ],
  "glueless-loose-wave": [
    { name: "Imani R.", stars: 5, date: "October 2026", length: 20, title: "Perfect first wig", text: "My first ever wig. On in five minutes and nobody at work could tell." },
    { name: "Shan T.", stars: 4, date: "August 2026", length: 18, title: "Easy and comfy", text: "The band and combs keep it secure all day. Would love a 26-inch option." },
  ],
  "deep-wave-wig": [
    { name: "Chloe M.", stars: 4, date: "October 2026", length: 24, title: "So much volume", text: "Curls bounce back after washing, just needs a good leave-in." },
    { name: "Ruth E.", stars: 5, date: "September 2026", length: 26, title: "Holiday hair sorted", text: "Wore it in the pool and the sea. Rinsed, conditioned, curls came straight back." },
  ],
  "sleek-bob-wig": [
    { name: "Dami F.", stars: 5, date: "October 2026", length: 12, title: "Sharp and polished", text: "The blunt cut is perfect out of the box. My go-to work wig now." },
  ],
  "kinky-straight-bundles": [
    { name: "Esi B.", stars: 5, date: "September 2026", length: 18, title: "Blends with my leave-out", text: "Texture matches my blow-dried natural hair exactly. Three bundles was plenty." },
  ],
  "silk-wig-care-kit": [
    { name: "Kemi J.", stars: 5, date: "October 2026", title: "My units feel new", text: "Gentle shampoo, and the leave-in smells lovely. The comb is a must for curls." },
  ],
  "satin-bonnet-stand-set": [
    { name: "Nia W.", stars: 4, date: "August 2026", title: "Great little set", text: "Bonnet stays on all night and the stand folds flat for travel." },
  ],
};

export const ratingFor = (slug: string) => {
  const list = productReviews[slug];
  if (!list?.length) return null;
  return { avg: list.reduce((n, r) => n + r.stars, 0) / list.length, count: list.length };
};
