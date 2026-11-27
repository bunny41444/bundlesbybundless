"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { gbp, site } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, setQty, remove, ready } = useCart();
  const toFree = Math.max(0, site.freeDeliveryThreshold - subtotal);

  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <h1>Your bag</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {!ready ? null : items.length === 0 ? (
            <div className="empty">
              <p>Your bag is empty.</p>
              <Link href="/shop" className="btn">Start shopping</Link>
            </div>
          ) : (
            <div className="cart-grid">
              <ul className="cart-list">
                {items.map((i) => (
                  <li key={i.key} className="cart-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.image} alt="" />
                    <div className="ci-info">
                      <Link href={`/shop/${i.slug}`} className="ci-name">{i.name}</Link>
                      {i.length && <span className="muted small">Length: {i.length}&quot;</span>}
                      <span className="small">{gbp(i.price)} each</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => setQty(i.key, i.qty - 1)} aria-label={`Decrease ${i.name}`}>−</button>
                      <output>{i.qty}</output>
                      <button onClick={() => setQty(i.key, i.qty + 1)} aria-label={`Increase ${i.name}`}>+</button>
                    </div>
                    <span className="ci-total">{gbp(i.price * i.qty)}</span>
                    <button className="link-btn" onClick={() => remove(i.key)}>Remove</button>
                  </li>
                ))}
              </ul>
              <aside className="summary">
                <h2>Summary</h2>
                <div className="sum-row"><span>Subtotal</span><span>{gbp(subtotal)}</span></div>
                <p className="small muted">
                  {toFree > 0 ? <>Add {gbp(toFree)} more for free standard delivery.</> : <>You&apos;ve unlocked free standard delivery.</>}
                </p>
                <Link href="/checkout" className="btn btn-block btn-lg">Checkout</Link>
                <Link href="/shop" className="link-arrow center-block">Continue shopping</Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
