# Brief: Books B (Order Book, Trade Book, Action Center)

Design brief for the boards of /orderbook (with its GTT tab), /tradebook and /action-center in the "Home and Books" family: desktop on Pa8, tablet on PaE, phone on PaK. It was written from the source. Nothing was run and nothing was drawn.

Read for this brief:

- `DESIGN-SPEC.md`: sections 3.1, 4, 5, 7, 7.1 and 7.2.
- `WORDS-BY-MARKET.md`.
- Every file in `registry/`, in particular `pages-books-a.json`, `data.json`, `feedback.json`, `controls.json`, `shell.json`, `screen-phone.json`, `terminal-dock.json` and `terminal-dialogs-2.json`.
- `briefs/books-a.md`, for the family's shared decisions.
- `recon/pages-trading-books.md`, sections 3, 4 and 12.
- `recon/behaviour-contracts.md`.
- The docs:
  - `openalgo-docs/new-features/action-center.md`
  - `openalgo/docs/userguide/22-action-center/README.md`
  - userguide 08 (books) and 11 (GTT)
  - `openalgo-docs/crypto/exchanges/delta-exchange.md`
- The page source and the backend files named below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it renders |
| --- | --- | --- |
| /orderbook | `pages/OrderBook.tsx` (1025 lines) | `components/trading/GttTab.tsx` (674 lines, also used by the /trading dock), `trading/ChartSymbolLink.tsx`, `ui/empty-state.tsx`, `ui/tabs`, `ui/dialog`, `ui/alert-dialog`, `ui/table` |
| /tradebook | `pages/TradeBook.tsx` (611 lines) | `trading/ChartSymbolLink.tsx`, `ui/dialog`, `ui/table` |
| /action-center | `pages/ActionCenter.tsx` (860 lines) | `ui/alert`, `ui/tabs`, `ui/table`, `ui/collapsible`, `ui/alert-dialog` |

All three pages also use:

- `components/layout/Layout.tsx` (the frame).
- `utils/toast.ts` and `components/ui/sonner.tsx` (toasts).
- `lib/utils.ts:31-45` (`makeFormatCurrency`).
- `hooks/useSupportedExchanges.ts` (`isCrypto` is `broker_type === 'crypto'`).
- Order Book and Trade Book: `hooks/useOrderEventRefresh.ts` and `onModeChange` from `stores/themeStore`.

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- **Routes.** All three routes sit in `<Route element={<Layout />}>` (`App.tsx:205-235`; /orderbook `:208`, /tradebook `:209`, /action-center `:330`).
- **Page column.** `Layout.tsx` wraps the page in `container mx-auto px-4 py-6 pb-24 md:pb-6`. At 1440 that is a centred 1248 column with 96 empty on each side and 24 of top padding.
- **Action Center padding.** Action Center adds its own `py-6` (`ActionCenter.tsx:447`), so its first element sits 48 below the navbar.
- **Navigation.**
  - "Orderbook" and "Tradebook" are main navigation items and are on today's phone bottom bar (`config/navigation.ts`).
  - Action Center is only in the profile menu, with a Bell icon.
  - The v3 rail keys are `orderbook`, `tradebook` and `action-center` (Rail Ca25).
- **Toasts.** Toasts use sonner, offset 64 (`components/ui/sonner.tsx`). Position, count and duration are the trader's settings. Each toast carries a category the trader can switch off: `orders`, `system`, `clipboard` or `actionCenter`.

### 0.2 v3 frame and device bodies (spec section 5, as in books-a)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48, status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

**Shell:**

- **`BooksShell` (Ca6A).** Props:
  - `current`: `orderbook`, `tradebook` or `action-center`.
  - `title`: "Order Book", "Trade Book" or "Action Center". Use the page's own heading words; the rail keeps its labels "Orderbook" and "Tradebook".
  - `broker`: `zerodha`, or `deltaexchange` on crypto boards.
  - `initial`: `T`.
- **1024 x 768 boards.** These need the Ca6A width extension that books-a asked for. The rail stays at 56.
- **Phone.**
  - Use `AppShell` (Ca39, device phone) with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33).
  - Ca33 `current`: `orderbook` on /orderbook, `menu` on /tradebook and /action-center.
  - The five v3 items are Dashboard, Orderbook, Positions, Trading and Menu. Today's phone bottom bar has Tradebook; v3 drops it (question 8).

Panels have 16 padding on desktop and 12 on tablet and phone. Touch targets are 44 below 768. On tablets, page actions are 36, and table row actions stay 24 on 36 rows (28 on the taller Action Center rows).

### 0.3 Rules that hold on all three pages

1. **Behaviour stays.**
   - Order Book refetches on `order_event`, `analyzer_update`, `cancel_order_event` and `modify_order_event`, with a 500 ms delay (`OrderBook.tsx:73-78`, `:305`).
   - Trade Book refetches on `order_event` and `analyzer_update` (`TradeBook.tsx:237-239`).
   - Both refetch on `onModeChange` (Live or Analyze); so does GttTab.
   - Action Center listens to `pending_order_created`, which plays `/sounds/alert.mp3` if sound is on and shows the warning toast. It also listens to `pending_order_updated` and calls `useKeepReconnecting` (`ActionCenter.tsx:229-271`).
   - A timer refetches when an approved order's send passes two minutes (`:197-215`).
   - Every toast goes through `showToast` with its category.
2. **Tests pin these** (`recon/behaviour-contracts.md:385`, `:391`; `pages/ActionCenter.test.tsx`).
   - **Order Book.** The row is found with `closest('tr')`. These accessible names must stay:
     - buttons "Cancel order <id>", "Modify order for <symbol>", "Modify Order" and "Cancel All";
     - labels "Trigger Price" and "Price";
     - status texts "trigger pending" and "open";
     - the sentence "This will cancel all 3 open orders".
   - **Action Center.**
     - The tab "All Orders" is pinned.
     - A row is found by `getByText(symbol).closest('tr')`, so a symbol may appear only once in the document.
     - A pending row has exactly 3 buttons: expand, Approve and Reject (`ActionCenter.test.tsx:124`).
     - An approved row has exactly 2: expand and Delete (`:126`).
     - "Sending" and "Status unclear" are text inside the row.
     - The notice "This order may still be sending" sits inside `role="alert"` (`:107`, `:188`).
3. **One markup path.**
   - Books stay real `table`, `tr` and `td` elements at every width.
   - On phones and portrait tablets a row becomes a two- or three-line block. It is the same `tr`, laid out with CSS grid, never a second list: a second copy of the symbol text makes `getByText` throw.
   - Draw those rows with the PhoneListRow (Ca52) look. On each board write: "same tr, CSS reflow". (This settles the question books-a left open for Positions.)
   - Do not add buttons to Action Center rows. A tooltip trigger or an extra menu button changes the button count.
4. **Words.**
   - Copy every label, heading, button, empty text and toast from the inventories below, verbatim, in their Title Case.
   - "Qty" (Order Book, Trade Book) and "Quantity" (Action Center, Modify dialogs) both stay as written.
   - Codes (NSE, CRYPTO, MIS, LIMIT, SL-M) are mono tags.
5. **Numbers.**
   - Figures are mono and right-aligned.
   - A missing value is `--`. The source prints ₹0.00 for a MARKET order's price and for a zero trigger; changing that is an implementation change, listed in section 5.
   - No currency glyph in cells, as books-a decided; a quiet `INR` or `USD` code shows at the right end of the summary strip.
   - Grouping comes from the broker: Indian `1,28,412.00` for Indian brokers, international `128,412.00` for `deltaexchange` (`lib/utils.ts:31-45`).
   - **A symbol never truncates.** The Symbol column takes the leftover width. If the longest symbol does not fit, the table scrolls sideways with Symbol pinned; never use an ellipsis, because it would hide the strike and the option type.
6. **Colour.**
   - Side tags: BUY in the buy tone, SELL in the sell tone, soft, mono.
   - Exchange, order type and product tags are neutral.
   - Counts are in ink. The exception is the Action Center pending count, which uses the warning tone because it needs the trader's attention.
   - Status uses `StatusPill` (CaV): complete = done, open and trigger pending = working, rejected = failed, cancelled = off. Any other status = unknown, and it keeps its own word (`OrderBook.tsx:758-761`).
   - Destructive actions use loss: Cancel All, the row cancel, Cancel GTT, Reject and Delete.
   - Accent marks only the current tab, selected filter chips and focus.
7. **One primary per page.**
   - Order Book: none. Cancel All is the one danger.
   - Trade Book: none.
   - Action Center: "Approve All (n)".
   - Dialogs have their own single primary or danger.
8. **Nothing hover-only.** Every row action stays visible. Tooltips may name icon buttons, but every action is reachable by tap.
9. **Times.**
   - The books print the clock with `toLocaleTimeString('en-IN', 2-digit)`, which gives "02:32:08 pm" (12-hour, lower-case am/pm; `OrderBook.tsx:108-124`, `TradeBook.tsx:85-101`).
   - The /trading dock prints 24-hour (`dock/format.ts:84`).
   - Draw the page's 12-hour form (question 1).

---

## 1. /orderbook (`pages/OrderBook.tsx`, GTT tab `components/trading/GttTab.tsx`)

### 1.1 Who comes here and what for

Every trader who places orders, by hand or through strategies and webhooks, checks this page during the session:

- what is working (open, trigger pending);
- what filled;
- what was rejected.

They cancel or modify a working order from its row, or cancel every working order at once. On the GTT tab they review and edit long-lived triggers. Userguide 08 describes this page as "Orders and GTT triggers/history"; it also has a chart link on each symbol and CSV export.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | <ul><li>The Orders and GTT tabs</li><li>Filters (with its on-state), Refresh, Export, Cancel All</li><li>The five counts</li><li>The table header and about 18 rows, with Cancel and Modify visible on every working row</li></ul> | <ul><li>Order Filters (dialog)</li><li>Modify Order (dialog)</li><li>The Active Filters row, which appears only while a filter is on</li></ul> |
| 1024 x 768 | The same, at about 15 rows of 32. Symbol, Cancel and Modify are pinned so nothing a trader acts on scrolls away. | The same. Time may sit in the short sideways scroll. |
| 390 x 844 | <ul><li>The tabs</li><li>Cancel All</li><li>Filters, Refresh and Export as 44 icon buttons</li><li>The five counts</li><li>The first five orders, each with side, symbol, price, quantity and status, and on a working order its Cancel and Modify at 44</li></ul> | <ul><li>The description line</li><li>Order ID, on the row's last line</li><li>Every dialog, as a sheet</li></ul> |

GTT tab: Refresh, Export, then the GTT table, with Modify and Cancel on active or disabled rows.

### 1.3 Inventory

**Header and tabs**

- h1 "Order Book" (`:475`); description "View and manage your orders" (`:476`).
- Tabs "Orders" and "GTT" (`:479-487`): each is `h-10 min-w-[110px]` with no counts. Orders is the default. GTT renders `<GttTab />` (`:844-846`).

