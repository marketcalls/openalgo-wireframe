# Brief: Strategy module (Strategies, New strategy, Strategy detail, Edit strategy)

Design brief for the four routes of the strategy module in the Automate family (Paper pages PaA desktop, PaG tablet, PaM phone; links in `design files/openalgo-v3-design-links.md`). It was written from the source; nothing was run. No boards and no registry file exist for this module yet. Section 6 lists what to check once the boards are drawn.

Read for this brief:
- `DESIGN-SPEC.md` (sections 0 to 9, 7, 7.1, 7.2) and `WORDS-BY-MARKET.md`.
- Every file in `registry/`, in particular `shell.json`, `data.json`, `controls.json`, `feedback.json` and `pages-books-a.json`.
- From `recon/`:
  - `pages-strategies-agent.md`: the strategy module section and the shared patterns.
  - `shell-and-routes.md`: route rows 71 to 74 and the navigation.
  - `behaviour-contracts.md`: the strategy socket events and the tests.
- The brief `briefs/books-a.md`, used as the format model.
- Docs:
  - `openalgo/docs/prompt/strategy_rms_documentation.md`: risk core, points or percent, combined MTM, daily loss limit, the two kinds, signal semantics, scheduler, "not built yet".
  - `openalgo-docs/new-features/strategy-rms-engine.md`
  - `openalgo-docs/strategy-management.md`
- The source below, plus:
  - `types/strategy_module.ts`
  - `api/strategy_module.ts`
  - the page tests `pages/strategy/List.test.tsx`, `Detail.test.tsx` and `strategy_module.test.ts`
  - on the backend: `openalgo/blueprints/strategy_module.py`, `openalgo/services/strategy_module/` (engine, views, order_dispatch, symbol_resolver, state) and `openalgo/database/strategy_module_db.py`

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it renders |
| --- | --- | --- |
| /strategy | `pages/strategy/List.tsx` (255 lines) | `ui/card`, `ui/table`, `ui/badge`, `ui/dialog`; `useStrategyListPnl` (`api/strategy_module.ts:1125`) |
| /strategy/new | `pages/strategy/Wizard.tsx` (2058 lines), `StrategyWizard` | `ui/card`, `ui/input`, `ui/label`, native `select`, `ui/checkbox`, `ui/dialog`, `ui/separator`; contract searches from `api/strategy_module.ts` |
| /strategy/:id | `pages/strategy/Detail.tsx` (3069 lines) | `ui/tabs`, `ui/card`, `ui/table`, `ui/badge`, `ui/dialog`; `useStrategyLive` and `useBrokerBook` (`api/strategy_module.ts`) |
| /strategy/:id/edit | `pages/strategy/Edit.tsx` (66 lines) | `StrategyWizard` with `editing` |

All four routes share these:
- `components/layout/Layout.tsx`, the frame.
- `utils/toast.ts`. No toast in this module passes a category, so every toast shows while toasts are on.
- `types/strategy_module.ts:1210-1265`, the formatters `formatIst`, `formatListPnl`, `formatPnl`, `formatLivePnl`, `formatPrice`, `formatDuration` and `pnlToneClass`.

---

## 0. Frame, devices and rules for the whole module

### 0.1 Frame today

- Layout:
  - Every route sits inside Layout's `container mx-auto px-4 py-6 pb-24 md:pb-6`. At 1440 that is a centred 1248 column with 96 empty on each side.
  - Each page is a bare `space-y-6` stack of shadcn cards. Header, cards and tables are separated by 24 gaps.
- Navigation:
  - The navbar tab is "Strategies" (`config/navigation.ts:53`, `collapseBelow: 'xl'`). From 768 to 1279 it sits in "More", and it joins the bar from 1280.
  - On phones it is in the hamburger sheet (Trading, Agent, Platforms, Strategies, Logs, Tools), not in the bottom nav.
  - `isActiveRoute` is an exact match, so on `/strategy/new`, `/strategy/:id` and `/strategy/:id/edit` no tab is highlighted.
- Responsive classes: only `sm:` breakpoints, apart from three `lg:grid-cols-5` in History. Tables keep every column at every width and scroll sideways in `overflow-x-auto`. There is no phone layout.
- Colour: about 39 hard-coded palette classes (Detail 28, Wizard 11): green-600, red-600, amber-600, blue-600, and amber tints for notes.
- Navigation is not filtered by broker, so the item shows for a crypto broker too (section 0.4).

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48, status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Panels are padded 16 on desktop and 12 on tablet and phone. Touch targets are 44 below 768. On tablets, page actions are 36 and table row actions 24.

