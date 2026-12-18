# Recon: full-screen terminals and canvases

Scope: 14 routes. Source root for every path below: `openalgo/frontend/src/`.
Method: read-only reading of the source (no app run, no build, no tests). Everything here is what the code states; where a file or section was not read it says so.

Route map (from `App.tsx`):

| Route | Page file | Shell |
| --- | --- | --- |
| `/scalping` | `pages/Scalping.tsx` | `Layout` (navbar + centred container + mobile bottom nav) |
| `/trading` | `pages/Trading.tsx` | `FullWidthLayout` (own full-screen shell, no navbar) |
| `/flow` | `pages/flow/FlowIndex.tsx` | `Layout` |
| `/flow/shortcuts` | `pages/flow/FlowKeyboardShortcuts.tsx` | `Layout` |
| `/flow/editor/:id` | `pages/flow/FlowEditor.tsx` | `FullWidthLayout` (own full-screen shell) |
| `/historify` | `pages/Historify.tsx` | `FullWidthLayout` (own header) |
| `/historify/charts` | `pages/HistorifyCharts.tsx` | `FullWidthLayout`, page renders `Navbar fluid` itself |
| `/historify/charts/:symbol` | `pages/HistorifyCharts.tsx` | same component, deep link applied to pane 1 |
| `/websocket/test` | `pages/WebSocketTest.tsx` | `Layout` |
| `/websocket/test/20` | `pages/WebSocketTest.tsx` with `depthLevel={20}` | `Layout` |
| `/websocket/test/30` | `pages/WebSocketTest.tsx` with `depthLevel={30}` | `Layout` |
| `/websocket/test/50` | `pages/WebSocketTest.tsx` with `depthLevel={50}` | `Layout` |
| `/websocket/order` | `pages/WebSocketOrder.tsx` | `Layout` |
| `/chart/test` | `pages/ChartTest.tsx` | `Layout` |

The two shells:

- `components/layout/Layout.tsx`: sticky `Navbar` (56 px high, bottom border, logo plus text tabs that collapse into a "More" menu at narrower widths, account controls at right, hamburger opening a 288 px left sheet on phones), then a centred `container mx-auto px-4 py-6 pb-24 md:pb-6`, a footer hidden below 768 px, and `MobileBottomNav` fixed to the bottom below 768 px.
- `components/layout/FullWidthLayout.tsx`: `h-screen bg-background flex flex-col overflow-hidden`, no chrome at all. Each page draws its own header.

Three looks exist everywhere: live light, live dark, analyzer (violet accent through the `.analyzer` class). The theme toggle is disabled in analyzer mode.

---

## 1. `/scalping` - Scalping Terminal

File: `pages/Scalping.tsx` (1889 lines), with `components/scalping/ScalpChart.tsx` and `components/scalping/SetSLDialog.tsx`.
Shell: `Layout`. Page root is `space-y-4 p-4` inside the navbar container. Complexity: complex.

Purpose: a trader picks one instrument (or a call/put pair on an index), watches live prices and fires market orders with one click or the arrow keys, with per-position stop, target and trailing stop.

Regions, top to bottom:

1. Header row. Left: h1 "Scalping Terminal" (24 px bold). Right: monospace order latency text ("order {n}ms"), a One-Click state badge (red "destructive" when on, grey when off; the on-state copy today reads "One-Click ARMED", which conflicts with the CLAUDE.md wording rule; `/trading` says ON / off), and a feed badge with four states: "Live", "Polling (REST)", "Connecting...", "Disconnected".
2. Feed warning banner, only when the feed is not authenticated: rounded box, red tinted border and fill, small red text.
3. Selection card. Grid of 1 column on phones, 6 columns from 768 px: Exchange select (NSE, BSE, NFO, BFO, MCX, CDS), Segment select (Equity or Options/Futures). Then for Equity a symbol search input spanning 2 columns with a popover list (up to 25 results); for derivatives an Underlying search with dropdown, then Expiry, Call Strike, Put Strike selects (options) or Expiry only (futures).
4. Ticker cards. One card for a single instrument, or three side by side from 768 px (Call (CE), Underlying, Put (PE)). Each card: muted title, monospace symbol, a day-range bar (L and H labels, 4 px track, a ring marker for the open, a triangle marker for the last price), last price at 24 px monospace, change and percent in green or red, and "O {open}".
5. Charts toggle row: a "Charts" switch and, when on, a segmented timeframe control 1m / 5m / 15m (active segment filled with the primary colour).
6. Charts (off by default, lazy loaded): one or three chart cards, each 340 px tall, rounded border on the card ground. The candles, volume and countdown are drawn on a canvas by openalgo-charts; the app draws a small legend overlay at the top left of each card. Loading and empty text is centred in the card.
7. Order entry card. A wrapping row: "One-Click" switch; quantity stepper (minus, value, plus; equity uses an 80 px number input, derivatives count lots up to 20 and the label reads "Qty (In Lot: n)"); Product Type select (112 px; MIS, NRML or CNC); Order Type select (disabled, "Market"); SL checkbox with a 64 px number input and a unit select (Pts or %); Target checkbox with the same pair; right aligned monospace "Net Qty: n" and "MTM: x" (green or red). Below: the order buttons. Single instrument: two full-width buttons, Buy (solid green) and Sell (solid red). Options: 2 columns on phones, 4 from 768 px: Buy Call, Sell Call, Buy Put, Sell Put. Each label carries a leading arrow character naming its keyboard key. Then a row of outline buttons: Set/Edit SL (or one each for Call and Put), "Close All Positions / F6", "Cancel All Orders / F7". Then a muted keys hint line.
8. Books tabs: Positions, Order Book, Trade Book.
9. Dialog `SetSLDialog`: title "SL, Target, Trailing - {symbol}"; a 2 by 2 info grid (Entry, LTP, Side, Qty); Stop-loss price input; "Enable trailing stop-loss" checkbox; Trailing step input (conditional); Target price (optional); errors in small red text; footer Clear SL, Cancel, Save.

Tables:

- Positions, 18 columns, the only table with a horizontal scroll wrapper: Symbol, Product, Side, Net Qty, LTP, SL, TP, TSL, Risk (Set/Edit button), R. P&L, UR. P&L, P&L, Action (Close button), Avg Price, Buy Qty, Buy Price, Sell Price, Sell Qty. Empty: "No positions or trades today".
- Order Book, 6 columns: Symbol, Side, Qty, Type, Status, Order ID. Empty: "No orders".
- Trade Book, 5 columns: Symbol, Side, Qty, Avg Price, Order ID. Empty: "No trades".

