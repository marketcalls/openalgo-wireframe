# Brief: Data (Historify, Historify Charts, Symbol Search, Search Results, Master Contract)

Design brief for the "Data" family of the OpenAlgo v3 redesign: desktop, tablet and phone boards (Paper pages PaB desktop, PaH tablet, PaN mobile). Written from the source; nothing was run.

Read for this brief:

- `DESIGN-SPEC.md` (sections 0 to 10, with 7 and 7.1) and `WORDS-BY-MARKET.md` (glossary and findings 1 to 5).
- Every file in `registry/`.
- `recon/pages-terminals.md` sections 6 to 8 and `recon/pages-public-account.md` sections 15, 16 and 22, with the shared patterns.
- `recon/shell-and-routes.md` (routes 20, 21, 105, 116 to 118) and `recon/behaviour-contracts.md` (socket events, toasts, tests).
- The docs `new-features/historify.md`, `developers/design-documentation/46-search.md` and `32-master-contract-download.md`, the screenshot `.gitbook/assets/openalgo-ui-historify.png`, and the `openalgo-charts` widget docs (`widget.mdx`).
- The source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Components it renders |
| --- | --- | --- |
| /historify | `pages/Historify.tsx` (3607 lines) | `ui/tabs`, `ui/table`, `ui/scroll-area`, `ui/dialog`, `ui/alert-dialog`, `ui/select`, `ui/switch`, `auth/LogoutConfirmDialog.tsx`; its own header and account controls |
| /historify/charts, /historify/charts/:symbol | `pages/HistorifyCharts.tsx` (307 lines) | `layout/Navbar` (fluid), `chart/ChartGrid.tsx`, `historify/HistorifyChartPane.tsx` (663 lines), `chart/OpenAlgoChart.tsx` (packaged `createWidget`), `trading/TimeframeMenu.tsx`, `trading/IndicatorPickerDialog.tsx`, `chart/ChartReplayBar.tsx`, `chart/ChartContextMenu.tsx` |
| /search/token | `pages/Token.tsx` (807 lines) | `hooks/useSupportedExchanges.ts`, `ui/popover`, `ui/checkbox`, `ui/alert` |
| /search | `pages/Search.tsx` (604 lines) | `ui/table`, `ui/select`, `ui/checkbox` |
| /master-contract | `pages/MasterContract.tsx` (542 lines) | `ui/card`, `ui/badge`, `ui/progress`, `ui/alert`, `ui/skeleton` |

Shared by all: `utils/toast.ts` (category toasts), `stores/alertStore.ts` (categories `historify`, `system`, `clipboard`), `hooks/usePageTitle.ts`, `config/navigation.ts`.

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- **Three different frames.**
  - `/search/token`, `/search` and `/master-contract` sit in the standard `Layout` (`App.tsx:212-213` for the two search routes, `:329` for Master Contract). `Layout.tsx:35` gives a centred `container` column (1248 of content at 1440, 96 empty each side) under the 56 Navbar, with `MobileBottomNav` below 768. On top of that:
    - Token adds `max-w-4xl mx-auto py-8 px-4` (`Token.tsx:390`), so the form is an 896 column in the middle of the screen.
    - Master Contract adds a second `container mx-auto py-6 px-4`.
  - `/historify` sits in `FullWidthLayout` (`App.tsx:354-356`, `components/layout/FullWidthLayout.tsx:24`: `h-screen ... overflow-hidden`). It draws **no Navbar and no phone bottom nav**. It brings its own 3-part header (`Historify.tsx:1541-1704`) with:
    - the title;
    - three unlabelled stat chips;
    - a broker badge, a mode badge and a mode switch;
    - a theme toggle;
    - "Charts" and "Dashboard" links;
    - a profile dropdown.

    That account cluster is a fork of `layout/AccountControls.tsx`, and the two already differ (0.3 rule 1).
  - `/historify/charts` sits in `FullWidthLayout` and renders `<Navbar fluid />` itself, then the chart grid (`HistorifyCharts.tsx`; `recon/behaviour-contracts.md` line 57).
- **Navigation.** The three entries are in the profile menu (`config/navigation.ts:82` "Master Contract", `:91` "Historify", `:92` "Search", which points at `/search/token`). `/search` and `/historify/charts` have no entry of their own: Search Results is reached from Symbol Search or a Recent search, and Historify Charts from the "Charts" button, a row's chart link or an interval badge.
- **Browser titles** (`hooks/usePageTitle.ts`): "Historify", "Historify Charts" (both chart routes), "Token Search" (`/search/token`), "Search" (`/search`) and "Master Contract". These are behaviour and stay.
- **Toasts.** Toasts are sonner, top right by default, and their place is the trader's setting. The categories are:
  - Historify: `historify` and `system`.
  - Search: `system` and `clipboard`.
  - Master Contract: uncategorised.

  The socket toast "Master Contract: {message}" (`hooks/useSocket.ts:186-189`) can land on any page.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Desktop 1440 x 900, Historify Charts | Rail 56 collapsed (see 2.6), top bar 48, status strip 28 | 1384 x 824 | 1384 x 820 |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

- **Shell.** `AppShell` (Ca39). Pass `device` desktop, tablet (`width` 1024 and `height` 768 for landscape) or phone. Pass `title` = the page heading (0.3 rule 2) and `breadcrumb="Data"`; for Historify Charts use `"Data / Historify"`, and for Search Results `"Data / Search"`.
- **Rail.** Rail (Ca25) keys: `historify` for both Historify routes, `search` for `/search/token` and `/search`, `master-contract`.
- **Phone.**
  - `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33) with `current="menu"`: none of these pages is among the five. Open `PhoneMenuSheet` (Ca34) to show where they live.
  - The shell note says phones move the mode switch and theme toggle into `PhoneMenuSheet`.
- **Panels.** Panels tile on 1px hairlines, panel radius 0, padding 16 on desktop and 12 on tablet and phone. Touch targets are 44 below 768. Tablets use 36 for page actions and 32 for table rows.
- **Account controls.** `AppShell` and `TopBar` take no broker or avatar-initial prop (registry note). Pass the broker badge (`zerodha` or `deltaexchange`) and initial "T" through the `AccountControls` (Ca1Y) slot, as the books families do, or note the gap on the board.

### 0.3 Rules that hold on every Data page

1. **Behaviour stays.**
   - **Historify sockets.** Historify listens to `historify_progress`, `historify_job_complete`, `historify_job_paused`, `historify_job_cancelled`, `historify_schedule_created`, `historify_schedule_updated`, `historify_schedule_deleted`, `historify_schedule_execution_started` and `historify_schedule_execution_complete` (`Historify.tsx:505-609`; `recon/behaviour-contracts.md` line 101). `FullWidthLayout` keeps its one `<SocketProvider><AgentEvents />` pair.
   - **Master Contract polling.** It polls `/api/master-contract/smart-status` every 2000 ms while the status is `downloading`, one request at a time (`MasterContract.tsx:128-176`). `pages/MasterContract.test.tsx:101` finds the button by its name "Force Download".
   - **Search state lives in the URL.** Symbol Search debounces 300 ms, needs at least 2 characters, shows 10 suggestions and navigates to `/search?...`. Search Results reads every filter from the URL.
   - **Local storage keys stay readable:** `openalgo:search-history` (10 entries), `historify-charts-layout`, `historify-charts-panes` (8 panes).
   - **Charts stay static and order-free.** `pollIntervalMs: 0` and no `onOrder` (`OpenAlgoChart.tsx:323-352`), so the right-click menu has no trade rows.
   - **Historify's mode switch** keeps its own toasts: `Switched to Live|Analyze mode` with category `system`, and no Sandbox warning toast. `AccountControls` adds "Analyzer (Sandbox) mode is for testing purposes only" when switching to Analyze (`components/layout/AccountControls.tsx:61-72`). If v3 puts Historify under the shell's `AccountControls`, that warning appears there too: see Q2.
2. **Words.** Copy every string in the inventories verbatim. Top bar titles:

   | Route | Top bar title |
   | --- | --- |
   | `/historify` | "Historify" (`Historify.tsx:1546`) |
   | `/historify/charts` | "Historify Charts" (the page has no heading; the browser title is the only name it has) |
   | `/search/token` | "Symbol Search" (`Token.tsx:393`) |
   | `/search` | "Search Results" (`Search.tsx:377`) |
   | `/master-contract` | "Master Contract" |

   Rail labels stay "Historify", "Search" and "Master Contract". The subtitles stay as page sub-lines: "Historical Data Management", "Search for symbols across different exchanges to get detailed information", "Manage master contract data and symbol cache". Historify's tab labels keep their short forms below 640 ("Watch", "Sched", "Jobs", "Export"), as today.
3. **Numbers.**
   - Figures are Geist Mono, right aligned in tables. Identifiers (Token, Job id) are mono and left aligned.
   - Grouping follows the market (WORDS findings 3 and 5):

     | Where | Grouping |
     | --- | --- |
     | Indian exchange rows | Indian, e.g. 5,48,801 |
     | CRYPTO rows | International, e.g. 651,650 |
     | Totals across a whole store (Historify record count, Master Contract counts) | The logged-in broker's market |

     The source calls `toLocaleString()` with the browser's locale; the rule replaces that at implementation.
   - The source's own "k" in Historify's interval badges stays: "93k" is a count of candles, not a big money number.
   - A missing figure is `--`. Search prints "-" today and Master Contract prints "N/A"; see section 7.
   - "Never" (Master Contract, no download yet) is a sentence and stays.
4. **Time.** Three time styles exist today. Draw each as it prints, and show the zone where the source prints one.
   - **Master Contract.** `en-IN` medium date and short time in Asia/Kolkata, with no zone label: "17 Dec 2026, 8:42 am" (`MasterContract.tsx:67-75`).
   - **Historify.** Browser `toLocaleString()`, e.g. "18/12/2026, 3:45:00 pm". The scheduler's "IST" is hard-coded: "Daily at 3:45 PM IST" (`Historify.tsx:943`), "Time of Day (IST)".
   - **Raw ISO dates** in Historify date ranges, job ranges and "Download Date": "2026-12-17".
5. **Colour.**
   - Status words take the status tones: done profit, working info, failed loss, paused warning, off text3.
   - The Exchange tag is neutral. Counts are ink. Delete and remove are loss (destructive).
   - In the catalog interval badges, 1m is filled ink, D is the neutral tag and computed intervals are outline: the source's three variants. Accent marks the current tab and the focused chart pane only.
6. **One primary per page or tab.**

   | Page or tab | Primary |
   | --- | --- |
   | Historify, Watchlist tab | "Download All (n)" / "Download Selected (n)" |
   | Historify, Scheduler tab | "Create Schedule" |
   | Historify, Download Jobs tab | none |
   | Historify, Export/Import tab | "Add to Watchlist" |
   | Historify Charts | none |
   | Symbol Search | "Search Symbol" |
   | Search Results | "New Search" |
   | Master Contract | "Force Download" |

   Watchlist's "Add" is primary today beside the Download button; it becomes secondary (section 7).
7. **Nothing hover-only.**
   - **Historify icon buttons.** Every icon button gets a tooltip and a 44 target on touch. Several have no name today (1.3, Download Jobs); see Q4.
   - **Search's Symbol copy button** sits at 60% opacity today. In v3 it stays visible at full ink3 weight.
   - **Catalog interval badges** are clickable. They get the pointer cursor and a pressed state, and on touch they are 32 high.
8. **No text below 12.** Today these are 10px and go to 12:
   - Historify's interval helper (`Historify.tsx:2199`, 10px);
   - the export tile captions "Stored" / "Computed";
   - the chart symbol picker's exchange badge and sources (`HistorifyChartPane.tsx:405-409`, `text-[10px]`).

### 0.4 Markets: crypto applies to all five routes (corrected)

The first assessment said "Historify and Search where the source lists CRYPTO". The source shows more. Crypto reaches every route in this family, at three depths:

| Route | How the source handles crypto today | Board |
| --- | --- | --- |
| /search/token | **Branches on `isCrypto`** (`Token.tsx:87`, `hooks/useSupportedExchanges.ts`: `broker_type === 'crypto'`). The input placeholder becomes 'e.g., BTC, BTCUSDFUT, ETH' and Search Tips shows its crypto block (`Token.tsx:739-761`). The exchange list is the broker's `supported_exchanges`, which is `["CRYPTO"]` for Delta (`openalgo/broker/deltaexchange/plugin.json`). CRYPTO is in `FNO_CODES`, so picking it shows the F&O filters (Underlying BTC, ETH, SOL, BNB, XRP). | Crypto row |
| /search | **No branch; the data differs.** The Lot Size column prints `contract_value` when it is not null and not 1 (`Search.tsx`, Lot Size cell). Delta sets it (0.001 BTC for BTCUSD), so the column shows contract size. Broker Exch reads `DELTAIN`. Freeze Qty reads `0`, because `get_freeze_qty_for_option` returns 0 when no limit is configured (`openalgo/database/qty_freeze_db.py:186-262`). Broker symbols are Delta's own (`BTCUSD`, `C-BTC-98000-261226`, `BTC_INR`; `openalgo/broker/deltaexchange/database/master_contract_db.py:378-500`). | Crypto row |
| /historify | **Lists CRYPTO for the feature.** The exchange list is the fixed server list (`openalgo/database/historify_db.py:1631`, `SUPPORTED_EXCHANGES`: NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCO, NSE_INDEX, BSE_INDEX, MCX_INDEX, GLOBAL_INDEX, CRYPTO). It is the same for every broker, with no `isCrypto` branch. The add row and Bulk Add still default to NSE, and the scheduler's daily time is IST (`Historify.tsx:943`; `openalgo/services/historify_scheduler_service.py:202-204` uses CronTrigger in Asia/Kolkata). | Crypto row (data only, same layout) |
| /historify/charts | **Handled in the chart calendar.** CRYPTO is in `ROUND_THE_CLOCK` (`lib/trading/sessionHours.ts:32`), so intervals built from 1m or D data run 24/7 with no holidays (`lib/historify/timeframes.test.ts` aggregates CRYPTO in UTC). | Crypto board (desktop) |
| /master-contract | **Handled on the server.** Smart-status sends `cutoff_time` "00:00" and `cutoff_timezone` "UTC" for a crypto broker. The reason strings are worded in UTC (`openalgo/utils/auth_utils.py:88-138`), so "Smart Download Cutoff" reads "Downloads after 00:00 UTC are cached for the day...". The page still formats Last Updated and Last Download in Asia/Kolkata with no zone label. Exchange Statistics shows one tile, CRYPTO. | Crypto row |

**What changes per `WORDS-BY-MARKET.md`.** Draw the source's words; the Approved findings apply where they touch these pages.

- **Digit grouping (finding 3).** International on CRYPTO figures: BTC records 130,330, not 1,30,330.
- **Perpetual (finding 5).** Where an expiry would show, a perpetual reads "Perpetual". This applies to one place here: the Symbol Search suggestion line "name | expiry | Strike: n". A perpetual has `expiry` '' today, so the line reads "BTC" alone. Approved: "BTC | Perpetual".
- **Day boundary.** The glossary row says UTC for crypto ("the master contract refreshes on the first login of each UTC day"). Master Contract already prints the UTC cutoff from the server.
- **Exchange code.** CRYPTO is one code for every Delta instrument, drawn as a neutral tag.

Not drawn: no Product, no leverage, nothing from the global architecture. Indian exchanges other than those listed, and GLOBAL_INDEX (Zerodha only), appear only as data.

### 0.5 Punctuation changes proposed (spec 0.4 bans em and en dashes in copy)

Words unchanged; only the dash goes.

| Where | Source text | Proposed |
| --- | --- | --- |
| `Token.tsx:408-414` Symbol hint, exchanges picked | "(Optional — browse selected exchange)" | "(Optional: browse selected exchange)" |
| `Token.tsx` exchange chips helper, more than one exchange | "F&O filters (underlying, expiry) are hidden when more than one exchange is selected — pick one F&O exchange to use them." | "F&O filters (underlying, expiry) are hidden when more than one exchange is selected. Pick one F&O exchange to use them." |

Kept as written: the hyphen ranges "{earliest} - {latest}" and "({first} - {last})" in Historify, the frequency joiner "Daily at 3:45 PM IST - {description}", and "name - exchange" in the add dropdown. These are spaced hyphens, not dashes.

---

## 1. /historify (`pages/Historify.tsx`)

### 1.1 Who comes here and what for

Traders who backtest, run Python strategies, use Sector Rotation or chart offline come here to build a local store of 1 minute and daily candles. They keep a watchlist of symbols, pick a date range and download it (incrementally, after the first time), and watch the job run. They schedule a daily refresh after the close, and import or export files. The docs: the watchlist is the symbol source for downloads and schedules; only 1m and D are stored and every other timeframe is computed; schedules need OpenAlgo and the broker session to be up (`openalgo-docs/new-features/historify.md`).

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a tab or disclosure |
| --- | --- | --- |
| 1440 x 900 | The tab strip with its counts. On Watchlist: the add row, the whole Download Settings panel with "Download All (n)", and the Symbols table header plus about 18 rows. The store size, records and symbols figures. "Charts" | Later rows (the table scrolls inside its panel); the other three tabs |
| 1024 x 768 | The same, with Download Settings at 320 wide and about 14 rows | as above |
| 390 x 844 | The tab strip, the add row, the primary "Download All (n)" (pinned above the bottom bar) and the first symbols | Download Settings behind its panel header, a disclosure open by default on first visit (Q5); the store figures in one 40 band |

### 1.3 Inventory

**Header today** (`Historify.tsx:1541-1704`). In v3 it maps to the shell, 1.6.

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:1546` | "Historify", with the Database icon |
| Sub-line | `:1547-1549` | "Historical Data Management" (hidden below 640) |
| Stat chip 1 | `:1555-1558` | HardDrive icon, "{database_size_mb.toFixed(1)} MB". **No label** |
| Stat chip 2 | `:1559-1562` | BarChart3 icon, `total_records.toLocaleString()`. **No label** |
| Stat chip 3 | `:1563-1566` | TrendingUp icon, `total_symbols`. **No label** |
| Broker badge | `:1570-1574` | outline, `user.broker.toUpperCase()` ("ZERODHA") |
| Mode badge | `:1576-1598` | "Live Mode" / "Analyze Mode" ("Live" / "Analyze" below 640); purple in Analyze; clicking it switches mode |
| Mode switch | `:1601-1618` | icon button, title and aria "Switch to Analyze mode" / "Switch to Live mode"; spinner while switching |
| Theme toggle | `:1620-1630` | disabled when not Live; title "Switch to dark mode" / "Switch to light mode" |
| Charts | `:1632-1645` | outline sm, LineChart icon, "Charts" (label hidden below 640). Goes to `/historify/charts/{first watchlist symbol}?exchange={exch}&interval=D`, else the first catalog symbol, else `/historify/charts` |
| Dashboard | `:1647-1653` | outline sm, Home icon, "Dashboard" (label hidden below 640), to `/dashboard` |
| Profile | `:1655-1700` | 32 round avatar with the username's first letter (aria "Open profile menu"). Menu: the profile menu items, "Docs" (external), separator, "Logout" (destructive), which opens `LogoutConfirmDialog`: "Confirm Logout", Cancel / "Yes, Logout" |

