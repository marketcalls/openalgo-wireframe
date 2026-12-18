# Recon: strategy hosting and the agent

Scope: Python strategies, the strategy module, Chartink, and the agent.
Source root: `openalgo/frontend/src` (paths below are relative to it).
Method: read-only. Route table from `App.tsx`; every page file opened; page-specific components opened or outlined. Where a file was only outlined (doc header, headings, labels, column lists) this is said in "Not read in full" at the end.

Breakpoints used by this code (Tailwind defaults): `sm` 640, `md` 768, `lg` 1024, `xl` 1280. `useIsMobile()` (`hooks/use-mobile.ts`) is true below 768px.

## The two layout wrappers

### Layout (`components/layout/Layout.tsx`)
Used by all `/python/*`, `/strategy/*`, `/chartink/*` routes.

- Top: `Navbar` (56px bar, content held in a centred container).
- Middle: `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6">` - a centred, page-scrolling column.
- Bottom, desktop and tablet (md and up): `Footer`.
- Bottom, phone (below md): `Footer` is hidden; `MobileBottomNav` is a fixed 64px bar of icon-over-label links, and main gets 96px bottom padding to clear it.
- Redirects to `/login` when signed out, `/broker` when no broker is chosen.

Oddity a designer should know: the Python and Chartink pages wrap themselves in a second `container mx-auto py-6` inside Layout's container, so they get doubled top and bottom padding. The strategy module pages (`pages/strategy/*`) do not; they are a bare `space-y-6` stack.

### FullWidthLayout (`components/layout/FullWidthLayout.tsx`)
Used by all `/agent/*` routes.

- A fixed `h-screen` flex column with `overflow-hidden`. No navbar, no footer, no bottom nav of its own.
- Each agent page renders `<Navbar fluid />` itself (full-bleed 56px bar), then one `flex-1 min-h-0` region. The page never scrolls; one inner element scrolls.
- No `MobileBottomNav` on any agent route.

---

# Python strategies

Files: `pages/python-strategy/*`, `components/ui/python-editor.tsx`, `components/ui/log-viewer.tsx`, `types/python-strategy.ts`.

Status set (`types/python-strategy.ts`): running (green-500), stopped (gray-500), error (red-500), scheduled (blue-500), paused (yellow-500), manually_stopped / "Manual Stop" (orange-500). These are raw palette classes, used as a 4px bar across the top of a card and as the badge fill.

## /python - PythonStrategyIndex

File: `pages/python-strategy/PythonStrategyIndex.tsx`. Layout: Layout. Heading: "Python Strategies".
Purpose: see every uploaded script, its status and schedule, and start, stop, schedule, open logs or code.

Regions, top to bottom:
1. Page header. Left: h1 "Python Strategies", subtitle "Manage and run your Python trading scripts". Right: three buttons - Guide (outline, small), Refresh (outline, small), Add Strategy (primary).
2. Stat row: 4 cards. Total (count, file icon), Running (green count, play icon), Scheduled (blue count, calendar icon), Master Contract (a Ready / Not Ready badge, plus a small "Check" button when not ready).
3. Clock line: small muted text "Current IST: <date time>", ticking every second.
4. Strategy card grid. Each card:
   - 4px status colour bar across the top edge.
   - Header: name (truncated), file name in mono; right: status badge (tooltip carries the status message) and a kebab menu (Export, Delete - Delete disabled while running).
   - Schedule strip: tinted blue box with calendar icon, time window ("09:15 - 15:30", "24/7", or "From HH:MM, no stop time"), an exchange chip at the right, and a second line with the days ("Weekdays", "Every day", or "Mon, Tue, ...").
   - Error alert (only in error state): destructive alert with message and a "Clear" link.
   - Two-column timestamps: Last Started, Last Stopped.
   - Action row: a wide primary button that is Start (green), Stop (destructive) or Cancel (orange outline, when scheduled); then Schedule (blue outline, pencil icon, text), then icon-only Logs and icon-only Edit code.
5. Delete dialog: title "Delete Strategy", Cancel / Delete Strategy.

States: loading = skeleton header, 4 stat skeletons, 3 card skeletons. Empty = one tall card, centred file icon, "No Python Strategies", helper line, Add Strategy button. Errors = toast only.
Live data: an `EventSource` on `/python/api/events` (SSE) triggers a silent refetch on each status event; a 1s interval drives the IST clock. No Socket.IO here.
Responsive: header stacks below sm. Stats are 2 columns on phone, 4 from md. Card grid is 1 column on phone, 2 from md, 3 from lg.
Hardcoded styling: about 23 palette classes (green-500/600/700, blue-500 tints, orange-500/600, red-500).

## /python/new - NewPythonStrategy

File: `pages/python-strategy/NewPythonStrategy.tsx` (+ `RunAllDaySwitch.tsx`). Layout: Layout. Heading: "Add Python Strategy".
Purpose: upload a `.py` file, name it, choose its exchange and schedule.

Narrow single column (`max-w-2xl`). Regions:
1. Back link (ghost button, arrow): "Back to Python Strategies".
2. Header: h1 + "Upload a Python script to run as an automated trading strategy".
3. Info alert: script should use the `openalgo` SDK, with two inline code chips.
4. Form card "Upload Strategy":
   - Strategy Name input (with inline red error and helper text).
   - Python Script: a dashed drop-zone box. Empty: upload icon, "Click to select a Python file (.py)", "Maximum file size: 1MB". Filled: green file icon, file name, size in KB. Click only - no drag handling in code.
   - Exchange: a native `<select>` (not the design-system Select) with a long helper paragraph.
   - Schedule section (divider above): clock icon + "Schedule"; helper line; for CRYPTO a bordered "Run 24/7" switch row with explanation; otherwise Start Time and Stop Time (two `type=time` inputs side by side) and "Schedule Days" as 7 toggle chips, each with a mini checkbox square and the full day name.
   - Footer: Cancel (outline) and Upload Strategy (primary), equal width.
5. Collapsible card "Example Strategy Template": header row with Show/Hide; opened it shows a `<pre>` code block and a "Copy Template" button.

States: no loading state for the page; submit button reads "Uploading..."; validation errors are red text under fields plus a toast.
Live data: static.
Responsive: nothing changes besides the day chips wrapping; time inputs stay two-up at every width.
Hardcoded styling: about 10 palette classes (red-500 borders and error text, green-500 file icon).

## /python/:strategyId/edit - EditPythonStrategy

File: `pages/python-strategy/EditPythonStrategy.tsx`; editor is `components/ui/python-editor.tsx` (CodeMirror). Layout: Layout. Heading: "Edit Strategy", or "View Strategy" with a green "Running" badge when the strategy is running.
Purpose: edit and save the script, start or stop it, export it.

Regions:
1. Back link.
2. Header. Left: h1 (+ Running badge), subtitle with file icon: "<name> - <file>". Right, one row of six controls: run control (Start green / Stop destructive / Cancel orange outline), View Logs, fullscreen icon, Export dropdown (Saved Version, Current Content), Reset, Save (pulses while there are unsaved changes).
3. Read-only alert, only when running.
4. File info line: file, line count, size, last modified, separated by dots.
5. Card "Code Editor" with a hint on the right ("Ctrl+S to save - F11 for fullscreen - Tab to indent"). Body: bordered CodeMirror editor 600px tall (dimmed to 75% when running), then a footer line: "Lines: N - Size: X KB" on the left and a "Saved" (green outline) or "Unsaved Changes" (yellow outline) badge on the right.
6. Card "Keyboard Shortcuts": 4 `kbd` chips with labels.
7. Fullscreen mode: the editor becomes a fixed full-viewport overlay with its own header (strategy name, run control, View Logs, minimise, Save).

