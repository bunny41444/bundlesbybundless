import Link from "next/link";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light full />
          <p className="footer-note">{site.tagline}</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link href="/cart">Bag</Link></li>
          </ul>
        </div>
        <div>
          <h4>Customer care</h4>
          <ul>
            <li><Link href="/hair-care-guide#shipping">Delivery options</Link></li>
            <li><Link href="/hair-care-guide#lengths">Length guide</Link></li>
            <li><Link href="/about#returns">Returns</Link></li>
            <li><Link href="/contact">Ask a question</Link></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.instagram}</li>
            <li>{site.address[1]}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 {site.name}. A fictional brand created for a University of Huddersfield BHO0171 E-commerce project. No real orders are taken.</span>
        <Link href="/ai-credits">AI disclosure &amp; credits</Link>
      </div>
    </footer>
  );
}
