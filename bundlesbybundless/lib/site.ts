// One place for brand details. Change the name here once Jade picks one.
export const site = {
  name: "BundlesByBundless",
  tagline: "Luxury hair, worn your way.",
  descriptor: "Luxury Hair Atelier",
  email: "hello@bundlesbybundless.example",
  instagram: "@bundlesbybundless",
  freeDeliveryThreshold: 150,
  // Fictional studio location for the map embed (Huddersfield town centre).
  mapQuery: "Byram Arcade, Westgate, Huddersfield HD1 1ND",
  address: ["Studio 4, Byram Arcade", "Westgate, Huddersfield", "HD1 1ND"],
  hours: [
    ["Mon–Fri", "10:00–18:00"],
    ["Saturday", "10:00–17:00"],
    ["Sunday", "Appointments only"],
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/hair-care-guide", label: "Hair Care Guide" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n);