Keyboard: options mode Up = Buy Call, Down = Sell Call, Right = Buy Put, Left = Sell Put; single mode Up/Right = Buy, Down/Left = Sell; F6 closes all, F7 cancels all.

Live data: market ticks over the shared websocket hook (`useMarketData`) with a REST multi-quote fallback when ticks go stale for 5 s. Books refresh on Socket.IO events `order_event`, `analyzer_update`, `close_position_event`, `cancel_order_event`, `modify_order_event` (throttled 400 ms). These must not change.

States: feed badge and banner carry connection state; chart cards show centred loading/empty text; tables show one muted empty row.

Mobile: grids collapse to one column (order buttons stay two columns); only the positions table scrolls sideways; no phone-specific layout. The page still sits under the app navbar and above the mobile bottom nav.

Mode differences: none beyond tokens. Chart theme comes from `lib/trading/chartTheme.ts`.

Hardcoded styling: about 32 palette classes in the page and 4 in the dialog (`bg-green-600 hover:bg-green-700`, `bg-red-600 hover:bg-red-700`, `text-green-600`, `text-red-600`, `border-red-500/50 bg-red-500/10`). No hex literals. Two inline styles (range bar marker positions).

Third-party canvas: chart cards only (openalgo-charts `createChart`); restylable through theme colours only.

---

## 2. `/trading` - Charting terminal

File: `pages/Trading.tsx` (2141 lines) plus `components/trading/*` (toolbar, `ChartPane.tsx`, `DrawingRail.tsx`, `RightRail.tsx`, `panelShell.tsx`, panels, `dock/*`, dialogs).
Shell: `FullWidthLayout`; the terminal owns the whole viewport. Complexity: complex.

Purpose: a trader charts one or several instruments, draws, adds studies, places and manages orders from the chart, and keeps watchlist, option chain, alerts, scripts, backtest, strategies and an assistant in side panels.

Rules CLAUDE.md sets for this page (section "/trading is a full-screen terminal"); any redesign must keep them:

- Finish is held to the bar of the best charting terminals. Borrow craft (density, crispness, one icon weight, quiet states), never layout, grouping or wording. No brand or product names anywhere in /trading: code, comments, class names, tooltips, copy.
- No app navbar. One toolbar band carries a Dashboard link at the left and the account controls at the right (broker badge, Live or Analyze badge, mode switch, theme toggle, profile menu). Navbar and terminal both render `components/layout/AccountControls.tsx`; never fork it.
- Dashboard, mode switch, theme toggle and profile menu are visible at every width, outside the scrolling part of the toolbar. Everything else gives way first: labels collapse to icons with tooltips, and the row must fit at 1366 px. `Trading.test.tsx` pins the four by accessible name.
- Every glyph comes from the chart engine through the generated `chromeIcons.ts`, `drawingToolMetadata.ts` and the `ChromeIcon` component in `lib/trading/glyphs.tsx`, at the engine's line weight. Where the engine has no glyph, the app icon in its place is drawn at the same weight.
- The drawing rail follows the engine's reference host rail: glyph sizes, group carets and flyouts, held-tool and magnet dots, the pinned controls block, and the fold with its tab at the chart's lower left (`oa-trading-rail-folded` in local storage).
- Three looks, one source: live light, live dark, analyzer (violet), all from theme tokens through `lib/trading/chartTheme.ts` and `index.css`. No component carries its own palette. Every visual change is checked in all three. Theme toggle stays disabled in analyzer.
- The chart the toolbar drives is chosen in the layout menu ("Selected chart"); the focused pane's frame shows the accent; the toolbar's `data-toolbar-pane` attribute stays.

Bands, rails, panels and floating controls:

1. Alert strip (only when needed, `aria-live`): one-line messages such as "Workspace not saved: ...", "Loading workspace... [Cancel]", errors in the destructive colour. Small text, 12 px horizontal padding.
2. Top toolbar band: 40 px high (`h-10`), bottom border, `.oa-terminal-band` ground.
   - Fixed left: Dashboard link (chevron glyph, label hidden below 768 px), divider.
   - Scrolling middle (the focused chart pane portals its toolbar here; scrolls sideways with hidden scrollbar): symbol button (search glyph in a 24 px soft square, bold symbol, exchange chip); timeframe menu (favourite intervals inline from 640 px, popover 288 px wide); chart type dropdown (240 px) with a settings gear for box chart types; product toggle (MIS / CNC / NRML) with a Qty or Lots label and a 64 px number input; Indicators (label from 1536 px, count chip), Alerts (label from 1800 px), Compare (popover 320 px), Replay (label from 1536 px); layout picker (dropdown 224 px with a 4-column grid of 7 presets: Single, 2 columns, 2 rows, 1 + 2, 2 x 2, 3 x 2, 4 x 2; a "Selected chart" list; a "Send this browser's charts to your devices" row); chart sync dropdown (Crosshair, Time range, Symbol, Interval tick rows; disabled with one pane); Workspaces button; Templates button; One-Click switch control (28 px high; on state is destructive-tinted with a ring; the word ON or off shows from 1536 px); Undo, Redo; then pushed right: optional branding link, feed status dot (8 px), divider, Full screen, Chart snapshot (menu 224 px: Download image, Download CSV, Copy image).
   - Fixed right: divider, `AccountControls variant="toolbar"` at 28 px control size: broker badge (hidden below 1024 px), mode badge, mode switch, theme toggle, round profile avatar opening a 224 px menu.
   - Control vocabulary lives in `components/trading/toolbarStyles.tsx`: buttons 28 px high, 13 px medium text, 6 px radius, hover fill; icon buttons 28 px square; on state `bg-primary/15 text-primary`; divider 18 px by 1 px; count chip.