**Tabs** (`:1714-1754`). Tabs bar h-10, scrolls sideways.

| Tab | Label (below 640) | Count |
| --- | --- | --- |
| Watchlist (Target icon) | "Watch" | secondary badge = watchlist length, hidden at 0 |
| Scheduler (RefreshCw) | "Sched" | green badge = schedules enabled and not paused, hidden at 0 |
| Download Jobs (DownloadCloud) | "Jobs" | blue badge = jobs running or paused, hidden at 0 |
| Export/Import (Database) | "Export" | none |

Default tab: Watchlist.

**Watchlist tab** (`:2058-2411`)

| Item | Source | Exact text, type, default |
| --- | --- | --- |
| Add input | `:2065` | text, placeholder "Search symbol to add...". Suggestions dropdown: bold symbol, then "{name} - {exchange}" |
| Exchange select | `:2092-2100` | w-28; default "NSE"; options from `/historify/api/exchanges` (the 13 codes in 0.4) |
| Add | `:2104-2106` | primary, Plus icon, "Add" |
| Bulk | `:2108-2113` | outline, ListPlus icon, "Bulk" (opens Bulk Add) |
| Panel "Download Settings" | `:2121-2250` | Settings icon |
| "Quick Date Range" | `:2134` | buttons 1M, 3M, 6M, 1Y, 2Y, 5Y (`:250-257`); the selected one primary with a ring; default none selected, range = 1 month |
| "From" / "To" | `:2150-2180` | date inputs; default one month ago / today |
| "Interval" | `:2183-2200` | select from `storage_intervals` (default `['1m','D']`): "1 Minute", "Daily"; default "Daily". Helper (10px today): "Other timeframes (5m, 15m, 30m, 1h) computed from 1m data" |
| Switch row | `:2203-2215` | "Incremental Download" / "Only download new data after last timestamp"; default off |
| Primary | `:2224-2240` | full width h-10, DownloadCloud: "Download All ({n})", or "Download Selected ({n})" when rows are ticked; disabled when the watchlist is empty |
| "Clear Selection" | `:2242-2248` | outline, only when rows are ticked |
| Panel "Symbols ({n})" | `:2252-2300` | badge "{n} selected" when any; destructive "Delete ({n})" when any (opens Remove from Watchlist); outline "Select All" / "Deselect All" |
| Table | `:2296-2400` | columns: checkbox (select all) · "Symbol" · "Exchange" (hidden below 640, outline badge) · "Added" (hidden below 768, `toLocaleDateString()`, "2/12/2026") · "Actions" (right): "View chart" link (title and aria "View chart"), X "Remove from watchlist" (aria "Remove {symbol} from watchlist"). Ticked rows on a muted ground |
| Empty | `:2328-2333` | Target icon, "No symbols in watchlist", "Add symbols using the search above" |

The two columns are `grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-240px)]`.

**Scheduler tab** (`:2579-2805`)

| Item | Source | Exact text |
| --- | --- | --- |
| Heading | `:2584-2586` | h2 "Scheduled Downloads", sub "Automate data downloads on a schedule" |
| Primary | `:2588-2592` | Plus, "Create Schedule" |
| Loading | `:2598-2601` | Loader2 spinner, centred |
| Empty | `:2603-2607` | RefreshCw icon, "No schedules created yet", "Create a schedule to automate data downloads" |
| Row line 1 | `:2614-2621` | h3 name; status badge (`:910-933`): "Disabled" (secondary), "Paused" (yellow outline), "Running" (blue), "Active" (green); outline badge "1 Min" or "Daily" |
| Row line 2 | `:2622-2625` | "Every {n} {minutes or hours}" or "Daily at {h}:{mm} {AM or PM} IST" (`:935-944`), then " - {description}" when set |
| Row line 3 | `:2626-2640` | "Next: {toLocaleString}" (when set), "Last: {toLocaleString}" (when set), "Runs: {total} ({ok} ok, {failed} failed)" |
| Controls | `:2642-2730` | Switch (title "Disable schedule" / "Enable schedule"); Pause or Play (title "Pause" / "Resume", aria "Pause schedule" / "Resume schedule"; only when enabled); Zap (title "Run now", aria "Run schedule now"; disabled when not enabled or running); Settings (title "Edit", aria "Edit schedule"); BarChart3 or X (title "View history", aria "Expand schedule details" / "Collapse schedule details"); Trash2 destructive (title "Delete", aria "Delete schedule"; **deletes at once, no confirm**) |
| Expanded | `:2734-2795` | h4 "Recent Executions"; "No executions yet"; table: "Time" · "Status" (badge: completed green, running blue, else destructive) · "Symbols" (right, "{success}/{processed}" plus " ({n} failed)" in destructive) · "Records" (right, `toLocaleString`) · "Error" (destructive, truncated at 200) |

**Download Jobs tab** (`:2414-2576`)

| Item | Source | Exact text |
| --- | --- | --- |
| Panel | `:2418-2425` | title "Download Jobs"; outline "Refresh" (RefreshCw spins while loading) |
| Empty | `:2429-2434` | DownloadCloud, "No download jobs yet", "Start a download from the Watchlist tab" |
| Row line 1 | `:2446-2470` | status dot (`:1496-1513`: running blue, paused yellow, completed green, completed_with_errors orange, failed red, cancelled grey); "Job {id}" (8 characters); outline badge `job_type` ("watchlist", "scheduled"); badge with the raw status word ("running", "paused", "completed", "completed_with_errors", "failed", "cancelled") |
| Row line 2 | `:2471-2473` | "{interval} \| {start_date} to {end_date}" ("1m \| 2025-12-17 to 2026-12-17") |
| Row line 3 | `:2474-2486` | CheckCircle green {completed}; XCircle red {failed} (when above 0); "/ {total} total" |
| Progress | `:2487-2499` | running or paused only: bar h-1.5, then "Downloading: {symbol} ({percent}%)" |
| Actions | `:2502-2565` | outline sm, **icon only, no title, no aria**: running: Pause, Square (stop, destructive text); paused: Play, Square; completed_with_errors or failed with failures: "Retry" (RefreshCw + label); not running and not paused: ghost Trash2 (delete, no confirm) |

The list is a `ScrollArea` of `h-[calc(100vh-280px)]`.

**Export/Import tab** (`:1759-2055`)

| Item | Source | Exact text |
| --- | --- | --- |
| Quick add | `:1762-1815` | input "Quick add symbol to watchlist..." (types in capitals); dropdown "symbol" over "name - exchange"; exchange select w-28; primary Plus "Add to Watchlist"; outline ListPlus "Bulk" |
| Filter row | `:1820-1910` | input "Filter symbols..."; select placeholder "Exchange" ("All" + exchanges); select title "Filter symbols that have this interval", placeholder "Has Interval" ("All Intervals", "Has {interval}"); destructive "Delete ({n})" when any ticked; outline FileDown "Export" (disabled when the catalog is empty); outline Upload "Import" |
| Table | `:1912-2050` | in `ScrollArea h-[calc(100vh-380px)]`: checkbox (select all filtered) · "Symbol" (with "({exchange})" under it below 640) · "Exchange" (hidden below 640, outline) · "Available Intervals" · "Total Records" (right, hidden below 640, `toLocaleString`) · "Date Range" (hidden below 768, "{earliest} - {latest}") · actions: chart link (aria "View {symbol} chart"), destructive Trash2 (aria "Delete {symbol} from watchlist"; it opens Delete Data, so it deletes stored data, not the watchlist entry: Q8) |
| Interval badges | `:1982-2006` | "{interval} {count}", count as "{round(n/1000)}k" above 1000 ("1m 93k", "D 1k"); 1m default variant, D secondary, other outline; title "{n} records ({first} - {last})"; click opens the chart at that interval |
| Empty | `:1953` | "No data available. Add symbols to watchlist and download data." |

**Dialogs**

