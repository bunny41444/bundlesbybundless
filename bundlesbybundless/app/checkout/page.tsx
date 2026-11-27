"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, type CartItem } from "@/components/CartProvider";
import { gbp } from "@/lib/site";
import { deliveryCost, deliveryOptions } from "@/lib/shipping";

type Placed = { ref: string; items: CartItem[]; total: number; name: string };

export default function CheckoutPage() {
  const { items, subtotal, clear, ready } = useCart();
  const [delivery, setDelivery] = useState("standard");
  const [placed, setPlaced] = useState<Placed | null>(null);
  const ship = deliveryCost(delivery, subtotal);
  const total = subtotal + ship;

  if (placed)
    return (
      <section className="section">
        <div className="container narrow confirm">
          <p className="demo-banner">Demo order: no payment was taken and nothing will be shipped.</p>
          <h1>Thank you, {placed.name.split(" ")[0]}</h1>
          <p>Your order reference is <strong>{placed.ref}</strong>.</p>
          <ul className="confirm-list">
            {placed.items.map((i) => (
              <li key={i.key}>{i.qty} × {i.name}{i.length ? ` (${i.length}")` : ""} <span>{gbp(i.qty * i.price)}</span></li>
            ))}
          </ul>
          <p className="sum-row total"><span>Total</span><span>{gbp(placed.total)}</span></p>
          <Link href="/shop" className="btn">Back to the shop</Link>
        </div>
      </section>
    );

  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <h1>Checkout</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="demo-banner">
            Demo checkout for a university project. No real payment is taken: do not enter real card details.
          </p>
          {!ready ? null : items.length === 0 ? (
            <div className="empty">
              <p>Your bag is empty.</p>
              <Link href="/shop" className="btn">Start shopping</Link>
            </div>
          ) : (
            <form
              className="checkout-grid"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const ref = "BBB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
                setPlaced({ ref, items, total, name: String(fd.get("name") || "there") });
                clear();
                window.scrollTo({ top: 0 });
              }}
            >
              <div className="checkout-fields">
                <h2>Delivery details</h2>
                <div className="field"><label htmlFor="c-name">Full name</label><input id="c-name" name="name" required autoComplete="name" /></div>
                <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required autoComplete="email" /></div>
                <div className="field"><label htmlFor="c-addr">Address</label><input id="c-addr" name="address" required autoComplete="street-address" /></div>
                <div className="field-row">
                  <div className="field"><label htmlFor="c-city">Town / city</label><input id="c-city" name="city" required autoComplete="address-level2" /></div>
                  <div className="field"><label htmlFor="c-post">Postcode</label><input id="c-post" name="postcode" required autoComplete="postal-code" /></div>
                </div>
                <fieldset className="delivery">
                  <legend>Delivery</legend>
                  {deliveryOptions.map((o) => (
                    <label key={o.id} className={`radio-card ${delivery === o.id ? "on" : ""}`}>
                      <input type="radio" name="delivery" value={o.id} checked={delivery === o.id} onChange={() => setDelivery(o.id)} />
                      <span>{o.label}</span>
                      <span>{deliveryCost(o.id, subtotal) === 0 ? "Free" : gbp(o.cost)}</span>
                    </label>
                  ))}
                </fieldset>
                <h2>Payment</h2>
                <div className="pay-demo">
                  <p>Payment is simulated. Pressing the button below creates a demo order reference only.</p>
                </div>
              </div>
              <aside className="summary">
                <h2>Order summary</h2>
                <ul className="mini-list">
                  {items.map((i) => (
                    <li key={i.key}><span>{i.qty} × {i.name}{i.length ? ` (${i.length}")` : ""}</span><span>{gbp(i.qty * i.price)}</span></li>
                  ))}
                </ul>
                <div className="sum-row"><span>Subtotal</span><span>{gbp(subtotal)}</span></div>
                <div className="sum-row"><span>Delivery</span><span>{ship === 0 ? "Free" : gbp(ship)}</span></div>
                <div className="sum-row total"><span>Total</span><span>{gbp(total)}</span></div>
                <button className="btn btn-block btn-lg" type="submit">Place demo order</button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
