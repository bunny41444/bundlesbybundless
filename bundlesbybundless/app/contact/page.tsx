import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { topicFor } from "@/lib/services";

export const metadata: Metadata = { title: "Contact Us" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const defaultTopic = topicFor(service);
  const quoting = defaultTopic !== "Choosing a wig";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact us</p>
          <h1>Questions, fittings, custom units</h1>
          <p>Send us a message and we&apos;ll reply within one working day, or visit the studio.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2 className="section-title left">{quoting ? "Request your free quote" : "Send a message"}</h2>
            <ContactForm defaultTopic={defaultTopic} />
          </div>
          <aside className="contact-info">
            <h2 className="section-title left">Visit the studio</h2>
            <address>
              {site.address.map((l) => (
                <span key={l}>{l}<br /></span>
              ))}
            </address>
            <table className="hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {site.hours.map(([d, h]) => (
                  <tr key={d}><th scope="row">{d}</th><td>{h}</td></tr>
                ))}
              </tbody>
            </table>
            <p><a href={`mailto:${site.email}`}>{site.email}</a><br />{site.instagram}</p>
          </aside>
        </div>
      </section>

      <section className="map-wrap" aria-label="Map">
        <iframe
          title={`Map showing ${site.name} studio in Huddersfield`}
          src={mapSrc}
          width="100%"
          height="420"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
