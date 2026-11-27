"use client";

import Link from "next/link";
import { products } from "@/lib/products";
import { useWishlist } from "@/components/WishlistProvider";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { slugs, ready } = useWishlist();
  const saved = products.filter((p) => slugs.includes(p.slug));
  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <h1>Your wishlist</h1>
          <p>Saved on this device. Tap the heart on any product to add or remove it.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {!ready ? null : saved.length === 0 ? (
            <div className="empty">
              <p>Nothing saved yet.</p>
              <Link href="/shop" className="btn">Browse the shop</Link>
            </div>
          ) : (
            <div className="grid grid-4">
              {saved.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
