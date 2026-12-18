# /oirange

- Route: `/oirange`
- Page file: `frontend/src/pages/OIRange.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 5.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c1OO` OI Range / desktop / Live dark ([picture](../../exports/boards/desktop/c1OO.webp))
- `c1UJ` OI Range / desktop / Live dark / Auto-refresh on ([picture](../../exports/boards/desktop/c1UJ.webp))
- `c1PY` OI Range / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1PY.webp))
- `c1UK` OI Range / desktop / Live dark / No strikes in range ([picture](../../exports/boards/desktop/c1UK.webp))
- `c1UL` OI Range / desktop / Live dark / Select expiry ([picture](../../exports/boards/desktop/c1UL.webp))

**Live light**

- `c1PN` OI Range / desktop / Live light ([picture](../../exports/boards/desktop/c1PN.webp))
- `c1Q0` OI Range / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1Q0.webp))

**Analyzer**

- `c1PO` OI Range / desktop / Analyzer ([picture](../../exports/boards/desktop/c1PO.webp))
- `c1Q2` OI Range / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1Q2.webp))

### Tablet

**Live dark**

- `a3SE` OI Range / tablet / Live dark ([picture](../../exports/boards/tablet/a3SE.webp))
- `a5ZS` OI Range / tablet / Live dark / Auto-refresh on ([picture](../../exports/boards/tablet/a5ZS.webp))
- `a3SV` OI Range / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3SV.webp))
- `a5ZU` OI Range / tablet / Live dark / No strikes in range ([picture](../../exports/boards/tablet/a5ZU.webp))
- `a5ZW` OI Range / tablet / Live dark / Select expiry ([picture](../../exports/boards/tablet/a5ZW.webp))

**Live light**

- `a3SR` OI Range / tablet / Live light ([picture](../../exports/boards/tablet/a3SR.webp))
- `a3SX` OI Range / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3SX.webp))

**Analyzer**

- `a3ST` OI Range / tablet / Analyzer ([picture](../../exports/boards/tablet/a3ST.webp))
- `a3SZ` OI Range / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3SZ.webp))

### Phone

**Live dark**

- `a3T1` OI Range / phone / Live dark ([picture](../../exports/boards/phone/a3T1.webp))
- `a610` OI Range / phone / Live dark / Auto-refresh on ([picture](../../exports/boards/phone/a610.webp))
- `a3T7` OI Range / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3T7.webp))
- `a612` OI Range / phone / Live dark / No strikes in range ([picture](../../exports/boards/phone/a612.webp))
- `a614` OI Range / phone / Live dark / Select expiry ([picture](../../exports/boards/phone/a614.webp))

**Live light**

- `a3T3` OI Range / phone / Live light ([picture](../../exports/boards/phone/a3T3.webp))
- `a3T9` OI Range / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3T9.webp))

**Analyzer**

- `a3T5` OI Range / phone / Analyzer ([picture](../../exports/boards/phone/a3T5.webp))
- `a3TB` OI Range / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3TB.webp))

## Paper components

- Page: Cc89 PageOIRange
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca1K Switch, Ca29 SectionPanel, Ca30 StatStrip.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD5 ToolFigureScroll, Cc82 ToolPlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 17. Page title shown twice: keep it. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 65. Phone control bands: Exchange comes first on every page, in the source's order Exchange, Underlying, Expiry. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: As OI Tracker (Spot equals Futures on crypto, "(lots)" in the legend, Indian locale in the chart). Plus "Last updated: ...
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/oi-tracker`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
