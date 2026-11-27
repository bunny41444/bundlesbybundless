"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { gbp } from "@/lib/site";
import AddToBag from "@/components/AddToBag";
import HeartButton from "@/components/HeartButton";

export default function BuyBox({ p }: { p: Product }) {
  const [len, setLen] = useState<number | undefined>(p.defaultLength);
  const [qty, setQty] = useState(1);
  const [showBar, setShowBar] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const price = p.lengths?.find((l) => l.inches === len)?.price ?? p.price;
  const item = { slug: p.slug, name: p.name, image: p.image, price, length: len };

  // Show the sticky mobile bar once the main Add to bag button scrolls out of view.
  useEffect(() => {
    const el = boxRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="buybox" ref={boxRef}>
        <p className="pdp-price">{gbp(price)}</p>
        {p.lengths && (
          <fieldset className="lengths">
            <legend>Length</legend>
            <div className="length-opts">
              {p.lengths.map((l) => (
                <label key={l.inches} className={`len ${len === l.inches ? "on" : ""}`}>
                  <input type="radio" name="length" value={l.inches} checked={len === l.inches} onChange={() => setLen(l.inches)} />
                  {l.inches}&quot;
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div className="buy-row">
          <label className="qty">
            <span className="sr-only">Quantity</span>
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
            <output>{qty}</output>
            <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase quantity">+</button>
          </label>
          <AddToBag item={item} qty={qty} className="btn btn-lg grow" />
          <HeartButton slug={p.slug} name={p.name} className="pdp-heart" />
        </div>
      </div>

      <div className={`sticky-buy ${showBar ? "show" : ""}`} aria-hidden={!showBar}>
        <div>
          <span className="sb-name">{p.name}{len ? ` · ${len}"` : ""}</span>
          <span className="sb-price">{gbp(price)}</span>
        </div>
        <AddToBag item={item} qty={qty} className="btn" label="Add to bag" />
      </div>
    </>
  );
}