**Orders tab toolbar** (`:490-571`, right-aligned, wraps):

| Control | Source | Notes |
| --- | --- | --- |
| "Filters" | `:494-505` | Settings2 icon. Outline, or filled with an absolute red 10px dot when a filter is on. Size sm. Opens Order Filters. |
| "Refresh" | `:538-546` | RefreshCw icon, which spins while refreshing. Disabled while refreshing. Refetches with `showRefresh`. |
| "Export" | `:547-550` | Download icon. Writes CSV. |
| "Cancel All" | `:551-571` | X icon, destructive. Disabled when no order is working (`openOrders.length === 0`). Opens the confirm. |

**Order Filters dialog** (`:507-535`, `DialogContent` default width):

- Title "Order Filters"; description "Filter orders by status".
- Section label "Order Status" (12 / 600, upper-case by CSS, tracking).
- Chips, 32 high and fully rounded (`FilterChip` `:157-176`): outline when off, pink filled when on. They are "Complete", "Open", "Trigger Pending", "Rejected", "Cancelled", with the values `complete`, `open`, `trigger pending`, `rejected`, `cancelled`.
- Footer: ghost "Clear All", default "Done" (which closes the dialog).

**Cancel All confirm** (`:555-570`, AlertDialog, about 512 wide, no close X):

- Title "Cancel All Orders?".
- Body "This will cancel all {n} open orders. This action cannot be undone." Here n counts the working rows in the list, open plus trigger pending.
- Footer "Keep Orders" (cancel), "Cancel All" (action; default style in the source, not destructive).

**Active Filters row** (`:575-596`, only while a filter is on):

- "Active Filters:" (14 text2).
- One pink badge per value, showing the raw value: "complete", "trigger pending".
- A red-outline "Clear All" button, size sm.

**Summary** (`:599-638`, `grid gap-4 md:grid-cols-5`, five cards):

| Card | Value | Colour today |
| --- | --- | --- |
| "Buy Orders" | `total_buy_orders` | green |
| "Sell Orders" | `total_sell_orders` | red |
| "Completed" | `total_completed_orders` | ink |
| "Open" | `total_open_orders` | blue |
| "Rejected" | `total_rejected_orders` | red |

- The values come from the server's statistics for the whole day, not the filtered rows, so a filter does not change them.
- Each value prints 0 until data arrives (`?? 0`).
- Zerodha's "Open" counts open plus trigger pending.

**States** (inside one card, `:640-668`):

| State | What the source shows |
| --- | --- |
| Loading | A spinning Loader2, 32px, centred, `py-12` (`:643`). |
| Error | Centred muted text (`:648`): "Failed to fetch orders" or the server's message (`:288`, `:291`). No button. |
| Empty with a filter on | `EmptyState` with the FilterX icon, title "No orders match your filters", description "Try adjusting or clearing your filters to see results." and a ghost sm "Clear Filters" (`:651-660`). |
| Empty | `EmptyState` with the ClipboardList icon, title "No orders today", description "Orders you place will display here." and no button (`:662-667`). |

**Orders table** (`:670-840`):

- Default sort is time, newest first (`:193`).
- Sortable headers (button with a caret): Symbol, Action, Price, Status, Time.

| # | Header | Width today | Align | Cell |
| --- | --- | --- | --- | --- |
| 1 | Symbol | 120 | left | `ChartSymbolLink`: the symbol plus a candlestick glyph; title "Open chart"; aria "Open chart for {symbol} on {exchange}" |
| 2 | Exchange | 80 | left | Outline badge |
| 3 | Action | 70 | left | BUY green badge / SELL destructive badge |
| 4 | Qty | 70 | right | Mono, raw (`250`) |
| 5 | Price | 100 | right | Mono, `formatCurrency(price)`: "₹1,552.00"; a MARKET order prints "₹0.00" |
| 6 | Trigger | 100 | right | Mono, `formatCurrency(trigger_price)`; "₹0.00" when there is none |
| 7 | Type | 80 | left | Secondary badge: MARKET, LIMIT, SL, SL-M |
| 8 | Product | 70 | left | Outline badge. Not rendered on crypto (`:719`, `:793`) |
| 9 | Order ID | 140 | left | Mono 12 |
| 10 | Status | 100 | left | Icon plus word: complete (CheckCircle2, green), rejected (XCircle, red), cancelled (XCircle, grey), open (Clock, blue), trigger pending (Clock, amber) (`:126-132`) |
| 11 | Time | 100 | left | 14 muted, `formatTime` |
| 12 | Cancel | 60 | left | Working rows only: ghost 32 X, aria "Cancel order {orderid}", fires at once with no confirm (`:808-819`) |
| 13 | Modify | 60 | left | Working rows only: ghost 32 Pencil in blue, aria "Modify order for {symbol}"; opens Modify Order (`:821-832`) |

"Working" means open or trigger pending, after `normaliseOrderStatus`, which also reads "trigger_pending" (`:135-150`).

**Modify Order dialog** (`:852-1022`, `sm:max-w-[550px]`):

- **Title.** "Modify Order" plus a BUY (green) or SELL (destructive) badge. An sr-only description reads "Modify order details".
- **Instrument box** (bordered):
  - Left: symbol (18 / 600) over exchange (14 muted).
  - Right: "Order ID" (12 muted) over the id (mono 14).
  - Under a divider: "Type:" with a badge; "Product:" with a badge (hidden on crypto, `:886`); "Qty:" with the quantity in mono.
- **"Market Data" box** (muted ground, `:902-947`):
  - A spinner while quotes load.
  - A grid of 4 x 2 (label 12 muted over a mono value): "LTP" (600), "Bid" (green), "Ask" (red), "Prev Close", "Open", "High" (green), "Low" (red), "Volume" (`toLocaleString('en-IN')`, for every broker).
  - With no quotes: "Loading quotes..." or "Quotes not available".
- **Fields** (`grid-cols-4`, right-aligned label, input across 3 columns):
  - "Quantity": not shown for MARKET. Step 1; on crypto step `any`, read with `parseFloat` (`:952-970`).
  - "Price": LIMIT and SL only, step 0.05 (`:973-989`).
  - "Trigger Price": SL and SL-M only, step 0.05 (`:991-1007`).
  - For MARKET the dialog shows a centred note instead: "Market orders cannot be modified. Cancel and place a new order." (`:1009-1013`).
- **Footer.** Outline "Cancel", default "Modify Order" (`:1015-1020`).

**Toasts** (`showToast`, with their categories):

| Event | Toast |
| --- | --- |
| Row cancel | Success `Order cancelled: {orderid}` (`:321`), then a refetch after 1 s. Error: the server message or "Failed to cancel order" (`:324`, `:328`). |
| Cancel All | Success: the server message or "All orders cancelled" (`:337`), then a refetch after 2 s. Info: the server message or "No open orders to cancel" (`:341`). Error: "Failed to cancel all orders" (`:343`, `:347`). |
| Modify | Success `Order modified: {orderid}` (`:399`). Error: the server message or "Failed to modify order" (`:403`, `:407`). |
| Export | `system` error "No data to export" (`:414`). `clipboard` success `Downloaded orderbook_2026-12-17.csv` (`:455`). `system` error "Failed to export CSV" (`:457`). |

Socket toasts from the layout ("Order Placed ...", "All Orders Cancelled" and so on) also land on this page; they are drawn in the toast lane, not here.

**CSV:** the same columns as the table, with Product dropped on crypto (`:427`, `:440`).

#### 1.3.1 GTT tab (`GttTab.tsx`)

- **Action row** (`:334-343`, right-aligned):
  - outline sm "Refresh", whose icon spins while refreshing;
  - outline sm "Export", disabled with no rows.
- **Data.**
  - It fetches `status: 'all'` (`:122`); the server sorts active triggers first.
  - There is no socket listener. It refreshes on mount, on mode change and on Refresh, and refetches 800 ms after a cancel or modify.
- **States** (`:346-355`):

| State | What the source shows |
| --- | --- |
| Loading | Spinner. |
| Error, with no rows | Centred muted text. The text is one of: the server's message; "GTT orders are not available" (`:129`); "GTT orders are not supported for this broker yet" (a 501 without a message, `:137`); "Failed to fetch GTT orders" (`:138`). A broker without GTT sends "GTT orders are not supported for broker '{broker}' yet" (`openalgo/services/gtt_orderbook_service.py:59`). |
| Empty | "No GTT orders" (`:354`). |

- **Table** (`:358-495`):

| # | Header | Width | Align | Cell |
| --- | --- | --- | --- | --- |
| 1 | Trigger ID | 120 | left | Mono 12 |
| 2 | Type | 80 | left | Secondary badge "Single" or "OCO" (`two-leg`) |
| 3 | Symbol | 130 | left | Plain 14 / 500 (no chart link) |
| 4 | Exchange | 80 | left | Outline badge |
| 5 | Trigger Prices | 140 | right | Mono, joined with " / " (`:68`) |
| 6 | Last Price | 100 | right | Mono |
| 7 | Legs | flexible | left | One line per leg: a BUY or SELL badge (20 high, 10px); "{qty} @ {price}" in mono; "{pricetype} · {product}" in 12 muted; "order {id}" in mono 12 muted once it has fired |
| 8 | Status | 100 | left | Solid badge, capitalised. Colours (`:58-66`): active blue; triggered green; cancelled, expired and deleted grey; rejected red; disabled amber; anything else slate |
| 9 | Created | 120 | left | 12 muted. en-IN: "16 Dec 2026, 03:12 pm" (`:73-84`) |
| 10 | Expires | 120 | left | As Created |
| 11 | Modify | 70 | left | Active or disabled only: blue pencil, aria "Modify GTT {id}" |
| 12 | Cancel | 70 | left | Active or disabled only: destructive X, aria "Cancel GTT {id}", a spinner while cancelling. Opens the confirm |

- **Cancel GTT confirm** (`:471-486`):
  - Title "Cancel GTT?".
  - Body "GTT {id} on {symbol} will be removed. This cannot be undone." The id is mono and the symbol medium.
  - Footer "Keep", "Cancel GTT".
- **Modify GTT dialog** (`:501-671`, `sm:max-w-[600px]`):
  - Title "Modify GTT" plus a secondary "Single" or "OCO" badge. An sr-only description reads "Modify GTT trigger details".
  - Box 1: symbol (18 / 600) over exchange; at the right "Trigger ID" over the id.
  - Box 2: a side badge and "{pricetype} · {product}".
  - "Quantity".
  - Single: "Trigger Price", "Limit Price". OCO: "Stoploss Trigger", "Stoploss Limit", "Target Trigger", "Target Limit". The labels are 12.
  - Footer: outline "Cancel" (disabled while saving), "Save" (with a spinner while saving).
  - Library: `ModifyGttDialog` Ca5R.
