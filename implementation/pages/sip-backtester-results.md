# /sip-backtester/results

- Route: `/sip-backtester/results`
- Page file: `frontend/src/pages/SipBacktesterResults.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 4.
- Boards: 17 (desktop 9, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `b31N` SIP Results / desktop / Live dark ([picture](../../exports/boards/desktop/b31N.webp))
- `a3DN` SIP Results / desktop / Live dark / Crisis tab ([picture](../../exports/boards/desktop/a3DN.webp))
- `a3DT` SIP Results / desktop / Live dark / Data warning ([picture](../../exports/boards/desktop/a3DT.webp))

**Live light**

- `b31T` SIP Results / desktop / Live light ([picture](../../exports/boards/desktop/b31T.webp))
- `a3DP` SIP Results / desktop / Live light / Comparisons tab ([picture](../../exports/boards/desktop/a3DP.webp))
- `a3DV` SIP Results / desktop / Live light / Losing plan ([picture](../../exports/boards/desktop/a3DV.webp))

**Analyzer**

- `b31W` SIP Results / desktop / Analyzer ([picture](../../exports/boards/desktop/b31W.webp))
- `a3DR` SIP Results / desktop / Analyzer / Detail tab ([picture](../../exports/boards/desktop/a3DR.webp))
- `a3DX` SIP Results / desktop / Analyzer / Empty ([picture](../../exports/boards/desktop/a3DX.webp))

### Tablet

**Live dark**

- `a5OS` SIP Results / tablet / Live dark ([picture](../../exports/boards/tablet/a5OS.webp))

**Live light**

- `a5TU` SIP Results / tablet / Live light ([picture](../../exports/boards/tablet/a5TU.webp))

**Analyzer**

- `a5TW` SIP Results / tablet / Analyzer ([picture](../../exports/boards/tablet/a5TW.webp))
- `a5Q8` SIP Results / tablet / Analyzer / Crisis start ([picture](../../exports/boards/tablet/a5Q8.webp))

### Phone

**Live dark**

- `a5P6` SIP Results / phone / Live dark ([picture](../../exports/boards/phone/a5P6.webp))

**Live light**

- `a5TY` SIP Results / phone / Live light ([picture](../../exports/boards/phone/a5TY.webp))
- `a5PW` SIP Results / phone / Live light / Crisis start ([picture](../../exports/boards/phone/a5PW.webp))

**Analyzer**

- `a5U0` SIP Results / phone / Analyzer ([picture](../../exports/boards/phone/a5U0.webp))

## Paper components

- Page: CbCD PageSipBacktesterResults
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca1G SelectTrigger, Ca1J Tabs.
- Family parts: Cc8N PortfolioToolHeader, Cc8X ResultChart, Cc8Y ReturnsHeatmap, Cc93 HeadlineStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only (0.6). Money INR, Indian grouping.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `sipBacktestStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/SipBacktesterResults.test.tsx`
