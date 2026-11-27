# BundlesByBundless: BHO0171 e-commerce site

Next.js 16 (App Router) site for Jade's BHO0171 E-commerce portfolio. A fictional luxury wig boutique. **Not deployed yet**: confirm with the module tutor that a coded site is acceptable (the brief mentions WordPress) before going live.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Pages

| Route | Page | Brief requirement |
| --- | --- | --- |
| `/` | Home: logo, banner, bestsellers, trust bar, sample reviews, care banner, newsletter | Home, logo, banner |
| `/shop` | All products with images + prices, category filter | Products page, prices, images |
| `/shop/[slug]` | Product detail with length selector | |
| `/services` | Five studio services, price table, "Get a quote" buttons | Table, CTAs |
| `/hair-care-guide` | Length/price table, delivery table, care tips | Table |
| `/about` | Brand story, values, returns | |
| `/contact` | Contact form + Google Map iframe | Working form, interactive map |
| `/cart`, `/checkout` | Bag (persists in localStorage) and demo checkout | |
| `/ai-credits` | AI disclosure register | Level 3 AI referencing |

## Swap in Jade's assets

| What | Where | How |
| --- | --- | --- |
| Brand name, tagline, email, address | `lib/site.ts` | Edit the strings |
| Logo | `components/Logo.tsx` | Save logo to `public/brand/logo.svg`, replace the wordmark with the `<img>` line in the comment |
| Hero banner | `public/images/hero.svg` | Add `public/images/hero.jpg`, change the `src` in `app/page.tsx` |
| Product photos | `public/images/products/*.svg` | Add a `.jpg` per product, update `image` in `lib/products.ts` |
| About image | `public/images/about.svg` | Same as above, `app/about/page.tsx` |
| Products, prices, lengths | `lib/products.ts` | Edit the array |
| Reviews (sample) | `lib/reviews.ts` | Keep the "Sample reviews" label while they're invented |
| AI register | `lib/aiAssets.ts` | Update as assets are replaced; it feeds `/ai-credits` |

## Contact form

`app/api/contact/route.ts` validates the form and emails it with [Resend](https://resend.com).

1. Create a Resend API key.
2. In Vercel → Project → Settings → Environment Variables add `RESEND_API_KEY`, `CONTACT_TO` (the inbox to receive messages) and optionally `CONTACT_FROM`.
3. Without a verified domain, Resend's `onboarding@resend.dev` sender only delivers to the Resend account owner's email, so `CONTACT_TO` must be that address.

In `npm run dev` with no key, submissions are logged to the terminal and the page says so. In production with no key, the form shows a "not configured" error, so set the key before submitting the link.

## Checkout

Demo only: no payment provider is connected and the page says so. To upgrade to Stripe test mode later, add a server route that creates a Checkout Session with a `sk_test_` key and redirect to it.

## Deploy (after tutor sign-off)

1. Push to GitHub, import the repo in Vercel (framework auto-detected).
2. Add the contact env vars above.
3. Settings → Deployment Protection: turn **off** Vercel Authentication for production so the link opens for anyone.
4. Open the production URL in a private window and test every page, the bag, checkout and the form.