States: loading = three skeleton blocks. Load failure = toast then redirect to `/python`. 
Live data: static; status re-read after a start/stop.
Responsive: header stacks below sm; the six-button row has no wrap class, so it overflows on a phone. Shortcuts grid 2 columns, 4 from md.
Mode differences: the editor is forced dark in Analyzer mode (comment in `python-editor.tsx`: "analyzer mode (always dark purple theme)").
Hardcoded styling: about 12 palette classes on the page; the editor theme has about 20 hex literals (keywords #c084fc, functions #38bdf8, classes #facc15, strings #34d399, numbers #fb923c, etc.).

## /python/:strategyId/logs - PythonStrategyLogs

File: `pages/python-strategy/PythonStrategyLogs.tsx`; viewer is `components/ui/log-viewer.tsx`. Layout: Layout. Heading: "Strategy Logs".
Purpose: pick a log file and read it, live-tailing while the strategy runs.

Regions:
1. Back link.
2. Header. Left: h1 + strategy name. Right: Auto-refresh checkbox with label, Refresh, Edit Code, Clear All (destructive; disabled when no files or while running).
3. Two-pane body:
   - Left pane (1 of 4 columns), card "Log Files" with "N file(s)": a 500px scroll list of file buttons. Each shows a name, a clock line (date/time) and a disk line (size KB). Selected = primary fill; others = muted fill.
   - Right pane (3 of 4 columns), card "Log Content": title row with Copy and Download buttons and a pulsing green "Live" badge while running; description "N lines - X KB - Last updated: ..."; body is the 500px log viewer.
4. Dialog "Clear All Logs".

States: loading = 1+3 column skeletons. No files = "No log files found". Nothing selected = centred "Select a log file to view its contents". Loading content = centred spinner. No content = "No content available".
Live data: 3s polling of the selected log while status is running and Auto-refresh is on.
Responsive: panes stack below lg (list first, viewer below). Header stacks below sm.
Hardcoded styling: 1 palette class (green-500 Live badge); `log-viewer.tsx` holds about 10 hex literals.

## /python/:strategyId/schedule - SchedulePythonStrategy

File: `pages/python-strategy/SchedulePythonStrategy.tsx`. Layout: Layout. Heading: "Edit Schedule".
Purpose: change the exchange, hours and days one strategy runs.

Narrow column (`max-w-2xl`). Regions:
1. Back link.
2. Header: h1 + strategy name.
3. Card "Schedule Settings" (calendar icon), description "Set when the strategy should automatically start and stop (IST)":
   - Exchange native select + helper paragraph.
   - "Run 24/7" switch row (CRYPTO only).
   - Start Time / Stop Time side by side, with a helper line stating today's session window.
   - "Days to Run": the same 7 toggle chips as the upload form.
   - Quick-select buttons: Weekdays, Weekend, Every Day.
   - Footer: Cancel / Save Schedule, equal width.

States: loading = 3 skeletons. Running = back link plus a single card: "Cannot modify schedule while strategy is running. Please stop the strategy first."
Live data: static. Responsive: no changes. Hardcoded styling: none.

Differs from /python/new: same schedule controls, but adds the three quick-select buttons and the session-window hint, and has no upload or name field.

## /python/guide - PythonStrategyGuide

File: `pages/python-strategy/PythonStrategyGuide.tsx` (1399 lines, mostly copy). Layout: Layout. Heading: "Python Strategy Guide".
Purpose: read how hosted strategies work.

Reading column (`max-w-4xl`), a stack of cards:
1. Back link (plain text arrow).
2. Header: h1 + intro paragraph with an inline link.
3. "Quick Start" - 5 numbered steps; each is a round number badge, a bold title, and a code chip with a Copy button or a line of text.
4. "How It Works" - 4 muted tiles (Process Isolation, Environment Injection, Exchange-Aware Calendar, Logging).
5. "Environment Variables" - two tables, each 2 columns (Variable, Description), a Copy button, and an info alert.
6. "Exchange-Aware Scheduling" - a 2-column list of exchanges and a 3-column table (Scenario, Exchange, Strategy Behavior).
7. "Sample Strategy: EMA Crossover" - code block with Copy.
8. "Frequently Asked Questions" - an accordion of 12 items. One item lists the five status badges (Running green, Scheduled blue, Manual Stop orange, Paused yellow, Error red). One holds a 3-column table (Resource, Default Limit, Override (.env)). Several hold inline alerts.
9. "OpenAlgo SDK Quick Reference" - muted tiles, each a label and a code line.
10. "Directory Structure" - a `<pre>` tree.

States: static content; no loading or error.
Responsive: tables are plain HTML with no stacked form; exchange list is 1 column on phone, 2 from sm.
Hardcoded styling: about 14 palette classes (the status badge colours).

---

# Strategy module

Files: `pages/strategy/List.tsx`, `Wizard.tsx`, `Detail.tsx`, `Edit.tsx`; data layer `api/strategy_module.ts`; labels in `types/strategy_module.ts`.

Strategy status values: stopped, running, paused, errored (badge variants outline, default, secondary, destructive). Mode badge: "LIVE-enabled" (destructive) or "SANDBOX-only" (secondary). P&L tone: `text-green-600` above zero, `text-red-600` below (`pnlToneClass`).

## /strategy - StrategyList

File: `pages/strategy/List.tsx`. Layout: Layout. Heading: "Strategies".
Purpose: see every saved multi-leg strategy with its status, mode and P&L.

Regions:
1. Header. Left: h1 + two-sentence description. Right: "+ New strategy" (primary).
2. Card "Saved strategies" with a description. Body is one table, 11 columns:
   Name (link) | Status (badge) | Mode (badge) | Underlying | Tab (universe label, small muted) | Type (outline badge) | Realized (right, mono, toned) | Unrealized (right, mono, toned) | Total P&L (right, mono, medium, toned) | Updated (small muted) | Actions (Open outline, Delete destructive - disabled while running).
   Rows are zebra-striped (`bg-muted/30` on even rows).
3. Delete dialog (small): "Delete this strategy?".

States: loading = centred "Loading..." text (no skeleton). Empty = "No strategies yet." + "Create your first strategy". Error = tinted destructive strip "Failed to load strategies. Check the backend logs."
Live data: 30s polling of the list; P&L columns come from `useStrategyListPnl` (live for running rows).
Responsive: header does not stack; table sits in a horizontal scroll container. No phone card form.
Hardcoded styling: none in this file (P&L tone comes from the shared helper).

## /strategy/new - StrategyWizard (create)

File: `pages/strategy/Wizard.tsx` (2058 lines). Layout: Layout. Heading: "New strategy".
Purpose: define a multi-leg options strategy or a TradingView signal-driven strategy: legs, risk, schedule.

Despite the name this is one long form, not a stepper. Regions:
1. Header: h1 + one-line description.
2. Card "Strategy kind": two large selectable tiles side by side - "Multi-leg (batch)" and "Signal-driven (TradingView)", each a title and hint. Selected = primary border and tint.
3. Card (untitled): four selectable universe tiles - "Weekly & Monthly Expiries", "Monthly Only Expiry", "Stocks - Cash / F&O", "Commodities (MCX)", each with example symbols. Unavailable tiles in signal mode are dimmed with "not available in signal mode".
4. Card "Direction filter" (signal mode only): a 3-way segmented control - Both, Long only, Short only.
5. Card "Index and Timings":
   - Row 1 (2 columns): Strategy name input; Underlying (native select, or a search field with a results dropdown, plus an Exchange mini-select or read-only exchange line). In signal mode the second cell is a muted note instead.
   - Row 2 (3 columns): Strategy type segmented control (intraday / positional); Entry time and Exit time (`type=time`) for intraday.
   - An amber note strip describing the chosen type.
   - Row 3: Product native select with a hint.
6. Card "Leg Builder": header with description and "+ Add leg" (outline). Body: one dashed, muted sub-card per leg ("Leg N", Remove):
   - Batch leg row 1 (4 columns): Segment select, Expiry select, quantity input (Lots or Shares, with hint), Position B/S segmented control.
   - Batch leg row 2 (options only, 4 columns): Option Type select, Strike mode select, then Strike offset select or Strike value input with a "pick" button that opens the Strike picker dialog.
   - Separator; "Risk measured in" segmented control (Points / % of entry) with explanation.
   - Risk row (4 columns): Stop Loss, Target, Trail SL - X, Trail SL - Y.
   - Signal leg: Symbol search and Exchange (2 columns); Segment, Expiry, Side, quantity (4 columns); then the same risk block.
7. Card "Overall Strategy Settings": Overall SL, Overall Target, Daily loss limit (3 columns); checkbox "Enable Lock-Profit" revealing a dashed box with a 2-way segmented control (Lock / Lock + Trail) and 2 or 3 inputs; one more checkbox "Trail SL to entry price" with an inline explanation.
8. Card "Scheduler": checkbox "Enable scheduled start (Mon-Fri)" revealing Start time and Auto-stop time; a helper line about the webhook token.
9. Footer row, right-aligned: Cancel (outline), "Save and Continue" (primary).
10. Dialogs: Strike picker (search input over a scrolling list of strikes, with badges); "Strategy created - copy your webhook token" (wide): read-only URL input with Copy, a `<pre>` JSON body, the token in a mono badge, and one button "I've copied it - continue".

States: no loading state on create; submit reads "Saving..."; errors by toast.
Live data: static (expiry and strike lookups are request/response).
Responsive: 2-tile rows become 1 column below sm; 4-up grids become 2-up; 3-up grids become 1 column.
Hardcoded styling: about 11 palette classes (amber-500/700/400 note strips). Checkboxes and most selects are native elements styled with two local class constants (`SELECT_CLASS_SM`, `SELECT_CLASS_MD`).

## /strategy/:strategyId - StrategyDetail

File: `pages/strategy/Detail.tsx` (3069 lines). Layout: Layout. Heading: the strategy name.
Purpose: run, monitor, stop and audit one strategy.

Regions:
1. Header. Left: small universe label, h1 name, then a wrapping row of badges: status, LIVE-enabled / SANDBOX-only, "WEBHOOK LOCKED" (destructive, only when locked), "Signal mode" (blue-600, signal only), strategy type, direction or "UNDERLYING - EXCHANGE", product. Right: a wrapping row of up to 8 controls - KILL SWITCH (destructive, bold, always present), Unlock webhook (when locked), Start run (batch, stopped) or the text "Starts on its first signal" (signal), Stop & Close Positions (running), Enable LIVE (destructive) or Disable LIVE (outline), Edit, Back, Delete (destructive).
2. Meta line: Created, Updated, Current run #.
3. Tab bar with 9 tabs on a transparent, wrapping list: Live, Setup, Positions, Orders, Trades, Events, Risk, Webhook, History.

Tabs:
- Live. Card "Live P&L" with a connection badge at the right (live / connecting / polling / error / idle): three large centred tiles (Realized, Unrealized, Total P&L; mono 2xl, toned), then a small line of Peak, Trough, Updated or Stopped. Card "Legs": table, 12 columns - # | Symbol | Pos | Qty | Entry | LTP | MTM | Eff. SL | Eff. Tgt | Trail | State | Actions (Close leg).
- Setup. Card "Strategy setup" (Edit button): label/value rows - Name, Kind, Universe, Underlying, Type, Entry time, Exit time, Product, Pricetype, Daily loss limit. Card "Legs": table. Signal: # | Symbol | Exchange | Segment | Side | Qty | Expiry. Batch: # | Segment | Instrument | Pos | Qty | Expiry | Type | Strike. Card "Scheduler": label/value rows.
- Positions. Card "Strategy positions": 4 stat tiles (Realized (this run), Unrealized, Run total, Cumulative realized - the last has a heavier border and a sub-caption), then a table, 10 columns - Symbol | Exchange | Product | Source | Side | Net Qty | Avg Entry | LTP | Unrealized | Realized (lifetime).
- Orders. Card "Broker-confirmed orders": table, 16 columns - Broker time | Broker order id | Run | Leg | Kind | Symbol | Exchange | Action | Product | Qty | Price | Trigger | Broker status | Local status/ref | Local rejection | Reconciliation. Below it, card "Strategy audit records": 9 columns - Placed | Kind | Leg | Symbol | Action | Qty | Status | Broker order id | Reject reason. An amber-bordered notice replaces the first card when the broker is unavailable.
- Trades. Card "Broker-confirmed trades": 15 columns - Broker time | Broker order id | Run | Leg | Kind | Symbol | Exchange | Action | Product | Qty | Average price | Trade value | Local status/ref | Local rejection | Reconciliation. Card "Strategy audit records": 10 columns - Filled | Run | Kind | Symbol | Exchange | Action | Qty | Executed Price | Trade Value | Order ID.
- Events. Card "Audit trail": a 4-column log list (fixed widths 170 / 140 / 60 / rest) - timestamp (mono) | kind (mono outline badge) | severity (mono, amber for warn, red for critical) | message.
- Risk. Card "Strategy-level risk": label/value rows (Overall SL, Overall Target, Trail-SL-to-entry, lock-profit fields). Card "Per-leg risk": plain table, 6 columns - # | Type | Measured in | Stop loss | Target | Trail X / Y.
- Webhook. Card "TradingView webhook": read-only redacted URL input, then either one `<pre>` payload (batch) or a 2x2 grid of four labelled `<pre>` payloads (Long entry green, Long exit amber, Short entry red, Short exit amber); a destructive strip when locked; "Rotate token" at the bottom right.
- History. Card "Strategy performance" with a 3-way segmented filter All / Live / Sandbox (with counts): three rows of 5 stat tiles each (Trades, Win rate, Wins / Losses, Total P&L, Avg P&L / run; Avg win, Avg loss, Reward / Risk, Profit factor, Best / Worst; Max drawdown, Worst losing streak, Best winning streak, Avg trade duration, Gross win / loss), with small uppercase group captions, then "Exit reasons" chips. Card "By mode": two tinted panels (LIVE red tint, SANDBOX blue tint), each 3 mini stats. Card "Trade summary (per run)": 8 columns - Run | Mode | Legs | Entry (first leg) | Exit (last leg) | Duration | Exit kinds | Net P&L. Card "Leg detail": 11 columns - Run | Mode | Symbol | Side | Qty | Entry time | Entry | Exit time | Exit | Exit kind | P&L. Card "Run history": 7 columns - Run # | Mode | Started | Stopped | Reason | Trigger | P&L.

Dialogs: "Start run - pick mode" (2-way segmented control SANDBOX / LIVE, amber note if live is not enabled, Cancel / "Start <mode>"); four confirm dialogs whose button carries the verb (Enable LIVE, Stop & close positions, Delete, KILL); "New webhook token - copy now".

No chart anywhere on this page: P&L is tiles and tables only.

States: loading = plain "Loading..." text; error = tinted destructive strip; invalid id = red text. Each tab has its own centred empty text.
Live data: Socket.IO strategy room via `useStrategyLive` (`api/strategy_module.ts`: emits `strategy_subscribe` / `strategy_unsubscribe`; listens to `strategy_snapshot`, `strategy_delta`, `strategy_event`, `strategy_order_update`, `strategy_run_update`, `strategy_terminal`). Falls back to 5s checkpoint polling (badge reads "polling"); React Query safety poll every 15s while running.
Responsive: header blocks wrap; tab list wraps onto more lines; every table is inside a horizontal scroll container; stat grids go 2 -> 4 -> 5 columns; the Live P&L tiles stay 3-up at every width. The Events grid keeps its fixed pixel columns.
Hardcoded styling: about 28 palette classes (green-600, red-600, amber-600/700, blue-600, red-500 and blue-500 tints).

## /strategy/:strategyId/edit - StrategyEdit

File: `pages/strategy/Edit.tsx` (66 lines) rendering `Wizard.tsx` with `editing`. Layout: Layout. Heading: `Edit "<name>"`.
Purpose: change a stopped strategy.

Same form as /strategy/new with these differences:
- Heading and description change; submit button reads "Save changes"; Cancel returns to the detail page.
- The "Strategy kind" tiles are locked (the other kind is dimmed and disabled).
- No webhook-token dialog on save.
- Pre-states: "Loading strategy..." text; a card "Failed to load strategy." + "Back to list"; and, when the strategy is running, a card "This strategy is currently running. Stop it before editing." + "Back to detail".

---

# Chartink

Files: `pages/chartink/*`.

## /chartink - ChartinkIndex

File: `pages/chartink/ChartinkIndex.tsx`. Layout: Layout. Heading: "Chartink Strategies".
Purpose: list webhook strategies fed by Chartink screeners and copy their webhook URLs.

Regions:
1. Header. Left: h1 + "Manage your Chartink webhook integrations". Right: Refresh (outline, small), New Strategy (primary).
2. Destructive alert (only when the host is localhost): "Webhook URL not accessible!".
3. Info alert "Chartink Webhook" listing the four keywords as code chips: BUY, SELL, SHORT, COVER.
4. Strategy card grid. Each card: 4px top bar (green when active, grey when not); name and "Chartink"; Active / Inactive badge; two outline badges (Intraday or Positional, "NSE/BSE Only"); a clock line with trading hours and square-off time for intraday; a full-width mono outline button showing a truncated webhook id that copies the URL (icon flips to a green check); two equal buttons - Symbols (outline) and View (primary).
5. Card "Alert Keywords Reference": four coloured badges with captions (BUY green, SELL red, SHORT orange, COVER blue) and a muted box of example alert names.

States: loading = skeleton header + 3 card skeletons. Empty = tall card with a bolt icon, "No Chartink Strategies", Create Strategy button.
Live data: static (fetch on mount and on Refresh).
Responsive: header stacks below sm; grid 1 / 2 (md) / 3 (lg) columns; keyword grid 2 / 4 (md).
Hardcoded styling: about 8 palette classes.

## /chartink/new - NewChartinkStrategy

File: `pages/chartink/NewChartinkStrategy.tsx`. Layout: Layout. Heading: "Create Chartink Strategy".
Purpose: name a strategy and set intraday hours.

Narrow column (`max-w-2xl`): back link; header; one card "Strategy Details" (bolt icon) with: Strategy Name input (error and helper text); an info alert previewing the final name in a code chip; Strategy Type (design-system Select: Intraday / Positional); for intraday a muted bordered box "Trading Hours" with three time inputs side by side (Start Time, End Time, Square Off) and a helper line; footer Cancel / Create Strategy, equal width.

States: submit reads "Creating..."; inline red errors. Live data: static. Responsive: the three time inputs stay 3-up on a phone. Hardcoded styling: 3 palette classes (red-500).

## /chartink/:strategyId - ViewChartinkStrategy

File: `pages/chartink/ViewChartinkStrategy.tsx`. Layout: Layout. Heading: the strategy name with an Active / Inactive badge.
Purpose: see one strategy's webhook URL, settings and symbol mappings; activate, deactivate or delete it.

Regions:
1. Back link.
2. Header. Left: h1 + badge, subtitle "Chartink - Created <date>". Right: Activate / Deactivate (power icon), Delete (destructive).
3. Two cards side by side:
   - "Strategy Details": a 2x2 grid of label/value pairs (Status badge, Type badge, Exchanges, Products); for intraday, a separator and three small muted tiles (Start, End, Square Off, mono).
   - "Webhook Configuration": the URL in a mono code block with an icon copy button; an info alert with a 4-step numbered list.
4. Alert "Important Notes": bullet list.
5. Card "Symbol Mappings" with count and a "Configure Symbols" button. Table, 5 columns: Chartink Symbol | Exchange | Quantity (right) | Product (badge) | delete icon.
6. Delete dialog.

States: loading = 3 skeletons. No mappings = centred "No symbols configured yet." + link.
Live data: static. Responsive: the two cards stack below lg; header stacks below sm; the table has no scroll wrapper.
Hardcoded styling: about 4 palette classes (green-500 check, red-500/600 delete icon, red-50 hover).

## /chartink/:strategyId/configure - ConfigureChartinkSymbols

File: `pages/chartink/ConfigureChartinkSymbols.tsx`. Layout: Layout. Heading: "Configure Symbols".
Purpose: add symbols one at a time or by CSV, and remove them.

Regions:
1. Back link "Back to <strategy name>".
2. Header. Left: h1 + "Add Chartink symbols to <name> (NSE/BSE only)". Right: Refresh (outline).
3. Card "Add Symbols" with a 2-tab switch (full width, two equal tabs):
   - Single Symbol: one row of five fields - Search Symbol (a combobox: outline button that opens a 300px popover with a search input and a result list, each result two lines), Chartink Symbol input, Exchange select (NSE/BSE), Quantity number input, Product select (MIS/CNC); then an "Add Symbol" button.
   - Bulk Import: a 6-row mono textarea with a CSV placeholder, format helper text, Import Symbols and Clear buttons.
4. Card "Current Symbol Mappings" with a count. Table, 6 columns: Chartink Symbol | Exchange (badge) | Quantity (right) | Product (badge) | Added (right, muted date) | delete icon.
5. Dialog "Remove Symbol".

States: loading = 3 skeletons. Empty = "No symbols configured yet." / "Add symbols using the form above."
Live data: static; symbol search is debounced request/response.
Responsive: the five fields are 1 column on phone, 2 from md, 5 from lg.
Hardcoded styling: 3 palette classes (red-500/600, red-50).

---

# The agent

Files: `pages/agent/*` (4 files) and `components/agent/**` (about 200 files). All routes sit under FullWidthLayout.

## The shell shared by /agent, /agent/c/:conversationId and /agent/inbox

`pages/agent/AgentIndex.tsx` -> `AgentShell` -> `pages/agent/AgentChat.tsx`.

Top to bottom:
1. `Navbar fluid` (full-bleed).
2. `ChatGptSignInAgainBanner` - an amber strip with a "Sign in again" link, only when a ChatGPT plan sign-in has lapsed.
3. One horizontal row filling the rest of the viewport, with three columns:

**A. Conversation sidebar** (`components/agent/ConversationSidebar.tsx`, `SidebarTopRow.tsx`). 256px wide with a right border; collapses to a 48px icon rail. The collapsed state is remembered in localStorage and defaults to collapsed below 768px.
- Top row: collapse icon, a rounded Search pill (Ctrl+K; shows a clear X when holding a query), then three round icon buttons - Inbox (with a count badge), Automations (link), New chat.
- Collapsed rail: the same icons stacked - expand, search, Inbox, Automations, New chat.
- Body: one collapsible section per bot. Section header = chevron, small mascot avatar, bot name, spinner when loading; on hover a "+" (new chat with this bot) and a kebab menu (Edit profile, Memory, Journal, Export, Archive, Delete). Under it, indented chat rows: title, then either relative time or a "working" line with animated dots, plus a small "Trading" tag for chats opened beside the chart. The active chat has a 2px primary bar at its left edge; a delete icon shows on hover.
- Below the bots: "New bot" ghost button, and an "Archived bots" entry opening a dialog.
- While a search is active the list is replaced by "Messages found" results.
- States: 5 skeleton rows on first load; errors render inside the column with a retry, never as a page error; "No chats yet" under an empty bot.

**B. Main column.**
- Header bar (bottom border): left = a button with the bot's mascot avatar (28px, animated by turn state) and the bot name, which toggles the bot side panel. Right = "TOTAL" caption + conversation usage badge (hidden below sm), the model picker pill (hidden below md, where it moves into the composer), a "Used in this session" popover button, and a sliders icon linking to `/agent/config`.
- Thread (the only scrolling element). Content is a centred reading column `max-w-3xl`.
  - Empty states (centred, 64px mascot): "Ask <bot>" with a two-line explanation; or "This conversation is empty"; or, for a new bot, the SetupCard ("Pick a starting point": a list of outline job buttons plus "Something else").
  - User turn: a right-aligned bubble, max 85% width, `rounded-2xl` with a squared bottom-right corner, primary fill (or tinted with the bot's colour when "colour user bubbles" is on). Attachment chips sit above it. Under it: an exact-time line and hover actions (copy, edit).
  - Assistant turn: no bubble. In order: optional report caption (routine name, time, "See run" link); collapsible "Reasoning" box; tool timeline; markdown prose (tables rendered by `AnswerTable`, links in primary, images blocked); inline visualization cards; inline approval cards; a streaming code artifact; media items; error strips; a live status line with the mascot while streaming; notice strips (info muted, warning amber, error red); question cards; a pending-approval card; small notes ("Answered by the quick model", backup model note); the per-turn usage badge; hover actions (copy, try again); time line.
  - System-origin turns (a routine or webhook started the chat): a centred small grey line with an icon and an optional expandable "What started it" block.
  - Compaction divider and spoken-line records (a left-bordered small quote: "You" / agent name).
  - A 40vh spacer at the bottom so the newest question can reach the top.
- Composer dock (top border), same `max-w-3xl` column, stacked from top:
  - destructive alert for stream errors;
  - usage badge (phone only);
  - Check-backs strip, Watches strip, Queued-messages strip (each a small bordered muted box with rows and per-row icon actions);
  - a pill "Your next message is the job <bot> sets itself up for" with an X;
  - the Composer.

**C. Bot side panel** (`components/agent/bot-panel/BotSidePanel.tsx`), opened from the header button or the sidebar menu. 320px right column with a left border from md; below md it covers the chat area completely (absolute, slides up).
- Top right: round Settings and Close buttons.
- Hero: large mascot with an "Edit avatar" control (shape, colour, face ink), editable Name and Job.
- Two-tab pill switch: Details, Journal.
- Details tab: section "What it keeps" (rows: Memory, Instructions); "What it may do" (rows: Tools, Connectors, switch "May place orders", switch "Trade on paper", Skills, Automations, Commands); Model and Reasoning rows (Low / Medium / High with hints); "Conversations" with New chat and a list.
- Journal tab: one IST day at a time - changes made (orders and how each ended), answers given, model spend.
- Sub-pages that slide over the tab with a back header: Settings, Instructions, Tools, Connectors, Commands, Skills, History.

Other overlays opened from this shell: Memory sheet (`MemoryPanel.tsx`: Notes editor, Changes, Forgotten, learned skills), Create bot dialog (name, shape picker, colour picker, import file), Export / Import / Delete / Archive bot dialogs.

### Composer (`components/agent/Composer.tsx`)
A rounded-xl bordered box with a focus ring; a drag-over state uses the same ring.
- Row of attachment chips with a running "X of Y" size counter (turns destructive near the cap).
- Auto-growing textarea (1 line up to 200px).
- Bottom control row, left to right: "+" menu (Attach files, Attach chart screenshot where a chart exists, a "Web search" checkbox item), model picker (phone only), command-level control, voice button (only when voice is configured), then at the right the context ring, a dictation mic, and Send. While a turn runs, Send becomes Stop plus a small menu of ways to send (steer, queue, stop and send).
- Under the box: one small hint line ("Enter to send, Shift and Enter for a new line.", or a running hint with a spinner), plus small red error lines for attachment or dictation problems.

### Model picker (`components/agent/ModelPicker.tsx`)
One pill showing the model name and its thinking level. Opens one dropdown with three parts: the AI (engines, sign-ins, API keys, local servers), the Model (four suggested, "Show all", search beyond eight), and Thinking (a radio group). Rows not ready show an amber "Not ready". No vendor logos by design.

### Context ring (`components/agent/ContextRing.tsx`)
A 28px circular progress ring in the composer, toned by how full the context is. Popover (288px): title, a meter, then two action rows - "Compact context" and "Start fresh" (with a keyboard hint).

### Usage badge (`components/agent/UsageBadge.tsx`)
Per turn: one tiny muted line "12.3k in - 1.1k out - 9k cached - 400 reasoning - $0.0123". Cost renders four ways: a price, a dash (unknown), "included in your ChatGPT plan", or nothing (engine turn). Per conversation: "N tokens - cached - $cost" with a trailing "+" when some turns were unpriced.

### Tool-call timeline (`components/agent/ToolTimeline.tsx`)
A left-aligned column of pills. Successful calls in a row fold into one pill ("5 steps - ..." with an emerald check); failed or running calls stand alone. A pill opens to a bordered detail block: status line, Tool (mono), Input, Result (a small table capped at 25 rows by 10 columns, or a `<pre>` box), Media. Status icons: spinner, emerald check, X, book (schema loaded), search, circle.

### Approval and question cards
- `Message.tsx` PendingConfirm and `EngineRequestCard.tsx`: a rounded card with an amber border and amber tint while it waits ("This turn is waiting for your approval."), neutral once decided. Inside: a headline, the parked call (tool name plus arguments as `<pre>` JSON, or a specialised body for commands, connector calls, routine code, saves), a "missing details" line, a countdown ("Expires in m:ss"), and buttons Approve / Reject (commands: Approve once / Always allow this command / Deny). After the decision the buttons are replaced by one sentence.
- Order approvals carry a mode line: "This bot trades on paper. An approved order goes to the sandbox." or, in red, "Analyzer mode is off. An approved order goes to your broker account."
- `QuestionCard.tsx`: a bordered card; with several questions each is a small tab (emerald check when answered); the question text; option buttons stacked; an input "Something else" with a send icon.

### Inline visualization cards (`components/agent/viz/*`)
Chosen by `VizBlock.tsx`. Kinds present: candlestick chart (`CandleViz`, `openalgo-charts`), Plotly option analytics (`PlotlyViz`: OI by strike, gamma exposure, IV surface), payoff diagram (`PayoffCard`, reuses the strategy builder chart), backtest result (`BacktestCard`: header, figure strip, equity curve vs benchmark, drawdown, yearly returns, best/worst trades, code), instrument card, live quotes card, live combo card, snapshot cards (quote, depth, watchlist, account), data view (chart + table), generated UI views (`OpenUiViz`), "setting is off" card, connector sign-in card. `SavableCard` adds a hover "save as PNG/PDF" control in the top-right corner. Code blocks are `CodeArtifact.tsx`: bordered card, header strip with language label and copy button.

## /agent - AgentIndex / AgentChat (new chat)

Files above. Layout: FullWidthLayout (page renders its own fluid Navbar). Heading: the bot's name in the chat header (h1).
Purpose: ask a bot a question, review what it did, approve or reject what it wants to do.
What is specific to this address: no conversation is open, so the thread shows the "Ask <bot>" empty state (or the SetupCard for a fresh bot). `?bot=<id>` picks the bot.

Gate states (`AgentSetupGate.tsx`): while the status loads, a centred line "Checking agent configuration"; when no model is configured, a centred block - icon tile, "Set up your agent", a paragraph, and a "Configure the agent" button to `/agent/config`.
Live data: the answer streams over `fetch` with a `text/event-stream` body (`lib/agent/stream.ts`, a POST, not EventSource). Sidebar, inbox, check-backs, watches, queue, bots and engine status follow Socket.IO events (`lib/agent/pageEvents.ts`, mounted once by `AgentEvents` in the layout).
Responsive: sidebar starts as the 48px rail below 768px (no drawer treatment in code); model picker moves from the header into the composer; the header usage total moves into the composer dock below sm; the bot panel covers the chat instead of sitting beside it.
Mode differences: approval cards and the trading settings row read the Analyzer flag and change their warning text; chart cards pass `appMode` to the chart theme.

## /agent/c/:conversationId - AgentChat (open conversation)

Same component and shell. Differs from /agent: the id in the address is opened and hydrated (messages arrive with stored usage, so the header total covers old turns); the matching sidebar row is marked active; an empty stored conversation shows "This conversation is empty" with its explanation instead of the welcome copy; edit and "Try again" act on stored turns.

## /agent/inbox - AgentChat with the Inbox sheet open

Same component and shell; the route only forces the Inbox open (`components/agent/Inbox.tsx`: `InboxButton` reads the pathname). Closing it navigates to `/agent`.
The Inbox is a left-side Sheet, full width on phone and `max-w-md` from sm:
- Header: "Inbox" + a two-sentence description.
- List view: rows separated by borders. Each row: sender (bot name, bold), a kind label, relative time at the right; subject line; two-line clamped preview. Kinds: "Approve or reject", "Question", "Sign in", "Could not run", "Engine off", "Skills", "Alerts stopped".
- Reading view (replaces the list): a back bar; sender, kind, time; subject as heading; then the answer body for the kind - the same parked-call card as in chat with an optional note input and Approve / Reject; or the QuestionCard; or a skills offer with a bot select; or plain text with a button; then text links ("Open the chat", "Open on the Trading page", settings pages).
- Empty: "Nothing waits on you." + explanation. Error: a red line with Retry.
After an answer the next item opens automatically.

## /agent/config/:section? - AgentConfig

File: `pages/agent/AgentConfig.tsx`; sections in `components/agent/config/*` and `components/agent/transfer/*`. Layout: FullWidthLayout. Heading: "Agent settings".
Purpose: set up models, engines, limits, trading permission, chat apps, connectors, web search and voice.

Shell: Navbar; a header bar with "Back to chat" (ghost, arrow) and the h1; then two columns - a 256px section list with a right border, and a scrolling content column (`max-w-5xl`, except Models which is full width).
Section list: nine links, each a title and a one-line hint - Models, Engines, Behaviour and limits, Trading, Chat apps, Connectors, Web search, Voice, Move your agent. Current = muted fill.

The building block (`config/SettingsList.tsx`): a group = small heading (optional actions at the right, optional footnote below) over one rounded-xl card of divided rows. A row = optional leading icon, title, a one-line status with a 6px dot (emerald = ready, amber = needs attention), an optional switch, and one outline button that opens the row's details in place and then reads "Close". Only one row is open at a time. `SettingsFold` is a row that reveals more rows ("More providers" with a count and a chevron).

Sections:
- **Models** (default, wide). "Your models" heading with a status line, then the registered models table, 8 columns: Model (display name, mono id, optional plan badge, sign-in note) | Provider | Key (mono fingerprint + scope note) | Capabilities (badges; reasoning select) | Last test (badge + expandable detail) | Enabled (switch) | Default (a native radio input) | Actions (Test button, edit and remove icons). Then group "Plans" with a "ChatGPT plan" row (opens a device-code sign-in panel or a signed-in summary). Then the provider catalog: heading, "Add a model by hand" button, a search input, and a grid of provider cards (icon, "N added" badge, name, outline badges: "N models", "key stored", "no key needed", "needs a URL", "runs on your plan"), "Show more providers". Opening a provider shows its model list: search, a "tool calling only" checkbox, and rows (mono id, context window, price, capability badges, Add button or "Added" badge). Dialogs: Add model (provider kind, model name, display name, base URL, API key, key scope, test), Edit model, Remove model.
- **Engines**. Group "Engines": one row per coding-agent program found on the machine (title, status, action); opened, it shows install/sign-in commands with copy buttons, a version / signed-in definition list, model badges, a safety test, a path override; a "More providers" fold; then a retest switch row and a "Backup model" row with a select.
- **Behaviour and limits**. One group of switch rows with an explanation under each: quick model, memory notice, show usage, show tool calls, colour user bubbles; a follow-up default choice (steer or queue); a monthly spend limit input with this month's spend.
- **Trading**. One row "Let the agent place orders" with a switch and a status; when on and the platform is live, a destructive alert stating orders go to the broker with real money; a helper line.
- **Chat apps**. Group with Telegram (pair with a one-time `/pair` code and copy button, Unpair) and WhatsApp (turn on / off, switches).
- **Connectors**. See the next route for a single connector. The list page: group "Connectors (MCP)" with one master switch row and a footnote; a search input and an Add menu at the right; then two card sections, "Added" and "Available", each a grid of connector cards (logo, title, status badge - emerald "ready", amber "attention", or muted - a subline, an optional "Reviewed by OpenAlgo" outline tag, a two-line summary). Dialog: add a custom connector.
- **Web search**. One row "Search and page reading" opening a form: Search provider select, Page fetch provider select, preferred sources input, Perplexity model input, Web calls per turn, Daily cap, a "Web calls left today" meter, and a "Provider keys" block of provider cards with key inputs.
- **Voice**. One row "Talk to the agent" opening a form: enable switch, Speech model, Voice select, "What you call the agent" (Name), "Placing orders by voice" (nested switch, approval window seconds, idle seconds), "OpenAI key" input with test.
- **Move your agent**. Groups "Export" (everything as one file), "Import" (a file, a folder of Agent Skills), "From another assistant" (numbered steps with two textareas); an Import review dialog.

States: each section loads its own data - skeleton rows, or an inline red line with "Try again"; a section that throws is replaced by a destructive alert while the rest of the page keeps working. Unknown slug redirects to `/agent/config`.
Live data: Socket.IO agent events invalidate these queries; otherwise request/response.
Responsive: below lg the section list becomes a horizontally scrolling strip of tabs above the content, and the hints are hidden. The models table has no stacked phone form.
Mode differences: the Trading row reads the platform's analyzer flag and shows the live-mode warning.

## /agent/config/connectors/:kind/:name - AgentConfig (one connector)

Same shell and section list as above, with "Connectors" current. The content column shows `config/McpConnectorPage.tsx` instead of the list:
- Back link to the connector list.
- Header: large logo, connector title (h2), subline with "Reviewed by OpenAlgo" tag and status badge; at the right a primary action (Add, Sign in, or Reconnect) and a "more" menu (Test again, Turn off, Sign out, Remove).
- An outcome line for the last test; sign-in progress for custom connectors.
- Three tabs: Overview (description, "Connects to", "Try it" examples, and a side list of label/value rows - Developer, From, Category, Version, Website, Terms, Privacy, Safety and access, Authorization, Connector URL with copy), Configuration (how OpenAlgo connects: sign-in method, API key, name, "Describe when to use it", server address, headers), Permissions (a default choice, then "Read-only tools" and "Write/delete tools" groups; each tool row has a three-way icon radio - allow, ask first, block - with notes such as "Deletes or overwrites").
- States: skeleton lines while loading; a red line on error; "There is no connector here..." when the address matches nothing.
The active tab is kept in `?tab=`.

## /agent/automations/:bot? - AgentAutomations

File: `pages/agent/AgentAutomations.tsx` -> `components/agent/automations/AutomationsPage.tsx`. Layout: FullWidthLayout. Heading: "Automations".
Purpose: see, add, pause and inspect the scheduled, webhook and event tasks the bots run.

Regions:
1. Navbar; header bar with "Back to chat" and the h1.
2. Toolbar (bottom border, wraps): a Bot select (All bots or one bot, 192px), a List / Calendar tab switch, a "Pause all" button (all bots) or an "Automations on" switch (one bot), and "New automation" at the right (a menu of bots when all are shown).
3. Body, scrolling, centred (`max-w-3xl` for list, `max-w-6xl` for calendar):
   - paused notice; limit warnings (one line per held-back routine);
   - List view: one rounded-xl card of divided rows. Row = status mark (filled dot on, hollow dot paused, hourglass waiting, check done, warning needs you), name (opens the panel), the rule in words, a status line, optional red problem line, a switch, and a "..." menu (Run now / Test run, Pause / Resume, Edit, Delete). With all bots shown, rows are grouped under bot headings.
   - Calendar view: week controls (previous, "This week", next, date range) and an IST note; a 7-day strip of day buttons on phone; a rounded-xl card holding a week grid - a 48px hour gutter plus 7 day columns with a header row (today tinted), events placed by time, max height 60% of the viewport with its own scroll. Empty: "Nothing is scheduled this week."
   - "Watches and check-backs" section (rows with switches);
   - a closing hint line ("Or ask a bot in a chat: ...").
4. Detail panel for the opened automation (`AutomationPanel.tsx`): a 384px right column from 1024px; below that a right-side Sheet (`max-w-md`). Header: name, description, close. Body sections: status mark + word, kind badge, "Places orders" badge; When it runs / next runs; AI runs (today's count against the limit); Settings; Its address (webhook, shown once, with copy and "Replace address"); Its code / Its check / Instructions; Last output; Recent runs. Footer: a 2x2 button grid - Run now, Pause/Resume, Edit, Undo - and a full-width ghost destructive Delete.
5. Editor dialog (`AutomationEditor.tsx`, `max-w-xl`, 90% viewport height, scrolling body, sticky header and footer): kind choice, Name, instructions textarea or code fields, "Started by" tab switch (schedule / webhook / event), schedule fields (Days as a 7-column chip grid, Time, From / To, "Every, in minutes", Day of the month, Month), "AI runs a day, at most", order switches, "Where results go" (Report to select, channel switches). Footer: Cancel, "Add automation" or "Save". A confirm dialog for code that may place orders.

States: loading = skeleton rows; error = destructive alert with Retry; empty = an EmptyState with a calendar-clock icon, "No automations yet", a description and a New automation button.
Live data: Socket.IO agent `routines`, `watches`, `checkBacks` events.
Responsive: toolbar wraps; padding 16px on phone, 24px from md; calendar shows one day at a time below md; the detail panel is a sheet below 1024px.
`:bot?` variants: `/agent/automations/all` (or no param, which redirects to it) groups by bot and shows "Pause all"; `/agent/automations/<bot>` shows one bot's rows and that bot's "Automations on" switch. `?routine=<id>` opens one automation's panel on load.

---

# Shared visual patterns worth turning into components

1. **Page header with actions** - h1, muted subtitle, right-aligned button row; stacks below sm. Best: `pages/python-strategy/PythonStrategyIndex.tsx`, `pages/chartink/ViewChartinkStrategy.tsx`, `pages/strategy/Detail.tsx` (the heaviest: badges under the title and up to 8 actions).
2. **Back link row** - ghost button with a left arrow above the header. Every Python and Chartink sub-page; the agent variant is a header bar with "Back to chat" + h1 (`pages/agent/AgentConfig.tsx`, `AgentAutomations.tsx`).
3. **Stat / KPI tile** - four different implementations today: card with icon (`PythonStrategyIndex.tsx`), centred large mono tile (`Detail.tsx` LiveTab), bordered tile with a bold variant (`Detail.tsx` `Stat`, PositionsTab), tiny muted tile (`ViewChartinkStrategy.tsx` trading hours).
4. **Entity card with a status bar** - 4px colour bar on top, title, status badge, facts, action row. `PythonStrategyIndex.tsx`, `ChartinkIndex.tsx`.
5. **Status badge sets** - Python: Running, Stopped, Error, Scheduled, Paused, Manual Stop. Strategy module: stopped, running, paused, errored; LIVE-enabled / SANDBOX-only; WEBHOOK LOCKED; connection live / connecting / polling / error / idle. Chartink: Active / Inactive. Agent: emerald / amber status dot (`config/SettingsList.tsx`), connector badge ready / attention / muted (`config/McpConnectorCard.tsx`), automation status marks (`automations/parts.tsx`).
6. **Data table in a card, with row actions** - `pages/strategy/List.tsx` (11 columns, zebra), `Detail.tsx` (up to 16 columns), `ConfigureChartinkSymbols.tsx`, `config/RegisteredModelsTable.tsx`. Numeric cells are right-aligned mono; ids are mono badges. None has a phone layout beyond horizontal scroll.
7. **Signed P&L number** - mono, green above zero, red below. `types/strategy_module.ts` `pnlToneClass`; the agent has its own version in `viz/cards.tsx`.
8. **Segmented control** - a bordered row of equal buttons, selected = primary fill. Hand-built at least six times in `Wizard.tsx` and `Detail.tsx` (type, position B/S, risk unit, lock mode, direction, run mode, history filter).
9. **Selectable option tile** - large bordered button with title and hint; selected = primary border and tint. `Wizard.tsx` (strategy kind, universe).
10. **Day-of-week chips** - 7 toggle chips. `NewPythonStrategy.tsx`, `SchedulePythonStrategy.tsx`, `automations/AutomationEditor.tsx` (grid form), `automations/AutomationsCalendar.tsx` (day strip).
11. **Time-window fields** - paired `type=time` inputs labelled IST. Python new/schedule, Chartink new, Wizard, automation editor.
12. **Symbol search** - two builds: a popover combobox (`ConfigureChartinkSymbols.tsx`) and an input with a results dropdown (`Wizard.tsx` `UnderlyingSearchField`).
13. **Webhook / secret reveal** - read-only mono field or code block with a copy button, "shown once" wording, rotate action. `Wizard.tsx`, `Detail.tsx` WebhookTab, `ViewChartinkStrategy.tsx`, `automations/AutomationPanel.tsx`.
14. **Code and log surfaces** - CodeMirror editor (`components/ui/python-editor.tsx`), log viewer (`components/ui/log-viewer.tsx`), static highlighted block with a header strip (`components/agent/CodeArtifact.tsx`), plain `<pre>` on muted (guide, webhook payloads).
15. **Label / value row list** - `Detail.tsx` `RiskRow`, `config/McpOverview.tsx` `SideRow`, definition lists in the engine and ChatGPT panels.
16. **Settings list** - group heading + one card of divided rows, each with status dot, switch and an open-in-place button. `components/agent/config/SettingsList.tsx`, `SettingSwitchRow.tsx`. Reused across all agent settings.
17. **Master-detail with a side panel that becomes a sheet** - `automations/AutomationsPage.tsx` (384px / sheet), `bot-panel/BotSidePanel.tsx` (320px / full cover), logs list + viewer (`PythonStrategyLogs.tsx`).
18. **Section list that becomes a tab strip** - `pages/agent/AgentConfig.tsx` `SectionList`.
19. **Confirm dialog whose button carries the verb** - `Detail.tsx` `ConfirmDialog`; plain delete dialogs elsewhere; `AlertDialog` in the agent.
20. **Inline callouts** - `Alert` (info, destructive); hand-rolled amber note strips (`Wizard.tsx`, `Detail.tsx`); agent notice strips (`Message.tsx` `NOTICE_CLASSES`); the amber approval card.
21. **Empty state** - icon, title, line, button. Card-based in Python and Chartink; `EmptyState` component in the agent (`RegisteredModelsTable.tsx`, `AutomationsPage.tsx`); plain centred text in the strategy module.
22. **Loading** - skeleton blocks (Python, Chartink, agent) versus plain "Loading..." text (strategy module). Worth unifying.
23. **Chat primitives** - user bubble, bubble-less assistant turn, tool pill and expandable step, approval card, question card, usage line, context ring, composer, mascot avatar. `components/agent/Message.tsx`, `ToolTimeline.tsx`, `EngineRequestCard.tsx`, `ApprovalParts.tsx`, `QuestionCard.tsx`, `UsageBadge.tsx`, `ContextRing.tsx`, `Composer.tsx`, `BotAvatar.tsx`, `Mascot.tsx`.
24. **Chart card in a conversation** - a bordered card with a title row and a save control. `components/agent/viz/SavableCard.tsx`, `CandleViz.tsx`, `PlotlyViz.tsx`, `PayoffCard.tsx`, `BacktestCard.tsx`.

# Hardcoded styling summary

Counted with grep, test files excluded; "palette class" means a Tailwind colour utility with a numeric shade such as `bg-green-500`.

- `pages/python-strategy`: about 60 palette classes across 5 files; 0 hex. The CodeMirror theme in `components/ui/python-editor.tsx` holds about 20 hex literals.
- `pages/chartink`: about 18.
- `pages/strategy`: about 39 (Detail 28, Wizard 11, List 0).
- `pages/agent`: 0.
- `components/agent`: 180 palette classes in 30 files - amber 119, emerald 45, red 15, sky 1. About 50 hex literals, mainly `viz/cards.tsx`, `viz/PlotlyViz.tsx`, `bot-panel/AvatarEditor.tsx` (bot colour swatches), `viz/InstrumentCard.tsx`, `Mascot.tsx`. About 78 inline `style` uses, mostly chart sizing, calendar positions and bot colours.

The agent is the most token-disciplined surface (border, muted, card, primary, destructive tokens everywhere) with amber for "waiting on you" and emerald for "ready" as its only recurring raw colours. Python and Chartink lean on raw green / blue / orange / red for status.

# Mode differences found in this scope (Analyzer vs Live, beyond tokens)

- `components/agent/EngineRequestCard.tsx`: order approval shows a red line "Analyzer mode is off. An approved order goes to your broker account." when the app is not in analyzer mode.
- `components/agent/config/TradingRow.tsx`: status text and a destructive alert depend on the platform's analyzer flag.
- `components/agent/viz/CandleViz.tsx`, `PlotlyViz.tsx`: chart theme takes `appMode`.
- `components/ui/python-editor.tsx`: editor is dark whenever analyzer mode is on.
- The strategy module has its own per-strategy sandbox / live concept (badges, start-mode dialog, "By mode" panels) that is independent of the app-wide mode.
- Nothing else in the Python, Chartink or strategy pages branches on the app mode.

# Not read in full

- `pages/strategy/Detail.tsx`: header, tab bar, Live, Setup, Events, Risk, Webhook, History performance and all dialogs were read; Positions, Orders and Trades were read for their headers, summaries, notices and column lists, not every row cell.
- `pages/strategy/Wizard.tsx`: main form, batch leg card and dialogs read; `SignalLegCard` and `StrikePickerDialog` read by outline (labels and grid classes).
- `pages/python-strategy/PythonStrategyGuide.tsx`: structure, headings, tables and several sections read; FAQ answer bodies not read line by line.
- Agent components read by doc header and label/markup grep only, not line by line: `ModelPicker.tsx` body, `VoiceButton.tsx`, `MemoryPanel.tsx`, `bot-panel/JournalTab.tsx`, `SkillsPage.tsx`, `CommandsPage.tsx`, `AvatarEditor.tsx`, `DetailsTab.tsx`, `pages.tsx`, `rows.tsx`; `config/McpOverview.tsx`, `McpPermissions.tsx`, `McpConfiguration.tsx`, `McpConnectorDialog.tsx`, `McpSignIn*.tsx`, `WebSearchPanel.tsx`, `VoicePanel.tsx`, `ChatGptSubscriptionPanel.tsx`, `EngineChats.tsx`, `EngineDeviceSignIn.tsx`, `EngineSafetyTest.tsx`, `EnginePathOverride.tsx`, `ChatAppsGroup.tsx`, `SpendLimitRow.tsx`, `FollowUpDefaultRow.tsx`, `AddModelDialog.tsx` (fields only); `transfer/*`; `automations/KindFields.tsx`, `WatchesAndCheckBacks.tsx`, `AutomationSwitches.tsx`; `mcpApps/*`; and every file in `viz/` and `viz/snapshot/` (doc headers only - the exact layout of each chart card was not traced).
- `components/layout/Navbar.tsx` and `Footer.tsx` were not read (only the `fluid` prop of Navbar was confirmed). `components/ui/log-viewer.tsx` was not read beyond its props and a hex count.
- The app was not run; nothing here is from a screenshot.