| Dialog | Source | Title, body, buttons |
| --- | --- | --- |
| Schedule | `:2811-3027` | max-w-lg. "Create Schedule" / "Edit Schedule"; description "Set up automated data downloads" / "Update schedule configuration". The default type is "daily". Fields: "Name" (placeholder "Daily Watchlist Update"); "Description (optional)" (placeholder "Downloads daily data for all watchlist symbols"); "Schedule Type" (Interval, Daily); "Data Interval" (1 Minute, Daily; default Daily). For Interval: "Every" (1, 5, 15, 30; default 5) and "Unit" (Minutes, Hours). For Daily: "Time of Day (IST)" with hour (12, 1 to 11), minute (00, 15, 30, 45) and AM/PM, default 09:15. "Lookback Days" (number 1 to 30, default 1), helper "Incremental download from watchlist. Lookback used only for new symbols." Footer Cancel / "Create" or "Update" (spinner) |
| Bulk Add Symbols | `:3030-3087` | max-w-md. Description "Add multiple symbols at once. One per line: SYMBOL,EXCHANGE". Textarea 8 rows, placeholder "RELIANCE,NSE / M&M,NSE / BAJAJ-AUTO,NSE / NIFTY24DEC25000CE,NFO" (one per line); exchange NSE when left out. Failure box: "{n} symbol(s) was/were not added. Correct them above and add again." and a list "SYMBOL,EXCH: {error}". Footer Cancel / "Add Symbols" (spinner) |
| Import Data | `:3090-3175` | Description "Upload a CSV or Parquet file with OHLCV data". Fields: "Symbol" (placeholder "RELIANCE"); "Exchange" (default NSE); "Interval" (default Daily), helper "Only 1min and Daily data can be stored"; "Data File" (accept .csv, .parquet), "Selected: {file name}"; "Download sample: CSV \| Parquet". Footer Cancel / "Upload" (spinner) |
| Export Data | `:3178-3486` | max-w-xl. Description "Export historical data with multiple timeframes". "Export Format": "ZIP Archive (Recommended)" (default), "CSV (Single file)", "Parquet (ZSTD)". "Symbols to Export": "All ({n} symbols)", "Selected ({n})". "Select Timeframes to Export": helper "Intraday computed from 1m data. W/M/Q/Y computed from Daily data."; tiles 1m 5m 15m 30m 1h D W M Q Y, each a checkbox with "Stored" or "Computed" (grid of 5, 10 from 640); D ticked by default. "Custom:" number (placeholder "1", default 25) + unit (min, hr, Week, Month, Qtr, Year) + "Add"; custom chips removable. "Selected Symbols ({n})" or "All Symbols ({n})" list (h-40) with "Select All" / "Clear" in selected mode. "Export Summary:" "{n} symbols x {k} timeframe(s)", "Files: {list}". Footer Cancel / "Export ({k} timeframe(s))" (spinner). CSV with more than one interval is sent as a zip |
| Delete Data | `:3489-3507` | "Are you sure you want to delete all data for {symbol} ({exchange})? This action cannot be undone." Cancel / "Delete" (destructive) |
| Delete {n} Symbol(s) | `:3511-3552` | "Are you sure you want to delete all data for the selected symbols? This will remove all historical data for:" list (10, then "...and {n} more"), "This action cannot be undone." (destructive). Cancel / "Delete {n} Symbol(s)" ("Deleting..." with spinner) |
| Remove {n} Symbol(s) from Watchlist | `:3556-3603` | "Are you sure you want to remove the selected symbols from your watchlist?" list, "This will not delete any downloaded historical data." Cancel / "Remove {n} Symbol(s)" ("Removing...") |

**Toasts**. The category is `historify` unless marked.

- **Job and schedule events (socket):**
  - `Job completed: {n} success, {n} failed`
  - "Job cancelled" (info)
  - "Schedule execution started" (info)
- **Schedules:**
  - "Please enter a schedule name" (warning)
  - "Schedule created" / "Schedule updated"; "Failed to save schedule"
  - "Schedule deleted"; "Failed to delete schedule"
  - `Schedule enabled|disabled`; "Failed to toggle schedule"
  - `Schedule resumed|paused`; "Failed to pause/resume schedule"
  - "Schedule triggered"; "Failed to trigger schedule"
- **Watchlist:**
  - "Please enter a symbol" (warning)
  - The server's add message ("Added {symbol} to watchlist", "{symbol} already in watchlist"; `openalgo/database/historify_db.py:448-459`); "Failed to add symbol"
  - Remove: the server's message; "Failed to remove symbol"
  - Bulk add: "No valid symbols found" (warning). The result reads `Added {n} symbol(s)`, plus `, {n} already in watchlist` when any were already there. It carries the description `Added as: X as Y, ...` when a symbol was resolved to another name. A partial result is a warning `{summary}. {n} not added.` and the dialog stays open. "Failed to bulk add symbols"
- **Jobs:**
  - "No symbols selected" (warning)
  - `Job started: {n} symbols`, which switches to Download Jobs; "Failed to create job"
  - "Watchlist is empty" (warning)
  - "Job paused" / "Failed to pause job"
  - "Job resumed" / "Failed to resume job"
  - "Job cancellation requested" / "Failed to cancel job"
  - `Retrying {n} failed items` / "Failed to retry job"
  - "Job deleted" / "Failed to delete job"
- **Data:**
  - Delete data: the server's message; "Failed to delete data"
  - Bulk delete: the server's message; "Failed to remove from watchlist"
  - "Please select a CSV or Parquet file" (error on file pick, warning on upload)
  - Upload: the server's message; "Failed to upload data"; "Failed to upload CSV"
  - Export: the server's message, then the download starts; "Failed to export data"
- **Mode and session (`system`):**
  - `Switched to Live mode` / `Switched to Analyze mode`; "Failed to toggle mode"
  - "Logged out successfully"

**Empty, loading and error states.**

- The empty states are the four listed above.
- Loading:
  - Scheduler shows a spinner.
  - Jobs spins only its Refresh icon.
  - The Watchlist and catalog have **no loading state**: they show their empty line until the first reply lands. This is behaviour; draw the empty state, not a skeleton.
- Errors arrive as toasts only. Nothing on the page shows an error.

**What updates live:**

- Job rows, their progress bar and their "Downloading:" line follow `historify_progress`.
- Job status changes on complete, pause and cancel.
- The schedule list reloads on created, updated and deleted.
- Execution toasts show.
- The tab counts follow the lists.
- The stats refresh after downloads, imports and deletes.

### 1.4 Markets

The source lists CRYPTO for this feature (0.4): it appears in the exchange selects of the add row, the quick add, Import, Bulk Add (as text) and the Export/Import filter.

What a Delta trader sees:

- The same page, with CRYPTO symbols in the watchlist (BTCUSDFUT etc.).
- 1m and D stored, other timeframes computed on a 24/7 calendar in charts.
- Broker badge `deltaexchange`.
- The add row still defaults to NSE: the trader picks CRYPTO each time. This is behaviour and stays; see Q6.
- The scheduler's daily time still says IST: "Daily at 5:30 AM IST" for a schedule meant for 00:00 UTC.

On the crypto row:

- Records are in international grouping ("651,650").
- The catalog "k" badges are unchanged ("1m 130k", "D 730").
- Date ranges are ISO.
- The stat strip's money-free figures need no currency.

Indian rows use Indian grouping ("5,48,801").

### 1.5 Today's layout and what is wrong for a trader

- **The header repeats the shell badly.** Its own broker badge, mode badge, mode switch, theme toggle and profile menu sit beside a "Dashboard" link: a second copy of the app's account cluster that has already drifted. It has no Sandbox warning toast, and its category is `system`.
- **The three stat chips have no labels.** "38.6 MB", "5,48,801" and "12" are icons and bare numbers. A trader has to guess that the second is candles and the third is symbols.
- **Two primaries on one tab.** On Watchlist, "Add" and "Download All (n)" are both filled. The download, which is the job the trader came to do, does not stand out.
- **Hard heights.**
  - Panels use `calc(100vh-240px)`, `-280px` and `-380px`.
  - On a 768 tall tablet the Symbols panel is 528 high, and the Download Settings panel scrolls inside it.
  - On a phone the two columns stack inside one fixed height, so the symbols list starts below the fold and the Download button sits under the settings.
- **Invisible actions.**
  - Job actions are bare icons with no name: Pause, Stop, Play and Delete look alike at 32, and Stop is red text on an outline.
  - Schedule Delete deletes at once, beside Edit.
  - The catalog delete's aria says "from watchlist" but deletes data.
- **Raw words.**
  - The job status shows "completed_with_errors" in a badge.
  - The job type shows "watchlist".

  These are source words and stay (skin only), but they need room: the badge must fit 21 characters.
- **Text below 12.** The interval helper and the export tile captions are 10px.
- **No loading state** for the watchlist and catalog. On a slow store the trader sees "No symbols in watchlist" for a moment. This is behaviour, noted only.

### 1.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824). `AppShell` (Ca39), `current="historify"`, `title="Historify"`, `breadcrumb="Data"`.

1. **Account controls go into the shell.** The header's account cluster (broker badge, mode badge, mode switch, theme toggle, profile menu with Docs and Logout) moves to the TopBar's `AccountControls` (Ca1Y) and `ProfileMenu` (Ca2Q), the same controls in the same order. The "Dashboard" link becomes the rail's Dashboard entry (departure 2). Reason: one account cluster for the whole app, and the page body gets the 56 band back.
2. **Page band 48** (local, surface, bottom hairline):
   - At left, sub-line "Historical Data Management" in text2.
   - Then three inline figures, each a `Stat` (Ca26) at size 14 with a 12/500 micro label:

     | Label | Figure |
     | --- | --- |
     | "MB" | "38.6" |
     | "Total Records" | "5,48,801" |
     | "Symbols" | "12" |

     The labels reuse words the page already prints: the "MB" unit, the catalog column "Total Records" and the panel title "Symbols". See Q3.
   - At right, "Charts" (`Button` CaS outline 32, chart glyph + label).
   - Reason: the store's size and depth are context, not actions; one band keeps them in view on every tab.
3. **Tabs bar 40.** `Tabs` (Ca1J) size 40, items "Watchlist" with `CountPill` (CaW) 12, "Scheduler" with CountPill 1 in profit tone, "Download Jobs" with CountPill 1 in info tone, "Export/Import". Full width, left aligned, bottom hairline. Reason: the counts are how a trader sees a job running from another tab.
4. **Watchlist tab** (736 tall). Two panels tiled on a vertical hairline:
   - **Left, "Download Settings"** (`SectionPanel` Ca29, width 360, header 40).
     - "Quick Date Range" as `Segmented` (Ca1I) 1M 3M 6M 1Y 2Y 5Y, size 32, nothing selected by default. The source's buttons behave as a one-of-six choice, so Segmented is the honest control.
     - "From" and "To" as two `Input` (Ca1E) of 156 with a calendar suffix glyph, mono values.
     - "Interval" `SelectTrigger` (Ca1G) "Daily", with the helper at 12 in text3.
     - The switch row "Incremental Download" with its sub-line (`Switch` Ca1K at right).
     - Then the primary `Button` (CaS primary, 40, full width) "Download All (12)" with "Clear Selection" (outline 32) under it when rows are ticked.
     - All fields use `Field` (Ca1O) with calm labels. Reason: every setting and the one primary are visible together, with no scroll.
   - **Right, "Symbols (12)"** (`SectionPanel`, flex 840).
     - Header actions: `Tag` "{n} selected" when any, "Delete ({n})" (`Button` danger-outline 28), "Select All" / "Deselect All" (outline 28).
     - Under the header, the add row as a 48 band (`FilterBar` Ca31 search slot): `Input` placeholder "Search symbol to add..." (flex), exchange `SelectTrigger` 112 "NSE", "Add" (`Button` secondary 32), "Bulk" (outline 32).
     - The suggestions open as a `Menu` (Ca1H) under the input: symbol in mono 14/500, "{name} - {exchange}" in text2.
     - Then `DataTable` (Ca2Z) density 32: checkbox 40 · "Symbol" (symbol kind, flex) · "Exchange" (tag, 120) · "Added" (text, 120) · "Actions" (actions, 88, right).
     - Actions are `IconButton` (Ca1D) 24: chart glyph with tooltip "View chart", and a cross with tooltip "Remove from watchlist".
     - Ticked rows are on `pressed`.
     - About 18 rows above the fold; the table scrolls inside the panel.
     - Reason: the list the trader acts on gets the width; the add row sits on top of the list it adds to.
5. **Scheduler tab.**
   - A band 48: "Scheduled Downloads" (16/600) and "Automate data downloads on a schedule" (text2) at left, "Create Schedule" primary at right.
   - Then one full-width `SectionPanel` holding schedule rows, drawn locally as **ScheduleRow** (72 tall, hairline between). It carries:
     - name 14/600;
     - status as `StatusPill` (CaV): Active done, Running working, Paused in the warning tone, Disabled off;
     - `Tag` "Daily" / "1 Min";
     - line 2 in text2;
     - line 3 "Next: ... Last: ... Runs: ..." in 12 mono figures;
     - at right `Switch`, then `IconButton`s Pause or Resume, Run now, Edit, View history and Delete (danger), each with its source title as tooltip.
   - Expanded: "Recent Executions" as a `DataTable` density 28 inset 16: "Time" · "Status" (`StatusPill`) · "Symbols" (number, right) · "Records" (number, right) · "Error" (text, loss).
   - Reason: a schedule is a sentence plus controls, not a grid row; drawing it locally keeps the source's two-line reading.
