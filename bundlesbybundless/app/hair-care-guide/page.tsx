import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import { gbp, site } from "@/lib/site";

export const metadata: Metadata = { title: "Hair Care Guide" };

const fall: Record<number, string> = {
  10: "Chin", 12: "Jaw to neck", 14: "Shoulder", 16: "Collarbone", 18: "Below shoulder blades",
  20: "Bust", 22: "Mid-back", 24: "Lower back", 26: "Waist",
};

const shipping = [
  { option: "Standard tracked (UK)", time: "3–5 working days", cost: 4.95, note: `Free over ${gbp(site.freeDeliveryThreshold)}` },
  { option: "Express next day (UK)", time: "Order by 2pm, Mon–Fri", cost: 9.95, note: "Signature on delivery" },
  { option: "Studio click & collect", time: "Ready in 24 hours", cost: 0, note: "Huddersfield studio" },
  { option: "International tracked", time: "5–10 working days", cost: 19.95, note: "Duties may apply" },
];

export default function GuidePage() {
  const wig = getProduct("body-wave-wig")!;
  const bundles = getProduct("kinky-straight-bundles")!;
  const lengths = Array.from(new Set([...(wig.lengths ?? []), ...(bundles.lengths ?? [])].map((l) => l.inches))).sort((a, b) => a - b);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Hair care guide</p>
          <h1>Choose it, love it, make it last</h1>
          <p>Our length and price guide, delivery options, and the care routine that keeps human hair soft for a year or more.</p>
        </div>
      </section>

      <section className="section" id="lengths">
        <div className="container narrow">
          <h2 className="section-title">Length &amp; price guide</h2>
          <p>Measured straight from the crown. Curly and wavy textures look 2–4&quot; shorter when worn. Prices are for our Body Wave Wig and Kinky Straight Bundles (3 pack).</p>
          <div className="table-wrap" data-reveal>
            <table>
              <caption className="sr-only">Hair lengths, where they fall, and prices</caption>
              <thead>
                <tr>
                  <th scope="col">Length</th>
                  <th scope="col">Where it falls</th>
                  <th scope="col">Body Wave Wig</th>
                  <th scope="col">Bundles (3 pack)</th>
                </tr>
              </thead>
              <tbody>
                {lengths.map((n) => {
                  const w = wig.lengths?.find((l) => l.inches === n);
                  const b = bundles.lengths?.find((l) => l.inches === n);
                  return (
                    <tr key={n}>
                      <th scope="row">{n}&quot; <span className="muted">({Math.round(n * 2.54)} cm)</span></th>
                      <td>{fall[n] ?? "–"}</td>
                      <td>{w ? gbp(w.price) : "–"}</td>
                      <td>{b ? gbp(b.price) : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section alt" id="shipping">
        <div className="container narrow">
          <h2 className="section-title">Delivery options</h2>
          <div className="table-wrap" data-reveal>
            <table>
              <caption className="sr-only">Delivery options, times and costs</caption>
              <thead>
                <tr>
                  <th scope="col">Option</th>
                  <th scope="col">Delivery time</th>
                  <th scope="col">Cost</th>
                  <th scope="col">Good to know</th>
                </tr>
              </thead>
              <tbody>
                {shipping.map((s) => (
                  <tr key={s.option}>
                    <th scope="row">{s.option}</th>
                    <td>{s.time}</td>
                    <td>{s.cost === 0 ? "Free" : gbp(s.cost)}</td>
                    <td>{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container tips">
          <h2 className="section-title">The care routine</h2>
          <div className="grid grid-3">
            <div className="tip" data-reveal><span className="tip-n">01</span><h3>Wash every 8–10 wears</h3><p>Detangle first, then wash downwards in lukewarm water with a sulphate-free shampoo. Never rub or bunch the hair.</p></div>
            <div className="tip" data-reveal><span className="tip-n">02</span><h3>Condition from mid-length</h3><p>Keep conditioner off the lace and knots so the hairline stays secure. Leave 5 minutes, rinse cool.</p></div>
            <div className="tip" data-reveal><span className="tip-n">03</span><h3>Air dry on a stand</h3><p>Blot with a microfibre towel and let it dry on a stand. Use heat protectant and keep tools under 180°C.</p></div>
            <div className="tip" data-reveal><span className="tip-n">04</span><h3>Store it covered</h3><p>Plait loosely or keep on a stand under a satin bonnet, away from sunlight and steam.</p></div>
            <div className="tip" data-reveal><span className="tip-n">05</span><h3>Refresh curls with water</h3><p>Deep and loose waves bounce back with a mist of water and a light leave-in, no heat needed.</p></div>
            <div className="tip" data-reveal><span className="tip-n">06</span><h3>Book a revamp</h3><p>Every 4–6 months, a studio revamp (wash, deep condition, re-pluck) brings a unit back to new.</p></div>
          </div>
          <p className="center"><Link href="/shop" className="btn">Shop care essentials</Link></p>
        </div>
      </section>
    </>
  );
}
