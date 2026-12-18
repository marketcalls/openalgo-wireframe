# /websocket/test

- Route: `/websocket/test`
- Page file: `frontend/src/pages/WebSocketTest.tsx`
- Layout: Layout (the app shell)
- Family: developer. Brief: [developer.md](../../docs/briefs/developer.md), section B.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `a34I` WebSocket Test / desktop / Live dark ([picture](../../exports/boards/desktop/a34I.webp))
- `a368` WebSocket Test / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a368.webp))
- `a36W` WebSocket Test / desktop / Live dark / Offline ([picture](../../exports/boards/desktop/a36W.webp))

**Live light**

- `a364` WebSocket Test / desktop / Live light ([picture](../../exports/boards/desktop/a364.webp))
- `a36A` WebSocket Test / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a36A.webp))

**Analyzer**

- `a366` WebSocket Test / desktop / Analyzer ([picture](../../exports/boards/desktop/a366.webp))
- `a36C` WebSocket Test / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a36C.webp))

### Tablet

**Live dark**

- `a3EV` WebSocket Test / tablet / Live dark ([picture](../../exports/boards/tablet/a3EV.webp))
- `a3GK` WebSocket Test / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3GK.webp))
- `a5HC` WebSocket Test / tablet / Live dark / Offline ([picture](../../exports/boards/tablet/a5HC.webp))

**Live light**

- `a3GG` WebSocket Test / tablet / Live light ([picture](../../exports/boards/tablet/a3GG.webp))
- `a3GM` WebSocket Test / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3GM.webp))

**Analyzer**

- `a3GI` WebSocket Test / tablet / Analyzer ([picture](../../exports/boards/tablet/a3GI.webp))
- `a3GO` WebSocket Test / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3GO.webp))

### Phone

**Live dark**

- `a3F7` WebSocket Test / phone / Live dark ([picture](../../exports/boards/phone/a3F7.webp))
- `a3HC` WebSocket Test / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a3HC.webp))
- `a5JS` WebSocket Test / phone / Live dark / Offline ([picture](../../exports/boards/phone/a5JS.webp))

**Live light**

- `a3H8` WebSocket Test / phone / Live light ([picture](../../exports/boards/phone/a3H8.webp))
- `a5J0` WebSocket Test / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a5J0.webp))

**Analyzer**

- `a3HA` WebSocket Test / phone / Analyzer ([picture](../../exports/boards/phone/a3HA.webp))
- `a5J2` WebSocket Test / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a5J2.webp))

## Paper components

- Page: CaCO PageWebsocketTest
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Shell parts named on the page components: Ca6A BooksShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 64. WebSocket Test on tablet: keep the scrolling page. Lands: No change.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: **Currency.** Spec 7.1 says figures carry no currency glyph unless money is labelled, and then it comes from the broker as a quiet slot. The LTP is the one figure the source labels with a currency.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/WebSocketTest.test.tsx`
