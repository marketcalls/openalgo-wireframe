# /ivsmile

- Route: `/ivsmile`
- Page file: `frontend/src/pages/IVSmile.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 6.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `b31U` IV Smile / desktop / Live dark ([picture](../../exports/boards/desktop/b31U.webp))
- `a343` IV Smile / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a343.webp))
- `a390` IV Smile / desktop / Live dark / Hover ([picture](../../exports/boards/desktop/a390.webp))

**Live light**

- `b31Z` IV Smile / desktop / Live light ([picture](../../exports/boards/desktop/b31Z.webp))
- `a34B` IV Smile / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a34B.webp))
- `a397` IV Smile / desktop / Live light / Loading ([picture](../../exports/boards/desktop/a397.webp))

**Analyzer**

- `b321` IV Smile / desktop / Analyzer ([picture](../../exports/boards/desktop/b321.webp))
- `a34J` IV Smile / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a34J.webp))

### Tablet

**Live dark**

- `a3AE` IV Smile / tablet / Live dark ([picture](../../exports/boards/tablet/a3AE.webp))
- `a429` IV Smile / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a429.webp))
- `a461` IV Smile / tablet / Live dark / Hover ([picture](../../exports/boards/tablet/a461.webp))

**Live light**

- `a3AG` IV Smile / tablet / Live light ([picture](../../exports/boards/tablet/a3AG.webp))
- `a42C` IV Smile / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a42C.webp))
- `a464` IV Smile / tablet / Live light / Loading ([picture](../../exports/boards/tablet/a464.webp))

**Analyzer**

- `a3AI` IV Smile / tablet / Analyzer ([picture](../../exports/boards/tablet/a3AI.webp))
- `a42F` IV Smile / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a42F.webp))

### Phone

**Live dark**

- `a42I` IV Smile / phone / Live dark ([picture](../../exports/boards/phone/a42I.webp))
- `a42R` IV Smile / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a42R.webp))
- `a47P` IV Smile / phone / Live dark / Hover ([picture](../../exports/boards/phone/a47P.webp))

**Live light**

- `a42L` IV Smile / phone / Live light ([picture](../../exports/boards/phone/a42L.webp))
- `a42U` IV Smile / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a42U.webp))
- `a47S` IV Smile / phone / Live light / Loading ([picture](../../exports/boards/phone/a47S.webp))

**Analyzer**

- `a42O` IV Smile / phone / Analyzer ([picture](../../exports/boards/phone/a42O.webp))
- `a42X` IV Smile / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a42X.webp))

## Paper components

- Page: CbCE PageIvSmile
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca29 SectionPanel.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaCN IvSmilePlot, Cc86 ToolControlBand, Cc8K SeriesLegendItem, Cc8M ToolTable, Cc96 ToolStatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO through the hook; the chain service handles it. No wording changes; grouping per D4.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/iv-smile`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
