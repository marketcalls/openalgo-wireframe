# Brief: Python strategies (/python and its five sub-pages)

Design brief for the "Python strategies" pages of the v3 redesign: desktop first, then tablet and phone. Written 17 Dec 2026 from the app source (read only) and the docs; nothing was run. It is a brief for drawing, not a build spec.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 10, 7.1, 7.2), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-strategies-agent.md` (Python strategies section), `recon/shell-and-routes.md`, `recon/behaviour-contracts.md`, `recon/components.md`, `recon/theme-and-modes.md`, the docs `new-features/python-strategy-hosting.md` and `crypto/exchanges/delta-exchange.md`, the briefs `books-a.md` and `agent.md` (for family consistency), the backend `openalgo/blueprints/python_strategy.py` (messages, exchange list, status words) and `openalgo/database/market_calendar_db.py` (default session windows), and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it renders |
| --- | --- | --- |
| `/python` | `pages/python-strategy/PythonStrategyIndex.tsx` (606 lines) | `ui/card`, `ui/badge`, `ui/alert`, `ui/dialog`, `ui/dropdown-menu`, `ui/tooltip`, `ui/skeleton` |
| `/python/new` | `pages/python-strategy/NewPythonStrategy.tsx` (478) | `RunAllDaySwitch.tsx` (37), `hooks/useStrategyExchanges.ts`, `ui/collapsible`, `ui/input`, `ui/label`, native `<select>` |
| `/python/:strategyId/edit` | `pages/python-strategy/EditPythonStrategy.tsx` (466) | `components/ui/python-editor.tsx` (CodeMirror, 186), `ui/dropdown-menu`, `ui/alert`, `ui/badge` |
| `/python/:strategyId/logs` | `pages/python-strategy/PythonStrategyLogs.tsx` (395) | `components/ui/log-viewer.tsx` (CodeMirror, 248), `ui/checkbox`, `ui/scroll-area`, `ui/dialog` |
| `/python/:strategyId/schedule` | `pages/python-strategy/SchedulePythonStrategy.tsx` (361) | `RunAllDaySwitch.tsx`, `hooks/useStrategyExchanges.ts`, native `<select>` |
| `/python/guide` | `pages/python-strategy/PythonStrategyGuide.tsx` (1399, mostly copy) | `ui/accordion`, `ui/alert`, `ui/card`, `hooks/useStrategyExchanges.ts` |

Shared: `types/python-strategy.ts` (statuses, labels, exchanges, days), `api/python-strategy.ts`, `components/layout/Layout.tsx` (frame), `utils/toast.ts` (every toast here is category `pythonStrategy`, except copies, which are `clipboard`; both are switches the trader can turn off, `stores/alertStore.ts:25`). Route table: `App.tsx:276-281`. Nav entry: profile menu "Python Strategies", icon Code2 (`config/navigation.ts:89`). Tests that pin behaviour: `pages/python-strategy/Schedule24x7.test.tsx`, `pages/python-strategy/EditPythonStrategy.test.tsx`.

Paper pages (Automate group): Desktop `PaA`, Tablet `PaG`, Mobile `PaM` (`design files/openalgo-v3-design-links.md`).

---

## 0. Read this first

### 0.1 Frame today

- All six routes sit in `Layout` (`components/layout/Layout.tsx:35`): navbar 56, then `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6">`, a centred column capped at 1280 (1248 of content at 1440), footer hidden below 768, `MobileBottomNav` below 768 (Dashboard, Orderbook, Tradebook, Positions). None of the Python pages is in that bottom nav.
- Every Python page wraps itself in a second `container mx-auto py-6` inside Layout's (`PythonStrategyIndex.tsx:282`, `NewPythonStrategy.tsx:217`, `EditPythonStrategy.tsx:336`, `PythonStrategyLogs.tsx:204`, `SchedulePythonStrategy.tsx:173`, `PythonStrategyGuide.tsx:295`), so the top padding doubles to 48. New and Schedule are further capped at `max-w-2xl` (672), the Guide at `max-w-4xl` (896).
- The pages never branch on Live or Analyze. The only mode effect: the code editor and the log viewer force their dark colour set in Analyze (`python-editor.tsx:142-143`, `log-viewer.tsx:139-140`, comment "analyzer mode (always dark purple theme)").

### 0.2 v3 frame and device bodies (spec section 5, same numbers as `books-a.md` 0.2)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Panels: 16 padding on desktop, 12 on tablet and phone. Targets 44 below 768. Tablet page actions 36, in-row actions 24 (the books rule).

