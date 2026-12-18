# Recon: dashboard, trading books, sandbox and analyzer pages

Source: `openalgo/frontend/src` (React 19, Tailwind, shadcn-style primitives in `components/ui`). Read-only reconnaissance of what the code renders today. Nothing here was run in a browser; every statement is from reading the files named.

Routes covered (12): `/dashboard`, `/positions`, `/orderbook`, `/tradebook`, `/holdings`, `/pnl-tracker`, `/sandbox`, `/sandbox/mypnl`, `/sandbox/commissions`, `/sandbox/calculator`, `/analyzer`, `/action-center`.

## 0. What wraps every one of these pages

All twelve routes sit inside `<Route element={<Layout />}>` in `App.tsx` (lines 205 to 331). None uses `FullWidthLayout`.

`components/layout/Layout.tsx` renders, top to bottom:

1. `Navbar`: sticky, 56 px high (`h-14`), bottom border, translucent background with blur. Left: hamburger (below 768 px only, opens a left sheet 288 px wide), logo plus the word OpenAlgo (word hidden below 640 px). Middle: horizontal text tabs (hidden below 768 px): Dashboard, Orderbook, Tradebook, Positions, Trading, Agent, Platforms, Strategies, Logs, Tools; some collapse into a More dropdown below 1024 px and 1280 px. Right: account controls (broker badge, Live or Analyze badge, mode switch button, light or dark toggle, profile dropdown). Files: `components/layout/Navbar.tsx`, `components/layout/AccountControls.tsx`, `config/navigation.ts`.
2. `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1">`: a centred, width-capped column with 16 px side padding and 24 px top padding. On phones the bottom padding grows to 96 px to clear the bottom nav.
3. `Footer`: hidden below 768 px.
4. `MobileBottomNav`: fixed to the bottom, below 768 px only, 64 px high, four items with an icon over a 10 px label: Dashboard, Orderbook, Tradebook, Positions (`components/layout/MobileBottomNav.tsx`).

How the pages in scope are reached: Dashboard, Orderbook, Tradebook, Positions are in the main nav and the phone bottom nav. Holdings, PnL Tracker, Sandbox and Action Center are in the profile dropdown (`profileMenuItems`). `/analyzer` has no entry in `config/navigation.ts`; the same component is also mounted at `/logs/sandbox`. The three `/sandbox/*` sub-pages are reached from buttons on each other.

Double padding to know about: `PnLTracker`, `Sandbox`, `SandboxPnL`, `SandboxCommissions`, `SandboxCalculator` and `Analyzer` each wrap themselves in a second `container mx-auto py-6 px-4` inside the layout's own container, so they sit 16 px further in on each side and 24 px lower than Dashboard, Positions, OrderBook, TradeBook and Holdings, which use a bare `space-y-6` root. `ActionCenter` adds `py-6` only.

Modes and themes (`index.css`, `stores/themeStore.ts`): Live mode has light and dark token sets plus an optional accent via `data-theme`. Analyzer mode adds the class `analyzer` to the root element, which swaps the tokens for a dark purple set (hue 280) and disables the light or dark toggle. Tailwind `dark:` variants also apply under `.analyzer`. A `.sandbox` amber token block exists in `index.css` but the theme store only ever adds `analyzer` or `dark`. None of the twelve pages branches its markup on the mode. What changes in analyzer mode is the tokens and the data: Dashboard, Positions, OrderBook, GTT tab, TradeBook and Holdings subscribe to `onModeChange` and refetch, so they then show sandbox funds, positions, orders and trades. Hardcoded palette classes (green-600, red-600, pink-500 and so on) do not change with mode.

Currency: `makeFormatCurrency(broker)` in `lib/utils.ts` prints INR in en-IN format, or USD when the broker is `deltaexchange`. Crypto brokers (`useSupportedExchanges().isCrypto`) hide every Product column, filter and CSV field on Positions, OrderBook and TradeBook, and `/holdings` redirects to `/dashboard` for them (`HoldingsRoute` in `App.tsx`).

---

## 1. /dashboard

- File: `pages/Dashboard.tsx` (506 lines). Layout: `Layout`.
- Heading as shown: "Trading Dashboard", subtitle "Overview of your trading account and market positions".
- Purpose: a trader sees account funds at a glance and jumps to common tools.

Regions, top to bottom:

1. Header row. Left: h1 (24 px on phones, 30 px from 768 px) and subtitle. Right (from 1024 px; below that it drops under the title): a small muted pill reading "Master Contract:" followed by a round status dot and a status word. Dot and text: green "Ready" or "Ready (N symbols)", pulsing yellow "Downloading...", red "Error", pulsing grey "Checking...".
2. KPI row: 5 cards. Each card is label (small, muted), big value (24 px bold), then a small badge.
   - Available Balance: value in primary colour, badge "Cash Balance" (secondary).
   - Collateral: value violet, badge "Total Collateral" (secondary).
   - Unrealized P&L: value green, red or neutral by sign, badge "Mark to Market" (default when positive, destructive when negative, secondary at zero).
   - Realized P&L: same sign colouring, badge "Booked P&L".
   - Utilised Margin: value cyan, outlined cyan badge "Used Margin".
   Values use a compact Indian format with no currency symbol: two decimals below 1 lakh, then `12.34L`, then `1.23Cr`.
3. Error card (only when the funds call fails): destructive border, faint destructive fill, one line of red text.
4. "Quick Access" section: h2, then a grid of 6 link cards. Each card: gradient tint, coloured border, a square icon tile at the left, title and one-line description. Cards: OpenAlgo Symbols (`/search`, primary), Live Logs (`/logs`, violet), Documentation (external, cyan), P&L Tracker (`/pnl-tracker`, green), OpenVarsity (external, blue), Latency Monitor (`/logs/latency`, orange).

Tables: none. Forms and dialogs: none. Charts: none.

Live data: funds fetched from `/auth/dashboard-data` on mount, again on Socket.IO `order_event`, `analyzer_update`, `close_position_event` (through `useOrderEventRefresh`), and on mode change. Master contract status polled from `/api/master-contract/status` every 5 seconds until it reports success.

States: loading shows the literal text `...` in each KPI value (no skeleton). No funds data shows `0.00`. Error is the card in region 3. Two full-page replacement states, both a centred column at least half the viewport tall: "Broker Session Expired" with a primary "Reconnect Broker" button to `/broker`, and "Session Expired" with a text link "Go to Login".

Mobile: KPI grid is 1 column below 640 px, 3 columns from 640 px, 5 from 1024 px (so tablets show 3 plus 2). Quick Access is 1 column below 640 px, 2 from 640 px. Vertical spacing between regions is 24 px on phones and 48 px from 768 px. Padding and type sizes step down below 768 px.

Mode differences: none in markup; funds refetch on mode change.

Hardcoded styling: about 61 palette classes. Examples: `text-green-600 dark:text-green-400`, `text-violet-500`, `text-cyan-500`, `border-cyan-500/50`, `bg-yellow-500 animate-pulse`, and a per-card gradient set such as `from-violet-500/10 to-violet-500/5`.

Complexity: simple.

---

## 2. /positions

- File: `pages/Positions.tsx` (1206 lines). Uses `components/trading/ChartSymbolLink.tsx`, `components/ui/empty-state.tsx`. Layout: `Layout`.
- Heading as shown: "Positions", subtitle "Monitor and manage your active trading positions".
- Purpose: a trader watches open positions with live prices and P&L, filters and groups them, and closes one or all.

Regions, top to bottom:

