# /portfolio-backtester/results

- Route: `/portfolio-backtester/results`
- Page file: `frontend/src/pages/PortfolioBacktesterResults.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 2.
- Boards: 32 (desktop 24, tablet 3, phone 5)

## Boards

### Desktop

**Live dark**

- `c1X9` Backtest Report / desktop / Live dark ([picture](../../exports/boards/desktop/c1X9.webp))
- `a67I` Backtest Report / desktop / Live dark / Attribution ([picture](../../exports/boards/desktop/a67I.webp))
- `c1XY` Backtest Report / desktop / Live dark / Compare ([picture](../../exports/boards/desktop/c1XY.webp))
- `c1XT` Backtest Report / desktop / Live dark / Cumulative Returns ([picture](../../exports/boards/desktop/c1XT.webp))
- `c1Y0` Backtest Report / desktop / Live dark / Data warning ([picture](../../exports/boards/desktop/c1Y0.webp))
- `c1XU` Backtest Report / desktop / Live dark / Drawdown ([picture](../../exports/boards/desktop/c1XU.webp))
- `c1Y1` Backtest Report / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/c1Y1.webp))
- `c1XZ` Backtest Report / desktop / Live dark / Health ([picture](../../exports/boards/desktop/c1XZ.webp))
- `c1XX` Backtest Report / desktop / Live dark / Returns ([picture](../../exports/boards/desktop/c1XX.webp))
- `a64G` Backtest Report / desktop / Live dark / Robustness ([picture](../../exports/boards/desktop/a64G.webp))
- `a67W` Backtest Report / desktop / Live dark / Short history, Robustness ([picture](../../exports/boards/desktop/a67W.webp))

**Live light**

- `c1XP` Backtest Report / desktop / Live light ([picture](../../exports/boards/desktop/c1XP.webp))
- `a64I` Backtest Report / desktop / Live light / Allocation ([picture](../../exports/boards/desktop/a64I.webp))
- `a67K` Backtest Report / desktop / Live light / Crisis ([picture](../../exports/boards/desktop/a67K.webp))
- `a3DH` Backtest Report / desktop / Live light / Itemised P&L ([picture](../../exports/boards/desktop/a3DH.webp))
- `a67S` Backtest Report / desktop / Live light / No benchmark ([picture](../../exports/boards/desktop/a67S.webp))
- `a62W` Backtest Report / desktop / Live light / Performance Stats ([picture](../../exports/boards/desktop/a62W.webp))
- `a67Y` Backtest Report / desktop / Live light / Short history, Rolling Stats ([picture](../../exports/boards/desktop/a67Y.webp))

**Analyzer**

- `c1XS` Backtest Report / desktop / Analyzer ([picture](../../exports/boards/desktop/c1XS.webp))
- `a3DJ` Backtest Report / desktop / Analyzer / Correlation ([picture](../../exports/boards/desktop/a3DJ.webp))
- `a67U` Backtest Report / desktop / Analyzer / No benchmark, Attribution ([picture](../../exports/boards/desktop/a67U.webp))
- `a62Y` Backtest Report / desktop / Analyzer / Rolling Stats ([picture](../../exports/boards/desktop/a62Y.webp))
- `a66I` Backtest Report / desktop / Analyzer / Structure ([picture](../../exports/boards/desktop/a66I.webp))
- `a680` Backtest Report / desktop / Analyzer / Tearsheet failed ([picture](../../exports/boards/desktop/a680.webp))

### Tablet

**Live dark**

- `a5LU` Backtest Report / tablet / Live dark ([picture](../../exports/boards/tablet/a5LU.webp))

**Live light**

- `a5N9` Backtest Report / tablet / Live light ([picture](../../exports/boards/tablet/a5N9.webp))

**Analyzer**

- `a5NB` Backtest Report / tablet / Analyzer ([picture](../../exports/boards/tablet/a5NB.webp))

### Phone

**Live dark**

- `a5M6` Backtest Report / phone / Live dark ([picture](../../exports/boards/phone/a5M6.webp))
- `a5M8` Backtest Report / phone / Live dark / Returns ([picture](../../exports/boards/phone/a5M8.webp))

**Live light**

- `a5ND` Backtest Report / phone / Live light ([picture](../../exports/boards/phone/a5ND.webp))
- `a5YG` Backtest Report / phone / Live light / Tab picker ([picture](../../exports/boards/phone/a5YG.webp))

**Analyzer**

- `a5NF` Backtest Report / phone / Analyzer ([picture](../../exports/boards/phone/a5NF.webp))

## Paper components

- Page: Cc90 PagePortfolioBacktesterResults
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca1G SelectTrigger, Ca1J Tabs.
- Family parts: CaDU BacktestReportTabs, Cc8N PortfolioToolHeader, Cc93 HeadlineStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.
- 67. Allocation drift: keep final minus target, as the source computes it. Lands: No change.

## Build the source

Where the boards and the app differ here, build what the app does:

- The phone Tab picker sheet keeps the source list markup.

## Markets

- From the brief: Indian only (0.6). Money in INR with Indian grouping; crisis "Domestic events" means Indian events (scope `india` in `openalgo/portfolio/crisis.py`).
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `portfolioBacktestStore`
- API modules: `api/portfolio`
- every request, route, query key, store field, toast category, accessible role and name, and test id