6. **Download Jobs tab.**
   - One full-width `SectionPanel` "Download Jobs" with "Refresh" (outline 28) in its header.
   - Rows are drawn locally as **JobRow** (64; 84 with progress):
     - `StatusPill` with the raw status word;
     - "Job 7c41e9b2" mono;
     - `Tag` "watchlist";
     - "1m | 2025-12-17 to 2026-12-17" in mono text2;
     - counts: done in profit, failed in loss, "/ 12 total" in text3;
     - while running or paused, `Progress` (Ca11, 4px, accent) and "Downloading: SBIN (58%)" in 12 text2;
     - at right the actions as `Button` outline 28 **with labels**: Pause, Resume, Cancel, Delete. Retry keeps its label. See Q4: today they have no names.
   - Reason: a running job's progress must be readable at a glance, and Stop next to Pause must not be guessed.
7. **Export/Import tab.**
   - A 48 quick-add band: `Input` "Quick add symbol to watchlist..." flex, exchange `SelectTrigger` 112, "Add to Watchlist" primary 32, "Bulk" outline 32.
   - Then a `FilterBar` (Ca31) 48: search "Filter symbols...", selects "Exchange" and "Has Interval", and at right "Delete ({n})" (danger-outline, when any ticked), "Export" (outline, file glyph), "Import" (outline, upload glyph).
   - Then a `DataTable` density 32 full width:

     | Column | Kind | Width |
     | --- | --- | --- |
     | checkbox | | 40 |
     | "Symbol" | symbol | 200 |
     | "Exchange" | tag | 112 |
     | "Available Intervals" | locally drawn interval chips | flex |
     | "Total Records" | number, right | 128 |
     | "Date Range" | code | 216 |
     | actions | chart and delete IconButtons | 72 |

   - Interval chips are local: a 24 high chip "1m 93k" (mono 12; 1m filled ink, D neutral, computed outline) with the source's title as tooltip.
   - Reason: the catalog is the store's table of contents; the chips are both data and links.
8. **Dialogs.**
   - All use `Dialog` (Ca15) over the shell's scrim, at these widths:

     | Dialog | Width |
     | --- | --- |
     | Schedule | 512 |
     | Bulk Add | 448 |
     | Import | 448 |
     | Export | 576 |
     | Confirms | 400 |

   - Fields use `Field`, `Input`, `Textarea` (Ca1F, mono) and `SelectTrigger`.
   - Export's timeframe tiles are drawn locally: 10 tiles of 52 x 52, each with `Checkbox` (Ca1L), the code in mono 14 and "Stored" or "Computed" in 12 text3. A computed tile has a dashed hairline in Live, which reads as "built, not kept".
   - The confirm buttons are `Button` danger.

**Tablet landscape 1024 x 768** (body 968 x 692).

- Same structure. The page band holds the figures and "Charts".
- Tabs 40.
- On Watchlist, "Download Settings" is 320 wide and Symbols 648. Symbols drops "Added" below 768 only, as the source does, so it keeps all columns here.
- About 14 rows above the fold.
- The Export/Import table drops nothing at 968: "Date Range" fits at 200.

**Tablet portrait 768 x 1024** (body 712 x 948).

- **Watchlist.** "Download Settings" spans the full width as a compact two-column panel:
  - left: Quick Date Range, From, To;
  - right: Interval with its helper, Incremental Download, the primary.

  It is about 232 tall. The Symbols panel sits under it with about 15 rows.
- **Export/Import.** The table hides "Date Range" below 768, as the source does (`hidden md:table-cell`); at exactly 768 it shows. Keep it at 712 wide by narrowing "Available Intervals" to two chips per line.
- Touch: rows 36, actions 32.

**Phone 390 x 844** (body 390 x 644).

- **Shell.** `PhoneTopBar` "Historify". The page band becomes 40: the three figures in a row (micro labels above, mono 14), and "Charts" as an `IconButton` 44 with the label hidden, as the source hides it below 640.
- **Tabs.** `Tabs` size 40 with the short labels "Watch", "Sched", "Jobs", "Export" and their counts, four equal tabs.
- **Watchlist.**
  - The add row is two lines: `Input` 44 full width, then the exchange select (flex), "Add" and "Bulk" (44).
  - "Download Settings" is a `SectionPanel` with a disclosure chevron in its header (Q5): fields stacked, Segmented 44, From and To side by side.
  - The Symbols list is a `DataTable` density 44 with "Symbol" and actions only. Exchange appears under the symbol as "({exchange})", which is the source's own phone pattern on the catalog (`:1965`); on the watchlist the source simply hides it (Q7).
  - The primary "Download All (12)" is pinned as a 64 action bar above the bottom bar (`Button` primary 44, full width, hairline above). Reason: the download is the job, and on a phone the settings and the list push it below the fold today.
- **Scheduler, Jobs, Export.** The same rows, stacked. ScheduleRow puts its controls on a second line, and JobRow puts its actions on a last line. The catalog table shows checkbox, Symbol with "({exchange})", Available Intervals and actions, as the source does below 640.
- **Dialogs** become bottom sheets 390 wide (`Dialog` at width 390, radius 12 top corners only), with fields at 44.

### 1.7 Sample data

Indian broker `zerodha`, session 17 Dec 2026 14:35 IST, user "trader" (initial T).

**Stats:** 38.6 MB · 5,48,801 · 12.

**Watchlist (12)**, Added in `toLocaleDateString` en-IN:

| Symbol | Exchange | Added |
| --- | --- | --- |
| NIFTY | NSE_INDEX | 2/12/2026 |
| BANKNIFTY | NSE_INDEX | 2/12/2026 |
| RELIANCE | NSE | 2/12/2026 |
| HDFCBANK | NSE | 2/12/2026 |
| INFY | NSE | 2/12/2026 |
| TCS | NSE | 3/12/2026 |
| SBIN | NSE | 3/12/2026 |
| ICICIBANK | NSE | 3/12/2026 |
| ITC | NSE | 3/12/2026 |
| TATAMOTORS | NSE | 3/12/2026 |
| NIFTY29DEC26FUT | NFO | 29/9/2026 |
| GOLDM05JAN27FUT | MCX | 22/9/2026 |

**Download Settings:** no preset chosen; From 17/11/2026, To 17/12/2026; Interval Daily; Incremental Download off; "Download All (12)". Selected state board: three rows ticked, "3 selected", "Download Selected (3)", "Delete (3)".

**Catalog (Export/Import)**:

| Symbol | Exchange | Available Intervals | Total Records | Date Range |
| --- | --- | --- | --- | --- |
| NIFTY | NSE_INDEX | 1m 93k, D 1k | 93,861 | 2021-12-17 - 2026-12-17 |
| BANKNIFTY | NSE_INDEX | 1m 93k, D 1k | 93,861 | 2021-12-17 - 2026-12-17 |
| RELIANCE | NSE | 1m 93k, D 1k | 93,861 | 2021-12-17 - 2026-12-17 |
| HDFCBANK | NSE | 1m 93k, D 1k | 93,861 | 2021-12-17 - 2026-12-17 |
| INFY | NSE | 1m 93k, D 1k | 93,861 | 2021-12-17 - 2026-12-17 |
| TCS | NSE | D 1k | 1,236 | 2021-12-17 - 2026-12-17 |
| SBIN | NSE | D 1k | 1,236 | 2021-12-17 - 2026-12-17 |
| ICICIBANK | NSE | D 1k | 1,236 | 2021-12-17 - 2026-12-17 |
| ITC | NSE | D 1k | 1,236 | 2021-12-17 - 2026-12-17 |
| TATAMOTORS | NSE | D 1k | 1,236 | 2021-12-17 - 2026-12-17 |
| NIFTY29DEC26FUT | NFO | 1m 21k, D 56 | 21,056 | 2026-09-29 - 2026-12-17 |
| GOLDM05JAN27FUT | MCX | 1m 52k, D 60 | 52,260 | 2026-09-22 - 2026-12-17 |

The interval titles are, for example, "92,625 records (2025-12-17 - 2026-12-17)" and "1,236 records (2021-12-17 - 2026-12-17)". Total records add up to 5,48,801.

**Download Jobs:**

| Job | Type | Status | Line 2 | Counts | Progress |
| --- | --- | --- | --- | --- | --- |
| Job 7c41e9b2 | watchlist | running | 1m \| 2025-12-17 to 2026-12-17 | 7, / 12 total | "Downloading: SBIN (58%)" |
| Job 9b15c4e7 | watchlist | completed_with_errors | D \| 2021-12-17 to 2026-12-17 | 11, 1, / 12 total | Retry |
| Job 2d8f0a63 | scheduled | completed | D \| 2026-12-16 to 2026-12-17 | 12, / 12 total | |

Tab count on Download Jobs: 1.

**Scheduler:**

| Name | Status | Interval | Line 2 | Line 3 |
| --- | --- | --- | --- | --- |
| Daily Watchlist Update | Active | Daily | "Daily at 3:45 PM IST - Downloads daily data for all watchlist symbols" | "Next: 17/12/2026, 3:45:00 pm", "Last: 16/12/2026, 3:45:00 pm", "Runs: 41 (40 ok, 1 failed)" |
| Intraday refresh | Paused | 1 Min | "Every 30 minutes" | "Last: 17/12/2026, 11:30:00 am", "Runs: 96 (96 ok, 0 failed)" |

Tab count on Scheduler: 1.

Expanded Recent Executions for the first:

| Time | Status | Symbols | Records | Error |
| --- | --- | --- | --- | --- |
| 16/12/2026, 3:45:02 pm | completed | 12/12 | 12 | |
| 15/12/2026, 3:45:01 pm | completed | 12/12 | 12 | |
| 12/12/2026, 3:45:03 pm | failed | 0/0 | 0 | Watchlist is empty |

The error text is a real service message (`openalgo/services/historify_service.py:461`).

**Crypto row** (broker `deltaexchange`):

- Stats: 2.3 MB · 651,650 · 5.
- Watchlist and catalog:

  | Symbol | Exchange | Available Intervals | Total Records | Date Range |
  | --- | --- | --- | --- | --- |
  | BTCUSDFUT | CRYPTO | 1m 130k, D 730 | 130,330 | 2024-12-18 - 2026-12-17 |
  | ETHUSDFUT | CRYPTO | 1m 130k, D 730 | 130,330 | 2024-12-18 - 2026-12-17 |
  | SOLUSDFUT | CRYPTO | 1m 130k, D 730 | 130,330 | 2024-12-18 - 2026-12-17 |
  | BNBUSDFUT | CRYPTO | 1m 130k, D 730 | 130,330 | 2024-12-18 - 2026-12-17 |
  | XRPUSDFUT | CRYPTO | 1m 130k, D 730 | 130,330 | 2024-12-18 - 2026-12-17 |

  1m is 90 days at 1,440 a day; D is 730 days.
- The add row exchange select reads "NSE" (the source default; see 1.4).

---

## 2. /historify/charts and /historify/charts/:symbol (`pages/HistorifyCharts.tsx`)

### 2.1 Who comes here and what for

The same Historify traders come here to look at what they have downloaded. They chart stored candles at any timeframe the store can build, add indicators and drawings, compare up to eight panes, and step through history with bar replay. There is no live feed and no order entry: "every chart here is data you already hold" (`HistorifyChartPane.tsx`, empty state). They arrive from "Charts", a row's chart link or a catalog interval badge, which opens the symbol at that interval.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a menu |
| --- | --- | --- |
| 1440 x 900 | Every pane whole: toolbar, drawing rail, chart, status line, bottom bar; pane 0's Back, layout and reload controls | Menus (chart image, timeframe, chart type), dialogs (Indicators, Objects, Chart settings) |
| 1024 x 768 | The same; toolbar labels collapse to icons (Indicators keeps its count) | as above |
| 390 x 844 | One pane: toolbar (symbol, interval, chart type and full screen visible; the rest scrolls sideways), the chart, the widget's compact controls | Layout picker (more than one pane is unusable at 390; behaviour keeps the saved layout, see 2.6) |

### 2.3 Inventory

**Page** (`HistorifyCharts.tsx`):

- Layout comes from `historify-charts-layout` (default 'single'). The layouts are Single, 2 columns, 2 rows, 1 + 2, 2 × 2, 3 × 2 and 4 × 2 (`lib/chart/layouts.tsx`).
- Panes come from `historify-charts-panes`, up to 8. A blank pane is NSE, D, candlestick (`:41`).
- The address follows pane 0, with replace.
- The catalog query has a 60 s stale time and no refetch on focus.
- The calendar is prepared through `/api/websocket/apikey` and `prepareSessionHours` (`:123-139`).

**Page controls**, on pane 0 only (`:252-275`):

| Control | Exact text and behaviour |
| --- | --- |
| Back | ArrowLeft link, title "Back to Historify" |
| Layout | ChartLayoutPicker, title and aria "Chart layout": 4-column grid of previews with pane counts |
| Reload | IconButton, title "Reading your local data" while loading, else `Reload downloaded symbols ({n})` |

**Pane toolbar** (`HistorifyChartPane.tsx`, h-10, scrolls sideways; buttons 28):