3. Main row (fills remaining height), left to right:
   - Left drawing rail: 42 px wide column (`.oa-rail`, right border). Buttons 32 by 30 px with 6 px radius. Top: Cursor (flyout: Cursor, Eraser), separator, 11 tool groups (Lines, Channels, Fibonacci and Gann, Shapes, Cycles, Patterns, Geometric studies, Forecasting, Volume studies, Measurers, Arrows and notes), each with a small corner caret that opens a flyout to the right (minimum 244 px wide, 10 px radius, rows of glyph + name + shortcut chord). Pinned foot block: Magnet (off / weak / strong flyout, corner dot), Keep tool selected, separator, drawing actions (remove), separator, Undo, Redo, separator, Hide drawing tools. When folded, a 16 by 26 px tab sits at the chart's lower left.
   - Chart grid: CSS grid with 8 px gaps and 8 px padding. Each pane is a rounded card with a border; in multi-pane layouts the focused pane gets a primary border and soft ring. Gaps between panes are draggable dividers. The grid stops 28 px above the bottom for the chart bottom bar.
   - Inside a pane (app-drawn overlays over the library canvas): legend at top left (12 px text) with lot info; floating drawing style bar (rounded, bordered, translucent ground, shadow) when a drawing is selected; state overlay card (loading dots, no data, failed with "Try again" and "Dismiss"); confirm overlays (45 percent black scrim with a 340 to 360 px card) for pending orders, "Remove all drawings" and "Leave replay"; replay transport pill at bottom centre (Previous, Play/Pause, Next, scrub slider, n/total, speed select 0.5/1/2/4/10x, Exit); right-click menu (fixed 224 px popover: study settings/remove, move pane up/down, collapse, alert at price, BUY and SELL order rows in emerald and rose, Cancel orders on symbol, Close / Close half / Reverse position, drawing rows, Reset chart view, Chart settings..., Alerts..., Hide/Show drawing tools, Hide/Show volume, Grid submenu 144 px); price scale menu. A workspace-wide replay bar can float at bottom centre ("Replay: {label}", scope select, transport, speed, stop).
   - Chart bottom bar: 28 px strip mounted by the library (ranges, Go to, timezone).
   - Right side panel (one at a time, between grid and right rail). Common shell `components/trading/panelShell.tsx`: left border, drag-resizable on its inner edge by a 4 px handle (260 to 520 px unless a panel says otherwise), 40 px header band with 8 px padding.
     - Watchlist (default 392 px): header list-name dropdown (Create, Copy, Rename, Import, Export, Clear, Delete, "Your lists"), Add, Customise columns. Sticky column header: Symbol plus optional Last, Chg, Chg%, Vol, High, Low, Open. Rows have a drag grip, exchange tag and remove control.
     - Option chain (340 px): header with Exchange select, Underlying combobox, Refresh; second band Expiry select and Metric select; stats line Spot / ATM / PCR; three-column grid "Calls {metric} | Strike | Puts {metric}" with bars growing outward from the strike; per-leg Buy and Sell buttons.
     - Objects (360 px): title + pane label, search, list with Hidden / Locked tags.
     - Alerts (340 px): title + pane label + actions menu (Start all, Stop all, Remove all alerts); tabs Alerts (n) and Log (n); search and sort; rows with state dot, title, detail, chips and Play/Pause, Settings, Remove controls.
     - Data window (280 px): title, body mounted by the library.
     - Scripts (480 px, 320 to 760): header script dropdown with a kind chip, "Apply to chart", actions menu; code textarea with numbered gutter; console below.
     - Backtest (400 px): Strategy select, From / To dates; KPI figures (Net profit, Return, Trades, Win rate, Profit factor, Expectancy, Max drawdown, Max run-up); result tabs (equity, drawdown, trades); settings list.
     - Strategies (400 px): title with mode stated; deploy form; search; one row per deployment with position text, stop and remove controls.
     - Agent (400 px): header (recent chats, inbox, new conversation), chat thread, suggestion chips, composer.
   - Right rail: 42 px wide (`.oa-rail`, left border), 9 buttons: Watchlist, Option chain, Objects, Alerts, Data window, Scripts, Backtest, Strategies, Agent. Click toggles its panel; Esc closes.
4. Bottom dock (`components/trading/dock/`): collapsed it is a 28 px strip with tabs Orders, Positions, Trades, GTT, each with a count pill. Open it is resizable from its top edge (default 240 px, minimum 120 px, maximum 60 percent of viewport height) with a 36 px header: tabs, a P&L strip (Open (n) figure, Realised figure, "Live" badge, "Cancel all" and "Close all" 24 px outline buttons with confirm dialogs) and a collapse chevron.

Tables (dock; shared cells in `dock/cells.tsx`: header 28 px, 11 px uppercase, sticky; cells 12 px; row hover tint; active row has a 2 px primary left rule; status pill with tones working / done / failed / off / unknown):

- Orders, 11 columns: Time, Symbol, Exch, Side, Type, Product, Qty, Price, Trigger, Status, Actions (Modify, Cancel). Empty: "No orders today."
- Positions, 8 columns: Symbol, Exch, Product, Net qty, Avg, LTP, P&L, Actions (Close with confirm). Empty: "No positions."
- Trades, 8 columns: Time, Symbol, Exch, Side, Product, Qty, Avg price, Value. Empty: "No trades today."
- GTT, 12 columns (`components/trading/GttTab.tsx`, header row only was read): Trigger ID, Type, Symbol, Exchange, Trigger Prices, Last Price, Legs, Status, Created, Expires, Modify, Cancel. Has Refresh and export buttons. Empty: "No GTT orders".
- Watchlist panel rows: Symbol plus up to 7 optional columns (above).
- Backtest trades: Side, Entry, Exit, Net.

Dialogs opened from the terminal: symbol search (672 px, search + operator keypad + results), indicator picker (620 by 440, search, 168 px category rail, list), indicator settings, chart settings, box chart settings, alerts, chart data, drawing text, place order (420 px, with quote header and market depth), workspaces (576 px), indicator templates (576 px), custom interval (448 px), modify order (380 px: Quantity, Price, Trigger). Hover labels use `components/trading/Tip.tsx` (portalled, max 260 px, title + chord + sub line).

States: "No API key found for charting." with a "Generate an API key" link; "Loading charting terminal..."; per-pane loading / no data / failed overlay; panels show "Loading...", an error with Retry, and empty text with an action.

Live data: chart feed over the websocket proxy through openalgo-charts; dock tables and P&L refresh on Socket.IO order events; feed status dot in the toolbar. None of this changes with a reskin.

Mobile: no responsive phone layout found. The toolbar scrolls sideways, labels collapse at 1536 px and 1800 px, "Dashboard" label hides below 768 px, favourite intervals hide below 640 px. Rails, panel and dock keep their fixed sizes.

Mode differences: analyzer swaps the accent to violet through tokens; theme toggle disabled; the Strategies panel states the mode in its header.

Hardcoded styling: none in `Trading.tsx`, `RightRail.tsx`, `DockShell.tsx`. Direction colours use emerald / rose palette classes (`text-emerald-600 dark:text-emerald-400`, `text-rose-600 dark:text-rose-400`): about 16 in `dock/cells.tsx`, 8 in `ChartPane.tsx`, 18 in `OptionChainPanel.tsx`, 12 in `ScriptPanel.tsx`, 10 in `StrategiesPanel.tsx`, 6 in `WatchlistPanel.tsx`, 4 in `AlertsPanel.tsx`, 3 each in Orders/Positions tables and the P&L strip. One `rgba()` shadow in `DrawingRail.tsx`. Chrome tokens (`--oa-band`, `--oa-rail-*`) live in `index.css`.

