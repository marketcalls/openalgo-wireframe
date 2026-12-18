# /strategybuilder/portfolio

- Route: `/strategybuilder/portfolio`
- Page file: `frontend/src/pages/StrategyPortfolio.tsx`
- Layout: Layout (the app shell)
- Family: strategy-builder. Brief: [strategy-builder.md](../../docs/briefs/strategy-builder.md), section 2.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `c1ZF` Strategy Portfolio / desktop / Live dark ([picture](../../exports/boards/desktop/c1ZF.webp))
- `c21R` Strategy Portfolio / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/c21R.webp))

**Live light**

- `c1ZH` Strategy Portfolio / desktop / Live light ([picture](../../exports/boards/desktop/c1ZH.webp))
- `c21S` Strategy Portfolio / desktop / Live light / Delete strategy? ([picture](../../exports/boards/desktop/c21S.webp))
- `a61S` Strategy Portfolio / desktop / Live light / Expired leg ([picture](../../exports/boards/desktop/a61S.webp))
- `c21L` Strategy Portfolio / desktop / Live light / Simulation ([picture](../../exports/boards/desktop/c21L.webp))

**Analyzer**

- `c1ZJ` Strategy Portfolio / desktop / Analyzer ([picture](../../exports/boards/desktop/c1ZJ.webp))
- `c21M` Strategy Portfolio / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/c21M.webp))

### Tablet

**Live dark**

- `a3ZG` Strategy Portfolio / tablet / Live dark ([picture](../../exports/boards/tablet/a3ZG.webp))
- `a422` Strategy Portfolio / tablet / Live dark / Empty ([picture](../../exports/boards/tablet/a422.webp))

**Live light**

- `a3ZI` Strategy Portfolio / tablet / Live light ([picture](../../exports/boards/tablet/a3ZI.webp))
- `a424` Strategy Portfolio / tablet / Live light / Delete strategy? ([picture](../../exports/boards/tablet/a424.webp))
- `a61Y` Strategy Portfolio / tablet / Live light / Expired leg ([picture](../../exports/boards/tablet/a61Y.webp))
- `a41Y` Strategy Portfolio / tablet / Live light / Simulation ([picture](../../exports/boards/tablet/a41Y.webp))

**Analyzer**

- `a3ZK` Strategy Portfolio / tablet / Analyzer ([picture](../../exports/boards/tablet/a3ZK.webp))
- `a420` Strategy Portfolio / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a420.webp))

### Phone

**Live dark**

- `a3ZM` Strategy Portfolio / phone / Live dark ([picture](../../exports/boards/phone/a3ZM.webp))
- `a449` Strategy Portfolio / phone / Live dark / Empty ([picture](../../exports/boards/phone/a449.webp))

**Live light**

- `a40D` Strategy Portfolio / phone / Live light ([picture](../../exports/boards/phone/a40D.webp))
- `a44B` Strategy Portfolio / phone / Live light / Delete strategy? ([picture](../../exports/boards/phone/a44B.webp))
- `a624` Strategy Portfolio / phone / Live light / Expired leg ([picture](../../exports/boards/phone/a624.webp))
- `a445` Strategy Portfolio / phone / Live light / Simulation ([picture](../../exports/boards/phone/a445.webp))

**Analyzer**

- `a40H` Strategy Portfolio / phone / Analyzer ([picture](../../exports/boards/phone/a40H.webp))
- `a447` Strategy Portfolio / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a447.webp))

## Paper components

- Page: Cc9A PageStrategyPortfolio
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca17 EmptyState, Ca1D IconButton, Ca26 Stat, Ca2Z DataTable, CaV StatusPill.
- Shell parts named on the page components: Ca7J ToolsShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 21. Light-look dialog scrim: Raise the light scrim in the theme map, so dialogs separate from the page; keep the focus ring in accent, because keyboard users need it; the selected card keeps its accent too. Lands: Paper: library fix pass.
- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 40. EmptyState Ca17: a wider helper line, any Icon, and an action at 32 or 36 that can carry an icon. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: The portfolio page has no market branch. It never calls `makeFormatCurrency`.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- live market data (useMarketData)
- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/client`, `api/strategy-portfolio`
- every request, route, query key, store field, toast category, accessible role and name, and test id
