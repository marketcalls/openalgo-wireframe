# /positions

- Route: `/positions`
- Page file: `frontend/src/pages/Positions.tsx`
- Layout: Layout (the app shell)
- Family: books-a. Brief: [books-a.md](../../docs/briefs/books-a.md), section 2.
- Boards: 42 (desktop 14, tablet 14, phone 14)

## Boards

### Desktop

**Live dark**

- `a10M` Positions / desktop / Live dark ([picture](../../exports/boards/desktop/a10M.webp))
- `a111` Positions / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a111.webp))
- `a11Y` Positions / desktop / Live dark / Empty, no match ([picture](../../exports/boards/desktop/a11Y.webp))
- `a11M` Positions / desktop / Live dark / Position Settings ([picture](../../exports/boards/desktop/a11M.webp))
- `a121` Positions / desktop / Live dark / Stale data ([picture](../../exports/boards/desktop/a121.webp))

**Live light**

- `a10V` Positions / desktop / Live light ([picture](../../exports/boards/desktop/a10V.webp))
- `a11N` Positions / desktop / Live light / Close All Positions ([picture](../../exports/boards/desktop/a11N.webp))
- `a112` Positions / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a112.webp))
- `a122` Positions / desktop / Live light / Crypto broker / Position Settings ([picture](../../exports/boards/desktop/a122.webp))
- `a11Z` Positions / desktop / Live light / Loading ([picture](../../exports/boards/desktop/a11Z.webp))

**Analyzer**

- `a10W` Positions / desktop / Analyzer ([picture](../../exports/boards/desktop/a10W.webp))
- `a113` Positions / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a113.webp))
- `a120` Positions / desktop / Analyzer / Error ([picture](../../exports/boards/desktop/a120.webp))
- `a11O` Positions / desktop / Analyzer / Grouped by underlying ([picture](../../exports/boards/desktop/a11O.webp))

### Tablet

**Live dark**

- `a3MS` Positions / tablet / Live dark ([picture](../../exports/boards/tablet/a3MS.webp))
- `a3P5` Positions / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3P5.webp))
- `a3PT` Positions / tablet / Live dark / Empty, no match ([picture](../../exports/boards/tablet/a3PT.webp))
- `a3PN` Positions / tablet / Live dark / Position Settings ([picture](../../exports/boards/tablet/a3PN.webp))
- `a3PZ` Positions / tablet / Live dark / Stale data ([picture](../../exports/boards/tablet/a3PZ.webp))

**Live light**

- `a3OZ` Positions / tablet / Live light ([picture](../../exports/boards/tablet/a3OZ.webp))
- `a3PP` Positions / tablet / Live light / Close All Positions ([picture](../../exports/boards/tablet/a3PP.webp))
- `a3PB` Positions / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3PB.webp))
- `a3Q1` Positions / tablet / Live light / Crypto broker / Position Settings ([picture](../../exports/boards/tablet/a3Q1.webp))
- `a3PV` Positions / tablet / Live light / Loading ([picture](../../exports/boards/tablet/a3PV.webp))

**Analyzer**

- `a3P1` Positions / tablet / Analyzer ([picture](../../exports/boards/tablet/a3P1.webp))
- `a3PD` Positions / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3PD.webp))
- `a3PX` Positions / tablet / Analyzer / Error ([picture](../../exports/boards/tablet/a3PX.webp))
- `a3PR` Positions / tablet / Analyzer / Grouped by underlying ([picture](../../exports/boards/tablet/a3PR.webp))

### Phone

**Live dark**

- `a3MY` Positions / phone / Live dark ([picture](../../exports/boards/phone/a3MY.webp))
- `a3RJ` Positions / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3RJ.webp))
- `a3S3` Positions / phone / Live dark / Empty, no match ([picture](../../exports/boards/phone/a3S3.webp))
- `a3RX` Positions / phone / Live dark / Position Settings ([picture](../../exports/boards/phone/a3RX.webp))
- `a3S9` Positions / phone / Live dark / Stale data ([picture](../../exports/boards/phone/a3S9.webp))

**Live light**

- `a3QL` Positions / phone / Live light ([picture](../../exports/boards/phone/a3QL.webp))
- `a3RZ` Positions / phone / Live light / Close All Positions ([picture](../../exports/boards/phone/a3RZ.webp))
- `a3RL` Positions / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3RL.webp))
- `a3SB` Positions / phone / Live light / Crypto broker / Position Settings ([picture](../../exports/boards/phone/a3SB.webp))
- `a3S5` Positions / phone / Live light / Loading ([picture](../../exports/boards/phone/a3S5.webp))

**Analyzer**

- `a3QX` Positions / phone / Analyzer ([picture](../../exports/boards/phone/a3QX.webp))
- `a3RN` Positions / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3RN.webp))
- `a3S7` Positions / phone / Analyzer / Error ([picture](../../exports/boards/phone/a3S7.webp))
- `a3S1` Positions / phone / Analyzer / Grouped by underlying ([picture](../../exports/boards/phone/a3S1.webp))

## Paper components

- Page: Ca6B PagePositions
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca15 Dialog, Ca2Z DataTable, CaDY ListSortHeader.
- Family parts: CaD3 BooksATable, CaD4 BooksPhoneRow, CcC6 BooksBSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 18. Destructive buttons: destructive actions on a page use danger-outline; solid danger is kept only for the final button inside a confirm dialog, so Order Book's "Cancel All" confirm stays danger. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 92. Indian exchanges offered to crypto users: Positions settings and Trade Filters offer NSE, BSE, NFO, BFO, MCX and CDS to crypto users; a CRYPTO chip is a list change.

## Build the source

Where the boards and the app differ here, build what the app does:

- Position Settings and the other touch dialogs (BooksBSheet CcC6) are built on the app's Dialog.
- ListSortHeader: line the Sort label up with the row figures; the board sits it 4 px inside them.

## Markets

- From the brief: Positions handles crypto today: `const { isCrypto } = useSupportedExchanges()` (`:226`, `hooks/useSupportedExchanges.ts:52`, `broker_type === 'crypto'`).
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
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
- the tests that pin this page, which must pass unchanged: `pages/Positions.test.tsx`