Drawn by the library (theme colours only, cannot be restyled beyond that): every chart canvas (candles, axes, crosshair, studies, drawings, order lines), the 28 px chart bottom bar, the Data window body, and library dialogs opened through the widget. Drawn by the app (fully restylable within the rules above): toolbar band, both rails and their flyouts, pane frames and overlays, side panel shells and contents, dock, all dialogs listed.

---

## 3. `/flow` - Flow workflow list

File: `pages/flow/FlowIndex.tsx` (806 lines). Shell: `Layout`. Root `mx-auto max-w-6xl px-6 py-8`. Complexity: medium.

Purpose: a trader sees every automation workflow, creates or imports one, switches one on or off, and opens its webhook settings.

Regions:

1. Header row: h1 "Flow Editor" with sub line "Create and manage your trading automations"; right: "Import" (outline) and "New Workflow" (primary).
2. Card grid: 1 column, 2 from 640 px, 3 from 1024 px, 16 px gaps. Each workflow card: status dot (green when active, muted otherwise), name, overflow menu (Edit, Webhook, Activate/Deactivate, Delete), description clamped to 2 lines, footer with last execution status and "Last: {status}" or "No executions", and the updated date. An active card has a green-tinted border.

Dialogs: Create New Workflow (name input); Import Workflow (512 px: file input, "or paste JSON" divider, 160 px textarea); Webhook Settings (672 px: Enable switch row, Authentication Method as two choice cards [Secret in Payload, Secret in URL], Webhook URL with copy, URL with symbol with copy, Secret with show/hide and copy, URL with secret, Example Usage code block, "Regenerate URL & Secret"); delete confirm.

States: full-height centred spinner; error card "Could not load workflows" with Retry; empty card "No workflows yet" with "Create Workflow".

Live data: query-driven, no socket subscription seen in this file. Mobile: grid collapses to one column; header buttons stay in the row. Hardcoded styling: 4 palette classes (green-500, red-500).

---

## 4. `/flow/shortcuts` - Flow keyboard shortcuts

File: `pages/flow/FlowKeyboardShortcuts.tsx` (137 lines). Shell: `Layout`. Root `mx-auto max-w-3xl px-6 py-8`. Complexity: simple.

Purpose: a trader looks up the editor's keyboard shortcuts.

Regions: back icon button to `/flow` with h1 "Keyboard Shortcuts" and a sub line; six bordered list sections (General, Canvas Navigation, Node Operations, Edge Operations, Selection, Workflow Controls), each row a description at left and key badges at right joined by "+"; a Tips box on a muted ground.

Static content. No tables, forms or hardcoded palette. No responsive handling beyond the fluid column.

---

## 5. `/flow/editor/:id` - Flow editor canvas

File: `pages/flow/FlowEditor.tsx` (1001 lines) with `components/flow/panels/NodePalette.tsx`, `ConfigPanel.tsx` (152 KB; only its shell was read), `ExecutionLogPanel.tsx`, `components/flow/nodes/*` (about 62 node components on `BaseNode.tsx`), `components/flow/edges/*`.
Shell: `FullWidthLayout`; own `flex h-screen flex-col`. Complexity: complex.

Purpose: a trader builds an automation as a node graph: drags triggers, data, logic and order nodes onto a canvas, connects them, configures each, saves, activates and reads the run log.

Bands, rails, panels and floating controls:

1. Top header bar: 48 px (`h-12`), bottom border, translucent card ground. Left: logo image and "openalgo" text. Centre: label "Flow Editor". Right: mode badge ("Live Mode" / "Analyze Mode", shortened below 640 px; analyzer uses a hardcoded purple fill), mode toggle, theme toggle, "Dashboard" ghost button, profile avatar menu. This is the page's own copy of the account cluster, not the shared `AccountControls`.
2. Workflow toolbar: bottom border, card ground, 16 px / 8 px padding. Left: back arrow, inline-editable name input (32 px high, 256 px wide, borderless), "Unsaved" text. Right: Save (outline), Activate (primary) or Deactivate (outline), overflow menu (Run Now, Show/Hide Logs, Export Workflow, Replace from JSON, Keyboard Shortcuts).
3. Main row, left to right:
   - Node palette: 224 px wide (`w-56`). Header "Nodes" / "Drag nodes to the canvas". Six tabs at 8 px text: Trigger, Action, Data, Stream, Logic, Util. Scrollable list of node items: bordered cards with a 28 px tinted icon tile, label and description; draggable and click-to-add.
   - Canvas (React Flow): dotted background at 16 px gap, zoom Controls, MiniMap, 16 px snap grid, animated edges with a "+" button mid-edge that opens a 192 px insert menu (Actions, Logic, Data, Utility). Connection line uses the primary colour.
   - Floating status pill at bottom centre of the canvas: "Workflow active" or "Workflow inactive" with a dot; green tint when active.
   - Right sidebar: 320 px (`w-80`), shown when a node is selected or logs are open. Config panel: header with node title and "Configure node", delete and close icon buttons; a scrolling form of labelled 32 px fields that differs per node type; a Node ID code block at the bottom. Execution log panel: header "Execution Log" with a status pill (Ready, Executing..., Running in background, Completed, Failed) and close; log cards tinted by level; footer "{n} log entries | {n} errors"; empty "No logs yet".
4. Nodes (app-drawn inside React Flow, `components/flow/nodes/BaseNode.tsx`): rounded card with a border and a 2 px coloured left edge by category (trigger, action, condition, data, utility), 20 px icon chip, 12 px title, 9 px subtitle, body rows (data row, buy/sell badge, info row). Handles are 12 px circles: input on top, output at the bottom; condition nodes have a true handle at 25 percent and a false handle at 75 percent in the buy and sell colours. Selected node gets a 2 px primary ring.

Dialogs: Replace from JSON (672 px), logout confirm.

States, each shown under the bare 48 px header: invalid id ("Invalid workflow ID" with "Back to Workflows"); load error ("Could not load this workflow", Retry / Back to workflows, "Editing is disabled so the stored workflow is not overwritten."); loading spinner.

Live data: execution log status updates while a run is in progress (the transport was not traced in detail); workflow data through queries.

Mobile: no responsive handling found beyond the shortened mode badge label below 640 px. Palette and sidebar keep fixed widths.

Hardcoded styling: 5 palette classes in the page (purple-500 analyzer badge, green tints on the status pill); about 112 palette classes and 8 hex literals in `NodePalette.tsx` (category colours orange, blue, purple, cyan, green, pink, amber, violet, teal at the 500 step, and third-party brand hexes on messaging nodes); about 52 in `ConfigPanel.tsx`; 19 in `ExecutionLogPanel.tsx`; about 53 across the node components. Flow colour tokens in `index.css`: `--node-trigger`, `--node-action`, `--node-condition`, `--buy`, `--sell`.

