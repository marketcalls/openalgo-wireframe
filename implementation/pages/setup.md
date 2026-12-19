# /setup

- Route: `/setup`
- Page file: `frontend/src/pages/Setup.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 1.
- Boards: 15 (desktop 7, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aTP` Initial setup / desktop / Live dark ([picture](../../exports/boards/desktop/aTP.webp))
- `aX4` Initial setup / desktop / Live dark / Error ([picture](../../exports/boards/desktop/aX4.webp))
- `aX3` Initial setup / desktop / Live dark / Typing ([picture](../../exports/boards/desktop/aX3.webp))

**Live light**

- `aTQ` Initial setup / desktop / Live light ([picture](../../exports/boards/desktop/aTQ.webp))
- `a6A4` Initial setup / desktop / Live light / Creating account ([picture](../../exports/boards/desktop/a6A4.webp))

**Analyzer**

- `aTR` Initial setup / desktop / Analyzer ([picture](../../exports/boards/desktop/aTR.webp))

### Tablet

**Live dark**

- `a1BY` Initial setup / tablet / Live dark ([picture](../../exports/boards/tablet/a1BY.webp))

**Live light**

- `a1C6` Initial setup / tablet / Live light ([picture](../../exports/boards/tablet/a1C6.webp))

**Analyzer**

- `a1C9` Initial setup / tablet / Analyzer ([picture](../../exports/boards/tablet/a1C9.webp))
- `a1EQ` Initial setup / tablet / Analyzer / Typing ([picture](../../exports/boards/tablet/a1EQ.webp))

### Phone

**Live dark**

- `a1FM` Initial setup / phone / Live dark ([picture](../../exports/boards/phone/a1FM.webp))

**Live light**

- `a1FN` Initial setup / phone / Live light ([picture](../../exports/boards/phone/a1FN.webp))

**Analyzer**

- `a1FO` Initial setup / phone / Analyzer ([picture](../../exports/boards/phone/a1FO.webp))
- `a1HW` Initial setup / phone / Analyzer / Typing ([picture](../../exports/boards/phone/a1HW.webp))

## Paper components

- Page: Ca5J PageSetup
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).
- Family parts: Ca5D PasswordRequirements.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.
- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch (grep of the file for crypto, broker_type, currency: nothing). No crypto variant.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
