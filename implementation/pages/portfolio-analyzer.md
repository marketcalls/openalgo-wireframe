# /portfolio-analyzer

- Route: `/portfolio-analyzer`
- Page file: `frontend/src/pages/PortfolioAnalyzer.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 5.
- Boards: 17 (desktop 10, tablet 3, phone 4)

## Boards

### Desktop

**Live dark**

- `b329` Portfolio Analyzer / desktop / Live dark ([picture](../../exports/boards/desktop/b329.webp))
- `a3DZ` Portfolio Analyzer / desktop / Live dark / Lookback 365 ([picture](../../exports/boards/desktop/a3DZ.webp))
- `a3EB` Portfolio Analyzer / desktop / Live dark / No broker session ([picture](../../exports/boards/desktop/a3EB.webp))
- `a3E5` Portfolio Analyzer / desktop / Live dark / No cost basis ([picture](../../exports/boards/desktop/a3E5.webp))

**Live light**

- `a32F` Portfolio Analyzer / desktop / Live light ([picture](../../exports/boards/desktop/a32F.webp))
- `a3E1` Portfolio Analyzer / desktop / Live light / Before a run ([picture](../../exports/boards/desktop/a3E1.webp))
- `a3E7` Portfolio Analyzer / desktop / Live light / Not analysed ([picture](../../exports/boards/desktop/a3E7.webp))

**Analyzer**

- `a32H` Portfolio Analyzer / desktop / Analyzer ([picture](../../exports/boards/desktop/a32H.webp))
- `a3E3` Portfolio Analyzer / desktop / Analyzer / Analysing ([picture](../../exports/boards/desktop/a3E3.webp))
- `a3E9` Portfolio Analyzer / desktop / Analyzer / History unavailable ([picture](../../exports/boards/desktop/a3E9.webp))

### Tablet

**Live dark**

- `a5WK` Portfolio Analyzer / tablet / Live dark ([picture](../../exports/boards/tablet/a5WK.webp))

**Live light**

- `a5WO` Portfolio Analyzer / tablet / Live light ([picture](../../exports/boards/tablet/a5WO.webp))

**Analyzer**

- `a5WQ` Portfolio Analyzer / tablet / Analyzer ([picture](../../exports/boards/tablet/a5WQ.webp))

### Phone

**Live dark**

- `a5WM` Portfolio Analyzer / phone / Live dark ([picture](../../exports/boards/phone/a5WM.webp))

**Live light**

- `a5WS` Portfolio Analyzer / phone / Live light ([picture](../../exports/boards/phone/a5WS.webp))
- `a5YC` Portfolio Analyzer / phone / Live light / Error ([picture](../../exports/boards/phone/a5YC.webp))

**Analyzer**

- `a5WU` Portfolio Analyzer / phone / Analyzer ([picture](../../exports/boards/phone/a5WU.webp))

## Paper components

- Page: CbCG PagePortfolioAnalyzer
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc8N PortfolioToolHeader, Cc8Y ReturnsHeatmap.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only (0.6). On a crypto broker the run fails with "no holdings with a usable quantity and price"; do not draw a crypto variant.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `authStore`
- API modules: `api/portfolio`
- every request, route, query key, store field, toast category, accessible role and name, and test id