| Order | Control | Exact text |
| --- | --- | --- |
| 1 | Symbol | Search glyph + symbol + secondary badge exchange, or "Select symbol" (`:373`). Opens a w-80 picker: placeholder "Search downloaded symbols" (`:380`). Rows: symbol, name, outline badge exchange (10px today), sources "1m D" (10px today); at most 50 (`:175`). Empty: "Nothing has been downloaded yet. Download a symbol from Historify to chart it." or "No downloaded symbol matches that. Only symbols already in your local data appear here." |
| 2 | Interval | `TimeframeMenu` (`:420-422`): favourites strip ("Favorite intervals", hidden below 640), trigger with the current code, popover "Add custom interval" and folding sections Minutes, Hours, Days, Weeks, Months. Items are STANDARD_INTERVALS 1m 3m 5m 10m 15m 30m 1h 2h 4h D W M Q Y; an interval the store cannot build is disabled |
| 3 | Chart type | dropdown w-52 of the chart type groups; trigger title = the chart type's label (`:434`) |
| 4 | Indicators | outline, title "Indicators" (`:464`), label from 640, count chip; opens `IndicatorPickerDialog` (shared with /trading) |
| 5 | Page controls | pane 0 only (above) |
| 6 | Replay | outline, Rewind glyph, title "Bar replay" (`:488`); primary border while on |
| 7 | Undo, Redo | titles "Undo drawing", "Redo drawing" (`:501`, `:511`) |
| right | Chart image | title "Chart image" (`:521`), menu "Copy to clipboard", "Download image" |
| right | Objects | title "Objects" (`:536`); opens the widget's Objects panel (engine DOM) |
| right | Chart settings | title "Chart settings" (`:545`); opens the widget's settings dialog (engine DOM) |
| right | Full screen | title "Full screen" / "Exit full screen" (`:554`) |

**Pane body**: `OpenAlgoChart`, the packaged widget, created with `topbar` off, `rail` on, `statusline` on, the bottom bar at its default (on), `pollIntervalMs` 0 and no `onOrder` (`OpenAlgoChart.tsx:323-352`). Volume is off by default. Body states (`:600-625`):

| State | Exact text |
| --- | --- |
| Loading | "Reading your local data" |
| Not stored | "{symbol} is not in your local data", "Download it from Historify on {exchange}, or pick a symbol you already hold." (Layers glyph) |
| No symbol | "Pick a symbol to chart", then "Nothing has been downloaded yet. Download a symbol from Historify and it will appear here." or "Only symbols in your local data are listed, so every chart here is data you already hold." |

**Floating notices** (bottom centre of the pane):

- 'That data could not be read from your local store. Try the symbol again, and re-download it from Historify if this keeps happening.'
- 'No candles are stored for this symbol at this timeframe yet. Download the range you want from Historify.'
- The unavailable-interval reasons (`lib/historify/intervals.ts:154-165`):
  - "{token} is not a timeframe this data store can build. Pick one from the list, or compose minutes, hours, weeks, months, quarters or years."
  - "This timeframe is built from 1 minute data, which has not been downloaded for this symbol. Download 1 minute data from Historify first."
  - "Weekly, monthly, quarterly and yearly candles are built from daily data, which has not been downloaded for this symbol. Download daily data from Historify first."

**Right-click menu** (`components/chart/ChartContextMenu.tsx`): "Reset chart view", "Chart settings...", "Hide drawing tools" / "Show drawing tools", "Hide volume" / "Show volume", "Grid" with submenu Grid, Horizontal, Vertical, None. There are no trade rows.

**Replay bar** (`components/chart/ChartReplayBar.tsx`, h-9):

- Picking: "Pick a starting bar", "Click a candle to begin there. Everything after it is hidden until you step forward.", "Cancel".
- Running: "Previous bar", Play / Pause, "Next bar", slider (aria "Replay position"), "{i} / {total}", speed (aria "Replay speed": 0.5x 1x 2x 5x 10x), "Exit replay".

**Toasts:**

- 'Your downloaded data could not be listed. Reload the page, and check that OpenAlgo is still running if it keeps failing.' (catalog failure)
- `{SYMBOL} has not been downloaded on {EXCHANGE} yet. Download it from Historify to chart it.` (deep link, `:208-229`). A deep link to an interval that is not stored falls back to the first stored one.
- 'Full screen is not available in this browser.'
- 'Chart copied to the clipboard.'
- 'The chart could not be copied. Your browser only allows this over a secure connection, so use Download image instead.' (`:324`)
- `The chart cannot draw {x} candles. Pick another timeframe.`

**What updates live:** nothing streams. The chart is static by design; the reload button re-reads the catalog.

### 2.4 Markets

CRYPTO data charts on the 24/7 calendar (`sessionHours.ts:32`), so W, M and computed minute intervals include weekends. The price scale and status line are engine DOM. Per Approved finding 3 they group internationally for CRYPTO (98,412.50) and in the Indian way for Indian exchanges (1,28,412.00 for GOLDM); this is an implementation note for the engine locale, so draw it that way. No order rows on either market. Draw one crypto board on desktop: BTCUSDFUT, D, single pane.

### 2.5 Today's layout and what is wrong for a trader

- **Navigation.** `Navbar fluid` (56) sits above a `ChartGrid` with `gap-1 p-1`: 4px gaps and rounded pane frames on a page meant to be all chart. The focused pane is shown only by a `primary/60` border.
- **One toolbar per pane, with the page controls jammed in.** Pane 0 carries Back, layout and reload between Indicators and Replay. On a 2 × 2 grid at 1440 each pane is 718 wide, so the toolbar scrolls and Full screen hides off the right edge.
- **Picker text.** The symbol picker's exchange and sources are 10px.
- **Phone.** The navbar plus a 40 toolbar plus the widget's own compact controls leave little chart. There is no phone bottom nav at all: this frame is outside `Layout`.

### 2.6 Proposed v3 layout

**Desktop 1440 x 900.** `AppShell` (Ca39), `current="historify"`, `rail="collapsed"` (56), `title="Historify Charts"`, `breadcrumb="Data / Historify"`. Body 1384 x 824.

- **The grid.** Use `ChartGrid` (Ca35) for single and 2 × 2. Its layouts stop at two by two; 3 × 2 and 4 × 2 are drawn locally from the same pane, and `LayoutPicker` (Ca3M) shows all seven presets. Panes tile on 1px hairlines with no gap. The focused pane gets a 1px accent frame inside the hairline. Reason: every pixel goes to the chart; the accent says which pane the toolbar drives.
- **Each pane is drawn locally as HistorifyPane:**
  - **Pane toolbar 40**, drawn locally from `Button` and `IconButton` in the `TerminalToolbar` (Ca2N) style, because the order, items and words differ from /trading. Order: symbol button (symbol mono 14/500 + exchange `Tag`), interval (favourites then the `TimeframeMenu` Ca3I trigger), chart type (opens `ChartTypeMenu` Ca3K), "Indicators" with count, and on pane 0 only Back / layout / reload. Then Replay, Undo, Redo, and at right Chart image, Objects, Chart settings, Full screen, which stay fixed outside the scrolling part.
  - **Drawing rail** `DrawingRail` (Ca3V), 42 wide. It is the widget's own rail, so draw it as the engine draws it.
  - **Chart** `ChartCanvas` (Ca1) at the exact box: 1384 - 42 = 1342 wide, 824 - 40 - 28 = 756 tall for a single pane. Use `volume={false}` (off by default here), `position={false}` and `order={false}`.
  - **Status line** at the chart's top left, with `PaneLegend` (Ca22) in its compact form: symbol, interval and O H L C of the latest bar. This is engine DOM themed by `--oac-*`.
  - **Bottom bar** `ChartBottomBar` (Ca42), 28 (engine DOM, fixed sizes).
- **Overlays.**
  - The symbol picker is a `Popover` (Ca16) 320: `Input` "Search downloaded symbols", rows 36 with the symbol, name in text2, exchange `Tag` and sources "1m D" in 12 mono text3.
  - Body states are `PaneStateOverlay` (Ca2G) with the source's words.
  - Floating notices are `InlineAlert` (Ca14), compact, at bottom centre above the bottom bar.
  - The right-click menu is `ChartContextMenu` (Ca3D) **without trade rows**. Ca3D draws /trading's order rows by default, so its owner needs a way to hide them (a `trading={false}` prop); otherwise draw the five rows locally from `Menu` (Ca1H).
  - `IndicatorPickerDialog` (Ca3S) is reused as is.
  - The replay bar uses the pane variant of `WorkspaceReplayBar` (Ca3P) for its parts. Historify's words differ from /trading's ("Pick a starting bar" against "Select a bar to replay from"), so pass the source's text or draw it locally from Ca3P's parts.
- **Not drawn.** Objects and Chart settings are the widget's own dialogs (engine DOM). Do not draw `ObjectsPanel` (Ca3J) or `ChartSettingsDialog` (Ca4I) in their place unless their tabs match the widget's.

**Tablet landscape 1024 x 768** (body 968 x 692). Rail 56 as on every tablet.

- Single: ChartCanvas 926 x 624.
- 2 × 2: four panes of 484 x 346. Each toolbar shows the symbol, interval and Full screen fixed and scrolls the rest. Labels collapse to icons with tooltips. Indicators keeps its count chip.

**Tablet portrait 768 x 1024** (body 712 x 948). Single is the board, with the chart at 670 x 880. 2 rows is the useful split here: two panes of 712 x 474.

**Phone 390 x 844** (body 390 x 644).

- `PhoneTopBar` "Historify Charts" with a back affordance to Historify. On the phone the Back link moves there from the pane toolbar: same destination, same title, departure 6.
- One pane at full width:
  - toolbar 44 (symbol and interval fixed at left, Full screen fixed at right, the rest scrolling);
  - the chart with the `compact` ChartCanvas;
  - under it the widget's compact controls (engine DOM, activated by the widget at 640 or less), a 44 bar with Draw, Studies and Objects.

  With the top bar off there is no More sheet, so the widget's bottom bar stays (`openalgo-charts` `widget.mdx`, "Mobile widget controls").
- A saved multi-pane layout still shows only pane 0 on a phone if the implementation can do so without changing storage. Otherwise draw what the source does (the grid at 390), and raise it as Q9.

### 2.7 Sample data

- **Pane 0:** RELIANCE, NSE, D, candlestick. Last close 1,543.25, O 1,528.00 H 1,548.90 L 1,524.40 (spec 7; daily candles from the store). Sources "1m D".
- **2 × 2 board:**
  - NIFTY (NSE_INDEX, D, 26,012.45);
  - BANKNIFTY (NSE_INDEX, 1h, 58,286.90);
  - NIFTY29DEC26FUT (NFO, 15m, built from 1m, 26,081.00);
  - GOLDM05JAN27FUT (MCX, D, 1,28,412.00).
- **Symbol picker:** the 12 catalog symbols; three visible rows read "RELIANCE · Reliance Industries · NSE · 1m D", "TCS · Tata Consultancy Services · NSE · D", "GOLDM05JAN27FUT · GOLDM · MCX · 1m D".
- **Unavailable-interval board:** TCS at 15m, which has no 1m data, gives "This timeframe is built from 1 minute data, which has not been downloaded for this symbol. Download 1 minute data from Historify first."
- **Not-stored board:** deep link `/historify/charts/HDFCBANK?exchange=BSE&interval=D` gives the toast "HDFCBANK has not been downloaded on BSE yet. Download it from Historify to chart it." and the body "HDFCBANK is not in your local data".
- **Crypto board:** BTCUSDFUT, CRYPTO, D. Last 98,412.50, O 97,180.00 H 98,690.00 L 96,905.50 (spec 7.1), with weekend candles present.

---

## 3. /search/token (`pages/Token.tsx`), title "Symbol Search"

### 3.1 Who comes here and what for

Traders and developers come here to find the exact OpenAlgo symbol, the broker's symbol, the token or the lot size. They need it for a webhook, a TradingView or Chartink alert, a Python strategy, Historify's Bulk Add, or before an order. Options traders browse a contract set: one F&O exchange, an underlying, an expiry, calls or puts and a strike range. The page builds the query; the results open on `/search`.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Symbol field with its hint, Exchange picker, the F&O filters when shown, "Search Symbol"; Recent Searches | Search Tips |
| 1024 x 768 | The same | Search Tips |
| 390 x 844 | Symbol, Exchange, the F&O filters when shown, "Search Symbol" | Recent Searches, Search Tips |

### 3.3 Inventory

| Item | Source | Exact text, type, default |
| --- | --- | --- |
| Title | `:393` | "Symbol Search" (h1 36, 48 from 1024) |
| Sub-line | `:394-396` | "Search for symbols across different exchanges to get detailed information" |
| Symbol label | `:406` | "Symbol, Name, or Token" |
| Symbol hint (right of label) | `:407-415` | the error in red when set; else "(Optional — browse selected exchange)" in green when exchanges are picked; else "(Or pick an exchange)" in muted |
| Symbol input | `:416-436` | text. Placeholder 'e.g., nifty, RELIANCE, 2885', or 'e.g., BTC, BTCUSDFUT, ETH' on a crypto broker. Spinner at right while searching. 300 ms debounce, at least 2 characters, 10 suggestions |
| Suggestions | `:443-470` | rows: symbol (600), then "{name} \| {expiry} \| Strike: {strike}" (expiry and strike only when set), "Token: {token}" (mono 12), exchange as a filled pill. Picking one sets the symbol and that one exchange; it does not search |
| No suggestions | `:473-481` | Search glyph, "No results found", "Try a different search term" |
| Exchange label | `:487` | "Exchange" |
| Exchange button | `:488-500` | outline; "Select Exchange(s)", the one exchange's label, or "{n} exchanges selected" |
| Exchange popover | `:502-540` | w-72; header "Pick one or more" + "Clear"; a checkbox per supported exchange |
| Chips | `:542-564` | when more than one exchange: a removable chip per exchange (aria "Remove {exchange}"), helper "F&O filters (underlying, expiry) are hidden when more than one exchange is selected — pick one F&O exchange to use them." |
| F&O divider | `:567-576` | "F&O Filters" with a spinner while loading; shown only for exactly one F&O exchange |
| Underlying | `:578-596` | native select, first option "All Underlyings" |
| Instrument Type | `:598-625` | checkboxes "Futures (FUT)", "Calls (CE)", "Puts (PE)"; "(All)" beside the label when none is ticked |
| Expiry Date | `:627-645` | native select, first option "All Expiries"; reloads for the chosen underlying |
| Min Strike / Max Strike | `:647-667` | number, placeholders "e.g., 24000" and "e.g., 26000"; only when CE or PE is ticked; two columns from 768 |
| Submit | `:671-676` | full width lg, Search glyph, "Search Symbol" |
| Validation | `:311` | 'Select at least one exchange' (shown in the Symbol hint slot) |
| Recent Searches | `:681-730` | History glyph, "Recent Searches", ghost "Clear" (Trash2). Chips in mono: "SYMBOL · EXCH · [filters]" (`:71-82`; filters underlying, type, expiry, "{min}-{max}" with "*" for an open end; "(empty)" when nothing). Chip title "Click to re-run this search"; remove cross with title and aria "Remove from history". Hidden when there is no history |
| Search Tips | `:733-804` | Info glyph, "Search Tips" |