- **GTT toasts** (category `orders` unless noted):

| Event | Toast |
| --- | --- |
| Cancel | `GTT cancelled: {id}` (`:164`); "Failed to cancel GTT" (`:168`, `:172`) |
| Modify checks | "Quantity and limit price must be positive" (`:217`); "triggerprice_sl or triggerprice_tg is required for SINGLE" (`:222`); "All four (triggerprice_sl, stoploss, triggerprice_tg, target) are required for OCO" (`:233`); "Stoploss trigger must be less than target trigger" (`:239`) |
| Modify | `GTT modified: {id}` (`:263`); "Failed to modify GTT" (`:267`, `:271`) |
| Export | "No data to export" (`system`); `Downloaded gtt_orderbook_2026-12-17.csv` (`clipboard`, `:316-320`); "Failed to export CSV" (`system`) |

### 1.4 Markets

Order Book handles crypto today through `isCrypto` (`OrderBook.tsx:180`) and the broker-named currency formatter (`:181`).

| Concern | Indian broker | Crypto broker (`deltaexchange`) | Source |
| --- | --- | --- | --- |
| Product column | Shown | Removed (13 to 12 columns) | `:719`, `:793` |
| Product in Modify Order | Shown | Removed | `:886` |
| CSV Product column | Included | Removed | `:427`, `:440` |
| Modify quantity | Whole numbers, step 1 | Step `any`, `parseFloat`. The docs say derivatives trade in whole contracts and only spot is fractional. | `:960-966`; `delta-exchange.md:12-13` |
| Currency and grouping | INR, en-IN (1,28,412.00) | USD, en-US (98,412.50), at most 2 decimals | `lib/utils.ts:31-45` |
| Exchange tag | NSE, NFO ... | CRYPTO | data |
| Product values | CNC, MIS, NRML | Always NRML from the mapping (hidden anyway) | `openalgo/broker/deltaexchange/mapping/order_data.py:58` |
| "trigger pending" | Appears | Never: Delta's waiting stop maps to "open" | `order_data.py:80-89` |
| Stop orders | SL, SL-M | Stop plus limit gives SL; stop plus market gives SL-M | the same file |
| MARKET price | 0 (Zerodha sends the order price) | 0 (`limit_price or 0`) | mappings |
| Modify price step | 0.05 | 0.05 (not branched) | `:980`, `:998` |
| Market Data Volume | en-IN grouping | en-IN grouping too (not branched) | `:939` |
| Time | en-IN 12-hour | The same | `:108-124` |
| GTT tab | Broker GTT book | Not branched. Delta has no GTT module, so Live shows "GTT orders are not supported for broker 'deltaexchange' yet" | `gtt_orderbook_service.py:59` |

Words (WORDS-BY-MARKET):

- "Qty" is the neutral word and stays on both markets.
- CRYPTO is a mono neutral tag.
- There are no product words on crypto.
- Grouping follows the broker: international on crypto.
- Quantity on crypto is in contracts, but the column word stays "Qty".
- No "Perpetual" appears on this page, because there is no expiry column.
- Draw nothing from the planned global architecture.

### 1.5 Today's layout and what is wrong for a trader

- **The column.** The page is a centred 1248 column with 96 empty on each side at 1440.
- **The header stack.** From the top:
  - h1 (36) and the description;
  - the tab list (40);
  - the right-aligned toolbar inside the tab;
  - five summary cards about 90 high, in one row from 768 (`md:grid-cols-5`) and stacked one per row below 768;
  - then the table card.
  - About 400px goes before the first row. With rows about 48 high (32 buttons plus `p-2`), only about 9 orders show above the fold at 1440 x 900.
- **The table.** `overflow-x-auto` keeps all 13 columns at every width. On a phone the row's Cancel and Modify are about 700px off-screen to the right.

Problems:

- The day's working orders, the thing a trader comes for, start below the middle of the screen.
- The counts are coloured like money: Buy green, Sell red, Open blue.
- BUY green and SELL red badges read as profit and loss.
- The status colours (blue, amber, green, red, grey) compete with the side colours.
- The filter on-state is a filled button plus a red dot.
- The actions sit inside the tab, so they jump when the GTT tab is chosen.
- The row cancel fires without a confirmation, beside Modify, with no gap between the two.
- The Modify dialog's Bid and High are green and Ask and Low red, as if they were profit and loss.
- On phones the summary takes about 500px before the first order, and Cancel All wraps onto its own line.

### 1.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824; the Analyzer look 820):

1. **Page band 56** (surface, bottom hairline, 16 padding).
   - Left: "View and manage your orders" (14 / 20 text2).
   - Right, on the Orders tab:
     - "Filters": `Button` (CaS) secondary 32 with iconName `sliders-horizontal`, plus a 6px accent dot at the top right while a filter is on.
     - "Refresh": outline 32, `refresh-cw`; while refreshing the icon spins and the button is disabled.
     - "Export": outline 32, `download`.
     - A 16 gap.
     - "Cancel All": danger-outline 32 with `x`, disabled at 0 working orders.
   - On the GTT tab the band's right side is empty; GTT's own Refresh and Export lead its panel (step 6).
2. **Tab band 40.** `Tabs` (Ca1J) with items "Orders" and "GTT", size 40, `stretch: false`, current per board, no counts (the source has none).
3. **Active Filters row 40** (only while a filter is on; local).
   - "Active Filters:" in 12 text2.
   - `Tag` (CaT) accent soft, `mono: false`, one per value, showing the raw value ("trigger pending").
   - "Clear All" as a danger-outline 24 button.
4. **Summary strip 40** (local, raised ground, bottom hairline).
   - Five label and value pairs inline at the left: "Buy Orders 4", "Sell Orders 2", "Completed 3", "Open 2", "Rejected 1". The label is 12 text2 and the value mono 14 / 500 in ink, with 32 between the pairs.
   - At the right end, a quiet `INR` (mono 12 text3).
   - While loading the values show `--`.
   - Why local: `StatStrip` (Ca30) is taller and has no loading state. This strip is the 40 summary strip of the blotter template (`PageTemplatesSheet` Ca4G).
5. **Orders table.** `DataTable` (Ca2Z) at density 36 with inset 16.

   | Column | Width | Align | Cell kind |
   | --- | --- | --- | --- |
   | Symbol | flexible, about 200 | left | `symbol`, `{s, link: true}`, with the chart glyph |
   | Exchange | 72 | left | `tag`, neutral |
   | Action | 56 | left | `tag`, buy or sell, soft |
   | Qty | 64 | right | `number` |
   | Price | 104 | right | `number` |
   | Trigger | 96 | right | `number` |
   | Type | 72 | left | `tag`, neutral |
   | Product | 64 | left | `tag`, neutral |
   | Order ID | 116 | left | `code`, 12 |
   | Status | 120 | left | `status` |
   | Time | 92 | left | `code`, 12 text2 |
   | Cancel | 56 | center | `actions`: `[{icon: 'x', tone: 'danger'}]` |
   | Modify | 56 | center | `actions`: `[{icon: 'pencil', tone: 'neutral'}]` |

   - Sort carets on Symbol, Action, Price, Status and Time only. The sample sorts Time descending.
   - A non-working row leaves Cancel and Modify empty.
   - Rows above the fold: (824 - 56 - 40 - 40 - 32) / 36 = 18 (17 with Active Filters on).
   - Crypto drops Product, and Symbol grows to about 264.
6. **GTT tab.**
   - Under the tab band comes `DockGttTable` (Ca2F) with the `rows` prop. It draws its own Refresh and Export row (Export disabled with no rows), the Trigger ID to Cancel columns, StatusPill by status, and Modify and Cancel only while a trigger is active or disabled. With no rows it shows "No GTT orders", or the server's reason through `message`.
   - Place it at the panel's full width (1168). Check at that width that a leg reads on one line: "BUY 250 @ 1,482.00 LIMIT · CNC".
   - If Ca2F does not stretch, or Legs clips, draw the table locally on DataTable styling with these widths:
     - Trigger ID 96 (mono 12)
     - Type 64
     - Symbol 112
     - Exchange 64
     - Trigger Prices 104 (an OCO wraps at " / " onto two lines)
     - Last Price 96
     - Legs flexible, about 232, 12 text
     - Status 96
     - Created 104 and Expires 104 (each wraps after the comma: date over time)
     - Modify 48, Cancel 48
   - Rows are 48, two lines.
   - Status tone mapping: active = working, triggered = done, rejected = failed, cancelled, expired and deleted = off, disabled = unknown.
7. **Dialogs** on the BooksShell overlay layer, all `Dialog` (Ca15):

   | Dialog | Width | Contents |
   | --- | --- | --- |
   | Order Filters | 448 | <ul><li>Title "Order Filters"; body first line "Filter orders by status" (14 text2)</li><li>The micro label "Order Status"</li><li>Five local chips, 28 high, full radius. Off: raised with a line border. On: accentSoft with accent text.</li><li>Footer: ghost "Clear All", primary "Done"</li></ul> |
   | Cancel All Orders? | 400, `closable: false` | <ul><li>Body "This will cancel all 2 open orders. This action cannot be undone."</li><li>Footer: secondary "Keep Orders", danger "Cancel All"</li></ul> |
   | Modify Order | 560 | <ul><li>Title row: "Modify Order" plus a side Tag (sell soft for the RELIANCE sample).</li><li>Instrument block (raised, radius 6, 16 padding): the symbol in mono 18 / 600 over an exchange tag; at the right the micro label "Order ID" over the id in mono 14; then a hairline and "Type:" with a tag, "Product:" with a tag (Indian only), "Qty:" with a mono figure.</li><li>"Market Data" block: header 14 / 600 with `Spinner` (CaZ) while loading; a 4 x 2 grid of label (12 text2) over value (mono 14; LTP at 600). Every value is in ink; Bid, Ask, High and Low lose their green and red (section 5).</li><li>Fields: label right-aligned in a 120 column, then `Input` (Ca1E) 36, mono and right-aligned: "Quantity", "Price", "Trigger Price" as the order type requires. For a MARKET order, show the note line instead.</li><li>Footer: outline "Cancel", primary "Modify Order"</li></ul> |
   | Cancel GTT? | 400, `closable: false` | <ul><li>"GTT 268431907 on RELIANCE will be removed. This cannot be undone." with the id in mono</li><li>Footer: secondary "Keep", danger "Cancel GTT"</li></ul> |
   | Modify GTT | 600 | `ModifyGttDialog` (Ca5R), `type` single or oco, `state` default or busy |

8. **States.**
   - **Loading.** `Skeleton` (Ca10) rows: 8 rows of 36 under the real header, with the summary values `--`.
   - **Error.** `ErrorState` (Ca18), `message: 'Failed to fetch orders'`, `action: ''`. The source has no button.
   - **Empty with a filter on.** `EmptyState` (Ca17), `icon: 'funnel'`, title "No orders match your filters", helper "Try adjusting or clearing your filters to see results.", `action: 'Clear Filters'` (ghost).
   - **Empty.** `EmptyState`, `icon: 'clipboard-list'`, "No orders today", "Orders you place will display here.", no action.
   - The source's FilterX icon is not in the curated set; `funnel` replaces it.