Frame component: use `BooksShell` (Ca6A) for desktop and tablet. It is the only shell that takes `broker` and `initial` (`AppShell` Ca39 and `TopBar` Ca2I print `zerodha` and `R` on every board), and the crypto boards need `deltaexchange`. Props: `current: 'python'` (Rail key exists), `title` (below), `broker`, `initial: 'T'`, `fold: 900`, `overlay` for dialogs and toasts. Two gaps, both already noted by the books family: Ca6A draws tablet at 768 only (extend it with a 1024 width) and has no breadcrumb (spec section 5 asks for one on sub-pages; extend Ca6A with `breadcrumb`, else keep the band's back link and show the title alone). Phone: Ca6A hands off to `AppShell` (device phone) with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33) `current: 'menu'` (Python pages are not among the five).

Top bar titles are the page's own heading, verbatim; sub-pages carry breadcrumb "Python Strategies":

| Route | Top bar title | Breadcrumb |
| --- | --- | --- |
| /python | Python Strategies | none |
| /python/new | Add Python Strategy | Python Strategies |
| /python/:id/edit | Edit Strategy, or View Strategy while running | Python Strategies |
| /python/:id/logs | Strategy Logs | Python Strategies |
| /python/:id/schedule | Edit Schedule | Python Strategies |
| /python/guide | Python Strategy Guide | Python Strategies |

### 0.3 Rules for the whole family

1. **Behaviour stays.** The status stream (`EventSource('/python/api/events')`), the 1 s IST clock, the 3 s log poll, every toast and its category, every guard (unsaved changes, running strategy), the native `<select id="exchange">`, the `type="time"` inputs and the hidden file input stay as they are. The tests read the select's value and look for `#run_24x7` and the switch named "Run 24/7" (`Schedule24x7.test.tsx:81-89`, `:103-105`), and find "Start", "Stop", "Cancel" buttons and the "View Logs" link by name (`EditPythonStrategy.test.tsx:67-123`).
2. **Words.** Copy every label below verbatim, Title Case included ("Start Time (IST)", "Every Day", "Clear All", "Upload Strategy"). Server text (toasts that print `response.message`, the status message, the exchange option labels) is data and is drawn as the server sends it.
3. **Numbers and codes.** Times, file names, sizes, line counts and strategy file names are mono. Exchange codes are neutral mono tags. Missing timestamps print "-" today (`PythonStrategyIndex.tsx:244`); the spec says "--" (open question 10).
4. **Colour.** The source paints status and actions in raw palette colours: green Start and Running, blue Schedule and Scheduled, orange Cancel and Manual Stop, yellow Paused, red Error and Stop, a 4 px colour bar on every card (`types/python-strategy.ts:125-132`, `PythonStrategyIndex.tsx:390-392`, `:447-455`, `:504`, `:524`, `:541`). In v3 green, red, blue and orange mean money and sides, so map them as in 0.4. Drop the colour bar; the status pill carries status.
5. **One primary per page.** /python: Add Strategy. /python/new: Upload Strategy. Edit: Save. Logs: none (Clear All is the one danger). Schedule: Save Schedule. Guide: none.
6. **Nothing hover-only.** Today the strategy's status message lives only in a tooltip on the badge (`PythonStrategyIndex.tsx:403-415`), and Logs and Edit code are icon-only with hover tooltips. In v3 the status message is printed under the pill, and on touch the icon actions carry labels or 44 targets with accessible names.
7. **Analyzer.** The pages have no in-page mode cue; the shell's tape, plate and dashed hairlines carry it. The editor and the log viewer take the Analyzer tokens (petrol ground), not a forced Live dark set.

### 0.4 Status, buttons and tones (one mapping for every route)

| Source | Where | v3 |
| --- | --- | --- |
| Running (green-500 badge) | index pill, Edit title badge, guide FAQ | `StatusPill` (CaV) label "Running", tone `done` (profit dot: the good, alive state) |
| Scheduled (blue-500) | index, guide | StatusPill "Scheduled", tone `working` (info dot) |
| Paused (yellow-500) | index, guide | StatusPill shape with a warning dot, label "Paused". CaV has no warning tone: draw locally or add one to CaV |
| Manual Stop (orange-500) | index, guide | StatusPill "Manual Stop", tone `off` (text3 dot). Orange is the sell colour |
| Stopped (gray-500) | index (label exists, the API never sends it today) | StatusPill "Stopped", tone `off` |
| Error (red-500) | index, guide | StatusPill "Error", tone `failed` (loss dot) |
| Start (green filled) | index row, Edit header, fullscreen | `Button` (CaS) `secondary` with `play` icon. Never green: Start is not money |
| Stop (destructive filled) | same | Button `danger-outline` with `square` icon |
| Cancel (orange outline) | same, when scheduled | Button `outline` with `square` icon |
| Schedule (blue outline) | index row | Button `outline` with `pencil` icon |
| Master Contract Ready / Not Ready (primary / secondary badge) | index | the Dashboard's readout (`books-a.md` 1.6): 8 px dot plus word, profit dot "Ready", warning dot "Not Ready" |
| Live (green pulsing badge) | logs, while running | the books family's local Live feed tag (outline tag with a profit dot, as on `PagePositions` Ca6B). Not the ModePlate: "Live" here means live tail, not the Live mode |
| Saved (green outline) / Unsaved Changes (yellow outline) | editor footer | StatusPill-style: "Saved" tone `off`, "Unsaved Changes" warning dot (amber means "waits on you", as in `agent.md` section 4) |
| Destructive menu item, Clear All, Delete Strategy | index menu, logs, dialogs | `loss` (Menu `destructive`, Button `danger` / `danger-outline`) |

### 0.5 What a designer must not miss

1. **Crypto applies to three routes, not one.** The Run 24/7 switch row appears on /python/new as well as on Schedule (`NewPythonStrategy.tsx:344`, `SchedulePythonStrategy.tsx:227`), and the index schedule cell reads "24/7". The first assessment named only Schedule and the index; it is corrected here (section 2.4).
2. **The switch removes fields, it does not disable them.** With Run 24/7 on, Start Time, Stop Time, the day chips (and on Schedule the quick-select buttons) are not rendered (`NewPythonStrategy.tsx:347`, `SchedulePythonStrategy.tsx:230`). Draw the short form, not greyed fields.
3. **IST stays on crypto boards.** The host schedules every strategy in IST, crypto included ("it is started again at 00:00 IST", `RunAllDaySwitch.tsx:30`; "Current IST:", `PythonStrategyIndex.tsx:367`). Do not draw a zone slot or UTC on these pages.
4. **The Exchange control is a native `<select>`.** Draw it with the SelectTrigger (Ca1G) look, but its open list is the operating system's. Do not draw a custom open menu for it as if it were ours. The options are the server's labels with an em dash ("NSE — Equity (09:15-15:30)", "CRYPTO — 24/7").
5. **The status message is the most useful line on the index and is hidden today.** "Starts today at 17:00 IST", "Next: Tue at 09:20 IST", "Runs 24/7", "Manually stopped - click Start to resume", "NSE closed - Holiday" or the error text. Print it under the pill.
6. **"Scheduled" equals "Total".** The stat counts `is_scheduled`, which the host sets on every strategy (`PythonStrategyIndex.tsx:257`, `openalgo/blueprints/python_strategy.py:2267`). Draw the true figure (6 of 6), do not fake a smaller one.
7. **The Schedule link is not disabled while running.** `disabled` is passed to a Link (`PythonStrategyIndex.tsx:543`), which ignores it; the link opens the Schedule page's blocked state. Draw it enabled.
8. **Do not draw a parameters or environment-variable field on the upload form.** The guide and docs mention "custom parameters from the upload form", but the form has none and the env API is unused (section 8).
9. **The drop zone is click only.** Copy says "Click to select a Python file (.py)"; there is no drag handling. Do not draw a drag-over state.
10. **Edit guards.** Start and View Logs refuse while there are unsaved changes, with toasts (`EditPythonStrategy.tsx:142-145`, `:269-273`); Save is disabled with no changes, while saving and while running (`:386`).
11. **One primary per page** (0.3 rule 5) and the loss colour only on Stop, Delete and Clear All.

### 0.6 Shared sample context

Session 17 Dec 2026 (a Thursday), 14:35 IST. User "trader", avatar initial T (spec 7 says R; `agent.md` asked for one choice, open question 15). Indian broker `zerodha`; crypto broker `deltaexchange`. No real names, keys, IPs or account numbers anywhere.

---

## 1. /python (`PythonStrategyIndex.tsx`)

### 1.1 Who comes here and what they come to do

Traders who self-host Python scripts (the docs: "OpenAlgo hosts trusted Python trading strategies as separate subprocesses", `new-features/python-strategy-hosting.md`). They open this page every session to see which strategies are running, scheduled, paused or failed, and to start, stop or cancel one, open its logs, code or schedule, or add a new script. It is the control room for unattended automation, so status must read at a glance and the run control must be one tap away.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Add Strategy; Running, Scheduled, Total; Master Contract state with Check; every strategy row with status, status message, exchange, schedule, last started and stopped and all row actions; an error band under a failed row | Guide and Refresh may be quieter (outline); Export and Delete behind the row menu (as today) |
| 1024 x 768 | Same; about 11 rows | Current IST clock may move to the strip's end cell |
| 390 x 844 | Add Strategy; Running count; Master Contract state; the first two strategies with pill, status message and run control | Total and Scheduled (same strip, smaller); clock; Guide and Refresh as icon buttons; the rest of the list |

### 1.3 Inventory

Header (`:284-303`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:286` | "Python Strategies" |
| Description | `:287` | "Manage and run your Python trading scripts" |
| Guide | `:290-293` | outline, small, HelpCircle icon, "Guide", goes to /python/guide |
| Refresh | `:294-297` | outline, small, RefreshCw icon, "Refresh"; refetches with the full loading skeleton (no spinner state) |
| Add Strategy | `:298-301` | primary, Plus icon, "Add Strategy", goes to /python/new |

Stats (`:306-362`), four cards, each a label, a value and an icon

| Label | Value | Today's colour |
| --- | --- | --- |
| "Total" (`:311`) | count of strategies | text, FileCode icon |
| "Running" (`:322`) | count with status running | green value and Play icon |
| "Scheduled" (`:333`) | count with `is_scheduled` (equals Total in practice) | blue value and Calendar icon |
| "Master Contract" (`:344`) | badge "Ready" (default variant) or "Not Ready" (secondary) (`:345-347`); when not ready an outline small "Check" button (`:349-358`), disabled while checking | |

Clock line (`:365-368`): Clock icon, "Current IST: " + `toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })`, ticking every second. Prints "Current IST: 17/12/2026, 2:35:08 pm".

Strategy card (`:388-579`), one per strategy, in this order

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Status colour bar | `:390-392` | 4 px bar across the top in the status colour (dropped in v3) |
| Name | `:397` | strategy name, large, truncates |
| File name | `:398-400` | mono 12, truncates, e.g. `nifty_ema_20261210091502.py` (the server stores `{strategy_id}.py`, `python_strategy.py:2263`) |
| Status badge | `:403-415` | label from `STATUS_LABELS`: "Running", "Stopped", "Error", "Scheduled", "Paused", "Manual Stop" (`types/python-strategy.ts:134-141`); tooltip = `status_message` or the label |
| Row menu | `:416-440` | ghost icon button, aria "Strategy actions menu", MoreVertical; items "Export" (Download icon), separator, "Delete" (Trash2, red, disabled while running) |
| Schedule strip | `:447-464` | tinted blue box: Calendar icon, the window from `scheduleWindow` (`:55-61`): "09:15 - 15:30" (start - stop), "24/7" (CRYPTO, all 7 days, start 00:00, no stop), or "From 09:00, no stop time"; exchange chip at the right (10 px today, below the type floor); second line days from `formatScheduleDays` (`:234-241`): "Every day" (7), "Weekdays" (Mon to Fri), else three-letter names "Tue" or "Mon, Wed, Fri". No days stored reads as Weekdays (`:458-462`) |
| Error alert | `:467-482` | only when status is error and there is a message: destructive alert, AlertTriangle, the message, then a link button "Clear" |
| Timestamps | `:485-494` | two columns: "Last Started" and "Last Stopped", each `toLocaleString('en-IN', {day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'})` ("17 Dec, 09:20 am"), "-" when missing (`:243-251`) |
| Run control | `:498-534` | running: destructive "Stop" (Square icon), tooltip "Stop running strategy"; scheduled: orange outline "Cancel" (Square), tooltip "Cancel scheduled auto-start"; otherwise green "Start" (Play), tooltip "Start strategy". Full width of the row (`flex-1`), disabled while its request runs |
| Schedule | `:536-554` | blue outline, Pencil icon, "Schedule" (12 px), link to /python/:id/schedule; tooltip = the window, or "Edit schedule" when no start time. `disabled` while running has no effect on the link |
| Logs | `:556-565` | outline icon-only FileText, link to /python/:id/logs, tooltip "View logs" |
| Edit code | `:567-576` | outline icon-only FileCode, link to /python/:id/edit, tooltip "Edit code" |

Status message examples, exactly as the server builds them (`python_strategy.py:2877-2929`, `:3039-3046`): "Running"; "Manually stopped - click Start to resume"; "NSE closed - Holiday", "NSE closed - Saturday", "NSE closed - before session" or "NSE closed - after session" (paused, from the calendar, `python_strategy.py:1567-1604`); "Next: Tue at 09:20 IST" (today not a scheduled day; up to three days then "..."); "Starts today at 17:00 IST"; "Next scheduled day at 09:15 IST"; "Active window: 09:15 - 15:30 IST"; for no stop time "Starts today at 18:30 IST, no stop time", "Runs 24/7", "Active from 06:00 IST, no stop time"; for error the error text itself.

Dialog (`:585-603`)

| Title | Body | Buttons |
| --- | --- | --- |
| "Delete Strategy" | `Are you sure you want to delete "{name}"? This will remove the strategy file and all associated logs.` | "Cancel" (outline), "Delete Strategy" (destructive). Close icon present (`ui/dialog.tsx:42`, `showCloseButton = true`) |

Toasts (all category `pythonStrategy`)

| When | Success | Failure |
| --- | --- | --- |
| Page load fails (not on silent refresh) | | "Failed to load strategies" (`:83`) |
| Start | the server's message, else "Strategy {name} started" (`:129`). Real messages: "Strategy started with PID 48213 at 14:35:08 IST" (`python_strategy.py:973`); "Strategy scheduled to start. Today (Thu) is not in schedule. Will start next scheduled day (tue) at 09:20 IST." (`:2405`) | server message, else "Failed to start strategy" (`:132`, `:137-138`), e.g. "Strategy already running", "Master contract dependency not met: ..." |
| Stop or Cancel | server message, else "Strategy {name} stopped" (`:150`): "Strategy stopped at 14:35:08 IST" (`python_strategy.py:1121`), "Scheduled auto-start cancelled" (`:2475`) | server message, else "Failed to stop strategy" (`:153`, `:156`) |
| Clear (error) | "Error cleared" (`:167`) | server message, else "Failed to clear error" (`:170`, `:173`) |
| Delete | "Strategy deleted" (`:185`) | server message, else "Failed to delete strategy" (`:188`, `:191`) |
| Export (menu) | "Strategy exported" (`:210`) | "Failed to export strategy" (`:212`) |
| Check (master contract) | "Started {n} pending strategies" (`:222`) | server message, else "Failed to check contracts" (`:225`, `:228`) |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:260-279` | skeletons: header (h-8 w-48, h-10 w-32), four stat blocks (h-24), three card blocks (h-64). Also shown after every Start, Stop, Clear, Check and Refresh, because those refetch non-silently |
| Empty | `:371-384` | FileCode icon 48, "No Python Strategies", "Upload your first Python trading script to get started.", primary "Add Strategy" |
| Error | none | a failed load shows a toast and then the empty state, with zeros in the stats (open question 12) |

What updates live: a server-sent event stream `/python/api/events` triggers a silent refetch on every status event (`:97-113`); the clock ticks every second (`:94`). No Socket.IO on this page beyond the global order toasts from Layout.

### 1.4 Markets

The page handles crypto through the strategy's own exchange, not the broker type:

- `scheduleWindow` (`:55-61`) prints "24/7" when the exchange is `CRYPTO`, all seven days are set, the start is 00:00 and there is no stop time; a crypto strategy with a timed window prints "18:30 - 02:30" (windows may cross midnight, docs); a stop-less one that is not all-day prints "From 06:00, no stop time".
- The exchange chip reads `CRYPTO`; the days line reads "Every day".
- Status messages for 24/7 strategies: "Runs 24/7" (`python_strategy.py:2916-2917`).
- A crypto broker only ever offers CRYPTO (`python_strategy.py:2984-2990`), so every row on a `deltaexchange` board is CRYPTO.

What does not change: "Current IST:" stays (the host runs on IST); timestamps keep the en-IN format; no currency, quantity, product or digit grouping appears on this page. Words: "Exchange" stays the label (shared neutral word); CRYPTO is a mono tag. Draw a "Crypto broker" row of three boards.

### 1.5 Today's layout and what is wrong for a trader

- Header `flex-col sm:flex-row` (`:284`); stats `grid-cols-2 md:grid-cols-4` (`:306`); cards `md:grid-cols-2 lg:grid-cols-3` (`:386`): one card per row below 768, two to 1023, three from 1024.
- At 1440 x 900 the first card row starts near y 430 (navbar 56, two paddings 48, header 60, stats 100, clock 20, gaps) and a card is about 260 high, so only three strategies are visible; the fourth is below the fold.
- Status words and their context are separated: the badge is small and its message is hover-only, unreadable on a phone.
- Each card spends its height on a coloured schedule box and two timestamp lines; scanning six strategies means reading six boxes in a grid instead of one column.
- Colour carries no stable meaning: green Start and green Running, blue Schedule and blue Scheduled, orange Cancel and orange Manual Stop. In v3 those hues are profit, buy and sell.
- Logs and Edit code are unlabelled icons; on touch there is no tooltip.
- The 10 px exchange chip breaks the 12 px floor. The page flashes a full skeleton after every action.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56** (local, same anatomy as the books pages' band; surface, bottom hairline, 16 padding): description "Manage and run your Python trading scripts" (14 text2) at left; at right Guide (Button outline 32, `circle-question-mark`), Refresh (outline 32, `refresh-cw`), Add Strategy (primary 32, `plus`). Reason: the page's one primary sits at a fixed place.
2. **Summary strip 72** (local hairline cells holding `Stat` Ca26 size md, as `books-a.md` did for Positions): "Total" 6, "Running" 2, "Scheduled" 6 (values in ink: counts are not money); "Master Contract" cell with the dot and word ("Ready" profit dot, or "Not Ready" warning dot plus "Check" Button outline 24); last cell, right-aligned, "Current IST:" micro label with the ticking time in mono 14. Reason: `StatStrip` Ca30 cannot hold a button or a clock; one strip reads as one system readout.
3. **Strategy table** (local rows on the `DataTable` Ca2Z anatomy: header 32 on raised, micro labels text3, 1px grid separators, inset 16). Rows are 44 with two-line cells (14/20 over 12/16), because every cell has a second fact; Ca2Z draws one line per cell. Columns at 1168 of width:

| Column | Width | Align | Line 1 | Line 2 |
| --- | --- | --- | --- | --- |
| Strategy | flex (about 192) | left | name, 14 / 500, truncates | file name, mono 12 text3, truncates |
| Status | 224 | left | StatusPill (0.4) | status message, 12 text2, truncates with a tooltip on desktop |
| Exchange | 72 | left | `Tag` CaT neutral mono ("NFO", "CRYPTO") | |
| Schedule | 176 | left | window: mono 14 for "09:15 - 15:30" and "24/7"; sans 14 with mono time for "From 09:00, no stop time" | days, 12 text2 ("Weekdays", "Every day", "Tue") |
| Last Started | 128 | left | mono 12 "17 Dec, 09:20 am" | |
| Last Stopped | 128 | left | mono 12 | |
| (actions) | 248 | right | run control 24 at a fixed 80 width (Start, Stop or Cancel, 0.4); Schedule (outline 24, `pencil`, "Schedule"); IconButton 24 `file-text` (tooltip "View logs"); IconButton 24 `file-code` ("Edit code"); IconButton 24 `ellipsis-vertical` (aria "Strategy actions menu") opening `Menu` Ca1H: Export (`download`), separator, Delete (`trash-2`, destructive, disabled while running) | |

Header labels: "Last Started" and "Last Stopped" are the source's; "Strategy", "Status", "Exchange", "Schedule" are existing words used as headers (open question 2). The actions column has no header.

Error row: when a strategy is in error with a message, a band spans the row's full width directly under it (inset 16, 8 vertical padding): `InlineAlert` Ca14 tone loss with the message (wraps) and a "Clear" Button `link` 24 at its end. Reason: the failure stays attached to its strategy and can be cleared in place.

Fold: 56 + 72 + 32 = 160, leaving 664 for about 15 rows of 44. The six sample strategies and one error band fit with room.

Dialog: `Dialog` Ca15, width 400, closable, title "Delete Strategy", body text, footer "Cancel" (outline) and "Delete Strategy" (danger). Toasts: `Toast` Ca13 at the top right, offset under the top bar.

Loading: skeleton band, skeleton strip cells, then three skeleton rows of 44 with the table header drawn (the same layout as loaded, so the flash after each action is calm). Empty: `EmptyState` Ca17 under the table header, icon `file-code`, title "No Python Strategies", helper "Upload your first Python trading script to get started.", action "Add Strategy" (secondary, because the band already has the primary).

Tablet landscape 1024 x 768 (body 968 x 692): same stack. Table at 944: Strategy flex (about 192; the Exchange tag moves to line 1 after the name), Status 208, Schedule 160, one merged column 136 whose header carries two micro labels stacked "Last Started" over "Last Stopped" (header 40) and whose cell shows the two times on two lines, actions 248. Band actions 36. About 11 rows above the fold.

Tablet portrait 768 x 1024 (body 712 x 948) and phone 390 x 844 (body 390 x 644): the table becomes a list of strategy blocks (local), one per strategy, on 1px grid separators, 12 padding:

1. Line 1: name 14 / 500 (truncates) at left, StatusPill at right.
2. Line 2: status message 12 text2 (wraps to two lines on phone; nothing is hover-only).
3. Line 3: schedule window (mono 14) and days (12 text2) at left, Exchange tag at right.
4. Line 4: "Last Started" and "Last Stopped" as micro labels with their mono 12 values, side by side.
5. Error band (when present): InlineAlert loss with "Clear" as a 44 target.
6. Action row 44: run control (labelled, flexible, at least 96), Schedule (labelled, `pencil`, 96), then three IconButtons 44: `file-text` (aria "View logs"), `file-code` ("Edit code"), `ellipsis-vertical` ("Strategy actions menu"). Portrait tablet uses 36 for this row.

Phone page band (12 padding): description on one line; then a 44 row with Guide and Refresh as IconButtons 44 (aria "Guide", "Refresh") at left and Add Strategy (primary 44, labelled) at right. Summary: Running, Scheduled, Total as three cells on hairlines (Stat md), then a 44 row with the Master Contract dot and word plus Check (44) at left and "Current IST:" with the time at right. The Delete dialog stays a centred `Dialog` 358 wide with 44 buttons; the row menu opens as `Menu` with 44 rows.

### 1.7 Sample data

Indian broker `zerodha`. Stats: Total 6, Running 2, Scheduled 6, Master Contract Ready. Clock "Current IST: 17/12/2026, 2:35:08 pm".

| Name | File name | Exchange | Status | Status message | Window | Days | Last Started | Last Stopped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nifty EMA crossover | nifty_ema_20261210091502.py | NFO | Running | Running | 09:20 - 15:15 | Weekdays | 17 Dec, 09:20 am | 16 Dec, 03:15 pm |
| Reliance breakout | reliance_breakout_20261203101544.py | NSE | Running | Running | 09:15 - 15:30 | Weekdays | 17 Dec, 09:15 am | 16 Dec, 03:30 pm |
| Gold evening momentum | goldm_momentum_20261201180022.py | MCX | Scheduled | Starts today at 17:00 IST | 17:00 - 23:30 | Weekdays | 16 Dec, 05:00 pm | 16 Dec, 11:30 pm |
| Bank Nifty straddle | banknifty_straddle_20261128143010.py | NFO | Scheduled | Next: Tue at 09:20 IST | 09:20 - 15:20 | Tue | 15 Dec, 09:20 am | 15 Dec, 03:20 pm |
| SBIN mean reversion | sbin_mean_reversion_20261111094501.py | NSE | Manual Stop | Manually stopped - click Start to resume | 09:15 - 15:30 | Weekdays | 11 Dec, 09:15 am | 11 Dec, 11:42 am |
| Options scalper | options_scalper_20261215100330.py | NFO | Error | (the error text) | 09:15 - 15:30 | Weekdays | 16 Dec, 09:15 am | 16 Dec, 09:16 am |

Error band text for Options scalper: "Failed to restart: Strategy file is not readable. Run: chmod +r strategies/scripts/options_scalper_20261215100330.py" (built from `python_strategy.py:803` and `:3850`).

Run controls: Stop on the two running rows, Cancel on the two scheduled rows, Start on SBIN and Options scalper.

Crypto broker `deltaexchange` (row "Crypto broker"): Total 3, Running 1, Scheduled 3, Master Contract Ready.

| Name | File name | Exchange | Status | Status message | Window | Days | Last Started | Last Stopped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BTC perpetual trend | btc_perp_trend_20261205000012.py | CRYPTO | Running | Running | 24/7 | Every day | 14 Dec, 06:42 pm | 14 Dec, 06:40 pm |
| ETH range grid | eth_range_grid_20261209120005.py | CRYPTO | Scheduled | Starts today at 18:30 IST | 18:30 - 02:30 | Every day | 16 Dec, 06:30 pm | 17 Dec, 02:30 am |
| SOL breakout | sol_breakout_20261211083000.py | CRYPTO | Manual Stop | Manually stopped - click Start to resume | 24/7 | Every day | 12 Dec, 12:00 am | 15 Dec, 10:05 am |

State boards: Master Contract "Not Ready" with Check; Delete dialog for "Options scalper"; row menu open on SBIN (Delete enabled) and on a running row (Delete disabled); toasts "Strategy started with PID 48213 at 14:35:08 IST" (success) and "Strategy already running" (error); loading; empty.

---

## 2. /python/new (`NewPythonStrategy.tsx`)

### 2.1 Who comes here and what they come to do

A trader with a working `.py` script (written to the guide's pattern, or ported with the repo's python-strategy skill) uploads it, names it, picks the exchange whose calendar gates it, and sets when it runs. Scheduling is mandatory (docs: "Scheduling is required and all times are IST"). On a crypto broker they decide whether it runs 24/7.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Back link; Strategy Name; Python Script; Exchange with its helper; the Schedule block (switch, times, days); Cancel and Upload Strategy | Example Strategy Template (collapsed, as today) |
| 1024 x 768 | Same, two columns | Exchange helper's last lines; template |
| 390 x 844 | Requirement alert (one line), Strategy Name, Python Script, Exchange; Cancel and Upload Strategy pinned at the foot | Schedule block (scrolls under the pinned footer), template |

### 2.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:219-224` | ghost, ArrowLeft, "Back to Python Strategies", to /python |
| Title | `:228` | "Add Python Strategy" |
| Description | `:229-231` | "Upload a Python script to run as an automated trading strategy" |
| Requirement alert | `:235-241` | default alert, Info icon: "Your Python script should use the `openalgo` SDK. Install it with: `pip install openalgo`" (two inline code chips) |
| Card title | `:246-249` | Upload icon, "Upload Strategy" |
| Card description | `:250` | "Select your Python script file and give it a name" |
| Strategy Name | `:255-266` | label "Strategy Name"; text input `id="name"`; placeholder "My Trading Strategy"; helper "A descriptive name for your strategy"; errors under it in red (`:126-132`): "Strategy name is required", "Name must be between 3 and 50 characters", "Name can only contain letters, numbers, spaces, hyphens, and underscores". Auto-filled from the file name when empty (`:177-180`: `nifty_ema.py` gives "Nifty ema") |
| Python Script | `:269-306` | label "Python Script" (labels the hidden `<input type="file" id="file" accept=".py">`); a dashed box, click only. Empty: Upload icon, "Click to select a Python file (.py)", "Maximum file size: 1MB". Chosen: FileCode icon (green), file name, size "{n.nn} KB". Errors (`:134-138`): "Please select a Python file", "File must be a Python file (.py)". Toasts on pick (`:166`, `:172`): "Please select a Python file (.py)", "File size must be less than 1MB" |
| Exchange | `:309-330` | label "Exchange"; native `<select id="exchange">`; options are the server's labels (below); default NSE on an Indian broker, CRYPTO on a crypto broker (`:103-112`); helper (`:323-329`): "Drives the holiday calendar and effective trading window for this strategy. Each exchange has its own holiday list and per-date session timings (e.g. MCX may run a partial 17:00-23:55 session on a date when NSE/BSE are fully closed — the host follows whatever the calendar DB says, not a hardcoded "evening" rule). CRYPTO ignores holidays entirely." Picking an exchange pre-fills its session window and the days (Mon to Fri, or all seven for CRYPTO) (`:81-93`) |
| Schedule heading | `:334-337` | Clock icon, "Schedule" |
| Schedule helper | `:338-342` | Indian: "Configure when this strategy should run. All times are in IST." Crypto: "CRYPTO trades 24/7. Run the strategy around the clock, or limit it to set hours." |
| Run 24/7 row | `:344`, `RunAllDaySwitch.tsx:25-35` | CRYPTO only. Bordered row: label "Run 24/7" (`id="run_24x7"`), helper on: "The schedule never stops this strategy. It runs until you stop it, and if the script exits on its own it is started again at 00:00 IST." off: "The strategy runs only between the start and stop time below, on the days you pick."; Switch at the right. Default on (`:71`) |
| Start Time (IST) | `:350-362` | `type="time"`, `id="startTime"`, default 09:00 (`:67`); error "Start time is required" |
| Stop Time (IST) | `:363-373` | `type="time"`, `id="stopTime"`, default 16:00 (`:68`); errors "Stop time is required"; crypto only: "Stop time cannot be the same as the start time. To never stop, turn on Run 24/7." (`:147-151`) |
| Schedule Days | `:377-419` | label "Schedule Days"; seven toggle chips, each a small checkbox square and the full name "Monday" to "Sunday" (`types/python-strategy.ts:115-123`); default Mon to Fri; error "Select at least one day"; helper "Select the days when this strategy should run. Weekends can be enabled for special trading sessions." |
| Cancel | `:426-433` | outline, equal width, to /python |
| Upload Strategy | `:434-436` | primary submit, equal width; "Uploading..." and disabled while sending |
| Template | `:443-475` | collapsible card, closed by default: FileCode icon, "Example Strategy Template", right word "Show" / "Hide"; open: a `<pre>` of the 36-line example (`:16-52`) and outline small "Copy Template" |

With Run 24/7 on, the times and days are not rendered (`:347`). Times and days validate only when not 24/7 (`:141`).

Exchange options as the server labels them (`python_strategy.py:2963-3025`; windows from the market calendar, defaults `database/market_calendar_db.py:78-85`): Indian broker "NSE — Equity (09:15-15:30)", "BSE — Equity (09:15-15:30)", "NFO — NSE F&O (09:15-15:45)", "BFO — BSE F&O (09:15-15:45)", "CDS — NSE Currency (09:00-17:00)", "BCD — BSE Currency (09:00-17:00)", "MCX — Commodity (09:00-23:55)", "NCO — NSE Commodity (09:00-23:55)". Crypto broker: "CRYPTO — 24/7" alone. Until the list arrives the fallback shows the same codes without windows and includes CRYPTO (`types/python-strategy.ts:89-105`).

Toasts: "Please select a Python file (.py)"; "File size must be less than 1MB"; "Please fix the form errors" (`:188`); "Strategy uploaded with schedule" (`:203`, then to /python); the server's message or "Failed to upload strategy" (`:206`, `:209-210`); "Copied to clipboard" (category clipboard, `:467`).

States: no page loading state; "Uploading..." on the button; validation errors as red text under fields plus the toast. Nothing updates live; the exchange list is cached for 30 minutes (`hooks/useStrategyExchanges.ts:25`).

### 2.4 Markets

Handles crypto today, and this corrects the first assessment (which named only Schedule):

- `isCrypto` is the form's exchange equal to CRYPTO (`:74`). A crypto broker offers CRYPTO alone and the form moves onto it in the same commit as the list (`:103-112`).
- Picking CRYPTO sets all seven days and 00:00 to 23:59 (`:88-92`, `useStrategyExchanges.ts:38-40`); Run 24/7 starts on (`:71`).
- The schedule helper switches to the crypto sentence (`:339-341`); the Run 24/7 row appears (`:344`); times and days vanish while it is on (`:347`); the same-time refusal applies to crypto only (`:147-151`).
- Submitted 24/7: start 00:00, no stop, all days (`:196-198`).

Words: "Exchange", "Schedule", "Start Time (IST)", "Stop Time (IST)", "Run 24/7" are the source's and match `WORDS-BY-MARKET.md` (Strategy timing: Start time, Stop time for Indian; Run 24/7 switch for crypto). No currency or quantity on this page. IST stays. Draw a "Crypto broker" row: switch on (short form) and a second board with the switch off (times 00:00 and 23:59, all seven days).

### 2.5 Today's layout and what is wrong for a trader

- A 672 column (`max-w-2xl`, `:217`) centred in 1248: 576 px of the screen unused at 1440.
- One long stack: back link, title, alert, card (name, file, exchange with a five-line helper, schedule, footer), template. At 1440 x 900 the Upload Strategy button sits near y 1100, below the fold; the trader scrolls to submit.
- The dashed drop zone suggests drag and drop, which does not exist.
- Day chips use the primary fill when selected, the loudest colour on the page, for a secondary setting.
- Times stay two-up at every width; the only responsive change is the chips wrapping.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56**: back link (Button ghost 32, `arrow-left`, "Back to Python Strategies") at left, then the description (14 text2).
2. **One panel "Upload Strategy"** (`SectionPanel` Ca29, header 40, meta "Select your Python script file and give it a name", `upload` icon) whose body is two columns on a vertical hairline, 24 padding, 24 gap between fields. Reason: everything stays inside the source's one card, in the source's reading order (name, script, exchange, schedule), and the whole form fits above the fold.
   - Left column (flex, about 576): the requirement alert (`InlineAlert` Ca14 tone neutral, `info`, code chips in mono on raised); Strategy Name (`Field` Ca1O calm label, `Input` Ca1E 36, hint or error); Python Script (local drop target, below).
   - Right column (flex, about 576): Exchange (`Field` with `SelectTrigger` Ca1G 36 look on the native select, helper 12 text2 under it); hairline; "Schedule" sub-heading 14 / 600 with `clock` 16; schedule helper (14 text2); Run 24/7 row (crypto); Start Time (IST) and Stop Time (IST) side by side (`Input` 36 mono, `clock` glyph as suffix is not needed, the native picker draws its own); "Schedule Days" (local day chips, below) with helper and error.
   - Footer band 56 inside the panel, top hairline: "Cancel" (outline 36) and "Upload Strategy" (primary 36) at the right. Reason: the primary sits at the end of the form and above the fold; right-aligned like every dialog footer.
3. **Template panel** below: a 40 disclosure band "Example Strategy Template" with `file-code` 16 and "Show" (ghost 24) at the right. Opened, the body shows the code (mono 12/20 on raised, line numbers in text3, scroll inside) and "Copy Template" (outline 28). Reason: secondary help stays one click away without pushing the form down.

Local parts:

- **Drop target**: 96 high, raised fill, 1px solid `edge` outline, radius 6 (solid, not dashed: dashed lines mean Analyzer in v3, and the target is click only). Empty: `upload` 20 in text3, "Click to select a Python file (.py)" 14 text2, "Maximum file size: 1MB" 12 text3. Chosen: `file-code` 20 in text, file name mono 14 / 500, size mono 12 text2. Error: loss outline and the error line under it. Focus: accent ring.
- **Day chips**: 36 high (44 on phone), radius 6, 12 padding-x; a `Checkbox` Ca1L 16 and the day name 14. Unselected: surface with 1px `edge` outline; selected: pressed ground, checkbox checked (accent), text 500. Reason: the accent stays on the checkbox, the one place the spec allows it.
- **Run 24/7 row**: 1px `line` border, radius 6, 12 padding; label "Run 24/7" 14 / 500, helper 12 text2 under it; `Switch` Ca1K at the right, vertically centred. The whole row is the 44 target on touch.

Heights at 1440: band 56, panel header 40, body about 480 (right column is the taller), footer 56, template band 40: 672 of 824. Crypto with Run 24/7 on is about 200 shorter.

Tablet landscape 1024 x 768: the same two columns at about 460 each; day chips wrap 4 + 3; footer 36 buttons.

Tablet portrait 768 x 1024: one column in source order (alert, name, script, exchange, schedule), footer band pinned at the foot of the body (56, two buttons right-aligned, 36), template at the end.

Phone 390 x 844: one column, 12 padding, inputs 44, chips 44 (three per row: Monday to Sunday wrap into three rows), the Run 24/7 row 64 high. Footer pinned above the bottom bar: "Cancel" and "Upload Strategy" side by side, equal width, 44 (as today's equal pair). The requirement alert stays first but compact (one line with the two code chips wrapping).

### 2.7 Sample data

Indian board (filled, ready to submit): Strategy Name "Nifty EMA crossover"; file `nifty_ema.py`, "4.21 KB"; Exchange "NFO — NSE F&O (09:15-15:45)"; Start Time 09:15, Stop Time 15:45; days Monday to Friday selected.

Validation board: name empty ("Strategy name is required"), no file ("Please select a Python file"), no days ("Select at least one day"), toast "Please fix the form errors".

Crypto board (switch on): "BTC perpetual trend"; `btc_perp_trend.py`, "3.86 KB"; Exchange "CRYPTO — 24/7"; Run 24/7 on with its on helper; no times, no days. Crypto board (switch off): same, times 00:00 and 23:59, all seven days selected, off helper; a second state with Stop Time 00:00 shows the error "Stop time cannot be the same as the start time. To never stop, turn on Run 24/7."

Template open: the source's example verbatim (`:16-52`).

---

## 3. /python/:strategyId/edit (`EditPythonStrategy.tsx`)

### 3.1 Who comes here and what they come to do

A trader fixes or tunes a hosted script in the browser: edit, save, then start it, and jump to the logs to watch it. While the strategy runs the code is read only (docs: "Running strategies open read-only; stop before editing"), so the page doubles as a code viewer with Stop and View Logs.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Run control, View Logs, Export, Reset, Save; Saved or Unsaved Changes; the read-only notice when running; the editor with at least 30 lines | Keyboard Shortcuts band (foot of the body); file info line (one quiet band) |
| 1024 x 768 | Same; about 26 lines | Keyboard Shortcuts below the fold |
| 390 x 844 | Run control and Save; Unsaved Changes; the editor | View Logs, Export, Reset and fullscreen on a second action row; file info; shortcuts at the end |

### 3.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:338-343` | ghost, ArrowLeft, "Back to Python Strategies" |
| Title | `:348-351` | "Edit Strategy", or "View Strategy" plus a green "Running" badge while running |
| Sub line | `:352-355` | FileCode icon, "{name} • {file_name}" |
| Run control | `:234-262` | as on the index: "Start" (green, Play), "Stop" (destructive, Square) while running, "Cancel" (orange outline, Square) while scheduled; `title` tooltips "Start strategy", "Stop running strategy", "Cancel scheduled auto-start"; disabled while its request runs |
| View Logs | `:265-279` | outline small, ScrollText, "View Logs", link to logs; refused with unsaved changes |
| Fullscreen | `:360-362` | outline small, Maximize2, icon only, no label or tooltip |
| Export | `:363-378` | outline small, Download, "Export"; menu "Saved Version", "Current Content" |
| Reset | `:379-382` | outline small, RotateCcw, "Reset"; disabled without changes |
| Save | `:383-391` | primary small, Save icon, "Save" or "Saving..."; disabled without changes, while saving or while running; pulses while there are unsaved changes |
| Read-only notice | `:396-404` | only while running: alert, AlertTriangle, "This strategy is currently running. The editor is in read-only mode. Stop the strategy to make changes." |
| File info | `:407-427` | "File: {file_name}", then dot separators and "{n} lines" (when known), "{n.nn} KB", "Last modified: {toLocaleString()}" (browser locale) |
| Editor card title | `:433` | "Code Editor" |
| Editor hint | `:434-436` | "Ctrl+S to save • F11 for fullscreen • Tab to indent" |
| Editor | `:305-313`, `python-editor.tsx` | CodeMirror, Python, 600 high, line numbers, fold gutter, bracket matching, wrapping; placeholder "# Your Python strategy code here..."; dimmed to 75% and read only while running |
| Editor footer | `:316-331` | "Lines: {n} • Size: {n.nn} KB" (of the current text) at left; badge "Unsaved Changes" (yellow outline) or "Saved" (green outline) at right |
| Keyboard Shortcuts | `:443-463` | card "Keyboard Shortcuts": `Ctrl+S` Save, `Tab` Indent, `Shift+Tab` Unindent, `F11` Fullscreen |
| Fullscreen overlay | `:282-303` | fixed full viewport, 16 padding: strategy name (18 / 600) at left; run control, View Logs, minimise (Minimize2, icon only), Save at right; editor `calc(100vh - 140px)`; the same footer line |

Keys (`:114-132`): Ctrl or Cmd + S saves; F11 toggles fullscreen; Escape leaves it.

Toasts: "Failed to load strategy" (`:55`, then back to /python); "Strategy saved" (`:101`); server message or "Failed to save strategy" (`:103`, `:106`); "Changes discarded" (info, `:136`); "Save or discard changes before starting" (`:143`); server message or "Strategy started" (`:150`); server message or "Failed to start strategy" (`:152`, `:156-158`); server message or "Strategy stopped" (`:174`); server message or "Failed to stop strategy" (`:176`, `:180-183`); "Save or discard changes before opening the logs" (`:272`); "Strategy exported" (`:212`); "Failed to export strategy" (`:214`).

States: loading = three skeletons (h-8 w-32, h-12, h-600) (`:218-226`); load failure = toast and redirect. The status is read again after every Start or Stop, refused or not (`:162-165`, `:185-186`). Nothing streams.

Editor colours today (`python-editor.tsx:22-70`): keywords and booleans `#c084fc`, functions and properties `#38bdf8`, class names `#facc15`, strings `#34d399`, numbers `#fb923c`, None `#f87171`, comments grey italic, decorators `#f472b6`, built-ins `#22d3ee`; 13 px mono, 22 px lines, gutter at least 36.

### 3.4 Markets

No market branching on this page. The code is the trader's; no crypto row.

### 3.5 Today's layout and what is wrong for a trader

- Container full 1248; header `flex-col sm:flex-row` (`:346`); the six-control row has no wrap and overflows on a phone (`:357`); shortcuts `grid-cols-2 md:grid-cols-4` (`:448`).
- The editor is a fixed 600 box that starts near y 420 (more with the running notice), so its last 150 lines of height sit below a 900 fold, and the page scrolls around a scrolling editor.
- The Save button pulses for as long as anything is unsaved (motion that never stops).
- File info, editor hint, footer line and the shortcuts card repeat each other in four places.
- The fullscreen and minimise buttons have no accessible name.
- Syntax colours are a private hex palette, outside the tokens, and Analyze forces the Live dark editor.

### 3.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), every part full width, the editor takes all remaining height:

1. **Page band 56**: back link (ghost 32); `file-code` 16 and "{name} • {file_name}" (name 14 / 500, file mono 12 text2); StatusPill "Running" when running. At the right: run control (32, 0.4), "View Logs" (outline 32, `scroll-text`), fullscreen `IconButton` Ca1D 32 (`maximize-2`, tooltip and aria "Fullscreen", from the shortcut list; open question 14), "Export" (outline 32, `download`, chevron) opening `Menu` Ca1H with "Saved Version", "Current Content", "Reset" (outline 32; `rotate-ccw` is not in the curated icons, use `undo-2`), "Save" (primary 32, `save`; "Saving..." with a 16 spinner).
2. **Read-only band** (running only): `InlineAlert` Ca14 tone warning, full width, the source text. Height 48.
3. **File info band 32**: "File: ... • 128 lines • 4.21 KB • Last modified: ..." in 12 text2, figures mono.
4. **Editor panel**: `SectionPanel` Ca29 header 36 titled "Code Editor", meta at the right "Ctrl+S to save • F11 for fullscreen • Tab to indent" (12 text3). Body: the code area, local, matching the code area of `ScriptPanel` Ca3Z so code reads the same in /trading Scripts and here: gutter on raised with line numbers mono 12 text3, code Geist Mono 14/20, current line on raised, caret accent. Footer strip 28: "Lines: 128 • Size: 4.21 KB" mono 12 text2 at left; "Saved" or "Unsaved Changes" (0.4) at right.
5. **Shortcuts band 36**: micro label "Keyboard Shortcuts", then `Kbd` CaX "Ctrl+S" Save, "Tab" Indent, "Shift+Tab" Unindent, "F11" Fullscreen, 24 apart.

Heights: 56 + 32 + 36 + 28 + 36 = 188, so the code area is 636 high (31 lines at 20), 588 while running (with the 48 notice). Today the 600 box starts near y 420 at 1440 x 900, so its last 120 px fall below the fold.

Unsaved state: no pulse; the footer's "Unsaved Changes" tag and an enabled Save carry it (open question 6). Running state: code at full contrast on the raised ground instead of 75% opacity, so a running script stays readable (open question 7).

Syntax colours (proposal, open question 8): a calm token set. Keywords and booleans text 500; names text; functions and properties info; strings text2; numbers and None warning; comments text3; decorators text2; built-ins info. No profit, loss, buy or sell in code. In Analyzer the same roles on the Analyzer tokens.

Fullscreen board: the whole viewport (no rail, top bar or strip) on surface: a 56 band with the name (18 / 600) at left and run control, View Logs, minimise (IconButton `minimize-2`; the source gives it no name or tooltip, so its accessible name is open question 14), Save at right; code area fills; footer strip 28.

Tablet landscape 1024 x 768 (body 968 x 692): band actions at 36 may not fit with labels: keep labels on run control, View Logs and Save, and show Export and Reset as labelled outline 36 only if they fit, else Export keeps its label and Reset becomes an IconButton with tooltip "Reset". Code area about 520 (26 lines). Shortcuts band below the fold is acceptable.

Tablet portrait and phone: band in two rows. Row 1 (44): run control (flexible) and Save (primary 44). Row 2 (44): View Logs, Export, Reset as labelled 44 buttons and the fullscreen IconButton 44. The file info band wraps to two lines on phone. The code area fills the rest (about 430 on phone), wrapping lines as today. Shortcuts at the end.

### 3.7 Sample data

Main board, a stopped strategy with an edit in progress: "SBIN mean reversion" (Manual Stop, so the run control reads "Start"), title "Edit Strategy", sub "SBIN mean reversion • sbin_mean_reversion_20261111094501.py", file info "File: sbin_mean_reversion_20261111094501.py • 96 lines • 3.12 KB • Last modified: 17/12/2026, 2:21:47 pm", footer "Lines: 97 • Size: 3.19 KB" and "Unsaved Changes"; Reset and Save enabled. Code (first lines):

```
"""
SBIN mean reversion
Buys a close below the lower band and exits at the middle band.
"""

import os
import time

from openalgo import api

API_KEY = os.getenv("OPENALGO_API_KEY")
API_HOST = os.getenv("HOST_SERVER")
EXCHANGE = os.getenv("OPENALGO_STRATEGY_EXCHANGE", "NSE")

SYMBOL = "SBIN"
QUANTITY = 400
PRODUCT = "MIS"
LOOKBACK = 20
BAND_WIDTH = 2.0

client = api(api_key=API_KEY, host=API_HOST)


def bands(closes):
    mean = sum(closes) / len(closes)
    var = sum((c - mean) ** 2 for c in closes) / len(closes)
    std = var ** 0.5
    return mean - BAND_WIDTH * std, mean, mean + BAND_WIDTH * std


def main():
    print(f"[BOT] Symbol: {SYMBOL} on {EXCHANGE}")
    while True:
```

Running board: "Nifty EMA crossover", title "View Strategy" with the Running pill, run control "Stop", read-only notice, "Saved", Save and Reset disabled, file `nifty_ema_20261210091502.py`, 128 lines, 4.21 KB.

Toast specimens: "Save or discard changes before starting" (error), "Strategy saved" (success), "Changes discarded" (info).

---

## 4. /python/:strategyId/logs (`PythonStrategyLogs.tsx`)

### 4.1 Who comes here and what they come to do

A trader watches a running strategy's output live (signals, orders, errors) or reads an old run to find why it failed. The docs: "This section tracks data fetching, signal generation, and order execution. You can copy or download these logs for debugging." Logs are the strategy's only voice, so the reading area must be as large as possible.

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Auto-refresh, Refresh, Edit Code, Clear All; the file list; the viewer at full height with Copy, Download, Live and the lines, size and updated line | nothing |
| 1024 x 768 | Same, list 240 | nothing |
| 390 x 844 | The selected file and a way to switch; Live; the viewer; Auto-refresh and Refresh | Edit Code and Clear All on a second band row; Copy and Download as icon buttons; the file list in a sheet |

### 4.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:206-211` | "Back to Python Strategies" |
| Title, sub | `:216-217` | "Strategy Logs"; strategy name |
| Auto-refresh | `:220-229` | Checkbox `id="auto-refresh"` with label "Auto-refresh", on by default (`:45`) |
| Refresh | `:230-237` | outline small, RefreshCw, "Refresh": reloads the selected log with the spinner |
| Edit Code | `:238-243` | outline small, Code2, "Edit Code", link to edit |
| Clear All | `:244-253` | destructive small, Trash2, "Clear All"; disabled with no files or while running; `title` "Stop strategy first to clear logs" while running |
| Log Files card | `:259-304` | FileText, "Log Files"; description "{n} file(s)"; list 500 high, newest first; each file a button: name (`formatLogName`, `:178-185`: drops the first underscore part and `.log`), Clock line `toLocaleString('en-IN', {day, month short, hour, minute})`, HardDrive line "{n.nn} KB"; selected = primary fill; the first file is selected on load (`:59-61`) |
| Log Content card | `:307-370` | ScrollText, "Log Content"; at right, when content is loaded, "Copy" (outline, `title` "Copy log content") and "Download" (outline, `title` "Download log file"), then a pulsing green "Live" badge while running; description "{lines} lines • {n.nn} KB • Last updated: {toLocaleString()}" (lines printed raw, no grouping) |
| Viewer | `:359-363`, `log-viewer.tsx` | CodeMirror, read only, 500 high, line numbers, wrapping, 12 / 20 mono; follows the tail while running and Auto-refresh is on, unless the trader has scrolled up (`log-viewer.tsx:193-217`); level highlighting: ERROR red bold, WARNING amber, SUCCESS green, INFO blue, DEBUG grey, timestamps cyan (`:20-46`, `:64-77`); own ground `#111827` or `#f8fafc` |

Log file names on disk are `{strategy_id}_{YYYYmmdd_HHMMSS}_IST.log` (`python_strategy.py:825`), and the strategy id itself holds underscores, so the shown name keeps most of the id: `nifty_ema_20261210091502_20261217_092002_IST.log` shows as "ema_20261210091502_20261217_092002_IST". Every log starts with "=== Strategy Started at 2026-12-17 09:20:02 IST ===" and "=== Platform: Linux ===" (`:855-858`).

Dialog (`:374-392`)

| Title | Body | Buttons |
| --- | --- | --- |
| "Clear All Logs" | `Are you sure you want to clear all log files for "{name}"? This action cannot be undone.` | "Cancel" (outline), "Clear All Logs" (destructive; "Clearing..." and disabled while clearing). Close icon present |

Toasts: "Failed to load logs" (`:63`); "Failed to load log content" (`:92`, manual loads only); "Logs cleared" (`:138`); server message or "Failed to clear logs" (`:143`, `:146`), e.g. "Cannot clear logs while strategy is running. Please stop the strategy first."; "Log content copied to clipboard" (`:159`); "Failed to copy to clipboard" (`:161`). Download has no toast.

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading page | `:187-197` | skeleton title, then a 1 + 3 column pair of 600 high blocks |
| No files | `:268-269` | "No log files found" in the list card |
| Nothing selected | `:350-353` | "Select a log file to view its contents" |
| Loading content | `:354-357` | a 24 spinning RefreshCw |
| No content | `:364-367` | "No content available" |

What updates live: the selected log is re-read every 3 s while the strategy runs and Auto-refresh is on (`:118-127`), with no spinner; the viewer follows the tail. Clearing turns Auto-refresh off for the duration and back on after (`:133`, `:151`).

### 4.4 Markets

No market branching. Log text is whatever the script prints. No crypto row.

### 4.5 Today's layout and what is wrong for a trader

- `grid-cols-1 lg:grid-cols-4` (`:257`): from 1024 the list takes a quarter and the viewer three quarters; below 1024 the list (about 600 high) stacks above the viewer, which then starts below the fold on a portrait tablet and a phone.
- The viewer is a fixed 500 box at every size: on a 1440 x 900 screen it ends near y 850, wasting nothing but showing only 25 lines; on a 1920 x 1080 screen 200 px stay empty.
- The selected file is a solid primary block, the loudest thing on the page.
- "Live" is a pulsing green badge that reads like the Live mode.
- Four header controls in one row with no wrap on phones.

### 4.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56**: back link (ghost 32) and the strategy name (14 / 500) at left. At right: `Checkbox` Ca1L "Auto-refresh", "Refresh" (outline 32, `refresh-cw`), "Edit Code" (outline 32, `code`), "Clear All" (`danger-outline` 32, `trash-2`; the dialog's button is the filled `danger`, as the dock does for Cancel all and Close all).
2. **Body split on a vertical hairline**, both panels full height (768):
   - **Log Files** (`SectionPanel` Ca29, 320 wide, header 40, title "Log Files", count meta "3 file(s)"): rows 52, 16 padding-x: name mono 12 / 500 (320 fits the 38 characters of the sample name), then `clock` 16 with the date and `hard-drive` 16 with the size, mono 12 text2, side by side. Current file: pressed ground with the 2px accent rule at the left edge (the spec's current row). Hover raised. Reason: the list stays visible as an index of runs while the viewer gets the width.
   - **Log Content** (flex, about 880, header 40): title "Log Content" (`scroll-text`), meta "1284 lines • 86.40 KB • Last updated: 17/12/2026, 2:35:06 pm" (12 text2), actions "Copy" (outline 24, `copy`), "Download" (outline 24, `download`) and the Live feed tag (0.4) while running. Body: the viewer (local), 728 high (36 lines), gutter on raised with mono 12 line numbers in text3, text mono 12 / 20 on surface; level words: ERROR loss 500, WARNING warning, SUCCESS profit, INFO info, DEBUG text3; timestamps text2. Reason: the log reads at full screen height, three times today's visible span on a 1080 screen.

States inside the panels: "No log files found" as `EmptyState` Ca17 (icon `file-text`, title only) in the list; "Select a log file to view its contents" and "No content available" centred 14 text3 in the viewer; content loading as `Spinner` CaZ 24 centred. Dialog: `Dialog` Ca15 400, "Clear All Logs", footer "Cancel" (outline), "Clear All Logs" (danger, "Clearing..." loading).

Tablet landscape 1024 x 768: the same split, list 240 (names truncate with the end hidden), viewer about 704 x 652.

Tablet portrait 768 x 1024: the file list becomes a horizontal strip 72 high under the band: one 216 wide tile per file (name, date, size), current tile with the accent rule at its bottom edge, scrolling sideways; the viewer fills the rest (about 760). Band in two rows at 36.

Phone 390 x 844: band row 1 (44): Auto-refresh (checkbox with label, 44 target) and Refresh (IconButton 44); row 2 (44): "Edit Code" and "Clear All" labelled. Then a 56 row "Log Files" (micro label, "3 file(s)") showing the current file's name and date with a chevron; tapping opens a bottom sheet (local: overlay ground, radius 12 top corners, grab handle, rows 64) listing every file. Viewer header 44: Live tag, Copy and Download as IconButtons 44 (aria "Copy log content", "Download log file", the source's titles), meta line under it (12 text2, wraps). Viewer fills the rest (about 380).

### 4.7 Sample data

Strategy "Nifty EMA crossover", running, Auto-refresh on, Live tag shown, Clear All disabled (running, tooltip "Stop strategy first to clear logs").

| Shown name | Date | Size |
| --- | --- | --- |
| ema_20261210091502_20261217_092002_IST (current) | 17 Dec, 02:35 pm | 86.40 KB |
| ema_20261210091502_20261216_092001_IST | 16 Dec, 03:15 pm | 212.18 KB |
| ema_20261210091502_20261215_092003_IST | 15 Dec, 03:15 pm | 198.62 KB |

Meta: "1284 lines • 86.40 KB • Last updated: 17/12/2026, 2:35:06 pm". Viewer (the last lines, tail followed):

```
=== Strategy Started at 2026-12-17 09:20:02 IST ===
=== Platform: Linux ===

[BOT] Symbol: NIFTY29DEC26FUT on NFO
[BOT] Strategy: 2 EMA x 4 EMA
2026-12-17 09:20:04 INFO WebSocket connected, subscribed to NIFTY29DEC26FUT
2026-12-17 09:25:00 INFO No crossover, fast 25968.4 slow 25971.15
2026-12-17 10:40:00 INFO BUY signal: fast EMA crossed above slow EMA
2026-12-17 10:40:01 SUCCESS Order placed: BUY 150 NIFTY29DEC26FUT MARKET NRML
2026-12-17 10:40:01 INFO Stop loss 25990.0, target 26110.0
2026-12-17 11:02:10 ERROR History request failed, retrying in 5 s
2026-12-17 12:15:37 WARNING WebSocket reconnecting
2026-12-17 12:15:39 INFO WebSocket connected
2026-12-17 14:35:05 INFO LTP 26081.0, position BUY 150
```

State boards: no files ("No log files found" and "Select a log file to view its contents"); the Clear All Logs dialog for a stopped strategy ("SBIN mean reversion"); toast "Log content copied to clipboard".

---

## 5. /python/:strategyId/schedule (`SchedulePythonStrategy.tsx`, `RunAllDaySwitch.tsx`)

### 5.1 Who comes here and what they come to do

A trader changes when one strategy runs: its exchange calendar, start and stop times and days, or, on a crypto venue, whether it runs 24/7. Allowed only while the strategy is stopped (docs: "Edit it while stopped... the schedule cannot simply be disabled").

### 5.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Back link, strategy name; Exchange and helper; Run 24/7 (crypto); Start and Stop with the session hint; Days to Run with Weekdays, Weekend, Every Day; Cancel and Save Schedule | nothing |
| 1024 x 768 | Same | nothing |
| 390 x 844 | Exchange, Run 24/7 (crypto), Start and Stop, Save Schedule pinned | Exchange helper's last lines, day chips and quick select scroll under the pinned footer |

### 5.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:175-180` | "Back to Python Strategies" |
| Title, sub | `:184-185` | "Edit Schedule"; strategy name |
| Card title | `:191-194` | Calendar icon, "Schedule Settings" |
| Card description | `:195-197` | "Set when the strategy should automatically start and stop (IST)" |
| Exchange | `:202-225` | label "Exchange"; native `<select id="exchange">` with the broker's list, plus the strategy's saved exchange labelled by its bare code when the list lacks it (`:35-49`); picking CRYPTO turns Run 24/7 on (`:210`); picking another exchange does not change the times. Helper: crypto "CRYPTO trades 24/7. Run the strategy around the clock, or limit it to set hours."; otherwise "Drives holiday awareness for this strategy. Each exchange has its own holiday list and per-date session timings (e.g. on 14-Apr-2026 NSE/BSE are closed but MCX runs 17:00-23:55 per the calendar DB). SPECIAL_SESSION entries also override weekend rejects (e.g. Sunday Muhurat)." |
| Run 24/7 row | `:227` | CRYPTO only; the same component and copy as on /python/new; on when the saved crypto schedule has no stop time (`:68`) |
| Start Time (IST) | `:235-246` | label with Clock icon; `type="time"`, `id="start_time"`, `required` |
| Stop Time (IST) | `:248-258` | same, `id="stop_time"`, `required` |
| Session hint | `:261-267` | not on CRYPTO, and only when the window is known: "{exchange} trades {start} - {stop} IST today. The strategy is stopped at whichever comes first, your stop time or the session close." |
| Days to Run | `:271-308` | label "Days to Run"; the seven chips (full day names, medium weight) |
| Quick select | `:311-338` | outline small "Weekdays" (Mon to Fri), "Weekend" (Sat, Sun), "Every Day" (all seven) |
| Cancel | `:344-351` | outline, equal width, to /python |
| Save Schedule | `:352-354` | primary submit, "Saving..." while saving |

Defaults before the strategy loads: NSE, 09:15, 15:30, Mon to Fri, 24/7 off (`:22-26`). With Run 24/7 on, times, hint, days and quick select are not rendered (`:230`).

Validation is by toast, not inline (`:93-114`): "Please select at least one day", "Start time is required", "Stop time is required", crypto only "Stop time cannot be the same as the start time. To never stop, turn on Run 24/7." The `required` inputs also trigger the browser's own empty-field bubble.

Toasts: "Failed to load strategy" (`:71`, then to /python); "Schedule saved successfully" (`:126`, then to /python); server message or "Failed to save schedule" (`:129`, `:132`), e.g. "Cannot modify schedule while strategy is running. Please stop the strategy first." (`python_strategy.py:2496`).

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:138-146` | skeletons h-8 w-32, h-12, h-64 |
| Running | `:152-170` | only the back link and a card: "Cannot modify schedule while strategy is running. Please stop the strategy first." (no title or sub) |
| Not found | `:148-150` | renders nothing (after the load-failure toast and redirect) |

Nothing updates live.

### 5.4 Markets

Handles crypto today:

- `isCrypto` from the form's exchange (`:29-30`); the crypto helper (`:221-222`); the Run 24/7 row (`:227`); 24/7 read from a crypto schedule saved without a stop time (`:68`); moving to CRYPTO turns it on (`:210`); the session hint is hidden for CRYPTO (`:261`); the same-time refusal is crypto only (`:107-113`); saved 24/7 sends start 00:00, no stop, all days (`:119-121`).
- A crypto schedule saved as 00:00 to 23:59 keeps its times and shows the switch off until the trader turns it on (test `Schedule24x7.test.tsx:139-156`).

Words as in 2.4. IST stays ("(IST)" in the description and labels). Draw a "Crypto broker" row: switch on, and switch off with the times shown.

### 5.5 Today's layout and what is wrong for a trader

- A 672 column (`max-w-2xl`, `:173`); times two-up at every width; chips wrap; no responsive classes.
- At 1440 the Save Schedule button sits near the fold (about y 830); half the screen width is empty.
- The session hint, the one line that tells the trader the exchange will cut the strategy short, is small grey text under the times.
- The running state drops the page title, so the trader sees a lone sentence.

### 5.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56**: back link (ghost 32) and the strategy name (14 / 500).
2. **Panel "Schedule Settings"** (`SectionPanel` Ca29, header 40, `calendar` icon, meta "Set when the strategy should automatically start and stop (IST)"), body 24 padding, laid across the width in two rows. Reason: four controls and a chip row fit on one screen at a glance; no narrow column.
   - Row 1, three columns of about 368 on 24 gaps: Exchange (`Field` with the SelectTrigger look, helper under it); Start Time (IST) and Stop Time (IST) (`Field` calm label with `clock` 16, `Input` 36 mono). Under the two time fields, spanning both: the session hint as `InlineAlert` tone info (reason: it can stop the strategy early, so it should not read as fine print).
   - Crypto: Row 1 is Exchange and, spanning the two time columns, the Run 24/7 row; with the switch off, Start and Stop sit in a row under the switch.
   - Row 2, full width: "Days to Run" (micro label), the seven day chips in one line (about 112 each), then at the right end the quick select "Weekdays", "Weekend", "Every Day" (outline 28). With Run 24/7 on, Row 2 is not drawn.
   - Footer band 56, top hairline: "Cancel" (outline 36) and "Save Schedule" (primary 36) at the right.

Height: 56 + 40 + about 300 + 56: everything sits in the top 460 of 824.

Use one local schedule block for /python/new and this page, with switches for what differs: label "Schedule Days" (new) or "Days to Run" (schedule); clock icons in the time labels (schedule only); session hint and quick select (schedule only); inline errors (new) or toasts (schedule). Never merge the labels.

Running state: the band with the back link, then `InlineAlert` Ca14 tone warning with the source text, full width. No form.

Tablet landscape 1024 x 768: the same two rows; Row 1 columns about 296; day chips wrap to 4 + 3 with the quick select on its own line.

Tablet portrait and phone: one column: Exchange, helper, (Run 24/7), Start and Stop side by side (as today), hint, "Days to Run" chips (44 on phone, three per row), quick select as three equal 44 buttons in one row. Footer pinned above the bottom bar: "Cancel" and "Save Schedule", equal width, 44.

### 5.7 Sample data

Indian board: "Gold evening momentum" (Scheduled, so editable). Exchange "MCX — Commodity (09:00-23:55)"; Start 17:00; Stop 23:30; hint "MCX trades 09:00 - 23:55 IST today. The strategy is stopped at whichever comes first, your stop time or the session close."; days Monday to Friday selected.

Crypto board, switch on: "SOL breakout" (Manual Stop, saved 24/7). Exchange "CRYPTO — 24/7"; Run 24/7 on with the on helper. Crypto board, switch off: "ETH range grid": Start 18:30, Stop 02:30, all seven days selected, no hint (CRYPTO).

Running board: "Nifty EMA crossover": "Cannot modify schedule while strategy is running. Please stop the strategy first."

Toast specimen: "Schedule saved successfully".

---

## 6. /python/guide (`PythonStrategyGuide.tsx`)

### 6.1 Who comes here and what they come to do

A trader setting up their first hosted strategy, or one whose strategy did not start, reads how the host works: environment variables, exchange-aware scheduling, statuses, limits and troubleshooting, and copies code (the docs send them here: "Use the Python Strategy Guide link within the app for updated code snippets and recommended patterns").

### 6.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back link and intro; Quick Start (five steps); How It Works; Environment Variables (first table) | everything else, in two columns |
| 1024 x 768 | Intro, Quick Start, start of Environment Variables | the rest |
| 390 x 844 | Intro, Quick Start steps 1 to 3 | the rest, in source order |

### 6.3 Inventory

Static copy; draw it verbatim from the lines given. Headings and structured parts:

| Block | Source | Exact headings and parts |
| --- | --- | --- |
| Back link | `:297-299` | "← Back to Python Strategies" (an arrow character in the text) |
| Title, intro | `:303-311` | "Python Strategy Guide"; "Self-host automated trading strategies inside OpenAlgo. Each strategy runs as an isolated subprocess with its own process, memory, and log file — managed through the /python dashboard." (/python is a link) |
| Quick Start | `:315-399` | "Quick Start", description "Get your first strategy running in 5 minutes"; five numbered steps (round number badge, title, line): 1 "Install OpenAlgo SDK" with code chip `pip install openalgo` and ghost "Copy"; 2 "Get your API Key" "Go to API Key page and copy your OpenAlgo API key" (link /apikey); 3 "Write your strategy" (`:362-364`); 4 "Upload and configure" (`:375-380`, link /python, bold "Add Strategy"); 5 "Start or schedule" (`:391-393`, bold "Start") |
| How It Works | `:402-447` | description "Process isolation, environment injection, and exchange-aware scheduling"; four tiles: "Process Isolation", "Environment Injection", "Exchange-Aware Calendar", "Logging" |
| Environment Variables | `:450-602` | description "Variables available inside your strategy script"; "Injected by the Platform" with "These are set directly on each strategy subprocess by the /python runner:" and a table Variable, Description: `OPENALGO_API_KEY`, `STRATEGY_ID`, `STRATEGY_NAME`, `OPENALGO_STRATEGY_EXCHANGE`, `OPENALGO_HOST`; "Inherited from .env" with its line and a table: `HOST_SERVER`, `WEBSOCKET_URL`, `WEBSOCKET_HOST`, `WEBSOCKET_PORT`, `FLASK_HOST_IP` / `FLASK_PORT`; "Recommended Pattern in Scripts" code block (`:267-284`) with "Copy"; alert titled "Reading OPENALGO_STRATEGY_EXCHANGE is strongly recommended" |
| Exchange-Aware Scheduling | `:605-758` | description "Each strategy's exchange drives which holiday calendar the host uses"; three bullets; "Supported Exchanges": one tile per exchange from the broker's list (`:637-644`), e.g. "NSE — Equity (09:15-15:30)", crypto "CRYPTO (24/7) (no holidays)"; footnote (`:646-651`); "Schedule Intersection Rule" with an "Example:" box; "Worked Examples" table Scenario, Exchange, Strategy Behavior (two dates, three rows each, the date cell spans three rows); "How the Host Gates Strategies" three tiles ("1. Cron job", "2. Daily check (00:01 IST)", "3. Per-minute enforcer"); box "Smart Defaults When Uploading" (primary tint) |
| Sample Strategy | `:761-785` | "Sample Strategy: EMA Crossover", description (`:765-767`); code block (`:15-265`), max 512 high, scrolls; "Copy" at its top right |
| FAQ | `:788-1310` | "Frequently Asked Questions"; accordion, one open at a time, all closed at first: "How do I see my strategy logs?", "How does scheduling work?", "What do the status indicators mean?", "How does Start and Stop work?", "What about special trading sessions (Muhurat, Budget Day)?", "Why does my strategy need master contracts?", "Are there resource limits?", "What happens if I restart OpenAlgo?", "I upgraded to exchange-aware /python. What do I need to do?", "Best practices for writing strategies", "How do I add new libraries like TA-Lib, pandas-ta, etc.?", "Troubleshooting common issues". Inner parts: five status badges with lines (`:875-905`); Start (green), Stop (red), Cancel (orange) tinted boxes and a "Use Cases" box (`:913-963`); alerts "Holiday & Weekend Protection", "Manual Stop Persists", "TA-Lib Installation Note"; table Resource, Default Limit, Override (.env) with seven rows (`:1040-1093`) |
| SDK Quick Reference | `:1313-1372` | "OpenAlgo SDK Quick Reference"; seven tiles (label and code line): "Initialize Client", "Place Order", "Historical Data", "WebSocket (LTP)", "Get Quotes", "Order Status", "Positions / Holdings"; "For complete SDK documentation, visit: docs.openalgo.in" (external link) |
| Directory Structure | `:1375-1396` | a `<pre>` tree |

Toast: "Copied to clipboard" (category clipboard, `:288`) for every Copy. No loading or error state; the exchange tiles fill from the cached list.

### 6.4 Markets

Only the Supported Exchanges tiles change, as data: a crypto broker lists one tile, "CRYPTO (24/7) (no holidays)" (`:637-644`). The rest is static copy that names NSE, MCX and CRYPTO. No crypto row of boards; draw the crypto tile as a small specimen on a state board.

### 6.5 Today's layout and what is wrong for a trader

- An 896 column (`max-w-4xl`, `:295`) of ten stacked cards, about 9,000 px tall when the accordion is closed; exchange tiles `grid-cols-1 sm:grid-cols-2` (`:636`); tables plain HTML with sideways scroll.
- Code and prose alternate, so a trader looking for the environment variables or the sample scrolls past the scheduling essay.
- The status badges in the FAQ use the old palette colours.

### 6.6 Proposed v3 layout

Desktop 1440 x 900: page band 56 with the back link (Button ghost 32 with `arrow-left`, text "Back to Python Strategies"; the arrow character becomes the icon). Body in two columns on a vertical hairline, scrolling together:

- Left (flex, about 664): intro (16 / 24), Quick Start, How It Works, Exchange-Aware Scheduling, Frequently Asked Questions.
- Right (512): Environment Variables, Sample Strategy: EMA Crossover, OpenAlgo SDK Quick Reference, Directory Structure.

Reason: prose on the left, things to copy on the right, so code is always one glance away (open question 17: order change).

Each block is a `SectionPanel` Ca29 (header 40 with the card title; the card description as meta or a first line in 14 text2), 24 padding, 48 between blocks. Parts: steps as local rows (number in a 24 round raised badge, mono 12; title 14 / 500; line 14 text2; code chip mono 14 on raised with "Copy" ghost 24); tiles as raised boxes radius 6, 12 padding; tables local on the DataTable anatomy, variable names mono (descriptions wrap, so rows grow); code blocks mono 12 / 20 on raised, radius 6, "Copy" outline 24 at the top right; FAQ accordion local, 44 trigger rows with `chevron-down`, open item on raised; status lines use the same StatusPills as the index (0.4); the Start, Stop and Cancel boxes are neutral raised boxes whose titles keep their words, the Stop title in loss (destructive), none in green or orange; "Smart Defaults When Uploading" as `InlineAlert` tone info; other alerts `InlineAlert` neutral with title.

Tablet landscape: the same two columns (about 520 and 448). Tablet portrait and phone: one column in source order. Phone: code blocks scroll sideways inside their box (12 / 20); the Variable and Description tables keep two columns (variable 152, mono 12); the Worked Examples table becomes three groups (one per date), each a heading row and three "Exchange: behaviour" rows; the resource table keeps three columns at 12.

### 6.7 Sample data

The page is copy. Supported Exchanges on the Indian board: eight tiles, each the code in bold followed by the same text as its option label in 2.3 ("**NSE** — Equity (09:15-15:30)", "**NFO** — NSE F&O (09:15-15:45)", "**MCX** — Commodity (09:00-23:55)" and so on); crypto specimen "CRYPTO (24/7) (no holidays)". FAQ board: "What do the status indicators mean?" open.

---

## 7. Board plan

Three looks per board (Live dark, Live light, Analyzer), left to right, 120 apart (spec section 8).

| Device | Main boards | Crypto broker row | State boards |
| --- | --- | --- | --- |
| Desktop 1440 x 900 (PaA) | Python Strategies; Add Python Strategy (filled); Edit Strategy (unsaved); Edit Strategy, running (View Strategy); Strategy Logs (running); Edit Schedule (MCX); Python Strategy Guide (top) | Python Strategies (3 CRYPTO rows); Add Python Strategy, Run 24/7 on; Add Python Strategy, Run 24/7 off; Edit Schedule, on; Edit Schedule, off | Index: loading, empty, Delete Strategy dialog, row menu open, Master Contract Not Ready, Start toast. New: validation errors, template open. Edit: fullscreen, Export menu open. Logs: no files, Clear All Logs dialog. Schedule: running blocked, loading. Guide: FAQ open with the crypto exchange tile specimen |
| Tablet 1024 x 768 (PaG), plus 768 x 1024 for index, edit and logs | each main board | index, new (on), schedule (on) | Delete dialog, Clear dialog |
| Phone 390 x 844 (PaM) | each main board | index, new (on), schedule (on) | logs file sheet open, Delete dialog, validation errors |

---

## 8. Docs against code (the code wins; noted for the owner)

1. The guide (Quick Start step 4, `:379-380`; How It Works, `:426`) and the env-var snippet (`:283`) speak of "custom parameters from the upload form"; the form has no such field and `getEnvVariables` / `saveEnvVariables` (`api/python-strategy.ts`) are not used by any page. Not drawn.
2. The guide's smart defaults (`:752-754`: "CRYPTO auto-selects all 7 days and 00:00–23:59", "equity exchanges default to 09:15–15:30") and the scheduling FAQ ("CRYPTO arb: 00:00–23:59") predate Run 24/7, which now saves no stop time; and on an Indian broker the new form opens at 09:00 to 16:00 (NSE is the default, so its window is not applied; test `Schedule24x7.test.tsx:227-232`). Copy drawn verbatim.
3. The guide's FAQ (`:803`, `:812-813`) says "Click the Logs button on your strategy card" and prints the placeholders "{STRATEGY_LOG_MAX_FILES}", "{STRATEGY_LOG_MAX_SIZE_MB}", "{STRATEGY_LOG_RETENTION_DAYS}" literally. Drawn verbatim.
4. The docs say "Click View Logs"; the index control is an icon with tooltip "View logs"; the edit page's button reads "View Logs".
5. The guide's status list has five statuses; `STATUS_LABELS` has six ("Stopped" too), though the API never sends "stopped".

## 9. Open questions for the owner

1. Table rows instead of cards on desktop and tablet landscape (cards become blocks on portrait and phone). The guide and docs still say "strategy card".
2. Column headers "Strategy", "Status", "Exchange", "Schedule" are existing words used as new headers.
3. The status message printed under the pill instead of only in a tooltip.
4. Status tones: Running profit dot, Scheduled info, Paused warning, Manual Stop and Stopped grey (was orange and grey), Error loss; colour bar dropped.
5. Start as secondary (was green), Stop as danger-outline (was filled), Cancel and Schedule as neutral outline (were orange and blue), Clear All as danger-outline in the band.
6. Save's endless pulse replaced by the "Unsaved Changes" tag.
7. Running editor at full contrast on the raised ground instead of 75% opacity.
8. Syntax and log-level colours mapped to tokens (3.6, 4.6) instead of the private hex sets.
9. Em and en dashes in server labels ("NSE — Equity (09:15-15:30)") and the guide copy, against the spec's no-dash rule. Drawn verbatim.
10. Missing timestamps: the source prints "-", the spec says "--".
11. "Scheduled" always equals "Total" (it counts `is_scheduled`, set on every strategy).
12. A failed list load shows a toast and then "No Python Strategies" with zero counts, which reads as "you have none" (a fail-closed concern). Behaviour, not changed by the reskin; no error state drawn.
13. The Schedule link stays active while running and lands on the blocked state.
14. Accessible names for the icon-only fullscreen and minimise buttons ("Fullscreen" from the shortcut list; the minimise button has no word in the source).
15. Avatar initial T (user "trader") or the spec's R.
16. Breadcrumb in the shell (Ca6A has none); otherwise the band's back link carries the way back.
17. Guide in two columns (prose left, code right) changes the reading order.
18. Drop zone outline solid instead of dashed.
19. Nothing on these pages shows Live or Analyze near Start; the docs ask the trader to check the badge before a live run. Only the shell shows it. Nothing added.
20. Global readiness, not part of the reskin: IST is hard-coded throughout ("Current IST:", "(IST)" labels, "00:00 IST", status messages, en-IN dates). The host schedules in IST, so the boards draw IST.
