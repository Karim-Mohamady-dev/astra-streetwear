# ASTRA — Premium Streetwear

A premium streetwear (hoodie) store rebuilt as an original implementation from a
design-demo reel: white/ivory background, black lines, a horizontal rail of hoodies
that slides as you scroll, every piece **$199**.

## Features

- **Hand Rail Pro** — a 300vh sticky section: 5 hoodies (green, black, light grey,
  beige/cream, dark green) hang from a rail and slide horizontally with scroll
  progress, with a subtle 3D tilt on hover. Bottom-left shows the focused piece's
  name + price; bottom-right the craft line "Crafted in heavyweight fleece. Cut
  oversized. Made to last." with a "Shop the Collection →" link. Hint: "Hover a
  piece — click to look closer".
- **Quick view** — click any piece: bigger visual, colour selector (recolours the
  hoodie live), size selector (S/M/L/XL for apparel, EU 40–46 for shoes), add to bag.
- **Shop the Collection** — 8 hoodies/sweatshirts, all $199, with type filter,
  colour filter and live search (also driven from the nav search icon).
- **Shoe Atelier** — 3 runners with quick view and add to bag.
- **Cart drawer** — quantities, subtotal, validated demo checkout (name/email/address)
  with a demo order confirmation (`ASTR-XXXXXX`). Cart, language and demo account
  persist in localStorage.
- **Demo account** — sign in with name/email (stored locally), sign out.
- **Newsletter** — validated email signup with success state.
- Bilingual EN/AR toggle with full RTL; language preference saved.
- All visuals are CSS/SVG only — no external photos or images.

## Branding note

The brand is **ASTRA** (the framework name from the reel's caption). No Nike logo
or wordmark appears anywhere, the nav uses "Orbit" (not "Nike Orbit"), and hoodie
prints are neutral graphics (ASTRA / ORBIT / numbers). The slogan printed on one
hoodie in the reel was deliberately not reproduced.

## Honest note

**Reel-frame-only build.** Only the reel's frames/caption were visible — the reel
was not watchable in full behind Facebook's login wall — so this is a faithful
original implementation of what the video shows (nav, hero line, rail of $199
hoodies, craft line, scroll-driven motion), not a frame-by-frame copy.

## Demo disclaimer

All products, prices and orders are for demonstration only. No real orders are
taken and no payment is processed.

## Run

```bash
npm run build   # tsc + vite build
npm run dev     # local dev server
```
