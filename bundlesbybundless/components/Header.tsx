"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { nav, site, gbp } from "@/lib/site";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import { BagIcon, MenuIcon, CloseIcon, HeartIcon, SearchIcon } from "./Icons";

export default function Header() {
  const path = usePathname();
  const { count, ready } = useCart();
  const wish = useWishlist();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const closeSearch = useCallback(() => setSearching(false), []);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const wishCount = wish.ready ? wish.slugs.length : 0;

  return (
    <>
      <div className="strip">Free tracked UK delivery on orders over {gbp(site.freeDeliveryThreshold)}</div>
      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="logo-link" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={isActive(n.href) ? "active" : ""}
                aria-current={isActive(n.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearching(true)}>
              <SearchIcon />
            </button>
            <Link href="/wishlist" className={`icon-btn wish-link ${isActive("/wishlist") ? "active" : ""}`} aria-label={`Wishlist, ${wishCount} saved`} onClick={() => setOpen(false)}>
              <HeartIcon filled={wishCount > 0} />
              {wishCount > 0 && <span className="dot-count">{wishCount}</span>}
            </Link>
            <Link
              href="/cart"
              className={`bag-link ${isActive("/cart") || isActive("/checkout") ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <BagIcon />
              <span>Bag</span>
              <span key={count} className={`bag-count ${count ? "bump" : ""}`} aria-label={`${count} items`}>{ready ? count : 0}</span>
            </Link>
            <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>
      <SearchDialog open={searching} onClose={closeSearch} />
    </>
  );
}
