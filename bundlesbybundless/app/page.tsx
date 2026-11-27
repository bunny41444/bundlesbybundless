import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import { ArrowIcon, GemIcon, SparkIcon, ReturnIcon, Stars } from "@/components/Icons";
import { reviews } from "@/lib/reviews";
import { services } from "@/lib/services";
import { gbp } from "@/lib/site";

const quick = [
  { href: "/shop?cat=wigs", label: "Wigs", sub: "Lace fronts, glueless, bobs", img: "/images/products/body-wave-wig.jpg" },
  { href: "/shop?cat=bundles", label: "Bundles", sub: "Sew-ins and blends", img: "/images/products/kinky-straight-bundles.jpg" },
  { href: "/shop?cat=care", label: "Hair care", sub: "Keep it soft for longer", img: "/images/products/silk-wig-care-kit.jpg" },
];

export default function Home() {
  const best = products.filter((p) => p.bestseller).slice(0, 4);
  return (
    <>
      {/* HERO: AI-generated banner (listed on /ai-credits). */}
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-img" src="/images/hero.jpg" alt="Model wearing a long jet-black body wave wig against a warm cream wall" />
        <span className="watermark watermark-hero" aria-hidden="true" />
        <div className="container hero-copy">
          <p className="eyebrow">Luxury wigs &amp; hair, made for you</p>
          <h1>
            Effortless hair.
            <br />
            Endless confidence.
          </h1>
          <p className="hero-sub">Human-hair wigs and bundles, hand-finished in small batches and ready to wear.</p>
          <div className="hero-ctas">
            <Link href="/shop?cat=wigs" className="btn btn-lg">
              Shop wigs <ArrowIcon />
            </Link>
            <Link href="/contact?service=consultation" className="btn btn-lg btn-outline">
              Free consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="quick-links" aria-label="Shop by category">
        <div className="container quick-grid">
          {quick.map((q) => (
            <Link key={q.href} href={q.href} className="quick-tile" data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={q.img} alt="" />
              <span className="quick-label">
                <span>{q.label}</span>
                <span className="quick-sub">{q.sub} <ArrowIcon /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="rule" />
            <h2 className="caps-title">Bestsellers</h2>
            <span className="rule" />
            <Link href="/shop" className="link-arrow">View all <ArrowIcon /></Link>
          </div>
          <div className="grid grid-4">
            {best.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="trust">
        <div className="container trust-grid">
          <div className="trust-item" data-reveal><GemIcon /><div><h3>100% human hair</h3><p>Ethically sourced, cuticle-aligned</p></div></div>
          <div className="trust-item" data-reveal><SparkIcon /><div><h3>Beginner friendly</h3><p>Glueless options and step-by-step installs</p></div></div>
          <div className="trust-item" data-reveal><ReturnIcon /><div><h3>30-day returns</h3><p>On unworn units, no questions</p></div></div>
        </div>
      </section>

      <section className="section reviews">
        <div className="container reviews-grid">
          <div className="reviews-intro" data-reveal>
            <h2>Loved by our clients</h2>
            <p className="sample-tag">Sample reviews: illustrative content for a fictional brand</p>
          </div>
          {reviews.map((r) => (
            <figure className="review" key={r.name} data-reveal>
              <div className="avatar" aria-hidden="true">{r.name[0]}</div>
              <div>
                <Stars n={r.stars} />
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>{r.name} · {r.product}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section className="section services-home">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="rule" />
            <h2 className="caps-title">Studio services</h2>
            <span className="rule" />
            <Link href="/services" className="link-arrow">All services <ArrowIcon /></Link>
          </div>
          <div className="grid grid-4">
            {services.filter((s) => s.slug !== "consultation").map((s) => (
              <div key={s.slug} className="service-mini" data-reveal>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <p className="service-price">{s.from === null ? "Free" : `From ${gbp(s.from)}`}</p>
                <Link href={`/contact?service=${s.slug}`} className="btn btn-outline btn-block">Get a quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="care-banner">
        <div className="container care-inner" data-reveal>
          <p className="eyebrow">Hair care guide</p>
          <h2>Make every unit last longer</h2>
          <p>How to wash, store and style your wig, plus our length and delivery tables.</p>
          <Link href="/hair-care-guide" className="btn">Read the guide <ArrowIcon /></Link>
        </div>
      </section>

      <section className="newsletter">
        <div className="container newsletter-inner" data-reveal>
          <div>
            <h2>Join the inner circle</h2>
            <p>New drops, restocks and members-only offers, once a month.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
