# /broker/config

- Route: `/broker/config`
- Page file: `frontend/src/pages/BrokerConfig.tsx`
- Layout: none (public route)
- Family: sign-in. Brief: [sign-in.md](../../docs/briefs/sign-in.md), section 6.
- Boards: 24 (desktop 12, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `aVE` Broker configuration / desktop / Live dark ([picture](../../exports/boards/desktop/aVE.webp))
- `aYB` Broker configuration / desktop / Live dark / Forget broker ([picture](../../exports/boards/desktop/aYB.webp))
- `aYA` Broker configuration / desktop / Live dark / New key and API plan ([picture](../../exports/boards/desktop/aYA.webp))
- `a6AM` Broker configuration / desktop / Live dark / New keys, end session ([picture](../../exports/boards/desktop/a6AM.webp))
- `a6AQ` Broker configuration / desktop / Live dark / Saving ([picture](../../exports/boards/desktop/a6AQ.webp))

**Live light**

- `aVF` Broker configuration / desktop / Live light ([picture](../../exports/boards/desktop/aVF.webp))
- `a6AN` Broker configuration / desktop / Live light / First save, CompositEdge ([picture](../../exports/boards/desktop/a6AN.webp))
- `aYC` Broker configuration / desktop / Live light / No broker chosen ([picture](../../exports/boards/desktop/aYC.webp))
- `a6AP` Broker configuration / desktop / Live light / Prime plan saved ([picture](../../exports/boards/desktop/a6AP.webp))

**Analyzer**

- `aVG` Broker configuration / desktop / Analyzer ([picture](../../exports/boards/desktop/aVG.webp))
- `a6AO` Broker configuration / desktop / Analyzer / Forget refused, keys in .env ([picture](../../exports/boards/desktop/a6AO.webp))
- `aYD` Broker configuration / desktop / Analyzer / Saved ([picture](../../exports/boards/desktop/aYD.webp))

### Tablet

**Live dark**

- `a1DA` Broker configuration / tablet / Live dark ([picture](../../exports/boards/tablet/a1DA.webp))
- `a6BK` Broker configuration / tablet / Live dark / First save, CompositEdge ([picture](../../exports/boards/tablet/a6BK.webp))
- `a1FA` Broker configuration / tablet / Live dark / Forget broker ([picture](../../exports/boards/tablet/a1FA.webp))

**Live light**

- `a1DC` Broker configuration / tablet / Live light ([picture](../../exports/boards/tablet/a1DC.webp))

**Analyzer**

- `a1DE` Broker configuration / tablet / Analyzer ([picture](../../exports/boards/tablet/a1DE.webp))
- `a1F9` Broker configuration / tablet / Analyzer / New key and API plan ([picture](../../exports/boards/tablet/a1F9.webp))

### Phone

**Live dark**

- `a1GG` Broker configuration / phone / Live dark ([picture](../../exports/boards/phone/a1GG.webp))
- `a1IZ` Broker configuration / phone / Live dark / Forget broker ([picture](../../exports/boards/phone/a1IZ.webp))

**Live light**

- `a1GI` Broker configuration / phone / Live light ([picture](../../exports/boards/phone/a1GI.webp))
- `a6BQ` Broker configuration / phone / Live light / First save, CompositEdge ([picture](../../exports/boards/phone/a6BQ.webp))

**Analyzer**

- `a1GJ` Broker configuration / phone / Analyzer ([picture](../../exports/boards/phone/a1GJ.webp))
- `a1IX` Broker configuration / phone / Analyzer / New key and API plan ([picture](../../exports/boards/phone/a1IX.webp))

## Paper components

- Page: Ca5V PageBrokerConfig
- Shell: No app shell. SignInFrame Ca5B is a new wrapper: Analyzer tape, a 48 top band with the wordmark, the page body, then PublicFooter Ca5A, the footer the home page ends with (decision 109).
- Library parts named on the page components: Ca15 Dialog.
- Shell parts named on the page components: Ca5B SignInFrame.
- Family parts: CaDV WarningDialog.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.
- 82. The 48 top band in SignInFrame: keep it. Lands: No change.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: library fix (SignInFrame).

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone dialog footers stack below 640, as the app's DialogFooter and AlertDialogFooter do (flex-col-reverse); the boards draw Cancel and the action side by side. Build them stacked.
- Use automatic: use the library rotate-ccw icon; the board still draws a local glyph.

## Markets

- From the brief: No market branch.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- stores: `authStore`, `brokerStore`
- API modules: `api/broker-config`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/BrokerConfig.test.tsx`
