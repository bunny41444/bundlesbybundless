import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "./ShopGrid";

export const metadata: Metadata = { title: "Shop" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ cat?: string; q?: string }> }) {
  const { cat, q } = await searchParams;
  const initial = (["wigs", "bundles", "care"] as const).find((c) => c === cat) ?? "all";
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">The collection</p>
          <h1>Shop wigs, bundles &amp; care</h1>
          <p>All prices include VAT. Wig prices shown are for the most popular length; choose your length on each product page. Star ratings come from sample reviews.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ShopGrid initial={initial} q={q ?? ""} />
          <div className="cta-band">
            <div>
              <h2>Can&apos;t find your perfect unit?</h2>
              <p>We make custom wigs to your length, texture and cap size.</p>
            </div>
            <Link href="/contact?service=custom-unit" className="btn btn-lg">Get a free quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