Drawn by the library (React Flow): the pannable canvas, edge paths, selection box, zoom Controls, MiniMap and dotted Background. These restyle only through the `.react-flow__*` CSS overrides in `index.css` (about lines 517 to 640) and theme colours. Nodes, the palette, sidebars, toolbar and the status pill are app DOM and fully restylable.

---

## 6. `/historify` - Historical data manager

File: `pages/Historify.tsx` (3607 lines). Shell: `FullWidthLayout`; root `h-full flex flex-col`. Complexity: complex.

Purpose: a trader keeps a list of symbols, downloads their historical candles into the local store, schedules recurring downloads, watches job progress, and exports or imports data.

Regions:

1. Header (bottom border, translucent card ground, 16 px / 12 px padding; stacks on phones). Left: database glyph, title "Historify", sub "Historical Data Management" (hidden below 640 px). Three stat chips on a muted rounded ground: database size (MB), total records, total symbols. Right: broker badge, clickable mode badge (purple in analyzer), mode toggle, theme toggle, "Charts" outline button (label hidden below 640 px), "Dashboard" outline button, profile avatar menu. Again the page's own copy of the account cluster.
2. Tab strip: 40 px high, scrolls sideways on phones. Tabs: Watchlist (count badge), Scheduler (green count badge), Download Jobs (blue count badge), Export/Import. Short labels below 640 px: Watch, Sched, Jobs, Export.
3. Watchlist tab: add-symbol card (search input with popover results, 112 px exchange select, "Add", "Bulk"); then two columns from 1024 px at `calc(100vh - 240px)` height. Left card "Download Settings": Quick Date Range preset buttons (1M, 3M, 6M, 1Y, 2Y, 5Y), From and To date inputs, Interval select (1 Minute / Daily), "Incremental Download" switch row, full-width "Download All (n)" or "Download Selected (n)", "Clear Selection". Right card "Symbols (n)" with a selected badge, "Delete (n)", Select All / Deselect All, and the symbols table.
4. Scheduler tab: h2 "Scheduled Downloads" with "Create Schedule"; list rows (name, status badge [Disabled, Paused, Running, Active], interval badge, frequency text, a Next / Last / Runs line; controls: enable switch, Pause/Resume, Run now, Edit, View history, Delete); expandable "Recent Executions" table.
5. Download Jobs tab: card "Download Jobs" with Refresh; list rows (status dot, "Job {id}", type badge, status badge, "interval | start to end", completed / failed / total counts, a 6 px progress bar with "Downloading: {symbol} (n%)" while running or paused; actions Pause/Resume, Stop, Retry, Delete).
6. Export/Import tab: quick-add card (input, exchange select, "Add to Watchlist", "Bulk"); filters card (filter input, Exchange select, "Has Interval" select, "Delete (n)" destructive, Export, Import); catalog table in a scroll area of `calc(100vh - 380px)`.

Tables:

- Watchlist symbols, 5 columns: checkbox, Symbol, Exchange (hidden below 640 px), Added (hidden below 768 px), Actions (view chart, remove). Empty: target glyph with "No symbols in watchlist".
- Data catalog, 7 columns: checkbox, Symbol, Exchange (hidden below 640 px), Available Intervals (clickable badges with counts), Total Records (hidden below 640 px), Date Range (hidden below 768 px), actions (chart, delete). Empty: "No data available. Add symbols to watchlist and download data."
- Recent Executions (per schedule), 5 columns: Time, Status, Symbols, Records, Error.

Dialogs (outlined from headings and labels; field layouts not read line by line): Create / Edit Schedule (512 px: Name, Description (optional), Schedule Type, Data Interval, Every + Unit or Time of Day (IST), Lookback Days, helper text, Cancel / save); Bulk Add Symbols (448 px: textarea, one "SYMBOL,EXCHANGE" per line, Cancel / Add Symbols); Import Data (448 px: Symbol, Exchange, Interval, Data File, CSV / Parquet hints, Cancel / Upload); Export Data (576 px: Export Format, Symbols to Export, "Select Timeframes to Export" with a custom interval adder, symbol selection with Select All / Clear, Cancel / export); three confirm dialogs (Delete Data, Delete {n} Symbol(s), remove from watchlist noting "This will not delete any downloaded historical data.").

States: tab lists show centred glyph + line empty states ("No download jobs yet", etc.); buttons show "Deleting..." / "Removing..." while busy; toasts for failures.

Live data: Socket.IO through the shared `SocketProvider`: `historify_progress`, `historify_job_complete`, `historify_job_paused`, `historify_job_cancelled`, `historify_schedule_created`, `historify_schedule_updated`, `historify_schedule_deleted`, `historify_schedule_execution_started`, `historify_schedule_execution_complete`. These drive the progress bars and badges and must not change.

Mobile: header stacks, sub line and button labels hide below 640 px, tabs scroll sideways with short labels, the two-column area becomes one column below 1024 px, table columns drop as listed. No app navbar and no bottom nav on this page (FullWidthLayout).

Mode differences: analyzer shows the purple mode badge (hardcoded `bg-purple-500`), theme toggle disabled.

Hardcoded styling: about 19 palette classes: job status dots (`bg-blue-500` running, `bg-yellow-500` paused, `bg-green-500` completed, `bg-orange-500` completed with errors, `bg-red-500` failed, `bg-gray-500` cancelled), schedule badges (`bg-green-500`, `bg-blue-500`, `border-yellow-500 text-yellow-600`), tab count badges, purple mode badge. No hex literals.

Not read: lines 1 to about 250 and most handler code between 280 and 1490 (state and request functions) beyond the socket section and status helpers.

---

## 7. `/historify/charts` - Historify charts (no symbol)

File: `pages/HistorifyCharts.tsx` (307 lines) with `components/historify/HistorifyChartPane.tsx`, `components/chart/ChartGrid.tsx`, `OpenAlgoChart.tsx`, `ChartReplayBar.tsx`, `ChartContextMenu.tsx`.
Shell: `FullWidthLayout`, but unlike `/trading` and `/historify` the page renders the app `Navbar` itself in its full-width variant (`Navbar fluid`). Complexity: complex.

Purpose: a trader charts candles already downloaded to the local store, in one to eight panes, with studies, drawings and bar replay. Read-only: no live feed and no order path exist on this page.

Regions:

