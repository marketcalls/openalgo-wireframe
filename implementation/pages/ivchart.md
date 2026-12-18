# /ivchart

- Route: `/ivchart`
- Page file: `frontend/src/pages/IVChart.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 3.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c1PA` Option Greeks / desktop / Live dark ([picture](../../exports/boards/desktop/c1PA.webp))
- `c1RY` Option Greeks / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1RY.webp))
- `c1TN` Option Greeks / desktop / Live dark / Delta ([picture](../../exports/boards/desktop/c1TN.webp))
- `c1U4` Option Greeks / desktop / Live dark / Gamma ([picture](../../exports/boards/desktop/c1U4.webp))
- `c1U6` Option Greeks / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c1U6.webp))
- `c1U5` Option Greeks / desktop / Live dark / No data ([picture](../../exports/boards/desktop/c1U5.webp))
- `c1U7` Option Greeks / desktop / Live dark / Toast ([picture](../../exports/boards/desktop/c1U7.webp))

**Live light**

- `c1RR` Option Greeks / desktop / Live light ([picture](../../exports/boards/desktop/c1RR.webp))
- `c1RZ` Option Greeks / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1RZ.webp))

**Analyzer**

- `c1RS` Option Greeks / desktop / Analyzer ([picture](../../exports/boards/desktop/c1RS.webp))
- `c1S0` Option Greeks / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1S0.webp))

### Tablet

**Live dark**

- `a3U1` Option Greeks / tablet / Live dark ([picture](../../exports/boards/tablet/a3U1.webp))
- `a3U7` Option Greeks / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3U7.webp))
- `a5Z8` Option Greeks / tablet / Live dark / Delta ([picture](../../exports/boards/tablet/a5Z8.webp))
- `a5ZA` Option Greeks / tablet / Live dark / Gamma ([picture](../../exports/boards/tablet/a5ZA.webp))
- `a5ZE` Option Greeks / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a5ZE.webp))
- `a5ZC` Option Greeks / tablet / Live dark / No data ([picture](../../exports/boards/tablet/a5ZC.webp))
- `a5ZG` Option Greeks / tablet / Live dark / Toast ([picture](../../exports/boards/tablet/a5ZG.webp))

**Live light**

- `a3U3` Option Greeks / tablet / Live light ([picture](../../exports/boards/tablet/a3U3.webp))
- `a3U9` Option Greeks / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3U9.webp))

**Analyzer**

- `a3U5` Option Greeks / tablet / Analyzer ([picture](../../exports/boards/tablet/a3U5.webp))
- `a3UB` Option Greeks / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3UB.webp))

### Phone

**Live dark**

- `a3UD` Option Greeks / phone / Live dark ([picture](../../exports/boards/phone/a3UD.webp))
- `a3UJ` Option Greeks / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3UJ.webp))
- `a60G` Option Greeks / phone / Live dark / Delta ([picture](../../exports/boards/phone/a60G.webp))
- `a60I` Option Greeks / phone / Live dark / Gamma ([picture](../../exports/boards/phone/a60I.webp))
- `a60M` Option Greeks / phone / Live dark / Loading ([picture](../../exports/boards/phone/a60M.webp))
- `a60K` Option Greeks / phone / Live dark / No data ([picture](../../exports/boards/phone/a60K.webp))
- `a60O` Option Greeks / phone / Live dark / Toast ([picture](../../exports/boards/phone/a60O.webp))

**Live light**

- `a3UF` Option Greeks / phone / Live light ([picture](../../exports/boards/phone/a3UF.webp))
- `a3UL` Option Greeks / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3UL.webp))

**Analyzer**

- `a3UH` Option Greeks / phone / Analyzer ([picture](../../exports/boards/phone/a3UH.webp))
- `a3UN` Option Greeks / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3UN.webp))

## Paper components

- Page: Cc8C PageOptionGreeks
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca1J Tabs.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc82 ToolPlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 17. Page title shown twice: keep it. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.
- 65. Phone control bands: Exchange comes first on every page, in the source's order Exchange, Underlying, Expiry. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: **Crypto today:** exchange "CRYPTO", underlying BTC, expiry "26-DEC-26", symbols `BTC26DEC2698000CE` / `PE`, LTP = the perpetual's last price. The service branches for crypto (section 0.5).
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/iv-chart`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/IVChart.test.tsx`
