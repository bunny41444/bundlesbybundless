import Link from "next/link";
import type { Product } from "@/lib/products";
import { gbp } from "@/lib/site";
import { ratingFor } from "@/lib/reviews";
import AddToBag from "./AddToBag";
import HeartButton from "./HeartButton";
import { Stars } from "./Icons";

export default function ProductCard({ p }: { p: Product }) {
  const r = ratingFor(p.slug);
  return (
    <article className="card" data-reveal>
      <div className="card-media">
        <Link href={`/shop/${p.slug}`} className="card-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={`${p.name}${p.defaultLength ? `, ${p.defaultLength} inch` : ""}`} loading="lazy" />
          <span className="watermark" aria-hidden="true" />
        </Link>
        <HeartButton slug={p.slug} name={p.name} className="card-heart" />
      </div>
      <div className="card-body">
        <h3>
          <Link href={`/shop/${p.slug}`}>
            {p.defaultLength ? `${p.defaultLength}" ` : ""}
            {p.name}
          </Link>
        </h3>
        {r && (
          <p className="card-rating"><Stars n={Math.round(r.avg)} /> <span>{r.avg.toFixed(1)} ({r.count})</span></p>
        )}
        <p className="price">{gbp(p.price)}</p>
        <AddToBag
          item={{ slug: p.slug, name: p.name, image: p.image, price: p.price, length: p.defaultLength }}
          className="btn btn-block"
        />
      </div>
    </article>
  );
}