1. App navbar, 56 px, full width.
2. Chart grid: CSS grid, 4 px gaps and 4 px padding, shape from one of 7 presets (Single, 2 columns, 2 rows, 1 + 2, 2 x 2, 3 x 2, 4 x 2), remembered in local storage (`historify-charts-layout`, `historify-charts-panes`).
3. Each pane: rounded card with a border (primary-tinted border when focused in a multi-pane layout), top to bottom:
   - Pane toolbar: 40 px, bottom border, scrolls sideways. Left to right: symbol button (search glyph, symbol, exchange badge, or "Select symbol") opening a 320 px command popover ("Search downloaded symbols"; rows show symbol, name, exchange badge and stored interval codes); timeframe menu ("Stored intervals" group); chart type dropdown (208 px, grouped with separators); Indicators outline button (label from 640 px, count chip); on the first pane only the page controls: Back to Historify, chart layout picker (dropdown 224 px, 4-column grid of preset previews with pane counts), reload symbols; Replay outline button (label from 640 px; primary border and text while on); divider; Undo, Redo; pushed right: Chart image menu (192 px: Copy to clipboard, Download image), Objects, Chart settings, Full screen.
   - Chart body: the library widget (canvas plus the library's own drawing rail, since `rail` defaults on and `topbar` is off). Alternatives when there is no chart: "Reading your local data"; a centred layers glyph with "Pick a symbol to chart" and a helper line; or "{symbol} is not in your local data" with a helper line.
   - Floating notice at bottom centre of the pane (bordered, translucent card, small text) when the stored data is empty or unreadable for the chosen timeframe.
   - Replay bar under the chart when replay is on: 36 px, top border. Picking state: "Pick a starting bar" + helper text + Cancel. Running state: Previous bar, Play/Pause, Next bar, range slider, "n / total", speed select, Exit.
   - Right-click menu on the canvas (fixed 224 px popover): Reset chart view, Chart settings..., Hide/Show drawing tools, Hide/Show volume, Grid submenu (144 px: Grid, Horizontal, Vertical, None).
   - Indicator picker dialog shared with `/trading`.

This route (no `:symbol`): opens on the panes remembered in local storage, or a blank first pane showing the "Pick a symbol to chart" state. As soon as pane 1 has a symbol the page rewrites the address to `/historify/charts/{symbol}?exchange=..&interval=..`.

Tables: none. Live data: none by construction; one catalog query (60 s stale time) and a manual reload button. States: as listed above; a toast when the downloaded-data list cannot be read. Mobile: no phone layout; the pane toolbar scrolls sideways and two labels hide below 640 px. Mode differences: chart theme from `buildChartTheme(mode, appMode)`; otherwise tokens only. Hardcoded styling: none (0 palette classes, 0 hex in the page and pane).

Drawn by the library: canvas, the drawing rail inside each pane, the widget's settings and objects dialogs. App-drawn: navbar, pane frame, pane toolbar, popovers, replay bar, context menu, empty states.

---

## 8. `/historify/charts/:symbol` - Historify charts (deep link)

Same component and layout as section 7. Complexity: complex.

What differs: the `:symbol` path parameter and the `exchange` and `interval` query parameters (defaults NSE and D) are applied once, to pane 1, after the catalog loads. If the symbol is not in the local store a toast says so ("{SYMBOL} has not been downloaded on {EXCHANGE} yet. Download it from Historify to chart it.") and the pane keeps its previous state. If the requested interval is not stored, the first stored interval is used. The address bar then keeps following pane 1's symbol, exchange and interval. This is the route the "view chart" row action and the "Charts" button on `/historify` lead to. No other visual difference.

---

## 9. `/websocket/test` - WebSocket Console (5-level depth)

File: `pages/WebSocketTest.tsx` (1462 lines), default `depthLevel = 5`. Shell: `Layout` (so the page's own sticky header sits under the app navbar, inside the container). Complexity: complex.

Purpose: a trader or operator verifies the broker market-data feed: connects, subscribes symbols in LTP, Quote or Depth mode, and watches ticks, depth and the order-update stream.

Regions:

1. Page header (sticky, blurred translucent ground, bottom border). Left: 48 px rounded tile with a cyan gradient and terminal glyph, a glowing status dot on its corner; h1 "WebSocket Console" with a small outline badge reading "TEST"; sub line "Real-time market data testing interface (independent connection)". Right: "Auto-reconnect" switch; Connect button (cyan gradient with shadow) or Disconnect (rose outline); a status chip (Authenticated in emerald, Connected in amber, Offline in muted).
2. Stats row: 2 columns on phones, 3 from 768 px. Stat cards (bordered, glyph top left, optional status dot top right, 18 px monospace value, 10 px uppercase label, optional 9 px subtitle): Messages (with "x.xs ago"), Symbols (with "n subscribed"), Status (Ready / Pending / Offline).
3. Symbol search and bulk controls card (rounded 12 px, 20 px padding): search input with leading glyph and popover results (symbol, name, exchange badge); exchange filter select (full width, 160 px from 1024 px); active symbol chips (cyan tint when subscribed, with status dot and remove control; "No symbols. Search to add." when none); bulk buttons: "LTP All" (amber outline), "Quote All" (cyan), "Depth All" (violet), "Unsub All" (rose), "Clear All" (muted).
4. Order Updates card: header with glyph, h2 "Order Updates", status dot when subscribed, helper text; right: Clear and Subscribe / Unsubscribe (emerald / rose outline). Body: helper sentence when empty, else the table below.
5. Market data cards: 1 column, 2 from 1024 px. Each card (cyan-tinted border and a 2 px gradient top line while ticks are fresh within 5 s): header with expand chevron, monospace "EXCHANGE:SYMBOL", status dot, and three mode toggles (LTP, Quote, Depth; active = cyan tint); body with "LTP" label and 30 px monospace price, change-percent pill (emerald or rose tint, trend glyph); a 5-cell OHLCV strip (Open, High, Low, Close, Vol); collapsible "Market Depth (bids/asks)" section: two columns Bids and Asks, each level a row with price at left, quantity at right and a gradient bar behind it growing from the outer edge, capped at 5 levels, 400 px max height; monospace timestamp.
6. Console card: header with glyph, "Console", count badge, Raw / Parsed toggle, clear control; body 224 px tall, monospace 12 px log lines coloured by type (success emerald, error rose, warn amber, data cyan, info muted). Empty: "Waiting for events..." or "No raw messages...".

Tables: Order Updates, 9 columns: Time, Order ID, Symbol (with exchange), Action (BUY emerald / SELL rose), Type (price type and product), Status (outline badge: complete emerald, rejected rose, cancelled amber, open cyan), Filled (filled/quantity), Avg Price, Info (rejection reason, "sandbox" or broker).

Live data: the page opens its own direct WebSocket to the proxy (config from `/api/websocket/config`, key from `/api/websocket/apikey`), independent of the app's shared socket. Not Socket.IO.

States: connection states in header chip, status dots and the Status stat card; disabled bulk buttons while disconnected; empty helper sentences per card.

Mobile: stats 2 columns; search row stacks below 1024 px; market cards one column; the header row has no stacking rule (title block and controls share one non-wrapping row), so it will crowd on a phone. Order table scrolls sideways.

Mode differences: none specific. The page's cyan / emerald / rose / amber / violet accents are hardcoded at the 400 and 500 steps and tuned for a dark ground; they do not follow the theme tokens or the analyzer accent.

Hardcoded styling: about 86 palette classes, 3 `rgba()` glow shadows, 2 inline styles (an SVG noise texture background at 1.5 percent opacity, and depth bar widths). This is the least token-driven page in the scope.

---

## 10. `/websocket/test/20` - WebSocket Console, 20-level depth

Same component as section 9 with `depthLevel={20}`. Complexity: complex.

What differs: header badge reads "DEPTH 20"; sub line reads "20-level market depth testing (broker dependent)"; the bulk button reads "Depth 20 All"; the per-card depth toggle reads "D20"; depth subscribe and unsubscribe messages carry `depth: 20`; the Bids and Asks columns show up to 20 levels each (scrolling inside the 400 px box). Everything else is identical.

---

## 11. `/websocket/test/30` - WebSocket Console, 30-level depth

Same component as section 9 with `depthLevel={30}`. Complexity: complex.

What differs: "DEPTH 30" badge, "30-level market depth testing (broker dependent)", "Depth 30 All", "D30" toggle, `depth: 30` in messages, up to 30 levels per side. Everything else is identical.

---

## 12. `/websocket/test/50` - WebSocket Console, 50-level depth

Same component as section 9 with `depthLevel={50}`. Complexity: complex.

What differs: "DEPTH 50" badge, "50-level market depth testing (broker dependent)", "Depth 50 All", "D50" toggle, `depth: 50` in messages, up to 50 levels per side. One behaviour is unique to 50: the symbol is sent as `{symbol}:50` in depth subscribe and unsubscribe messages. Everything else is identical.

---

## 13. `/websocket/order` - Order Stream

File: `pages/WebSocketOrder.tsx` (706 lines). Shell: `Layout`. Complexity: medium.

Purpose: a trader or operator verifies the account-level order update stream: connects, subscribes, and watches fills, rejections and cancels arrive.

Regions (same visual language as section 9, with its own copies of the status dot and stat card):

1. Page header (sticky, blurred): 48 px cyan gradient tile with status dot; h1 "Order Stream" with "WS" badge; sub line "Real-time order status stream over WebSocket (independent connection)"; right: Auto-reconnect switch, Connect / Disconnect, status chip (Authenticated / Connected / Offline).
2. Stats row: 2 columns on phones, 4 from 768 px: Messages, Orders, Filled (status dot success when above zero), Rejected (status dot error when above zero).
3. Order Updates card: header with h2, status dot, helper text; Clear and Subscribe / Unsubscribe; body is the helper sentence or the table.
4. Console card: header with count badge and clear control; 224 px monospace log, coloured by type. Empty: "Waiting for events...".

Tables: Order Updates, 9 columns, identical to section 9: Time, Order ID, Symbol, Action, Type, Status, Filled, Avg Price, Info.

Live data: own direct WebSocket to the proxy, as in section 9. Mobile: stats 2 columns; header row does not stack; table scrolls sideways. Hardcoded styling: about 46 palette classes, 3 `rgba()` glows, 1 inline style (noise texture).

---

## 14. `/chart/test` - Chart Test

File: `pages/ChartTest.tsx` (527 lines). Shell: `Layout`. Root `py-6 space-y-4`. Complexity: medium. The file states it is a development page not linked from any menu.

Purpose: a developer or operator adds several live candlestick charts to check history plus the forming candle for chosen symbols.

Regions:

1. Title block: h1 "Chart Test" (24 px bold) and a muted description line.
2. Controls row (wraps): Exchange select (140 px; NSE, NFO, BFO, BSE, MCX, CDS, NSE_INDEX, BSE_INDEX); symbol search input (280 px) with a 340 px popover list (symbol, then name and exchange); segmented timeframe control 1m / 5m / 15m (bordered group, active segment filled primary); "Remove all" outline button when charts exist.
3. Body: a dashed-border empty box ("Search a symbol and select it to add a chart. You can add multiple charts.") or a chart grid, 1 column, 2 from 1280 px.
4. Chart card: rounded border on the card ground. Header row with a stream status dot (green streaming, grey connecting), bold symbol, exchange, a muted note, last price at right in green or red, and a remove control. Below, a 340 px chart area.

Tables: none. Live data: history from `/chart/test/api/history`, forming candle from the shared `useMarketData` websocket hook. Mobile: controls wrap; charts one column. Mode differences: chart theme rebuilt on theme or mode change. Hardcoded styling: 4 palette classes (`bg-green-500`, `bg-zinc-400`, `text-green-500`, `text-red-500`), 1 inline style (chart height).

Drawn by the library: the candles canvas in each card (openalgo-charts `createChart`), theme colours only.

---

## Shared visual patterns (candidates for design-system components)

1. Account cluster: broker badge, Live / Analyze mode badge, mode switch, theme toggle, profile avatar menu. Canonical: `components/layout/AccountControls.tsx` (navbar and toolbar sizes). Duplicated by hand in `pages/flow/FlowEditor.tsx` and `pages/Historify.tsx`. One component, three densities.
2. Full-screen shell header band: 40 or 48 px band with back/Dashboard link at left, title or tools in the middle, account cluster at right. `pages/Trading.tsx` (40 px toolbar band), `pages/flow/FlowEditor.tsx` (48 px), `pages/Historify.tsx` (taller, with stat chips).
3. Standard page header with actions: h1 + sub line at left, one or two buttons at right. `pages/flow/FlowIndex.tsx`, `pages/Scalping.tsx`, `pages/ChartTest.tsx`, `pages/flow/FlowKeyboardShortcuts.tsx` (with back button).
4. Terminal toolbar control vocabulary: 28 px ghost buttons, icon buttons, on-state tint, count chip, hairline divider, label-collapses-to-icon. `components/trading/toolbarStyles.tsx`; repeated with plain shadcn buttons in `components/historify/HistorifyChartPane.tsx`.
5. Icon rail with flyouts: 42 px column of 32 by 30 px buttons, corner carets, right-side flyout lists, pinned foot block, fold tab. `components/trading/DrawingRail.tsx`, `RightRail.tsx`, `.oa-rail` rules in `index.css`.
6. Resizable side panel shell: bordered aside, 4 px drag edge, 40 px header band, scrolling body. `components/trading/panelShell.tsx`; fixed-width cousins in `components/flow/panels/NodePalette.tsx` (224 px) and the Flow right sidebar (320 px).
7. Resizable bottom dock with tab strip and count pills: `components/trading/dock/DockShell.tsx`, `TradingDock.tsx`.
8. Dense data table with row actions and status pill: `components/trading/dock/cells.tsx`, `OrdersTable.tsx`, `PositionsTable.tsx`, `TradesTable.tsx`. Roomier shadcn tables in `pages/Scalping.tsx` and `pages/Historify.tsx`; hand-rolled table in `pages/WebSocketTest.tsx`. Columns that drop at breakpoints: `pages/Historify.tsx`.
9. KPI / stat tiles: `components/trading/dock/PnlStrip.tsx` (inline figures), Historify header stat chips, `StatCard` in `pages/WebSocketTest.tsx` and `pages/WebSocketOrder.tsx` (two identical copies), Backtest figures in `components/trading/BacktestPanel.tsx`, ticker cards in `pages/Scalping.tsx`.
10. Symbol search with result popover: inline versions in `pages/Scalping.tsx`, `pages/Historify.tsx`, `pages/WebSocketTest.tsx`, `pages/ChartTest.tsx`; command-palette version in `components/historify/HistorifyChartPane.tsx`; dialog version in `components/trading/SymbolSearchDialog.tsx`. Six implementations of one idea.
11. Buy / sell side controls and direction colour: solid green / red order buttons in `pages/Scalping.tsx`; emerald / rose text and rows in `components/trading/dock/cells.tsx` and `ChartPane.tsx`; `--buy` / `--sell` tokens on Flow nodes (`components/flow/nodes/BaseNode.tsx`). Three palettes for one meaning; needs one pair of tokens.
12. Status indicators: connection dot (toolbar feed LED in `pages/Trading.tsx`, `StatusOrb` in the websocket pages, dot in `pages/ChartTest.tsx`); feed badge set in `pages/Scalping.tsx`; job and schedule badges in `pages/Historify.tsx`; order `StatusBadge` in `dock/cells.tsx`; workflow active dot in `pages/flow/FlowIndex.tsx`; execution status pill in `components/flow/panels/ExecutionLogPanel.tsx`.
13. Chart card with app-drawn header or legend over a library canvas: `components/scalping/ScalpChart.tsx`, `components/trading/ChartPane.tsx`, `components/historify/HistorifyChartPane.tsx`, `LiveChart` in `pages/ChartTest.tsx`.
14. Chart layout picker and pane grid: `components/chart/ChartGrid.tsx` (grid of 7 preset previews), same presets in the `/trading` layout menu.
15. Replay transport bar: `components/chart/ChartReplayBar.tsx` (docked strip) and the floating pill in `components/trading/ChartPane.tsx`.
16. Context menu popover (fixed 224 px list of icon + label rows with a submenu): `components/chart/ChartContextMenu.tsx`, the larger one in `components/trading/ChartPane.tsx`.
17. Segmented control and tab strips: timeframe 1m / 5m / 15m in `pages/Scalping.tsx` and `pages/ChartTest.tsx`; mode toggles LTP / Quote / Depth in `pages/WebSocketTest.tsx`; tabs with count badges in `pages/Historify.tsx`, the dock and `AlertsPanel.tsx`; six tiny tabs in `NodePalette.tsx`.
18. Filter / action bar above a list: `pages/Historify.tsx` (catalog filters card, download settings), bulk buttons row in `pages/WebSocketTest.tsx`.
19. Entity card grid with overflow menu: `pages/flow/FlowIndex.tsx` workflow cards.
20. List row with inline controls and progress: jobs and schedules in `pages/Historify.tsx`; alert rows in `components/trading/AlertsPanel.tsx`.
21. Confirm dialogs: shadcn AlertDialog in `PnlStrip.tsx`, `PositionsTable.tsx`, `pages/Historify.tsx`; in-pane scrim card in `components/trading/ChartPane.tsx`.
22. Settings form in a dialog: Webhook settings in `pages/flow/FlowIndex.tsx`, `components/scalping/SetSLDialog.tsx`, `components/trading/dock/ModifyOrderDialog.tsx`, schedule / import / export dialogs in `pages/Historify.tsx`.
23. Empty, loading and error states: centred glyph + title + helper + action (`HistorifyChartPane.tsx`, `pages/Historify.tsx`, `pages/flow/FlowIndex.tsx`); error card with Retry (`FlowIndex.tsx`, `FlowEditor.tsx`); chart state overlay (`ChartPane.tsx`); dashed empty box (`pages/ChartTest.tsx`).
24. Floating status pill over a canvas: "Workflow active" in `pages/flow/FlowEditor.tsx`; pane notice in `HistorifyChartPane.tsx`.
25. Market depth ladder with proportional bars: `DepthLevel` in `pages/WebSocketTest.tsx`; option chain bars in `components/trading/OptionChainPanel.tsx`; depth panel in the place-order dialog.
26. Console / log viewer: monospace coloured lines in the websocket pages; log cards in `ExecutionLogPanel.tsx`; script console in `ScriptPanel.tsx`.
27. Quantity stepper and inline numeric fields with unit select: `pages/Scalping.tsx`; toolbar quantity input in `/trading`.
28. Keyboard key badge: `pages/flow/FlowKeyboardShortcuts.tsx`; chord text in rail flyouts and `components/trading/Tip.tsx` hover labels.
29. Flow node card (coloured left edge by category, icon chip, handles): `components/flow/nodes/BaseNode.tsx`, palette item in `NodePalette.tsx`.

## Notes for the designer

- Desktop, tablet and phone need separate treatment decisions for four pages that have no phone layout today: `/trading`, `/flow/editor/:id`, `/historify/charts` (and `/:symbol`) and, partly, `/historify`. Their rails, panels and docks have fixed pixel sizes and only scroll or drop labels.
- Do not change behaviour: Socket.IO event names, the direct websocket test connections, keyboard shortcuts, local storage keys and `data-toolbar-pane` are all read by code or tests.
- Wording rules from CLAUDE.md apply to every screen: no "arm / armed"; "Sandbox" and "Live", "analyzer mode"; no icons or emoji in copy; no brand names in `/trading`.
- Not read in full: `components/flow/panels/ConfigPanel.tsx` (per-node forms), most individual Flow node components, `components/trading/GttTab.tsx` beyond its header row, the bodies of the `/trading` dialogs, Historify dialog field layouts, and `DESIGN.md` at the repo root.