9. **Toasts.** `Toast` (Ca13), 356 wide, top right at top 64 and right 64, as books-a drew them. The boards show `Order cancelled: 26121700048213`.

Why this layout:

- The table starts 136 below the top bar instead of about 400 below it, which doubles the orders a trader sees.
- The actions sit in the same top-right spot on all three Books pages, as on Positions.
- Cancel All is the only coloured button, so it cannot be mistaken for Export.
- The row cancel keeps its immediacy, as the source does, but has its own 56 column, with Modify in the next column, so a slip lands on empty space and not on the other action.
- Counts sit in a 40 strip instead of 90-high cards, because they are context, not money.

**Tablet 1024 x 768** (body 968 x 692; padding 12, so a 944 table):

- **Bands.** The same stack. The page band holds the description and the four buttons at 32 (about 220 plus 400 wide).
- **Table.** `DataTable` density 32 (12 text), inset 12:

  | Column | Width | Note |
  | --- | --- | --- |
  | Symbol | 168 | pinned left, with a 1px right hairline |
  | Exchange | 64 | |
  | Action | 52 | |
  | Qty | 52 | |
  | Price | 84 | |
  | Trigger | 84 | |
  | Type | 64 | |
  | Product | 52 | |
  | Order ID | 112 | |
  | Status | 116 | |
  | Time | 88 | |
  | Cancel | 52 | pinned right |
  | Modify | 52 | pinned right |

  - The middle scrolls by about 96. Show the 8px scrollbar, and a fade at the right edge of the scrolling part.
  - Crypto drops Product and the scroll falls to about 44.
  - Rows above the fold: (692 - 56 - 40 - 40 - 28) / 32 = 16.
- **Dialogs.** As on desktop.

**Tablet 768 x 1024** (body 712 x 948; a 688 table):

- **Page band 56.** The description at the left. Filters, Refresh and Export at 36 with labels, then Cancel All 36 at the right end (about 600 in all).
- **Tab band and summary strip.** As on desktop. The five pairs fit at 40.
- **Header row.** 32 high. It shows only the sortable labels (Symbol, Action, Price, Status, Time) as a sort bar. The other `th` cells stay in the DOM, visually hidden.
- **Rows: the same `tr`, reflowed as a 64-high grid, 12 padding.**
  - Line 1: Symbol (mono 14 / 500, chart link), then the Exchange, Type and Product tags. At the right: the Action side tag, Price (mono 14) and Trigger (mono 14 text2, `--` when none).
  - Line 2: "Qty 250" (label 12 text2, figure mono 14), Order ID (mono 12 text2), Time (mono 12 text2). At the right: the status pill.
  - Right edge, spanning both lines: Cancel (`x`, danger-outline icon) and Modify (`pencil`) as 36 squares, on working rows only.
- **Fold.** About 12 rows.

**Phone 390 x 844** (body 390 x 644, 12 padding):

1. **Tab band 52.**
   - `Tabs` "Orders" and "GTT" at 40, with a 44 hit height.
   - At the right, on the Orders tab: `IconButton` (Ca1D) 44 for Filters (`sliders-horizontal`, with an accent dot while on), Refresh (`refresh-cw`) and Export (`download`). The aria labels are "Filters", "Refresh" and "Export", the source's visible words.
2. **Band 56.**
   - "View and manage your orders" on one line (14 text2).
   - At the right, "Cancel All" as a danger-outline 44 button with a label.
3. **Summary.** Five cells across 366 (about 73 each): label 12 text2 over value mono 16 in ink, 52 high, on hairlines.
4. **Active Filters row 44** (while on): tags, then "Clear All" danger-outline 36 with a 44 hit area.
5. **Order rows: the same `tr`, reflowed in the PhoneListRow (Ca52) look**, with `compact: false` and `actionsLine: 3`.
   - Line 1: symbol (mono 14 / 500, chart link), side tag, exchange tag, Type tag, Product tag. At the right: Price, mono 14.
   - Line 2: "Qty 250", "Trigger --", the time. At the right: the StatusPill.
   - Line 3: "Order ID" and the id (mono 12 text2). At the right, on working rows: Cancel (`x`, loss tone, aria "Cancel order {id}") and Modify (`pencil`, aria "Modify order for {symbol}"), both 44 and 8 apart.
   - A done row is about 76 high and a working row about 100, so about five rows show above the bottom bar.
6. **Sheets and confirms.**
   - Order Filters is a bottom sheet (local): radius 12 at the top, grab handle, title "Order Filters" (16 / 600), description, chips 36 high, footer "Clear All" (ghost) and "Done" (primary) side by side at 44.
   - Modify Order is a full-height sheet with the same blocks as the dialog. The Market Data grid stays 4 x 2 (91 per cell; "1,24,58,310" fits in mono 12). Inputs are 44, and the footer "Cancel" and "Modify Order" are 44.
   - Cancel All Orders? and Cancel GTT? are centred `Dialog` boxes, 358 wide, with 44 buttons. That matches books-a.
7. **GTT on phone.**
   - GTT's own Refresh and Export lead the list as a 52 row with labelled 44 buttons.
   - Each trigger is a reflowed row. Line 1: symbol, Type tag (Single or OCO), exchange tag; at the right, Trigger Prices. Line 2: "Last Price 1,543.25"; at the right, the StatusPill. Then one line per leg: side tag, "250 @ 1,482.00", "LIMIT · CNC", and "order {id}" once fired. Last line: "Trigger ID", Created and Expires; at the right, Modify and Cancel at 44 on active or disabled triggers.
   - Modify GTT is a full-height sheet.

**Library components:**

- BooksShell Ca6A
- AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33
- Tabs Ca1J
- Button CaS, IconButton Ca1D
- DataTable Ca2Z, with SymbolCell Ca1X inside it
- Tag CaT, StatusPill CaV
- Dialog Ca15, Input Ca1E
- EmptyState Ca17, ErrorState Ca18, Skeleton Ca10, Spinner CaZ, Toast Ca13
- DockGttTable Ca2F, ModifyGttDialog Ca5R
- PhoneListRow Ca52 (the look of the reflowed rows)
- Icon CaB

**Drawn locally:**

- the summary strip;
- the Active Filters row;
- the filter chips;
- the Market Data grid;
- the pinned columns and their scroll fade at 1024;
- the reflowed rows at 768;
- the bottom sheets.

### 1.7 Sample data

Indian (spec 7; broker `zerodha`; times as the page prints them; order ids made up, the first two as the dock uses them). Newest first:

| Time | Symbol | Exchange | Action | Qty | Price | Trigger | Type | Product | Order ID | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 02:32:08 pm | RELIANCE | NSE | SELL | 250 | 1,552.00 | -- | LIMIT | MIS | 26121700051907 | open |
| 02:05:41 pm | SBIN | NSE | BUY | 400 | 878.00 | 877.50 | SL | MIS | 26121700048213 | trigger pending |
| 01:48:12 pm | RELIANCE | NSE | BUY | 250 | -- | -- | MARKET | MIS | 26121700041566 | complete |
| 11:20:33 am | NIFTY29DEC2626000CE | NFO | BUY | 150 | 164.70 | -- | LIMIT | NRML | 26121700023390 | complete |
| 10:02:17 am | INFY | NSE | BUY | 50 | 1,598.00 | -- | LIMIT | CNC | 26121700012874 | rejected |
| 09:31:05 am | SBIN | NSE | SELL | 400 | -- | -- | MARKET | MIS | 26121700003152 | complete |

Notes on the orders:

- The two MARKET rows print `--` for Price. Spec 7 lists 1,531.40 and 870.10, which are the fills. This column carries the order's own price, 0 for a MARKET order, so the fills belong in the Trade Book (question 2).
- Summary: Buy Orders 4, Sell Orders 2, Completed 3, Open 2, Rejected 1. Currency code `INR`.
- Cancel All body: "This will cancel all 2 open orders. This action cannot be undone."
- The Active Filters board, which also serves as the empty-with-filters state, filters by "cancelled": no rows, "No orders match your filters".

Modify Order (the SBIN SL row):

- Instrument block: SBIN, NSE, Order ID 26121700048213, Type SL, Product MIS, Qty 400.
- Market Data: LTP 872.85, Bid 872.80, Ask 872.90, Prev Close 863.55, Open 865.00, High 875.40, Low 862.10, Volume 1,24,58,310.
- Fields: Quantity 400, Price 878.00, Trigger Price 877.50.

GTT (Indian; reuse the four rows of `TerminalDialogsSheetZoneGtt` Ca68 if they differ, so the page and the dock agree). Active first:

| Trigger ID | Type | Symbol | Exchange | Trigger Prices | Last Price | Legs | Status | Created | Expires |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 268431907 | Single | RELIANCE | NSE | 1,480.00 | 1,543.25 | BUY 250 @ 1,482.00 · LIMIT · CNC | active | 16 Dec 2026, 03:12 pm | 16 Dec 2027, 03:12 pm |
| 268431955 | OCO | INFY | NSE | 1,540.00 / 1,720.00 | 1,612.30 | SELL 50 @ 1,538.00 · LIMIT · CNC; SELL 50 @ 1,722.00 · LIMIT · CNC | active | 15 Dec 2026, 10:41 am | 15 Dec 2027, 10:41 am |
| 268429814 | Single | HDFCBANK | NSE | 960.00 | 987.60 | BUY 100 @ 961.00 · LIMIT · CNC · order 26121600031874 | triggered | 12 Dec 2026, 09:58 am | 12 Dec 2027, 09:58 am |
| 268420377 | Single | TCS | NSE | 3,050.00 | 3,198.45 | BUY 20 @ 3,051.00 · LIMIT · CNC | cancelled | 10 Dec 2026, 02:20 pm | 10 Dec 2027, 02:20 pm |

Notes on the GTT sample:

- HDFCBANK fired on 16 Dec, so its order is not in today's book.
- The spec's own GTT state is the empty one: "No GTT orders". Draw it as a state board.

Crypto (spec 7.1: broker `deltaexchange`, USD, no Product; ids made up; consistent with the crypto positions BTCUSDFUT +2 avg 98,105.00 and ETHUSDFUT -5 avg 3,601.82):

| Time | Symbol | Exchange | Action | Qty | Price | Trigger | Type | Order ID | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 02:28:41 pm | BTCUSDFUT | CRYPTO | SELL | 2 | 98,900.00 | -- | LIMIT | 7731049826 | open |
| 02:10:05 pm | ETHUSDFUT | CRYPTO | BUY | 5 | 3,700.00 | 3,695.00 | SL | 7731048112 | open |
| 12:52:19 pm | BTCUSDFUT | CRYPTO | BUY | 2 | -- | -- | MARKET | 7731041950 | complete |
| 10:44:37 am | ETHUSDFUT | CRYPTO | SELL | 5 | -- | -- | MARKET | 7731037406 | complete |
| 09:15:02 am | SOLUSDFUT | CRYPTO | BUY | 10 | 205.40 | -- | LIMIT | 7731030288 | cancelled |

