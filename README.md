# LawStack.co

Static site and digital-product store for new solo and small-firm lawyers.

Visual system: see [DESIGN.md](DESIGN.md). Design guidance is adapted from OpenDesign’s Editorial package (Apache-2.0); see [NOTICE](NOTICE).

LawStack is the do-it-yourself operating system for solos and firms of up to 5 attorneys, from 3L to a $1M practice. One-time downloads. No coaching contract. No monthly fee.

This repository replaced an earlier site on `main` with one normal commit. The old files are still in git history if you need to roll back.

## Deploy for free on Cloudflare Pages

1. Open [Cloudflare Pages](https://pages.cloudflare.com/) and create a project from this GitHub repository.
2. Use these build settings:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
   - Node.js version: `22` (set environment variable `NODE_VERSION` to `22` if the build image is older)
3. Deploy. Pages will give you a `*.pages.dev` URL.
4. Later, add the custom domain `lawstack.co` in the Pages project. Canonical URLs, the sitemap, and Open Graph tags already use `https://lawstack.co`.
5. After the custom domain is live, submit `https://lawstack.co/sitemap.xml` in Google Search Console.

No paid add-on is required for this static site. Checkout uses live Stripe Payment Links.

Local commands:

```bash
npm install
npm run dev
npm run build
npm run check:links
```

## Where every placeholder lives

| What | File | What to change |
| --- | --- | --- |
| Stripe checkout URLs | `src/config/checkout.ts` | Live Stripe Payment Links. Leave unused links in Stripe; do not delete them there. |
| Store prices | `src/config/pricing.ts` | Product, bundle, Full Stack, and order-bump prices. |
| Affiliate URLs | `src/config/affiliates.ts` | Paste `affiliateUrl` and set `approved: true` after a program accepts the site. |
| Updates / contact | `src/config/newsletter.ts` | There is no mailing list. The updates page asks visitors to email `team@lawstack.co`. |
| GA4 measurement ID | `src/config/analytics.ts` | Fill `ga4MeasurementId`. Empty means Google Analytics does not load. |
| Cloudflare Web Analytics token | `src/config/analytics.ts` | Fill `cloudflareWebAnalyticsToken`. Empty means that beacon does not load. |
| Google Search Console | `src/config/analytics.ts` | Fill `googleSiteVerification` with the HTML-tag content value. |
| Turnstile | `src/config/turnstile.ts` | Off by default. Public site key placeholder is `PLACEHOLDER`. Never commit the secret key. |
| Security contact | `public/.well-known/security.txt` | Replace `team@lawstack.co`. |
| Public contact / refunds | `src/pages/privacy.astro`, `src/pages/refunds.astro` | Contact is `team@lawstack.co`. Refunds are a 7-day money-back guarantee. |
| Security headers | `public/_headers` | Tighten or widen only when you add a third-party script or form host. |
| Vendor prices | `src/data/vendors.ts` and the guide Markdown files | Recheck dated prices. Quote-only rows stay marked unverified until a public price exists. |

## Content-Security-Policy when you turn services on

The current policy only allows this site. After you fill an analytics ID, add the matching hosts to `script-src`, `connect-src`, and `img-src` in `public/_headers`:

- GA4: `https://www.googletagmanager.com` and `https://www.google-analytics.com` (and `https://analytics.google.com` if reports require it)
- Cloudflare Web Analytics: `https://static.cloudflareinsights.com` and `https://cloudflareinsights.com`
- Turnstile: `https://challenges.cloudflare.com` in `script-src` and `frame-src`

If you leave the policy unchanged, the browser will block those scripts.

## Owner checklist

- [ ] Connect `lawstack.co` on Cloudflare Pages
- [x] Contact email set to `team@lawstack.co` in `security.txt`, privacy, and refunds
- [x] Confirm the refund window and contact path before sales open
- [x] Create Stripe products and paste checkout URLs, then set checkout `live: true`
- [x] Newsletter form replaced with email contact until a provider exists
- [ ] Apply to affiliate programs you want, then paste approved URLs
- [ ] Recheck vendor prices, especially quote-only rows
- [ ] Add a GA4 ID and/or Cloudflare Web Analytics token if you want analytics
- [ ] Add the Search Console verification value and submit the sitemap
- [ ] Turn on Turnstile only after a form backend or provider can verify it
- [ ] Update `_headers` if you enable any third-party script or form host
- [ ] Read the disclaimer, privacy, terms, refunds, and affiliate pages once more before launch

## What this site already includes

- Security headers for Cloudflare Pages and Netlify
- Canonical URLs, Open Graph, Twitter cards, JSON-LD, sitemap, robots.txt, and a 404 page
- `llms.txt` and `llms-full.txt`, plus robots rules that allow major AI crawlers
- Analytics and Search Console placeholders that load nothing while empty
- Favicon set, web manifest, and a guides RSS feed
- Site-wide “not legal advice / no attorney-client relationship” language
- Privacy, terms, refunds, and affiliate disclosure pages

Checkout uses live Stripe Payment Links (no secrets in this repository). GA4 (`G-7684XHBVTX`) and Cloudflare Web Analytics are active.
