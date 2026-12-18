# /gex

- Route: `/gex`
- Page file: `frontend/src/pages/GEXDashboard.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 4.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c1YD` GEX Dashboard / desktop / Live dark ([picture](../../exports/boards/desktop/c1YD.webp))
- `c1YI` GEX Dashboard / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1YI.webp))

**Live light**

- `c1YG` GEX Dashboard / desktop / Live light ([picture](../../exports/boards/desktop/c1YG.webp))
- `c1YJ` GEX Dashboard / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1YJ.webp))

**Analyzer**

- `c1YH` GEX Dashboard / desktop / Analyzer ([picture](../../exports/boards/desktop/c1YH.webp))
- `a3FM` GEX Dashboard / desktop / Analyzer / Auto on ([picture](../../exports/boards/desktop/a3FM.webp))
- `c1YL` GEX Dashboard / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1YL.webp))

### Tablet

**Live dark**

- `a39E` GEX Dashboard / tablet / Live dark ([picture](../../exports/boards/tablet/a39E.webp))
- `a3YH` GEX Dashboard / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3YH.webp))

**Live light**

- `a39P` GEX Dashboard / tablet / Live light ([picture](../../exports/boards/tablet/a39P.webp))
- `a3YK` GEX Dashboard / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3YK.webp))

**Analyzer**

- `a39R` GEX Dashboard / tablet / Analyzer ([picture](../../exports/boards/tablet/a39R.webp))
- `a477` GEX Dashboard / tablet / Analyzer / Auto on ([picture](../../exports/boards/tablet/a477.webp))
- `a3YN` GEX Dashboard / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3YN.webp))

### Phone

**Live dark**

- `a3YC` GEX Dashboard / phone / Live dark ([picture](../../exports/boards/phone/a3YC.webp))
- `a3YX` GEX Dashboard / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3YX.webp))

**Live light**

- `a3YR` GEX Dashboard / phone / Live light ([picture](../../exports/boards/phone/a3YR.webp))
- `a3Z0` GEX Dashboard / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3Z0.webp))

**Analyzer**

- `a3YU` GEX Dashboard / phone / Analyzer ([picture](../../exports/boards/phone/a3YU.webp))
- `a48P` GEX Dashboard / phone / Analyzer / Auto on ([picture](../../exports/boards/phone/a48P.webp))
- `a3Z3` GEX Dashboard / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3Z3.webp))

## Paper components

- Page: Cc98 PageGexDashboard
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc86 ToolControlBand, Cc8K SeriesLegendItem, Cc8M ToolTable, Cc96 ToolStatStrip, Cc97 GexBars.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 93. GEX on crypto rounds tiny values: the Top Net GEX Strikes round to 0 / +0 / +1; fixing the precision is a data change.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO through the hook; the chain service handles it. Changes on the crypto row: "Lot Size: 1".
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/gex`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