1. Stale-data banner (only for 5 seconds after returning to a tab hidden for more than 30 seconds): amber alert, warning icon, "Data is being refreshed after tab was inactive...".
2. Header row. Left: h1 with a small outline badge beside it, either "Live" (emerald, pulsing radio icon) or "Paused" (amber, pause icon), or no badge; subtitle below. Right: four small buttons in a wrapping row: Settings (outline; becomes filled with a red dot at its corner when any filter or grouping is active), Refresh (outline, icon spins while refreshing), Export (outline), Close All (destructive, disabled when there are no open positions).
3. Active filters bar (only when a filter or grouping is active): label "Active Filters:", one pink pill per active item ("Grouped: Underlying" or "Grouped: Underlying & Expiry", then product, direction and exchange values), and a red outlined "Clear All" button.
4. KPI row: 4 cards, each a small muted label over a 24 px number. Open Positions (neutral), Long (green), Short (red), Total P&L (currency, green when zero or positive, red when negative). All four follow the current filters.
5. Table card: one card, no header, table edge to edge inside it.

Table "Positions": 9 columns (8 for crypto brokers, which drop Product).

| # | Column | Notes |
|---|---|---|
| 1 | Symbol | sortable; text link to the chart with a small candlestick icon after it; 140 px |
| 2 | Exchange | outline badge, tinted per exchange (NSE cyan, BSE slate, NFO purple, BFO amber, MCX blue, NCO emerald, CDS teal, GLOBAL_INDEX indigo) |
| 3 | Product | outline badge, tinted (CNC purple, MIS cyan, NRML slate); hidden for crypto |
| 4 | Qty | sortable, right aligned; green when long, red when short, muted when 0 |
| 5 | Avg Price | sortable, right aligned, monospace currency |
| 6 | LTP | right aligned, monospace currency, "-" when missing; updates live |
| 7 | P&L | sortable, right aligned, trending up or down icon then currency, green or red |
| 8 | P&L % | sortable, right aligned, signed, two decimals, green or red |
| 9 | Action | right aligned, 60 px; one ghost icon button (X, destructive colour), shown only when quantity is not 0 |

- Sortable headers show a faint two-way arrow icon at all times; there is no indicator of the current sort direction.
- Group header rows (only when grouping is on): muted background, whole row clickable; chevron right or down, group name, count badge spanning the first six columns, then group P&L and group P&L % in the P&L columns. Equity groups are named "Equity (Delivery)" and "Equity (Intraday)" and sort first.
- Footer row: muted background, "Total P&L:" right aligned across six columns, then the signed total in bold green or red.

Row actions and dialogs:

- Close one position: the X button closes at once. There is no confirmation dialog. Success and failure are toasts.
- Close All: AlertDialog. Title "Close All Positions?", body "This will close all N open positions at market price. This action cannot be undone.", buttons "Cancel" and "Close All".
- Settings dialog (max width 448 px): title "Position Settings", description "Configure grouping and filters". Sections with small uppercase muted labels: Grouping (three radio rows: None, Underlying, Underlying & Expiry; the selected row gets a pink tint and border), a divider, Product Type (pill toggles CNC, MIS, NRML; hidden for crypto), Direction (Long, Short), Exchange (NSE, BSE, NFO, BFO, MCX, CDS). Active pills are solid pink. Footer: ghost "Clear All", primary "Done". Grouping and filters persist in localStorage under `openalgo_positions_prefs`.
- Export: downloads `positions_YYYY-MM-DD.csv` of the filtered rows.

Live data: `useLivePrice` streams LTP and P&L over the market-data WebSocket with a multi-quote REST fallback every 30 seconds, paused while the tab is hidden. The list itself refetches on Socket.IO `order_event`, `analyzer_update`, `close_position_event`, on mode change, and when the tab becomes visible again.

States: loading is a centred 32 px spinner inside the table card. Error is centred muted text in the card. Empty (also used when there are simply no positions) is the `EmptyState` block: large faint candlestick icon, "No positions match your filters", "Try adjusting or clearing your filters to see results.", plus a ghost "Clear Filters" button only when filters are active.

Mobile: header stacks (title block above the button row) below 640 px; the buttons wrap. KPI cards are a single column below 768 px and 4 across from 768 px. The table keeps all columns and scrolls sideways inside its card; there is no card or list view for phones.

Mode differences: none in markup; refetches on mode change.

Hardcoded styling: about 88 palette classes. Examples: `text-green-600` and `text-red-600` for long, short and P&L; `bg-pink-500` for active filter pills and `bg-pink-500/10 text-pink-600` for filter badges; the `EXCHANGE_COLORS` and `PRODUCT_COLORS` maps; `bg-emerald-500/10` Live badge; `bg-amber-500/10` Paused badge and stale banner; `bg-red-500` dot.

Complexity: complex.

---

## 3. /orderbook

- File: `pages/OrderBook.tsx` (1025 lines). Uses `components/trading/GttTab.tsx` (674 lines), `ChartSymbolLink`, `EmptyState`. Layout: `Layout`.
- Heading as shown: "Order Book", subtitle "View and manage your orders".
- Purpose: a trader reviews the day's orders, cancels or modifies working ones, and manages GTT triggers.

Regions, top to bottom:

1. Page header: h1 and subtitle only. No actions here.
2. Tabs strip: two triggers, "Orders" and "GTT", each at least 110 px wide, 40 px tall.

Orders tab:

3. Toolbar, right aligned, wrapping: Filters (outline; filled with red dot when a status filter is active), Refresh, Export, Cancel All (destructive, disabled when no working orders).
4. Active filters bar (only when filtering): "Active Filters:", pink pill per status, red outlined "Clear All".
5. KPI row: 5 cards, label over number. Buy Orders (green), Sell Orders (red), Completed (neutral), Open (blue), Rejected (red). Figures come from the server's statistics, not from the filtered rows.
6. Table card.

Table "Orders": 13 columns (12 for crypto, which drop Product).

| # | Column | Notes |
|---|---|---|
| 1 | Symbol | sortable; chart link with candlestick icon |
| 2 | Exchange | plain outline badge (no per-exchange tint here) |
| 3 | Action | sortable; solid badge, BUY green, SELL destructive red |
| 4 | Qty | right aligned, monospace |
| 5 | Price | sortable, right aligned, monospace currency |
| 6 | Trigger | right aligned, monospace currency |
| 7 | Type | secondary badge: MARKET, LIMIT, SL, SL-M |
| 8 | Product | outline badge; hidden for crypto |
| 9 | Order ID | monospace, 12 px |
| 10 | Status | icon plus lowercase word: complete (green check), rejected (red x-circle), cancelled (grey x-circle), open (blue clock), trigger pending (amber clock); unknown statuses keep their own words with the clock |
| 11 | Time | sortable, muted, HH:MM:SS; default sort is newest first |
| 12 | Cancel | ghost icon button X in destructive colour; only for open and trigger pending orders |
| 13 | Modify | ghost icon button pencil in blue; same condition |

- Sort indicator: an up or down arrow appears only on the active sort column.

Row actions and dialogs (Orders tab):

- Cancel one order: immediate, no confirmation; toast, then a refetch after 1 second.
- Cancel All: AlertDialog. Title "Cancel All Orders?", body "This will cancel all N open orders. This action cannot be undone.", buttons "Keep Orders" and "Cancel All".
- Filters dialog (max 448 px): title "Order Filters", description "Filter orders by status"; one section "Order Status" with pill toggles Complete, Open, Trigger Pending, Rejected, Cancelled; footer ghost "Clear All", primary "Done".
- Modify Order dialog (max 550 px), top to bottom:
  1. Title "Modify Order" with a BUY or SELL badge beside it.
  2. Bordered info box: symbol (18 px semibold) over exchange at left; "Order ID" label over the id in monospace at right; under a divider, an inline row "Type: [badge]", "Product: [badge]" (hidden for crypto), "Qty: n".
  3. Muted "Market Data" box with a spinner while quotes load, then a 4 by 2 grid of label over value: LTP, Bid (green), Ask (red), Prev Close, Open, High (green), Low (red), Volume. Falls back to "Loading quotes..." or "Quotes not available".
  4. Editable fields, each a right-aligned label in one quarter and an input in three quarters: Quantity (all but MARKET), Price (LIMIT and SL), Trigger Price (SL and SL-M). For MARKET a centred note: "Market orders cannot be modified. Cancel and place a new order."
  5. Footer: outline "Cancel", primary "Modify Order".