The two Search Tips variants:

- **Indian** (`:763-801`):
  - "Stock Search:": By symbol: RELIANCE, INFY; By company name: "Reliance Industries"; By token number: 2885.
  - "Futures & Options:": Futures: "nifty oct fut", "banknifty dec fut"; Call Options: "nifty 25000 ce"; Put Options: "nifty 24000 pe".
  - "Tip: Select the appropriate exchange (NFO for F&O, NSE for stocks) for accurate results".
- **Crypto** (`:739-761`):
  - "Crypto Search:": Perpetual Futures: BTCUSDFUT, ETHUSDFUT; Spot: BTCINR, ETHINR; Options: "BTC 80000 CE", "ETH 2000 PE".
  - "Tip: Use F&O filters to narrow by underlying, expiry, and strike price".

**Loading:** the spinner in the Symbol field and the spinner by "F&O Filters". **Errors:** the validation line only; a failed suggestion fetch shows the no-results box. **Live:** nothing streams.

### 3.4 Markets

This page branches on `isCrypto` (0.4).

- **On Delta:**
  - The placeholder and Search Tips switch to their crypto text.
  - The exchange popover lists one row, CRYPTO.
  - Picking it shows the F&O filters: Underlying lists BTC, ETH, SOL, BNB, XRP from the server, and Expiry Date lists dated expiries.
  - Suggestions read, for example, "BTCUSDFUT / BTC / Token: 27 / CRYPTO". Per Approved finding 5, the perpetual's line becomes "BTC | Perpetual".
- **On an Indian broker:** the exchange list is the broker's `supported_exchanges`.

The Search Tips content is the source's per-market variant, drawn verbatim. Its "Tip:" lines name exchanges, so they must not be shared.

### 3.5 Today's layout and what is wrong for a trader

- **Centred and narrow.** An 896 column in the middle of a 1440 screen, under a 48px headline and a sentence. The form starts about 230 down. Recent Searches and Search Tips push below the fold, so the history a trader re-runs every day sits under the fold.
- **The primary is far away.** "Search Symbol" is at the very bottom of the card, under the filters.
- **The validation error is in the wrong place.** 'Select at least one exchange' is printed beside the Symbol label, far from the Exchange button it is about. This is behaviour, so it stays; v3 can make it louder, not move it (Q10).
- **Two dashes in copy** (0.5).

### 3.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824). `AppShell` `current="search"`, `title="Symbol Search"`, `breadcrumb="Data"`.

1. **Page band 40**, local. The sub-line "Search for symbols across different exchanges to get detailed information" in text2. The 48px headline goes: the title is in the top bar.
2. **Query panel**: `SectionPanel` (Ca29), full width, no header.
   - **Row 1 (Field row, 64).** Three fields side by side:
     - `Field` (Ca1O, calm label) "Symbol, Name, or Token" with its hint in the `aside` slot. Hint tones: error loss, picked profit, otherwise text3. The input is `Input` (Ca1E) 36 with a `Spinner` (CaZ) suffix while searching, and takes the flex width.
     - `Field` "Exchange" (width 280) with `SelectTrigger` (Ca1G) showing "Select Exchange(s)".
     - "Search Symbol" (`Button` primary 36, width 160, search glyph).

     Reason: the whole query and its action sit on one line, as in every search tool a trader uses.
   - **Exchange popover.** `Popover` (Ca16) 288: header "Pick one or more" with "Clear" (`Button` link). The list of `Checkbox` (Ca1L) rows 32 shows each code in mono.
   - **Chips row** (32, only with several exchanges): `Tag` chips with a 16 cross (24 hit), then the helper in text2.
   - **Row 2, "F&O Filters"** (only for one F&O exchange; a 28 labelled hairline divider, then a 64 field row):
     - "Underlying" `SelectTrigger` 200;
     - "Instrument Type" as three `Checkbox` items inline, with "(All)" in text3 when none is ticked;
     - "Expiry Date" `SelectTrigger` 200;
     - "Min Strike" and "Max Strike" `Input` number 140 each, mono, shown with CE or PE.

     Reason: the contract filters read left to right in the order a trader narrows: underlying, kind, expiry, strikes.
   - **Suggestions** open as a `Menu` (Ca1H) under the Symbol input, at the input's width. Rows are 52:
     - symbol in mono 14/500;
     - the "name | expiry | Strike: n" line in text2 12;
     - "Token: n" in mono 12 text3;
     - the exchange as a `Tag` at right.

     The empty box is `EmptyState` (Ca17), compact: "No results found" / "Try a different search term".
3. **Lower area.** Two panels on a vertical hairline:
   - **Left, "Recent Searches"** (`SectionPanel`, flex, "Clear" ghost in the header). The chips are drawn locally as **HistoryChip**: 28 high, mono 12, a cross at right with a 24 hit, and title "Click to re-run this search". They wrap in rows.
   - **Right, "Search Tips"** (`SectionPanel` 440). The source's tip block as definition rows: `KeyValueList` (Ca27) with the label at left and the examples in mono at right, then the "Tip:" line in text2.

   Reason: the trader's own history is the fastest path, so it is above the fold. The tips are reference and sit beside it.

Heights at 1440: band 40, row 1 64, F&O divider and row 92, panel padding 32. That puts the lower area at about 230, with 590 left for Recent Searches and Search Tips.

**Tablet landscape 1024 x 768.**

- Row 1: Symbol (flex) and Exchange (240) on one line, "Search Symbol" on the right at 140.
- F&O row: Underlying, Expiry Date and Instrument Type on one line; Min and Max Strike on a second line.
- Recent Searches and Search Tips side by side at 528 / 440.

**Tablet portrait 768 x 1024.**

- Symbol takes the full width.
- Exchange and "Search Symbol" share line 2.
- The F&O fields sit in two columns, as the source does from 768.
- Recent Searches spans the full width, with Search Tips under it.

**Phone 390 x 844.**

- Fields stack at 44, in this order: Symbol, Exchange, the F&O block (Underlying, Instrument Type as three checkbox rows of 44, Expiry Date, Min and Max Strike in two columns).
- Then "Search Symbol" (primary 44, full width). With F&O open the whole form is about 540 of 644, so the primary stays above the fold.
- Recent Searches and Search Tips follow.
- Suggestions open as a full-width sheet under the field, with rows of 56.

### 3.7 Sample data

**Indian board:**

- Symbol empty; Exchange NFO; F&O Filters shown.
- Underlying NIFTY; Calls (CE) ticked; Expiry Date 29-DEC-26; Min Strike 25800; Max Strike 26200.
- The hint reads "(Optional: browse selected exchange)".

Recent Searches:

- "NFO · [NIFTY CE 29-DEC-26 25800-26200]"
- "RELIANCE · NSE"
- "SBIN · NSE,BSE"
- "BANKNIFTY · NFO · [BANKNIFTY FUT]"
- "GOLDM · MCX"

Suggestions board: typed "relia". Rows:

| Symbol | Line 2 | Token | Exchange |
| --- | --- | --- | --- |
| RELIANCE | "RELIANCE INDUSTRIES" | "Token: 2885" | NSE |
| RELIANCE | "RELIANCE INDUSTRIES" | "Token: 500325" | BSE |
| RELIANCE29DEC26FUT | "RELIANCE \| 29-DEC-26" | "Token: 11245314" | NFO |
| RELIANCE29DEC261540CE | "RELIANCE \| 29-DEC-26 \| Strike: 1540" | "Token: 11250690" | NFO |

**Crypto board:**

- Exchange CRYPTO picked; F&O Filters shown, with Underlying BTC, nothing ticked ("(All)"), and Expiry Date "All Expiries".
- Placeholder 'e.g., BTC, BTCUSDFUT, ETH'. Search Tips shows the crypto block.

Suggestions for "btc":

| Symbol | Line 2 | Token | Exchange |
| --- | --- | --- | --- |
| BTCUSDFUT | "BTC \| Perpetual" | "Token: 27" | CRYPTO |
| BTCINR | "BTC" | "Token: 14969" | CRYPTO |
| BTC26DEC2698000CE | "BTC \| 26-DEC-26 \| Strike: 98000" | "Token: 118204" | CRYPTO |

---

## 4. /search (`pages/Search.tsx`), title "Search Results"

### 4.1 Who comes here and what for

The trader lands here from Symbol Search or a Recent search chip. They read the matching contracts, tick the ones they need, and copy them in the format their tool wants:

- "EXCHANGE:SYMBOL" for most;
- "SYMBOL,EXCHANGE" for Historify's Bulk Add;
- the broker symbol;
- the token.

They can also download the rows as CSV. Lot size and freeze quantity are read here before sizing an order.

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | "Found" count, "New Search", the selection and copy toolbar, the table header and about 19 rows | Pagination (it follows the table) |
| 1024 x 768 | The same with about 15 rows; Name truncates first | Pagination |
| 390 x 844 | "Found", the toolbar (two lines), the table with Symbol pinned and about 7 rows | The other columns (scroll sideways), pagination |

### 4.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:377` | "Search Results" |
| New Search | `:379-383` | primary, Search glyph, "New Search", links to `/search/token` |
| Count tile | `:385-391` | "Found", total `toLocaleString()` (30, primary colour), "matching symbols" |
| Selection | `:398-411` | "{n} selected"; ghost "Clear" when n is above 0 |
| Copy format | `:413-427` | select w-56; options shown with their example: "EXCHANGE:SYMBOL (NSE:RELIANCE)", "SYMBOL,EXCHANGE (Historify) (RELIANCE,NSE)", "SYMBOL only (RELIANCE)", "Broker symbol (RELIANCE-EQ)", "Token (2885)" (`:34-40`); default the first |
| Copy selected | `:428-435` | outline, title "Copy selected rows to clipboard", disabled when none ticked |
| Copy all | `:437-445` | outline, title "Copy all rows currently displayed (after filters/sort)" |
| Download CSV | `:450-462` | outline at the right, "Download CSV" plus " ({n})" when rows are ticked; title "Download {n} selected rows as CSV" or "Download all rows as CSV" |
| Table | `:471-550` | columns in order: checkbox (header indeterminate when some are ticked; aria "Select all rows on this page"; rows "Select {symbol}") · "Symbol" (600, then a 24 ghost copy button at 60%, title and aria "Copy symbol") · "Broker Symbol" · "Name" (muted, max 200, truncated) · "Exchange" (outline badge) · "Broker Exch" (secondary badge) · "Token" (mono 14) · "Lot Size" (`contract_value` when it is set and not 1, else `lotsize ?? '-'`) · "Freeze Qty" (`freeze_qty ?? '-'`). All columns but the checkbox sort, with an up-down glyph; Token, Lot Size and Freeze Qty sort as numbers. All cells are left aligned today |
| Empty row | `:497-503` | colSpan 9: "No results found", or the error in destructive |
| Pagination | `:556-601` | only above 25 results: "Showing {a} to {b} of {n} results", previous and next icon buttons, "Page {x} of {y}", select "{n} per page" for 25, 50, 100, 250, 500 or "Show All" (w-36); default 25 |
| Loading | `:363-369` | a centred spinner, 64 padding, no other content |
| CSV file | `:308-357` | `openalgo-search-{timestamp}.csv`; headers symbol, brsymbol, name, exchange, brexchange, token, lotsize, contract_value, freeze_qty |

**Errors** (`:113-174`):

- 401 or 403: 'Session expired. Please log in again.', also as a toast (category `system`).
- Other failure: 'Search failed. Please try again.' and toast 'Failed to search symbols'.
- Network failure: 'Failed to search symbols. Please check your connection.' and toast 'Failed to search symbols'.

**Copy toasts** (category `clipboard`):

- 'Symbol copied to clipboard' / 'Failed to copy symbol'
- 'Nothing to copy'
- `Copied {n} row` / `Copied {n} rows`
- 'Failed to copy'

**CSV toasts:** 'Nothing to download'; `Downloaded {n} row(s)`.

**Live:** nothing streams. The URL drives the query: symbol is sent as q, plus exchange, underlying, expiry, instrumenttype, strike_min and strike_max.

### 4.4 Markets

No branch, but the data reads differently on crypto (0.4):

- Lot Size shows the contract value (0.001, 0.01).
- Broker Exch reads DELTAIN.
- Broker Symbol is Delta's form.
- Freeze Qty reads 0.
- Token is a short number.

The figure columns must fit fractional values in mono: up to 8 decimals, right aligned, no wrapping. The copy format examples ("NSE:RELIANCE", "RELIANCE-EQ", "2885") are the source's fixed text and stay on crypto too; they are examples, not data.

### 4.5 Today's layout and what is wrong for a trader