Shell:
- `AppShell` (Ca39) with `current: 'strategy'` on all four routes; the rail key is `strategy`, in the Automate group.
- On phones, `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33) with `current: 'menu'`, because Strategies is not among the five bottom tabs. `PhoneMenuSheet` (Ca34) lists it.
- Use AppShell itself, not `BooksShell` (Ca6A), which belongs to the books family.
- AppShell takes no broker or avatar initial. Draw `zerodha` and T only if the AppShell owner adds those props. Otherwise accept the defaults, as the shell registry notes.

Top bar title and breadcrumb (`TopBar` Ca2I `title`, `breadcrumb`):

| Route | Title | Breadcrumb |
| --- | --- | --- |
| /strategy | "Strategies" | none |
| /strategy/new | "New strategy" | "Strategies" |
| /strategy/:id | the strategy name, e.g. "NIFTY iron condor" | "Strategies" |
| /strategy/:id/edit | `Edit "{name}"` | "Strategies / {name}" |

These are the page's own h1 strings (`List.tsx:88`, `Wizard.tsx:1467`, `Detail.tsx:2720`). The rail keeps its label "Strategies".

### 0.3 Rules that hold on all four routes

1. **Behaviour stays.** Everything listed below stays exactly as it is.
   - The Socket.IO strategy room:
     - events `strategy_subscribe`, `strategy_unsubscribe`, `strategy_snapshot`, `strategy_delta`, `strategy_event`, `strategy_order_update`, `strategy_run_update`, `strategy_terminal`;
     - the live states live, connecting, polling, error, idle;
     - polling every 5 s when the socket is down (`LIVE_POLL_MS`, `api/strategy_module.ts:74`), stale after 20 s (`:84`), and a safety refetch every 15 s while running (`:91`, `Detail.tsx:2552-2576`).
   - The list refetches every 30 s (`List.tsx:66`) and reads checkpoint P&L for running rows (`api/strategy_module.ts:1125`). Broker books refetch every 5 s while their tab is open and the run is active (`:273`).
   - The confirms stay as they are. Rotate token and Disable LIVE have none today: do not add one. Close leg has none: do not add one.
2. **Tests pin structure and text.** These must keep working, so they constrain the skin:
   - `closest('tr')`: list rows, legs, positions, orders and trades stay real table rows wherever a table is drawn (`List.test.tsx:112`; `Detail.test.tsx:473`, `:744`, `:778`, `:864`, `:921`, `:962`, `:1009`, `:1195`, `:1240`).
   - `closest('[data-slot="card"]')` around "Live P&L" (`Detail.test.tsx:593`) and `closest('[data-slot="card-header"]')` around "Strategy positions" (`:807`, `:871`). A SectionPanel that replaces these cards must carry the same slots at implementation.
   - Each stat's label and value share one parent (`:595-616`, `:713`). "Peak: +513.00", "Trough: -355.50" and "Stopped: 31 Aug 2026, 09:45:29 IST" are read as text with the space after the colon (`:604-606`).
   - Only one "Unrealized" label is on screen at a time (`:614` reads it on the Positions tab). **So the Live P&L figures cannot move above the tabs.** They stay inside the Live tab.
   - Tab names "Positions", "Orders", "Trades" and "Risk" (`:610`, `:634`, `:687`).
   - Button names "KILL SWITCH", "KILL", "Cancel", "Stop & Close Positions", "Stop & close positions", "Close leg", "Start run" and "Start sandbox" (`:1279-1402`).
   - **No button may be named "Close All" or "Stop"** (`:1282-1283`).
   - Toast strings (`:1322`, `:1345`, `:1363`, `:1379`, `:1407`):
     - "Webhook locked; exit fills pending"
     - "Stop requested — exit orders are pending"
     - "Leg close requested — exit order is pending"
     - "Leg closed — last open leg, run stopped"
     - "Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS."
   - The em dash as the missing value (`strategy_module.test.ts:282-321`; `Detail.test.tsx:715`).
   - Ungrouped figures "2525.00", "110.00", "+500.00", "-52.00", "0.00" (`Detail.test.tsx:925-926`, `:1116`; `List.test.tsx:114-115`).
3. **Words.**
   - Copy every label from the inventory verbatim. Departures from the source are listed in section 6 and need the owner.
   - Em and en dashes appear in about 60 source strings, which conflicts with spec 0.4. Draw the source strings as they are, and do not add new dashes. Section 7 asks the owner whether to replace them with a colon or comma at implementation; three of the toasts and the "—" formatter are pinned by tests.
   - Some source copy conflicts with the project words. The project says Sandbox and Live, never "paper trading", and never "arm":
     - "Sandbox mode is paper-only." (`Detail.tsx:2932`)
     - "Sandbox trades only — paper P&L, no real money." (History)
     - "Sandbox trades are paper; …" (History, By mode)
     - "the profit that arms it" (`Wizard.tsx:1376`, `:1379`)
     - the TrailCell comment's "arms", which stays in code and is not drawn.
   - Flag these on the boards and keep them for the owner's decision (section 7). Do not reword them silently.
   - Keep the uppercase words as the source has them: "KILL SWITCH", "KILL", "Enable LIVE", "Disable LIVE", "LIVE-enabled", "SANDBOX-only", "WEBHOOK LOCKED". Two of them are test-pinned button names.
4. **Numbers.**
   - Figures are mono and right-aligned. P&L is signed everywhere, including Run history, where the source prints it unsigned.
   - Missing values are `--` per the spec. This is a departure: the source prints "—" and tests pin it.
   - "Unavailable" stays as a word. It means the broker did not send the field, not that the value is empty.
   - Indian grouping (1,28,412.00) applies on these Indian-only pages. This is a departure: the source never groups, and tests pin ungrouped figures.
   - The rupee sign appears in labels only: "Overall SL (₹ MTM)" and "₹{n}" in Setup and Risk. Treat it as a currency slot (section 0.4).
5. **Colour.**
   - P&L uses profit and loss. Position and action sides use buy and sell: B and BUY are buy blue; S and SELL are sell orange.
   - Long and Short are sides: long is buy, short is sell. The source paints long default and short destructive.
   - Status, mode, kind and severity are not money. Use the neutral, warning and info tones, and the loss tone only for danger: LIVE-enabled, WEBHOOK LOCKED, critical events and destructive buttons (section 6 lists each mapping).
   - Win-rate tiles are ink. The source tints them green, amber and red.
6. **One primary per screen.**

   | Screen | Primary |
   | --- | --- |
   | List | "+ New strategy" |
   | Wizard | "Save and Continue", or "Save changes" when editing |
   | Detail, batch and stopped | "Start run" |
   | Detail, running or signal | none |
   | Start run dialog | "Start sandbox" or "Start live" |

   - KILL SWITCH is the one danger action on Detail and is always visible (`Detail.tsx:2752-2763`, shown in every state).
7. **Nothing hover-only.**
   - Today these sentences live only in `title` tooltips. Draw each as visible text or as a Tooltip on a visible control; on phones, as visible text:
     - "Cannot delete while running"
     - "Starts on its first signal" with its explanation
     - "Leg is not open"
     - "Strategy not running"
     - "Enable live mode on the strategy first"
     - the live-badge hints
   - Row actions stay visible.
8. **Two different "live" ideas.** Draw them so they can never be confused:
   - The app-wide mode (the Live and Analyzer looks, the mode plate in the top bar).
   - The per-strategy gate: "LIVE-enabled" or "SANDBOX-only", plus each run's own mode, sandbox or live.
   - A run pins its mode at start. Its live orders go to the broker with `force_live=True` even while the app is in Analyze mode (`openalgo/services/strategy_module/order_dispatch.py:15`, `:551-554`).
   - So on Analyzer boards a live run must still read as real money: the LIVE-enabled tag and the LIVE run mode keep their danger tone on the blueprint ground. Do not use `ModePlate` (CaU) for the per-strategy gate; it means the app mode.

### 0.4 Markets for the module (corrected: crypto does not apply)

The task assumed crypto applies "only where the wizard source handles CRYPTO". The source says no screen of this module can reach a crypto instrument today:

- **Universes.** The wizard offers only four universe tiles, all Indian (`types/strategy_module.ts:441-454`):
  - "Weekly & Monthly Expiries" (NIFTY, SENSEX)
  - "Monthly Only Expiry" (MIDCPNIFTY, BANKNIFTY, FINNIFTY, BANKEX)
  - "Stocks – Cash / F&O" (NSE, BSE)
  - "Commodities (MCX)"
  - Underlying exchanges are NSE_INDEX, BSE_INDEX, NSE, BSE and MCX (`:546-559`).
- **Signal legs.** These list `SIGNAL_LEG_EXCHANGES` = NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCDEX, NCO (`types/strategy_module.ts:627-637`). The validator refuses any other venue: `Leg ${id}: ${EX} is not a venue this module trades. Use one of NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCDEX, NCO.` (`Wizard.tsx:1334-1336`).
- **Backend.** The backend lists match: `openalgo/blueprints/strategy_module.py:159-171` (UNDERLYING_EXCHANGES) and `:242` (SIGNAL_LEG_EXCHANGES) carry no CRYPTO.
- **Where CRYPTO does appear.** Only in two helper sets that mirror the backend resolver:
  - `DERIVATIVE_EXCHANGES` (`types/strategy_module.ts:707-716`, from `openalgo/services/strategy_module/symbol_resolver.py:73`), which decides whether quantities count in lots;
  - `CONTRACT_EXCHANGES` (`api/strategy_module.ts:1690`), which collapses search rows.
  - Neither can be reached through the UI, because CRYPTO is never an option.
- **No branch.** There is no `isCrypto` or `broker_type` branch in any of the four pages.
- **Hard-coded Indian units:**
  - ₹ in labels: `Wizard.tsx:1790`, `:1805`, `:1817`, `:1866`, `:1875`, `:1885`; `Detail.tsx:644`, `:1633`, `:1640`, `:1661`, `:1665`, `:1671`.
  - IST in labels: `Wizard.tsx:1679`, `:1688`, `:1920`, `:1935`, `:1943`; `Detail.tsx:783-784`.
  - Every timestamp goes through `formatIst` (en-IN, Asia/Kolkata, " IST" suffix).
  - The scheduler runs MON to FRI on Asia/Kolkata (RMS doc, Scheduler).

So:
- Draw **no crypto row** for any of the four routes.
- With a crypto broker logged in, the item still shows in the rail and the pages render. Every instrument the trader can pick is Indian, and orders to them would fail at the venue. That is a product gap, not a skin question (section 7).
- Per WORDS-BY-MARKET, design these as slots that a new market fills with data:
  - currency in labels (₹ today, a currency code slot later);
  - the zone suffix (IST today; "the instrument's own zone" later);
  - quantity words. Use the Indian words already in the source: "Quantity (shares)" for cash, "Lots" or "Quantity (units)" for derivatives. These are the source WORDS-BY-MARKET cites.
  - "Strategy timing": the glossary's crypto "Run 24/7 switch" belongs to the Python strategy host, not here.
- Do not draw anything from the planned global architecture.

---

## 1. /strategy (`pages/strategy/List.tsx`)

### 1.1 Who comes here and what for

Traders who automate option spreads or TradingView alerts. They come to see every saved strategy at a glance: which are running, which can reach the broker (LIVE-enabled), and what each made today or last run. From here they open one or create a new one; deleting is rare.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | "+ New strategy"; every row up to about 15; for each row: Name, Status, Mode, Total P&L | the card description sentence |
| 1024 x 768 | "+ New strategy"; rows with Name, Status, Mode, Realized, Unrealized, Total P&L | Updated and Actions (behind a sideways scroll, see 1.6) |
| 390 x 844 | "+ New strategy"; for each row: name, Total P&L, status and mode | Realized and Unrealized (second line), Updated, Delete |

### 1.3 Inventory

Header

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `List.tsx:88` | "Strategies" |
| Description | `:89-92` | "Multi-leg options strategies with end-to-end risk management. Sandbox by default; live mode requires explicit per-strategy opt-in." |
| Primary action | `:93-95` | "+ New strategy" (default button), goes to `/strategy/new` |

Card

| Item | Source | Exact text |
| --- | --- | --- |
| Title | `:99` | "Saved strategies" |
| Description | `:100-103` | "P&L columns are live for running strategies and reflect the last-run snapshot for stopped strategies. Status shows whether a run is currently active." |

States

| State | Source | Exact text and behaviour |
| --- | --- | --- |
| Error | `:106-109` | "Failed to load strategies. Check the backend logs." on a destructive 10% strip. No button. |
| Loading | `:111` | "Loading…" (muted text) |
| Empty | `:113-118` | "No strategies yet." plus secondary button "Create your first strategy" (to `/strategy/new`) |

Table (`:121-213`): 11 columns. Rows are zebra-striped on even rows (`bg-muted/30`, `:141`) inside `overflow-x-auto`.

| # | Column | Align | Cell |
| --- | --- | --- | --- |
| 1 | Name | left | router link to `/strategy/{id}`, medium weight (test: link by name, `List.test.tsx:111`) |
| 2 | Status | left | badge with the raw word: running (default), paused (secondary), errored (destructive), stopped (outline) |
| 3 | Mode | left | "LIVE-enabled" (destructive) or "SANDBOX-only" (secondary) (`:152`) |
| 4 | Underlying | left | symbol, medium |
| 5 | Tab | left | `universeTabLabel`, 12 muted, e.g. "Weekly & Monthly Expiries" |
| 6 | Type | left | outline badge: intraday or positional |
| 7 | Realized | right | mono, toned green or red |
| 8 | Unrealized | right | mono, toned |
| 9 | Total P&L | right | mono, medium, toned |
| 10 | Updated | left | `formatIst(updated_at, false)`, 12 muted, no wrap, e.g. "17 Dec 26, 14:35 IST" |
| 11 | Actions | right | "Open" (outline, sm); "Delete" (destructive, sm), disabled while running with title "Cannot delete while running" |

P&L format:
- A finalised row (a stopped strategy's last run) uses `formatPnl`: zero prints "0.00" and missing prints "—".
- Any other row uses `formatListPnl`: zero or missing prints "—". Both are signed with `toFixed(2)` and ungrouped.
- The test pins "-52.00" twice and "0.00" in a finalised row (`List.test.tsx:114-115`).

Delete dialog (`:219-252`, `sm:max-w-sm`)

| Item | Exact text |
| --- | --- |
| Title | "Delete this strategy?" |
| Body | "This permanently removes the strategy and its audit trail. This cannot be undone." |
| Buttons | "Cancel" (outline); "Delete" (destructive, min width 120), "Working…" while pending |

Toasts:
- Success "Strategy deleted" (`:75`).
- Error: the server message, or "Delete failed" (`:80`).

What updates live:
- The whole list refetches every 30 s (`:66`).
- Running rows take P&L from the latest checkpoint (`useStrategyListPnl`, `api/strategy_module.ts:1125`).

### 1.4 Markets

Same for every broker; Indian only (section 0.4). No crypto row.

### 1.5 Today's layout and what is wrong for a trader

- Layout today:
  - The h1 sits on a bare row with the button at the right.
  - The card holds an 11-column table that scrolls sideways at any width below about 1200.
  - At 1440 the column is 1248 wide.
  - Estimated from the classes: navbar 56, padding 24, header about 60, gap 24, card header about 76, table header 40, rows about 49 (`sm` buttons in the Actions cell). That gives about 12 rows above the fold.
- Problems:
  - Total P&L is the ninth column, far from the name.
  - Two buttons per row double the row height.
  - "Open" duplicates the name link.
  - The "Tab" header is a developer word for what the wizard calls the universe.
  - Zebra stripes add noise next to coloured P&L.
  - On a phone, the P&L and the actions are a long sideways scroll away.
  - "LIVE-enabled" is red like a loss.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. Page band, 72: `PageHeader` (Ca2S), title "Strategies", sub = the description, actions = primary 32 "+ New strategy".
2. `SectionPanel` (Ca29) "Saved strategies", header 40, with the card description as `meta` (text2, one line, ellipsis allowed on desktop; it wraps on tablet).
3. `DataTable` (Ca2Z), density 36, inset 16, no zebra; hairlines between rows instead. Ten columns:

   | Column | Width | Align | Cell |
   | --- | --- | --- | --- |
   | Name | flexible, about 200 | left | two lines: name as a link (14 / 500); under it the universe label (12, text2) |
   | Status | 88 | left | `StatusPill` (CaV): running = working, stopped = off, errored = failed, paused = unknown; label is the source word |
   | Mode | 112 | left | `Tag` (CaT) mono: "LIVE-enabled" warning soft, "SANDBOX-only" neutral |
   | Underlying | 104 | left | mono |
   | Type | 88 | left | `Tag` neutral outline |
   | Realized | 104 | right | `SignedValue` (Ca1W) |
   | Unrealized | 104 | right | `SignedValue` |
   | Total P&L | 112 | right | `SignedValue`, 500 weight |
   | Updated | 128 | left | 12, text2 |
   | Actions | 120 | right | "Open" outline 24; "Delete" danger-outline 24, disabled while running |

   The disabled reason shows as a `Tooltip` (Ca12) on desktop, and as a 12 text2 line on phone.
4. Rows above the fold: (824 - 72 - 40 - 32) / 36 = 18.
5. `Dialog` (Ca15), width 400, `closable: false`, for "Delete this strategy?", with "Cancel" secondary and "Delete" danger.

Why:
- Total P&L, status and mode are what a trader scans.
- The universe label moves under the name so the table fits 1200 without a sideways scroll. It drops the "Tab" header (section 6).
- The table stays a table for the tests and for scanning.

Tablet 1024 x 768 (body 968 x 692, padding 12):
- Same band and panel.
- The table keeps all ten columns, with the Name column frozen at 176 and a 1px right hairline: Status 80, Mode 104, Underlying 96, Type 80, Realized 96, Unrealized 96, Total P&L 104, Updated 120, Actions 112.
- The P&L columns are visible without scrolling. Updated and Actions sit behind a sideways scroll of about 200, with the scrollbar visible.
- Rows above the fold: (692 - 80 - 40 - 32) / 36 = 15.

Tablet 768 x 1024 and phone 390 x 844:
1. Band: title in the top bar. Under it, the description (14, text2, wraps), then "+ New strategy" as a primary 44, full width on phone and right-aligned on portrait tablet.
2. The panel description sits under the panel title (12, text2).
3. A list of `PhoneListRow` (Ca52), one per strategy:
   - Line 1: name (14 / 500); on the right, Total P&L (`SignedValue`, mono 14).
   - Line 2: StatusPill, the Mode tag and the Type tag; on the right, "Realized +0.00" and "Unrealized +547.50" as labelled figures (12, labels are the column headers).
   - Line 3: universe label and Underlying ("Weekly & Monthly Expiries · NIFTY") and Updated (12, text2); on the right, "Delete" danger-outline 44, or for a running row the 12 text2 line "Cannot delete while running" instead of a disabled button.
   - Tapping the row opens the strategy (the name stays the link).
4. Empty: `EmptyState` (Ca17) "No strategies yet." with the secondary action "Create your first strategy".
5. Error: `ErrorState` (Ca18) with the source sentence and `action: ''`.
6. Loading: `Skeleton` (Ca10) rows; the source shows the word "Loading…", which is kept as the spinner label.

The phone list is a second markup path at implementation. The list test reads `closest('tr')`. Flag it (section 7).

Library components: AppShell Ca39, PageHeader Ca2S, SectionPanel Ca29, DataTable Ca2Z, StatusPill CaV, Tag CaT, SignedValue Ca1W, Button CaS, Tooltip Ca12, Dialog Ca15, EmptyState Ca17, ErrorState Ca18, Skeleton Ca10, Toast Ca13, PhoneListRow Ca52, PhoneTopBar Ca32, PhoneBottomBar Ca33.

Drawn locally:
- the two-line Name cell, if DataTable's text cell has no sub-line;
- the frozen first column on tablet.

### 1.7 Sample data

Broker `zerodha`, username "trader", initial T, 17 Dec 2026 14:35 IST. Four strategies, newest update first:

| Name | Status | Mode | Underlying | Universe | Type | Realized | Unrealized | Total P&L | Updated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE trend | running | LIVE-enabled | RELIANCE | Stocks – Cash / F&O | intraday | -- | +2,962.50 | +2,962.50 | 17 Dec 26, 13:48 IST |
| NIFTY iron condor | running | SANDBOX-only | NIFTY | Weekly & Monthly Expiries | intraday | -- | +547.50 | +547.50 | 17 Dec 26, 09:35 IST |
| BANKNIFTY short straddle | stopped | SANDBOX-only | BANKNIFTY | Monthly Only Expiry | positional | -1,842.00 | 0.00 | -1,842.00 | 16 Dec 26, 15:21 IST |
| GOLDM trend | stopped | SANDBOX-only | GOLDM | Commodities (MCX) | intraday | -- | -- | -- | 12 Dec 26, 18:04 IST |

Notes on the sample:
- Running rows print `--` for a zero (live formatter).
- BANKNIFTY is a finalised last run, so zero prints "0.00", as in the list test.
- GOLDM has never run.
- RELIANCE trend's position is the spec's RELIANCE MIS +250 at 1,531.40, LTP 1,543.25, P&L +2,962.50 (spec section 7).

Toast: "Strategy deleted".

---

## 2. /strategy/new (`pages/strategy/Wizard.tsx`)

### 2.1 Who comes here and what for

A trader building a new automated strategy. They pick the kind:
- **batch**: every leg enters on start and exits on stop, for option spreads;
- **signal**: each leg follows TradingView alerts.

Then they choose the universe and underlying, timing and product, add up to 10 legs with per-leg stop, target and trail, set the overall MTM risk and the schedule, and save. They copy the webhook token, which is shown once, into TradingView. New strategies are sandbox-only until live is enabled on the detail page.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Strategy kind; universe; name, underlying, type, entry and exit time; the first legs with their risk; "Save and Continue" (sticky) | Product hint, Overall Strategy Settings, Scheduler, further legs |
| 1024 x 768 | Kind, universe, name and underlying, type and times; "Save and Continue" (sticky) | Legs, overall risk, scheduler |
| 390 x 844 | Kind; universe; "Save and Continue" and "Cancel" (sticky) | Everything else, in source order |

The form is long by nature. What matters most is that Save is always reachable and that each leg's risk sits next to the leg.

### 2.3 Inventory

Page header

| Item | Source | Exact text |
| --- | --- | --- |
| Title | `Wizard.tsx:1467` | "New strategy" (edit: `Edit "{name}"`) |
| Description, new | `:1470-1472` | "Configure legs and risk. Sandbox-only until you explicitly enable live mode on the detail page." |
| Description, edit | `:1470-1472` | "Edits are committed immediately. The webhook token is preserved - rotate it from the Webhook tab if needed." |

Card "Strategy kind" (`:1476-1520`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:1478` | "Strategy kind" |
| Description | `:1480-1482` | New: "Pick how the strategy is driven. This cannot be changed later." Edit: "Kind is locked after the strategy is created." |
| Tiles | `:1486-1505`, `types:575-583` | Two tiles (1 column, `sm:` 2). Each is a label plus a hint. |
| Tile: batch | | "Multi-leg (batch)", hint "All legs entered together on start; exited together on stop. Best for option spreads." |
| Tile: signal | | "Signal-driven (TradingView)", hint "Each leg reacts to long_entry / long_exit / short_entry / short_exit signals." |
| Selected tile | | primary ring |
| In edit | `:1491-1498` | the other tile is disabled at 40% opacity |
| Default | `:1082` | batch |

