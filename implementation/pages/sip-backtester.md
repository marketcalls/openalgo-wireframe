# /sip-backtester

- Route: `/sip-backtester`
- Page file: `frontend/src/pages/SipBacktester.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 3.
- Boards: 13 (desktop 7, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `c1YT` SIP Backtester / desktop / Live dark ([picture](../../exports/boards/desktop/c1YT.webp))
- `c1Z4` SIP Backtester / desktop / Live dark / Error ([picture](../../exports/boards/desktop/c1Z4.webp))
- `c1Z3` SIP Backtester / desktop / Live dark / Weekly ([picture](../../exports/boards/desktop/c1Z3.webp))

**Live light**

- `c1YX` SIP Backtester / desktop / Live light ([picture](../../exports/boards/desktop/c1YX.webp))
- `a3DL` SIP Backtester / desktop / Live light / Running ([picture](../../exports/boards/desktop/a3DL.webp))

**Analyzer**

- `c1YZ` SIP Backtester / desktop / Analyzer ([picture](../../exports/boards/desktop/c1YZ.webp))
- `a686` SIP Backtester / desktop / Analyzer / Historify source ([picture](../../exports/boards/desktop/a686.webp))

### Tablet

**Live dark**

- `a37Z` SIP Backtester / tablet / Live dark ([picture](../../exports/boards/tablet/a37Z.webp))

**Live light**

- `a381` SIP Backtester / tablet / Live light ([picture](../../exports/boards/tablet/a381.webp))

**Analyzer**

- `a383` SIP Backtester / tablet / Analyzer ([picture](../../exports/boards/tablet/a383.webp))

### Phone

**Live dark**

- `a385` SIP Backtester / phone / Live dark ([picture](../../exports/boards/phone/a385.webp))

**Live light**

- `a38O` SIP Backtester / phone / Live light ([picture](../../exports/boards/phone/a38O.webp))

**Analyzer**

- `a38R` SIP Backtester / phone / Analyzer ([picture](../../exports/boards/phone/a38R.webp))

## Paper components

- Page: Cc99 PageSipBacktester
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc8N PortfolioToolHeader.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only (0.6). "SIP", "installment", "XIRR" and "step-up" are Indian retail investing words and correct for NSE and BSE instruments.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- stores: `authStore`, `sipBacktestStore`
- API modules: `api/portfolio`, `api/sip`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/SipBacktesterResults.test.tsx`
