# /tradebook

- Route: `/tradebook`
- Page file: `frontend/src/pages/TradeBook.tsx`
- Layout: Layout (the app shell)
- Family: books-b. Brief: [books-b.md](../../docs/briefs/books-b.md), section 2.
- Boards: 36 (desktop 10, tablet 13, phone 13)

## Boards

### Desktop

**Live dark**

- `a1L0` Trade Book / desktop / Live dark ([picture](../../exports/boards/desktop/a1L0.webp))
- `a1L4` Trade Book / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a1L4.webp))
- `a1MR` Trade Book / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/a1MR.webp))
- `a1ME` Trade Book / desktop / Live dark / Trade Filters ([picture](../../exports/boards/desktop/a1ME.webp))

**Live light**

- `a1L2` Trade Book / desktop / Live light ([picture](../../exports/boards/desktop/a1L2.webp))
- `a1L5` Trade Book / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a1L5.webp))
- `a1MF` Trade Book / desktop / Live light / Trade Filters / Crypto broker ([picture](../../exports/boards/desktop/a1MF.webp))

**Analyzer**

- `a1L3` Trade Book / desktop / Analyzer ([picture](../../exports/boards/desktop/a1L3.webp))
- `a1L6` Trade Book / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a1L6.webp))
- `a1MQ` Trade Book / desktop / Analyzer / Filtered, Sell ([picture](../../exports/boards/desktop/a1MQ.webp))

### Tablet

**Live dark**

- `c2SA` Trade Book / tablet / Live dark ([picture](../../exports/boards/tablet/c2SA.webp))
- `c2SG` Trade Book / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/c2SG.webp))
- `c2W9` Trade Book / tablet / Live dark / Error ([picture](../../exports/boards/tablet/c2W9.webp))
- `c2W3` Trade Book / tablet / Live dark / Filtered, no match ([picture](../../exports/boards/tablet/c2W3.webp))
- `c2VX` Trade Book / tablet / Live dark / Trade Filters ([picture](../../exports/boards/tablet/c2VX.webp))

**Live light**

- `c2SC` Trade Book / tablet / Live light ([picture](../../exports/boards/tablet/c2SC.webp))
- `c2SI` Trade Book / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/c2SI.webp))
- `c2W5` Trade Book / tablet / Live light / Empty ([picture](../../exports/boards/tablet/c2W5.webp))
- `c2W1` Trade Book / tablet / Live light / Filtered ([picture](../../exports/boards/tablet/c2W1.webp))

**Analyzer**

- `c2SE` Trade Book / tablet / Analyzer ([picture](../../exports/boards/tablet/c2SE.webp))
- `c2SK` Trade Book / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/c2SK.webp))
- `c2W7` Trade Book / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/c2W7.webp))
- `c2VZ` Trade Book / tablet / Analyzer / Trade Filters / Crypto broker ([picture](../../exports/boards/tablet/c2VZ.webp))

### Phone

**Live dark**

- `c2SW` Trade Book / phone / Live dark ([picture](../../exports/boards/phone/c2SW.webp))
- `c2TE` Trade Book / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/c2TE.webp))
- `c2XZ` Trade Book / phone / Live dark / Error ([picture](../../exports/boards/phone/c2XZ.webp))
- `c2XT` Trade Book / phone / Live dark / Filtered, no match ([picture](../../exports/boards/phone/c2XT.webp))
- `c2XN` Trade Book / phone / Live dark / Trade Filters ([picture](../../exports/boards/phone/c2XN.webp))

**Live light**

- `c2SY` Trade Book / phone / Live light ([picture](../../exports/boards/phone/c2SY.webp))
- `c2TG` Trade Book / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/c2TG.webp))
- `c2XV` Trade Book / phone / Live light / Empty ([picture](../../exports/boards/phone/c2XV.webp))
- `c2XR` Trade Book / phone / Live light / Filtered ([picture](../../exports/boards/phone/c2XR.webp))

**Analyzer**

- `c2T0` Trade Book / phone / Analyzer ([picture](../../exports/boards/phone/c2T0.webp))
- `c2TI` Trade Book / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/c2TI.webp))
- `c2XX` Trade Book / phone / Analyzer / Loading ([picture](../../exports/boards/phone/c2XX.webp))
- `c2XP` Trade Book / phone / Analyzer / Trade Filters / Crypto broker ([picture](../../exports/boards/phone/c2XP.webp))

## Paper components

- Page: Ca7N PageTradeBook
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell (desktop), CcC5 BooksBFrame (tablet and phone).
- Library parts named on the page components: CaDY ListSortHeader.
- Shell parts named on the page components: Ca6A BooksShell.
- Family parts: Ca6F BooksBFilters, Ca6I BooksBTable, Ca6N BooksBSummary, CcC6 BooksBSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 53. Clock format: keep each as it is: 12-hour in the page books, 24-hour in the /trading dock. Lands: No change.
- 56. No confirm on single-row actions: keep it as the source and the docs have it. Lands: No change.
- 57. Phone bottom bar: Dashboard, Orderbook, Positions, Trading, Menu, with Tradebook behind Menu. Lands: No change.
- 58. Currency code on summary strips: a quiet currency code only where there is a hero money figure, as in Strategy Builder. Lands: Code only.
- 59. Tablet columns: Symbol and the action columns stay pinned and the rest scroll sideways, as the brief has it. Lands: Code only.
- 62. Trade Filters description on crypto: on crypto it reads "Filter trades by action or exchange." The page already branches on crypto to hide the Product group. Lands: Code only.

Not in the reskin (do not build these; they wait for the owner):

- 92. Indian exchanges offered to crypto users: Positions settings and Trade Filters offer NSE, BSE, NFO, BFO, MCX and CDS to crypto users; a CRYPTO chip is a list change.
- 95. Crypto figures to check on a real Delta account: Trade Value is contracts × price, not the notional; Modify Order uses a price step of 0.05; the Dashboard funds labels.

## Build the source

Where the boards and the app differ here, build what the app does:

- Trade Filters on touch (BooksBSheet CcC6) is built on the app's Dialog.
- ListSortHeader: line the Sort label up with the row figures; the board sits it 4 px inside them.

## Markets

- From the brief: Words: "Qty", "Price" and "Trade Value" are neutral and stay. CRYPTO is a mono tag.
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the refresh on order events (useOrderEventRefresh)
- toasts through showToast, with their categories
- the refetch on a Live / Analyzer switch (onModeChange)
- stores: `authStore`, `themeStore`
- API modules: `api/trading`
- every request, route, query key, store field, toast category, accessible role and name, and test id
