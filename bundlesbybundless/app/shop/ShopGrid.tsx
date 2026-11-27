"use client";

import { useState } from "react";
import { categories, products, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { matches } from "@/components/SearchDialog";

export default function ShopGrid({ initial = "all", q = "" }: { initial?: Category | "all"; q?: string }) {
  const [cat, setCat] = useState<Category | "all">(initial);
  const [query, setQuery] = useState(q);
  const list = products
    .filter((p) => cat === "all" || p.category === cat)
    .filter((p) => !query.trim() || matches(query, p.name, p.short, p.category, p.details.join(" ")));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter products">
        {categories.map((c) => (
          <button key={c.id} className={`chip ${cat === c.id ? "on" : ""}`} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
        <label htmlFor="shop-q" className="sr-only">Search the shop</label>
        <input id="shop-q" className="shop-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the shop" />
        <span className="muted small">{list.length} products</span>
      </div>
      {list.length === 0 && (
        <p className="empty">No products match. Try another word, or <a href="/contact?service=custom-unit">ask for a custom unit</a>.</p>
      )}
      <div className="grid grid-4">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