- Export: `orderbook_YYYY-MM-DD.csv` of the filtered, sorted rows.

GTT tab (`GttTab.tsx`):

7. Toolbar, right aligned: Refresh, Export (disabled when empty).
8. Table card.

Table "GTT orders": 12 columns.

| # | Column | Notes |
|---|---|---|
| 1 | Trigger ID | monospace, 12 px |
| 2 | Type | secondary badge "Single" or "OCO" |
| 3 | Symbol | plain medium text, not a chart link |
| 4 | Exchange | outline badge |
| 5 | Trigger Prices | right aligned, monospace, values joined with " / " |
| 6 | Last Price | right aligned, monospace |
| 7 | Legs | stacked lines, one per leg: tiny BUY or SELL badge, "qty @ price" in monospace, muted "pricetype · product", and "order id" when the leg has fired |
| 8 | Status | solid capitalised badge with white text: active blue, triggered green, cancelled, expired and deleted grey, rejected red, disabled amber |
| 9 | Created | muted 12 px date and time |
| 10 | Expires | muted 12 px date and time |
| 11 | Modify | blue pencil icon button; only for active or disabled |
| 12 | Cancel | destructive X icon button (spinner while cancelling); same condition |

GTT dialogs:

- Cancel GTT: AlertDialog. Title "Cancel GTT?", body "GTT [id] on [symbol] will be removed. This cannot be undone.", buttons "Keep" and "Cancel GTT".
- Modify GTT dialog (max 600 px): title "Modify GTT" plus a Single or OCO badge; bordered box with symbol over exchange at left and Trigger ID at right; second bordered box with a BUY or SELL badge and muted "pricetype · product", then a Quantity input (half width), then a 2-column grid: for Single "Trigger Price" and "Limit Price"; for OCO "Stoploss Trigger", "Stoploss Limit", "Target Trigger", "Target Limit". Footer: outline "Cancel", primary "Save" with a spinner while saving.

Live data: orders refetch on Socket.IO `order_event`, `analyzer_update`, `cancel_order_event`, `modify_order_event`, and on mode change. The GTT tab has no socket listener; it loads on mount, on mode change and on Refresh. Modify-order quotes are one REST call when the dialog opens.

States: Orders loading is a centred spinner in the card; error is centred muted text; empty without filters is `EmptyState` (clipboard icon, "No orders today", "Orders you place will display here."); empty with filters is `EmptyState` (filter-off icon, "No orders match your filters", ghost "Clear Filters"). GTT loading is the same spinner; its error and empty states are single centred muted lines ("No GTT orders", or the server message, for example when the broker has no native GTT or in analyzer mode).

Mobile: KPI cards are a single column of 5 below 768 px, 5 across from 768 px. Toolbar wraps. Both tables keep every column and scroll sideways. The Modify Order dialog keeps its 4-column quote grid and 1:3 label and input rows at every width.

Mode differences: none in markup; both tabs refetch on mode change; the GTT tab may show a "not available" line in analyzer mode.

Hardcoded styling: about 26 palette classes in the page and 12 in the GTT tab. Examples: `bg-green-500` BUY badge, `text-green-600`, `text-red-600`, `text-blue-600`, status colours `text-green-500 / text-red-500 / text-gray-500 / text-blue-500 / text-amber-500`, pink filter pills, GTT status fills `bg-blue-500`, `bg-amber-500`, `bg-gray-500`.

Complexity: complex.

---

## 4. /tradebook

- File: `pages/TradeBook.tsx` (611 lines). Uses `ChartSymbolLink`. Layout: `Layout`.
- Heading as shown: "Trade Book", subtitle "View your executed trades".
- Purpose: a trader reviews the day's executed trades.

Regions, top to bottom:

1. Header row. Left: h1 and subtitle. Right: Filters (outline; filled with red dot when active), Refresh, Export.
2. Active filters bar (only when filtering): "Active Filters:", pink pills for action, exchange and product values, red outlined "Clear All".
3. KPI row: 3 cards. Total Trades (neutral), Buy Trades (green, trending-up icon before the number), Sell Trades (red, trending-down icon). Counts follow the filters.
4. Table card.

Table "Trades": 9 columns (8 for crypto, which drop Product).

| # | Column | Notes |
|---|---|---|
| 1 | Symbol | sortable; chart link with candlestick icon |
| 2 | Exchange | outline badge |
| 3 | Product | secondary badge; hidden for crypto |
| 4 | Action | sortable; solid badge with a small trend icon, BUY green, SELL destructive |
| 5 | Qty | right aligned, monospace |
| 6 | Price | right aligned, monospace currency (average price) |
| 7 | Trade Value | right aligned, monospace currency |
| 8 | Order ID | monospace, 12 px |
| 9 | Time | sortable, muted, HH:MM:SS; default newest first |

No row actions. No footer row.

Dialogs: Filters dialog (max 448 px), title "Trade Filters", description "Filter trades by action, exchange, or product"; sections Action (Buy, Sell), Exchange (NSE, BSE, NFO, BFO, MCX, CDS), Product (CNC, MIS, NRML; hidden for crypto); footer ghost "Clear All", primary "Done". Filters are not persisted. Export: `tradebook_YYYY-MM-DD.csv`.

Live data: refetch on Socket.IO `order_event`, `analyzer_update`, and on mode change.

States: loading spinner in the card; error centred muted text; empty is plain centred muted text "No trades today", or "No trades match your filters" with a ghost "Clear Filters" button. This page does not use the `EmptyState` component.

Mobile: header stacks below 640 px; KPI cards single column below 768 px, 3 across above; table scrolls sideways.

Mode differences: none in markup; refetches on mode change.

Hardcoded styling: about 18 palette classes: `bg-green-500`, `text-green-600`, `text-red-600`, pink filter pills and badges, `bg-red-500` dot.

Complexity: medium.

---

## 5. /holdings

- File: `pages/Holdings.tsx` (502 lines). Opens `components/trading/PlaceOrderDialog.tsx` (657 lines) with `QuoteHeader.tsx` and `MarketDepthPanel.tsx`. Layout: `Layout`. Route guard `HoldingsRoute` redirects crypto brokers to `/dashboard`.
- Heading as shown: "Investor Summary", subtitle "View your holdings portfolio". (The nav label is "Holdings".)
- Purpose: a trader reviews delivery holdings with live value and P&L and adds to or exits one.

Regions, top to bottom:

1. Stale-data banner: same amber alert as Positions.
2. Header row. Left: h1 with the Live or Paused badge, subtitle. Right: Refresh, Export.
3. KPI row: 4 cards. Total Holding Value (primary colour), Total Investment Value (neutral), Total Profit and Loss (trend icon plus currency, green or red), Total PnL Percentage (signed percent, green or red). Placeholder `---` until stats arrive. Recomputed live when streaming prices are present.
4. Table card.

Table "Holdings": 9 columns.

