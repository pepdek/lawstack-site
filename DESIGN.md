# LawStack design record

Chosen system: **kami** (printed paper, serif, ink blue), from the Open Design catalog.

LawStack sells documents. The parchment canvas, serif type, and single ink-blue accent are meant to feel like a well-printed legal packet, not a generic software landing page.

## Tokens

- Token file: `src/styles/tokens.css`
- Component CSS: `src/styles/global.css`
- Typeface: self-hosted Source Serif 4 (SIL Open Font License), with Charter / Georgia fallbacks. Charter is not on every device.
- Page background: parchment `#f5f4ed`
- Text: `#141413`
- Accent: ink blue `#1b365d`

## Web-store adaptations

kami is print-first. These changes keep the look and make a store usable:

- Body text is 16px, not kami’s 14px print body, so it stays readable on phones.
- Buttons and menu controls are at least 44px tall.
- Comparison tables stack into labeled rows below 720px so the right-hand column is not clipped.
- A print stylesheet hides navigation and keeps cards from breaking across pages.

## Signature

The homepage shows a short paper-like preview of a real store product (the 90-day launch checklist), with format and price, instead of a decorative illustration.

## License

kami package files are Apache 2.0 from nexu-io/open-design. Source Serif 4 is under the SIL Open Font License; see `public/fonts/OFL.txt`.

## Exhibit sticker layer (replaces the parchment and ink-blue colours above)

- Page `#fbfaf6`, text and accent ink `#161513`, brand yellow `#ffcc29`.
- Yellow is a fill, rule or frame. Never yellow text on a light ground.
- Headings: self-hosted Besley (SIL OFL). Body: Source Serif 4.
- Logo: `public/logo.svg`, Besley Black outlined.
