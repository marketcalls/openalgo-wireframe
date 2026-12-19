# /broker

- Route: `/broker`
- Page file: `frontend/src/pages/BrokerSelect.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 5.
- Boards: 28 (desktop 15, tablet 6, phone 7)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aV0` Select broker / desktop / Live dark ([picture](../../exports/boards/desktop/aV0.webp))
- `aY4` Select broker / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/aY4.webp))
- `aY3` Select broker / desktop / Live dark / No match ([picture](../../exports/boards/desktop/aY3.webp))
- `aY1` Select broker / desktop / Live dark / Sign out ([picture](../../exports/boards/desktop/aY1.webp))
- `aY0` Select broker / desktop / Live dark / Switch broker ([picture](../../exports/boards/desktop/aY0.webp))
- `a69U` Select broker / desktop / Live dark / Switch refused by the server ([picture](../../exports/boards/desktop/a69U.webp))

**Live light**

- `aV1` Select broker / desktop / Live light ([picture](../../exports/boards/desktop/aV1.webp))
- `aY2` Select broker / desktop / Live light / Login refused ([picture](../../exports/boards/desktop/aY2.webp))
- `a69Q` Select broker / desktop / Live light / Morning, no broker logged in ([picture](../../exports/boards/desktop/a69Q.webp))
- `a69W` Select broker / desktop / Live light / Open Dashboard refused, log in again ([picture](../../exports/boards/desktop/a69W.webp))
- `a6B6` Select broker / desktop / Live light / Signing out ([picture](../../exports/boards/desktop/a6B6.webp))

**Analyzer**

- `aV2` Select broker / desktop / Analyzer ([picture](../../exports/boards/desktop/aV2.webp))
- `a6B5` Select broker / desktop / Analyzer / Connecting ([picture](../../exports/boards/desktop/a6B5.webp))
- `a69S` Select broker / desktop / Analyzer / Page error ([picture](../../exports/boards/desktop/a69S.webp))

### Tablet

**Live dark**

- `a1D0` Select broker / tablet / Live dark ([picture](../../exports/boards/tablet/a1D0.webp))
- `a1F7` Select broker / tablet / Live dark / Switch broker ([picture](../../exports/boards/tablet/a1F7.webp))

**Live light**

- `a1D1` Select broker / tablet / Live light ([picture](../../exports/boards/tablet/a1D1.webp))
- `a6BG` Select broker / tablet / Live light / Morning, no broker logged in ([picture](../../exports/boards/tablet/a6BG.webp))
- `a1F8` Select broker / tablet / Live light / Sign out ([picture](../../exports/boards/tablet/a1F8.webp))

**Analyzer**

- `a1D2` Select broker / tablet / Analyzer ([picture](../../exports/boards/tablet/a1D2.webp))

### Phone

**Live dark**

- `a1GB` Select broker / phone / Live dark ([picture](../../exports/boards/phone/a1GB.webp))
- `a1IU` Select broker / phone / Live dark / Switch broker ([picture](../../exports/boards/phone/a1IU.webp))

**Live light**

- `a1GD` Select broker / phone / Live light ([picture](../../exports/boards/phone/a1GD.webp))
- `a1IV` Select broker / phone / Live light / Sign out ([picture](../../exports/boards/phone/a1IV.webp))

**Analyzer**

- `a1GE` Select broker / phone / Analyzer ([picture](../../exports/boards/phone/a1GE.webp))
- `a1IW` Select broker / phone / Analyzer / Login refused ([picture](../../exports/boards/phone/a1IW.webp))
- `a6BM` Select broker / phone / Analyzer / Morning, no broker logged in ([picture](../../exports/boards/phone/a6BM.webp))

## Paper components

- Page: Ca5U PageBrokerSelect
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).
- Library parts named on the page components: Ca1K Switch.
- Family parts: Ca5S BrokerCard, CaDV WarningDialog.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 81. "Login with" in the morning state: "Login with" on the first configured card is the single primary. Lands: No change.
- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone dialog footers stack below 640, as the app's DialogFooter and AlertDialogFooter do (flex-col-reverse); the boards draw Cancel and the action side by side. Build them stacked.

## Markets

- From the brief: The page does not branch on market (no `broker_type`, crypto or currency reference in the file).
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- stores: `authStore`, `brokerStore`
- API modules: `api/broker-config`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/BrokerSelect.test.tsx`
