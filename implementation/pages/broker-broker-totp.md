# /broker/:broker/totp

- Route: `/broker/:broker/totp`
- Page file: `frontend/src/pages/BrokerTOTP.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 7.
- Boards: 18 (desktop 10, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aVK` Broker login / desktop / Live dark ([picture](../../exports/boards/desktop/aVK.webp))
- `a6A9` Broker login / desktop / Live dark / Authenticating ([picture](../../exports/boards/desktop/a6A9.webp))
- `aYE` Broker login / desktop / Live dark / Kotak NEO ([picture](../../exports/boards/desktop/aYE.webp))
- `a6A7` Broker login / desktop / Live dark / Motilal Oswal, required fields ([picture](../../exports/boards/desktop/a6A7.webp))

**Live light**

- `aVL` Broker login / desktop / Live light ([picture](../../exports/boards/desktop/aVL.webp))
- `a6A6` Broker login / desktop / Live light / IndMoney ([picture](../../exports/boards/desktop/a6A6.webp))
- `aYF` Broker login / desktop / Live light / Refused ([picture](../../exports/boards/desktop/aYF.webp))

**Analyzer**

- `aVM` Broker login / desktop / Analyzer ([picture](../../exports/boards/desktop/aVM.webp))
- `a6A8` Broker login / desktop / Analyzer / Session not loaded ([picture](../../exports/boards/desktop/a6A8.webp))

### Tablet

**Live dark**

- `a1DF` Broker login / tablet / Live dark ([picture](../../exports/boards/tablet/a1DF.webp))

**Live light**

- `a1DG` Broker login / tablet / Live light ([picture](../../exports/boards/tablet/a1DG.webp))
- `a1FB` Broker login / tablet / Live light / Kotak NEO ([picture](../../exports/boards/tablet/a1FB.webp))

**Analyzer**

- `a1DH` Broker login / tablet / Analyzer ([picture](../../exports/boards/tablet/a1DH.webp))

### Phone

**Live dark**

- `a1H2` Broker login / phone / Live dark ([picture](../../exports/boards/phone/a1H2.webp))

**Live light**

- `a1H3` Broker login / phone / Live light ([picture](../../exports/boards/phone/a1H3.webp))
- `a1J1` Broker login / phone / Live light / Kotak NEO ([picture](../../exports/boards/phone/a1J1.webp))

**Analyzer**

- `a1H4` Broker login / phone / Analyzer ([picture](../../exports/boards/phone/a1H4.webp))

## Paper components

- Page: Ca5W PageBrokerTOTP
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).
- Library parts named on the page components: Ca5F CodeEntry.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch; the crypto broker signs in with saved keys and never reaches this form. The "+91" prefix and broker field names are Indian brokers' own.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/BrokerTOTP.test.tsx`
