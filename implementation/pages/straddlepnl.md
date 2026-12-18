# /straddlepnl

- Route: `/straddlepnl`
- Page file: `frontend/src/pages/CustomStraddle.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 2.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c1WR` Straddle PnL Simulator / desktop / Live dark ([picture](../../exports/boards/desktop/c1WR.webp))
- `c1WW` Straddle PnL Simulator / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1WW.webp))

**Live light**

- `c1WU` Straddle PnL Simulator / desktop / Live light ([picture](../../exports/boards/desktop/c1WU.webp))
- `c1WX` Straddle PnL Simulator / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1WX.webp))
- `a3F2` Straddle PnL Simulator / desktop / Live light / Simulating ([picture](../../exports/boards/desktop/a3F2.webp))

**Analyzer**

- `c1WV` Straddle PnL Simulator / desktop / Analyzer ([picture](../../exports/boards/desktop/c1WV.webp))
- `c1WY` Straddle PnL Simulator / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1WY.webp))

### Tablet

**Live dark**

- `a38H` Straddle PnL Simulator / tablet / Live dark ([picture](../../exports/boards/tablet/a38H.webp))
- `a3X5` Straddle PnL Simulator / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3X5.webp))

**Live light**

- `a38Y` Straddle PnL Simulator / tablet / Live light ([picture](../../exports/boards/tablet/a38Y.webp))
- `a3X8` Straddle PnL Simulator / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3X8.webp))
- `a471` Straddle PnL Simulator / tablet / Live light / Simulating ([picture](../../exports/boards/tablet/a471.webp))

**Analyzer**

- `a391` Straddle PnL Simulator / tablet / Analyzer ([picture](../../exports/boards/tablet/a391.webp))
- `a3XB` Straddle PnL Simulator / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3XB.webp))

### Phone

**Live dark**

- `a3WK` Straddle PnL Simulator / phone / Live dark ([picture](../../exports/boards/phone/a3WK.webp))
- `a3WW` Straddle PnL Simulator / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3WW.webp))

**Live light**

- `a3WQ` Straddle PnL Simulator / phone / Live light ([picture](../../exports/boards/phone/a3WQ.webp))
- `a3WZ` Straddle PnL Simulator / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3WZ.webp))
- `a48J` Straddle PnL Simulator / phone / Live light / Simulating ([picture](../../exports/boards/phone/a48J.webp))

**Analyzer**

- `a3WT` Straddle PnL Simulator / phone / Analyzer ([picture](../../exports/boards/phone/a3WT.webp))
- `a3X2` Straddle PnL Simulator / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3X2.webp))

## Paper components

- Page: Cc8W PageStraddlePnl
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca29 SectionPanel, Ca2Z DataTable, Ca30 StatStrip.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc8K SeriesLegendItem, Cc8Q StraddlePlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO is offered through the hook. The service uses the perpetual (services/custom_straddle_service.py:78-81) and crypto option symbols (:148-150).
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/custom-straddle`, `api/oi-profile`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/CustomStraddle.test.tsx`