Notes on the crypto sample:

- The ETH stop shows "open", not "trigger pending", as Delta maps it.
- Summary: Buy Orders 3, Sell Orders 2, Completed 2, Open 2, Rejected 0. Currency code `USD`.
- The GTT tab on Live shows: "GTT orders are not supported for broker 'deltaexchange' yet".

Toasts: `Order cancelled: 26121700048213`; `Order modified: 26121700048213`; "All orders cancelled"; `Downloaded orderbook_2026-12-17.csv`; `GTT cancelled: 268431907`.

---

## 2. /tradebook (`pages/TradeBook.tsx`)

### 2.1 Who comes here and what for

Traders come here after fills to see exactly what executed today: each trade's side, quantity, average price and value, and the order it belongs to (userguide 08: "Executed trades"). They reconcile it with strategy logs and the broker, filter by side, exchange or product, open a symbol's chart, and export the day to CSV. Nothing is edited here.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | <ul><li>Filters, Refresh, Export</li><li>Total Trades, Buy Trades, Sell Trades</li><li>The header and about 19 trades</li></ul> | <ul><li>Trade Filters (dialog)</li><li>The Active Filters row (while on)</li></ul> |
| 1024 x 768 | The same, about 15 trades | The same |
| 390 x 844 | <ul><li>The three counts</li><li>Filters, Refresh and Export as 44 icon buttons</li><li>The first six trades, each with side, symbol, quantity, price and value</li></ul> | <ul><li>The description</li><li>Order ID and time on each row's second line</li><li>Trade Filters as a sheet</li></ul> |

### 2.3 Inventory

- **Header** (`:311-410`, `flex-col sm:flex-row`): h1 "Trade Book" (`:313`); "View your executed trades" (`:314`).
- **Toolbar:**
  - "Filters" (`:320-331`): Settings2 icon, outline or filled with a red dot while on, aria "Open trade filters".
  - "Refresh" (`:390-399`): spins, aria "Refresh tradebook".
  - "Export" (`:400-408`): aria "Export tradebook to CSV".
- **Trade Filters dialog** (`:333-387`):
  - Title "Trade Filters"; description "Filter trades by action, exchange, or product".
  - Sections, each with a micro label:
    - "Action": chips "Buy", "Sell" (values BUY and SELL).
    - "Exchange": chips "NSE", "BSE", "NFO", "BFO", "MCX", "CDS".
    - "Product": chips "CNC", "MIS", "NRML". Hidden on crypto (`:367`).
  - Chips are as on Order Book: 32, fully rounded, pink while on (`FilterChip` `:107-125`).
  - Footer: ghost "Clear All", "Done".
- **Active Filters row** (`:413-454`):
  - "Active Filters:" with one pink badge per action, exchange and product value. Product badges are hidden on crypto (`:434`).
  - A red-outline "Clear All" button, aria "Clear active filters".
- **Summary** (`:457-482`, `grid gap-4 md:grid-cols-3`):
  - "Total Trades" (ink);
  - "Buy Trades" (green, with a TrendingUp icon);
  - "Sell Trades" (red, with a TrendingDown icon).
  - These counts follow the filters (`:294-298`). Order Book's do not.
- **States** (`:484-505`):

| State | What the source shows |
| --- | --- |
| Loading | Spinner. |
| Error | Centred muted text: "Failed to fetch trades" or the server message (`:220`, `:223`). |
| Empty with a filter on | "No trades match your filters" with a ghost sm "Clear Filters" (no icon, no EmptyState component). |
| Empty | "No trades today" as plain muted text. |

- **Table** (`:508-603`; no widths set; default sort time, newest first; sortable Symbol, Action, Time):

| # | Header | Align | Cell |
| --- | --- | --- | --- |
| 1 | Symbol | left | `ChartSymbolLink` |
| 2 | Exchange | left | Outline badge |
| 3 | Product | left | Secondary badge. Not rendered on crypto (`:526`, `:571`) |
| 4 | Action | left | BUY green or SELL destructive badge, with a trend icon |
| 5 | Qty | right | Mono, raw |
| 6 | Price | right | Mono, `formatCurrency(average_price)` |
| 7 | Trade Value | right | Mono, `formatCurrency(trade_value)` |
| 8 | Order ID | left | Mono 12 |
| 9 | Time | left | 14 muted, `formatTime` (12-hour en-IN) |

  There are no row actions and no footer total.
- **Toasts:** "No data to export" (`system`, `:251`); `Downloaded tradebook_2026-12-17.csv` (`clipboard`, `:288`); "Failed to export CSV" (`system`, `:290`).
- **Live:** refetches on `order_event` and `analyzer_update` (`:237-239`) and on mode change.
- **CSV:** drops Product on crypto (`:259`, `:270`).

### 2.4 Markets

| Concern | Indian broker | Crypto broker (`deltaexchange`) | Source |
| --- | --- | --- | --- |
| Product column, filter, active badges, CSV | Shown | Removed | `:526`, `:571`, `:367`, `:434`, `:259`, `:270` |
| Exchange filter chips | NSE, BSE, NFO, BFO, MCX, CDS | The same Indian list. There is no CRYPTO chip, so an exchange filter on crypto always empties the book. | `:350-361` |
| Currency and grouping | INR, en-IN | USD, en-US, 2 decimals | `lib/utils.ts:31-45` |
| Trade Value | qty x price | contracts x price, as the Delta mapping computes it, not the notional (2 BTCUSDFUT contracts read 196,210.00) | `openalgo/broker/deltaexchange/mapping/order_data.py:369-370` |

Words: "Qty", "Price" and "Trade Value" are neutral and stay. CRYPTO is a mono tag. There are no product words on crypto.

### 2.5 Today's layout and what is wrong for a trader

- **Header.** It stacks below 640 and sits on one line from 640.
- **Cards.** Three cards (`md:grid-cols-3`), about 90 high, one per row on phones (about 300px).
- **Table.** A card with `overflow-x-auto` and no column widths.
- **Fold.** About 10 trades above the fold at 1440 x 900, in the 1248 column.

Problems:

- BUY and SELL as green and red badges with trend arrows look like winning and losing trades.
- The counts take three tall cards.
- The table's natural widths leave Symbol cramped and figures uneven.
- On a phone the value and time are off-screen.
- The filter dialog offers Indian exchanges on a crypto account.

### 2.6 Proposed v3 layout

**Desktop 1440 x 900:**

1. **Page band 56.**
   - Left: "View your executed trades".
   - Right: "Filters" (secondary 32, `sliders-horizontal`, with an accent dot while on), "Refresh" (outline 32), "Export" (outline 32).
   - No danger and no primary.
2. **Active Filters row 40** (while on): as on Order Book. Tags use accent soft and mono, because every value here is a code. "Clear All" is danger-outline 24.
3. **Summary strip 40:** "Total Trades 4", "Buy Trades 2", "Sell Trades 2". The values are mono in ink, with `INR` at the right end. The trend icons are dropped.
4. **Table.** `DataTable` at density 36, inset 16:

   | Column | Width | Align | Cell kind |
   | --- | --- | --- | --- |
   | Symbol | flexible, about 408 | left | `symbol`, with the chart link |
   | Exchange | 72 | left | `tag`, neutral |
   | Product | 64 | left | `tag`, neutral |
   | Action | 64 | left | `tag`, buy or sell, soft |
   | Qty | 80 | right | `number` |
   | Price | 112 | right | `number` |
   | Trade Value | 136 | right | `number` |
   | Order ID | 128 | left | `code` 12 |
   | Time | 104 | left | `code` 12 text2 |

   - Sortable: Symbol, Action, Time.
   - Rows above the fold: (824 - 56 - 40 - 32) / 36 = 19.
   - Crypto drops Product; Symbol about 472.
5. **Trade Filters dialog.** `Dialog`, 448 wide.
   - Title "Trade Filters".
   - Body first line "Filter trades by action, exchange, or product".
   - Three micro-labelled chip groups (local chips, 28).
   - Footer: ghost "Clear All", primary "Done".
   - On crypto, draw without the Product group, and with the Indian exchange chips exactly as the source has them.
6. **States.**
   - Loading: skeleton rows and `--` counts.
   - Error: `ErrorState`, `message: 'Failed to fetch trades'`, `action: ''`.
   - Empty with a filter on: `EmptyState`, `icon: 'funnel'`, title "No trades match your filters", `helper: ''`, `action: 'Clear Filters'`.
   - Empty: `EmptyState`, `icon: 'inbox'`, title "No trades today", no helper, no action.
   - The source has no icon in either empty state. An icon adds no words, but it is a departure (section 5).

Why: Trade Book is a ledger, so the table gets the whole body (19 rows). The figures that matter for reconciliation (Qty, Price, Trade Value) sit together on the right in mono so they line up. Sides are blue and orange, so a sell no longer reads as a loss.

**Tablet 1024 x 768** (944 table):

- The same stack.
- `DataTable` density 36: Symbol flexible (about 280), Exchange 64, Product 56, Action 56, Qty 64, Price 96, Trade Value 120, Order ID 116, Time 92. Everything fits with no scroll.
- About 15 rows above the fold.

**Tablet 768 x 1024** (688):

- The band holds the description and the three buttons at 36.
- Summary strip 40.
- Sort bar 32: Symbol, Action, Time.
- Rows: the same `tr`, reflowed to 56 high.
  - Line 1: Symbol, exchange tag, product tag, side tag. At the right: Trade Value, mono 14.
  - Line 2: "Qty 250", "Price 1,531.40" (labels 12 text2, figures mono), Order ID (mono 12 text2). At the right: Time (mono 12 text2).
- About 14 rows above the fold.

**Phone 390 x 844:**

1. **Band 52.** "View your executed trades" (14 text2, one line). At the right: IconButtons 44 for Filters (with a dot while on), Refresh and Export. The aria labels stay as today: "Open trade filters", "Refresh tradebook", "Export tradebook to CSV".
2. **Summary.** Three cells (label 12 over value mono 16), 52 high.
3. **Active Filters row 44** (while on).
4. **Trades.** Reflowed rows in the PhoneListRow look, `compact: true`, about 64 high.
   - Line 1: symbol, side tag, exchange tag, product tag. At the right: Trade Value.
   - Line 2: "Qty 250", "Price 1,531.40", Order ID. At the right: time.
   - There are no actions.
   - About seven trades show above the bottom bar.
