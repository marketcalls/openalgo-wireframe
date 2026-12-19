# /broker/samco/auth

- Route: `/broker/samco/auth`
- Page file: `frontend/src/pages/SamcoAuth.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 8.
- Boards: 15 (desktop 7, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aVU` Connect to Samco / desktop / Live dark ([picture](../../exports/boards/desktop/aVU.webp))
- `aYG` Connect to Samco / desktop / Live dark / IP not registered ([picture](../../exports/boards/desktop/aYG.webp))

**Live light**

- `aVV` Connect to Samco / desktop / Live light ([picture](../../exports/boards/desktop/aVV.webp))
- `aYI` Connect to Samco / desktop / Live light / IP registered ([picture](../../exports/boards/desktop/aYI.webp))

**Analyzer**

- `aVW` Connect to Samco / desktop / Analyzer ([picture](../../exports/boards/desktop/aVW.webp))
- `a6AE` Connect to Samco / desktop / Analyzer / Verifying static IP ([picture](../../exports/boards/desktop/a6AE.webp))

### Tablet

**Live dark**

- `a1DQ` Connect to Samco / tablet / Live dark ([picture](../../exports/boards/tablet/a1DQ.webp))

**Live light**

- `a1DR` Connect to Samco / tablet / Live light ([picture](../../exports/boards/tablet/a1DR.webp))

**Analyzer**

- `a1DS` Connect to Samco / tablet / Analyzer ([picture](../../exports/boards/tablet/a1DS.webp))
- `a1FC` Connect to Samco / tablet / Analyzer / IP not registered ([picture](../../exports/boards/tablet/a1FC.webp))

### Phone

**Live dark**

- `a1H5` Connect to Samco / phone / Live dark ([picture](../../exports/boards/phone/a1H5.webp))

**Live light**

- `a1H6` Connect to Samco / phone / Live light ([picture](../../exports/boards/phone/a1H6.webp))

**Analyzer**

- `a1H7` Connect to Samco / phone / Analyzer ([picture](../../exports/boards/phone/a1H7.webp))
- `a1J3` Connect to Samco / phone / Analyzer / IP not registered ([picture](../../exports/boards/phone/a1J3.webp))

## Paper components

- Page: Ca5X PageSamcoAuth
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch; Samco is an Indian broker and "08:00 IST" is its own fixed session sentence. No crypto variant.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
