"use client";

import { useWishlist } from "./WishlistProvider";
import { HeartIcon } from "./Icons";

export default function HeartButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const { has, toggle, ready } = useWishlist();
  const on = ready && has(slug);
  return (
    <button
      type="button"
      className={`heart ${on ? "on" : ""} ${className}`}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
    >
      <HeartIcon filled={on} />
    </button>
  );
}
