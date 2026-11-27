"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const KEY = "bbb-wishlist-v1";

type Ctx = { slugs: string[]; has: (s: string) => boolean; toggle: (s: string) => void; ready: boolean };
const WishCtx = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSlugs(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs));
    } catch {}
  }, [slugs, ready]);

  const value = useMemo<Ctx>(
    () => ({
      slugs,
      ready,
      has: (s) => slugs.includes(s),
      toggle: (s) => setSlugs((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s])),
    }),
    [slugs, ready]
  );
  return <WishCtx.Provider value={value}>{children}</WishCtx.Provider>;
}

export function useWishlist() {
  const c = useContext(WishCtx);
  if (!c) throw new Error("useWishlist must be used inside WishlistProvider");
  return c;
}