Untitled card: universe (`:1511-1545`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Tiles | `:1513`, `types:443-454` | Four tiles (2 columns, `sm:` 4), label plus hint |
| Tile 1 | | "Weekly & Monthly Expiries" / "NIFTY, SENSEX" |
| Tile 2 | | "Monthly Only Expiry" / "MIDCPNIFTY, BANKNIFTY, FINNIFTY, BANKEX" |
| Tile 3 | | "Stocks – Cash / F&O" / "Any NSE or BSE stock" (en dash in the source) |
| Tile 4 | | "Commodities (MCX)" / "CRUDEOIL, NATURALGAS, GOLD, SILVER, …" |
| Signal mode | `:1536` | Tiles 1 and 2 are disabled and read "not available in signal mode" (10px uppercase) |
| Default | | Weekly & Monthly Expiries |

Card "Direction filter", signal only (`:1547-1575`)

| Item | Exact text |
| --- | --- |
| Description | "Restricts which signals the engine accepts. Long-only ignores short_entry / short_exit signals; short-only ignores the long ones. Both accepts all four." |
| Control | Segmented "Both" / "Long only" / "Short only"; default Both |

Card "Index and Timings" (`:1577-1730`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Description | `:1581` | "Pick the underlying and (for intraday) entry/exit windows." |
| Strategy name | `:1587-1596` | text input, placeholder "e.g. Iron condor weekly", maxLength 200 |
| Signal note (replaces Underlying) | `:1599-1601` | "Signal mode: each leg picks its own symbol below. The strategy row shows the first leg's symbol as its label." |
| Underlying, closed tabs | `:1604-1615` | native select (h-10), options "{SYMBOL} — {name}": "NIFTY — Nifty 50", "SENSEX — BSE SENSEX", "BANKNIFTY — Nifty Bank", "FINNIFTY — Nifty Fin Service", "MIDCPNIFTY — Nifty Midcap Select", "BANKEX — BSE Bankex" |
| Underlying, open tabs | `:1617-1630` | search field, placeholder "Search RELIANCE…" (stocks) or "Search CRUDEOIL…" (MCX) |
| Exchange, stocks | `:1632-1645` | mini select NSE / BSE, mono, 112 wide |
| Exchange, other tabs | `:1647` | text "Exchange: {code}" with the code mono, e.g. "Exchange: NSE_INDEX" |
| Strategy type | `:1654-1673` | segmented, lowercase "intraday" / "positional"; default intraday |
| Entry time (IST) | `:1679-1685` | time input, intraday only |
| Exit time (IST) | `:1688-1694` | time input, intraday only |
| Time defaults | `types:667-672` | 09:35 and 15:15 on the index and stocks tabs; 09:00 and 23:25 on MCX |
| Note, intraday | `:1700-1703` | amber strip: "Intraday signals only execute after your entry time and auto-exit at exit time." (shown for batch too) |
| Note, positional | `:1704-1707` | amber strip: "Positional strategies activate on signal and exit automatically at contract expiry." |
| Product | `:1710-1726` | native select |
| Product options | `Wizard.tsx:1218-1223`, `types:825-851` | derivatives NRML, MIS; cash only MIS, CNC; mixed MIS, NRML |
| Product hint, MIS | | "Intraday on every leg, squared off the same day." |
| Product hint, mixed carried | | "Carried: the derivative legs are sent as NRML and the cash legs as CNC." |
| Product hint, cash | | "Cash equity: CNC takes delivery, MIS is intraday." |
| Product hint, derivatives | | "Derivatives: NRML carries the position, MIS is intraday." |

UnderlyingSearchField (`:990-1066`)
- A mono input that uppercases what is typed. The dropdown opens from 2 characters, with a maximum height of 240.
- States:
  - "Searching…"
  - the error, either "Search failed." or "Search failed. The master contract may not be downloaded." (api)
  - "No underlying matches “{value}” on {exchange}."
- Rows: the symbol (mono) plus its instrument kinds, e.g. "CE, FUT, PE".

Card "Leg Builder" (`:1732-1777`)

| Item | Source | Exact text |
| --- | --- | --- |
| Title and description | `:1734-1737` | "Leg Builder"; "Up to 10 legs. Add as many as you need; remove the rest." |
| Add | `:1738-1741` | outline sm "+ Add leg"; past 10: error toast `Up to 10 legs per strategy` (`:1265`) |
| Signal note | `:1744-1749` | "Each leg reacts to long_entry / long_exit / short_entry / short_exit webhooks instead of being entered with the rest at start. The direction filter above decides which of the four the strategy accepts at all; each leg's Side narrows that further." |

Batch leg card (`LegCard`, `:253-578`): a dashed card on a muted 30% ground. Labels are 12 uppercase.

| Field | Source | Type, options, default, helper |
| --- | --- | --- |
| Header | `:273-277` | "Leg {n}"; ghost sm "Remove" when there is more than one leg |
| Segment | `:281-311` | native select of the universe's segments, raw words: options, futures, cash |
| Expiry (not cash) | `:313-340` | Select, options "Current Week", "Next Week", "Current Month", "Next Month", plus legacy "Current Month (legacy)" and "Next Month (legacy)". |
| Expiry helper line (10px) | | "resolving…", or "could not resolve" (destructive; title carries the error), or the resolved date (mono), or "not listed" (amber) |
| Quantity | `:342-363` | Label "Lots", or "Quantity (shares)" on cash (`types:698-700`). Number, min 1, max 50 lots or 1,000,000 shares. Cash helper: "Shares, sent as-is." |
| Position | `:365-386` | segmented "B" / "S"; selected is the primary fill; default S |
| Option Type (options only) | `:389-408` | segmented "CE" / "PE"; default CE |
| Strike mode | `:410-437` | segmented "ATM-relative" / "Direct strike"; default ATM-relative |
| Strike offset | `:439-452` | select, ITM50 … ITM1, ATM, OTM1 … OTM50; default ATM |
| Strike value | `:454-474` | read-only mono number, placeholder "Pick from list →", outline sm "Pick strike" |
| Strike value helper | | "Filtered by underlying + resolved expiry rank ({expiry})." |
| Separator, then "Risk measured in" | `:479-503` | segmented "Points" / "% of entry" |
| Risk helper | | "Stop, target and trail are absolute point distances." or "Stop, target and trail are a percentage of the entry price." |
| Stop Loss (pts) or (%) | `:507-522` | number, step 0.01, placeholder "0 = off", max 100 when % |
| Target (pts) or (%) | `:524-538` | number, placeholder "0 = off" |
| Trail SL — X (pts) | `:540-556` | number, default 0. Helper: "Advance the stop by Y points for every X points the leg moves in your favour. Both halves are required together." The label says "(pts)" even on a % leg; see section 6. |
| Trail SL — Y (step) | `:557-573` | number, default 0. Helper: "Leave both at 0 for a leg with no trailing stop." |
| Layout | | Row 1 has 2 columns (`sm:` 4); row 2 is the option row; the risk row has 4 columns (`sm:` 4) |

Signal leg card (`SignalLegCard`, `:602-977`)

| Field | Source | Type, options, default, helper |
| --- | --- | --- |
| Header | `:652-656` | "Leg {n}"; "Remove" |
| Symbol | `:660-680` | UnderlyingSearchField, placeholder "e.g. RELIANCE" (cash) or "e.g. CRUDEOIL" |
| Exchange | `:682-708` | mono native select: NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCDEX, NCO |
| Segment | `:713-740` | from `signalSegmentsForTab`: cash and futures |
| Expiry (futures only) | `:742-770` | options "Current Month", "Next Month" |
| Expiry helper | | "pick a symbol first", "resolving…", "could not resolve", the date, or "not listed" |
| Side | `:771-790` | select "Long" / "Short" / "Both"; default Both. Helper: "Which signals this leg accepts, not the side it is held. Both takes all four actions; whichever signal opens the leg decides whether it is long or short." |
| Quantity | `:792-875` | Label "Lots", "Quantity (units)" or "Quantity (shares)" (`:634`). A tiny LOTS / UNITS toggle; units reads "shares" on cash. |
| Lots on cash | | disabled, title "{venue} has no lot size to multiply by, so cash is counted in shares." |
| Quantity helper | `:839-873` | one of the lines below |
| | | "reading lot size…" |
| | | "{qty} lot(s) = {sent} (lot size {n}). The lot count is what is stored - lot sizes get revised, and a saved quantity would silently become a different number of lots." |
| | | amber "Lot size unknown, so the quantity cannot be shown. The master contract may not be downloaded; the engine resolves it at entry." |
| | | "Pick a symbol to see what this sends." |
| | | part lot, amber border: "{qty} is not a whole number of lots (lot size {n}). The broker refuses a part lot." |
| | | "{sent} = {k} lots (lot size {n}), sent as-is." |
| | | "Units, sent as-is." or "Shares, sent as-is." |
| Risk block | `:878-975` | identical to the batch leg |

Strike picker (`StrikePickerDialog`, `:139-229`, `sm:max-w-md`)

| Item | Exact text |
| --- | --- |
| Title | "Pick strike — {underlying} {expiryRank} {optionType}" (`:166`) |
| Description | "{n} strikes available · resolved expiry: {date} on {exchange}", else "{underlying} {optionType} options for the {expiryRank} contract." |
| Filter | input, autofocus, placeholder "Filter (e.g. 24000)…" |
| List | max height 288; rows are mono strikes; the selected row has a primary 10% ground and a secondary badge "selected" |
| States | "Could not resolve the {expiryRank} expiry for {underlying}. The master contract may not be downloaded."; "Loading…"; the error; "No matches" |
| Api errors | "No {instrument} expiries are listed for {symbol} on {exchange}."; "Could not load expiries. The master contract may not be downloaded."; "The option chain came back empty." |

Card "Overall Strategy Settings" (`:1779-1912`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Description | `:1782-1784` | "Strategy-level risk applied across all legs. Evaluated against total MTM (realized + unrealized)." |
| Overall SL (₹ MTM) | `:1788-1802` | number, placeholder "empty = off". Helper: "Enter as positive — applied as a negative threshold." |
| Overall Target (₹ MTM) | `:1803-1814` | number, placeholder "empty = off" |
| Daily loss limit (₹) | `:1815-1830` | number, placeholder "empty = off". Helper: "Also entered as a positive amount." |
| Enable Lock-Profit | `:1834-1840` | checkbox; on, it shows a dashed box with a segmented control and the fields below |
| Lock mode | `:1846-1860` | "Lock (static floor)" / "Lock + Trail (rising floor)" |
| If profit reaches (₹) | `:1864-1872` | number |
| Lock floor (₹) | `:1873-1881` | number |
| Trail step (₹) | `:1883-1892` | number, Lock + Trail only |
| Trail SL to entry price | `:1902-1910` | checkbox. Helper: "When ANY leg's SL fires, every other open leg's SL moves to its entry." |
| Layout | | 3 columns (`sm:`); lock fields 2 or 3 columns |

Card "Scheduler" (`:1916-1960`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Description | `:1919-1921` | "Optional cron-based start. Mon–Fri default. Times are interpreted in IST (Asia/Kolkata)." |
| Enable scheduled start (Mon–Fri) | `:1926-1931` | checkbox, default off |
| Start time (IST) | `:1933-1940` | time, default "09:15" |
| Auto-stop time (IST) | `:1941-1952` | time, default "15:20". Helper: "Required: a scheduled start with nothing to stop it runs until the session ends." |
| Footer note | `:1955-1958` | "The webhook token is generated automatically on save and shown to you once. Copy it into TradingView." (shown in edit too) |

Footer (`:1962-1971`), right-aligned:
- "Cancel" (outline): goes to `/strategy`, or to the detail page in edit.
- Primary "Save and Continue": "Save changes" in edit, "Saving…" while pending, disabled while pending.

Token dialog, new strategy only (`:1992-2055`, `sm:max-w-2xl`)

| Item | Exact text and behaviour |
| --- | --- |
| Title | "Strategy created — copy your webhook token" (`:2000`) |
| Description | "This token is stored as a hash and cannot be shown again. If you lose it, rotate the token from the Webhook tab." |
| Webhook URL | read-only mono `{origin}/strategy/webhook/{token}` plus a sm button "Copy"; toast "Copied URL" (`:2023`) |
| TradingView alert message body | pre `{"action":"start","mode":"sandbox"}` (`:2031`) |
| Token | "Token:" then the token in an outline mono badge |
| Footer | "I've copied it — continue" (`:2051`), goes to `/strategy/{id}`. Closing the dialog also goes there. |

Validation (`:1310-1393`)
- Shown as error toasts on Save. Nothing is marked on the field.
- Messages:
  - "Name is required"
  - "Underlying is required"
  - "Entry time is required for an intraday strategy"
  - "Exit time is required for an intraday strategy"
  - "Entry time must be earlier than exit time"
  - `Leg {id}: cash cannot be held short overnight. Use MIS for an intraday short, or make the leg long.`
  - `Leg {id}: symbol is required`
  - `Leg {id}: exchange is required`
  - `Leg {id}: {EX} is not a venue this module trades. Use one of NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCDEX, NCO.`
  - `Leg {id}: a {segment} leg cannot trade on {EX}.`
  - `Leg {id}: side {side} is one a {direction} strategy never acts on. Change the side, or the strategy direction.`
  - `Leg {id}: quantity must be a whole number of at least 1`
  - `Leg {id}: lots cannot be more than 50` (and the quantity form with the en-IN cap)
  - `Leg {id}: pick a strike, or switch the leg to ATM-relative`
  - `Leg {id}: the {universe} universe does not trade {segment}.`
  - "Lock-profit: enter the profit that arms it"
  - "Lock-profit: enter the floor to lock"
  - "Lock-profit: the floor cannot be above the profit that arms it"
  - "Lock-profit: a trail step is required for Lock + Trail"
  - "Scheduler: a start time is required"
  - "Scheduler: an auto-stop time is required"
  - "Scheduler: the start time must be earlier than the auto-stop time"

Other toasts:
- Create error: the server message, or "Failed to create strategy" (`:1294`).
- Update: "Strategy updated" (`:1303`), then go to the detail page. Error: "Failed to update strategy" (`:1306`).
- Copy: "Copied URL".

Saved without a field on screen (`:1413-1447`): price type is always MARKET; scheduler days are MON to FRI; default mode "sandbox".

What updates live: nothing streams. These resolve on change:
- the expiry date (per leg);
- the lot size (signal legs);
- search results.

### 2.4 Markets

Indian only (section 0.4):
- The four universe tiles, the exchange lists, ₹ in five labels, and IST in five labels.
- No crypto row.
- The quantity words are already the Indian words WORDS-BY-MARKET cites for this wizard.

### 2.5 Today's layout and what is wrong for a trader

- Layout today:
  - Seven stacked cards, single column, every width, inside a 1248 column at 1440.
  - Each leg card is about 260 high: two rows of 40-high controls, labels, separator and padding. A four-leg iron condor is about 1,100 of legs alone.
  - Estimated at 1440 x 900: kind and universe cards fill the first screen. "Index and Timings" starts near the fold. The first leg is about 1,000 down. Save is at the very bottom, about 2,400 down with four legs.
  - Native selects at 36 and 40 sit beside 40-high inputs.
- Problems:
  - A trader building a spread cannot see legs and their risk together with the overall SL.
  - Save is never on screen while editing legs.
  - Validation appears as toasts, far from the field.
  - Every leg repeats eight labels and two helper paragraphs.
  - The universe tiles take a full card for a single choice.
  - The amber notes look like warnings.
  - On phones the risk fields pair 2 by 2, with 40-high targets under the 44 rule.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824). Two columns tiled on a vertical hairline: a 400 setup column and a 799 legs-and-risk column. They scroll as one page, and a sticky footer band sits at the bottom of the body.

1. Page band, 72: `PageHeader` (Ca2S), title "New strategy", sub = the description. No actions in the band; Save lives in the footer.
2. Left column (400), stacked `SectionPanel`s (Ca29), header 36, padding 16:
   - **Strategy kind**:
     - two option tiles stacked, each 64: label 14 / 500 and hint 12 text2;
     - drawn locally as selectable rows with a `Radio` (Ca1M) at the left;
     - the selected tile gets an accent hairline, because it is the current thing.
   - **Universe** (untitled in the source; the panel has no title, only the tiles):
     - four tiles in 2 x 2, each about 176 x 64;
     - disabled tiles in signal mode carry "not available in signal mode" (12, text3).
   - **Direction filter** (signal only): `Segmented` (Ca1I) stretch, size 32.
   - **Index and Timings**, using `Field` (Ca1O) labelStyle calm:
     - Strategy name, full width;
     - Underlying (`SelectTrigger` Ca1G, or `Input` Ca1E kind search) with Exchange beside it;
     - Strategy type (`Segmented`), then Entry time and Exit time side by side;
     - the timing note as an `InlineAlert` (Ca14) tone info, because it is guidance, not a warning;
     - Product (`SelectTrigger`) with its hint.
3. Right column (799):
   - **Leg Builder**, header 40, with "+ Add leg" outline 28 in the panel actions. Each leg is a compact block on hairlines, not a dashed card:
     - Header line, 24: "Leg 1" (12 / 600) and, at the right, "Remove" ghost 24.
     - Line 1, instrument: Segment 96 | Expiry 128 | Lots 64 | Position 72 (`Segmented` B / S, with the buy and sell hues on the selected segment) | Option Type 72 (CE / PE) | Strike mode 152 | Strike offset 120, or Strike value 120 with "Pick strike" outline 28.
     - Line 1 sizing: controls 32, labels micro 12 above (`Field` labelStyle micro). The resolved expiry date (mono 12, text2) sits under Expiry.
     - Line 2, risk: Risk measured in 160 | Stop Loss 96 | Target 96 | Trail SL — X 96 | Trail SL — Y 96, with the same micro labels. Number inputs are mono, with a suffix "pts" or "%" taken from the label.
     - Helper text: the risk helper sentence and the two trail helpers sit in one 12 text2 paragraph under line 2. It wraps and is always visible.
     - Each leg block is about 132 high. Four legs take about 568.
     - Signal legs: line 1 is Symbol 200 | Exchange 96 | Segment 96 | Expiry 120 | Side 96 | Quantity 120 with the LOTS / UNITS toggle; the Side and Quantity helpers go under line 1 in one 12 text2 paragraph; line 2 is the same risk line.
   - **Overall Strategy Settings**:
     - Overall SL, Overall Target and Daily loss limit in 3 columns;
     - then "Enable Lock-Profit" (`Checkbox` Ca1L), revealing the mode `Segmented` and the two or three amounts in a pressed-ground box (not dashed);
     - then "Trail SL to entry price" with its helper.
   - **Scheduler**: the checkbox, Start time and Auto-stop time side by side, and the footer note (12 text2).
4. Sticky footer band, 56, across both columns, top hairline: "Cancel" secondary 36 and "Save and Continue" primary 36, right-aligned. While saving, the primary shows `loading` with "Saving…".
5. Above the fold (824 - 72 - 56 = 696):
   - left: kind, universe and most of Index and Timings;
   - right: the Leg Builder header and about four legs.

Why:
- Legs and their risk are the work; they get the wide column.
- The single choices (kind, universe, timing) get the narrow column.
- Save is always on screen.
- The form keeps every field, label and helper; nothing is hidden behind a stepper.

Validation: today it is toasts only. Keep the toasts (behaviour). The boards may also show the toast's text under the offending field with `Input` state error, as a proposal only (section 7).

Dialogs:
- Strike picker: `Dialog` (Ca15), width 448. The filter is an `Input` search, rows 32 mono, and the selected row has an accent hairline with `Tag` "selected".
- Token dialog: `Dialog` width 672. The URL is a read-only mono `Input` with "Copy" secondary 32 beside it; the alert body is a mono pre block on the pressed ground; the token is an outline mono `Tag`; the footer button "I've copied it — continue" is primary.

Tablet 1024 x 768 (body 968 x 692):
- A single column of panels in source order: kind and universe side by side in one row (two panels 50 / 50), then Index and Timings (fields in 3 columns), Leg Builder (leg line 1 fits at 944), Overall Strategy Settings, Scheduler.
- Sticky footer 56 with buttons 36.

Tablet 768 x 1024 (body 712 x 948):
- Single column. Kind tiles side by side; universe tiles 4 across at 164.
- Leg line 1 wraps into two rows of four, as the source `sm:grid-cols-4`.
- Footer buttons 44.

Phone 390 x 844 (body 390 x 644):
- Single column, 12 padding, controls 44.
- Kind tiles stacked; universe 2 x 2.
- Index and Timings fields full width, with the entry and exit times side by side.
- Leg block: header line 44 with "Remove" ghost 44. Line 1 in 2 columns (Segment, Expiry, Lots, Position, Option Type, Strike mode, Strike), then Risk measured in full width, then the four risk fields 2 x 2.
- Sticky footer 68 above the PhoneBottomBar: "Cancel" secondary and "Save and Continue" primary, both 44, side by side (secondary about 120, primary fills).
- Strike picker as a bottom sheet (drawn locally like the books Position Settings sheet: overlay ground, 12 top radius, grab handle), filter 44, rows 44.
- Token dialog as a `Dialog` 358 wide. The URL breaks anywhere (mono 12), "Copy" 44, and the alert body scrolls sideways.

Library components: AppShell Ca39, PageHeader Ca2S, SectionPanel Ca29, Field Ca1O, Input Ca1E, SelectTrigger Ca1G, Menu Ca1H, Segmented Ca1I, Checkbox Ca1L, Radio Ca1M, Button CaS, InlineAlert Ca14, Dialog Ca15, Tag CaT, Toast Ca13, Spinner CaZ, PhoneTopBar Ca32, PhoneBottomBar Ca33.

Drawn locally:
- the kind and universe tiles;
- the leg block;
- the lock-profit box;
- the sticky footer band;
- the LOTS / UNITS mini toggle (or a `Segmented` size 24 mono);
- the phone strike sheet.

### 2.7 Sample data

**Batch board, "NIFTY iron condor":**
- Multi-leg (batch); Weekly & Monthly Expiries; Underlying "NIFTY — Nifty 50"; "Exchange: NSE_INDEX".
- intraday, Entry 09:35, Exit 15:15; Product MIS, hint "Intraday on every leg, squared off the same day."
- Expiry "Current Month", resolved 29-DEC-26. The lot size is 75, consistent with the spec's NIFTY29DEC2626000CE +150 (2 lots).

| Leg | Segment | Expiry | Lots | Position | Type | Strike | Risk in | Stop Loss | Target | Trail X | Trail Y |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | options | Current Month | 1 | S | CE | OTM6 | Points | 40 | 50 | 10 | 5 |
| 2 | options | Current Month | 1 | B | CE | OTM10 | Points | 0 | 0 | 0 | 0 |
| 3 | options | Current Month | 1 | S | PE | OTM6 | Points | 40 | 50 | 10 | 5 |
| 4 | options | Current Month | 1 | B | PE | OTM10 | Points | 0 | 0 | 0 | 0 |

- Overall SL 3000, Overall Target 2500, Daily loss limit 5000.
- Lock-Profit on, "Lock + Trail (rising floor)": If profit reaches 1500, Lock floor 750, Trail step 250.
- Trail SL to entry price off.
- Scheduler on: Start 09:35, Auto-stop 15:15.

**Signal board, "RELIANCE trend":**
- Signal-driven (TradingView); Stocks – Cash / F&O; Direction filter Both.
- intraday, 09:35 to 15:15; Product MIS, hint "Cash equity: CNC takes delivery, MIS is intraday."
- Leg 1: Symbol RELIANCE, Exchange NSE, Segment cash, Side Both, Quantity (shares) 250, hint "Shares, sent as-is."; Points, Stop Loss 12, Target 30, Trail X 8, Trail Y 4.

**Strike picker sample:** "Pick strike — NIFTY monthly CE". The source prints the raw rank key.
- Description: "121 strikes available · resolved expiry: 29-DEC-26 on NFO".
- Rows 25,900 to 26,500 step 50, with 26,300 selected.

**Token dialog sample:**
- URL `https://algo.example.com/strategy/webhook/oaws_sample-token-for-design-only-00000000000000`. Tokens are "oaws_" plus 43 characters (`openalgo/database/strategy_module_db.py:103`, `:572`). The sample is plainly fake.

**Validation toast board:** "Leg 3: pick a strike, or switch the leg to ATM-relative".

---

## 3. /strategy/:id (`pages/strategy/Detail.tsx`)

### 3.1 Who comes here and what for

The trader watching or controlling one strategy. While a run is active they watch Live P&L and each leg's LTP, MTM and effective stop, and they act:
- close one leg;
- stop and close everything;
- hit the kill switch.

When stopped they start a run (sandbox or live), enable or disable live, edit, rotate the webhook token, and study history. Positions, Orders and Trades reconcile the strategy's own records against the broker book.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a tab |
| --- | --- | --- |
| 1440 x 900 | Name, status, mode tags; KILL SWITCH; Start run or Stop & Close Positions; the tabs; Live P&L (Realized, Unrealized, Total P&L, Peak, Trough, Updated) with the live state; all legs (up to 10) with MTM, Eff. SL, State and Close leg | Meta line details; every other tab |
| 1024 x 768 | The same; legs table at density 32 | Meta line |
| 390 x 844 | Name, status and mode; KILL SWITCH and the state action (Start run, Stop & Close Positions or Unlock webhook); Total P&L with the live state | Realized and Unrealized (beside Total), legs (list, scroll), other tabs, Edit, Delete, Enable LIVE |

### 3.3 Inventory

Page states (`:2691-2703`)
- "Invalid strategy id." (destructive text)
- "Loading…"
- "Failed to load strategy." (destructive strip)
- No buttons in any of the three.

Header (`:2714-2839`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Universe label | `:2716-2718` | 12 muted, e.g. "Weekly & Monthly Expiries" |
| Title | `:2720` | the strategy name (h1) |
| Badge: status | `:2721` | raw word; variants as in the list |
| Badge: mode | `:2722-2724` | "LIVE-enabled" (destructive) or "SANDBOX-only" (secondary) |
| Badge: locked | `:2726-2728` | "WEBHOOK LOCKED" (destructive, semibold), only when locked |
| Badge: signal | `:2731-2733` | "Signal mode" (blue-600), signal only |
| Badge: type | `:2735` | outline: intraday or positional |
| Badge: direction or underlying | `:2736-2747` | signal: "Long+Short", "Long only" or "Short only"; batch: "{U} · {EX}", e.g. "NIFTY · NSE_INDEX" |
| Badge: product | `:2749` | outline, e.g. "MIS" |
| KILL SWITCH | `:2752-2763` | destructive bold, always shown; "Killing…" while pending. Title: "Cancel pending orders, flatten positions, and block all webhook signals" |
| Unlock webhook | `:2764-2773` | outline, only when locked; "Unlocking…". Title: "Resume accepting webhook signals" |
| Start run | `:2779-2781` | primary; batch, stopped, not locked; opens the Start dialog |
| Signal, stopped, not locked | `:2782-2789` | 12 muted text "Starts on its first signal". Title: "A signal strategy has no start. Send a long_entry or short_entry to its webhook." |
| Stop & Close Positions | `:2790-2799` | outline, running only; "Stopping…". Title: "Exit all held legs at MARKET and stop this run" |
| Enable LIVE | `:2800-2808` | destructive; stopped and not live-enabled. Title: "Enable live mode - real broker orders" |
| Disable LIVE | `:2809-2818` | outline; stopped and live-enabled; "Disabling…". Title: "Disable live mode — strategy reverts to sandbox-only". No confirm. |
| Edit | `:2819-2825` | outline; disabled unless stopped. Title `Cannot edit while {status}` |
| Back | `:2826-2828` | outline, goes to `/strategy` |
| Delete | `:2829-2837` | destructive; disabled unless stopped. Title `Cannot delete while {status}` |
| Meta line | `:2841-2848` | "Created {formatIst} · Updated {formatIst}" plus " · Current run: #{n}" (mono) when a run exists |
| Tabs | `:2850-2861` | Live, Setup, Positions, Orders, Trades, Events, Risk, Webhook, History; default Live; a wrapping transparent list |

"Stopped" means "not running" here, so paused and errored behave as stopped (`:2709-2710`).

Live tab (`LiveTab`, `:322-582`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Card title | `:386` | "Live P&L" |
| Description, running | `:388-391` | "Realized + Unrealized = Total, streamed from the engine while the run is active." |
| Description, stopped | `:388-391` | "Last run — realized P&L from the most recent run; resets on the next Start." |
| Live badge | `:394-400`, `:126-160` | live (default), connecting (secondary), polling (secondary), error (destructive), idle (outline) |
| Live badge tooltips | | "Streaming from the strategy room on the shared connection." / "Connected, waiting for the first snapshot." / "Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower." / "Could not subscribe to this strategy. The figures below may be stale." / "Not streaming: the strategy is not running." |
| Tiles | `:403-421` | three centred tiles: "Realized", "Unrealized", "Total P&L"; mono 24 semibold, toned. Running uses `formatLivePnl` (0 is "—"); stopped uses `formatPnl` (0 is "0.00"). |
| Sub line | `:423-442` | "Peak: {v}", "Trough: {v}", then "Updated: {formatIst}" (running) or "Stopped: {formatIst}" (stopped); 12 muted, 2 columns, `sm:` 4 |
| Legs card title | | "Legs" |
| Legs description | | "Active run — LTP, MTM and effective SL from the engine." or "Run inactive — start the strategy to see live state here." |
| Close leg | | outline sm "Close leg", "Closing…"; disabled with title "Leg is not open" or "Strategy not running". No confirm. |

Legs table: 12 columns.

| # | Column | Align | Cell |
| --- | --- | --- | --- |
| 1 | # | left | leg id |
| 2 | Symbol | left | mono 12 |
| 3 | Pos | left | outline badge: B or S (batch), Long, Short or Both (signal) |
| 4 | Qty | right | mono; the configured fallback adds a muted unit "shares" or "lots" |
| 5 | Entry | right | `formatPrice` |
| 6 | LTP | right | `formatPrice` |
| 7 | MTM | right | toned, signed |
| 8 | Eff. SL | right | price, plus amber "(trail)" when trailed |
| 9 | Eff. Tgt | right | price |
| 10 | Trail | right | TrailCell (`:264-320`) |
| 11 | State | left | badge: open (default), rejected (destructive), configured and closed (outline) |
| 12 | Actions | right | "Close leg" |

TrailCell (`:264-320`) prints one of these:
- Not configured: "—".
- Active: amber "trailing @ {sl}" over "peak +{p} pts".
- Otherwise: "trails from {price}" or "trail pending", over "{peak} / {X} pts" (or "%"), followed by " · step {Y}" when a step is set.

Setup tab (`SetupTab`, `:599-796`)

| Item | Exact text |
| --- | --- |
| Card | "Strategy setup", "Full configuration as last saved. Edit when stopped.", outline sm "Edit" (disabled, title `Cannot edit while {status}`) |
| Rows | Name; Kind (raw: batch or signal); Universe; Underlying "{U} ({EX})"; Type; Entry time and Exit time (intraday); Product; Pricetype; Daily loss limit "₹{n.toFixed(2)}" or "off" (`:624-647`) |
| Legs card | "Legs", "{n} leg(s) configured." |
| Signal columns | # / Symbol / Exchange / Segment / Side (outline badge) / Qty (right, unit lot, lots, shares or units) / Expiry |
| Batch columns | # / Segment / Instrument (underlying, or "U · EX" on cash) / Pos / Qty (lots or shares) / Expiry / Type / Strike ("ATM (offset)", the number, or "—") |
| Scheduler on | Enabled "yes"; Days "MON, TUE, WED, THU, FRI"; "Start time (IST)"; "Auto-stop time (IST)"; "Default mode" (sandbox) (`:780-785`) |
| Scheduler off | "Scheduler is off. Strategy can still be started manually or via the webhook." |

Positions tab (`PositionsTab`, `:821-1077`)

| Item | Exact text and behaviour |
| --- | --- |
| Card | "Strategy positions" |
| Description, broker rows | "Broker quantities are overlaid on every attributable unresolved owner across all runs. Rows marked local/unreconciled were omitted by the broker book or cannot be divided safely; broker/shared is the undivided contract aggregate." |
| Description, broker down | "The broker did not answer, so these are net positions derived from this strategy's filled orders." |
| Description, no broker rows | "Net positions derived from this strategy's filled orders." |
| Description suffix | " Run #{id}." is appended to each description |
| Tiles (`:955`, 2 columns, `sm:` 4) | "Realized (this run)", "Unrealized", "Run total", and "Cumulative realized" (border 2, bold, caption "Lifetime across all runs") |
| States | "Loading…"; empty: "No positions for the current run." |

Positions table: 10 columns.

| # | Column | Align | Cell |
| --- | --- | --- | --- |
| 1 | Symbol | left | mono |
| 2 | Exchange | left | |
| 3 | Product | left | badge |
| 4 | Source | left | badge: broker, broker/shared or local/unreconciled |
| 5 | Side | left | badge: long (default), short (destructive), flat (secondary), "Unavailable" |
| 6 | Net Qty | right | |
| 7 | Avg Entry | right | |
| 8 | LTP | right | |
| 9 | Unrealized | right | toned |
| 10 | Realized (lifetime) | right | title "Lifetime realized on this contract across all runs" |

A sandbox run reads the sandbox books, and a live run reads the broker (`openalgo/services/strategy_module/views.py:24-31`, `:517-560`).

Orders tab (`OrdersTab`, `:1232-1393`). The notices show in this order:
- No run (amber outline): "Broker orderbook was not requested because no strategy run is available. Showing recorded strategy audit data, which is not broker confirmation."
- Loading: "Loading broker orderbook...".
- Unavailable: "Broker unavailable — showing recorded strategy audit, which may lag."
- Otherwise the card "Broker-confirmed orders", with description "Broker status, quantity and prices are primary. Strategy context is attached only by an exact, unique broker order id. Run #{id}."
- Empty: "Broker reports no orders for run #{id}."

Orders table: 16 columns.

| # | Column | Cell |
| --- | --- | --- |
| 1 | Broker time | as the book sends it, or "Unavailable" |
| 2 | Broker order id | mono |
| 3 | Run | "#{n}" |
| 4 | Leg | |
| 5 | Kind | |
| 6 | Symbol | |
| 7 | Exchange | |
| 8 | Action | |
| 9 | Product | |
| 10 | Qty | right |
| 11 | Price | right |
| 12 | Trigger | right |
| 13 | Broker status | badge: complete default, rejected destructive, cancelled outline, others secondary |
| 14 | Local status/ref | "{status} / {position_ref}"; the ref is a 32-character id |
| 15 | Local rejection | destructive |
| 16 | Reconciliation | "Matched", "Disagrees: {list}", "Ambiguous local identifier" or "Unmatched broker row" (`:1225-1230`) |

Missing numbers print "Unavailable" (`brokerNumber`).

The audit card follows (`LocalOrderAudit`, `:1083-1142`):
- Title "Strategy audit records"; description "Recorded by the strategy engine. These rows are local audit history, not broker confirmation."
- 9 columns: Placed | Kind (mono badge) | Leg | Symbol | Action | Qty | Status (badge) | Broker order id | Reject reason (destructive).

Trades tab (`TradesTab`, `:1395-1552`)
- The same notices, with "tradebook" in place of "orderbook".
- Card "Broker-confirmed trades", description "Broker fill quantity, average price and trade value are primary. Run #{id}."
- Empty: "Broker reports no trades for run #{id}."
- 15 columns: Broker time | Broker order id | Run | Leg ("Leg n") | Kind | Symbol | Exchange | Action | Product | Qty | Average price | Trade value | Local status/ref | Local rejection | Reconciliation.
- Audit card (`LocalTradeAudit`, `:1148-1223`):
  - Title "Strategy audit records", description "Filled rows recorded by the strategy engine. These are local audit history, not broker confirmation."
  - "Loading…"; empty "No trades yet."
  - 10 columns: Filled | Run (#n) | Kind | Symbol | Exchange | Action (badge: BUY default, SELL destructive) | Qty | Executed Price | Trade Value | Order ID.

Events tab (`EventsTab`, `:1558-1600`)
- Empty: "No events yet. Every state change writes one row."
- Card "Audit trail", description "Every event the strategy module publishes lands here, newest first."
- A grid with columns 170 / 140 / 60 / rest:
  - timestamp (mono 12);
  - kind (mono outline badge);
  - severity (mono 10, coloured: critical red, warn amber, info muted);
  - message (pre-wrap).

Engine messages, for sample rows (`openalgo/services/strategy_module/engine.py`):
- "Run started in {mode} mode ({trigger_source})"
- "Entry {action} {qty} {symbol} placed"
- "Entry rejected on leg {id}: {error}"
- "Exit {action} {qty} {symbol} placed ({kind})"
- "Stop requested ({reason}); exit orders are being attempted"
- "Run stopped ({reason})"
- "Leg {n} asked for the {rank} expiry; the chain lists only {date}, which was used" (warn)
- "Scheduled live start refused: live trading is not enabled for this strategy" (warn)
- "Webhook token rotated"

Risk tab (`RiskTab`, `:1618-1739`)

| Item | Exact text |
| --- | --- |
| Card | "Strategy-level risk", "Overall SL and Overall Target trigger exits from LTP-based MTM. MARKET orders fill at the available bid/ask, so final realized P&L can differ from the trigger value." |
| Rows | "Overall SL" "₹{n} MTM" or "off"; "Overall Target" the same; "Trail-SL-to-entry" "enabled" or "off" |
| Lock profit on | separator, then "Lock-profit mode" ("Lock (static floor)" or "Lock + Trail (rising floor)"), "If profit reaches" ₹, "Lock floor" ₹, "Trail step" ₹ |
| Lock profit off | "Lock-profit" off |
| Per-leg card | "Per-leg risk", 6 columns: # / Type (outline badge "{pos or side} · {segment} · {CE or PE}") / Measured in (badge "% of entry" default or "points" secondary) / Stop loss / Target / Trail X / Y ("{x} pts / {y} pts" or "— / —") |
| Value format | `formatRiskValue`: "—", "n%" or "n pts" |

Webhook tab (`WebhookTab`, `:1745-1854`)

| Item | Exact text and behaviour |
| --- | --- |
| Card | "TradingView webhook", "The URL carries a per-strategy secret token. The token is shown once on create or rotate, and stored only as a hash." |
| URL | "Webhook URL (token redacted)": read-only `{origin}/strategy/webhook/••••••••••••`; hint "Lost the token? Rotate it below; the previous one stops working immediately." |
| Signal: heading | "TradingView alert payloads (one per signal action)" |
| Signal: explanation | "Each TradingView alert sends one of the four payloads below. Mismatched signals (a long_exit on a flat leg) are no-ops, so a repeated alert is safe." |
| Signal: payloads | four labelled pre blocks: Long entry (green), Long exit (amber), Short entry (red), Short exit (amber), each `{"action":"long_entry","leg_id":1}` and so on |
| Batch: heading and body | "TradingView alert message body" with `{"action":"start","mode":"sandbox"}` |
| Batch: stop line | `Send {"action":"stop"} to square off and finalize the run.` |
| Locked | destructive strip: "The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." |
| Rotate | outline "Rotate token" ("Rotating…"); acts at once, no confirm |
| Rotated dialog (`:3030-3065`, `sm:max-w-2xl`) | "New webhook token — copy now"; "The previous token stops working immediately. This one is shown once."; "New webhook URL" with "Copy"; "Done" |

History tab (`HistoryTab`, `:1872-2521`)

Empty: "No history yet. Each completed entry+exit will appear here as one trade row."

Card "Strategy performance"
- Description, by filter:
  - All: "Aggregated across every closed trade — all runs, all days, both modes."
  - Live: "Live trades only — real money, real broker."
  - Sandbox: "Sandbox trades only — paper P&L, no real money."
- Segmented "All (n)", "Live (n)", "Sandbox (n)".
- Empty: "No {mode} trades yet."

Tiles, in a grid of 2 columns, `sm:` 4, `lg:` 5:

| Row | Tiles |
| --- | --- |
| Row 1 | "Trades"; "Win rate" (`{n.toFixed(1)}%`, toned: 50 and over good, over 0 warn, else bad); "Wins / Losses" (with " (+n scratches)"); "Total P&L" (bold); "Avg P&L / run" |
| "Winner / loser profile" | "Avg win"; "Avg loss"; "Reward / Risk" (∞ or —); "Profit factor"; "Best / Worst" |
| "Risk & behaviour" | "Max drawdown"; "Worst losing streak" ("n loss" or "n losses"); "Best winning streak" ("n win" or "n wins"); "Avg trade duration" (m, h or d); "Gross win / loss" |
| "Exit reasons" | chips: kind badge, "count (pct%)", toned P&L |

Card "By mode"
- Description: "Sandbox trades are paper; live trades touched real money. Win rate counts a multi-leg basket as one trade attempt."
- Two panels: LIVE (red tint) and SANDBOX (blue tint).
- Each panel shows "n trades · m legs" and three stats: "Net P&L", "Win rate", "Wins / Total".

Card "Trade summary (per run)"
- Description: "One row per run (= one trade attempt). Net P&L is the sum of every leg's round-trip in that run."
- 8 columns: Run | Mode | Legs | Entry (first leg) | Exit (last leg) | Duration | Exit kinds | Net P&L.
- Empty: "No closed runs yet."

Card "Leg detail"
- Description: "One row per leg round-trip, FIFO-matched within each leg. Useful for diagnosing which leg of a basket carried the run's P&L."
- 11 columns: Run | Mode | Symbol (with the exchange muted) | Side (long or short badge) | Qty | Entry time | Entry | Exit time | Exit | Exit kind | P&L.
- Empty: "No closed trades yet — open positions will appear here once they exit."

Card "Run history" (when runs exist)
- Description: "Every Start spawns a run row; each row aggregates the leg trades above into a single finalised P&L."
- 7 columns: Run # | Mode | Started | Stopped | Reason (mono badge, e.g. overall_target) | Trigger (manual, webhook or scheduler) | P&L (`toFixed(2)`, unsigned).

Dialogs

| Dialog | Source | Exact text and buttons |
| --- | --- | --- |
| Start run | `:2927-2978`, `sm:max-w-sm` | Title "Start run — pick mode"; description "Live mode places real broker orders. Sandbox mode is paper-only." |
| | | Segmented "SANDBOX" / "LIVE". LIVE is disabled unless live-enabled, with title "Enable live mode on the strategy first". |
| | | Amber note: "Strategy isn't live-enabled. Use "Enable LIVE" on the detail page to unlock live mode." |
| | | Buttons "Cancel" and "Start sandbox" or "Start live" ("Starting…") |
| Enable LIVE | `:2982-2990` | "Enable LIVE mode?" / "Live mode places real broker orders with real margin. Once enabled, any scheduled, webhook or manual start with mode=live will reach your broker. This is recorded in the audit trail." / "Cancel", "Enable LIVE" |
| Stop | `:2993-3001` | "Stop and close all positions?" / "Requests MARKET exits for every open leg. The run is finalised only after broker fills confirm the strategy is flat; until then the stop remains pending and retryable." / "Cancel", "Stop & close positions" |
| Delete | `:3004-3012` | "Delete this strategy?" / "Permanently removes the strategy and its audit trail." / "Cancel", "Delete" |
| Kill switch | `:3015-3023` | "Activate kill switch?" / "Immediately locks the webhook so external TradingView signals are refused, then requests MARKET exits for open positions. The run is finalised only after broker fills confirm the strategy is flat; pending or refused exits remain visible and retryable." / "Cancel", "KILL" |
| Confirm look | `:208-252` | `sm:max-w-sm`; verb button shows "Working…" while loading |

Toasts (`:2584-2689`)

| Action | Exact text |
| --- | --- |
| Start | warning "Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS."; warning "Run started, but {n} leg(s) were rejected. See the Orders tab."; success "Run started — {n} legs placed"; error "Start failed" |
| Stop | "Run stopped" or "Stop requested — exit orders are pending"; error "Stop failed" |
| Close leg | "Leg closed — last open leg, run stopped" or "Leg close requested — exit order is pending"; error "Close-leg failed" |
| Rotate | error "Failed to rotate token" |
| Live mode | "Live mode enabled" / "Live mode disabled"; error "Could not change the mode" |
| Kill switch | warning: the server message, or "Webhook locked and open legs closed", "Webhook locked; exit fills pending", "Webhook locked; flattening was not confirmed"; error "Kill switch failed" |
| Unlock | "Webhook unlocked - signals will be accepted again"; error "Unlock failed" |
| Delete | "Strategy deleted", then go to `/strategy`; error "Delete failed" |
| Copy | "Copied URL" |

What updates live:
- The Live tab: tiles, sub line and the legs table, via the strategy room, or polling every 5 s.
- The live state badge.
- The strategy, orders, runs and events queries every 15 s while running.
- The broker books every 5 s on an open Positions, Orders or Trades tab.
- Event rows arrive as `strategy_event`.

### 3.4 Markets

Indian only (section 0.4):
- ₹ in Setup and Risk.
- IST in Setup's scheduler rows and in every timestamp.
- Lot and share units in Qty.
- No crypto row.

### 3.5 Today's layout and what is wrong for a trader

- Layout today:
  - Header: a `flex-wrap` row with the title block left and up to seven buttons right.
  - At 1440 the buttons alone are about 640 wide, so they wrap under the title once the name and badges are long.
  - Tabs: a transparent pill list that wraps.
  - Live tab: two stacked cards. The tile row is `grid-cols-3` at every width, so on a phone the three 24 mono figures squeeze into about 110 each. The legs table has 12 columns and scrolls sideways.
  - Estimated at 1440 x 900: navbar 56, padding 24, header about 120, meta 20, tabs 40, gaps 72, Live P&L card about 200, legs card header 76, table header 40. The first leg row sits near 650, so about 5 legs are above the fold.
- Problems:
  - KILL SWITCH, Delete and Enable LIVE share the same red, side by side; the emergency button does not stand apart.
  - "Starts on its first signal" explains itself only on hover.
  - The live state is a 10px badge in the card corner.
  - Peak, Trough and Updated are 12 muted text.
  - On a phone, KILL SWITCH and Stop wrap into a block of seven buttons.
  - The audit tables have 15 and 16 columns with 32-character refs.
  - History's tile grid has 15 tiles with three tone colours.
  - LIVE is red and SANDBOX blue in By mode, so mode reads like money.

### 3.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824)

1. **Header band, 116, drawn locally on hairlines:**
   - Line 1 (16): the universe label (12, text2).
   - Line 2 (32): the title (24 / 600) on the left. Actions on the right, at height 32:
     - "KILL SWITCH": danger, always first, separated from the rest by a 16 gap and a 1px vertical hairline.
     - The state action:
       - "Start run" (primary); or
       - "Stop & Close Positions" (danger-outline); or
       - for signal, the text "Starts on its first signal" (12, text2) with its explanation in a `Tooltip` and an info `Tag`-sized help mark; or
       - "Unlock webhook" (secondary) when locked.
     - "Enable LIVE" (danger-outline) or "Disable LIVE" (secondary), only when stopped.
     - "Edit" (secondary).
     - "Delete" (danger-outline).
     - "Back" (ghost).
     - Disabled states keep their reason as a `Tooltip`.
   - Line 3 (24):
     - Left: tags.
       - `StatusPill` (CaV) for the status.
       - `Tag` (CaT) mono for the mode: "LIVE-enabled" warning soft, "SANDBOX-only" neutral.
       - "WEBHOOK LOCKED" loss solid.
       - "Signal mode" info soft.
       - Type, the direction or "{U} · {EX}", and the product as neutral outline Tags.
     - Right, in 12 text2 with mono figures: "Created 15 Dec 2026, 18:42:10 IST · Updated 17 Dec 2026, 09:35:02 IST · Current run: #42".
2. **Tabs, 40:** `Tabs` (Ca1J) size 40 with the nine tabs in order, an underline on the current tab, and a hairline below.
3. **Live tab:**
   - `SectionPanel` (Ca29) "Live P&L", header 40:
     - The description is `meta`.
     - On the right is the live state, drawn as a `StatusPill`: live = working "live", connecting = working "connecting", polling = unknown "polling", error = failed "error", idle = off "idle". Its hint is a `Tooltip`, and the polling hint also shows as a 12 text2 line under the header while polling, because it changes how fresh the figures are.
     - Content: `StatStrip` (Ca30) size xl, three cells "Realized", "Unrealized" and "Total P&L", each a `Stat` (Ca26) with `SignedValue` look.
     - Under the strip, one 28 row of 12 text: "Peak: +812.25", "Trough: -146.25", "Updated: 17 Dec 2026, 14:35:08 IST", with mono figures and the text kept intact for the tests.
     - Height about 40 + 88 + 28 = 156.
   - `SectionPanel` "Legs", header 40, with the description as meta, then `DataTable` (Ca2Z) density 36, inset 16, twelve columns:

     | Column | Width | Align | Cell |
     | --- | --- | --- | --- |
     | # | 40 | left | |
     | Symbol | flexible, about 200 | left | mono |
     | Pos | 56 | left | Tag B buy or S sell, Long buy, Short sell, Both neutral |
     | Qty | 64 | right | |
     | Entry | 88 | right | |
     | LTP | 88 | right | |
     | MTM | 104 | right | SignedValue |
     | Eff. SL | 112 | right | with "(trail)" in the warning tone |
     | Eff. Tgt | 88 | right | |
     | Trail | 144 | right | two 12 lines |
     | State | 88 | left | StatusPill: open working, closed done, rejected failed, configured off |
     | Actions | 96 | right | "Close leg" secondary 24; disabled reason as a Tooltip |

     Rows above the fold: (824 - 116 - 40 - 156 - 40 - 32) / 36 = 12. Every leg (up to 10) is visible.
4. **Other tabs:** one or two SectionPanels each, with tables at density 32 (audit) or 36 (positions). The detail per tab:
   - Setup: two columns. Left: "Strategy setup" as a `KeyValueList` (Ca27) with 1 column and mono values, and "Scheduler" under it. Right: "Legs" as a DataTable. The panel action is "Edit" secondary 28.
   - Positions:
     - the four tiles as a `StatStrip` md, with "Cumulative realized" set off by a 2px left rule and its caption "Lifetime across all runs";
     - then the 10-column table at density 36 (Source as neutral outline Tag; Side as buy or sell Tag, flat neutral);
     - the description as panel meta, which wraps.
   - Orders and Trades:
     - notices as `InlineAlert` (Ca14): warning for "no run" and "unavailable", info for loading;
     - then "Broker-confirmed orders" with a 16-column DataTable at density 32 and 12 type. At 1168 it scrolls sideways by about 500, with the first two columns (Broker time, Broker order id) frozen and the scrollbar visible. Local status/ref is mono 12 and wraps at 160.
     - then "Strategy audit records" (9 or 10 columns, fits).
   - Events: a DataTable-like list at density 32, columns 176 / 160 / 72 / flexible. Severity is a `Tag` mono: critical loss soft, warn warning soft, info neutral. The message wraps.
   - Risk: "Strategy-level risk" as a KeyValueList with 2 columns, and "Per-leg risk" as a DataTable with 6 columns.
   - Webhook: the URL as a read-only mono Input with its hint. The four signal payloads go in a 2 x 2 grid of pressed-ground pre blocks, each labelled with a Tag: Long entry and Short entry as buy and sell outline, the exits neutral. These are sides, not money. The locked strip is an `InlineAlert` loss. "Rotate token" is secondary 32.
   - History:
     - the filter `Segmented` in the panel actions;
     - three StatStrips of 5 cells (md) under micro captions "Winner / loser profile" and "Risk & behaviour";
     - Exit reasons as Tag chips with counts and SignedValue;
     - "By mode" as two panels side by side, marked by a mono Tag "LIVE" (warning soft) and "SANDBOX" (neutral), not by tinted grounds;
     - the three tables at density 32 with signed P&L.
5. **Dialogs:**
   - `Dialog` (Ca15), width 400, `closable: false`, for the four confirms. The verb button is danger for "Enable LIVE", "Stop & close positions", "Delete" and "KILL"; "Cancel" is secondary.
   - Start run: width 400, the SANDBOX / LIVE `Segmented`, the note as an `InlineAlert` warning, and the primary "Start sandbox" or "Start live" (danger when LIVE is chosen).
   - Rotated token: width 672, like the wizard's token dialog.

Why:
- The emergency button is first and alone.
- Exactly one primary appears, and only when there is something to start.
- The live state is named in words where the trader looks.
- All legs fit above the fold.
- The Live P&L stays inside the Live tab, because the tests read one "Unrealized" per screen.

Tablet 1024 x 768 (body 968 x 692, padding 12)
- Header band 128:
  - Line 2 holds the title and the actions at 32; they fit, at about 220 + 526.
  - The meta moves to its own 16 line under the tags.
- Tabs 40, all nine fit (about 760).
- Live P&L: StatStrip size lg, height about 36 + 72 + 24 = 132.
- Legs: DataTable density 32. Columns:

  | Column | Width |
  | --- | --- |
  | # | 32 |
  | Symbol | 152 |
  | Pos | 48 |
  | Qty | 56 |
  | Entry | 72 |
  | LTP | 72 |
  | MTM | 88 |
  | Eff. SL | 88 |
  | Eff. Tgt | 72 |
  | Trail | 120 |
  | State | 64 |
  | Actions | 80 |

  The widths fill 944. Rows above the fold: (692 - 128 - 40 - 132 - 36 - 28) / 32 = 10.
- Audit tables scroll sideways with frozen first columns, as on desktop.

Tablet 768 x 1024 (body 712 x 948)
- The header wraps the actions to their own line at 36: KILL SWITCH first, then the state action, then the rest, with Delete at the far right.
- The tabs scroll sideways (9 x about 84).
- The legs table freezes # and Symbol (184) and scrolls the rest sideways by about 260. The source column order is kept; MTM still shows without scrolling, at about 432 to 520 from the left (184 + 48 + 56 + 72 + 72).

Phone 390 x 844 (body 390 x 644)
1. **Header, 12 padding.** The title in the PhoneTopBar is the strategy name. In the body:
   - The universe label (12, text2).
   - One tag line: status, mode, plus "WEBHOOK LOCKED" or "Signal mode" when present.
   - One 12 text2 line: type, the direction or "{U} · {EX}", and the product joined by " · ". This is a departure from tags (section 6).
   - The meta line (12, text2, wraps).
   - The action row, 44:
     - "KILL SWITCH" danger, about 132;
     - the state action: "Start run" primary, "Stop & Close Positions" danger-outline, "Unlock webhook" secondary, or for signal the 12 text2 line "Starts on its first signal" with its explanation as a second visible line;
     - an `IconButton` (Ca1D) 44 "More", opening a `Menu` (Ca1H) with Enable LIVE or Disable LIVE, Edit, Delete (destructive row), Back, and Unlock webhook when locked while running. Disabled rows show their reason as a 12 text2 second line.
   - Proposal (section 7): the action row stays pinned under the PhoneTopBar while scrolling.
2. **Tabs**, 44 band: Tabs size 40, scrolling sideways, with a fade at the right edge.
3. **Live tab:**
   - "Live P&L" panel: header with the live StatusPill. Total P&L as a `Stat` xl hero, full width. Then Realized and Unrealized as two cells on a hairline. Then Peak, Trough and Updated as three 12 lines.
   - "Legs" as `PhoneListRow` (Ca52), one per leg:
     - Line 1: "1 NIFTY29DEC2626300CE" (mono 14) and the Pos Tag; on the right, MTM signed.
     - Line 2: "Qty 75", "Entry 71.80", "LTP 62.40"; on the right, the State pill.
     - Line 3: "Eff. SL 106.80 (trail)", "Eff. Tgt 21.80", then the trail text; on the right, "Close leg" secondary 44, or the disabled reason as 12 text2.
   - Above the fold: the header and actions (about 190), tabs 44, Total P&L and the two cells (about 150). The legs start near 390 and about two are visible.
4. **Other tabs on the phone:**
   - Positions: list rows. Line 1: symbol and Side Tag, with Unrealized at the right. Line 2: Net Qty, Avg Entry, LTP. Line 3: Exchange, Product, Source, with Realized (lifetime) at the right.
   - Orders, Trades and the History tables: sideways-scrolling DataTables at density 32, with the first column frozen. Nothing is hidden, and they stay tables.
   - Events: stacked rows. Line 1: the timestamp, kind Tag and severity Tag. Line 2: the message.
   - Setup and Risk: KeyValueList with 1 column.
   - Webhook: the payload blocks stacked.
   - History: the StatStrips as 2-column grids.
5. **Dialogs** are `Dialog` 358 wide with buttons 44 side by side. Start run's Segmented is 44.

The phone lists for Legs and Positions are a second markup path at implementation. The tests read `closest('tr')` on both (section 7).

Library components: AppShell Ca39, SectionPanel Ca29, Tabs Ca1J, StatStrip Ca30, Stat Ca26, SignedValue Ca1W, DataTable Ca2Z, KeyValueList Ca27, StatusPill CaV, Tag CaT, Button CaS, IconButton Ca1D, Menu Ca1H, Segmented Ca1I, Input Ca1E, InlineAlert Ca14, Dialog Ca15, Tooltip Ca12, EmptyState Ca17, ErrorState Ca18 (`action: ''`), Skeleton Ca10, Toast Ca13, PhoneListRow Ca52, PhoneTopBar Ca32, PhoneBottomBar Ca33.

Drawn locally:
- the header band (PageHeader has no eyebrow, tag line or meta slot);
- the Peak, Trough and Updated row;
- the TrailCell;
- the payload blocks;
- the "By mode" pair;
- frozen columns;
- the phone action row.

### 3.7 Sample data

**Strategy "NIFTY iron condor"** (id 7 in the URL is fine)
- Weekly & Monthly Expiries; status running; SANDBOX-only; intraday; "NIFTY · NSE_INDEX"; MIS.
- Created 15 Dec 2026, 18:42:10 IST · Updated 17 Dec 2026, 09:35:02 IST · Current run: #42.
- Run #42 is sandbox, started by the scheduler at 17 Dec 2026, 09:35:00 IST. NIFTY spot is 26,012.45, ATM 26,000, lot size 75.

Live P&L:
- Realized `--` (zero, live formatter); Unrealized +547.50; Total P&L +547.50.
- Peak: +812.25. Trough: -146.25. Updated: 17 Dec 2026, 14:35:08 IST.
- State: live.

| # | Symbol | Pos | Qty | Entry | LTP | MTM | Eff. SL | Eff. Tgt | Trail | State |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | NIFTY29DEC2626300CE | S | 75 | 71.80 | 62.40 | +705.00 | 106.80 (trail) | 21.80 | trailing @ 106.80 / peak +12.60 pts | open |
| 2 | NIFTY29DEC2626500CE | B | 75 | 32.25 | 27.15 | -382.50 | -- | -- | -- | open |
| 3 | NIFTY29DEC2625700PE | S | 75 | 66.40 | 58.90 | +562.50 | 106.40 | 16.40 | trails from 56.40 / 9.30 / 10 pts · step 5 | open |
| 4 | NIFTY29DEC2625500PE | B | 75 | 36.10 | 31.60 | -337.50 | -- | -- | -- | open |

Check: MTM = (entry - LTP) x 75 for short legs and (LTP - entry) x 75 for long legs. The sum is +547.50.

Positions tab, Run #42:
- Description: the broker-rows sentence with " Run #42.". In a sandbox run the "broker" is the sandbox book.
- Tiles: Realized (this run) `--`; Unrealized +547.50; Run total +547.50; Cumulative realized -75.00.

| Symbol | Exchange | Product | Source | Side | Net Qty | Avg Entry | LTP | Unrealized | Realized (lifetime) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NIFTY29DEC2626300CE | NFO | MIS | broker | short | -75 | 71.80 | 62.40 | +705.00 | 0.00 |
| NIFTY29DEC2626500CE | NFO | MIS | broker | long | 75 | 32.25 | 27.15 | -382.50 | 0.00 |
| NIFTY29DEC2625700PE | NFO | MIS | broker | short | -75 | 66.40 | 58.90 | +562.50 | 0.00 |
| NIFTY29DEC2625500PE | NFO | MIS | broker | long | 75 | 36.10 | 31.60 | -337.50 | 0.00 |

Orders tab, "Broker-confirmed orders" for Run #42:
- Sandbox order ids are "YYMMDD" plus the millisecond of the day (`openalgo/sandbox/order_manager.py:1493-1505`).
- Broker time is as the sandbox book sends it.
- Local status/ref is "filled / " plus a 32-character id, e.g. "filled / 4f6c2a9e8b1d4c3a9e7f5b2d1c0a8e6f".

| Broker time | Broker order id | Run | Leg | Kind | Symbol | Exchange | Action | Product | Qty | Price | Trigger | Broker status | Reconciliation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 09:35:01 | 26121734501114 | #42 | 1 | entry | NIFTY29DEC2626300CE | NFO | SELL | MIS | 75 | 71.80 | 0.00 | complete | Matched |
| 2026-12-17 09:35:01 | 26121734501162 | #42 | 2 | entry | NIFTY29DEC2626500CE | NFO | BUY | MIS | 75 | 32.25 | 0.00 | complete | Matched |
| 2026-12-17 09:35:01 | 26121734501209 | #42 | 3 | entry | NIFTY29DEC2625700PE | NFO | SELL | MIS | 75 | 66.40 | 0.00 | complete | Matched |
| 2026-12-17 09:35:01 | 26121734501257 | #42 | 4 | entry | NIFTY29DEC2625500PE | NFO | BUY | MIS | 75 | 36.10 | 0.00 | complete | Matched |

Trades: the same four fills. Trade values are 5,385.00, 2,418.75, 4,980.00 and 2,707.50.

Events, newest first:

| Time | Kind | Severity | Message |
| --- | --- | --- | --- |
| 17 Dec 2026, 09:35:01 IST | leg_entry_placed | info | Entry BUY 75 NIFTY29DEC2625500PE placed |
| 17 Dec 2026, 09:35:01 IST | leg_entry_placed | info | Entry SELL 75 NIFTY29DEC2625700PE placed |
| 17 Dec 2026, 09:35:01 IST | leg_entry_placed | info | Entry BUY 75 NIFTY29DEC2626500CE placed |
| 17 Dec 2026, 09:35:01 IST | leg_entry_placed | info | Entry SELL 75 NIFTY29DEC2626300CE placed |
| 17 Dec 2026, 09:35:00 IST | run_started | info | Run started in sandbox mode (scheduler) |

Risk tab:
- Overall SL "₹3000.00 MTM"; Overall Target "₹2500.00 MTM"; Trail-SL-to-entry "off".
- Lock-profit mode "Lock + Trail (rising floor)"; If profit reaches ₹1500.00; Lock floor ₹750.00; Trail step ₹250.00.
- Per-leg rows:
  - legs 1 and 3: "S · options · CE" (and PE), "points", "40 pts", "50 pts", "10 pts / 5 pts";
  - legs 2 and 4: "B · options · CE" (and PE), "points", "—", "—", "— / —".

Setup tab:
- Daily loss limit "₹5000.00".
- Scheduler: Enabled yes; Days "MON, TUE, WED, THU, FRI"; Start time (IST) 09:35; Auto-stop time (IST) 15:15; Default mode sandbox.

History, closed sandbox runs:

| Run # | Mode | Started | Stopped | Reason | Trigger | P&L |
| --- | --- | --- | --- | --- | --- | --- |
| 42 | sandbox | 17 Dec 2026, 09:35:00 IST | -- | -- | scheduler | -- |
| 41 | sandbox | 16 Dec 2026, 09:35:00 IST | 16 Dec 2026, 15:15:04 IST | eod | scheduler | +1,312.50 |
| 40 | sandbox | 15 Dec 2026, 09:35:00 IST | 15 Dec 2026, 11:02:47 IST | overall_sl | scheduler | -2,250.00 |
| 39 | sandbox | 12 Dec 2026, 09:35:00 IST | 12 Dec 2026, 13:20:15 IST | overall_target | scheduler | +862.50 |

Strategy performance (All (3)):

| Group | Values |
| --- | --- |
| Row 1 | Trades 3; Win rate 66.7%; Wins / Losses 2 / 1; Total P&L -75.00; Avg P&L / run -25.00 |
| Winner / loser profile | Avg win +1,087.50; Avg loss -2,250.00; Reward / Risk 0.48; Profit factor 0.97; Best / Worst +1,312.50 / -2,250.00 |
| Risk & behaviour | Max drawdown -2,250.00; Worst losing streak "1 loss"; Best winning streak "1 win"; Gross win / loss +2,175.00 / -2,250.00 |
| Exit reasons | exit_eod 4 (33%) +1,312.50; exit_overall_sl 4 (33%) -2,250.00; exit_overall_target 4 (33%) +862.50 |

The two series do not break down by leg, so draw durations from the run times.

By mode:
- LIVE: "0 trades · 0 legs".
- SANDBOX: "3 trades · 12 legs", Net P&L -75.00, Win rate 66.7%, Wins / Total 2 / 3.

**Second detail board, "RELIANCE trend":**
- Stocks – Cash / F&O; running; LIVE-enabled; Signal mode; intraday; Long+Short; MIS.
- Run #43, live, started by webhook.
- One leg: RELIANCE, Pos "Both" (the leg was opened long), Qty 250, Entry 1,531.40, LTP 1,543.25, MTM +2,962.50, Eff. SL 1,519.40, Eff. Tgt 1,561.40, Trail "trails from 1,539.40 / 11.85 / 8 pts · step 4", open.
- This matches the spec's RELIANCE MIS +250 position and the 13:48:12 BUY MARKET fill.
- The broker order id is a plainly sample number "261217000048213".
- Webhook tab: the four payloads with `"leg_id":1`.

**Rotated token sample:** the same fake form as 2.7.

---

## 4. /strategy/:id/edit (`pages/strategy/Edit.tsx`)

### 4.1 Who comes here and what for

A trader changing a stopped strategy: risk values, legs, timing or the schedule. The kind is locked. Saving commits at once and returns to the detail page.

### 4.2 Priority

The same as the wizard (2.2), plus the refusal state. A running strategy cannot be edited, and the page says so before the form is shown.

### 4.3 Inventory

| State | Source | Exact text and behaviour |
| --- | --- | --- |
| Loading | `Edit.tsx:30` | "Loading strategy…" (centred, 48 above and below) |
| Error, or an invalid id | `:33-44` | card: "Failed to load strategy." (destructive) and outline button "Back to list" (to `/strategy`) |
| Running | `:49-63` | card: "This strategy is currently running. Stop it before editing." ("running" mono, the live status word) and outline button "Back to detail" |
| Otherwise | `:65` | the wizard with `editing` |

Wizard differences in edit:
- Title `Edit "{name}"`, plus the edit description (2.3).
- Kind description "Kind is locked after the strategy is created.", with the other tile disabled.
- "Save changes" in place of "Save and Continue".
- Cancel returns to `/strategy/{id}`.
- No token dialog.
- Success toast "Strategy updated", then go to the detail page. Error: "Failed to update strategy".
- The Scheduler footer note about a new token still shows (section 6).

### 4.4 Markets

As 2.4. No crypto row.

### 4.5 Today's layout and what is wrong for a trader

- The refusal and error states are small centred cards in the 1248 column, with no title or context: the trader does not see which strategy.
- The form has all the wizard's problems (2.5).

### 4.6 Proposed v3 layout

- The form: as 2.6, with the edit strings.
- The refusal state:
  - Keep the page frame with the top bar title `Edit "{name}"`. This uses the name the query already returned.
  - Show an `EmptyState` (Ca17) in the body with the source sentence and the action "Back to detail" (secondary). This is not an error; nothing failed.
- The error state: `ErrorState` (Ca18) with "Failed to load strategy." and the action "Back to list".
- Loading: Skeleton panels in the form's shape, with "Loading strategy…" as the spinner label.
- Phone: the same; the action is 44 and full width.

### 4.7 Sample data

Edit "NIFTY iron condor", stopped after run #42 ended (Run stopped (eod)), with the 2.7 values. Refusal board: "RELIANCE trend", running.

---

## 5. Board plan

Three looks per board (Live dark, Live light, Analyzer), 120 apart, as on Pa8. Device boards are exactly the device size, padding 0, one instance each, with the fold line on.

| Group | Rows (three looks each) |
| --- | --- |
| Desktop 1440 x 900 (PaA) | Strategies; New strategy (batch); New strategy (signal); Strategy detail, Live tab, NIFTY iron condor (sandbox run); Strategy detail, Live tab, RELIANCE trend (LIVE-enabled, live run); Edit "NIFTY iron condor" |
| Desktop tabs (one look each, rotate looks) | Setup; Positions; Orders (with the audit card); Trades; Events; Risk; Webhook (signal, locked strip); Webhook (batch); History |
| Tablet 1024 x 768 (PaG) | Strategies; New strategy (batch); Strategy detail, Live tab |
| Tablet 768 x 1024 (PaG) | Strategies (list rows); New strategy (batch); Strategy detail, Live tab |
| Phone 390 x 844 (PaM) | Strategies; New strategy (top, and scrolled to the legs); Strategy detail, Live tab; Strategy detail, Positions; Strategy detail, Orders (sideways table) |
| States (one look each, rotate looks) | See the list below |

States boards, one look each, rotating looks:
- **List:**
  - Loading
  - Error
  - Empty
  - Delete this strategy?
  - "Delete" disabled on a running row (reason visible)
- **Wizard:**
  - Strike picker (desktop dialog; phone sheet)
  - Token dialog
  - Validation toast
  - Lock-Profit open with Lock + Trail
  - Signal leg with the part-lot warning
  - Expiry "could not resolve"
  - Underlying search "No underlying matches “ABCD” on NSE."
- **Detail:**
  - Start run, pick mode (LIVE disabled, with the note)
  - Enable LIVE mode?
  - Stop and close all positions?
  - Activate kill switch?
  - Delete this strategy?
  - New webhook token: copy now
  - Header when the webhook is locked (WEBHOOK LOCKED, Unlock webhook, no Start run)
  - Signal strategy stopped ("Starts on its first signal")
  - Live state polling, with the hint line
  - Live state error
  - Stopped run ("Last run" description, "Stopped:" line, "0.00" figures)
  - Orders: no run notice
  - Orders: broker unavailable
  - Orders: "Broker reports no orders for run #42."
  - Positions: broker did not answer
  - History: empty
  - Leg rejected (State rejected, an "Entry rejected on leg 2: …" event)
  - Page states: Invalid strategy id, Loading, Failed to load strategy
  - Toasts: "Run started — 4 legs placed", "Stop requested — exit orders are pending", "Webhook locked; exit fills pending", "Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS."
- **Edit:**
  - Loading strategy…
  - Failed to load strategy.
  - Running refusal

Crypto rows: none (section 0.4).

---

## 6. Check against the boards, and departures

No boards exist yet. When they are drawn, check them against the inventory, and check these points in particular.

### 6.1 Easy to miss in the source

1. KILL SWITCH shows in every state, running or stopped, locked or not (`Detail.tsx:2752`).
2. A signal strategy never shows "Start run". It shows "Starts on its first signal" (`:2782-2789`).
3. When the webhook is locked, "Start run" and the signal hint are hidden, and "Unlock webhook" appears (`:2764`, `:2779`).
4. Enable LIVE and Disable LIVE show only when stopped (`:2800-2818`). Disable LIVE has no confirm.
5. Rotate token and Close leg act at once, with no confirm.
6. The Live P&L zero rule:
   - running, or any live tile: 0 prints "—" (v3 `--`);
   - a stopped run: 0 prints "0.00".
   - The list follows the same rule (finalised rows use `formatPnl`).
7. "Unavailable" in broker columns is a word, not a missing-value dash.
8. "Broker-confirmed orders" and "Broker-confirmed trades" are titled the same for a sandbox run, whose book is the sandbox's (section 7).
9. The intraday timing note says "signals" for batch strategies too (`Wizard.tsx:1700-1703`).
10. "Trail SL — X (pts)" keeps "(pts)" on a % leg (`Wizard.tsx:542`, `:941`), while Stop Loss and Target follow the unit. TrailCell shows "%" on such a leg (`Detail.tsx:276`). Draw the source; it is listed in section 7.
11. The Scheduler footer note about a new token shows in edit too (`Wizard.tsx:1955-1958`).
12. The strike picker title prints the raw rank key ("monthly", "weekly").
13. Run history P&L is unsigned in the source (`toFixed(2)`); v3 signs it.

### 6.2 Invented or changed (departures the owner should see; keep unless he objects)

1. Missing values `--` instead of "—" everywhere. Formatters and tests change at implementation (`strategy_module.test.ts:282-321`, `Detail.test.tsx:715`).
2. Grouped figures, e.g. "2,707.50". Tests pin "2525.00" (`Detail.test.tsx:1116`), so it is a formatter and test change.
3. Run history P&L signed.
4. The list's "Tab" column folds into the Name cell as a second line. The "Tab" header disappears; the universe label is unchanged.
5. The phone list rows for Strategies, Legs and Positions are a second markup path (tests read `tr`). Phone audit tables stay tables.
6. Tones:

   | Item | Source | v3 |
   | --- | --- | --- |
   | "LIVE-enabled" | destructive red | warning soft |
   | "SANDBOX-only" | secondary | neutral |
   | "Signal mode" | blue-600 | info soft |
   | "WEBHOOK LOCKED" | | stays loss |
   | Win-rate tiles | tinted | ink |
   | By mode panels | red and blue tints | mono Tags |
   | Long entry, Short entry payloads | green, red | buy, sell |
   | Exit payloads | amber | neutral |
   | Severity | coloured text | Tags |

7. Status and live state are drawn as StatusPill dots with the source words. The source uses solid badges.
8. KILL SWITCH stands apart from the other buttons (gap and hairline). "Stop & Close Positions" becomes danger-outline (source: outline). Delete becomes danger-outline (source: destructive filled). Enable LIVE becomes danger-outline (source: destructive filled). KILL SWITCH is the only solid danger.
9. Phone: Edit, Enable or Disable LIVE, Delete and Back move into a "More" menu. The type, direction or underlying, and product tags become one text line. The action row may be pinned (section 7).
10. The timing note becomes an info alert (source: an amber strip).
11. The wizard's dashed leg cards become hairline blocks. Labels go from 12 uppercase to the micro label style.
12. Two-column wizard on desktop, with a sticky footer for Cancel and Save.
13. The Edit refusal state keeps the page frame and title, and uses EmptyState instead of a bare card.

---

## 7. Open questions for the owner

1. **Dashes.**
   - About 60 source strings use em or en dashes, for example:
     - "Run started — 4 legs placed"
     - "Stop requested — exit orders are pending"
     - "Strategy created — copy your webhook token"
     - "Pick strike — …"
     - "Trail SL — X (pts)"
     - "Mon–Fri"
     - "Stocks – Cash / F&O"
   - Spec 0.4 forbids them. Keep them as is (boards draw them), or replace them with a colon or comma at implementation? That would also update three test-pinned toasts.
2. **"paper" and "arm".**
   - Strings that say "paper":
     - "Sandbox mode is paper-only."
     - "Sandbox trades only — paper P&L, no real money."
     - "Sandbox trades are paper; live trades touched real money."
   - Strings that say "arm": "Lock-profit: enter the profit that arms it" and "… above the profit that arms it".
   - These break the project's words. Proposed replacements, if approved:
     - "Sandbox mode places no broker orders."
     - "Sandbox trades only: no real money."
     - "Lock-profit: enter the profit that starts it".
3. **LIVE-enabled tone.** Warning soft (proposal) or loss (as the source)?
4. **Phone.**
   - List rows for Strategies, Legs and Positions (a second markup path), or sideways-scrolling tables with a frozen first column everywhere?
   - Pin the KILL SWITCH action row while scrolling?
5. **Header actions.**
   - Keep "Back" on desktop when the breadcrumb already links to Strategies?
   - Move Delete into a menu on desktop too?
6. **Sandbox runs on the Orders and Trades tabs.** These read "Broker-confirmed …" and "Broker time" while the book is the sandbox's. Keep (skin only), or ask for a mode-aware title later?
7. **Wizard validation.** Toasts only today. May the boards also show the message under the field (a behaviour change at implementation)?
8. **Trail X label.** "Trail SL — X (pts)" on a % leg. Draw as the source, or follow the unit like Stop Loss and Target (a copy fix)?
9. **Crypto broker logged in.** The module stays in the rail and offers only Indian instruments. Hide it for crypto brokers (a capability filter, like Holdings), or leave it? This is not a skin decision; it is noted so no one draws a crypto variant.
