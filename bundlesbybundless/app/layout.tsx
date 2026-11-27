import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionObserver from "@/components/MotionObserver";
import { WishlistProvider } from "@/components/WishlistProvider";
import { site } from "@/lib/site";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.descriptor}`,
    description: "Luxury human-hair wigs, bundles and studio services.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}: luxury hair atelier` }],
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  title: { default: `${site.name} | ${site.descriptor}`, template: `%s | ${site.name}` },
  description: "Luxury human-hair wigs, bundles and care. A fictional boutique built for a university e-commerce project.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <CartProvider>
          <WishlistProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MotionObserver />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
