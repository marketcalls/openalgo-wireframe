# /volsurface

- Route: `/volsurface`
- Page file: `frontend/src/pages/VolSurface.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 3.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c1XB` Vol Surface / desktop / Live dark ([picture](../../exports/boards/desktop/c1XB.webp))
- `c1XK` Vol Surface / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1XK.webp))
- `a3FC` Vol Surface / desktop / Live dark / Hover ([picture](../../exports/boards/desktop/a3FC.webp))

**Live light**

- `c1XE` Vol Surface / desktop / Live light ([picture](../../exports/boards/desktop/c1XE.webp))
- `c1XL` Vol Surface / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1XL.webp))

**Analyzer**

- `c1XF` Vol Surface / desktop / Analyzer ([picture](../../exports/boards/desktop/c1XF.webp))
- `c1XM` Vol Surface / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1XM.webp))

### Tablet

**Live dark**

- `a393` Vol Surface / tablet / Live dark ([picture](../../exports/boards/tablet/a393.webp))
- `a3XN` Vol Surface / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3XN.webp))
- `a474` Vol Surface / tablet / Live dark / Hover ([picture](../../exports/boards/tablet/a474.webp))

**Live light**

- `a398` Vol Surface / tablet / Live light ([picture](../../exports/boards/tablet/a398.webp))
- `a3XQ` Vol Surface / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3XQ.webp))

**Analyzer**

- `a39A` Vol Surface / tablet / Analyzer ([picture](../../exports/boards/tablet/a39A.webp))
- `a3XT` Vol Surface / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3XT.webp))

### Phone

**Live dark**

- `a3XE` Vol Surface / phone / Live dark ([picture](../../exports/boards/phone/a3XE.webp))
- `a3Y3` Vol Surface / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3Y3.webp))
- `a48M` Vol Surface / phone / Live dark / Hover ([picture](../../exports/boards/phone/a48M.webp))

**Live light**

- `a3XX` Vol Surface / phone / Live light ([picture](../../exports/boards/phone/a3XX.webp))
- `a3Y6` Vol Surface / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3Y6.webp))

**Analyzer**

- `a3Y0` Vol Surface / phone / Analyzer ([picture](../../exports/boards/phone/a3Y0.webp))
- `a3Y9` Vol Surface / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3Y9.webp))

## Paper components

- Page: Cc91 PageVolSurface
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO through the hook. For crypto the service uses the perpetual for every expiry (services/vol_surface_service.py:111-114) and crypto symbols (:148-149).
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/oi-profile`, `api/vol-surface`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/VolSurface.test.tsx`
