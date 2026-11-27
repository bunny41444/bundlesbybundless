"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";

export type CartItem = {
  key: string; // slug + length
  slug: string;
  name: string;
  image: string;
  length?: number;
  price: number;
  qty: number;
};

type Action =
  | { type: "add"; item: Omit<CartItem, "qty" | "key">; qty?: number }
  | { type: "setQty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "load"; items: CartItem[] };

const STORAGE_KEY = "bbb-cart-v1";

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "add": {
      const key = `${action.item.slug}${action.item.length ? `-${action.item.length}` : ""}`;
      const qty = action.qty ?? 1;
      const existing = state.find((i) => i.key === key);
      if (existing) return state.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...state, { ...action.item, key, qty }];
    }
    case "setQty":
      return action.qty <= 0
        ? state.filter((i) => i.key !== action.key)
        : state.map((i) => (i.key === action.key ? { ...i, qty: Math.min(action.qty, 10) } : i));
    case "remove":
      return state.filter((i) => i.key !== action.key);
    case "clear":
      return [];
    case "load":
      return action.items;
  }
}

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (item: Omit<CartItem, "qty" | "key">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  lastAdded: string | null;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  // Load once on the client, then keep localStorage in sync so the bag survives
  // page changes and refreshes.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "load", items: JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(() => setLastAdded(null), 2600);
    return () => clearTimeout(t);
  }, [lastAdded]);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      ready,
      lastAdded,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
      add: (item, qty) => {
        dispatch({ type: "add", item, qty });
        setLastAdded(item.name + (item.length ? ` (${item.length}")` : ""));
      },
      setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
      remove: (key) => dispatch({ type: "remove", key }),
      clear: () => dispatch({ type: "clear" }),
    }),
    [items, ready, lastAdded]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`toast ${lastAdded ? "show" : ""}`} role="status" aria-live="polite">
        {lastAdded ? <>Added to bag: {lastAdded}</> : null}
      </div>
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
