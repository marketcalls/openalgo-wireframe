# /straddle

- Route: `/straddle`
- Page file: `frontend/src/pages/StraddleChart.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 1.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c1W9` Straddle Chart / desktop / Live dark ([picture](../../exports/boards/desktop/c1W9.webp))
- `c1WI` Straddle Chart / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1WI.webp))
- `a3ER` Straddle Chart / desktop / Live dark / Spot and Synthetic Fut on ([picture](../../exports/boards/desktop/a3ER.webp))

**Live light**

- `c1WC` Straddle Chart / desktop / Live light ([picture](../../exports/boards/desktop/c1WC.webp))
- `c1WJ` Straddle Chart / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1WJ.webp))

**Analyzer**

- `c1WD` Straddle Chart / desktop / Analyzer ([picture](../../exports/boards/desktop/c1WD.webp))
- `c1WK` Straddle Chart / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1WK.webp))

### Tablet

**Live dark**

- `a387` Straddle Chart / tablet / Live dark ([picture](../../exports/boards/tablet/a387.webp))
- `a3WA` Straddle Chart / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3WA.webp))
- `a46Y` Straddle Chart / tablet / Live dark / Spot and Synthetic Fut on ([picture](../../exports/boards/tablet/a46Y.webp))

**Live light**

- `a389` Straddle Chart / tablet / Live light ([picture](../../exports/boards/tablet/a389.webp))
- `a3WD` Straddle Chart / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3WD.webp))

**Analyzer**

- `a38C` Straddle Chart / tablet / Analyzer ([picture](../../exports/boards/tablet/a38C.webp))
- `a3WG` Straddle Chart / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3WG.webp))

### Phone

**Live dark**

- `a3VP` Straddle Chart / phone / Live dark ([picture](../../exports/boards/phone/a3VP.webp))
- `a3VY` Straddle Chart / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3VY.webp))
- `a48G` Straddle Chart / phone / Live dark / Spot and Synthetic Fut on ([picture](../../exports/boards/phone/a48G.webp))

**Live light**

- `a3VS` Straddle Chart / phone / Live light ([picture](../../exports/boards/phone/a3VS.webp))
- `a3W1` Straddle Chart / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3W1.webp))

**Analyzer**

- `a3VV` Straddle Chart / phone / Analyzer ([picture](../../exports/boards/phone/a3VV.webp))
- `a3W4` Straddle Chart / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3W4.webp))

## Paper components

- Page: Cc8T PageStraddleChart
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca30 StatStrip.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD6 ToolSheet, Cc86 ToolControlBand, Cc8K SeriesLegendItem, Cc8Q StraddlePlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO is offered through the shared hook (0.8). For BTC the service reads `BTCUSDFUT` as the underlying (services/straddle_chart_service.py:142-145) and builds crypto option symbols (:236).
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/oi-profile`, `api/straddle-chart`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/StraddleChart.test.tsx`
