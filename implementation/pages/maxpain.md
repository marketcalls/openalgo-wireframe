# /maxpain

- Route: `/maxpain`
- Page file: `frontend/src/pages/MaxPain.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 6.
- Boards: 30 (desktop 10, tablet 10, phone 10)

## Boards

### Desktop

**Live dark**

- `c1OQ` Max Pain / desktop / Live dark ([picture](../../exports/boards/desktop/c1OQ.webp))
- `c1UT` Max Pain / desktop / Live dark / Calculating ([picture](../../exports/boards/desktop/c1UT.webp))
- `c1R3` Max Pain / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1R3.webp))
- `c1US` Max Pain / desktop / Live dark / Hover ([picture](../../exports/boards/desktop/c1US.webp))
- `c1UU` Max Pain / desktop / Live dark / No data ([picture](../../exports/boards/desktop/c1UU.webp))
- `c1UV` Max Pain / desktop / Live dark / Toast ([picture](../../exports/boards/desktop/c1UV.webp))

**Live light**

- `c1Q4` Max Pain / desktop / Live light ([picture](../../exports/boards/desktop/c1Q4.webp))
- `c1R4` Max Pain / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1R4.webp))

**Analyzer**

- `c1Q5` Max Pain / desktop / Analyzer ([picture](../../exports/boards/desktop/c1Q5.webp))
- `c1R5` Max Pain / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1R5.webp))

### Tablet

**Live dark**

- `a3TD` Max Pain / tablet / Live dark ([picture](../../exports/boards/tablet/a3TD.webp))
- `a600` Max Pain / tablet / Live dark / Calculating ([picture](../../exports/boards/tablet/a600.webp))
- `a3TJ` Max Pain / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3TJ.webp))
- `a5ZY` Max Pain / tablet / Live dark / Current strike ([picture](../../exports/boards/tablet/a5ZY.webp))
- `a602` Max Pain / tablet / Live dark / No data ([picture](../../exports/boards/tablet/a602.webp))
- `a604` Max Pain / tablet / Live dark / Toast ([picture](../../exports/boards/tablet/a604.webp))

**Live light**

- `a3TF` Max Pain / tablet / Live light ([picture](../../exports/boards/tablet/a3TF.webp))
- `a3TL` Max Pain / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3TL.webp))

**Analyzer**

- `a3TH` Max Pain / tablet / Analyzer ([picture](../../exports/boards/tablet/a3TH.webp))
- `a3TN` Max Pain / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3TN.webp))

### Phone

**Live dark**

- `a3TP` Max Pain / phone / Live dark ([picture](../../exports/boards/phone/a3TP.webp))
- `a618` Max Pain / phone / Live dark / Calculating ([picture](../../exports/boards/phone/a618.webp))
- `a3TV` Max Pain / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3TV.webp))
- `a616` Max Pain / phone / Live dark / Current strike ([picture](../../exports/boards/phone/a616.webp))
- `a61A` Max Pain / phone / Live dark / No data ([picture](../../exports/boards/phone/a61A.webp))
- `a61C` Max Pain / phone / Live dark / Toast ([picture](../../exports/boards/phone/a61C.webp))

**Live light**

- `a3TR` Max Pain / phone / Live light ([picture](../../exports/boards/phone/a3TR.webp))
- `a3TX` Max Pain / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3TX.webp))

**Analyzer**

- `a3TT` Max Pain / phone / Analyzer ([picture](../../exports/boards/phone/a3TT.webp))
- `a3TZ` Max Pain / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3TZ.webp))

## Paper components

- Page: Cc8A PageMaxPain
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca26 Stat, Ca29 SectionPanel.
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

- From the brief: The pain value is computed in crores for every market (`oi_tracker_service.py:327`), and the axis says "(Crs.)". On crypto that is wrong twice: crore is an Indian unit, and Approved finding 2 says K / M / B outside Indian exchanges.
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
