# /playground

- Route: `/playground`
- Page file: `frontend/src/pages/Playground.tsx`
- Layout: FullWidthLayout (full screen)
- Family: developer. Brief: [developer.md](../../docs/briefs/developer.md), section A.
- Boards: 34 (desktop 11, tablet 11, phone 12)

## Boards

### Desktop

**Live dark**

- `a35S` Playground / desktop / Live dark ([picture](../../exports/boards/desktop/a35S.webp))
- `a377` Playground / desktop / Live dark / 400 Error ([picture](../../exports/boards/desktop/a377.webp))
- `a37A` Playground / desktop / Live dark / Confirm Logout ([picture](../../exports/boards/desktop/a37A.webp))
- `a35Y` Playground / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a35Y.webp))
- `a374` Playground / desktop / Live dark / Empty, no key ([picture](../../exports/boards/desktop/a374.webp))
- `a37E` Playground / desktop / Live dark / WebSocket, authenticated ([picture](../../exports/boards/desktop/a37E.webp))
- `a37G` Playground / desktop / Live dark / WebSocket, idle ([picture](../../exports/boards/desktop/a37G.webp))

**Live light**

- `a35U` Playground / desktop / Live light ([picture](../../exports/boards/desktop/a35U.webp))
- `a360` Playground / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a360.webp))

**Analyzer**

- `a35W` Playground / desktop / Analyzer ([picture](../../exports/boards/desktop/a35W.webp))
- `a362` Playground / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a362.webp))

### Tablet

**Live dark**

- `a3CV` Playground / tablet / Live dark ([picture](../../exports/boards/tablet/a3CV.webp))
- `a5GY` Playground / tablet / Live dark / 400 Error ([picture](../../exports/boards/tablet/a5GY.webp))
- `a5H0` Playground / tablet / Live dark / Confirm Logout ([picture](../../exports/boards/tablet/a5H0.webp))
- `a3GA` Playground / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3GA.webp))
- `a5GW` Playground / tablet / Live dark / Empty, no key ([picture](../../exports/boards/tablet/a5GW.webp))
- `a5H2` Playground / tablet / Live dark / WebSocket, authenticated ([picture](../../exports/boards/tablet/a5H2.webp))
- `a5H4` Playground / tablet / Live dark / WebSocket, idle ([picture](../../exports/boards/tablet/a5H4.webp))

**Live light**

- `a3G6` Playground / tablet / Live light ([picture](../../exports/boards/tablet/a3G6.webp))
- `a3GC` Playground / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3GC.webp))

**Analyzer**

- `a3G8` Playground / tablet / Analyzer ([picture](../../exports/boards/tablet/a3G8.webp))
- `a3GE` Playground / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3GE.webp))

### Phone

**Live dark**

- `a3D2` Playground / phone / Live dark ([picture](../../exports/boards/phone/a3D2.webp))
- `a5JC` Playground / phone / Live dark / 400 Error ([picture](../../exports/boards/phone/a5JC.webp))
- `a5JE` Playground / phone / Live dark / Confirm Logout ([picture](../../exports/boards/phone/a5JE.webp))
- `a3H2` Playground / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3H2.webp))
- `a5JA` Playground / phone / Live dark / Empty, no key ([picture](../../exports/boards/phone/a5JA.webp))
- `a5JK` Playground / phone / Live dark / Endpoint sheet open ([picture](../../exports/boards/phone/a5JK.webp))
- `a5JG` Playground / phone / Live dark / WebSocket, authenticated ([picture](../../exports/boards/phone/a5JG.webp))
- `a5JI` Playground / phone / Live dark / WebSocket, idle ([picture](../../exports/boards/phone/a5JI.webp))

**Live light**

- `a3GY` Playground / phone / Live light ([picture](../../exports/boards/phone/a3GY.webp))
- `a3H4` Playground / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a3H4.webp))

**Analyzer**

- `a3H0` Playground / phone / Analyzer ([picture](../../exports/boards/phone/a3H0.webp))
- `a3H6` Playground / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a3H6.webp))

## Paper components

- Page: CaCQ PagePlayground
- Shell: Stays outside the app shell in FullWidthLayout: its own band with Dashboard, the request tabs and AccountControls.
- Library parts named on the page components: Ca1D IconButton, Ca1J Tabs, CaV StatusPill.
- Shell parts named on the page components: Ca1Y AccountControls.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: The page renders whatever list and bodies the server sends, so the market is in the data, not the layout.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- the WebSocket tester (useWebSocketTester)
- stores: `authStore`, `themeStore`
- API modules: `api/auth`, `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