| # | Column | Notes |
|---|---|---|
| 1 | Trading Symbol | plain medium text, not a chart link |
| 2 | Exchange | outline badge |
| 3 | Quantity | right aligned, monospace |
| 4 | Avg Price | right aligned, monospace currency, "-" when missing |
| 5 | LTP | right aligned, monospace currency, live |
| 6 | Product | secondary badge |
| 7 | Profit and Loss | right aligned, trend icon plus currency, green or red |
| 8 | PnL % | right aligned, signed, green or red |
| 9 | Actions | centred; two small outline buttons 28 px tall: "Add" (green border and text) and "Exit" (red border and text) |

- No sorting, no filters.
- Footer row: muted, "Total P&L:" right aligned across six columns, then total P&L and total P&L % in bold green or red, then an empty cell under Actions.

Row actions and dialog: Add and Exit both open the shared Place Order dialog (max 420 px) prefilled with the holding's symbol, exchange, full quantity, product CNC, price type MARKET; Add opens on BUY, Exit on SELL. The dialog, top to bottom:

1. Title: "Place Order -", the action word in green or red, then the symbol in small muted text.
2. Quote header box (muted fill): exchange badge at left; at right LTP (20 px bold) and signed change with percent in green or red; under a divider "Bid: price xsize | Ask: price xsize" (bid emerald, ask rose). Pulsing skeleton bars while loading.
3. Collapsible bar "Show Market Depth [+]" / "Hide Market Depth [-]"; when open, a bordered two-column ladder "Bids" and "Asks", up to 5 levels each, price and quantity per row with a gradient bar behind sized by quantity, and a Total row.
4. "Action": two equal-width buttons, BUY (solid green when selected) and SELL (solid red when selected), outline otherwise.
5. "Quantity": number input; on derivative segments a tiny Lots / Shares segmented toggle sits beside the label and a line "Lot size: n" and "Total qty: n" sits under the input.
6. "Exchange" select (NSE, BSE), for cash equity only.
7. Two selects side by side: "Price Type" (Market, Limit, SL-M, SL-L) and "Product" (CNC and MIS for equity; NRML and MIS for derivatives).
8. "Price" (for Limit and SL-L): minus button, centred number input, plus button, and a note "Tick size: n".
9. "Trigger Price" (for SL-M and SL-L): same minus, input, plus row.
10. Footer: outline "Cancel"; submit button "Place BUY Order" (green) or "Place SELL Order" (red), "Placing..." while sending.

Export: `holdings_YYYY-MM-DD.csv`.

Live data: `useLivePrice` (WebSocket with REST multi-quote fallback, paused when hidden); the list refetches on Socket.IO `order_event`, `analyzer_update`, on mode change, and on returning to the tab. The order dialog uses `useLiveQuote` for its quote and depth.

States: loading spinner in the card; error centred muted text; empty is `EmptyState` (wallet icon, "No holdings found", "Connect a broker to start tracking your portfolio.").

Mobile: header stacks below 640 px; KPI cards single column below 768 px, 4 across above; table scrolls sideways with all 9 columns.

Mode differences: none in markup; refetches on mode change.

Hardcoded styling: about 29 palette classes in the page (`text-green-600`, `text-red-600`, `border-green-600/40`, `border-red-600/40`, emerald and amber badges) and about 46 across the order dialog, quote header and depth panel (`bg-green-600`, `bg-red-600`, `text-emerald-400`, `text-rose-400`, per-exchange badge tints, one inline `style` for the depth bar width).

Complexity: medium (the order dialog is the complex part).

---

## 6. /pnl-tracker

- File: `pages/PnLTracker.tsx` (577 lines). Layout: `Layout` (plus its own inner container).
- Heading as shown: "PnL Tracker", subtitle "Monitor your intraday profit and loss".
- Purpose: a trader reads the day's mark-to-market curve and drawdown and saves a screenshot of it.

Regions, top to bottom:

1. Header row (one line at every width): h1 and subtitle at left; at right two default-size buttons, "Screenshot" (secondary, camera icon; "Capturing..." with a spinner while working) and "Refresh" (primary; "Loading..." with a spinner).
2. KPI row: 4 cards. Each has a small muted title (some with a small icon), a 24 px bold monospace value and a small line beneath.
   - Current MTM: currency, green or red; below it a signed percent. The percent is the MTM divided by a fixed 1,00,000, as written in the code.
   - Max MTM: green up-trend icon in the title, green value, "at HH:MM".
   - Min MTM: red down-trend icon, red value, "at HH:MM".
   - Max Drawdown: yellow warning icon, yellow value (absolute), "Peak to trough".
3. Chart card: header with title "Intraday PnL Curve" at left and a legend at right (a split green and red dot labelled "MTM PnL", a yellow dot labelled "Drawdown"); body is the chart, fixed 500 px tall.
4. Loading overlay: while loading, a translucent full-screen layer with a centred card holding a spinner and "Loading PnL data...".

Regions 2 and 3 together are the screenshot capture area.

Chart: `openalgo-charts` (`createChart`), the same engine `/trading` uses. Two stacked panes sized 3 to 1. Upper pane: MTM P&L as a baseline area series split at zero, profit colour above and loss colour below with 28 percent fills, 2 px line, a last-value tag coloured by whether the day is currently up or down. Lower pane: drawdown as a baseline area hanging from zero in amber, with a dashed amber price line and label at the current drawdown. Price axis on the right formatted as currency; time axis in IST. Keyboard shortcuts and the time navigator are off. Theme comes from `lib/trading/chartTheme.ts` (`buildChartTheme(mode, appMode)`) and is re-applied in place on a theme or mode change.

Tables: none. Dialogs: none.

Live data: static. One POST to `/pnltracker/api/pnl` on mount and on Refresh. No socket, no polling.

States: loading is the full-screen overlay; before data the cards read zero currency and `--:--`; errors are toasts only, and the chart stays empty. There is no empty-state message for a day without trades.

Mobile: KPI cards 1 column below 640 px, 2 from 640 px, 4 from 1024 px. The header does not stack, so title and two buttons share one row on a phone. Chart height stays 500 px. The legend wraps under the title.

Mode differences: the chart palette is the only place among these pages that reads `appMode` directly; in analyzer mode it takes the analyzer chart theme. The amber drawdown colour is fixed.

Hardcoded styling: about 13 palette classes (`text-green-500`, `text-red-500`, `text-yellow-500`, `bg-yellow-500`), 3 hex literals (`#eab308` drawdown, `#1f2937` and `#ffffff` screenshot fallbacks), 1 inline style (chart height).

Complexity: medium.

---

## 7. /sandbox

- File: `pages/Sandbox.tsx` (524 lines). Categories and keys come from `blueprints/sandbox.py` (`/sandbox/api/configs`). Layout: `Layout` (plus inner container).
- Heading as shown: "Sandbox Configuration" (with a settings icon before it), subtitle "Configure sandbox environment settings".
- Purpose: a trader sets sandbox capital, leverage, square-off times and intervals, or resets the sandbox.

Regions, top to bottom:

1. Header row. Left: icon plus h1, subtitle. Right: four buttons that wrap: "My P&L" (primary, to `/sandbox/mypnl`), "Charges" (outline, to `/sandbox/commissions`), "Calculator" (outline, to `/sandbox/calculator`), "Reset to Defaults" (destructive).
2. A stack of section cards, one per category. Each card: title with a small primary-coloured settings icon; body a 2-column grid of settings. Each setting is: bold label, then an input with a small "Set" button to its right (save icon; primary when the value has been edited, secondary otherwise), then a 12 px muted description.

Categories and fields as served today:

