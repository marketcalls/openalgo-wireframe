# /faq

- Route: `/faq`
- Page file: `frontend/src/pages/Faq.tsx`
- Layout: none (public route)
- Family: public-site. Brief: [public-site.md](../../docs/briefs/public-site.md), section 2.
- Boards: 13 (desktop 4, tablet 4, phone 5)

## Boards

### Desktop

**Live dark**

- `aTV` FAQ / desktop / Live dark ([picture](../../exports/boards/desktop/aTV.webp))
- `aWC` FAQ / desktop / Live dark / Answer open ([picture](../../exports/boards/desktop/aWC.webp))

**Live light**

- `aUC` FAQ / desktop / Live light ([picture](../../exports/boards/desktop/aUC.webp))

**Analyzer**

- `aUD` FAQ / desktop / Analyzer ([picture](../../exports/boards/desktop/aUD.webp))

### Tablet

**Live dark**

- `a17K` FAQ / tablet / Live dark ([picture](../../exports/boards/tablet/a17K.webp))
- `a19G` FAQ / tablet / Live dark / Answer open ([picture](../../exports/boards/tablet/a19G.webp))

**Live light**

- `a17L` FAQ / tablet / Live light ([picture](../../exports/boards/tablet/a17L.webp))

**Analyzer**

- `a17M` FAQ / tablet / Analyzer ([picture](../../exports/boards/tablet/a17M.webp))

### Phone

**Live dark**

- `a18S` FAQ / phone / Live dark ([picture](../../exports/boards/phone/a18S.webp))

**Live light**

- `a18T` FAQ / phone / Live light ([picture](../../exports/boards/phone/a18T.webp))
- `a197` FAQ / phone / Live light / Answer open ([picture](../../exports/boards/phone/a197.webp))

**Analyzer**

- `a18U` FAQ / phone / Analyzer ([picture](../../exports/boards/phone/a18U.webp))
- `a198` FAQ / phone / Analyzer / Menu open ([picture](../../exports/boards/phone/a198.webp))

## Paper components

- Page: Ca5K PageFaq
- Shell: No app shell: PublicHeader Ca59 and PublicFooter Ca5A, with PublicMenuSheet Ca6Q on phone.
- Family parts: Ca59 PublicHeader, Ca5A PublicFooter, Ca6Q PublicMenuSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 8. Nano Banana placeholder images: they stay in Paper as placeholders, and the build ships no generated images. Lands: Code only.
- 20. Live light: raised and canvas are almost the same colour: leave the tokens alone. Lands: Paper: library fix pass.
- 45. PublicFooter Ca5A: drop the pipe, as the source does, and pass `ground='canvas'` to both tags. Lands: Paper: library fix pass.
- 69. Phone header wordmark: follow the source: the mark only below 640. Lands: Paper: page fix.
- 70. Accent on the current header link: keep it; the accent marks the current thing. Lands: No change.
- 71. Analyzer theme button: draw it disabled at 50%. Lands: No change.
- 73. Broker counts and plugin version in the copy: FAQ: CoinDCX decision 5 already approved adding CoinDCX and the right count; Download: its broker count and the Chrome Plugin version follow the docs; Text only. Lands: Code only.
- 105. A new page opens at its top: following a link from far down the home page opens the FAQ at its top. Lands: Code only.
- 108. One licensing question: Licensing & Usage keeps How is OpenAlgo licensed?, whose answer links to openalgo.in/licensing, and Can I use OpenAlgo with AI agents? Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Does not handle crypto (0.2). Copy mentions Delta Exchange and Indian specifics as fixed text; keep verbatim.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- The answer to "Which brokers are supported?" adds CoinDCX, the right count and "Delta Exchange and CoinDCX are crypto exchanges" (CoinDCX decision 5 in WORDS-BY-MARKET.md, text only).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `themeStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
