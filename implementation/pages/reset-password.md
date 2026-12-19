# /reset-password

- Route: `/reset-password`
- Page file: `frontend/src/pages/ResetPassword.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 3.
- Boards: 25 (desktop 12, tablet 7, phone 6)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aTX` Reset password / desktop / Live dark ([picture](../../exports/boards/desktop/aTX.webp))
- `aXH` Reset password / desktop / Live dark / New password ([picture](../../exports/boards/desktop/aXH.webp))
- `a6AZ` Reset password / desktop / Live dark / Reset link expired ([picture](../../exports/boards/desktop/a6AZ.webp))
- `aXD` Reset password / desktop / Live dark / TOTP code ([picture](../../exports/boards/desktop/aXD.webp))
- `aXC` Reset password / desktop / Live dark / Verification method ([picture](../../exports/boards/desktop/aXC.webp))

**Live light**

- `aTY` Reset password / desktop / Live light ([picture](../../exports/boards/desktop/aTY.webp))
- `aXE` Reset password / desktop / Live light / Email sent ([picture](../../exports/boards/desktop/aXE.webp))
- `a69Y` Reset password / desktop / Live light / Success ([picture](../../exports/boards/desktop/a69Y.webp))

**Analyzer**

- `aTZ` Reset password / desktop / Analyzer ([picture](../../exports/boards/desktop/aTZ.webp))
- `aXI` Reset password / desktop / Analyzer / Email reset refused ([picture](../../exports/boards/desktop/aXI.webp))
- `a6AY` Reset password / desktop / Analyzer / Processing ([picture](../../exports/boards/desktop/a6AY.webp))

### Tablet

**Live dark**

- `a1CO` Reset password / tablet / Live dark ([picture](../../exports/boards/tablet/a1CO.webp))
- `a1EU` Reset password / tablet / Live dark / Email reset refused ([picture](../../exports/boards/tablet/a1EU.webp))
- `a1ER` Reset password / tablet / Live dark / Verification method ([picture](../../exports/boards/tablet/a1ER.webp))

**Live light**

- `a1CP` Reset password / tablet / Live light ([picture](../../exports/boards/tablet/a1CP.webp))
- `a1ES` Reset password / tablet / Live light / Email sent ([picture](../../exports/boards/tablet/a1ES.webp))

**Analyzer**

- `a1CQ` Reset password / tablet / Analyzer ([picture](../../exports/boards/tablet/a1CQ.webp))
- `a1ET` Reset password / tablet / Analyzer / New password ([picture](../../exports/boards/tablet/a1ET.webp))

### Phone

**Live dark**

- `a1FW` Reset password / phone / Live dark ([picture](../../exports/boards/phone/a1FW.webp))
- `a1I0` Reset password / phone / Live dark / Verification method ([picture](../../exports/boards/phone/a1I0.webp))

**Live light**

- `a1FX` Reset password / phone / Live light ([picture](../../exports/boards/phone/a1FX.webp))
- `a1I2` Reset password / phone / Live light / Email sent ([picture](../../exports/boards/phone/a1I2.webp))

**Analyzer**

- `a1FY` Reset password / phone / Analyzer ([picture](../../exports/boards/phone/a1FY.webp))
- `a1I3` Reset password / phone / Analyzer / New password ([picture](../../exports/boards/phone/a1I3.webp))

## Paper components

- Page: Ca5M PageResetPassword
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

- From the brief: No market branch. No crypto variant.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
