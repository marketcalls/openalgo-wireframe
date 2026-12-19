# /device

- Route: `/device`
- Page file: `frontend/src/pages/DeviceApprove.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 4.
- Boards: 29 (desktop 16, tablet 6, phone 7)

## Boards

### Desktop

**Live dark**

- `aUG` Sign in a device / desktop / Live dark ([picture](../../exports/boards/desktop/aUG.webp))
- `a6AH` Sign in a device / desktop / Live dark / Code expired ([picture](../../exports/boards/desktop/a6AH.webp))
- `aXR` Sign in a device / desktop / Live dark / Denied ([picture](../../exports/boards/desktop/aXR.webp))
- `aXO` Sign in a device / desktop / Live dark / Different network ([picture](../../exports/boards/desktop/aXO.webp))
- `aXP` Sign in a device / desktop / Live dark / Enter code ([picture](../../exports/boards/desktop/aXP.webp))
- `a6B2` Sign in a device / desktop / Live dark / Https only ([picture](../../exports/boards/desktop/a6B2.webp))
- `aXS` Sign in a device / desktop / Live dark / Turned off ([picture](../../exports/boards/desktop/aXS.webp))

**Live light**

- `aUH` Sign in a device / desktop / Live light ([picture](../../exports/boards/desktop/aUH.webp))
- `aXQ` Sign in a device / desktop / Live light / Approved ([picture](../../exports/boards/desktop/aXQ.webp))
- `a6B0` Sign in a device / desktop / Live light / Checks before approving ([picture](../../exports/boards/desktop/a6B0.webp))
- `a6AG` Sign in a device / desktop / Live light / Loading ([picture](../../exports/boards/desktop/a6AG.webp))
- `a6B3` Sign in a device / desktop / Live light / Not ready ([picture](../../exports/boards/desktop/a6B3.webp))

**Analyzer**

- `aUI` Sign in a device / desktop / Analyzer ([picture](../../exports/boards/desktop/aUI.webp))
- `a6B1` Sign in a device / desktop / Analyzer / Approvals locked ([picture](../../exports/boards/desktop/a6B1.webp))
- `aXT` Sign in a device / desktop / Analyzer / Different network ([picture](../../exports/boards/desktop/aXT.webp))
- `a6B4` Sign in a device / desktop / Analyzer / Not available ([picture](../../exports/boards/desktop/a6B4.webp))

### Tablet

**Live dark**

- `a1CR` Sign in a device / tablet / Live dark ([picture](../../exports/boards/tablet/a1CR.webp))
- `a1EV` Sign in a device / tablet / Live dark / Different network ([picture](../../exports/boards/tablet/a1EV.webp))

**Live light**

- `a1CS` Sign in a device / tablet / Live light ([picture](../../exports/boards/tablet/a1CS.webp))
- `a1F6` Sign in a device / tablet / Live light / Approved ([picture](../../exports/boards/tablet/a1F6.webp))

**Analyzer**

- `a1CT` Sign in a device / tablet / Analyzer ([picture](../../exports/boards/tablet/a1CT.webp))
- `a6BI` Sign in a device / tablet / Analyzer / Checks before approving ([picture](../../exports/boards/tablet/a6BI.webp))

### Phone

**Live dark**

- `a1FZ` Sign in a device / phone / Live dark ([picture](../../exports/boards/phone/a1FZ.webp))
- `a6BO` Sign in a device / phone / Live dark / Checks before approving ([picture](../../exports/boards/phone/a6BO.webp))
- `a1I5` Sign in a device / phone / Live dark / Different network ([picture](../../exports/boards/phone/a1I5.webp))
- `a1I4` Sign in a device / phone / Live dark / First screen ([picture](../../exports/boards/phone/a1I4.webp))

**Live light**

- `a1G0` Sign in a device / phone / Live light ([picture](../../exports/boards/phone/a1G0.webp))
- `a1I7` Sign in a device / phone / Live light / Approved ([picture](../../exports/boards/phone/a1I7.webp))

**Analyzer**

- `a1G1` Sign in a device / phone / Analyzer ([picture](../../exports/boards/phone/a1G1.webp))

## Paper components

- Page: Ca5P PageDeviceApprove
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch. A device is linked to the OpenAlgo account, not to the broker (approve-a-device.md section 2).
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `authStore`
- API modules: `api/devices`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/DeviceApprove.test.tsx`
