"use client";

import { useCart, type CartItem } from "./CartProvider";

export default function AddToBag({
  item,
  qty = 1,
  className = "btn",
  label = "Add to bag",
}: {
  item: Omit<CartItem, "qty" | "key">;
  qty?: number;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();
  return (
    <button type="button" className={className} onClick={() => add(item, qty)}>
      {label}
    </button>
  );
}
