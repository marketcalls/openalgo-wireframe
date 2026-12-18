# /oitracker

- Route: `/oitracker`
- Page file: `frontend/src/pages/OITracker.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 4.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c1OH` OI Tracker / desktop / Live dark ([picture](../../exports/boards/desktop/c1OH.webp))
- `c1PK` OI Tracker / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1PK.webp))
- `c1U8` OI Tracker / desktop / Live dark / Hover ([picture](../../exports/boards/desktop/c1U8.webp))
- `c1UG` OI Tracker / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c1UG.webp))
- `c1UH` OI Tracker / desktop / Live dark / No data ([picture](../../exports/boards/desktop/c1UH.webp))
- `c1U9` OI Tracker / desktop / Live dark / Select expiry ([picture](../../exports/boards/desktop/c1U9.webp))
- `c1UI` OI Tracker / desktop / Live dark / Toast ([picture](../../exports/boards/desktop/c1UI.webp))

**Live light**

- `c1PG` OI Tracker / desktop / Live light ([picture](../../exports/boards/desktop/c1PG.webp))
- `c1PL` OI Tracker / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1PL.webp))

**Analyzer**

- `c1PH` OI Tracker / desktop / Analyzer ([picture](../../exports/boards/desktop/c1PH.webp))
- `c1PM` OI Tracker / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1PM.webp))

### Tablet

**Live dark**

- `a3QH` OI Tracker / tablet / Live dark ([picture](../../exports/boards/tablet/a3QH.webp))
- `a3QQ` OI Tracker / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3QQ.webp))
- `a5ZI` OI Tracker / tablet / Live dark / Current strike ([picture](../../exports/boards/tablet/a5ZI.webp))
- `a5ZM` OI Tracker / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a5ZM.webp))
- `a5ZO` OI Tracker / tablet / Live dark / No data ([picture](../../exports/boards/tablet/a5ZO.webp))
- `a5ZK` OI Tracker / tablet / Live dark / Select expiry ([picture](../../exports/boards/tablet/a5ZK.webp))
- `a5ZQ` OI Tracker / tablet / Live dark / Toast ([picture](../../exports/boards/tablet/a5ZQ.webp))

**Live light**

- `a3QM` OI Tracker / tablet / Live light ([picture](../../exports/boards/tablet/a3QM.webp))
- `a3QS` OI Tracker / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3QS.webp))

**Analyzer**

- `a3QO` OI Tracker / tablet / Analyzer ([picture](../../exports/boards/tablet/a3QO.webp))
- `a3QU` OI Tracker / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3QU.webp))

### Phone

**Live dark**

- `a3R1` OI Tracker / phone / Live dark ([picture](../../exports/boards/phone/a3R1.webp))
- `a3RB` OI Tracker / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3RB.webp))
- `a60Q` OI Tracker / phone / Live dark / Current strike ([picture](../../exports/boards/phone/a60Q.webp))
- `a60U` OI Tracker / phone / Live dark / Loading ([picture](../../exports/boards/phone/a60U.webp))
- `a60W` OI Tracker / phone / Live dark / No data ([picture](../../exports/boards/phone/a60W.webp))
- `a60S` OI Tracker / phone / Live dark / Select expiry ([picture](../../exports/boards/phone/a60S.webp))
- `a60Y` OI Tracker / phone / Live dark / Toast ([picture](../../exports/boards/phone/a60Y.webp))

**Live light**

- `a3R7` OI Tracker / phone / Live light ([picture](../../exports/boards/phone/a3R7.webp))
- `a3RD` OI Tracker / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3RD.webp))

**Analyzer**

- `a3R9` OI Tracker / phone / Analyzer ([picture](../../exports/boards/phone/a3R9.webp))
- `a3RF` OI Tracker / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3RF.webp))

## Paper components

- Page: Cc87 PageOITracker
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca17 EmptyState, Ca1D IconButton, Ca29 SectionPanel, Ca30 StatStrip.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD5 ToolFigureScroll, Cc82 ToolPlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 17. Page title shown twice: keep it. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 40. EmptyState Ca17: a wider helper line, any Icon, and an action at 32 or 36 that can carry an icon. Lands: Paper: library fix pass.
- 65. Phone control bands: Exchange comes first on every page, in the source's order Exchange, Underlying, Expiry. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: **Crypto today:** "CRYPTO", BTC; "Spot" and "Futures" both show the perpetual's price (the service uses the perpetual as the futures price, `oi_tracker_service.py:47-70`), so the two badges repeat one number (F2). "Lot Size: 1".
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/oi-tracker`
- every request, route, query key, store field, toast category, accessible role and name, and test id
