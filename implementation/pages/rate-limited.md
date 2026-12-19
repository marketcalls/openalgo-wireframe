# /rate-limited

- Route: `/rate-limited`
- Page file: `frontend/src/pages/RateLimited.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 10.
- Boards: 12 (desktop 4, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `aWL` Too many requests / desktop / Live dark ([picture](../../exports/boards/desktop/aWL.webp))
- `aYK` Too many requests / desktop / Live dark / Ready ([picture](../../exports/boards/desktop/aYK.webp))

**Live light**

- `aWM` Too many requests / desktop / Live light ([picture](../../exports/boards/desktop/aWM.webp))

**Analyzer**

- `aWN` Too many requests / desktop / Analyzer ([picture](../../exports/boards/desktop/aWN.webp))

### Tablet

**Live dark**

- `a1EA` Too many requests / tablet / Live dark ([picture](../../exports/boards/tablet/a1EA.webp))
- `a1FD` Too many requests / tablet / Live dark / Ready ([picture](../../exports/boards/tablet/a1FD.webp))

**Live light**

- `a1ED` Too many requests / tablet / Live light ([picture](../../exports/boards/tablet/a1ED.webp))

**Analyzer**

- `a1EE` Too many requests / tablet / Analyzer ([picture](../../exports/boards/tablet/a1EE.webp))

### Phone

**Live dark**

- `a1HH` Too many requests / phone / Live dark ([picture](../../exports/boards/phone/a1HH.webp))
- `a1J4` Too many requests / phone / Live dark / Ready ([picture](../../exports/boards/phone/a1J4.webp))

**Live light**

- `a1HI` Too many requests / phone / Live light ([picture](../../exports/boards/phone/a1HI.webp))

**Analyzer**

- `a1HJ` Too many requests / phone / Analyzer ([picture](../../exports/boards/phone/a1HJ.webp))

## Paper components

- Page: Ca60 PageRateLimited
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).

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

- every request, route, query key, store field, toast category, accessible role and name, and test id