| Card | Fields | Control |
|---|---|---|
| Capital Settings | Starting Capital | select: 1 Lakh, 5 Lakhs, 10 Lakhs, 25 Lakhs, 50 Lakhs, 1 Crore |
| | Reset Day | select: Never, Monday to Sunday |
| | Reset Time | time input |
| Leverage Settings | Equity MIS Leverage, Equity CNC Leverage, Futures Leverage, Option Buy Leverage, Option Sell Leverage | number inputs, 1 to 50, step 0.1 |
| Square-Off Times (IST) | NSE BSE, CDS BCD, MCX, NCDEX Square Off Time | time inputs |
| Update Intervals (seconds) | Order Check Interval (1 to 30), MTM Update Interval (0 to 60) | number inputs |
| F&O Expiry Settlement | Expiry Settlement Timing | select: "On expiry day at market close", "Next day after expiry (legacy)" |
| | Option Expiry Settlement | select: "Last traded price (keeps ITM value)", "Zero - all options expire worthless" |

Every field saves on its own through its Set button; there is no page-level save.

Dialog: "Reset ALL Sandbox Data" (title in destructive colour with a reset icon). Body: a destructive alert "This action cannot be undone!", the line "This action will:", a bulleted list (delete all orders, trades, positions and holdings; reset funds to starting capital (1.00 Crore); reset all configuration values to defaults, including the brokerage plan; clear all historical data), and "Are you absolutely sure you want to reset everything?". Footer: ghost "Cancel", destructive "Yes, Reset Everything" ("Resetting..." with spinner).

Tables: none. Charts: none.

Live data: static. Configs fetched once on mount, re-fetched 1 second after a reset.

States: loading is a centred spinner replacing the whole page. A failed load shows a toast and leaves the page with header and no cards. No empty-state copy.

Mobile: header stacks below 768 px with the four buttons wrapping; the settings grid is 1 column below 768 px, 2 above.

Mode differences: none. The page is available in both modes.

Hardcoded styling: none beyond tokens (0 palette classes).

Complexity: medium.

---

## 8. /sandbox/mypnl

- File: `pages/SandboxPnL.tsx` (653 lines). Layout: `Layout` (plus inner container).
- Heading as shown: "My P&L History", subtitle "Track your daily and historical profit & loss".
- Purpose: a trader reviews sandbox P&L by day, by position, by holding and by recent trade, before and after charges.

Regions, top to bottom:

1. Header row. Left: h1 and subtitle. Right: two outline buttons: "Transaction Costs" (to `/sandbox/commissions?tab=report`) and "Sandbox Config" (to `/sandbox`).
2. KPI row A: 5 cards, each label, 24 px value, badge.
   - Realized P&L, badge "Today" (default when zero or positive, destructive when negative).
   - Positions MTM, badge "Unrealized" (secondary).
   - Holdings MTM, badge "Unrealized" (outline).
   - Total MTM, badge "Today"; this card has a 2 px primary border.
   - All-Time P&L, badge "Lifetime".
   Values are green, red or neutral by sign.
3. KPI row B: 4 cards, directly under row A with a smaller gap.
   - Charges, badge "Today" (secondary).
   - Net of Charges, badge "Today"; 2 px primary border.
   - Charges, badge "Lifetime" (outline).
   - Realized Net of Charges, badge "Lifetime" (outline).
4. Tabs strip: four triggers, each icon plus label: "Date-wise P&L", "Positions", "Holdings", "Recent Trades".
5. Tab body: one card with a header row (title at left, small outline "Export CSV" button at right when the tab has rows) and a table.

Tables:

- "Date-wise P&L Report": 9 columns: Date, Realized P&L, Positions MTM, Holdings MTM, Total Unrealized, Total MTM (bold), Charges, Net MTM (bold), Portfolio Value (primary colour). All but Date right aligned; P&L figures coloured by sign.
- "Position-wise P&L": 10 columns: Symbol, Exchange (outline badge), Product (badge: MIS secondary, CNC default, others outline), Qty, Avg Price, LTP, Today's P&L, All-Time P&L, Status (badge: Open default, otherwise secondary), Last Updated (muted 12 px).
- "Holdings P&L (T+1 Settled)": 8 columns: Symbol, Exchange, Qty, Avg Price, LTP, Unrealized P&L, P&L %, Settlement Date.
- "Recent Trades (Last 50)": 9 columns: Trade ID (first 12 characters then "..."), Symbol, Exchange, Action (BUY default badge, SELL destructive), Qty, Price, Charges, Product, Timestamp. Its export button reads "Export All CSV".

No row actions, no sorting, no dialogs. Exports navigate to `/sandbox/mypnl/export/{daily|positions|holdings|trades}`.

Live data: static. One GET to `/sandbox/mypnl/api/data` on mount. No refresh button, no socket.

States: loading is a centred spinner replacing the page. Each tab has its own empty block inside the card: a 64 px faint icon and one or two lines, for example "No daily P&L data yet. Snapshots are captured at 23:59 IST daily." A failed load is silent and the page renders zeros.

Mobile: header stacks below 768 px. Row A is 1 column below 768 px, 2 from 768 px, 5 from 1024 px. Row B is 1, 2, then 4. Tables scroll sideways. The tab strip has no special handling for narrow widths.

Mode differences: none. Sandbox data is shown regardless of the current mode.

Hardcoded styling: 2 palette classes (`text-green-500`, `text-red-500` in `getPnLColor`).

Complexity: medium.

---

## 9. /sandbox/commissions

- File: `pages/SandboxCommissions.tsx` (909 lines), wording in `lib/sandboxCharges.ts`, API in `api/sandbox-charges.ts`. Segments come from `sandbox/charges.py`. Layout: `Layout` (plus inner container).
- Heading as shown: "Sandbox Charges" (receipt icon before it). Subtitle for Indian brokers: "Brokerage and statutory charges on every sandbox trade, and what they have cost so far"; for crypto: "The venue fee on every sandbox trade, and what it has cost so far".
- Purpose: a trader sets the brokerage plan the sandbox charges and reads a transaction cost report.

Regions, top to bottom:

1. Header row. Left: icon plus h1, subtitle. Right: three buttons: "Brokerage Calculator" (primary; "Fee Calculator" for crypto), "Sandbox Config" (outline), "My P&L" (outline).
2. Tabs strip: "Brokerage Plan" (settings icon; "Venue Fee" for crypto) and "Transaction Costs" (receipt icon). The report tab is addressable as `?tab=report`.

Plan tab, top to bottom:

3. Switch card: bold label "Charge sandbox trades" with a sentence under it (three variants: off, on for Indian, on for crypto) and a toggle switch at the right.
4. "Brokerage plan" card ("Venue fee" for crypto), dimmed to 60 percent when the switch is off. Description paragraph, then a table, then a footer row.
   - Table "Brokerage plan": 4 columns: Segment (bold label over a 12 px muted "applies to" line), Per executed order (number input, 144 px column), % of trade value (number input, 144 px column), Charged as (a sentence such as "20.00 per executed order or 0.03% of the trade value, whichever is lower", plus a secondary "Not saved" badge when edited).
   - Group header rows: muted background, uppercase 12 px label spanning all 4 columns. Groups and segments for an Indian broker: Equity (Equity Delivery, Equity Intraday), Equity F&O (F&O Futures, F&O Options), Currency (Currency Futures, Currency Options), Commodity (Commodity Futures, Commodity Options). For a crypto venue: Crypto (Crypto Futures and Spot, Crypto Options).
   - Footer row: outline "Reset to defaults" at left; at right a muted status sentence ("You have changes that are not saved." or "Saved. Applies to the next trade.") and primary "Save charges" (disabled until there are valid changes; spinner while saving).
5. "Statutory charges" card (Indian only; dimmed when off): description ending "Rates as of [date]", then a read-only table and a footnote paragraph.
   - Table "Statutory charges": 6 columns: Segment, STT / CTT, Exchange transaction charges, SEBI charges, Stamp duty, GST. All text.
   - For crypto this card is replaced by a text-only card "Nothing is added to the fee".
