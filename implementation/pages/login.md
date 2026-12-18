# /login

- Route: `/login`
- Page file: `frontend/src/pages/Login.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 2.
- Boards: 19 (desktop 9, tablet 5, phone 5)

## Boards

### Desktop

**Live dark**

- `a6AW` Sign-in toasts / desktop / Live dark ([picture](../../exports/boards/desktop/a6AW.webp))
- `aTJ` Sign in / desktop / Live dark ([picture](../../exports/boards/desktop/aTJ.webp))
- `a6A0` Sign in / desktop / Live dark / Password shown, signing in ([picture](../../exports/boards/desktop/a6A0.webp))
- `aX0` Sign in / desktop / Live dark / Two-factor ([picture](../../exports/boards/desktop/aX0.webp))

**Live light**

- `aTL` Sign in / desktop / Live light ([picture](../../exports/boards/desktop/aTL.webp))
- `aX1` Sign in / desktop / Live light / Error ([picture](../../exports/boards/desktop/aX1.webp))

**Analyzer**

- `aTM` Sign in / desktop / Analyzer ([picture](../../exports/boards/desktop/aTM.webp))
- `aX2` Sign in / desktop / Analyzer / Checking ([picture](../../exports/boards/desktop/aX2.webp))
- `a6A2` Sign in / desktop / Analyzer / Two-factor expired ([picture](../../exports/boards/desktop/a6A2.webp))

### Tablet

**Live dark**

- `a1AS` Sign in / tablet / Live dark ([picture](../../exports/boards/tablet/a1AS.webp))
- `a1EO` Sign in / tablet / Live dark / Two-factor ([picture](../../exports/boards/tablet/a1EO.webp))

**Live light**

- `a1CC` Sign in / tablet / Live light ([picture](../../exports/boards/tablet/a1CC.webp))
- `a1EP` Sign in / tablet / Live light / Error ([picture](../../exports/boards/tablet/a1EP.webp))

**Analyzer**

- `a1CD` Sign in / tablet / Analyzer ([picture](../../exports/boards/tablet/a1CD.webp))

### Phone

**Live dark**

- `a1AU` Sign in / phone / Live dark ([picture](../../exports/boards/phone/a1AU.webp))
- `a1HX` Sign in / phone / Live dark / Two-factor ([picture](../../exports/boards/phone/a1HX.webp))

**Live light**

- `a1FP` Sign in / phone / Live light ([picture](../../exports/boards/phone/a1FP.webp))
- `a1HY` Sign in / phone / Live light / Error ([picture](../../exports/boards/phone/a1HY.webp))

**Analyzer**

- `a1FQ` Sign in / phone / Analyzer ([picture](../../exports/boards/phone/a1FQ.webp))

## Paper components

- Page: Ca5I PageLogin
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, then the page body.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 82. The 48 top band in SignInFrame: keep it. Lands: No change.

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
- stores: `authStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
