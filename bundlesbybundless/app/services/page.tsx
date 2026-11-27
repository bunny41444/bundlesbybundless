import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { gbp } from "@/lib/site";
import { ArrowIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "Services" };

const price = (n: number | null) => (n === null ? "Free" : `From ${gbp(n)}`);

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Studio services</p>
          <h1>Made for you, finished by hand</h1>
          <p>Custom units, installs, revamps and colour at our Huddersfield studio. Tell us what you want and we&apos;ll send a quote within one working day.</p>
          <div className="hero-ctas">
            <Link href="/contact?service=custom-unit" className="btn btn-lg">Get a free quote <ArrowIcon /></Link>
            <Link href="/contact?service=consultation" className="btn btn-lg btn-outline">Book a free consultation</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-3 service-grid">
          {services.map((s) => (
            <article key={s.slug} className="service-card" id={s.slug} data-reveal>
              <p className="service-price">{price(s.from)}</p>
              <h2>{s.name}</h2>
              <p>{s.summary}</p>
              <ul className="details">
                {s.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p className="small muted">{s.duration}</p>
              <Link href={`/contact?service=${s.slug}`} className="btn btn-block">
                {s.from === null ? "Book now" : "Get a quote"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container narrow">
          <h2 className="section-title">Service prices at a glance</h2>
          <div className="table-wrap" data-reveal>
            <table>
              <caption className="sr-only">Studio services, prices and turnaround times</caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Price</th>
                  <th scope="col">Time</th>
                  <th scope="col"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">{s.name}</th>
                    <td>{price(s.from)}</td>
                    <td>{s.duration}</td>
                    <td><Link href={`/contact?service=${s.slug}`}>{s.from === null ? "Book" : "Quote"}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted">Final prices depend on length, density and hair condition. Your quote is free, with no obligation.</p>
        </div>
      </section>
    </>
  );
}
