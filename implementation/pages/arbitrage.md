# /arbitrage

- Route: `/arbitrage`
- Page file: `frontend/src/pages/Arbitrage.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 8.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `b32B` Arbitrage / desktop / Live dark ([picture](../../exports/boards/desktop/b32B.webp))
- `a3A1` Arbitrage / desktop / Live dark / REST fallback ([picture](../../exports/boards/desktop/a3A1.webp))
- `a39M` Arbitrage / desktop / Live dark / Trade dialog ([picture](../../exports/boards/desktop/a39M.webp))

**Live light**

- `b32D` Arbitrage / desktop / Live light ([picture](../../exports/boards/desktop/b32D.webp))
- `a39Y` Arbitrage / desktop / Live light / Limit price missing ([picture](../../exports/boards/desktop/a39Y.webp))
- `a3A4` Arbitrage / desktop / Live light / No pairs match ([picture](../../exports/boards/desktop/a3A4.webp))

**Analyzer**

- `a32J` Arbitrage / desktop / Analyzer ([picture](../../exports/boards/desktop/a32J.webp))
- `a39S` Arbitrage / desktop / Analyzer / Spread order placed ([picture](../../exports/boards/desktop/a39S.webp))
- `a3A7` Arbitrage / desktop / Analyzer / Universe error ([picture](../../exports/boards/desktop/a3A7.webp))

### Tablet

**Live dark**

- `a454` Arbitrage / tablet / Live dark ([picture](../../exports/boards/tablet/a454.webp))
- `a46P` Arbitrage / tablet / Live dark / REST fallback ([picture](../../exports/boards/tablet/a46P.webp))
- `a46D` Arbitrage / tablet / Live dark / Trade dialog ([picture](../../exports/boards/tablet/a46D.webp))

**Live light**

- `a457` Arbitrage / tablet / Live light ([picture](../../exports/boards/tablet/a457.webp))
- `a46M` Arbitrage / tablet / Live light / Limit price missing ([picture](../../exports/boards/tablet/a46M.webp))
- `a46S` Arbitrage / tablet / Live light / No pairs match ([picture](../../exports/boards/tablet/a46S.webp))

**Analyzer**

- `a45A` Arbitrage / tablet / Analyzer ([picture](../../exports/boards/tablet/a45A.webp))
- `a46J` Arbitrage / tablet / Analyzer / Spread order placed ([picture](../../exports/boards/tablet/a46J.webp))
- `a46V` Arbitrage / tablet / Analyzer / Universe error ([picture](../../exports/boards/tablet/a46V.webp))

### Phone

**Live dark**

- `a45D` Arbitrage / phone / Live dark ([picture](../../exports/boards/phone/a45D.webp))
- `a487` Arbitrage / phone / Live dark / REST fallback ([picture](../../exports/boards/phone/a487.webp))
- `a46G` Arbitrage / phone / Live dark / Trade dialog ([picture](../../exports/boards/phone/a46G.webp))

**Live light**

- `a45G` Arbitrage / phone / Live light ([picture](../../exports/boards/phone/a45G.webp))
- `a484` Arbitrage / phone / Live light / Limit price missing ([picture](../../exports/boards/phone/a484.webp))
- `a48A` Arbitrage / phone / Live light / No pairs match ([picture](../../exports/boards/phone/a48A.webp))

**Analyzer**

- `a45J` Arbitrage / phone / Analyzer ([picture](../../exports/boards/phone/a45J.webp))
- `a481` Arbitrage / phone / Analyzer / Spread order placed ([picture](../../exports/boards/phone/a481.webp))
- `a48D` Arbitrage / phone / Analyzer / Universe error ([picture](../../exports/boards/phone/a48D.webp))

## Paper components

- Page: CbCH PageArbitrage
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca15 Dialog, Ca1E Input, Ca1G SelectTrigger, Ca1K Switch, Ca29 SectionPanel.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD6 ToolSheet, Cc8M ToolTable.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.
- 66. Arbitrage Trade sentence: set the figures in "Executable net 450.50 · 1.73% of near mid" as mono runs inside the sentence. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only (0.8). No crypto row.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the market data context (MarketDataContext)
- the market data manager (MarketDataManager)
- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/arbitrage`, `api/trading`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
