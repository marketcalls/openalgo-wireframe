# /scalping

- Route: `/scalping`
- Page file: `frontend/src/pages/Scalping.tsx`
- Layout: Layout (the app shell)
- Family: scalping. Brief: [scalping.md](../../docs/briefs/scalping.md).
- Boards: 45 (desktop 15, tablet 15, phone 15)

## Boards

### Desktop

**Live dark**

- `a1G8` Scalping Terminal / desktop / Live dark ([picture](../../exports/boards/desktop/a1G8.webp))
- `a1IK` Scalping Terminal / desktop / Live dark / Equity, Order Book tab ([picture](../../exports/boards/desktop/a1IK.webp))
- `a1IO` Scalping Terminal / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a1IO.webp))
- `a1IF` Scalping Terminal / desktop / Live dark / One-Click on, charts on ([picture](../../exports/boards/desktop/a1IF.webp))
- `a1IR` Scalping Terminal / desktop / Live dark / Strike list ([picture](../../exports/boards/desktop/a1IR.webp))

**Live light**

- `a1HZ` Scalping Terminal / desktop / Live light ([picture](../../exports/boards/desktop/a1HZ.webp))
- `a1IM` Scalping Terminal / desktop / Live light / Equity, symbol search ([picture](../../exports/boards/desktop/a1IM.webp))
- `a1IP` Scalping Terminal / desktop / Live light / Feed error ([picture](../../exports/boards/desktop/a1IP.webp))
- `a1IS` Scalping Terminal / desktop / Live light / Product Type list ([picture](../../exports/boards/desktop/a1IS.webp))
- `a1IG` Scalping Terminal / desktop / Live light / Set SL dialog ([picture](../../exports/boards/desktop/a1IG.webp))

**Analyzer**

- `a1I1` Scalping Terminal / desktop / Analyzer ([picture](../../exports/boards/desktop/a1I1.webp))
- `a1IN` Scalping Terminal / desktop / Analyzer / Futures, empty books, polling ([picture](../../exports/boards/desktop/a1IN.webp))
- `a1IT` Scalping Terminal / desktop / Analyzer / One-Click off toast ([picture](../../exports/boards/desktop/a1IT.webp))
- `a1II` Scalping Terminal / desktop / Analyzer / Set SL dialog, error ([picture](../../exports/boards/desktop/a1II.webp))
- `a1IQ` Scalping Terminal / desktop / Analyzer / Underlying list ([picture](../../exports/boards/desktop/a1IQ.webp))

### Tablet

**Live dark**

- `c2PJ` Scalping Terminal / tablet / Live dark ([picture](../../exports/boards/tablet/c2PJ.webp))
- `c2TQ` Scalping Terminal / tablet / Live dark / Equity, Order Book tab ([picture](../../exports/boards/tablet/c2TQ.webp))
- `c2TT` Scalping Terminal / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/c2TT.webp))
- `c2S0` Scalping Terminal / tablet / Live dark / One-Click on, charts on ([picture](../../exports/boards/tablet/c2S0.webp))
- `c2TW` Scalping Terminal / tablet / Live dark / Strike list ([picture](../../exports/boards/tablet/c2TW.webp))

**Live light**

- `c2RU` Scalping Terminal / tablet / Live light ([picture](../../exports/boards/tablet/c2RU.webp))
- `c2TR` Scalping Terminal / tablet / Live light / Equity, symbol search ([picture](../../exports/boards/tablet/c2TR.webp))
- `c2TU` Scalping Terminal / tablet / Live light / Feed error ([picture](../../exports/boards/tablet/c2TU.webp))
- `c2TX` Scalping Terminal / tablet / Live light / Product Type list ([picture](../../exports/boards/tablet/c2TX.webp))
- `c2TO` Scalping Terminal / tablet / Live light / Set SL dialog ([picture](../../exports/boards/tablet/c2TO.webp))

**Analyzer**

- `c2RV` Scalping Terminal / tablet / Analyzer ([picture](../../exports/boards/tablet/c2RV.webp))
- `c2TS` Scalping Terminal / tablet / Analyzer / Futures, empty books, polling ([picture](../../exports/boards/tablet/c2TS.webp))
- `c2TY` Scalping Terminal / tablet / Analyzer / One-Click off toast ([picture](../../exports/boards/tablet/c2TY.webp))
- `c2TP` Scalping Terminal / tablet / Analyzer / Set SL dialog, error ([picture](../../exports/boards/tablet/c2TP.webp))
- `c2TV` Scalping Terminal / tablet / Analyzer / Underlying list ([picture](../../exports/boards/tablet/c2TV.webp))

