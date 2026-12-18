# /websocket/order

- Route: `/websocket/order`
- Page file: `frontend/src/pages/WebSocketOrder.tsx`
- Layout: Layout (the app shell)
- Family: developer. Brief: [developer.md](../../docs/briefs/developer.md), section C.
- Boards: 15 (desktop 5, tablet 5, phone 5)

## Boards

### Desktop

**Live dark**

- `a33M` Order Stream / desktop / Live dark ([picture](../../exports/boards/desktop/a33M.webp))
- `a371` Order Stream / desktop / Live dark / Connected, not subscribed ([picture](../../exports/boards/desktop/a371.webp))
- `a36Y` Order Stream / desktop / Live dark / Offline ([picture](../../exports/boards/desktop/a36Y.webp))

**Live light**

- `a33U` Order Stream / desktop / Live light ([picture](../../exports/boards/desktop/a33U.webp))

**Analyzer**

- `a33W` Order Stream / desktop / Analyzer ([picture](../../exports/boards/desktop/a33W.webp))

### Tablet

**Live dark**

- `a3AS` Order Stream / tablet / Live dark ([picture](../../exports/boards/tablet/a3AS.webp))
- `a5HG` Order Stream / tablet / Live dark / Connected, not subscribed ([picture](../../exports/boards/tablet/a5HG.webp))
- `a5HE` Order Stream / tablet / Live dark / Offline ([picture](../../exports/boards/tablet/a5HE.webp))

**Live light**

- `a3GQ` Order Stream / tablet / Live light ([picture](../../exports/boards/tablet/a3GQ.webp))

**Analyzer**

- `a3GS` Order Stream / tablet / Analyzer ([picture](../../exports/boards/tablet/a3GS.webp))

### Phone

**Live dark**

- `a3B4` Order Stream / phone / Live dark ([picture](../../exports/boards/phone/a3B4.webp))
- `a5JW` Order Stream / phone / Live dark / Connected, not subscribed ([picture](../../exports/boards/phone/a5JW.webp))
- `a5JU` Order Stream / phone / Live dark / Offline ([picture](../../exports/boards/phone/a5JU.webp))

**Live light**

- `a5E5` Order Stream / phone / Live light ([picture](../../exports/boards/phone/a5E5.webp))

**Analyzer**

- `a5E7` Order Stream / phone / Analyzer ([picture](../../exports/boards/phone/a5E7.webp))

## Paper components

- Page: CaCM PageWebsocketOrder
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca26 Stat, Ca29 SectionPanel, Ca2Z DataTable.
- Shell parts named on the page components: Ca6A BooksShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.
- 63. Order Stream console height: the code keeps the source's `h-56` (224), and the console scrolls. Lands: Code only.

## Build the source

Where the boards and the app differ here, build what the app does:

- The Status column prints uppercase on screen; the page data keeps the raw lowercase status.

## Markets

- From the brief: No branch. Slots must hold both markets without layout change: Symbol up to 19 characters (`NIFTY29DEC2626000CE`, `BTC26DEC2698000CE`).
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
