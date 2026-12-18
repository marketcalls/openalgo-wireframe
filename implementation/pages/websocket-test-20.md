# /websocket/test/20

- Route: `/websocket/test/20` (renders with `depthLevel={20}`)
- Page file: `frontend/src/pages/WebSocketTest.tsx`
- Layout: Layout (the app shell)
- Family: developer. Brief: [developer.md](../../docs/briefs/developer.md), section B.
- Boards: 3 (desktop 1, tablet 1, phone 1)

## Boards

### Desktop

**Live dark**

- `a36Q` WebSocket Test / desktop / Live dark / DEPTH 20 ([picture](../../exports/boards/desktop/a36Q.webp))

### Tablet

**Live dark**

- `a5H6` WebSocket Test / tablet / Live dark / DEPTH 20 ([picture](../../exports/boards/tablet/a5H6.webp))

### Phone

**Live dark**

- `a5JM` WebSocket Test / phone / Live dark / DEPTH 20 ([picture](../../exports/boards/phone/a5JM.webp))

The depth states are drawn in Live dark only. The rest of the page, and the Live light and Analyzer looks, follow the [/websocket/test](websocket-test.md) boards.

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
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `authStore`
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/WebSocketTest.test.tsx`
