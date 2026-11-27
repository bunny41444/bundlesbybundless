// Register of AI-generated material on this site. Level 3 (Integrated) AI use
// requires every item to be identified and referenced in APA 7th.
export type AiAsset = { item: string; where: string; tool: string; status: string };

export const aiAssets: AiAsset[] = [
  { item: "Business logo", where: "Header, footer", tool: "Jade to create with an AI image tool; text logo used until then", status: "To create" },
  { item: "Home page banner image", where: "Home hero", tool: "ChatGPT image generation (OpenAI)", status: "In use" },
  { item: "Wig product photos", where: "Home, Shop, product pages", tool: "ChatGPT image generation (OpenAI)", status: "In use" },
  { item: "Bundles, care kit and bonnet set photos", where: "Home, Shop, product pages", tool: "ChatGPT image generation (OpenAI)", status: "In use" },
  { item: "Studio interior image", where: "About", tool: "ChatGPT image generation (OpenAI)", status: "In use" },
  { item: "Image prompts", where: "Used to create all images above", tool: "Claude (Anthropic)", status: "In use" },
  { item: "Website code (Next.js pages, cart, checkout, contact form)", where: "Whole site", tool: "Claude (Anthropic)", status: "In use" },
  { item: "Colour palette and type pairing", where: "Whole site", tool: "Claude (Anthropic)", status: "In use" },
  { item: "Product and service names, descriptions and prices", where: "Shop, Services, product pages", tool: "Claude (Anthropic)", status: "In use" },
  { item: "Page copy (hero, trust bar, About, Guide tips)", where: "Home, About, Hair Care Guide", tool: "Claude (Anthropic)", status: "In use" },
  { item: "Sample customer reviews", where: "Home", tool: "Claude (Anthropic)", status: "In use" },
];
