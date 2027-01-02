# LawStack.co

Static site and digital-product store for new solo and small-firm lawyers.

LawStack is the do-it-yourself operating system for solos and firms of up to 5 attorneys, from 3L to a $1M practice. One-time downloads. No coaching contract. No monthly fee.

This repository replaced an earlier site on `main` with one normal commit. The old files are still in git history if you need to roll back.

Design system: kami (printed paper, serif, ink blue). See `DESIGN.md` and `src/styles/tokens.css`.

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
| Updates / contact | `src/config/newsletter.ts` | Contact stays on `team@lawstack.co`. The free checklist signup is `/free-checklist/`. |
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
- Meta Pixel: already listed in `public/_headers` (`https://connect.facebook.net` and `https://www.facebook.com`). Inline scripts stay blocked.

If you leave the policy unchanged, the browser will block those scripts.

## Owner checklist

- [ ] Connect `lawstack.co` on Cloudflare Pages
- [x] Contact email set to `team@lawstack.co` in `security.txt`, privacy, and refunds
- [x] Confirm the refund window and contact path before sales open
- [x] Create Stripe products and paste checkout URLs, then set checkout `live: true`
- [x] Free checklist signup stores emails in Workers KV; contact stays on email
- [ ] Apply to affiliate programs you want, then paste approved URLs
- [ ] Recheck vendor prices, especially quote-only rows
- [ ] Add a GA4 ID and/or Cloudflare Web Analytics token if you want analytics
- [ ] Add the Search Console verification value and submit the sitemap
- [ ] Turn on Turnstile only after a form backend or provider can verify it
- [ ] Update `_headers` if you enable any third-party script or form host
- [ ] Set Meta Pages env vars if you want advertising measurement (see below). Leave them unset to keep tracking off.
- [ ] Read the disclaimer, privacy, terms, refunds, and affiliate pages once more before launch
- [ ] Export checklist signups from KV when you want to send updates (see below). There is still no third-party email service.

## UTM naming convention

Use lowercase UTM values. Do not put spaces in a UTM value.

| Parameter | Use | Examples |
| --- | --- | --- |
| `utm_source` | Where the click came from | `x`, `google`, `newsletter`, `linkedin` |
| `utm_medium` | The channel type | `social`, `cpc`, `email`, `organic` |
| `utm_campaign` | The campaign or launch | `full-stack-launch`, `90-day-checklist` |
| `utm_content` | Optional creative or placement | `hero-cta`, `faq` |

Example: `https://lawstack.co/store/full-stack/?utm_source=x&utm_medium=social&utm_campaign=full-stack-launch`

Keep a note of each campaign name so later reports can be compared.

## What this site already includes

- Security headers for Cloudflare Pages and Netlify
- Canonical URLs, Open Graph, Twitter cards, JSON-LD, sitemap, robots.txt, and a 404 page
- `llms.txt` and `llms-full.txt`, plus robots rules that allow major AI crawlers
- Analytics and Search Console placeholders that load nothing while empty
- Favicon set, web manifest, and a guides RSS feed
- Site-wide “not legal advice / no attorney-client relationship” language
- Privacy, terms, refunds, and affiliate disclosure pages

Checkout uses live Stripe Payment Links (no secrets in this repository). GA4 (`G-7684XHBVTX`) and Cloudflare Web Analytics are active.

LawStack is published and operated by PepDek LLC.

## Free checklist signup

`/free-checklist/` offers a one-page Solo Firm Launch Checklist sample. The form posts to `/api/subscribe`. That Pages Function checks same-origin, a honeypot field, email format, a required consent box, and a per-IP-hash rate limit, then stores the record in the existing `DOWNLOADS` KV namespace.

Stored fields: email, consent text, timestamp, source page, and UTM parameters. Keys use the prefix `subscriber:`. Rate-limit keys use `ratelimit:subscribe:`.

The download is shown on the page immediately. No third-party email service is used.

KV namespace: `lawstack-downloads` (`4cf9906a362a41d28457dfdab77c275b`), bound as `DOWNLOADS`.

Export later with Wrangler (admin-free, from a machine that can log in to this Cloudflare account):

```bash
npx wrangler kv key list --namespace-id 4cf9906a362a41d28457dfdab77c275b --prefix subscriber: --remote
npx wrangler kv key get --namespace-id 4cf9906a362a41d28457dfdab77c275b "subscriber:person@example.com" --remote
```

To delete a signup after someone emails `team@lawstack.co`:

```bash
npx wrangler kv key delete --namespace-id 4cf9906a362a41d28457dfdab77c275b "subscriber:person@example.com" --remote
```

## Agent links ("For your agent")

Every paid order gets a private link, `/agent/k/<key>`, that serves text versions of the kits in that order. The order page puts the link inside the script from `src/data/agent.ts`.

- Kit text lives in the `DOWNLOADS` KV namespace as `text:<product-id>`. Never commit it, because this repo is public. When a kit's ZIP changes, update its `text:` key too.
- Links are stored as `agent:<key>` and last one year.
- To shut a link off after a refund, set that key's value to `{"slug":"...","created":0,"revoked":true}`. Deleting it is not enough: opening the order page again within 30 days would bring it back.

## Meta Pixel and Conversions API

Tracking stays fully off unless both `META_PIXEL_ID` and `META_CAPI_ACCESS_TOKEN` are set in Cloudflare Pages. The site builds and sells with those variables unset.

Set these in the Pages project (Production, and Preview only if you want a preview test):

| Variable | Secret? | Purpose |
| --- | --- | --- |
| `META_PIXEL_ID` | No. Served by `/api/meta-config`. | Public pixel ID. |
| `META_CAPI_ACCESS_TOKEN` | Yes. Never commit it. | Conversions API token. |
| `META_TEST_EVENT_CODE` | Optional | Meta test-event code. |
| `META_GRAPH_API_VERSION` | Optional | Defaults to `v21.0`. |

The browser loads `/meta-pixel.js` from the layout. The pixel itself loads only on `lawstack.co`, only after Accept, and never on `/agent/`, `/download`, or `/api` routes. Decline and Global Privacy Control keep it off. Footer **Privacy choices** reopens the banner.

On Accept, the browser posts `/api/meta-checkout`. That stores consent, `_fbc`, `_fbp`, user agent, and UTMs in `DOWNLOADS` under `meta:checkout:<id>` for 30 days, then adds `client_reference_id=<id>` to live Stripe Payment Links.

`/thank-you/` strips `session_id` from the visible URL before the pixel can load, keeps the ID in memory, and shows a saveable link. Browser Purchase fires only after `/api/order` confirms a paid order. The event ID is SHA-256 of `lawstack.meta.purchase:` plus the session ID.

The Stripe webhook still verifies the signature and saves the paid order first. After that it may send a Conversions API Purchase with the same event ID, hashed lowercase email, stored cookies, and user agent, but only when a consent record exists. Failures are caught and timed out. They never block downloads. Old orders are not backfilled. Tokens, emails, and session IDs are not written to logs.

A per-order marker `meta:purchase:<session id>` stops duplicate server sends.
