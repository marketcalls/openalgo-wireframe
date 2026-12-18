# /devices

- Route: `/devices`
- Page file: `frontend/src/pages/ConnectedDevices.tsx`
- Layout: Layout (the app shell)
- Family: account. Brief: [account.md](../../docs/briefs/account.md), section 3.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c2BW` Connected devices / desktop / Live dark ([picture](../../exports/boards/desktop/c2BW.webp))
- `a2DZ` Connected devices / desktop / Live dark / Sign out one device ([picture](../../exports/boards/desktop/a2DZ.webp))
- `a2DT` Connected devices / desktop / Live dark / Trading off for devices ([picture](../../exports/boards/desktop/a2DT.webp))

**Live light**

- `c2BX` Connected devices / desktop / Live light ([picture](../../exports/boards/desktop/c2BX.webp))
- `a2DV` Connected devices / desktop / Live light / Load error ([picture](../../exports/boards/desktop/a2DV.webp))
- `a2DP` Connected devices / desktop / Live light / No devices ([picture](../../exports/boards/desktop/a2DP.webp))
- `a2E1` Connected devices / desktop / Live light / Sign out all devices ([picture](../../exports/boards/desktop/a2E1.webp))

**Analyzer**

- `c2BY` Connected devices / desktop / Analyzer ([picture](../../exports/boards/desktop/c2BY.webp))
- `a2DR` Connected devices / desktop / Analyzer / Device sign-in off ([picture](../../exports/boards/desktop/a2DR.webp))
- `a2DX` Connected devices / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/a2DX.webp))
- `a2E3` Connected devices / desktop / Analyzer / Signed out toast ([picture](../../exports/boards/desktop/a2E3.webp))

### Tablet

**Live dark**

- `a51E` Connected devices / tablet / Live dark ([picture](../../exports/boards/tablet/a51E.webp))
- `a52J` Connected devices / tablet / Live dark / Sign out one device ([picture](../../exports/boards/tablet/a52J.webp))
- `a52D` Connected devices / tablet / Live dark / Trading off for devices ([picture](../../exports/boards/tablet/a52D.webp))

**Live light**

- `a525` Connected devices / tablet / Live light ([picture](../../exports/boards/tablet/a525.webp))
- `a52F` Connected devices / tablet / Live light / Load error ([picture](../../exports/boards/tablet/a52F.webp))
- `a529` Connected devices / tablet / Live light / No devices ([picture](../../exports/boards/tablet/a529.webp))
- `a52L` Connected devices / tablet / Live light / Sign out all devices ([picture](../../exports/boards/tablet/a52L.webp))

**Analyzer**

- `a527` Connected devices / tablet / Analyzer ([picture](../../exports/boards/tablet/a527.webp))
- `a52B` Connected devices / tablet / Analyzer / Device sign-in off ([picture](../../exports/boards/tablet/a52B.webp))
- `a52H` Connected devices / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a52H.webp))
- `a52N` Connected devices / tablet / Analyzer / Signed out toast ([picture](../../exports/boards/tablet/a52N.webp))

### Phone

**Live dark**

- `a54Z` Connected devices / phone / Live dark ([picture](../../exports/boards/phone/a54Z.webp))
- `a565` Connected devices / phone / Live dark / Sign out one device ([picture](../../exports/boards/phone/a565.webp))
- `a55Z` Connected devices / phone / Live dark / Trading off for devices ([picture](../../exports/boards/phone/a55Z.webp))

**Live light**

- `a55R` Connected devices / phone / Live light ([picture](../../exports/boards/phone/a55R.webp))
- `a561` Connected devices / phone / Live light / Load error ([picture](../../exports/boards/phone/a561.webp))
- `a55V` Connected devices / phone / Live light / No devices ([picture](../../exports/boards/phone/a55V.webp))
- `a567` Connected devices / phone / Live light / Sign out all devices ([picture](../../exports/boards/phone/a567.webp))

**Analyzer**

- `a55T` Connected devices / phone / Analyzer ([picture](../../exports/boards/phone/a55T.webp))
- `a55X` Connected devices / phone / Analyzer / Device sign-in off ([picture](../../exports/boards/phone/a55X.webp))
- `a563` Connected devices / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a563.webp))
- `a569` Connected devices / phone / Analyzer / Signed out toast ([picture](../../exports/boards/phone/a569.webp))

## Paper components

- Page: CcB7 PageDevices
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcA9 AccountShell.
- Library parts named on the page components: Ca14 InlineAlert, CaB Icon.
- Family parts: CcAB AccountGlyph, CcB5 DeviceRow.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone dialog footers stack below 640, as the app's DialogFooter and AlertDialogFooter do (flex-col-reverse); the boards draw Cancel and the action side by side. Build them stacked.

## Markets

- From the brief: No branch. Dates always IST in `en-IN` (lib/deviceText.ts:8-13), on every broker.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Leverage is a crypto idea: the page and its rail entry show only for brokers with leverage_config.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/devices`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/ConnectedDevices.test.tsx`
