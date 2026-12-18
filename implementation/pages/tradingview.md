# /tradingview

- Route: `/tradingview`
- Page file: `frontend/src/pages/TradingView.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 2.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c209` TradingView Configuration / desktop / Live dark ([picture](../../exports/boards/desktop/c209.webp))
- `c22G` TradingView Configuration / desktop / Live dark / Copy toast ([picture](../../exports/boards/desktop/c22G.webp))
- `c20D` TradingView Configuration / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c20D.webp))
- `c22D` TradingView Configuration / desktop / Live dark / Line Alert ([picture](../../exports/boards/desktop/c22D.webp))

**Live light**

- `c20B` TradingView Configuration / desktop / Live light ([picture](../../exports/boards/desktop/c20B.webp))
- `c22E` TradingView Configuration / desktop / Live light / Autocomplete open ([picture](../../exports/boards/desktop/c22E.webp))
- `c20E` TradingView Configuration / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c20E.webp))
- `c22H` TradingView Configuration / desktop / Live light / Crypto broker / Autocomplete open ([picture](../../exports/boards/desktop/c22H.webp))

**Analyzer**

- `c20C` TradingView Configuration / desktop / Analyzer ([picture](../../exports/boards/desktop/c20C.webp))
- `c20F` TradingView Configuration / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c20F.webp))
- `c22F` TradingView Configuration / desktop / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/desktop/c22F.webp))

### Tablet

**Live dark**

- `b4CJ` TradingView Configuration / tablet / Live dark ([picture](../../exports/boards/tablet/b4CJ.webp))
- `a4HA` TradingView Configuration / tablet / Live dark / Copy toast ([picture](../../exports/boards/tablet/a4HA.webp))
- `b4EA` TradingView Configuration / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/b4EA.webp))
- `a4H4` TradingView Configuration / tablet / Live dark / Line Alert ([picture](../../exports/boards/tablet/a4H4.webp))

**Live light**

- `b4E6` TradingView Configuration / tablet / Live light ([picture](../../exports/boards/tablet/b4E6.webp))
- `a4H6` TradingView Configuration / tablet / Live light / Autocomplete open ([picture](../../exports/boards/tablet/a4H6.webp))
- `b4EC` TradingView Configuration / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/b4EC.webp))
- `a4HC` TradingView Configuration / tablet / Live light / Crypto broker / Autocomplete open ([picture](../../exports/boards/tablet/a4HC.webp))

**Analyzer**

- `b4E8` TradingView Configuration / tablet / Analyzer ([picture](../../exports/boards/tablet/b4E8.webp))
- `b4EE` TradingView Configuration / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/b4EE.webp))
- `a4H8` TradingView Configuration / tablet / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/tablet/a4H8.webp))

### Phone

**Live dark**

- `a4II` TradingView Configuration / phone / Live dark ([picture](../../exports/boards/phone/a4II.webp))
- `a4K0` TradingView Configuration / phone / Live dark / Copy toast ([picture](../../exports/boards/phone/a4K0.webp))
- `a4IO` TradingView Configuration / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4IO.webp))
- `a4JU` TradingView Configuration / phone / Live dark / Line Alert ([picture](../../exports/boards/phone/a4JU.webp))

**Live light**

- `a4IK` TradingView Configuration / phone / Live light ([picture](../../exports/boards/phone/a4IK.webp))
- `a4JW` TradingView Configuration / phone / Live light / Autocomplete open ([picture](../../exports/boards/phone/a4JW.webp))
- `a4IQ` TradingView Configuration / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4IQ.webp))
- `a4K2` TradingView Configuration / phone / Live light / Crypto broker / Autocomplete open ([picture](../../exports/boards/phone/a4K2.webp))

**Analyzer**

- `a4IM` TradingView Configuration / phone / Analyzer ([picture](../../exports/boards/phone/a4IM.webp))
- `a4IS` TradingView Configuration / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4IS.webp))
- `a4JY` TradingView Configuration / phone / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/phone/a4JY.webp))

## Paper components

- Page: Cc9L PageTradingView
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Family parts: CbD7 PlatformsPanel, Cc9C PlatformsPageBand, Cc9D PlatformsNotice, Cc9E CodeField, Cc9J SymbolResults, Cc9K WebhookBuilder.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: The page branches on the market today: `const { tradingExchanges, defaultExchange, isCrypto } = useSupportedExchanges()` (`:37`; `isCrypto` is `broker_type === 'crypto'`, `hooks/useSupportedExchanges.ts:52`). The first assessment is **confirmed**.
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- every request, route, query key, store field, toast category, accessible role and name, and test id
