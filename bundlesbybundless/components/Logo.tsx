import { site } from "@/lib/site";

// Text logo set in the brand fonts while Jade creates the BundlesByBundless logo.
// When she has it: save to /public/brand/logo.png (+ logo-light.png for the
// footer) and swap the markup below for an <img>.
export default function Logo({ light = false, full = false }: { light?: boolean; full?: boolean }) {
  return (
    <span className={`logo ${light ? "light" : ""} ${full ? "full" : ""}`} aria-label={`${site.name}: ${site.descriptor}`}>
      {full && <span className="logo-mono" aria-hidden="true">BB</span>}
      <span className="logo-name" aria-hidden="true">Bundles<em>By</em>Bundless</span>
      <span className="logo-sub" aria-hidden="true">{site.descriptor}</span>
    </span>
  );
}