- **Space.** Two cards stack above the table in a 1248 column. The headline, the "Found" tile and the toolbar take about 260 before the first row, so about 13 rows show at 1440.
- **Alignment.** Every column is left aligned, so Lot Size and Freeze Qty do not line up by digit.
- **Missing values.** A missing figure prints "-".
- **Hidden copy.** The per-row copy button is at 60% opacity and easy to miss.
- **Phone.** Nine columns at 390 scroll sideways with nothing pinned, so the symbol scrolls away from its numbers.

### 4.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824). `AppShell` `current="search"`, `title="Search Results"`, `breadcrumb="Data / Search"`.

1. **Page band 56**, local.
   - At left, a `Stat` (Ca26) "Found" with the count in mono 24 and "matching symbols" as its sub-line, inline: "Found 9 matching symbols" reads as one line, label in micro.
   - At right, "New Search" (`Button` primary 32).

   Reason: the count and the way back are the page's frame; a 30px number in a card is a lot of room for one figure.
2. **Toolbar**: `FilterBar` (Ca31), 48.
   - At left: "{n} selected" (mono figure) and "Clear" (ghost 28, when any).
   - Then the copy format `SelectTrigger` (224), "Copy selected" and "Copy all" (outline 28).
   - At right: "Download CSV" (outline 28, with " (n)").
3. **Table**: `DataTable` (Ca2Z), full width, density 32, sortable headers:

   | Column | Kind | Width | Note |
   | --- | --- | --- | --- |
   | checkbox | | 40 | |
   | "Symbol" | symbol | 240 | copy `IconButton` 24 at full text3 weight, tooltip "Copy symbol" |
   | "Broker Symbol" | code | 200 | |
   | "Name" | text | flex, at least 160 | truncates |
   | "Exchange" | tag | 104 | |
   | "Broker Exch" | tag | 112 | |
   | "Token" | code, left | 120 | |
   | "Lot Size" | number, right | 104 | |
   | "Freeze Qty" | number, right | 112 | |

   - The sort arrow shows on every header, and the active column shows its direction.
   - The empty and error row is `EmptyState` (Ca17) inside the table body, with the error in loss.
   - About 19 rows sit above the fold.

   Reason: identifiers on the left, figures on the right, each in its own voice.
4. **Pagination**: `Pagination` (Ca28), summary variant, 40, under the table, only above 25 results, as today.
5. **Loading**: one centred `Spinner` in the body. `DataTable` has no loading state, and the source shows a spinner, not rows.

**Tablet landscape 1024 x 768.** Same. Name narrows to 140, and Broker Exch drops to 96. About 15 rows.

**Tablet portrait 768 x 1024.**

- The toolbar wraps: selection, Clear and Download CSV on line 1; copy format, Copy selected and Copy all on line 2.
- The table scrolls sideways with checkbox and Symbol pinned (`DataTable` inset with a fixed first group). Rows are 36.

**Phone 390 x 844.**

- The band is 48: "Found 9" at left, and "New Search" (primary 44, icon and label) at right.
- The toolbar takes two lines of 44:
  1. "{n} selected", Clear, Download CSV;
  2. the copy format select (flex), Copy selected, Copy all (icon buttons with their source titles as accessible names; Q4 covers the visible labels).
- The table keeps real rows at 44, with checkbox and Symbol pinned (148) and the other seven columns scrolling sideways.
- Pagination: "Page {x} of {y}" with previous and next at 44, and the summary line above it.

### 4.7 Sample data

**Indian.** The query is `/search?exchange=NFO&underlying=NIFTY&expiry=29-DEC-26&instrumenttype=CE&strike_min=25800&strike_max=26200`. Found 9. The copy format is "EXCHANGE:SYMBOL (NSE:RELIANCE)". 2 selected.

| Symbol | Broker Symbol | Name | Exchange | Broker Exch | Token | Lot Size | Freeze Qty |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NIFTY29DEC2625800CE | NIFTY26DEC25800CE | NIFTY | NFO | NFO | 10512898 | 75 | 1800 |
| NIFTY29DEC2625850CE | NIFTY26DEC25850CE | NIFTY | NFO | NFO | 10513410 | 75 | 1800 |
| NIFTY29DEC2625900CE | NIFTY26DEC25900CE | NIFTY | NFO | NFO | 10513922 | 75 | 1800 |
| NIFTY29DEC2625950CE | NIFTY26DEC25950CE | NIFTY | NFO | NFO | 10514434 | 75 | 1800 |
| NIFTY29DEC2626000CE | NIFTY26DEC26000CE | NIFTY | NFO | NFO | 10514946 | 75 | 1800 |
| NIFTY29DEC2626050CE | NIFTY26DEC26050CE | NIFTY | NFO | NFO | 10515458 | 75 | 1800 |
| NIFTY29DEC2626100CE | NIFTY26DEC26100CE | NIFTY | NFO | NFO | 10515970 | 75 | 1800 |
| NIFTY29DEC2626150CE | NIFTY26DEC26150CE | NIFTY | NFO | NFO | 10516482 | 75 | 1800 |
| NIFTY29DEC2626200CE | NIFTY26DEC26200CE | NIFTY | NFO | NFO | 10516994 | 75 | 1800 |

Rows 26000CE and 26050CE are ticked. The lot size of 75 matches spec 7, where the position is +150 = 2 lots. Freeze 1800 is NIFTY's limit (`openalgo/upgrade/migrate_qty_freeze_nov_2026.py:78`).

For a paginated state board, search "RELIANCE" on NSE,BSE,NFO: Found 214, "Showing 1 to 25 of 214 results", "Page 1 of 9".

**Crypto.** The query is `/search?symbol=BTC&exchange=CRYPTO`. Found 6.

| Symbol | Broker Symbol | Name | Exchange | Broker Exch | Token | Lot Size | Freeze Qty |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BTCUSDFUT | BTCUSD | BTC | CRYPTO | DELTAIN | 27 | 0.001 | 0 |
| BTCINR | BTC_INR | BTC | CRYPTO | DELTAIN | 14969 | 0.0001 | 0 |
| BTC26DEC2698000CE | C-BTC-98000-261226 | BTC | CRYPTO | DELTAIN | 118204 | 0.001 | 0 |
| BTC26DEC2698000PE | P-BTC-98000-261226 | BTC | CRYPTO | DELTAIN | 118205 | 0.001 | 0 |
| BTC26DEC2699000CE | C-BTC-99000-261226 | BTC | CRYPTO | DELTAIN | 118210 | 0.001 | 0 |
| BTC26DEC2699000PE | P-BTC-99000-261226 | BTC | CRYPTO | DELTAIN | 118211 | 0.001 | 0 |

Tokens are sample numbers.

---

## 5. /master-contract (`pages/MasterContract.tsx`)

### 5.1 Who comes here and what for

A trader comes here when a symbol "is not found", after switching brokers, or when the dashboard pill is not "Ready". They check whether today's symbol master is downloaded and how many symbols it holds. They force a fresh download, or reload the in-memory cache, without logging in again. The docs: Indian brokers download once per day after the 08:00 IST cutoff; crypto brokers once per UTC day after 00:00 UTC. A download stuck for more than 5 minutes is marked as an error (`openalgo-docs/developers/design-documentation/32-master-contract-download.md`).

### 5.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Everything: both actions, the Smart Download line, all four panels | nothing needs to |
| 1024 x 768 | Everything (2 × 2) | nothing needs to |
| 390 x 844 | "Force Download" and "Reload Cache", the Smart Download line, Download Status (Status, Ready, Total Symbols, Last Updated) | Download History, Exchange Statistics, Cache Health |

### 5.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:291` | Database glyph, "Master Contract" (h1 30) |
| Sub-line | `:293` | "Manage master contract data and symbol cache" |
| Reload Cache | `:297-307` | outline, RefreshCw (spinner while reloading), "Reload Cache"; disabled while reloading or downloading |
| Force Download | `:308-318` | primary, Download glyph (spinner while starting), "Force Download"; disabled while downloading. Posts `{force: true}` |
| Smart Download line | `:323-330` | Alert with CheckCircle2, "**Smart Download:** {reason}"; shown when the server says no download is needed |

**Download Status** panel (`:334-394`, Server glyph):

- Description: "Current master contract download status".
- Status: an icon and the status word, capitalised. The word reads "Success" (green, CheckCircle2), "Downloading" (blue, spinning Loader2), "Error" (red, AlertCircle), "Pending" (yellow, Clock), or 'Unknown'.
- While downloading: an indeterminate bar (h-2) and "Downloading master contract data...".
- Broker: an outline badge, or 'N/A'.
- Ready: a badge, "Yes" (filled) or "No" (secondary).
- Total Symbols: mono, `Number().toLocaleString()`, or 'N/A'.
- Last Updated: `formatDateTime`, or 'Never'.
- Then the server's message under a hairline.

**Download History** panel (`:397-438`, Clock glyph):

- Description: "Last successful download information".
- Last Download: date and time, or 'Never'.
- Download Date: the raw string ("2026-12-17"), or 'N/A'.
- Download Duration: mono, `formatDuration`: 'N/A', "{n} seconds", or "{m}m {s}s".
- "Smart Download Cutoff" (FileStack glyph): "Downloads after {cutoff_time or '08:00'} {cutoff_timezone or 'IST'} are cached for the day. Login after cutoff reuses cached data."

**Exchange Statistics** panel (`:441-470`, FileStack glyph):

- Description: "Symbol count per exchange".
- A grid of two columns. Each tile holds the exchange code and a secondary badge count (`toLocaleString`), sorted by count, largest first.
- Empty: "No exchange statistics available".

**Cache Health** panel (`:473-538`, Server glyph):

- Description: "In-memory symbol cache status".
- Health Score: a bar (w-24 h-2) and mono "{n}%".
- Status: a badge, filled for healthy, secondary for degraded, destructive otherwise; or 'Unknown'.
- Cached Symbols: mono, or 'N/A'.
- Hit Rate (only when sent), mono.
- Memory Usage (only when sent): "{x} MB".
- The first recommendation, then the message, each under a hairline.

The server's recommendations (`openalgo/database/master_contract_cache_hook.py:215-246`):

- "Cache is operating optimally."
- "Cache is not loaded. Run master contract download."
- "Cache has expired. Login again or refresh master contract."
- "Cache hit rate is low ({x}%). Consider checking symbol mappings."
- "High number of DB queries ({n}). Cache may not be working properly."

**Loading** (`:269-282`): skeleton blocks, a 40 x 256 title, a 20 x 384 sub-line, and two 256 tall cards in two columns.

**Server words that land here:**

- Smart Download reasons (`openalgo/utils/auth_utils.py:100-138`):
  - "No previous download found"
  - "Broker changed from {a} to {b}, symtoken needs refresh"
  - "Last download was on {date} {tz}, today is {date}"
  - "Already downloaded today at {HH:MM} {tz} (after {HH:MM} cutoff)"
  - "Download was before {HH:MM} {tz} cutoff"
- Status messages:
  - "Master contract download in progress"
  - "Master contract download completed successfully" (`openalgo/utils/auth_utils.py:613-655`)
  - "Master contract download pending"
  - "Download timed out (stuck for >5 minutes). Click Force Download to retry." (`openalgo/database/master_contract_status_db.py:149-151`)
  - "Master contract download error: {detail}"

**Toasts:**

- 'Master contract download started' (success).
- The server's skip reason (info). This happens when a download was not needed; the reason is the same Smart Download text.
- `{message}` or 'Failed to start download' (error). The 409 busy message is `MASTER_CONTRACT_BUSY_MESSAGE`.
- 'Cache reloaded successfully' / `{message}` or 'Failed to reload cache'.
- Elsewhere: the socket toast "Master Contract: {message}".

**What updates live.** The status is polled every 2 s while downloading, one request at a time, and polling stops when the status ends. After Force Download the page probes again until the new download shows. Cache health is read once on open; Reload Cache reads it again.

### 5.4 Markets

The page has no market branch, but the server's words differ:

| | Indian broker | Crypto broker |
| --- | --- | --- |
| Cutoff | "08:00 IST" | "00:00 UTC" |
| Reasons | worded in IST | worded in UTC |
| Exchange Statistics | many exchange tiles | one tile, CRYPTO |

On crypto, Last Updated and Last Download are still printed in Asia/Kolkata with no zone label. A crypto trader reads "17 Dec 2026, 5:35 am" for a download made at 00:05 UTC, next to a cutoff that says UTC. Draw it as the source prints it, and raise it with the owner (Q11): v3 could add the zone label slot the spec reserves for clocks ("IST"), but that is a new word on this page.

On the crypto row, counts use international grouping (1,486); on the Indian row, Indian grouping (1,29,414).

### 5.5 Today's layout and what is wrong for a trader

- **Card sizes.** Four cards with 24 padding and 24 gaps in a 1248 column, each about 300 tall. Labels sit far left and values far right of a 600 card, so the eye travels 500 to read "Ready: Yes".
- **Status words.** The key fact (the Status word) is a coloured lowercase word made capital by CSS ("Success"), with no tone ground.
- **Health colour.** The Health Score bar is primary blue at any score: 50 looks as healthy as 100.
- **Time zones.** The time has no zone, while the cutoff beside it has one.
- **Phone.** On a phone the two buttons stack under the title, full width, before anything else.

### 5.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824). `AppShell` `current="master-contract"`, `title="Master Contract"`, `breadcrumb="Data"`.