6. "What the sandbox does not charge" card: description and a bulleted list (5 items for Indian, 3 for crypto).

Plan dialog: "Reset charges to the defaults?" with one paragraph; footer ghost "Cancel", primary "Reset charges" (spinner).

Report tab, top to bottom:

7. Range card: "From" date input, "To" date input, primary "Show", and at the far right outline "Export CSV" (disabled with no trades). Defaults to the last 30 days.
8. KPI row: 5 cards for Indian (Total charges with a note "x.xxx% of turnover" and a 2 px primary border, Brokerage, Statutory charges, Turnover, Trades); 3 for crypto (Total fees, Turnover, Trades). Each is label, 24 px value, optional 12 px note; no badge.
9. "By segment" card with a cost table.
10. "By day" card with a cost table.
11. "Trades" card: description ("The latest N of M trades..." or "All M trades in this range, latest first.") and the trades table.

Report tables:

- Cost table (used twice): first column "Segment" or "Date", then Trades, Turnover, one column per charge line, then Total (bold). For Indian that is 10 columns: name, Trades, Turnover, Brokerage, STT / CTT, Exchange, SEBI, Stamp duty, GST, Total. For crypto 5: name, Trades, Turnover, Fee, Total. Closing "Total" row with muted fill, in bold.
- "Trades": Time (muted, 12 px, no wrap), Symbol (bold symbol over a 12 px muted "exchange product, segment" line), Action (BUY default badge, SELL destructive), Qty, Price, Turnover, one column per charge line, Total (bold). 13 columns for Indian, 8 for crypto.

Live data: static, through TanStack Query: settings on mount, report on "Show". No socket.

States: settings loading is a centred row "Loading sandbox charges" with a spinner replacing the page; settings error is a destructive alert in a narrower container. Report loading is a centred "Loading transaction costs" row; report error is a destructive alert; no trades is a card with a faint receipt icon, "No sandbox trades between these dates." and a second line.

Mobile: header stacks below 768 px. The switch card keeps text left and switch right. The plan footer stacks in reverse below 640 px (save group above reset). The range card stacks its fields vertically below 768 px. Report KPI grid is 2 columns below 1024 px, then 3 or 5. All tables scroll sideways; the plan table keeps its inputs in the table on phones.

Mode differences: none by app mode. The page differs by market (Indian or crypto), decided by the server.

Hardcoded styling: none (0 palette classes); only tokens, `opacity-60` and `border-2 border-primary`.

Complexity: complex.

---

## 10. /sandbox/calculator

- File: `pages/SandboxCalculator.tsx` (422 lines), wording in `lib/sandboxCharges.ts`. Layout: `Layout` (plus inner container).
- Heading as shown: "Brokerage Calculator" (calculator icon before it; "Fee Calculator" for crypto). Subtitle: "What a buy and a sell cost under your brokerage plan, before you place them" (crypto: "...under the venue fee you have entered...").
- Purpose: a trader prices a round trip in each segment under the saved plan before placing it.

Regions, top to bottom:

1. Header row. Left: icon plus h1, subtitle. Right: "Brokerage Plan" (primary; "Venue Fee" for crypto), "Sandbox Config" (outline), "My P&L" (outline).
2. Notice (only when charges are switched off): default alert with an info-style icon explaining that sandbox trades are not charged right now.
3. Tabs strip (Indian only): "Equities and F&O", "Currency", "Commodities". Crypto has no tabs.
4. Grid of segment cards. Equities and F&O shows 4 cards (Equity Delivery, Equity Intraday, F&O Futures, F&O Options); Currency 2; Commodities 2; crypto 2.
5. A muted note paragraph under the grid.

Segment card, top to bottom:

- Title (18 px) and a 12 px muted "applies to" line.
- Three number inputs in one row with small uppercase labels: Buy, Sell, Quantity. Prefilled with an example trade.
- Exchange chooser (only when the segment has more than one exchange): a row of small buttons, the selected one solid and the rest outline (for example NSE and BSE).
- Result list, label left and value right, with centred muted section bars between groups:
  - Turnover
  - bar "Brokerage" ("Venue fee" for crypto): one row Brokerage (or Fee), then a 12 px muted sentence describing the plan
  - bar "Statutory charges" (Indian only): STT total (or CTT total), Exchange txn charge, GST, SEBI charges, Stamp duty
  - Total tax and charges (bold; "Total charges" for crypto)
  - Points to breakeven
  - a divider, then "Net P&L" in bold with a 20 px value coloured green or red
- Values read "-" until the first estimate arrives; the block dims to 70 percent while re-pricing.

Tables: none (the result list is built from flex rows). Dialogs: none. Charts: none.

Live data: static. Settings once; each card calls the estimate endpoint 300 ms after typing pauses.

States: page loading is a centred "Loading the calculator" row; page error is a destructive alert. Per-card error replaces the result list with a destructive alert. Invalid inputs are flagged with `aria-invalid`.

Mobile: header stacks below 768 px. Card grid is 1 column below 768 px, 2 from 768 px, and 4 from 1280 px when a tab has more than two segments. The three inputs stay in one row inside each card at every width.

Mode differences: none by app mode; Indian or crypto by market.

Hardcoded styling: none in the page; `pnlColor` in `lib/sandboxCharges.ts` uses `text-green-500` and `text-red-500`.

Complexity: medium.

---

## 11. /analyzer

- File: `pages/Analyzer.tsx` (424 lines). Uses `components/ui/json-editor.tsx`. Layout: `Layout` (plus inner container). The same component is mounted at `/logs/sandbox`.
- Heading as shown: "Sandbox Request Monitor", subtitle "Review and validate your sandbox API requests before going live".
- Purpose: a trader inspects the API requests received in analyzer mode and checks each for problems.

Regions, top to bottom:

1. Header: h1 and subtitle, no actions.
2. "Filters" card: title with a filter icon; a form in a 4-column grid: Start Date (date input), End Date (date input), then a button pair "Filter" (primary, submits) and "Export CSV" (secondary). The fourth column is empty.
3. KPI row: 4 cards. Each has a small muted title with an icon, a 30 px bold number and a badge.
   - Total Requests (primary colour), badge "Last 24 hours".
   - Issues Found (yellow), badge "Needs Attention" (secondary).
   - Unique Symbols (neutral), badge "Tracked" (outline).
   - Active Sources (neutral), badge "Connected" (outline).
4. Table card, edge to edge.

Table "Requests": 8 columns.

| # | Column | Notes |
|---|---|---|
| 1 | Timestamp | small text |
| 2 | API Type | default (solid) badge, for example placeorder |
| 3 | Source | secondary badge, truncated at 120 px |
| 4 | Details | medium text: "SYMBOL (qty)", plus "[Size: n]" for smart orders, or "OrderID: x" for cancels |
| 5 | Exchange | outline badge tinted per exchange (its own `EXCHANGE_COLORS` map, different tints from the Positions map) |
| 6 | Action | BUY default badge, SELL destructive |
| 7 | Status | tinted badge with icon: "Success" green with a check, or "Error" yellow with a warning triangle |
| 8 | View | small primary button "View" with an eye icon |

Row action and dialog: View opens "Request Details", a near full-screen dialog (98 percent of viewport width). Two panels side by side from 1024 px, stacked below: "Request Data" and "Response Data", each a bordered read-only JSON editor with a height computed from the line count (200 px minimum, 70 percent of viewport maximum). No footer buttons.

Charts: none.

Live data: static. One GET to `/analyzer/api/data` on mount and on Filter. No socket listener on this page.

States: loading is a centred spinner replacing the page (also on every Filter). Empty is one table row spanning all columns, "No requests found". Errors are silent.

