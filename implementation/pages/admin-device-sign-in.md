# /admin/device-sign-in

- Route: `/admin/device-sign-in`
- Page file: `frontend/src/pages/admin/DeviceSignIn.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 7.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `a2JF` Device sign-in / desktop / Live dark ([picture](../../exports/boards/desktop/a2JF.webp))
- `a2LT` Device sign-in / desktop / Live dark / advanced ([picture](../../exports/boards/desktop/a2LT.webp))

**Live light**

- `a2JG` Device sign-in / desktop / Live light ([picture](../../exports/boards/desktop/a2JG.webp))
- `a2LU` Device sign-in / desktop / Live light / field error ([picture](../../exports/boards/desktop/a2LU.webp))
- `a2LP` Device sign-in / desktop / Live light / on ([picture](../../exports/boards/desktop/a2LP.webp))

**Analyzer**

- `a2JH` Device sign-in / desktop / Analyzer ([picture](../../exports/boards/desktop/a2JH.webp))
- `a2LR` Device sign-in / desktop / Analyzer / dirty ([picture](../../exports/boards/desktop/a2LR.webp))
- `a2LV` Device sign-in / desktop / Analyzer / not ready ([picture](../../exports/boards/desktop/a2LV.webp))

### Tablet

**Live dark**

- `a5HP` Device sign-in / tablet / Live dark ([picture](../../exports/boards/tablet/a5HP.webp))
- `a5I2` Device sign-in / tablet / Live dark / advanced ([picture](../../exports/boards/tablet/a5I2.webp))

**Live light**

- `a5HU` Device sign-in / tablet / Live light ([picture](../../exports/boards/tablet/a5HU.webp))
- `a5I4` Device sign-in / tablet / Live light / field error ([picture](../../exports/boards/tablet/a5I4.webp))
- `a5HY` Device sign-in / tablet / Live light / on ([picture](../../exports/boards/tablet/a5HY.webp))

**Analyzer**

- `a5HW` Device sign-in / tablet / Analyzer ([picture](../../exports/boards/tablet/a5HW.webp))
- `a5I0` Device sign-in / tablet / Analyzer / dirty ([picture](../../exports/boards/tablet/a5I0.webp))
- `a5I6` Device sign-in / tablet / Analyzer / not ready ([picture](../../exports/boards/tablet/a5I6.webp))

### Phone

**Live dark**

- `a5HS` Device sign-in / phone / Live dark ([picture](../../exports/boards/phone/a5HS.webp))
- `a5IG` Device sign-in / phone / Live dark / advanced ([picture](../../exports/boards/phone/a5IG.webp))

**Live light**

- `a5I8` Device sign-in / phone / Live light ([picture](../../exports/boards/phone/a5I8.webp))
- `a5II` Device sign-in / phone / Live light / field error ([picture](../../exports/boards/phone/a5II.webp))
- `a5IC` Device sign-in / phone / Live light / on ([picture](../../exports/boards/phone/a5IC.webp))

**Analyzer**

- `a5IA` Device sign-in / phone / Analyzer ([picture](../../exports/boards/phone/a5IA.webp))
- `a5IE` Device sign-in / phone / Analyzer / dirty ([picture](../../exports/boards/phone/a5IE.webp))
- `a5IK` Device sign-in / phone / Analyzer / not ready ([picture](../../exports/boards/phone/a5IK.webp))

## Paper components

- Page: CaC4 PageDeviceSignIn
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Library parts named on the page components: Ca14 InlineAlert, CaV StatusPill.
- Family parts: CaBZ AdminSettingRow, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch. "Trading" is the device's permission, market-neutral.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/admin/DeviceSignIn.test.tsx`