### Phone

**Live dark**

- `c2RH` Scalping Terminal / phone / Live dark ([picture](../../exports/boards/phone/c2RH.webp))
- `c2UI` Scalping Terminal / phone / Live dark / Equity, Order Book tab ([picture](../../exports/boards/phone/c2UI.webp))
- `c2UL` Scalping Terminal / phone / Live dark / Loading ([picture](../../exports/boards/phone/c2UL.webp))
- `c2UF` Scalping Terminal / phone / Live dark / One-Click on, charts on ([picture](../../exports/boards/phone/c2UF.webp))
- `c2UO` Scalping Terminal / phone / Live dark / Strike list ([picture](../../exports/boards/phone/c2UO.webp))

**Live light**

- `c2UB` Scalping Terminal / phone / Live light ([picture](../../exports/boards/phone/c2UB.webp))
- `c2UJ` Scalping Terminal / phone / Live light / Equity, symbol search ([picture](../../exports/boards/phone/c2UJ.webp))
- `c2UM` Scalping Terminal / phone / Live light / Feed error ([picture](../../exports/boards/phone/c2UM.webp))
- `c2UP` Scalping Terminal / phone / Live light / Product Type list ([picture](../../exports/boards/phone/c2UP.webp))
- `c2UG` Scalping Terminal / phone / Live light / Set SL dialog ([picture](../../exports/boards/phone/c2UG.webp))

**Analyzer**

- `c2UC` Scalping Terminal / phone / Analyzer ([picture](../../exports/boards/phone/c2UC.webp))
- `c2UK` Scalping Terminal / phone / Analyzer / Futures, empty books, polling ([picture](../../exports/boards/phone/c2UK.webp))
- `c2UQ` Scalping Terminal / phone / Analyzer / One-Click off toast ([picture](../../exports/boards/phone/c2UQ.webp))
- `c2UH` Scalping Terminal / phone / Analyzer / Set SL dialog, error ([picture](../../exports/boards/phone/c2UH.webp))
- `c2UN` Scalping Terminal / phone / Analyzer / Underlying list ([picture](../../exports/boards/phone/c2UN.webp))

## Paper components

- Page: Ca7C PageScalping, CcC7 ScalpTablet, CcC8 ScalpPhone
- Shell: Keeps the app rail inside Layout (decision 11).
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca70 ScalpingShell.
- Library parts named on the page components: Ca1H Menu, CaV StatusPill.
- Terminal parts: Ca52 PhoneListRow.
- Shell parts named on the page components: Ca33 PhoneBottomBar, Ca70 ScalpingShell.
- Family parts: Ca71 ScalpRangeBar, Ca73 LegQuote, Ca74 ScalpOrderButton, Ca77 ScalpBooks, Ca79 ScalpSetSLDialog.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 6. Chart canvas fonts and sizes: engine figures (price scale, tags, legend values) in Geist Mono; engine words in Mona Sans; the engine's text size stays at 11 by default: it is the trader's own setting in Chart settings > Appearance. Lands: Code only.
- 11. Scalping keeps the app rail: keep the rail. Lands: No change.
- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 42. Menu Ca1H: add 36 and 44 rows, and a reason line under a disabled item. Lands: Paper: library fix pass.
- 46. A sort control for phone lists: the phone list header gets a "Sort" menu (Menu Ca1H) listing the source's sortable columns, wherever the desktop table sorts. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 101. Chart engine behaviours (openalgo-charts): order and position pills are not clamped inside narrow plots; price tags have no collision avoidance; the light time-navigator tooltip has low contrast.

## Build the source

Where the boards and the app differ here, build what the app does:

- Strike, underlying and product lists inside the phone bottom sheets keep the source's own list markup.
- Set SL on phone: the footer stacks below 640 as DialogFooter does; the board keeps Clear SL, Cancel and Save in one row.
- Equity symbol results on tablet and phone keep the source's two-tone rows (symbol, then the muted name).

## Markets

- The brief has no market section for this route.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the refresh on order events (useOrderEventRefresh)
- live market data (useMarketData)
- toasts through showToast, with their categories
- TanStack Query keys
- stores: `authStore`, `themeStore`
- API modules: `api/scalping`, `api/trading`
- its refresh timers (setInterval)
- the keyboard guard on native inputs (scalping keys must not fire while typing)
- every request, route, query key, store field, toast category, accessible role and name, and test id
