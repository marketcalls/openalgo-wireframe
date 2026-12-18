# /pnl-tracker

- Route: `/pnl-tracker`
- Page file: `frontend/src/pages/PnLTracker.tsx`
- Layout: Layout (the app shell)
- Family: books-a. Brief: [books-a.md](../../docs/briefs/books-a.md), section 4.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `a11G` PnL Tracker / desktop / Live dark ([picture](../../exports/boards/desktop/a11G.webp))
- `a13M` PnL Tracker / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a13M.webp))

**Live light**

- `a11I` PnL Tracker / desktop / Live light ([picture](../../exports/boards/desktop/a11I.webp))
- `a13N` PnL Tracker / desktop / Live light / Error toast ([picture](../../exports/boards/desktop/a13N.webp))

**Analyzer**

- `a11J` PnL Tracker / desktop / Analyzer ([picture](../../exports/boards/desktop/a11J.webp))
- `a13O` PnL Tracker / desktop / Analyzer / Empty, no trades yet ([picture](../../exports/boards/desktop/a13O.webp))

### Tablet

**Live dark**

- `a3OJ` PnL Tracker / tablet / Live dark ([picture](../../exports/boards/tablet/a3OJ.webp))
- `a3Q9` PnL Tracker / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a3Q9.webp))

**Live light**

- `a3PJ` PnL Tracker / tablet / Live light ([picture](../../exports/boards/tablet/a3PJ.webp))
- `a3QB` PnL Tracker / tablet / Live light / Error toast ([picture](../../exports/boards/tablet/a3QB.webp))

**Analyzer**

- `a3PL` PnL Tracker / tablet / Analyzer ([picture](../../exports/boards/tablet/a3PL.webp))
- `a3QD` PnL Tracker / tablet / Analyzer / Empty, no trades yet ([picture](../../exports/boards/tablet/a3QD.webp))

### Phone

**Live dark**

- `a3OL` PnL Tracker / phone / Live dark ([picture](../../exports/boards/phone/a3OL.webp))
- `a3SL` PnL Tracker / phone / Live dark / Loading ([picture](../../exports/boards/phone/a3SL.webp))

**Live light**

- `a3R5` PnL Tracker / phone / Live light ([picture](../../exports/boards/phone/a3R5.webp))
- `a3SN` PnL Tracker / phone / Live light / Error toast ([picture](../../exports/boards/phone/a3SN.webp))

**Analyzer**

- `a3RH` PnL Tracker / phone / Analyzer ([picture](../../exports/boards/phone/a3RH.webp))
- `a3SP` PnL Tracker / phone / Analyzer / Empty, no trades yet ([picture](../../exports/boards/phone/a3SP.webp))

## Paper components

- Page: Ca6H PagePnlTracker
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca29 SectionPanel.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: The page formats money through `makeFormatCurrency(user.broker)` (`:114`): USD in `en-US` for `deltaexchange`, INR otherwise; that formatter also labels the chart's price scale and the drawdown line. Everything else is Indian-only: the percent uses the fixed 1,00,000 reference for every broker; the time axis is IST; the server starts the curve at 09:15 IST (`pnltracker.py:353`, `:962-983`) and dates the day in IST.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Holdings is hidden for crypto brokers (HoldingsRoute sends them to /dashboard).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `authStore`, `themeStore`
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/PnLTracker.test.tsx`