Mobile: filter form is 1 column below 768 px. KPI cards 1 column below 640 px, 2 from 640 px, 4 from 1024 px. Table scrolls sideways. The details dialog stacks its two panels.

Mode differences: none in markup. The page shows analyzer-mode requests whichever mode is active.

Hardcoded styling: about 40 palette classes: the 12-entry `EXCHANGE_COLORS` map, `text-yellow-500`, `bg-yellow-500/10 text-yellow-600`, `bg-green-500/10 text-green-600`; 2 inline styles (JSON panel heights).

Complexity: medium.

---

## 12. /action-center

- File: `pages/ActionCenter.tsx` (860 lines). Layout: `Layout` (adds `py-6`).
- Heading as shown: "Action Center" (play-circle icon before it, back-arrow link to `/dashboard` before that), subtitle "Review and manage pending orders".
- Purpose: in semi-auto order mode a trader approves, rejects or deletes orders queued for manual approval.

Regions, top to bottom:

1. Info alert: info icon, title "OpenAlgo Action Center", a paragraph explaining semi-auto mode. Always shown.
2. Header row (one line at every width). Left: back arrow, icon, h1 (24 px), subtitle. Right: "Approve All (N)" (solid green, only on the Pending tab with pending orders; spinner while running), "Refresh" (outline), "Toggle Order Mode" (outline, link to `/apikey`).
3. Tabs strip used as a filter: "Pending" (pulsing destructive count badge when above zero), "Approved" (green count badge), "Rejected" (destructive count badge), "All Orders". Default tab is Pending. Changing tab refetches.
4. KPI row: 5 centred cards, number above label (the reverse of the other pages): Pending Approval (yellow), Buy Orders (green), Sell Orders (red), Approved (green), Rejected (red).
5. "Orders" card: title "Orders", description "N orders", then a bordered, rounded table.

Table "Orders": 10 columns.

| # | Column | Notes |
|---|---|---|
| 1 | Strategy | outline badge with the strategy name, 12 px muted API type under it |
| 2 | Symbol | medium text |
| 3 | Exchange | badge: NSE default, NFO secondary, others outline |
| 4 | Action | solid badge with arrow icon: BUY green with up arrow, SELL red with down arrow, MULTI muted with no icon |
| 5 | Quantity | right aligned, monospace |
| 6 | Price | right aligned, monospace, 0 when empty |
| 7 | Order Type | badge: MARKET default, LIMIT secondary, SL and SL-M destructive |
| 8 | Product | secondary badge |
| 9 | Created | monospace IST timestamp, 12 px muted relative time under it ("5 minutes ago") |
| 10 | Actions | see below |

Row actions (Actions column, left to right):

- Expand or collapse chevron (ghost icon button), always present.
- "Sending" outline badge while an approved order has no broker answer yet, for up to two minutes.
- "Status unclear" amber outline badge after that.
- For pending orders: Approve (solid green button with a check icon only) and Reject (destructive button with an X icon only), each with a spinner while working. No confirmation on either.
- For approved or rejected orders: Delete (ghost trash icon in destructive colour), which opens the delete dialog.

Extra rows under an order:

- Warning row (when status is unclear): a full-width warning alert, title "This order may still be sending", with a paragraph telling the trader to check the broker's order book and not to place the order again.
- Expanded details row (muted background): heading "Order Details", then a grid of small tiles, 2 across on phones and 4 from 768 px, each an uppercase 12 px key over its value, one per field of the raw order. For a basket order: a line "Basket Order with N orders" and one small card per order ("Order 1" badge, symbol, BUY or SELL badge, then a 4-column key and value grid).

Dialogs: Delete confirmation AlertDialog, title "Delete Order?", body "Are you sure you want to delete this order? This action cannot be undone.", buttons "Cancel" and "Delete" ("Deleting...").

Charts: none.

Live data: Socket.IO on the shared connection: `pending_order_created` (plays `/sounds/alert.mp3` if enabled, shows a warning toast "New Order Queued: ...", refetches) and `pending_order_updated` (refetches). The page keeps the socket reconnecting while open. A timer re-reads the list when a sending order passes the two-minute mark.

States: loading is a centred spinner replacing the page. Empty is one table row spanning all columns: "No orders found" and "Enable Semi-Auto mode in API Key settings to queue orders here" with a link. Load errors are toasts.

Mobile: KPI grid is 2 columns below 640 px (5 cards, so the last sits alone), 5 from 640 px. The header row does not stack, so the title and up to three buttons share one line on a phone. The table has no sideways-scroll wrapper of its own beyond the Table primitive's container. Detail tiles go 2 across.

Mode differences: none in markup.

Hardcoded styling: about 19 palette classes: `bg-green-500 hover:bg-green-600` approve buttons and BUY badge, `bg-red-500` SELL badge, `text-yellow-500`, `text-green-500`, `text-red-500` KPI numbers, `border-amber-500 text-amber-700` status badge.

Complexity: complex.

---

## Shared visual patterns

Each is repeated enough across these pages to be a design-system component. The file named is the clearest example.

