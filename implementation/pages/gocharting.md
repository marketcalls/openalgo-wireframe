# /gocharting

- Route: `/gocharting`
- Page file: `frontend/src/pages/GoCharting.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 3.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c20L` GoCharting Configuration / desktop / Live dark ([picture](../../exports/boards/desktop/c20L.webp))
- `c20O` GoCharting Configuration / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c20O.webp))

**Live light**

- `c20M` GoCharting Configuration / desktop / Live light ([picture](../../exports/boards/desktop/c20M.webp))
- `c20P` GoCharting Configuration / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c20P.webp))

**Analyzer**

- `c20N` GoCharting Configuration / desktop / Analyzer ([picture](../../exports/boards/desktop/c20N.webp))
- `c20R` GoCharting Configuration / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c20R.webp))
- `c22I` GoCharting Configuration / desktop / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/desktop/c22I.webp))

### Tablet

**Live dark**

- `b4EG` GoCharting Configuration / tablet / Live dark ([picture](../../exports/boards/tablet/b4EG.webp))
- `b4EM` GoCharting Configuration / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/b4EM.webp))

**Live light**

- `b4EI` GoCharting Configuration / tablet / Live light ([picture](../../exports/boards/tablet/b4EI.webp))
- `b4EO` GoCharting Configuration / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/b4EO.webp))

**Analyzer**

- `b4EK` GoCharting Configuration / tablet / Analyzer ([picture](../../exports/boards/tablet/b4EK.webp))
- `b4EQ` GoCharting Configuration / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/b4EQ.webp))
- `a4HE` GoCharting Configuration / tablet / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/tablet/a4HE.webp))

### Phone

**Live dark**

- `a4IU` GoCharting Configuration / phone / Live dark ([picture](../../exports/boards/phone/a4IU.webp))
- `a4J0` GoCharting Configuration / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4J0.webp))

**Live light**

- `a4IW` GoCharting Configuration / phone / Live light ([picture](../../exports/boards/phone/a4IW.webp))
- `a4J2` GoCharting Configuration / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4J2.webp))

**Analyzer**

- `a4IY` GoCharting Configuration / phone / Analyzer ([picture](../../exports/boards/phone/a4IY.webp))
- `a4J4` GoCharting Configuration / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4J4.webp))
- `a4K4` GoCharting Configuration / phone / Analyzer / Localhost warning, no API key ([picture](../../exports/boards/phone/a4K4.webp))

## Paper components

- Page: Cc9M PageGoCharting
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Family parts: CbD7 PlatformsPanel, Cc9C PlatformsPageBand, Cc9D PlatformsNotice, Cc9E CodeField, Cc9J SymbolResults, Cc9K WebhookBuilder.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Same branch as TradingView, confirmed: `isCrypto` (`:35`); Symbol default BTCUSDFUT (`:38`); product NRML (`:40`), still sent in the JSON; Product Type hidden (`:326-343`); Exchange options CRYPTO only. Action and Quantity unchanged.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- every request, route, query key, store field, toast category, accessible role and name, and test id
