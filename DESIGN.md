# LawStack design system

LawStack is a publication and a small store for solo attorneys and firms of up to five lawyers. The site should read like a calm, well-typeset journal made by people who understand small practices: pay once, no coaching contract, no invented proof.

This system adapts the **Editorial** package from [OpenDesign](https://github.com/nexu-io/open-design) (`design-systems/editorial`, Apache-2.0), with craft rules from OpenDesign’s `craft/` folder. Elegant was considered and set aside: its default palette leans on blue and violet accents that read as a generic product template. Editorial’s warm paper, serif display type, and reading measure fit a skeptical legal audience better.

LawStack keeps its forest accent rather than Editorial’s terracotta, so the store still feels like the same practice journal rather than a lifestyle magazine.

## Attribution

Design guidance and token structure are adapted from:

- OpenDesign, Apache License 2.0 — https://github.com/nexu-io/open-design
- Editorial design system package (`design-systems/editorial`)
- Craft references in `craft/` (typography, editorial hierarchy, color, anti-AI-slop, laws of UX, accessibility baseline, animation discipline)

OpenDesign craft files note a further adaptation from [refero_skill](https://github.com/referodesign/refero_skill) (MIT). No OpenDesign application code, fonts, or image assets are copied into this repository. Token values and layout rules were rewritten for LawStack.

## Visual theme

Warm paper, dark ink, one forest accent. Flat surfaces. Hairline rules. No gradients, no decorative blobs, no stock photography, no emoji icons.

The homepage is a journal front: a large serif headline, a short deck, then indexed lists. Product pages keep a quiet buy column. Guides use a narrow reading measure.

## Color

Neutrals carry 70–90% of the page. Forest is the only accent.

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#fbf7f0` | Page paper |
| `--surface` | `#fffdf8` | Cards, tables, buy box |
| `--surface-warm` | `#f1e6d6` | Table headers, quiet bands |
| `--fg` | `#1f1a16` | Body text |
| `--fg-2` | `#4b4038` | Secondary text |
| `--muted` | `#5c534c` | Meta, captions (AA on paper) |
| `--border` | `#cfc3b4` | Hairline rules |
| `--accent` | `#1d4a38` | Primary buttons, current nav, focus |
| `--accent-hover` | `#143528` | Hover on accent fills |
| `--accent-on` | `#f7f4ec` | Text on accent fills |
| `--danger` | `#7d2e2e` | Errors only |

Rules:

- Body text and muted text meet WCAG AA (4.5:1) on paper and surface.
- Links in running text use ink with an underline. Forest is reserved for the primary action and the current page.
- Do not introduce a second accent. Do not use Tailwind indigo or purple.
- Placeholder and unverified labels use a warm wash with ink text, not gold-on-gold.

## Typography

Two families, both local. No third-party font requests.

- **Display:** Georgia, `"Iowan Old Style"`, `"Palatino Linotype"`, Palatino, `"Times New Roman"`, serif
- **Body / UI:** `"Segoe UI"`, Candara, `"Gill Sans"`, `"Trebuchet MS"`, system-ui, sans-serif

Scale (1.25):

| Role | Size | Weight | Tracking | Leading |
| --- | --- | --- | --- | --- |
| Display / H1 | `clamp(2.15rem, 5vw, 3.35rem)` | 400 | `-0.02em` | 1.12 |
| H2 | `clamp(1.45rem, 2.4vw, 1.85rem)` | 400 | `-0.015em` | 1.2 |
| H3 | `1.2rem` | 600 | `0` | 1.3 |
| Deck / lede | `1.2rem` | 400 | `0` | 1.5 |
| Body | `1.0625rem` | 400 | `0` | 1.65 |
| Small | `0.9rem` | 400 | `0.01em` | 1.5 |
| Label / kicker | `0.75rem` | 600 | `0.08em` | 1.4 |

Rules:

- Display headlines stay regular weight. Hierarchy comes from size and space, not bold.
- ALL CAPS labels always use at least `0.06em` tracking.
- Guide and legal pages keep body copy to about 65 characters (`max-width: 65ch`).
- Do not justify text.
- Prices use tabular figures.

## Spacing and layout

8-point baseline: 4, 8, 12, 16, 24, 32, 48, 72, 96.

- Container: `min(70rem, calc(100% - 2rem))`
- Homepage sections alternate density: a tight index, then a more open comparison, then a catalog.
- Cards use a 4px radius, 1px border, no drop shadow.
- Notes, disclaimers, and affiliate notices use a top rule and a warm surface. They do not use a rounded card with a colored left border.
- Touch targets for buttons and the menu control are at least 44px tall.

## Components

- **Primary button:** forest fill, cream label, 4px radius. Hover darkens the fill.
- **Secondary button:** transparent fill, ink label, ink border.
- **Cards:** surface background, hairline border. Linked cards keep ink text.
- **Buy box:** surface panel with the price in display serif, the buy button, and the 7-day money-back guarantee note.
- **Tables:** warm header row, hairline rules, no zebra striping.
- **Header:** sticky paper bar, serif wordmark, text navigation. Current page is underlined.
- **Footer:** four columns on desktop, stacked on small screens, with the not-legal-advice note unchanged.

## Motion

Almost none. Color and border changes may take 150ms. No entrance animation, no parallax, no hover lift. `prefers-reduced-motion: reduce` turns off smooth scrolling and transitions.

## Voice

Plain, warm, specific. Write as a careful colleague, not a launch page.

- Keep every price, date, vendor comparison, refund term, and disclaimer fact.
- Do not invent testimonials, user counts, ratings, or performance claims.
- Do not name people who are not already on the site.
- Prefer “download the files” over “unlock your potential.”
- Product promises stay factual. SEO titles and meta descriptions stay as they are unless a fact itself changes.

## Anti-patterns

- Generic startup hero with a gradient and three feature icons
- Accent color on every link, badge, and border
- Bold serif headlines at billboard weight
- Fake social proof
- New third-party fonts, CDNs, or trackers
