import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our story</p>
          <h1>Luxury hair without the guesswork</h1>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/about.jpg" alt="Inside the studio: three wigs on mannequin heads beside an arched mirror and velvet armchair" className="about-img" data-reveal />
          <div>
            {/* PLACEHOLDER COPY: Jade should rewrite this in her own words for the brand she's pitching. */}
            <p className="lead">{site.name} started with a simple frustration: buying a good wig online meant guessing at length, density and lace, then hoping for the best.</p>
            <p>We keep the range small on purpose. Every unit is human hair, hand-finished in small batches, and photographed so you know exactly what arrives. Our guide explains length, care and delivery in plain words, and our studio is open for fittings and revamps.</p>
            <p>We work with suppliers who can show where their hair comes from and how the people collecting it are paid, and we publish what we learn.</p>
            <Link href="/shop" className="btn">Explore the collection</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container grid grid-3 values">
          <div data-reveal><h3>Small batches</h3><p>Fewer styles, finished properly. Every unit is checked by hand before it ships.</p></div>
          <div data-reveal><h3>Honest sourcing</h3><p>Traceable human hair from suppliers who pay collectors fairly.</p></div>
          <div id="returns" data-reveal><h3>30-day returns</h3><p>Unworn, with lace uncut and in its original packaging? Send it back within 30 days for a full refund.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <p className="notice">
            {site.name} is a fictional brand created for a University of Huddersfield E-commerce (BHO0171) assessment. Products, prices, reviews and the studio address are illustrative and no real orders are taken. AI tools were used to build this site; see <Link href="/ai-credits">AI disclosure &amp; credits</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