1. Page header with actions. Title (30 px bold, tight tracking) over a muted subtitle at left; a row of small buttons at right; stacks below 640 px or 768 px. Variants seen: with a status badge beside the title (Positions, Holdings), with an icon before the title (Sandbox, Sandbox Charges, Calculator, Action Center), with a back arrow (Action Center), with no actions (Order Book, Analyzer). Sizes are inconsistent: 24 px or 30 px titles, small or default buttons. Best example: `pages/Positions.tsx` lines 633 to 874; icon variant `pages/Sandbox.tsx`.
2. Sub-page link cluster. The three sandbox sub-pages and the config page cross-link with a primary button plus two outline buttons in the header. This is navigation dressed as actions and is a candidate for a section sub-nav. `pages/Sandbox.tsx`, `pages/SandboxCommissions.tsx`, `pages/SandboxCalculator.tsx`, `pages/SandboxPnL.tsx`.
3. KPI tile row. A grid of cards, each a muted label and a 24 px figure. Four different builds exist: label over figure in a card header (`Positions`, `OrderBook`, `TradeBook`, `Holdings`); label, figure, badge in card content (`Dashboard`, `SandboxPnL`, `Analyzer`); title with icon, figure, sub-line (`PnLTracker`); centred figure over label (`ActionCenter`). An emphasised variant has a 2 px primary border (`SandboxPnL` Total MTM, `SandboxCommissions` `SummaryCard`). Best single example of a reusable tile: `SummaryCard` in `pages/SandboxCommissions.tsx`.
4. Signed money figure. Green for profit, red for loss, sometimes neutral at zero, sometimes with a plus sign, sometimes with a trend icon. At least five local helpers implement it (`getPnLColor` in Dashboard and SandboxPnL, `isProfit` in Positions and Holdings, `pnlColor` in `lib/sandboxCharges.ts`) with different greens (`green-500`, `green-600`, `green-600 dark:green-400`).
5. Live status badge. Outline pill beside the title: "Live" (emerald, pulsing radio icon) or "Paused" (amber). `pages/Positions.tsx`, `pages/Holdings.tsx`.
6. Stale-data banner. Amber alert shown for 5 seconds after a hidden tab returns. `pages/Positions.tsx`, `pages/Holdings.tsx`.
7. Toolbar buttons Refresh, Export, Filters. Small outline buttons with a leading icon; Refresh spins while working; Filters turns solid with a red corner dot when active. `pages/OrderBook.tsx` lines 490 to 572.
8. Destructive bulk action with confirmation. Small destructive button (Close All, Cancel All) opening an AlertDialog with a count in the body. `pages/Positions.tsx`, `pages/OrderBook.tsx`. Related: destructive confirm dialogs for reset (`pages/Sandbox.tsx`), delete (`pages/ActionCenter.tsx`), cancel GTT (`components/trading/GttTab.tsx`).
9. Filter dialog with pill toggles. Dialog of labelled sections (small uppercase muted label) holding rounded pill toggle buttons, solid pink when active, with "Clear All" and "Done" in the footer. The `FilterChip` component is defined three times. `pages/Positions.tsx` (with a radio group for grouping), `pages/TradeBook.tsx`, `pages/OrderBook.tsx`.
10. Active filters bar. "Active Filters:" label, pink pills, red outlined "Clear All". Same three pages.
11. Data table in a card. Card with zero vertical padding, table edge to edge, horizontal scroll wrapper, right-aligned monospace numbers, muted footer total row in some. Best example: `pages/Positions.tsx` lines 959 to 1203. Variants: card with header and export button (`SandboxPnL`), bordered table inside padded card (`ActionCenter`).
12. Sortable column header. Two builds: always-on two-way arrow (`SortableHeader` in `Positions`) and arrow only on the active column (`OrderBook`, `TradeBook`).
13. Grouped table rows. Muted group header row with chevron, name and count badge, collapsible, with group totals (`Positions`); non-collapsible uppercase group label rows (`SandboxCommissions` plan table).
14. Expandable row with detail tiles. Chevron in the row; a full-width muted row beneath with key and value tiles. `pages/ActionCenter.tsx`.
15. Row actions. Three styles: icon-only ghost buttons in their own columns (Cancel and Modify in `OrderBook` and `GttTab`; close X in `Positions`), small outline text buttons coloured by side (Add and Exit in `Holdings`), solid icon-only approve and reject (`ActionCenter`), and a small primary "View" button (`Analyzer`).
16. Symbol cell with chart link. Symbol text plus a small candlestick icon, linking to the chart. `components/trading/ChartSymbolLink.tsx`. Used in Positions, OrderBook, TradeBook; not used in Holdings, GTT, SandboxPnL, ActionCenter, where the symbol is plain text.
17. Exchange and product badges. Outline pills. Exchange tints are defined three separate times with different colours (`EXCHANGE_COLORS` in `Positions` and in `Analyzer`, `getExchangeBadgeClass` in `QuoteHeader`), and are untinted in OrderBook, TradeBook, Holdings. Product tints exist only in Positions.
18. Buy and sell badge. Solid pill: BUY green, SELL destructive red, sometimes with an arrow or trend icon. `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `pages/ActionCenter.tsx`, `components/trading/GttTab.tsx`.
19. Order status set. Icon plus lowercase word in colour: complete, rejected, cancelled, open, trigger pending (`statusConfig` in `pages/OrderBook.tsx`). A second, differently styled set for GTT: solid capitalised pills for active, triggered, cancelled, expired, rejected, disabled, deleted (`gttStatusColor` in `GttTab.tsx`). A third for the request monitor: tinted Success and Error pills (`Analyzer`). A fourth for approval: Sending and Status unclear outline pills (`ActionCenter`).
20. Order side toggle. Two equal buttons, BUY solid green or SELL solid red when selected. `components/trading/PlaceOrderDialog.tsx`.
21. Order ticket dialog. Quote header, collapsible depth ladder, side toggle, quantity with lots or shares, price type and product selects, stepper price inputs, coloured submit. `components/trading/PlaceOrderDialog.tsx` with `QuoteHeader.tsx` and `MarketDepthPanel.tsx`.
22. Instrument summary box in a dialog. Bordered box with symbol over exchange at left and an id at right. `pages/OrderBook.tsx` (Modify Order) and `components/trading/GttTab.tsx` (Modify GTT).
23. Quote grid. Label over value tiles for LTP, Bid, Ask, Open, High, Low, Prev Close, Volume. `pages/OrderBook.tsx` Modify Order dialog.
24. Tabs. Segmented tab strip switching content (`OrderBook`, `SandboxPnL`, `SandboxCommissions`, `SandboxCalculator`) or acting as a filter with count badges (`ActionCenter`). Some triggers carry icons, some do not.
25. Settings field with per-field save. Label, input, small "Set" button, helper text, in a 2-column grid inside a titled card. `pages/Sandbox.tsx`.
26. Switch setting card. Label and explanation at left, switch at right. `pages/SandboxCommissions.tsx`.
27. Date range bar. From and To date inputs with an apply button and an export button. `pages/SandboxCommissions.tsx` (report tab) and `pages/Analyzer.tsx` (in a titled Filters card).
28. Calculator card. Inputs row, option buttons, then a label and value list with section bars and a bold total. `SegmentCard` in `pages/SandboxCalculator.tsx`.
29. Chart card with legend. Card header with title and dot legend, chart canvas body. `pages/PnLTracker.tsx`.
30. Quick-link card. Tinted gradient card with an icon tile, title and description. `pages/Dashboard.tsx`.
31. System status pill. Muted pill with label, coloured dot and status word. `pages/Dashboard.tsx` (Master Contract).
32. Loading, empty and error states. Three loading builds (centred icon spinner in a card; CSS border spinner replacing the page; full-screen overlay card in `PnLTracker`; plus literal `...` on the Dashboard). Empty states use the `EmptyState` component in some places (`Positions`, `OrderBook`, `Holdings`), a large faint icon with text in others (`SandboxPnL`, `SandboxCommissions`), and a plain muted line or table row elsewhere (`TradeBook`, `GttTab`, `Analyzer`, `ActionCenter`). Errors are a muted line in the card, a destructive alert, a destructive-bordered card, or a toast only.
33. Read-only JSON viewer pair. Two bordered code panels side by side. `pages/Analyzer.tsx`.
34. Info and warning alerts. Bordered alert with icon, title and paragraph. `pages/ActionCenter.tsx` (info and warning), `pages/SandboxCalculator.tsx`, `pages/Sandbox.tsx` (destructive, inside the reset dialog).

## Notes for the designer

- Tables never change shape on a phone. Every table keeps all its columns and scrolls sideways; the Order Book has 13 columns and the transaction cost trades table 13. A phone design needs a decision for each: stacked cards, a reduced column set, or frozen first column.
- Three row actions fire with no confirmation today: close one position, cancel one order, and approve or reject a queued order. The redesign must keep that behaviour unless told otherwise, so those controls need to be hard to hit by accident, especially on touch.
- Phone bottom nav holds only Dashboard, Orderbook, Tradebook, Positions. Holdings, PnL Tracker, Sandbox and Action Center sit in the profile menu; `/analyzer` has no menu entry.
- KPI grids on the four books collapse straight from N across to a single column below 768 px, so a tablet in portrait at 768 px gets the full row while a large phone gets a tall stack of 3 to 5 cards before the table.
- Title mismatches: `/holdings` is headed "Investor Summary"; `/analyzer` is headed "Sandbox Request Monitor"; the nav says "Orderbook" and "Tradebook" where the pages say "Order Book" and "Trade Book".
- Project wording rules (repository `CLAUDE.md`): the two modes are called Sandbox and Live or analyzer mode, never "paper trading"; the word "arm" is never shown; no icons or emoji in copy.
- Not read: `hooks/useLivePrice.ts`, `hooks/useLiveQuote.ts`, `hooks/usePageVisibility.ts`, `api/trading.ts`, `api/sandbox-charges.ts`, `components/ui/json-editor.tsx`, and the toast implementation in `utils/toast.ts`. In `PlaceOrderDialog.tsx` the props, constants and the whole render were read; the state and submit logic between them (lines 140 to 380) was only checked for which fields appear when. Statements about live pricing come from the comments and call sites in the pages. `Navbar.tsx`, `AccountControls.tsx` and `Footer.tsx` were skimmed for structure only.