5. **Trade Filters** as a bottom sheet (chips 36, footer 44).

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Button CaS, IconButton Ca1D, DataTable Ca2Z, Tag CaT, Dialog Ca15, EmptyState Ca17, ErrorState Ca18, Skeleton Ca10, Toast Ca13, PhoneListRow Ca52 (the look), Icon CaB.

**Drawn locally:** the summary strip, the Active Filters row, the chips, the reflowed rows and the bottom sheet.

### 2.7 Sample data

Indian (the four fills behind spec 7's complete orders; the SBIN sell filled in two parts, as the dock sample has it). Newest first:

| Symbol | Exchange | Product | Action | Qty | Price | Trade Value | Order ID | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | MIS | BUY | 250 | 1,531.40 | 3,82,850.00 | 26121700041566 | 01:48:12 pm |
| NIFTY29DEC2626000CE | NFO | NRML | BUY | 150 | 164.70 | 24,705.00 | 26121700023390 | 11:20:33 am |
| SBIN | NSE | MIS | SELL | 150 | 870.10 | 1,30,515.00 | 26121700003152 | 09:31:06 am |
| SBIN | NSE | MIS | SELL | 250 | 870.10 | 2,17,525.00 | 26121700003152 | 09:31:05 am |

- Summary: Total Trades 4, Buy Trades 2, Sell Trades 2. Currency code `INR`.
- Filtered sample: Active Filters "SELL". Two rows; Total Trades 2, Buy Trades 0, Sell Trades 2.

Crypto (`deltaexchange`, USD, no Product):

| Symbol | Exchange | Action | Qty | Price | Trade Value | Order ID | Time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BTCUSDFUT | CRYPTO | BUY | 2 | 98,105.00 | 196,210.00 | 7731041950 | 12:52:19 pm |
| ETHUSDFUT | CRYPTO | SELL | 5 | 3,601.82 | 18,009.10 | 7731037406 | 10:44:37 am |

- Summary: Total Trades 2, Buy Trades 1, Sell Trades 1. Currency code `USD`.

Toast: `Downloaded tradebook_2026-12-17.csv`.

---

## 3. /action-center (`pages/ActionCenter.tsx`)

### 3.1 Who comes here and what for

Traders who run strategies, webhooks or platform alerts in **Semi-Auto** mode use this page. Every eligible Live placement waits here until they approve it. They keep the page open (it plays a sound and shows a toast when an order is queued), check each order's strategy, symbol, side, size and type, then approve it (sent to the broker at once), reject it, or approve all.

The docs (`new-features/action-center.md`, userguide 22) ask them to:

- watch for orders still "Sending" or whose "Status unclear";
- check the broker's order book before placing again;
- delete records they no longer need (deleting does not cancel anything).

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | <ul><li>"Approve All (n)"</li><li>Refresh</li><li>The four tabs with their counts</li><li>The five counts</li><li>The Orders header with its count</li><li>About 12 orders, each with Approve and Reject visible</li><li>Any "Status unclear" warning in full</li></ul> | <ul><li>Toggle Order Mode</li><li>The back link</li><li>Each order's details (expand)</li><li>The "OpenAlgo Action Center" explanation, below the table</li></ul> |
| 1024 x 768 | The same, about 8 orders (reflowed rows) | The same |
| 390 x 844 | <ul><li>The tabs with counts</li><li>"Approve All (n)" at full width</li><li>The first three or four orders, each with Approve and Reject at 44</li><li>Warnings in full</li></ul> | <ul><li>The description</li><li>The five counts</li><li>Details (expand)</li><li>The explanation, at the end of the list</li></ul> |

### 3.3 Inventory

- **Page-level loading** (`:438-444`): a 32px CSS spinner replaces the whole page until the first answer.
- **Info alert** (`:449-457`, first on the page):
  - `Alert` with an Info icon.
  - Title "OpenAlgo Action Center".
  - Text: "Centralized hub for managing semi-automated trading orders. When Semi-Auto mode is enabled in API Key settings, all incoming orders are queued here for manual approval before broker execution."
- **Header** (`:460-500`, a row that never stacks):
  - Left: a Link to /dashboard holding an ArrowLeft icon (16, no accessible name), and h1 "Action Center" (24 / 700) with a PlayCircle icon. Under them: "Review and manage pending orders".
  - Right:

  | Control | Notes |
  | --- | --- |
  | "Approve All ({n})" | Green; shown only on the Pending tab when pending > 0; a spinner while approving (`:474-488`); no confirmation |
  | "Refresh" | Outline, with a spinning icon (`:489-492`) |
  | "Toggle Order Mode" | A Link to /apikey wrapping an outline button with a Settings icon (`:493-498`) |

- **Tabs** (`:503-531`; default Pending; changing tab refetches with `?status=`):

  | Tab | Count badge |
  | --- | --- |
  | "Pending" | Destructive and pulsing, when > 0 |
  | "Approved" | Green, when > 0 |
  | "Rejected" | Destructive, when > 0 |
  | "All Orders" | None |

- **Summary** (`:534-565`, `grid-cols-2 sm:grid-cols-5`, the number above the label):
  - "Pending Approval" (yellow), "Buy Orders" (green), "Sell Orders" (red), "Approved" (green), "Rejected" (red).
  - They count every record, whatever the tab (`openalgo/services/action_center_service.py:221-260`, `:299-307`).
  - Buy and Sell count only `action` BUY or SELL; "Multiple" and "MULTI" count in neither.
- **Orders card** (`:568-838`):
  - `CardTitle` "Orders" and `CardDescription` "{n} orders" (the rows on this tab).
  - A bordered table.

  | # | Header | Align | Cell |
  | --- | --- | --- | --- |
  | 1 | Strategy | left | Outline badge with the strategy name, then `api_type` in 12 muted under it ("placeorder", "optionsmultiorder", "basketorder", "splitorder" ...) |
  | 2 | Symbol | left | Plain 14 / 500. Server shapes: "SBIN"; "NIFTY (2 legs)" (optionsmultiorder); "NIFTY ATM CE" (optionsorder); "Basket (3 orders)" |
  | 3 | Exchange | left | Badge: NSE default, NFO secondary, others outline (`:387`) |
  | 4 | Action | left | BUY green with ArrowUp, SELL red with ArrowDown; otherwise muted ("MULTI", "Multiple") |
  | 5 | Quantity | right | Mono, raw: `400`, `150`, `"75"`, `1000 (split: 250)` |
  | 6 | Price | right | Mono, raw: `{order.price \|\| 0}`, so "0" for MARKET, "1598" for a limit, "Multiple" |
  | 7 | Order Type | left | Badge: MARKET default, LIMIT secondary, SL and SL-M destructive (`:398`); "Multiple" |
  | 8 | Product | left | Secondary badge: MIS, CNC, NRML, "Multiple" |
  | 9 | Created | left | `created_at_ist` in mono 14 ("2026-12-17 14:34:12 IST"); under it the relative time in 12 muted: "Just now", "1 minute ago", "{n} minutes ago", "1 hour ago", "{n} hours ago", "Yesterday", "{n} days ago" (`:414-436`) |
  | 10 | Actions | left | See below |

- **Actions cell** (`:654-728`, wrapping flex, 4 gap). In order:
  1. Expand: ghost 32, ChevronDown or ChevronUp, aria "Expand order details" or "Collapse order details".
  2. "Sending": outline badge, 32 high. Shown on an approved order whose send has had no broker answer for under 2 minutes (`broker_status === 'submitting'`, `:83-111`).
  3. "Status unclear": amber outline badge. Shown when that is still true after 2 minutes.
  4. On pending rows: Approve (green sm 32, Check icon, no text, no accessible name, a spinner while approving) and Reject (destructive sm 32, X icon, no text, no name). Neither asks for confirmation.
  5. On other rows: Delete (ghost sm 32, Trash2 in destructive, no name), which opens the confirm.
- **Warning row** (`:732-748`, under an order whose status is unclear):
  - An `Alert` (warning, `role="alert"`) spanning all columns.
  - Title "This order may still be sending".
  - Text: "OpenAlgo has no broker answer recorded. A split or basket order can take longer than two minutes. Sending may still be in progress, or an interruption may have left its outcome unknown. Check your broker's order book and refresh this page. Do not place this order again while its status is unclear."
- **Expanded row** (`:751-831`, muted ground, colSpan 10):
  - Heading "Order Details".
  - **Basket orders:** "Basket Order with {n} orders", then one card per order containing:
    - an outline badge "Order {i}";
    - the symbol (500);
    - a BUY or SELL badge;
    - a 4-column grid of every key as "key: value".
  - **Everything else:** a grid (2 columns, 4 from `md`) of tiles. Each tile has the key upper-cased by CSS (12 muted) over the value (500, `break-all`). An object value prints as JSON with 2-space indent; an options multi-order's `legs` is the common case.
  - The API key is never in this data (`action_center_service.py:66-68`).
- **Empty** (`:591-604`, one table row):
  - "No orders found".
  - Under it (14): "Enable Semi-Auto mode in " + a link "API Key settings" (to /apikey) + " to queue orders here".
- **Delete Order? confirm** (`:842-857`):
  - Title "Delete Order?".
  - Body "Are you sure you want to delete this order? This action cannot be undone."
  - Footer "Cancel", "Delete" ("Deleting..." while it works).
- **Toasts** (category `actionCenter`):

| Event | Toast |
| --- | --- |
| Load failed | Error "Failed to load action center data" (`:183`) |
| Order queued (socket) | Warning `New Order Queued: {message}`, 5000 ms (`:242`). The server message is "New {api_type} order queued for approval" (`openalgo/services/order_router_service.py:166-170`), so it reads "New Order Queued: New placeorder order queued for approval". |
| Refresh | Success "Data refreshed" (`:276`) |
| Approve, success | The server message, "Order approved and executed successfully", or "Order approved and executed" (`:288`) |
| Approve, warning | The server message, for example "Order approved but execution failed" (`:291`) |
| Approve, error | "Failed to approve order" (`:294`, `:298`). If the order was already handled, the server's 409 message: "This order was already approved or rejected. Check the Action Center." |
| Reject | Success "Order rejected" (`:313`); error "Failed to reject order" |
| Delete | Success "Order deleted" (`:336`); error "Failed to delete order" |
| Approve All, success | "Successfully approved and executed all {n} orders", "Approved {n} orders. {m} executed successfully", or "All orders approved" (`:359`) |
| Approve All, warning | "Approved {n} orders. {m} executed successfully, {k} failed", or the "already approved or rejected from another screen" message (`:362`) |
| Approve All, error | "Approved {n} orders but all executions failed", or "Failed to approve all orders" (`:365`, `:369`) |
| Approve All, info | "No pending orders to approve" (from the server) |

  The server wording is in `openalgo/blueprints/orders.py:1076-1093` and `:1222-1246`.

### 3.4 Markets

There is no crypto branch on this page: no `isCrypto`, no currency formatter, Product always shown, and prices printed raw. A crypto account in Semi-Auto would show the same table with CRYPTO in Exchange and the stored product (NRML) in Product. Draw no crypto board for Action Center. Words: "Quantity" stays (it is this page's own header), and the side and code tags follow the family rules.

Analyzer: Semi-Auto queues Live placements, and Analyzer execution can go straight to Sandbox (docs). The page itself does not change with the mode, so the Analyzer board is the same page in the Analyzer look.

### 3.5 Today's layout and what is wrong for a trader

- **Space before the first order.** From the top:
  - the explanation alert, about 90;
  - the header;
  - the tabs;
  - five KPI cards (2 columns below 640, so the fifth card sits alone; 5 from 640);
  - then the card.
  - About 470px goes before the first order, so about 4 to 5 orders show above the fold at 1440 x 900.
- **Header on phones.** The header does not stack: on a phone the title and three buttons share one line and squeeze.
- **Table on phones.** The table scrolls sideways, so Approve and Reject are off-screen.

Problems:

- A trader opens this page to act on the queue, but a paragraph they read once sits above everything.
- Approve All, Approve and Reject are colour-only icon buttons (green and red) with no names.
- The pulsing red Pending count alarms rather than informs.
- BUY green and SELL red read as outcomes.
- SL orders get a destructive red badge.
- Prices print raw ("0", "1598").
- The "Status unclear" warning, the one safety message on the page, is buried in a wide table.

### 3.6 Proposed v3 layout

**Desktop 1440 x 900:**

1. **Page band 56.**
   - Left: `IconButton` 32 `arrow-left` (the back link to /dashboard), then "Review and manage pending orders" (14 text2). The title is in the top bar; the PlayCircle glyph is dropped (section 5).
   - Right:
     - "Approve All (3)": `Button` **primary** 32 with `check`, only on the Pending tab when pending > 0; loading state while approving.
     - "Refresh": outline 32, `refresh-cw`.
     - "Toggle Order Mode": outline 32, `settings`.
2. **Tab band 40.** `Tabs` (Ca1J) with items "Pending", "Approved", "Rejected", "All Orders", and counts "3", "4", "1" and none. Size 40, `stretch: false`.
   - The Pending count is drawn locally in the warning tone (warningSoft ground, warning text), because `CountPill` (CaW) has no tone. It does not pulse.
   - The Approved and Rejected counts are neutral `CountPill`.
3. **Summary strip 40** (local): "Pending Approval 3", "Buy Orders 5", "Sell Orders 2", "Approved 4", "Rejected 1". The values are mono in ink; Pending Approval is in the warning tone while above 0.
4. **Orders panel.** `SectionPanel` (Ca29) with `title: 'Orders'`, `meta: '3 orders'`, header 40, `padding: 0`, then the table.
   - The header row comes from DataTable (32, micro labels).
   - The rows are drawn locally on DataTable styling, because rows are two lines and DataTable's densities stop at 36. Rows are 48 (line 1 14 / 20, line 2 12 / 16), with 1px grid separators.

   | Column | Width | Align | Line 1 | Line 2 |
   | --- | --- | --- | --- | --- |
   | Strategy | 120 | left | Tag, outline, `mono: false` ("ORB Breakout") | `api_type` 12 text2 |
   | Symbol | flexible, about 156 | left | Mono 14 / 500, no chart link (the source has none) | |
   | Exchange | 88 | left | Tag, neutral, mono | |
   | Action | 72 | left | Side tag (buy or sell soft); "MULTI" and "Multiple" as a neutral tag | |
   | Quantity | 156 | right | Mono 14, raw ("1000 (split: 250)") | |
   | Price | 80 | right | Mono 14 ("--" for 0, "1,598.00"); "Multiple" in 14 text2 | |
   | Order Type | 72 | left | Tag, neutral (SL and SL-M neutral too) | |
   | Product | 72 | left | Tag, neutral | |
   | Created | 180 | left | Mono 12 ("2026-12-17 14:34:12 IST") | Relative time, 12 text2 |
   | Actions | 172 | left | Buttons and tags, see below | |

   - **Actions on a pending row:** expand (`IconButton` 28, `chevron-down` or `chevron-up`); Approve (`Button` secondary 28, iconName `check`, no label); Reject (`Button` danger-outline 28, iconName `x`, no label).
   - **Actions on any other row:** expand; then "Sending" (`Tag` info soft, `mono: false`) or "Status unclear" (`Tag` warning soft) when one applies; then Delete (`Button` danger-outline 28, `trash-2`, no label).
   - Tooltips "Approve", "Reject" and "Delete" on hover and focus (new words, section 5).
   - If `Button` cannot draw a label-less icon, draw a local 28 square with `Icon` CaB in the button's tone.
   - Rows above the fold: (824 - 56 - 40 - 40 - 40 - 32) / 48 = 12.
5. **Warning row.** Directly under its order, spanning the row: `InlineAlert` (Ca14) with `tone: 'warning'`, title "This order may still be sending" and the full text. It is about 76 high at 1168 (two lines of text), with a 12 inset. Keep it a full-width row of the same tbody, so `role="alert"` stays with the order it describes.
6. **Expanded row.** Under its order, raised ground, 16 padding: "Order Details" (14 / 600).
   - A placeorder: a 4-column grid of tiles, each tile a surface ground with radius 6 and 12 padding. The key is a micro label (it is already upper-cased by CSS); the value is 14 / 500, mono for figures and codes.
   - An object value (`LEGS`) spans all four columns as mono 12 pre-formatted JSON.
   - A basket: "Basket Order with 3 orders" (12 text2), then one block per order:
     - a neutral Tag "Order 1";
     - the symbol (mono 14 / 500);
     - a side tag;
     - a 4-column grid of "key: value" pairs (12 text2 key, 14 value).
7. **Explanation.** Below the table, at the end of the scroll: `InlineAlert` with `tone: 'info'`, title "OpenAlgo Action Center", and the full text verbatim (about 64 at 1168). On an empty tab it sits right under the empty row, where a first-time visitor needs it.
8. **Empty.** One table row (still a `tr`, colSpan 10), about 96 high and centred:
   - "No orders found" (14 / 500);
   - "Enable Semi-Auto mode in API Key settings to queue orders here", with "API Key settings" drawn as a `Button` link-variant text.
9. **Delete Order?** `Dialog`, 400 wide, `closable: false`.
   - The body sentence.
   - Footer: secondary "Cancel", danger "Delete". On the busy board the action shows "Deleting..." in the loading state.
10. **Loading.**
    - First load: the source replaces the page with a spinner. Draw the band, tabs and strip, with `--` counts, and 6 skeleton rows of 48.
    - Refresh: the Refresh icon spins and the button is disabled.

Why:

- The queue is the job, so the first order sits 208 below the top bar instead of about 470.
- Approve All is the one primary, in ink.
- Approve and Reject keep their immediacy and icons, but become bordered 28 targets with names on hover. Reject (loss) is clearly apart from Approve (neutral).
- "Status unclear" and its warning get the warning tone, and the warning spans the row so it is read in full.
- The explanation is kept word for word but moved below the work.

**Tablet 1024 x 768** (body 968 x 692; 944 wide):

- **Band.** As desktop, with buttons at 32 (about 240 plus 420).
- **Tabs and strip.** As desktop.
- **Header.** The `thead` is visually hidden; the page has no sortable columns.
- **Rows: the same `tr`, reflowed as a 64-high grid, 12 padding.**
  - Line 1: Symbol (mono 14 / 500), side tag, Exchange tag, Order Type tag, Product tag. At the right: Quantity (mono 14), then Price (mono 14, 96 wide).
  - Line 2: Strategy tag, `api_type` (12 text2), Created (mono 12 text2), relative time (12 text2). At the right: the "Sending" or "Status unclear" tag when one applies.
  - Right edge, spanning both lines: expand, Approve and Reject (or expand and Delete), as 36 squares.
- About 8 rows above the fold. Warning rows and expanded rows span the full width.

**Tablet 768 x 1024** (712 body, 688 wide):

- **Band 56.** The back arrow 36 and the description at the left. Approve All 36 (primary), then Refresh 36 and Toggle Order Mode 36 with labels (about 460 in all).
- **Tabs, strip and rows.** As at 1024. The Created timestamp moves to line 2's left when line 1 is full. Rows are 72.
- About 11 rows above the fold.

**Phone 390 x 844** (body 644, 12 padding):

1. **Band 52.** At the left, `IconButton` 44 `arrow-left`. At the right, IconButtons 44: Refresh (`refresh-cw`) and Toggle Order Mode (`settings`, aria "Toggle Order Mode", still wrapped in its /apikey link).
2. **Description line 32:** "Review and manage pending orders" (14 text2).
3. **Tab band 44.** The four tabs with counts, `stretch: true`, scrolling sideways if they do not fit.
4. **Approve All (3).** A primary 44 at full width (366), on the Pending tab when pending > 0.
5. **Summary.** Five cells, about 73 wide; the label (12 / 16) may take two lines ("Pending / Approval"); value mono 16. 60 high.
6. **Orders: the same `tr`, reflowed in the PhoneListRow look**, with `actionsLine: 3`.
   - Line 1: symbol (mono 14 / 500), side tag, exchange tag. At the right: Quantity (mono 14).
   - Line 2: Order Type tag, Product tag, strategy tag. At the right: Price.
   - Line 3: Created (mono 12 text2) and the relative time. At the right: expand, Approve and Reject (or the Sending or Status unclear tag, plus expand and Delete), each 44.
   - About 104 high. About 3.5 orders show above the bottom bar.
   - Warning and expanded rows run full width under their order. Detail tiles are 2 across.
7. **Explanation.** At the end of the list, as an info `InlineAlert`.
8. **Delete Order?** A centred `Dialog`, 358 wide, with 44 buttons. PhoneBottomBar `current: 'menu'`.

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Tabs Ca1J, CountPill CaW, Button CaS, IconButton Ca1D, Tag CaT, SectionPanel Ca29, DataTable Ca2Z (header styling), InlineAlert Ca14, Dialog Ca15, Skeleton Ca10, Toast Ca13, PhoneListRow Ca52 (the look), Icon CaB.

**Drawn locally:** the warning-tone count pill, the summary strip, the two-line rows, the Actions cell, the expanded details, the empty row and the reflowed rows.

### 3.7 Sample data

Board clock: 17 Dec 2026, 14:34:30 IST. Strategy names are made up. No real names, keys or accounts appear. Records, newest first; the All Orders tab shows all eight:

| Strategy | api_type | Symbol | Exchange | Action | Quantity | Price | Order Type | Product | Created | Relative | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ORB Breakout | placeorder | SBIN | NSE | BUY | 400 | -- | MARKET | MIS | 2026-12-17 14:34:12 IST | Just now | pending |
| Nifty Straddle | optionsmultiorder | NIFTY (2 legs) | NSE_INDEX | SELL | 150 | Multiple | MARKET | NRML | 2026-12-17 14:31:52 IST | 2 minutes ago | pending |
| Rebalance | basketorder | Basket (3 orders) | Multiple | Multiple | 75 | Multiple | Multiple | Multiple | 2026-12-17 14:20:05 IST | 14 minutes ago | pending |
| Momentum | splitorder | ITC | NSE | BUY | 1000 (split: 250) | -- | MARKET | MIS | 2026-12-17 14:33:28 IST | 1 minute ago | approved, "Sending" (approved 14:33:40) |
| Momentum | placeorder | AXISBANK | NSE | SELL | 300 | -- | MARKET | MIS | 2026-12-17 14:28:51 IST | 5 minutes ago | approved, "Status unclear" plus the warning row (approved 14:29:02) |
| ORB Breakout | placeorder | RELIANCE | NSE | BUY | 250 | -- | MARKET | MIS | 2026-12-17 13:48:09 IST | 46 minutes ago | approved (filled 01:48:12 pm in the Order Book) |
| ORB Breakout | placeorder | INFY | NSE | BUY | 50 | 1,598.00 | LIMIT | CNC | 2026-12-17 10:02:11 IST | 4 hours ago | approved (the broker rejected it at 10:02:17 am, as the Order Book shows) |
| Momentum | placeorder | WIPRO | NSE | BUY | 100 | -- | MARKET | MIS | 2026-12-17 11:05:47 IST | 3 hours ago | rejected |

Counts and tabs:

- Summary: Pending Approval 3, Buy Orders 5, Sell Orders 2, Approved 4, Rejected 1. The basket counts in neither Buy nor Sell.
- Tabs: Pending 3, Approved 4, Rejected 1, All Orders.
- Pending tab: "3 orders" and "Approve All (3)".
- Approved tab: "4 orders", and no Approve All.
- The Price column draws the proposed format. The source prints "0" and "1598" (section 5).

Expanded SBIN (placeorder), tiles in the request's order:

| Key | Value |
| --- | --- |
| STRATEGY | ORB Breakout |
| SYMBOL | SBIN |
| ACTION | BUY |
| EXCHANGE | NSE |
| PRICETYPE | MARKET |
| PRODUCT | MIS |
| QUANTITY | 400 |
| PRICE | 0 |
| TRIGGER_PRICE | 0 |
| DISCLOSED_QUANTITY | 0 |

The tiles show raw values, so 0 stays here.

Expanded Basket (3 orders): "Basket Order with 3 orders".

| Card | Symbol and side | Pairs |
| --- | --- | --- |
| Order 1 | HINDUNILVR, BUY | symbol: HINDUNILVR, exchange: NSE, action: BUY, quantity: 10, pricetype: MARKET, product: CNC |
| Order 2 | ASIANPAINT, BUY | the same keys, quantity 15 |
| Order 3 | LT, BUY | the same keys, quantity 50 |

Expanded NIFTY (2 legs):

| Key | Value |
| --- | --- |
| STRATEGY | Nifty Straddle |
| UNDERLYING | NIFTY |
| EXCHANGE | NSE_INDEX |
| EXPIRY_DATE | 29DEC26 |
| LEGS | `[{"offset": "ATM", "option_type": "CE", "action": "SELL", "quantity": 75, "pricetype": "MARKET", "product": "NRML"}, {... "PE" ...}]`, pretty-printed |

Toasts:

- "New Order Queued: New placeorder order queued for approval" (warning)
- "Order approved and executed successfully"
- "Order rejected"
- "Successfully approved and executed all 3 orders"
- "Order deleted"
- "Data refreshed"

---

## 4. Board plan

There are three looks for every board (Live dark, Live light, Analyzer), 120 apart. Device boards are exactly the device size, padding 0, fold line on. Titles follow the pattern "Books / Order Book / Live dark".

| Group | Rows (three looks each) |
| --- | --- |
| Desktop 1440 x 900 (Pa8) | <ul><li>Order Book</li><li>Order Book / Crypto broker</li><li>Order Book / GTT</li><li>Trade Book</li><li>Trade Book / Crypto broker</li><li>Action Center / Pending</li><li>Action Center / All Orders (Sending, Status unclear with its warning, the basket expanded)</li></ul> |
| Tablet 1024 x 768 (PaE) | <ul><li>Order Book</li><li>Order Book / Crypto broker</li><li>Trade Book</li><li>Trade Book / Crypto broker</li><li>Action Center / Pending</li></ul> |
| Tablet 768 x 1024 (PaE) | The same five |
| Phone 390 x 844 (PaK) | <ul><li>Order Book</li><li>Order Book / Crypto broker</li><li>Order Book / GTT</li><li>Trade Book</li><li>Trade Book / Crypto broker</li><li>Action Center / Pending</li><li>Action Center / All Orders</li></ul> |

State boards, one look each, rotating looks:

| Device | States |
| --- | --- |
| Desktop | <ul><li>Order Filters (dialog, two chips on)</li><li>Active Filters on and empty ("No orders match your filters")</li><li>Cancel All Orders?</li><li>Modify Order: SL (SBIN) and MARKET (the note line)</li><li>Modify Order loading quotes ("Loading quotes...")</li><li>Order Book empty ("No orders today")</li><li>Loading</li><li>Error</li><li>GTT empty ("No GTT orders")</li><li>GTT / Crypto ("GTT orders are not supported for broker 'deltaexchange' yet")</li><li>Cancel GTT?</li><li>Modify GTT Single and OCO</li><li>Trade Filters (Indian, and crypto without Product)</li><li>Trade Book empty ("No trades today")</li><li>Action Center empty ("No orders found")</li><li>Delete Order? (and busy)</li><li>Action Center first load</li><li>Toasts: "New Order Queued: ...", `Order cancelled: ...`, "Order approved but execution failed"</li></ul> |
| Phone | <ul><li>Order Filters sheet</li><li>Modify Order sheet</li><li>Cancel All Orders?</li><li>GTT Modify sheet</li><li>Trade Filters sheet</li><li>Action Center expanded row</li><li>Action Center warning row</li><li>Delete Order?</li></ul> |

Crypto rows: Order Book and Trade Book only. There is no crypto Action Center board.

---

## 5. Departures from the source (draw them; the owner should see the list)

1. **Currency glyph.** No glyph in cells, and a quiet `INR` or `USD` at the right of the summary strip. The source prints ₹ or $ on every price and value.
2. **Missing values.** `--` for a zero price or trigger (MARKET orders, orders with no trigger) and for counts while loading. The source prints ₹0.00, and 0 for counts. Showing `--` is a formatter change at implementation.
3. **Action Center prices.** Formatted with grouping and 2 decimals ("1,598.00", and `--` for 0). The source prints the raw value ("1598", "0"). This is a formatter change. Quantity stays raw, because it is a server string.
4. **Loading.** Skeleton rows instead of the spinner. This applies to Action Center's first load too, which today replaces the whole page.
5. **Colour.**
   - Counts are in ink; the source has green, red, blue and yellow.
   - Sides are blue and orange soft tags; the source has green and red badges. The trend and arrow icons are dropped from Trade Book and Action Center.
   - SL and SL-M are neutral tags; the source uses destructive red.
   - Bid, Ask, High and Low in the Modify Order dialog are in ink; the source has green and red.
6. **Status.** A StatusPill (dot plus word) replaces the icon plus coloured word. "open" and "trigger pending" share the working tone; the word tells them apart (the source has blue and amber).
7. **Filter on-state.** An accent dot on a secondary Filters button, and accent chips. The source fills the button and adds a red dot, with pink chips and badges.
8. **Approve buttons.**
   - Approve All is primary ink (the source has green).
   - Row Approve is a neutral secondary button (green in the source).
   - Row Reject is danger-outline (solid destructive in the source).
   - Delete is danger-outline (ghost red in the source).
   - Tooltips "Approve", "Reject" and "Delete" are new words.
9. **Pending count.** Warning tone without the pulse (the source is destructive and pulsing).
10. **Action Center order.** The explanation alert moves from the top of the page to below the table. The PlayCircle glyph by the title is dropped; the title lives in the top bar. The back arrow stays.
11. **Empty-state icons.** Trade Book's empty states gain an icon (`funnel`, `inbox`); the source shows text only. Order Book's FilterX becomes `funnel` (FilterX is not in the curated set), and Settings2 becomes `sliders-horizontal`.
12. **Narrow-width rows.** At 768 and on phones, rows reflow into blocks of two or three lines, a layout change of the same `tr`. At 1024 Order Book pins Symbol and the two action columns. Today every column scrolls sideways at every narrow width.
13. **Confirm buttons.** The "Cancel All" confirm button is drawn as danger; the source's action button uses the default style.

---

## 6. Open questions for the owner

1. **Clock format.** The page books print 12-hour times ("02:32:08 pm"); the /trading dock prints 24-hour. Keep each as it is (the default), or make both 24-hour (a formatter change)?
2. **MARKET prices.** Spec 7 lists the MARKET orders' fills (1,531.40, 870.10) in the Order Book. The page shows the order's own price, which is 0 for MARKET orders. The boards draw `--`. Confirm, or ask for an "Avg" column, which would be a data change and out of scope for a reskin.
3. **Crypto Trade Value** is contracts x price (2 BTCUSDFUT contracts give 196,210.00 USD), not the notional. The boards draw what the source computes. Check on a real Delta account whether this needs a data fix.
4. **Trade Filters on crypto** offer only Indian exchange chips (no CRYPTO). Add a CRYPTO chip at implementation? That is a code change.
5. **Trader wording.**
   - GTT's "not supported" message shows the internal broker id ("for broker 'deltaexchange'").
   - The Modify GTT checks show API field names ("triggerprice_sl or triggerprice_tg is required for SINGLE").
   - "New Order Queued: New placeorder order queued for approval" repeats itself and names an API type.
   - All of these break the trader-message rule. Reword at implementation, or draw them as they are (the default)?
6. **Accessible names.** Approve, Reject and Delete in Action Center, and the back arrow, have none. Add aria-labels "Approve", "Reject", "Delete" and "Back to Dashboard" at implementation. The tests count buttons, not names, so the counts stay the same.
7. **No confirmation on single-row actions.** Order Book's row cancel, and Action Center's Approve and Reject, fire at once. Keep it that way (the default, as in the docs), or confirm?
8. **Phone bottom bar.** Today's phone bottom bar has Tradebook; the v3 bar (Dashboard, Orderbook, Positions, Trading, Menu) puts Tradebook behind Menu. Confirm.
9. **Rail per market.** As books-a found, Rail (Ca25) has no market prop, so crypto boards list Holdings. A capability prop is needed.
10. **Toast offset.** 64 as books-a drew it, or the top bar height plus 8 (56)?
11. **Currency code.** Is the quiet code at the end of the summary strip wanted on pages with no hero figure?
12. **Modify Order on crypto.** The price step is 0.05 for every broker, and Volume uses Indian grouping on crypto. Neither is a design matter, but check both on a Delta account.
