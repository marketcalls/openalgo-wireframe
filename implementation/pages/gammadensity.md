# /gammadensity

- Route: `/gammadensity`
- Page file: `frontend/src/pages/GammaDensity.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 7.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c1PC` Gamma Density / desktop / Live dark ([picture](../../exports/boards/desktop/c1PC.webp))
- `c1UW` Gamma Density / desktop / Live dark / Auto on ([picture](../../exports/boards/desktop/c1UW.webp))
- `c1RO` Gamma Density / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1RO.webp))
- `c1UX` Gamma Density / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c1UX.webp))
- `c1VK` Gamma Density / desktop / Live dark / No data ([picture](../../exports/boards/desktop/c1VK.webp))
- `c1VM` Gamma Density / desktop / Live dark / Select expiry ([picture](../../exports/boards/desktop/c1VM.webp))
- `c1VO` Gamma Density / desktop / Live dark / Toast ([picture](../../exports/boards/desktop/c1VO.webp))

**Live light**

- `c1R8` Gamma Density / desktop / Live light ([picture](../../exports/boards/desktop/c1R8.webp))
- `c1RP` Gamma Density / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1RP.webp))

**Analyzer**

- `c1RB` Gamma Density / desktop / Analyzer ([picture](../../exports/boards/desktop/c1RB.webp))
- `c1RQ` Gamma Density / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1RQ.webp))

### Tablet

**Live dark**

- `a3UP` Gamma Density / tablet / Live dark ([picture](../../exports/boards/tablet/a3UP.webp))
- `a606` Gamma Density / tablet / Live dark / Auto on ([picture](../../exports/boards/tablet/a606.webp))
- `a3UV` Gamma Density / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3UV.webp))
- `a608` Gamma Density / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a608.webp))
- `a60A` Gamma Density / tablet / Live dark / No data ([picture](../../exports/boards/tablet/a60A.webp))
- `a60C` Gamma Density / tablet / Live dark / Select expiry ([picture](../../exports/boards/tablet/a60C.webp))
- `a60E` Gamma Density / tablet / Live dark / Toast ([picture](../../exports/boards/tablet/a60E.webp))

**Live light**

- `a3UR` Gamma Density / tablet / Live light ([picture](../../exports/boards/tablet/a3UR.webp))
- `a3UX` Gamma Density / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3UX.webp))

**Analyzer**

- `a3UT` Gamma Density / tablet / Analyzer ([picture](../../exports/boards/tablet/a3UT.webp))
- `a3UZ` Gamma Density / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3UZ.webp))

### Phone

**Live dark**

- `a3V1` Gamma Density / phone / Live dark ([picture](../../exports/boards/phone/a3V1.webp))
- `a61E` Gamma Density / phone / Live dark / Auto on ([picture](../../exports/boards/phone/a61E.webp))
- `a3V7` Gamma Density / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3V7.webp))
- `a61G` Gamma Density / phone / Live dark / Loading ([picture](../../exports/boards/phone/a61G.webp))
- `a61I` Gamma Density / phone / Live dark / No data ([picture](../../exports/boards/phone/a61I.webp))
- `a61K` Gamma Density / phone / Live dark / Select expiry ([picture](../../exports/boards/phone/a61K.webp))
- `a61M` Gamma Density / phone / Live dark / Toast ([picture](../../exports/boards/phone/a61M.webp))

**Live light**

- `a3V3` Gamma Density / phone / Live light ([picture](../../exports/boards/phone/a3V3.webp))
- `a3V9` Gamma Density / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3V9.webp))

**Analyzer**

- `a3V5` Gamma Density / phone / Analyzer ([picture](../../exports/boards/phone/a3V5.webp))
- `a3VB` Gamma Density / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3VB.webp))

## Paper components

- Page: Cc8F PageGammaDensity
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca30 StatStrip, CaT Tag.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD5 ToolFigureScroll, Cc82 ToolPlot.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 17. Page title shown twice: keep it. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 65. Phone control bands: Exchange comes first on every page, in the source's order Exchange, Underlying, Expiry. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Crypto today: CRYPTO, BTC; spot is the perpetual; DTE counts to the crypto expiry; the footnote's "Last updated: ... IST." on crypto (F3).
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/gamma-density`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
