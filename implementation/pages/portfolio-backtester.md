# /portfolio-backtester

- Route: `/portfolio-backtester`
- Page file: `frontend/src/pages/PortfolioBacktester.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 1.
- Boards: 16 (desktop 9, tablet 3, phone 4)

## Boards

### Desktop

**Live dark**

- `c1W3` Portfolio Backtester / desktop / Live dark ([picture](../../exports/boards/desktop/c1W3.webp))
- `a3DF` Portfolio Backtester / desktop / Live dark / Error ([picture](../../exports/boards/desktop/a3DF.webp))
- `a3D9` Portfolio Backtester / desktop / Live dark / Source defaults ([picture](../../exports/boards/desktop/a3D9.webp))

**Live light**

- `c1W5` Portfolio Backtester / desktop / Live light ([picture](../../exports/boards/desktop/c1W5.webp))
- `a3DB` Portfolio Backtester / desktop / Live light / Symbol search open ([picture](../../exports/boards/desktop/a3DB.webp))
- `a682` Portfolio Backtester / desktop / Live light / Total not 100 ([picture](../../exports/boards/desktop/a682.webp))

**Analyzer**

- `c1W6` Portfolio Backtester / desktop / Analyzer ([picture](../../exports/boards/desktop/c1W6.webp))
- `a684` Portfolio Backtester / desktop / Analyzer / % of order brokerage ([picture](../../exports/boards/desktop/a684.webp))
- `a3DD` Portfolio Backtester / desktop / Analyzer / Analysing ([picture](../../exports/boards/desktop/a3DD.webp))

### Tablet

**Live dark**

- `a36Z` Portfolio Backtester / tablet / Live dark ([picture](../../exports/boards/tablet/a36Z.webp))

**Live light**

- `a376` Portfolio Backtester / tablet / Live light ([picture](../../exports/boards/tablet/a376.webp))

**Analyzer**

- `a37B` Portfolio Backtester / tablet / Analyzer ([picture](../../exports/boards/tablet/a37B.webp))

### Phone

**Live dark**

- `a37Q` Portfolio Backtester / phone / Live dark ([picture](../../exports/boards/phone/a37Q.webp))
- `a5YE` Portfolio Backtester / phone / Live dark / Costs ([picture](../../exports/boards/phone/a5YE.webp))

**Live light**

- `a37S` Portfolio Backtester / phone / Live light ([picture](../../exports/boards/phone/a37S.webp))

**Analyzer**

- `a37U` Portfolio Backtester / phone / Analyzer ([picture](../../exports/boards/phone/a37U.webp))

## Paper components

- Page: Cc8R PagePortfolioBacktester
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc8N PortfolioToolHeader, Cc8O PortfolioCostsPanel.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian cash equity only (0.6). No crypto variant.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- stores: `authStore`, `portfolioBacktestStore`
- API modules: `api/portfolio`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/PortfolioBacktester.accessibility.test.tsx`
