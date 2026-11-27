import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import BuyBox from "./BuyBox";
import { productReviews, ratingFor } from "@/lib/reviews";
import { Stars } from "@/components/Icons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product" };
  return {
    title: p.name,
    description: `${p.short} From £${p.price}.`,
    openGraph: { title: p.name, description: p.short, images: [{ url: p.image.replace("/images/products/", "/images/og/"), width: 1200, height: 630, alt: p.name }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const r = ratingFor(p.slug);
  const revs = productReviews[p.slug] ?? [];
  const related = products.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 4);

  return (
    <>
      <div className="container crumbs">
        <Link href="/shop">Shop</Link> <span>/</span> <span>{p.name}</span>
      </div>
      <section className="container pdp">
        <div className="pdp-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} />
          <span className="watermark watermark-lg" aria-hidden="true" />
        </div>
        <div className="pdp-info">
          <p className="eyebrow">{p.category === "care" ? "Hair care" : p.category === "bundles" ? "Bundles" : "Wigs"}</p>
          <h1>{p.name}</h1>
          {r && (
            <a href="#reviews" className="pdp-rating"><Stars n={Math.round(r.avg)} /> {r.avg.toFixed(1)} · {r.count} sample review{r.count > 1 ? "s" : ""}</a>
          )}
          <p className="lead">{p.short}</p>
          <BuyBox p={p} />
          <p>{p.description}</p>
          <ul className="details">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {p.category !== "care" && (
            <div className="custom-cta">
              <p><strong>Want it custom?</strong> Different length, colour or density, made to order.</p>
              <Link href="/contact?service=custom-unit" className="btn btn-outline">Get a quote</Link>
            </div>
          )}
          {p.lengths && (
            <p className="small">
              Not sure which length? See the <Link href="/hair-care-guide#lengths">length guide</Link> and{" "}
              <Link href="/hair-care-guide#shipping">delivery options</Link>.
            </p>
          )}
        </div>
      </section>
      {revs.length > 0 && (
        <section className="section alt" id="reviews">
          <div className="container narrow">
            <div className="reviews-head" data-reveal>
              <h2>Reviews</h2>
              <p className="sample-tag">Sample reviews: illustrative content for a fictional brand</p>
            </div>
            <ul className="pdp-reviews">
              {revs.map((rv) => (
                <li key={rv.name + rv.title} data-reveal>
                  <div className="rv-top"><Stars n={rv.stars} /><span className="muted small">{rv.date}</span></div>
                  <h3>{rv.title}</h3>
                  <p>{rv.text}</p>
                  <p className="small muted">{rv.name}{rv.length ? ` · bought ${rv.length}"` : ""}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">You may also like</h2>
            <div className="grid grid-4">
              {related.map((r) => (
                <ProductCard key={r.slug} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
