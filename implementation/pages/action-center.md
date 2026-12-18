# /action-center

- Route: `/action-center`
- Page file: `frontend/src/pages/ActionCenter.tsx`
- Layout: Layout (the app shell)
- Family: books-b. Brief: [books-b.md](../../docs/briefs/books-b.md), section 3.
- Boards: 37 (desktop 11, tablet 13, phone 13)

## Boards

### Desktop

**Live dark**

- `a1L7` Action Center / desktop / Live dark ([picture](../../exports/boards/desktop/a1L7.webp))
- `a1MS` Action Center / desktop / Live dark / All Orders ([picture](../../exports/boards/desktop/a1MS.webp))
- `a1MX` Action Center / desktop / Live dark / Delete Order?, deleting ([picture](../../exports/boards/desktop/a1MX.webp))

**Live light**

- `a1L8` Action Center / desktop / Live light ([picture](../../exports/boards/desktop/a1L8.webp))
- `a1MT` Action Center / desktop / Live light / All Orders ([picture](../../exports/boards/desktop/a1MT.webp))
- `a1MV` Action Center / desktop / Live light / Empty ([picture](../../exports/boards/desktop/a1MV.webp))
- `a1MY` Action Center / desktop / Live light / First load ([picture](../../exports/boards/desktop/a1MY.webp))

**Analyzer**

- `a1L9` Action Center / desktop / Analyzer ([picture](../../exports/boards/desktop/a1L9.webp))
- `a1MU` Action Center / desktop / Analyzer / All Orders ([picture](../../exports/boards/desktop/a1MU.webp))
- `a1MW` Action Center / desktop / Analyzer / Delete Order? ([picture](../../exports/boards/desktop/a1MW.webp))
- `a1MZ` Action Center / desktop / Analyzer / Toasts ([picture](../../exports/boards/desktop/a1MZ.webp))

### Tablet

**Live dark**

- `c2SM` Action Center / tablet / Live dark ([picture](../../exports/boards/tablet/c2SM.webp))
- `c2TK` Action Center / tablet / Live dark / All Orders ([picture](../../exports/boards/tablet/c2TK.webp))
- `c2WF` Action Center / tablet / Live dark / Approved ([picture](../../exports/boards/tablet/c2WF.webp))
- `c2WP` Action Center / tablet / Live dark / Delete Order?, deleting ([picture](../../exports/boards/tablet/c2WP.webp))
- `c2WL` Action Center / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/c2WL.webp))
- `c2WH` Action Center / tablet / Live dark / Rejected ([picture](../../exports/boards/tablet/c2WH.webp))

**Live light**

- `c2SO` Action Center / tablet / Live light ([picture](../../exports/boards/tablet/c2SO.webp))
- `c2WB` Action Center / tablet / Live light / All Orders ([picture](../../exports/boards/tablet/c2WB.webp))
- `c2WJ` Action Center / tablet / Live light / Empty ([picture](../../exports/boards/tablet/c2WJ.webp))

**Analyzer**

- `c2SQ` Action Center / tablet / Analyzer ([picture](../../exports/boards/tablet/c2SQ.webp))
- `c2WD` Action Center / tablet / Analyzer / All Orders ([picture](../../exports/boards/tablet/c2WD.webp))
- `c2WN` Action Center / tablet / Analyzer / Delete Order? ([picture](../../exports/boards/tablet/c2WN.webp))
- `c2WR` Action Center / tablet / Analyzer / Toasts ([picture](../../exports/boards/tablet/c2WR.webp))

### Phone

**Live dark**

- `c2T2` Action Center / phone / Live dark ([picture](../../exports/boards/phone/c2T2.webp))
- `c2TM` Action Center / phone / Live dark / All Orders ([picture](../../exports/boards/phone/c2TM.webp))
- `c2Y5` Action Center / phone / Live dark / Approved ([picture](../../exports/boards/phone/c2Y5.webp))
- `c2YF` Action Center / phone / Live dark / Delete Order?, deleting ([picture](../../exports/boards/phone/c2YF.webp))
- `c2YB` Action Center / phone / Live dark / Loading ([picture](../../exports/boards/phone/c2YB.webp))
- `c2Y7` Action Center / phone / Live dark / Rejected ([picture](../../exports/boards/phone/c2Y7.webp))

**Live light**

- `c2T4` Action Center / phone / Live light ([picture](../../exports/boards/phone/c2T4.webp))
- `c2Y1` Action Center / phone / Live light / All Orders ([picture](../../exports/boards/phone/c2Y1.webp))
- `c2Y9` Action Center / phone / Live light / Empty ([picture](../../exports/boards/phone/c2Y9.webp))

**Analyzer**

- `c2T6` Action Center / phone / Analyzer ([picture](../../exports/boards/phone/c2T6.webp))
- `c2Y3` Action Center / phone / Analyzer / All Orders ([picture](../../exports/boards/phone/c2Y3.webp))
- `c2YD` Action Center / phone / Analyzer / Delete Order? ([picture](../../exports/boards/phone/c2YD.webp))
- `c2YH` Action Center / phone / Analyzer / Toasts ([picture](../../exports/boards/phone/c2YH.webp))

## Paper components

- Page: Ca7O PageActionCenter
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell (desktop), CcC5 BooksBFrame (tablet and phone).
- Library parts named on the page components: Ca14 InlineAlert, Ca29 SectionPanel.
- Shell parts named on the page components: Ca6A BooksShell.
- Family parts: Ca6I BooksBTable, Ca6N BooksBSummary.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.
- 53. Clock format: keep each as it is: 12-hour in the page books, 24-hour in the /trading dock. Lands: No change.
- 55. Accessible names: add aria-labels "Approve", "Reject", "Delete" and "Back to Dashboard", and on phone "Approve order", "Reject order" and "Delete order". Lands: Code only.
- 56. No confirm on single-row actions: keep it as the source and the docs have it. Lands: No change.
- 57. Phone bottom bar: Dashboard, Orderbook, Positions, Trading, Menu, with Tradebook behind Menu. Lands: No change.
- 58. Currency code on summary strips: a quiet currency code only where there is a hero money figure, as in Strategy Builder. Lands: Code only.
- 59. Tablet columns: Symbol and the action columns stay pinned and the rest scroll sideways, as the brief has it. Lands: Code only.
- 60. Phone "Approve All": the full-width "Approve All" row is the one primary. Lands: No change.

Not in the reskin (do not build these; they wait for the owner):

- 94. Wording owned by the server: these messages break the trader-message rule, but their text comes from the server or API data: GTT "not supported" shows the broker id; the Modify GTT checks name API fields; "New Order Queued: New placeorder order queued for approval" repeats itself and names an API type.

## Build the source

Where the boards and the app differ here, build what the app does:

- The boards draw a local tab strip; build it with the app's Tabs, keeping the source's tabs and their counts.

## Markets

- From the brief: There is no crypto branch on this page: no `isCrypto`, no currency formatter, Product always shown, and prices printed raw. A crypto account in Semi-Auto would show the same table with CRYPTO in Exchange and the stored product (NRML) in Product.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the socket provider (components/socket)
- toasts through showToast, with their categories
- stores: `alertStore`
- API modules: `api/client`
- the alert sound
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/ActionCenter.test.tsx`
