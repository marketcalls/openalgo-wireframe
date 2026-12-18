# /holdings

- Route: `/holdings`
- Page file: `frontend/src/pages/Holdings.tsx`
- Guard: `HoldingsRoute` in App.tsx stays as it is.
- Layout: Layout (the app shell)
- Family: books-a. Brief: [books-a.md](../../docs/briefs/books-a.md), section 3.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `a117` Investor Summary / desktop / Live dark ([picture](../../exports/boards/desktop/a117.webp))
- `a12D` Investor Summary / desktop / Live dark / Exit order ticket ([picture](../../exports/boards/desktop/a12D.webp))

**Live light**

- `a119` Investor Summary / desktop / Live light ([picture](../../exports/boards/desktop/a119.webp))
- `a12E` Investor Summary / desktop / Live light / Empty ([picture](../../exports/boards/desktop/a12E.webp))

**Analyzer**

- `a11A` Investor Summary / desktop / Analyzer ([picture](../../exports/boards/desktop/a11A.webp))
- `a12F` Investor Summary / desktop / Analyzer / Error ([picture](../../exports/boards/desktop/a12F.webp))

### Tablet

**Live dark**

- `a3NV` Investor Summary / tablet / Live dark ([picture](../../exports/boards/tablet/a3NV.webp))
- `a3Q3` Investor Summary / tablet / Live dark / Exit order ticket ([picture](../../exports/boards/tablet/a3Q3.webp))

**Live light**

- `a3PF` Investor Summary / tablet / Live light ([picture](../../exports/boards/tablet/a3PF.webp))
- `a3Q5` Investor Summary / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a3Q5.webp))

**Analyzer**

- `a3PH` Investor Summary / tablet / Analyzer ([picture](../../exports/boards/tablet/a3PH.webp))
- `a3Q7` Investor Summary / tablet / Analyzer / Error ([picture](../../exports/boards/tablet/a3Q7.webp))

### Phone

**Live dark**

- `a3NX` Investor Summary / phone / Live dark ([picture](../../exports/boards/phone/a3NX.webp))
- `a3SD` Investor Summary / phone / Live dark / Exit order ticket ([picture](../../exports/boards/phone/a3SD.webp))

**Live light**

- `a3QZ` Investor Summary / phone / Live light ([picture](../../exports/boards/phone/a3QZ.webp))
- `a3SH` Investor Summary / phone / Live light / Empty ([picture](../../exports/boards/phone/a3SH.webp))

**Analyzer**

- `a3R3` Investor Summary / phone / Analyzer ([picture](../../exports/boards/phone/a3R3.webp))
- `a3SJ` Investor Summary / phone / Analyzer / Error ([picture](../../exports/boards/phone/a3SJ.webp))

## Paper components

- Page: Ca6D PageHoldings
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca1I Segmented, Ca2Z DataTable.
- Terminal parts: Ca2Y PlaceOrderDialog, Ca3A OrderSheet.
- Family parts: CaD3 BooksATable, CaD4 BooksPhoneRow.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 25. PlaceOrderDialog Ca2Y: use the source's capitalisation: "Place Order", "Place SELL Order", "Show Market Depth"; title "Place Order - BUY {symbol}", with a symbol prop that also takes crypto option symbols. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 28. Phone order ticket: one design for both markets: use PhoneOrderTicket for both markets. Lands: Paper: library fix pass, then Paper: page fix.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Hidden for crypto brokers: `HoldingsRoute` redirects to /dashboard when `broker_type === 'crypto'` (`App.tsx:131-138`), and the menu drops the entry (`hooks/useProfileMenuItems.ts:26`). No crypto boards.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Holdings is hidden for crypto brokers (HoldingsRoute sends them to /dashboard).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the refresh on order events (useOrderEventRefresh)
- live prices (useLivePrice)
- pausing while the tab is hidden (usePageVisibility)
- toasts through showToast, with their categories
- the refetch on a Live / Analyzer switch (onModeChange)
- stores: `authStore`, `themeStore`
- API modules: `api/trading`
- every request, route, query key, store field, toast category, accessible role and name, and test id
