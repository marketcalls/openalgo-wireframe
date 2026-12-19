# /

- Route: `/`
- Page file: `frontend/src/pages/Home.tsx`
- Layout: none (public route)
- Family: public-site. Brief: [public-site.md](../../docs/briefs/public-site.md), section 1.
- Boards: 10 (desktop 3, tablet 3, phone 4)

## Boards

### Desktop

**Live dark**

- `aT4` Home / desktop / Live dark ([picture](../../exports/boards/desktop/aT4.webp))

**Live light**

- `aT6` Home / desktop / Live light ([picture](../../exports/boards/desktop/aT6.webp))

**Analyzer**

- `aT8` Home / desktop / Analyzer ([picture](../../exports/boards/desktop/aT8.webp))

### Tablet

**Live dark**

- `a16I` Home / tablet / Live dark ([picture](../../exports/boards/tablet/a16I.webp))

**Live light**

- `a16K` Home / tablet / Live light ([picture](../../exports/boards/tablet/a16K.webp))

**Analyzer**

- `a16L` Home / tablet / Analyzer ([picture](../../exports/boards/tablet/a16L.webp))

### Phone

**Live dark**

- `a18O` Home / phone / Live dark ([picture](../../exports/boards/phone/a18O.webp))
- `a196` Home / phone / Live dark / Menu open ([picture](../../exports/boards/phone/a196.webp))

**Live light**

- `a18Q` Home / phone / Live light ([picture](../../exports/boards/phone/a18Q.webp))

**Analyzer**

- `a18R` Home / phone / Analyzer ([picture](../../exports/boards/phone/a18R.webp))

## Paper components

- Page: Ca5E PageHome
- Shell: No app shell: PublicHeader Ca59 and PublicFooter Ca5A, with PublicMenuSheet Ca6Q on phone.
- Family parts: Ca59 PublicHeader, Ca5A PublicFooter, Ca6Q PublicMenuSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 8. Nano Banana placeholder images: they stay in Paper as placeholders, and the build ships no generated images. Lands: Code only.
- 20. Live light: raised and canvas are almost the same colour: leave the tokens alone. Lands: Paper: library fix pass.
- 45. PublicFooter Ca5A: drop the pipe, as the source does, and pass `ground='canvas'` to both tags. Lands: Paper: library fix pass.
- 69. Phone header wordmark: follow the source: the mark only below 640. Lands: Paper: page fix.
- 70. Accent on the current header link: keep it; the accent marks the current thing. Lands: No change.
- 71. Analyzer theme button: draw it disabled at 50%. Lands: No change.
- 72. Arrows on the AI tiles: drop the arrow. Lands: Paper: page fix.
- 103. Home page layout: main's centred sections, one after another (the hero alone, then Integrates With, the desks, AI), in the v3 look with the new wording; cards up to 1152 wide, the hero and Integrates With up to 896. Home is an exception to full width. Lands: Paper: page fix.
- 104. Integrates With: one panel with a row per group, the group at the left and its names as pills at the right, as on openalgo.in; stacked on a phone. Lands: Paper: page fix.
- 105. A new page opens at its top: a link or a redirect opens the next page at its top; back, forward, anchors and query-only changes keep their place. Lands: Code only.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Does not handle crypto (0.2). No currency, no figures, no exchange codes.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `themeStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
