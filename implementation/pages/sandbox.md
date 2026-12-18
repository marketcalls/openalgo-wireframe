# /sandbox

- Route: `/sandbox`
- Page file: `frontend/src/pages/Sandbox.tsx`
- Layout: Layout (the app shell)
- Family: sandbox. Brief: [sandbox.md](../../docs/briefs/sandbox.md), section 1.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `a2EL` Sandbox Configuration / desktop / Live dark ([picture](../../exports/boards/desktop/a2EL.webp))
- `a2LC` Sandbox Configuration / desktop / Live dark / Edited ([picture](../../exports/boards/desktop/a2LC.webp))
- `a2LI` Sandbox Configuration / desktop / Live dark / Reset dialog ([picture](../../exports/boards/desktop/a2LI.webp))

**Live light**

- `a2EN` Sandbox Configuration / desktop / Live light ([picture](../../exports/boards/desktop/a2EN.webp))
- `a2LJ` Sandbox Configuration / desktop / Live light / Resetting ([picture](../../exports/boards/desktop/a2LJ.webp))
- `a2LE` Sandbox Configuration / desktop / Live light / Saved ([picture](../../exports/boards/desktop/a2LE.webp))

**Analyzer**

- `a2EO` Sandbox Configuration / desktop / Analyzer ([picture](../../exports/boards/desktop/a2EO.webp))
- `a2LK` Sandbox Configuration / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/a2LK.webp))
- `a2LG` Sandbox Configuration / desktop / Analyzer / Set error ([picture](../../exports/boards/desktop/a2LG.webp))

### Tablet

**Live dark**

- `a4XQ` Sandbox Configuration / tablet / Live dark ([picture](../../exports/boards/tablet/a4XQ.webp))
- `a4XY` Sandbox Configuration / tablet / Live dark / Edited ([picture](../../exports/boards/tablet/a4XY.webp))
- `a4Y4` Sandbox Configuration / tablet / Live dark / Reset dialog ([picture](../../exports/boards/tablet/a4Y4.webp))

**Live light**

- `a4XU` Sandbox Configuration / tablet / Live light ([picture](../../exports/boards/tablet/a4XU.webp))
- `a4Y6` Sandbox Configuration / tablet / Live light / Resetting ([picture](../../exports/boards/tablet/a4Y6.webp))
- `a4Y0` Sandbox Configuration / tablet / Live light / Saved ([picture](../../exports/boards/tablet/a4Y0.webp))

**Analyzer**

- `a4XW` Sandbox Configuration / tablet / Analyzer ([picture](../../exports/boards/tablet/a4XW.webp))
- `a4Y8` Sandbox Configuration / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a4Y8.webp))
- `a4Y2` Sandbox Configuration / tablet / Analyzer / Set error ([picture](../../exports/boards/tablet/a4Y2.webp))

### Phone

**Live dark**

- `a4XS` Sandbox Configuration / phone / Live dark ([picture](../../exports/boards/phone/a4XS.webp))
- `a4YE` Sandbox Configuration / phone / Live dark / Edited ([picture](../../exports/boards/phone/a4YE.webp))
- `a4YK` Sandbox Configuration / phone / Live dark / Reset dialog ([picture](../../exports/boards/phone/a4YK.webp))

**Live light**

- `a4YA` Sandbox Configuration / phone / Live light ([picture](../../exports/boards/phone/a4YA.webp))
- `a4YM` Sandbox Configuration / phone / Live light / Resetting ([picture](../../exports/boards/phone/a4YM.webp))
- `a4YG` Sandbox Configuration / phone / Live light / Saved ([picture](../../exports/boards/phone/a4YG.webp))

**Analyzer**

- `a4YC` Sandbox Configuration / phone / Analyzer ([picture](../../exports/boards/phone/a4YC.webp))
- `a4YO` Sandbox Configuration / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a4YO.webp))
- `a4YI` Sandbox Configuration / phone / Analyzer / Set error ([picture](../../exports/boards/phone/a4YI.webp))

## Paper components

- Page: CaBM PageSandboxConfig
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CaBF SandboxFrame.
- Family parts: CaBD SandboxSectionNav, CaBG SandboxPageBand, CaBI SandboxSettingRow, CaDI SandboxPanel.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: There is no market branch. `Sandbox.tsx` never reads the broker or the market, and `api_get_configs` sends the same five categories to every broker.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Charges words: Brokerage Calculator, brokerage plan and Total tax and charges on Indian brokers; Fee Calculator, venue fee and Total charges on crypto. One market per broker, never both on one page.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/SandboxCalculator.test.tsx`, `pages/SandboxCommissions.test.tsx`
