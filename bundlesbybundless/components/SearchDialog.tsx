"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { products } from "@/lib/products";
import { services } from "@/lib/services";
import { gbp } from "@/lib/site";
import { CloseIcon, SearchIcon } from "./Icons";

export const matches = (q: string, ...fields: string[]) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = fields.join(" ").toLowerCase();
  return words.every((w) => hay.includes(w));
};

export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    setTimeout(() => input.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!q.trim()) return { p: products.filter((p) => p.bestseller), s: [] as typeof services };
    return {
      p: products.filter((p) => matches(q, p.name, p.short, p.category, p.details.join(" "))),
      s: services.filter((s) => matches(q, s.name, s.summary)),
    };
  }, [q]);

  if (!open) return null;

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search" onClick={onClose}>
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <form
          className="search-bar"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
            router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <SearchIcon />
          <label htmlFor="site-search" className="sr-only">Search products and services</label>
          <input id="site-search" ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search wigs, bundles, care, services…" autoComplete="off" />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search"><CloseIcon /></button>
        </form>
        <p className="search-label">{q.trim() ? `${results.p.length + results.s.length} results` : "Popular right now"}</p>
        <ul className="search-results">
          {results.p.map((p) => (
            <li key={p.slug}>
              <Link href={`/shop/${p.slug}`} onClick={onClose}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" />
                <span className="sr-name">{p.name}</span>
                <span className="sr-price">{gbp(p.price)}</span>
              </Link>
            </li>
          ))}
          {results.s.map((s) => (
            <li key={s.slug}>
              <Link href={`/services#${s.slug}`} onClick={onClose}>
                <span className="sr-badge">Service</span>
                <span className="sr-name">{s.name}</span>
                <span className="sr-price">{s.from === null ? "Free" : `From ${gbp(s.from)}`}</span>
              </Link>
            </li>
          ))}
        </ul>
        {q.trim() && results.p.length + results.s.length === 0 && (
          <p className="search-empty">
            Nothing matches &ldquo;{q}&rdquo;. Try &ldquo;wave&rdquo;, &ldquo;bob&rdquo; or &ldquo;bundles&rdquo;, or{" "}
            <Link href="/contact?service=custom-unit" onClick={onClose}>ask us for a custom unit</Link>.
          </p>
        )}
      </div>
    </div>
  );
}
