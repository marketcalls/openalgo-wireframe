# /sandbox/calculator

- Route: `/sandbox/calculator`
- Page file: `frontend/src/pages/SandboxCalculator.tsx`
- Layout: Layout (the app shell)
- Family: sandbox. Brief: [sandbox.md](../../docs/briefs/sandbox.md), section 4.
- Boards: 45 (desktop 15, tablet 15, phone 15)

## Boards

### Desktop

**Live dark**

- `a2J5` Brokerage Calculator / desktop / Live dark ([picture](../../exports/boards/desktop/a2J5.webp))
- `a2N3` Brokerage Calculator / desktop / Live dark / Commodities ([picture](../../exports/boards/desktop/a2N3.webp))
- `a2JX` Fee Calculator / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a2JX.webp))
- `a2N9` Fee Calculator / desktop / Live dark / Crypto broker / No fee ([picture](../../exports/boards/desktop/a2N9.webp))
- `a2N6` Brokerage Calculator / desktop / Live dark / Pricing ([picture](../../exports/boards/desktop/a2N6.webp))

**Live light**

- `a2JL` Brokerage Calculator / desktop / Live light ([picture](../../exports/boards/desktop/a2JL.webp))
- `a2N1` Brokerage Calculator / desktop / Live light / Charges off ([picture](../../exports/boards/desktop/a2N1.webp))
- `a2JY` Fee Calculator / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a2JY.webp))
- `a2N4` Brokerage Calculator / desktop / Live light / Invalid entry ([picture](../../exports/boards/desktop/a2N4.webp))
- `a2N7` Brokerage Calculator / desktop / Live light / Loading ([picture](../../exports/boards/desktop/a2N7.webp))

**Analyzer**

- `a2JN` Brokerage Calculator / desktop / Analyzer ([picture](../../exports/boards/desktop/a2JN.webp))
- `a2N5` Brokerage Calculator / desktop / Analyzer / Card error ([picture](../../exports/boards/desktop/a2N5.webp))
- `a2K0` Fee Calculator / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a2K0.webp))
- `a2N2` Brokerage Calculator / desktop / Analyzer / Currency ([picture](../../exports/boards/desktop/a2N2.webp))
- `a2N8` Brokerage Calculator / desktop / Analyzer / Load error ([picture](../../exports/boards/desktop/a2N8.webp))

### Tablet

**Live dark**

- `a59F` Brokerage Calculator / tablet / Live dark ([picture](../../exports/boards/tablet/a59F.webp))
- `a59X` Brokerage Calculator / tablet / Live dark / Commodities ([picture](../../exports/boards/tablet/a59X.webp))
- `a59N` Fee Calculator / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a59N.webp))
- `a5A9` Fee Calculator / tablet / Live dark / Crypto broker / No fee ([picture](../../exports/boards/tablet/a5A9.webp))
- `a5A3` Brokerage Calculator / tablet / Live dark / Pricing ([picture](../../exports/boards/tablet/a5A3.webp))

**Live light**

- `a59J` Brokerage Calculator / tablet / Live light ([picture](../../exports/boards/tablet/a59J.webp))
- `a59T` Brokerage Calculator / tablet / Live light / Charges off ([picture](../../exports/boards/tablet/a59T.webp))
- `a59P` Fee Calculator / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a59P.webp))
- `a59Z` Brokerage Calculator / tablet / Live light / Invalid entry ([picture](../../exports/boards/tablet/a59Z.webp))
- `a5A5` Brokerage Calculator / tablet / Live light / Loading ([picture](../../exports/boards/tablet/a5A5.webp))

**Analyzer**

- `a59L` Brokerage Calculator / tablet / Analyzer ([picture](../../exports/boards/tablet/a59L.webp))
- `a5A1` Brokerage Calculator / tablet / Analyzer / Card error ([picture](../../exports/boards/tablet/a5A1.webp))
- `a59R` Fee Calculator / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a59R.webp))
- `a59V` Brokerage Calculator / tablet / Analyzer / Currency ([picture](../../exports/boards/tablet/a59V.webp))
- `a5A7` Brokerage Calculator / tablet / Analyzer / Load error ([picture](../../exports/boards/tablet/a5A7.webp))

### Phone

**Live dark**

- `a59H` Brokerage Calculator / phone / Live dark ([picture](../../exports/boards/phone/a59H.webp))
- `a5AP` Brokerage Calculator / phone / Live dark / Commodities ([picture](../../exports/boards/phone/a5AP.webp))
- `a5AF` Fee Calculator / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a5AF.webp))
- `a5B1` Fee Calculator / phone / Live dark / Crypto broker / No fee ([picture](../../exports/boards/phone/a5B1.webp))
- `a5AV` Brokerage Calculator / phone / Live dark / Pricing ([picture](../../exports/boards/phone/a5AV.webp))

**Live light**

- `a5AB` Brokerage Calculator / phone / Live light ([picture](../../exports/boards/phone/a5AB.webp))
- `a5AL` Brokerage Calculator / phone / Live light / Charges off ([picture](../../exports/boards/phone/a5AL.webp))
- `a5AH` Fee Calculator / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a5AH.webp))
- `a5AR` Brokerage Calculator / phone / Live light / Invalid entry ([picture](../../exports/boards/phone/a5AR.webp))
- `a5AX` Brokerage Calculator / phone / Live light / Loading ([picture](../../exports/boards/phone/a5AX.webp))

**Analyzer**

- `a5AD` Brokerage Calculator / phone / Analyzer ([picture](../../exports/boards/phone/a5AD.webp))
- `a5AT` Brokerage Calculator / phone / Analyzer / Card error ([picture](../../exports/boards/phone/a5AT.webp))
- `a5AJ` Fee Calculator / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a5AJ.webp))
- `a5AN` Brokerage Calculator / phone / Analyzer / Currency ([picture](../../exports/boards/phone/a5AN.webp))
- `a5AZ` Brokerage Calculator / phone / Analyzer / Load error ([picture](../../exports/boards/phone/a5AZ.webp))

## Paper components

- Page: CaC3 PageSandboxCalculator
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CaBF SandboxFrame.
- Family parts: CaBD SandboxSectionNav, CaBG SandboxPageBand, CaC2 SandboxCalcCard, CaDI SandboxPanel.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: This page branches on the market today (`plan.market`, `:104-106`). Draw a "Crypto broker" row.
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Charges words: Brokerage Calculator, brokerage plan and Total tax and charges on Indian brokers; Fee Calculator, venue fee and Total charges on crypto. One market per broker, never both on one page.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- stores: `authStore`
- API modules: `api/sandbox-charges`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/SandboxCalculator.test.tsx`