1. **Page band 56**, local. At left, the sub-line "Manage master contract data and symbol cache" in text2. At right, "Reload Cache" (`Button` outline 32, refresh glyph) and "Force Download" (`Button` primary 32, download glyph). Loading state: the `loading` state on the button pressed. Reason: the one action that fixes a stale master sits where the eye lands first.
2. **Smart Download line**, full width, 40: `InlineAlert` (Ca14) in the info tone, "Smart Download:" in 500 weight, then the reason in mono where it carries times ("08:42 IST").
3. **Four panels**, 2 × 2 on hairlines, each 600 wide, in the source order. Each is a `SectionPanel` (Ca29), header 40, with the title and the description as its meta line in text3.

   | Position | Panel | Contents |
   | --- | --- | --- |
   | Top left | Download Status | `KeyValueList` (Ca27), density 32: "Status" with a `StatusPill` (CaV: Success done, Downloading working, Error failed, Pending as unknown in the warning tone); "Broker" with a `Tag` (mono); "Ready" with a `Tag` "Yes" (profit soft) or "No" (neutral); "Total Symbols" (mono); "Last Updated". The message sits under a hairline in text2. While downloading, an indeterminate bar (4px track with a 30% accent segment) and "Downloading master contract data..." sit under Status, drawn locally because `Progress` (Ca11) takes a value only. |
   | Top right | Download History | `KeyValueList`: "Last Download", "Download Date" (mono), "Download Duration" (mono). Then "Smart Download Cutoff" (14/500) and its sentence in text2, with the cutoff time in mono. |
   | Bottom left | Exchange Statistics | `KeyValueList` in 2 columns, density 32: the exchange code as a `Tag` at left and the count in mono at right, largest first. The source's tiles become rows, so 10 exchanges take 160. Empty: `EmptyState` (Ca17), compact, "No exchange statistics available". |
   | Bottom right | Cache Health | "Health Score" with `Progress` (Ca11) 96 wide and "100%" in mono; "Status" with a `Tag` (healthy profit soft, degraded warning soft, otherwise loss soft); "Cached Symbols"; "Hit Rate"; "Memory Usage". The recommendation and the message sit under hairlines in text2. The Progress tone is the owner's call (registry note, Q12): proposed profit from 75, warning from 50, loss below, the server's own thresholds (`master_contract_cache_hook.py:185-200`). |

Heights: band 56, line 40, top row about 264, bottom row about 264. Total 624, under 824, so everything is above the fold with room for a long message.

4. **Loading**: `Skeleton` (Ca10) in the band (a 256 bar) and in the four panels (key and value bars per row). The source draws two large skeleton cards; this is the same state drawn in the new frame.

**Tablet landscape 1024 x 768.** Same, panels 484 wide. Everything fits: 56 + 40 + 2 × 264 = 624 of 692.

**Tablet portrait 768 x 1024.** Same 2 × 2 at 356 wide. Exchange Statistics drops to one column, and the panel grows to 352; it still fits in 948.

**Phone 390 x 844.**

- Band 64: "Force Download" (primary 44, flex) and "Reload Cache" (outline 44, flex), side by side.
- Smart Download line: 2 lines, 56.
- Then the panels stacked full width: Download Status, Download History, Exchange Statistics (2 columns of 183), Cache Health.
- Download Status ends at about 400, so the status, the count and the time are above the fold.

### 5.7 Sample data

**Indian, `zerodha`:**

- Smart Download: "Already downloaded today at 08:42 IST (after 08:00 cutoff)".
- Download Status: Status "Success"; Broker "zerodha"; Ready "Yes"; Total Symbols "1,29,414" (it matches the dashboard's "Ready (129414 symbols)" in `briefs/books-a.md`); Last Updated "17 Dec 2026, 8:42 am"; message "Master contract download completed successfully".
- Download History: Last Download "17 Dec 2026, 8:42 am"; Download Date "2026-12-17"; Download Duration "1m 42s"; cutoff "08:00 IST".
- Exchange Statistics (sum 1,29,414):

  | Exchange | Count |
  | --- | --- |
  | NFO | 74,318 |
  | BFO | 21,406 |
  | MCX | 11,284 |
  | BSE | 9,872 |
  | NSE | 8,946 |
  | CDS | 2,912 |
  | BCD | 404 |
  | NSE_INDEX | 128 |
  | BSE_INDEX | 90 |
  | GLOBAL_INDEX | 54 |

- Cache Health: Health Score 100%; Status "healthy"; Cached Symbols "1,29,414"; Hit Rate "99.84%"; Memory Usage "61.27 MB"; "Cache is operating optimally."

**Downloading state board:**

- Status "Downloading"; Ready "No"; message "Master contract download in progress".
- The indeterminate bar.
- Both buttons disabled; Force Download shows its spinner.
- No Smart Download line.

**Error state board:**

- Status "Error"; Ready "No".
- Message "Download timed out (stuck for >5 minutes). Click Force Download to retry."
- Cache Health: 0%, "unhealthy", "Cache is not loaded. Run master contract download."

**Crypto, `deltaexchange`:**

- Smart Download: "Already downloaded today at 00:05 UTC (after 00:00 cutoff)".
- Download Status: Status "Success"; Broker "deltaexchange"; Ready "Yes"; Total Symbols "1,486"; Last Updated "17 Dec 2026, 5:35 am" (as the source prints it, Q11).
- Download History: Download Date "2026-12-17"; Download Duration "38 seconds"; cutoff "00:00 UTC".
- Exchange Statistics: CRYPTO 1,486.
- Cache Health: 100%, "healthy", Cached Symbols "1,486", Hit Rate "99.91%", Memory Usage "0.84 MB", "Cache is operating optimally."

---

## 6. Board plan

**Layout.** Three looks for every board (Live dark, Live light, Analyzer), 120 apart. Device boards are exactly the device size, padding 0, fold line on. Desktop, tablet and phone are separate groups (pages PaB, PaH, PaN). A crypto row is labelled "Crypto broker" and sits under its Indian row.

**Screen rows:**

| Group | Rows (three looks each) |
| --- | --- |
| Desktop 1440 x 900 | Historify Watchlist; Historify Download Jobs (one running); Historify Scheduler (first schedule expanded); Historify Export/Import; Historify Charts single (RELIANCE D); Historify Charts 2 × 2; Symbol Search (NFO with F&O Filters); Search Results (NIFTY CE, 2 ticked); Master Contract |
| Desktop, crypto broker | Historify Watchlist; Historify Charts single (BTCUSDFUT D); Symbol Search (CRYPTO, suggestions open); Search Results; Master Contract |
| Tablet 1024 x 768 | Historify Watchlist; Historify Export/Import; Historify Charts 2 × 2; Symbol Search; Search Results; Master Contract |
| Tablet 768 x 1024 | Historify Watchlist; Historify Download Jobs; Historify Charts 2 rows; Symbol Search; Search Results; Master Contract |
| Phone 390 x 844 | Historify Watchlist (Download Settings closed, primary pinned); Historify Download Jobs; Historify Scheduler; Historify Charts; Symbol Search (F&O open); Search Results; Master Contract |
| Phone, crypto broker | Symbol Search (CRYPTO); Search Results; Master Contract |

**State boards** (one look each, rotate the looks):

| Page | States |
| --- | --- |
| Historify | Watchlist empty ("No symbols in watchlist"); add suggestions open; 3 selected ("Download Selected (3)", "Delete (3)"); Jobs empty; Jobs with a paused job (Resume, Cancel) and a failed one (Retry, Delete); Scheduler loading and empty; catalog empty; catalog filtered with "Delete (2)"; Schedule dialog Daily and Interval; Bulk Add with the failure box; Import with a file chosen; Export with 3 timeframes and a custom "25m" chip; the three confirms; two toasts (`Job started: 12 symbols`, `Job completed: 11 success, 1 failed`); the Logout confirm |
| Historify Charts | symbol picker open; empty store ("Pick a symbol to chart" with "Nothing has been downloaded yet..."); not stored; unavailable timeframe notice; timeframe menu open (Ca3I); layout picker open (Ca3M, single selected); right-click menu (no trade rows); replay picking and running; Indicators dialog (Ca3S); the clipboard toast |
| Symbol Search | the validation hint 'Select at least one exchange'; exchange popover open; three exchanges picked with chips and the helper; suggestions; no suggestions; history empty (panel hidden) |
| Search Results | loading (spinner); empty "No results found"; error 'Session expired. Please log in again.'; paginated (Found 214, page 1 of 9); copy format menu open; toasts `Copied 2 rows` and `Downloaded 2 row(s)` |
| Master Contract | loading skeleton; downloading; error with timeout message; first run ("No previous download found", Last Updated "Never", Exchange Statistics empty); toast 'Master contract download started'; toast with a skip reason |

## 7. Departures the owner should see (keep unless he objects)

1. **Historify moves into the app shell.** Its own header goes; its broker badge, mode badge, mode switch, theme toggle and profile menu (with Docs and Logout) become the shell's `AccountControls` and `ProfileMenu`, so the controls are the same and in the same place as every other page. See Q2 for the toast difference.
2. **Historify's "Dashboard" link becomes the rail's Dashboard entry** (same destination). On the phone it is in the bottom bar.
3. **Labels on Historify's three figures** ("MB", "Total Records", "Symbols"), reusing words the page already prints (Q3).
4. **Watchlist "Add" from primary to secondary**, so "Download All (n)" is the tab's one primary.
5. **Download Settings presets as Segmented** (same six options, one-of-six behaviour).
6. **Historify Charts uses the shell with the rail collapsed**, not `Navbar fluid`. The panes tile on hairlines with no 4px gaps. On the phone, Back to Historify moves to the PhoneTopBar.
7. **Symbol Search as one query row** with the primary on it, Recent Searches above the fold beside Search Tips, and the 48px headline replaced by the top bar title.
8. **Search Results:** the figure columns (Lot Size, Freeze Qty) are right aligned; "-" becomes `--`; the row copy button is at full weight; Symbol is pinned on narrow screens.
9. **Master Contract:** cards become hairline panels with key and value lists. Exchange Statistics tiles become a two-column list. "N/A" for missing figures (Total Symbols, Download Date, Download Duration, Cached Symbols) becomes `--`; "N/A" for Broker and "Never" stay. Health Score is toned by the server's thresholds (Q12).
10. **Text at 12 minimum** (Historify helper and export captions, chart picker badges were 10).
11. **Punctuation** per 0.5.
12. **The perpetual's suggestion line** in Symbol Search reads "BTC | Perpetual" (Approved finding 5).
13. **Phone:** Historify's primary is pinned above the bottom bar; Historify's tabs keep the source's short labels; dialogs become bottom sheets.

## 8. Open questions for the owner

- **Q1. Two routes, one look.** Symbol Search (`/search/token`) and Search Results (`/search`) are drawn as two pages with the same query panel style. Keep them as two routes (behaviour), or should Search Results also show the query panel above its table? The latter would be a new control on that page, so it is not proposed.
- **Q2. Historify's mode switch.** Under the shell's `AccountControls`, switching to Analyze also shows "Analyzer (Sandbox) mode is for testing purposes only", and the success toast loses its `system` category. Accept that (one behaviour everywhere), or keep Historify's own handler behind the shared look?
- **Q3. Historify figure labels.** Today the three chips have icons and numbers only. Approve the micro labels "MB", "Total Records" and "Symbols" (existing words), or keep icon and number with a tooltip?
- **Q4. Names for icon-only actions.** Download Jobs' Pause, Resume, Stop and Delete buttons have no title or label in the source. Proposed visible labels: "Pause", "Resume", "Cancel" and "Delete". These words appear in the toasts ("Job paused", "Job resumed", "Job cancellation requested", "Job deleted"). The same question applies to Search Results' phone copy buttons. Approve?
- **Q5. Phone Download Settings disclosure.** Collapsed by default so the symbols list is above the fold, or open by default? The panel header is the existing title, and no new words are needed either way.
- **Q6. Default exchange on a crypto broker.** Historify's add row, quick add, Import and Bulk Add default to NSE even on Delta. This is behaviour, so it is drawn as is; flag it for a later behaviour change (default to the broker's first supported exchange).
- **Q7. Exchange on the phone watchlist.** The source hides Exchange below 640 on the watchlist, but shows "({exchange})" under the symbol on the catalog. Draw the watchlist as the source does (no exchange), or reuse the catalog's pattern? The latter is a display change only.
- **Q8. Catalog delete wording.** The catalog's delete button is named "Delete {symbol} from watchlist" but deletes the stored data (Delete Data dialog). Report it upstream; the redesign keeps the name.
- **Q9. Multi-pane layouts on a phone.** A layout saved on desktop (say 2 × 2) opens on a phone as four 195-wide panes. Show only pane 0 on phones (needs a small behaviour change), or draw the source's grid?
- **Q10. Symbol Search validation.** 'Select at least one exchange' prints beside the Symbol label, not by Exchange. Keep the position (skin only) and only give it the loss tone, or move it under Exchange?
- **Q11. Time zone labels.** Master Contract prints IST times without a zone, and Historify's scheduler says IST on every broker. On crypto the cutoff reads UTC beside an unlabelled IST time. Add "IST" after Master Contract times (the spec reserves a zone slot for clocks), or draw the source as is? The scheduler's IST is source text and stays.
- **Q12. Health Score tone.** The source paints the bar in the primary colour at every score. Approve the server's thresholds for the tone: profit from 75, warning from 50, loss below.
- **Q13. Docs and code disagree.** The Historify docs describe F&O discovery selectors and an export preview of record counts and file size. The code has F&O discovery commented out (`Historify.tsx:330`, `:1111-1132`) and no preview. The code wins, so neither is drawn; the docs should be corrected.
- **Q14. Copy faults to report, not fix:**
  - the Bulk Add failure line "{n} symbol(s) was/were not added";
  - the raw job words "completed_with_errors" and "watchlist" in badges;
  - Schedule Delete and Job Delete with no confirm, beside Edit and Retry.
