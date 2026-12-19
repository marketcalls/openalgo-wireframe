# /error

- Route: `/error`
- Page file: `frontend/src/pages/ServerError.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 9.
- Boards: 10 (desktop 4, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `aWI` Server error / desktop / Live dark ([picture](../../exports/boards/desktop/aWI.webp))

**Live light**

- `aWJ` Server error / desktop / Live light ([picture](../../exports/boards/desktop/aWJ.webp))
- `a6AF` Server error / desktop / Live light / Logging out ([picture](../../exports/boards/desktop/a6AF.webp))

**Analyzer**

- `aWK` Server error / desktop / Analyzer ([picture](../../exports/boards/desktop/aWK.webp))

### Tablet

**Live dark**

- `a1DT` Server error / tablet / Live dark ([picture](../../exports/boards/tablet/a1DT.webp))

**Live light**

- `a1DU` Server error / tablet / Live light ([picture](../../exports/boards/tablet/a1DU.webp))

**Analyzer**

- `a1DV` Server error / tablet / Analyzer ([picture](../../exports/boards/tablet/a1DV.webp))

### Phone

**Live dark**

- `a1HE` Server error / phone / Live dark ([picture](../../exports/boards/phone/a1HE.webp))

**Live light**

- `a1HF` Server error / phone / Live light ([picture](../../exports/boards/phone/a1HF.webp))

**Analyzer**

- `a1HG` Server error / phone / Analyzer ([picture](../../exports/boards/phone/a1HG.webp))

## Paper components

- Page: Ca5Y PageServerError
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).
- Family parts: Ca5G QuickLinkList.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch. No crypto variant.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
