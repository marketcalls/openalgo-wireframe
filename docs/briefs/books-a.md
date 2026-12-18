# Brief: Books A (Dashboard, Positions, Holdings, PnL Tracker)

Design brief for the tablet and phone boards of the "Home and Books" family, and a check of the desktop boards already drawn (registry `pages-books-a.json`, Paper page Pa8). Written from the source; nothing was run.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 9, 7.1, 7.2), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-trading-books.md` sections 0, 1, 2, 5, 6 and the shared patterns, `recon/behaviour-contracts.md` (books rules and tests), the docs `new-features/pnl-tracker.md`, `crypto/exchanges/delta-exchange.md`, `getting-started/ubuntu-no-custom-domain.md` (dashboard readiness), `api-documentation/v1/orders-api/closeposition.md`, and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Components it renders |
| --- | --- | --- |
| /dashboard | `pages/Dashboard.tsx` (506 lines) | `ui/card`, `ui/badge`, router `Link` |
| /positions | `pages/Positions.tsx` (1206 lines) | `trading/ChartSymbolLink.tsx`, `ui/empty-state.tsx`, `ui/dialog`, `ui/alert-dialog`, `ui/alert`, `ui/table` |
| /holdings | `pages/Holdings.tsx` (502 lines) | `trading/PlaceOrderDialog.tsx` (with `QuoteHeader.tsx`, `MarketDepthPanel.tsx`), `ui/empty-state.tsx`, `ui/table` |
| /pnl-tracker | `pages/PnLTracker.tsx` (577 lines) | `openalgo-charts` `createChart`, `lib/trading/chartTheme.ts`, `html2canvas-pro` |

Shared by all four: `components/layout/Layout.tsx` (frame), `hooks/useSocket.ts` (socket toasts), `utils/toast.ts` and `components/ui/sonner.tsx` (toasts), `lib/utils.ts:31-45` (`makeFormatCurrency`).

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- All four routes sit in `<Route element={<Layout />}>` (`App.tsx:205-235`). `Layout.tsx:35` wraps every page in `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1">`: a centred column capped at 1280 (1248 of content at 1440, 96 empty each side), 24 top padding, 96 bottom padding on phones for the bottom nav. Navbar 56 high on top; footer hidden below 768 (`Layout.tsx:38`); `MobileBottomNav` below 768 with Dashboard, Orderbook, Tradebook, Positions (`Layout.tsx:39`).
- PnL Tracker adds a second `container mx-auto py-6 px-4` inside the first (`PnLTracker.tsx:420`), so it sits 16 further in and 24 lower than the other three.
- Holdings and PnL Tracker are reached only from the profile menu (`config/navigation.ts:86`, `:90`); Dashboard and Positions from the main nav and the phone bottom nav (`navigation.ts:46`, `:49`).
- Toasts: sonner, top-right by default, offset 64 (`components/ui/sonner.tsx:18`), 3 visible, 3 s, close button, rich colours (`app/providers.tsx:28-34`, `stores/alertStore.ts:66-68`). Position, count and duration are the trader's settings. Every toast passes a category (`orders`, `positions`, `system`, `clipboard`, `analyzer`) that the trader can switch off.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Panels: 16 padding on desktop, 12 on tablet and phone. Touch targets 44 below 768; on tablets use 36 for page actions and keep table row actions at 24 (rows are 36).

Shell components: `BooksShell` (Ca6A, this family's own frame: draft tape, Rail, local top bar with broker and initial, StatusStrip, fold line, overlay layer). It draws tablet at 768 wide only. For 1024 x 768 boards extend Ca6A (it belongs to this family) with a `width` prop or a `tablet-landscape` device; keep the rail at 56 and the top bar title block at 240. Phone goes through `AppShell` (Ca39, device phone) with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33). Rail keys: `dashboard`, `positions`, `holdings`, `pnl-tracker`. PhoneBottomBar `current`: `dashboard` on /dashboard, `positions` on /positions, `menu` on /holdings and /pnl-tracker (they are not among the five).

### 0.3 Rules that hold on all four pages

1. **Behaviour stays.** Refetch on Socket.IO events and on Live or Analyze change (`useOrderEventRefresh`, `onModeChange`); the live price feed and its Paused state; the stale-data notice; toasts through `showToast` with their categories. Positions and Holdings tables stay real `table`, `tr`, `td` on every width where a table is drawn: `pages/Positions.test.tsx` finds a row with `closest('tr')` and reads the quantity as the fourth cell (`recon/behaviour-contracts.md` lines 36, 384). A phone card list is a second rendering path; see 2.6 and the open questions.
2. **Words.** Copy every label from the inventory below verbatim. Page titles go in the top bar exactly as the page's own heading says: "Trading Dashboard", "Positions", "Investor Summary" (not "Holdings"), "PnL Tracker". The rail keeps its own labels ("Dashboard", "Positions", "Holdings", "PnL Tracker").
3. **Numbers.** Figures mono, right aligned. P&L always signed. Missing value `--`, never 0 (but a real zero from the server is `0.00`, see PnL Tracker). No currency glyph on figures; where the money is labelled, a quiet currency code slot (`INR`, `USD`) from the broker (spec 7.1). Indian grouping and L / Cr only for Indian brokers; international grouping and K / M / B for crypto (Approved findings 2 and 3).
4. **Colour.** Profit and loss only on money; counts (Open Positions, Long, Short) in ink; exchange and product tags neutral; Add is the buy tone and Exit the sell tone (they are sides); Close All and the row close are loss (destructive).
5. **One primary per page.** Dashboard: none today (do not add one; the expired states have one: "Reconnect Broker"). Positions: none is primary; Close All is the one danger. Holdings: none. PnL Tracker: Refresh (primary today), Screenshot secondary.
6. **Nothing hover-only.** Row actions stay visible. Tooltips may label icon buttons but every action is reachable by tap.

---

## 1. /dashboard (`pages/Dashboard.tsx`)

### 1.1 Who comes here and what for

Every trader lands here after connecting a broker: it is the first page of the session. They check that the platform is ready (the docs say: wait until the dashboard shows the master contract is ready before starting any automation, `openalgo-docs/getting-started/ubuntu-no-custom-domain.md:162-182`), read the account's funds and the day's mark-to-market at a glance, and jump to common tools. Nothing is edited or ordered from this page.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Master Contract status; all five funds; the error band when present; Quick Access (all six) | nothing needs to |
| 1024 x 768 | Master Contract status; all five funds in one row; Quick Access | nothing needs to |
| 390 x 844 | Master Contract status; Available Balance; Unrealized P&L and Realized P&L; Collateral and Utilised Margin | Quick Access (a list below the funds) |

### 1.3 Inventory

Header and status

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `Dashboard.tsx:309` | "Trading Dashboard" |
| Description | `:311` | "Overview of your trading account and market positions" |
| Status pill label | `:316` | "Master Contract:" |
| Status word | `:177-190` | `success`: "Ready (N symbols)" when a count is sent, else "Ready"; `downloading`: "Downloading..."; `error`: "Error"; `pending`: "Checking...". The count is printed raw, no grouping ("Ready (129414 symbols)" on the reference screenshot `reference/current/dashboard-light-1440.png`). |
| Status dot | `:164-175` | success green; downloading yellow, pulsing; error red; pending grey, pulsing |
| Status text colour | `:192-203` | green, yellow, red, muted by state |
| Hover title | `:323` | the server's `message` (on a failed check: "Failed to check status", `:141`) |
| Header actions | none | The page has no buttons |

Funds (five tiles, `:332-446`), each a label, a value and a badge word under it:

| Label | Value field | Badge word | Today's colour |
| --- | --- | --- | --- |
| "Available Balance" (`:337`) | `availablecash` | "Cash Balance" (`:346`, secondary) | primary |
| "Collateral" (`:356`) | `collateral` | "Total Collateral" (`:365`) | violet |
| "Unrealized P&L" (`:375`) | `m2munrealized` | "Mark to Market" (`:392`, badge green, red or grey by sign) | profit or loss by sign |
| "Realized P&L" (`:402`) | `m2mrealized` | "Booked P&L" (`:419`, same) | profit or loss by sign |
| "Utilised Margin" (`:429`) | `utiliseddebits` | "Used Margin" (`:441`, cyan outline) | cyan |

Number format (`formatIndianNumber`, `:25-45`), the same for every broker: below 1 lakh `toFixed(2)` with **no grouping and no plus sign** ("4810.00", "-1100.00"); from 1 lakh "8.42L"; from 1 crore "1.23Cr"; unparsable "0.00". While loading every value reads "..." (`:339-340`); with no data "0.00".

Quick Access (`:458-503`): heading "Quick Access" (`:459`), six link tiles, each an icon, a title and a description (`:205-270`):

| Title | Description | Target | Icon (app set) |
| --- | --- | --- | --- |
| OpenAlgo Symbols | Universal symbology across brokers | /search | search |
| Live Logs | Real-time trading activity logs | /logs | file-text |
| Documentation | Tutorials, API docs & features | https://docs.openalgo.in, new tab (`:482-493`) | book-open |
| P&L Tracker | Live intraday MTM tracker | /pnl-tracker | chart-column (source BarChart3) |
| OpenVarsity | Learn algo trading with OpenAlgo | https://www.openalgo.in/learn, new tab | graduation-cap |
| Latency Monitor | Monitor order & API latency | /logs/latency | zap |

Tables, tabs, filters, fields, dialogs: none.

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:339-340` | each value "..." |
| Error (funds) | `:449-455`, text from `:99`, `:102` | the server's message, or "Failed to fetch margin data"; a destructive-bordered card under the funds. The funds above it still render ("0.00" or the last values). |
| Broker session expired (401 with `BROKER_SESSION_EXPIRED`) | `:274-289` | replaces the page: "Broker Session Expired"; "Your broker token has expired (brokers roll tokens daily). Reconnect to continue trading."; primary-styled link "Reconnect Broker" to /broker |
| Session expired (other 401) | `:292-302` | replaces the page: "Session Expired"; "Please log in to access the dashboard."; text link "Go to Login" to /login |

Toasts that land on this page: "Master Contract: {message}" (info, category system, `hooks/useSocket.ts:186-189`) when the contract download reports; the global order toasts.

Live updates: funds refetch on `order_event`, `analyzer_update`, `close_position_event` (`:113-115`) and on mode change (`:118-124`). Master contract status polled every 5 s until it reports success (`:151-161`).

### 1.4 Markets

The Dashboard does not branch on the market. Same markup and the same L / Cr formatter for every broker (`:25-45`); no `isCrypto`, no `makeFormatCurrency`. A crypto row is not needed.

What differs is data, and it is a Check (WORDS finding 6): the Delta plugin fills `availablecash` from `balance_inr` (an INR figure from Delta Exchange India), `collateral` from `cross_locked_collateral`, `utiliseddebits` from `blocked_margin`, and the two P&L fields from positions (`openalgo/broker/deltaexchange/api/funds.py:99-101`, `:157-175`). The labels Collateral and Utilised Margin are Indian ideas. Keep the formatter's suffix and grouping as slots (L / Cr on Indian, K / M / B elsewhere, Approved finding 2), so a crypto Dashboard can arrive later without re-layout. Do not draw a crypto board until the owner checks a real account.

### 1.5 Today's layout and what is wrong for a trader

- Header: `flex-col lg:flex-row` (`:307`): below 1024 the Master Contract pill drops under the title; title 24 on phones, 30 from 768 (`:309`).
- Funds: `grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6` (`:332`): one per row below 640, 3 + 2 from 640 to 1023, 5 across from 1024.
- Quick Access: `grid-cols-1 sm:grid-cols-2` (`:460`); section gaps 24 on phones, 48 from 768 (`:305`).

Problems: the page is a centred 1248 column with empty margins; the readiness signal (the one thing the docs tell a trader to wait for) is a small grey pill at the top right that drops below the title on tablets; five colourful cards give Collateral and Utilised Margin the same weight as the P&L, and colour non-money values (violet, cyan); figures under 1 lakh lose grouping and sign ("4810.00"); on a phone the five cards stack to roughly 800px, so the P&L figures and Quick Access are far below the fold; the 3 + 2 grid on tablets breaks the row.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (as drawn, `PageDashboard` Ca6E, keep):

1. Page band 56 (local, surface, bottom hairline): description at left; at right the Master Contract status: micro label "Master Contract:", 8px dot in the state's tone (profit Ready, warning Downloading..., loss Error, text3 Checking...), status word in text. Reason: readiness is the gate for the whole session, so it sits at a fixed place in the first band.
2. Funds: `StatStrip` (Ca30), size xl, five cells, `divide: bottom`; each cell label, value, badge word as the quiet caption. Unrealized and Realized take profit or loss by sign; the other three ink. Reason: one hairline strip reads as a single account summary; tiles with gaps did not.
3. Error band (only on error): `InlineAlert` (Ca14) tone loss, the error text, full width under the strip.
4. Quick Access: `SectionPanel` (Ca29) titled "Quick Access", body a 3 x 2 grid of local tiles on hairlines (Icon CaB 20 in text2, title 14 / 500, description 12 text2, `external-link` glyph 16 at the right of the two external tiles). `QuickLinkList` (Ca5G) cannot show descriptions.

Tablet 1024 x 768 (body 968 x 692): same stack. StatStrip size lg (five cells of about 193). Quick Access 3 x 2 (about 322 per tile). Everything fits above the fold (band 56 + strip about 104 + panel 40 + 2 x 72).

Tablet 768 x 1024 (body 712 x 948): band keeps description and status on one line if it fits, else status moves to its own 36 row under the description (never hidden). Funds: two StatStrips stacked, 3 cells (Available Balance, Unrealized P&L, Realized P&L) then 2 cells (Collateral, Utilised Margin), so money P&L reads in the first row. Quick Access 2 x 3.

Phone 390 x 844 (body 390 x 644):

1. Band (12 padding): description (wraps to two lines), then a 44-high status row: "Master Contract:" micro label, dot, status word. A phone has no hover, so the source's hover title (the server's message) shows as a second 12px text3 line when the state is Error.
2. Funds: Available Balance as one full-width `Stat` (Ca26) size xl with its caption; then a 2 x 2 grid of `Stat` md on hairlines: Unrealized P&L, Realized P&L, Collateral, Utilised Margin. Every caption (the badge word) stays.
3. Quick Access: `SectionPanel` with six local 56-high rows (icon 20, title 14 / 500, description 12 text2, chevron-right or external-link at the right).
4. Expired states: centred in the body, title 18 / 600, text 14 text2, "Reconnect Broker" primary button 44 high full width; "Go to Login" as a link button.

### 1.7 Sample data

Broker `zerodha`, username "trader", initial T, 17 Dec 2026 14:35 IST.

| Field | Value as drawn | Value as the source prints it |
| --- | --- | --- |
| Available Balance | 8.42L | 8.42L |
| Collateral | 2.15L | 2.15L |
| Unrealized P&L | +4,810.00 | 4810.00 |
| Realized P&L | +1,250.00 | 1250.00 |
| Utilised Margin | 1.87L | 1.87L |
| Master Contract | Ready (1,18,642 symbols) | Ready (118642 symbols) |
| Error band | Failed to fetch margin data | same |

Unrealized and Realized match the Positions sample (Open +4,810.00, Realised +1,250.00).

---

## 2. /positions (`pages/Positions.tsx`)

### 2.1 Who comes here and what for

Intraday and F&O traders keep this page open through the session to watch open positions with live LTP and P&L, and to square off: one position with the row's close button (fires at once, no confirmation) or all of them with Close All (confirmed). They filter by product, direction and exchange, group F&O legs by underlying or by underlying and expiry, open a symbol's chart, and export the book to CSV.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Live or Paused state; Total P&L; Open Positions, Long, Short; Close All; Settings, Refresh, Export; the table header and at least 12 rows; the Total P&L footer when the book is short | Position Settings (dialog); the footer when the book is long |
| 1024 x 768 | same as desktop, about 10 rows | same |
| 390 x 844 | Total P&L; Open Positions, Long, Short; Close All; the first two or three positions with their P&L and their close action | Settings, Refresh, Export as icon buttons; Position Settings as a sheet; the Total P&L footer at the end of the list |

### 2.3 Inventory

Header (`:634-874`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:637` | "Positions" |
| Feed state | `:638-654` | "Paused" (amber, pause icon) while the tab is hidden; "Live" (emerald, pulsing radio icon) when the feed is connected, a market is open and not paused; nothing otherwise (`hooks/useLivePrice.ts:125`) |
| Description | `:656` | "Monitor and manage your active trading positions" |
| Settings | `:662-672` | outline button "Settings" with Settings2 icon; turns filled with a red corner dot when any filter or grouping is on (`:514-518`) |
| Refresh | `:837-845` | outline "Refresh", icon spins and button disabled while refreshing |
| Export | `:847-850` | outline "Export" with download icon |
| Close All | `:852-858` | destructive "Close All" with X icon; disabled when there are no positions with a non-zero quantity (`stats.total === 0`) |

Stale-data notice (`:624-631`): amber alert with warning icon, "Data is being refreshed after tab was inactive...". Shown for 5 s (`:347-351`) after the tab returns from more than 30 s hidden (`:333-344`).

Active Filters row (`:877-922`, only when a filter or grouping is on): "Active Filters:"; a pill "Grouped: Underlying" or "Grouped: Underlying & Expiry"; one pill per selected value, printed as the raw value ("CNC", "MIS", "NRML", "LONG", "SHORT", "NSE" ...; product pills hidden for crypto, `:885`); red outline button "Clear All" (`:913-920`).

Summary (`:925-957`, all computed from the filtered rows, `:467-474`):

| Label | Value |
| --- | --- |
| "Open Positions" (`:928`) | count of rows with quantity not 0 |
| "Long" (`:934`) | count with quantity above 0 (green today) |
| "Short" (`:940`) | count below 0 (red today) |
| "Total P&L" (`:946`) | sum of `pnl` over all filtered rows, squared-off rows included; currency format, no plus sign; green at 0 or above, red below |

Table (`:983-1199`), 9 columns, 8 for crypto (no Product):

| # | Header | Align | Sortable | Cell |
| --- | --- | --- | --- | --- |
| 1 | Symbol | left | yes (`:986-991`) | `ChartSymbolLink`: symbol plus candlestick glyph, link to the chart, title "Open chart", aria "Open chart for {symbol} on {exchange}" (`components/trading/ChartSymbolLink.tsx:20-33`) |
| 2 | Exchange | left | no | outline tag, tinted per exchange today (`:144-155`) |
| 3 | Product | left | no | outline tag CNC, MIS, NRML, tinted today (`:157-161`); hidden for crypto (`:993`, `:1106`) |
| 4 | Qty | right | yes | raw quantity as sent ("250", "-400", "0"); green above 0, red below, muted at 0 (`:1116-1129`) |
| 5 | Avg Price | right | yes | currency, 2 decimals, mono |
| 6 | LTP | right | no | currency, mono, "-" when missing (`:1134`); live |
| 7 | P&L | right | yes | trend icon then currency, no plus sign; green at 0 or above, red below (`:1136-1150`) |
| 8 | P&L % | right | yes | signed, 2 decimals, "%" (`:1151-1161`); API `pnlpercent` when sent, else P&L over abs(avg x qty), 0 for squared-off rows (`:120-142`) |
| 9 | Action | right | no | ghost X button in destructive colour, aria "Close {symbol} position" (`:1169`); only when quantity is not 0 (`:1163`) |

- Sort: click toggles ascending and descending (`:476-483`); headers always show a faint two-way arrow, no direction mark (`:195-222`).
- Group rows (only when grouping is on, `:1031-1068`): whole row toggles collapse; chevron right or down, group name, count tag, then group P&L (signed, plus prefix) under P&L and group P&L % under P&L %. Group names: "Equity (Delivery)" and "Equity (Intraday)" for NSE and BSE CNC and MIS rows (`:367-370`), otherwise the underlying ("NIFTY") or "{underlying} - {expiry}" ("NIFTY - 29DEC26") (`:372-380`); Equity groups sort first (`:615-619`).
- Footer (`:1182-1198`): "Total P&L:" right aligned, then the signed total ("+" prefix).
- Number formats: `makeFormatCurrency(user.broker)` (`lib/utils.ts:31-45`): INR in `en-IN` ("₹1,531.40", "-₹1,100.00") or, for `deltaexchange`, USD in `en-US` ("$98,105.00"). Currency style caps at 2 decimals, so a crypto price under 1 dollar loses digits today.

Position Settings dialog (`:660-835`, max width 448)

| Part | Source | Exact text and options |
| --- | --- | --- |
| Title | `:676` | "Position Settings" |
| Description | `:677` | "Configure grouping and filters" |
| Grouping | `:683-716` | micro label "Grouping"; radio rows "None", "Underlying", "Underlying & Expiry"; default None; the checked row has a pink tint today |
| Product Type | `:722-751` | micro label "Product Type"; toggle chips "CNC", "MIS", "NRML"; hidden for crypto |
| Direction | `:754-774` | micro label "Direction"; chips "Long", "Short" (values LONG, SHORT) |
| Exchange | `:777-825` | micro label "Exchange"; chips "NSE", "BSE", "NFO", "BFO", "MCX", "CDS" (fixed list, shown for crypto too) |
| Footer | `:828-833` | ghost "Clear All" (clears filters and grouping, `:496-500`); primary "Done" (closes) |

Chips are multi-select toggles, solid pink when on today (`:168-192`). Grouping and filters persist in local storage `openalgo_positions_prefs` (`:65`, `:265-288`).

Close All confirm (`:852-872`, AlertDialog, no close icon)

| Part | Exact text |
| --- | --- |
| Title (`:861`) | "Close All Positions?" |
| Body (`:863-864`) | "This will close all {n} open positions at market price. This action cannot be undone." ({n} = Open Positions count) |
| Buttons | "Cancel" (`:868`), "Close All" (`:869`) |

Do not use the dock's `DockCloseAllDialog` (Ca2W, "Close all positions?", "Keep", "Close all positions") or `DockClosePositionDialog` (Ca2X): their copy is the terminal's, and the row close on this page has no confirmation at all.

Toasts

| Trigger | Source | Text | Tone, category |
| --- | --- | --- | --- |
| Row close succeeded | `:528` | the server's message, or "Position closed for {symbol}" | success, positions |
| Row close refused | `:531`, `:534` | the server's message, or "Failed to close position" | error, positions |
| Close All accepted | `hooks/useSocket.ts:204-207` (server `openalgo/services/close_position_service.py:181`) | "All Open Positions Squared Off" (or the server's message) | success, positions |
| Close All refused | `:545`, `:548` | the server's message, or "Failed to close all positions" | error, positions |
| Export with no rows | `:554` | "No data to export" | error, system |
| Export done | `:590` | "Downloaded positions_2026-12-17.csv" | success, clipboard |
| Export failed | `:592` | "Failed to export CSV" | error, system |
| In Analyze mode, a close | `hooks/useSocket.ts:299-300` | "Position Closed" (or the server's message) | success, analyzer |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:962-965` | centred 32px spinner inside the table card; summary shows 0 counts and "₹0.00" |
| Error | `:966-967` | centred muted text: the server's message or "Failed to fetch positions" (`:305`, `:308`); no retry button |
| Empty, filters on | `:968-980` | candlestick glyph, "No positions match your filters", "Try adjusting or clearing your filters to see results.", ghost "Clear Filters" |
| Empty, no positions at all | same | the same title and helper, **without** the button (the source has no separate "no positions" text) |
| Squared-off row | `:1087-1088`, `:1121-1122`, `:1163` | quantity 0 in muted text, its P&L still shown, no close button |
| Refreshing | `:841-843` | Refresh disabled, icon spinning |

Live updates: LTP, P&L and P&L % stream through `useLivePrice` (WebSocket with a REST multi-quote fallback every 30 s, stale after 5 s, paused when the tab is hidden, `:252-262`), and the summary recomputes from them. The list refetches on `order_event`, `analyzer_update`, `close_position_event` (`:328-330`), on mode change (`:354-359`) and on return to the tab (`:333-344`).

### 2.4 Markets

Positions handles crypto today: `const { isCrypto } = useSupportedExchanges()` (`:226`, `hooks/useSupportedExchanges.ts:52`, `broker_type === 'crypto'`).

| Concern | Indian broker | Crypto broker (deltaexchange) | Source |
| --- | --- | --- | --- |
| Product column | shown | removed (9 to 8 columns) | `:993`, `:1106` |
| Product Type filter | shown | removed | `:722` |
| Product pills in Active Filters | shown | removed | `:885` |
| CSV Product column | included | removed | `:562`, `:572` |
| Exchange tag | NSE, NFO ... | CRYPTO | data |
| Exchange filter chips | NSE, BSE, NFO, BFO, MCX, CDS | the same Indian list (source unchanged) | `:777-825` |
| Currency and grouping | INR, `en-IN` (1,24,812.35) | USD, `en-US` (124,812.35) | `:227`, `lib/utils.ts:31-45` |
| Quantity | shares (cash), units (F&O) | whole contracts for perpetuals, futures, options; fractional coin for spot (0.0001); printed raw | docs `crypto/exchanges/delta-exchange.md:12-13` |
| Grouping | Equity (Delivery / Intraday), underlying, underlying and expiry | perpetuals do not match the date pattern, so each symbol is its own group ("BTCUSDFUT"); dated options group as "BTC" and "BTC - 26DEC26" | `:82-103` |
| Live tag | while the exchange session is open | always (24/7), when connected | `hooks/useLivePrice.ts:125` |

Words (WORDS-BY-MARKET): "Qty" is the neutral word and stays on both. CRYPTO is a mono neutral tag. No product words on crypto. Hero currency caption `USD`. International grouping on the crypto book (Source for books).

Source quirk to correct in the skin, not in behaviour: the group row spans 6 columns and the footer label spans 6 (`:1036`, `:1184`). With 8 crypto columns that puts the total under P&L % and adds a ninth cell. Draw the crypto group and footer totals aligned under P&L and P&L %, as on the Indian book.

### 2.5 Today's layout and what is wrong for a trader

- Header `flex-col sm:flex-row` (`:634`): below 640 the four buttons wrap under the title. Buttons `size="sm"` (32).
- Summary `grid gap-4 md:grid-cols-4` (`:925`): four 1-column cards below 768, four across from 768.
- Table: `overflow-x-auto` inside a card (`:982`); every column kept at every width, no phone layout; cell widths 140 / 80 / 80 / 80 / 120 / 120 / 120 / 100 / 60.
- Estimated from the classes at 1440 x 900: navbar 56, padding 24, header about 60, cards about 110, gaps 48, table header 40, rows about 48: about 11 rows above the fold, inside a 1248 column.

Problems: Total P&L, the figure a trader watches, is the fourth card at the far right; the counts are coloured like money; four cards eat about 160px before the first row; the Live state hides beside the title; filters live in a dialog behind an outline button whose on-state is a small red dot; tables scroll sideways on phones with the Action column off screen, so closing a position on a phone means a horizontal scroll to a 32px X; the row close fires without confirmation and sits beside P&L % with no separation; exchange and product tags in eight different hues compete with P&L colour.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (as drawn, `PagePositions` Ca6B; keep, with the fixes in section 6):

1. Page band 56: description, Live or Paused tag (outline tag with a 6px dot: profit for Live, warning for Paused); actions right: Settings (secondary 32, `sliders-horizontal`, accent dot when filters or grouping are on), Refresh (outline 32, spinner while refreshing), Export (outline 32), Close All (danger-outline 32, disabled at 0 open). One danger, no primary.
2. Stale band 40 (conditional): `InlineAlert` (Ca14) tone warning, the source sentence.
3. Active Filters row 40 (conditional): micro label, `Tag` (CaT) accent soft per value, "Clear All" danger-outline 24.
4. Summary strip about 104: Total P&L hero 360 (`Stat` Ca26 xl with `SignedValue` look, caption `INR` or `USD`), then Open Positions, Long, Short (`Stat` lg, ink).
5. Table: `DataTable` (Ca2Z) density 36, inset 16, columns Symbol (flexible, about 344), Exchange 96, Product 72, Qty 96, Avg Price 136, LTP 136, P&L 136, P&L % 96, Action 56. Sortable carets on Symbol, Qty, Avg Price, P&L, P&L % only. Row action: 24px icon button `x`, tone danger, always visible. Footer "Total P&L:" under P&L with the signed total. Rows above the fold: (824 - 56 - 104 - 32 - 36) / 36 = 16.
6. Dialogs on the BooksShell overlay layer: Position Settings (`Dialog` Ca15 width 448, `Radio` Ca1M rows, local 28-high chips, `Button` CaS ghost "Clear All" and primary "Done"); Close All Positions? (`Dialog` width 400, not closable, "Cancel" secondary, "Close All" danger).

Why: Total P&L leads because it is the number that decides every action on the page; counts are context. The table stays a table (tests, density, scanning). Close All keeps the danger tone and its confirm; the row close keeps its immediacy but a fixed 56 column with the glyph centred, so it never sits under the pointer by accident.

Tablet 1024 x 768 (body 968 x 692, padding 12):

- Same stack. Band: description, tag, four labelled buttons at 32 (they fit: about 380 + 380).
- Summary: hero 280, three cells about 220.
- Table: Symbol flexible (about 248), Exchange 80, Product 64, Qty 80, Avg Price 112, LTP 112, P&L 120, P&L % 80, Action 48. Density 36. About 12 rows above the fold.
- Dialogs as desktop.

Tablet 768 x 1024 (body 712 x 948):

- Band in two lines: line 1 description and tag; line 2 the four buttons at 36 (touch), Close All at the right end, separated by a spacer.
- Summary: hero full width (Stat xl), then a 3-cell strip.
- Table: density 32 (12px), the Symbol column frozen at 152 with a 1px right hairline, the other columns at Exchange 72, Product 56, Qty 64, Avg Price 96, LTP 96, P&L 104, P&L % 72, Action 44; the table scrolls sideways by about 60 with the 8px scrollbar visible. Nothing is hidden. (Crypto drops Product and fits without scrolling.)

Phone 390 x 844 (body 390 x 644):

1. Band (12 padding): description (one line, 14 text2); row of actions 44 high: Live tag at left, then icon buttons Settings (`sliders-horizontal`, accent dot when on), Refresh, Export (`IconButton` Ca1D 44, aria labels "Settings", "Refresh", "Export"), and "Close All" as a labelled danger-outline button 44 at the right.
2. Summary: Total P&L hero (Stat xl, caption currency), then Open Positions, Long, Short as three cells on hairlines.
3. Positions list: `PhoneListRow` (Ca52), book rows (compact false), one per position. Line 1: symbol (mono 14 / 500, chart link) + exchange tag + product tag (Indian only); right: P&L signed. Line 2: "Qty +250", "Avg Price 1,531.40", "LTP 1,543.25" as labelled figures (labels are the column headers); right: P&L % signed. Line 3 (actionsLine 3): at the right a 44 icon button `x` in the loss tone, aria "Close RELIANCE position"; nothing else on that line so it cannot be hit while reaching for something else. Squared-off rows: Qty 0 muted, no button, line 3 omitted.
4. Group rows (grouping on): a 44-high row with chevron, group name, count pill, group P&L and P&L % at the right; tap collapses.
5. End of list: the footer as a 44 row "Total P&L:" with the signed total.
6. Position Settings as a bottom sheet (local: overlay ground, radius 12 top corners, grab handle, header "Position Settings" 16 / 600 and "Configure grouping and filters"; Radio rows 44; chips 36 high; footer "Clear All" ghost and "Done" primary, both 44, side by side). Close All confirm as a centred `Dialog` 358 wide with "Cancel" and "Close All" 44 high.

Behaviour note for the phone list: today the same `table` renders at every width and the tests read it. A phone list is a second markup path at implementation. Flag it to the owner (section 7) and keep the desktop and tablet table unchanged.

Library components: BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Stat Ca26, SignedValue Ca1W, DataTable Ca2Z, SymbolCell Ca1X (inside DataTable), Tag CaT, CountPill CaW, Button CaS, IconButton Ca1D, Radio Ca1M, Dialog Ca15, InlineAlert Ca14, EmptyState Ca17, ErrorState Ca18 (with `action: ''`), Skeleton Ca10, Toast Ca13, PhoneListRow Ca52, Icon CaB. Local: summary strip cells (hero width), Live / Paused tag with dot, chips, Active Filters row, loading table, phone band, bottom sheet.

### 2.7 Sample data

Indian (spec section 7): Open Positions 3, Long 2, Short 1, Total P&L +4,810.00 (INR).

| Symbol | Exchange | Product | Qty | Avg Price | LTP | P&L | P&L % |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | MIS | +250 | 1,531.40 | 1,543.25 | +2,962.50 | +0.77% |
| NIFTY29DEC2626000CE | NFO | NRML | +150 | 164.70 | 184.35 | +2,947.50 | +11.93% |
| SBIN | NSE | MIS | -400 | 870.10 | 872.85 | -1,100.00 | -0.32% |

Grouped by Underlying: "Equity (Intraday)" (2) +1,862.50, +0.25%; "NIFTY" (1) +2,947.50, +11.93%. By Underlying & Expiry: "Equity (Intraday)" and "NIFTY - 29DEC26".

Squared-off row state (optional board): add TATAMOTORS, NSE, MIS, 0, 730.10, 742.60, +1,250.00, +0.00% (100 shares bought and sold, booked +12.50 each; the source prints +0.00% for a zero quantity, `:138-141`); then Total P&L +6,060.00 and Open Positions stays 3 (this is how the source behaves; it also explains the Realised +1,250.00).

Filters for the empty state: Active Filters "SHORT", "MCX" (raw values).

Crypto (spec 7.1): broker `deltaexchange`, Open Positions 2, Long 1, Short 1, Total P&L +412.35 (USD).

| Symbol | Exchange | Qty | Avg Price | LTP | P&L | P&L % |
| --- | --- | --- | --- | --- | --- | --- |
| BTCUSDFUT | CRYPTO | +2 | 98,105.00 | 98,412.50 | +615.00 | +0.31% |
| ETHUSDFUT | CRYPTO | -5 | 3,601.82 | 3,642.35 | -202.65 | -1.13% |

Grouped by Underlying on crypto: "BTCUSDFUT" (1) +615.00, "ETHUSDFUT" (1) -202.65.

Toasts: "Position closed for RELIANCE"; "All Open Positions Squared Off"; "Downloaded positions_2026-12-17.csv".

---

## 3. /holdings (`pages/Holdings.tsx`), Indian brokers only

### 3.1 Who comes here and what for

Delivery investors (CNC holdings in their demat) come to see what they hold, its live value and unrealised P&L, and to add to or exit a holding through the order ticket. It is a calm, settling page; the trader acts on one row at a time.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Total Holding Value, Total Investment Value, Total Profit and Loss, Total PnL Percentage; Refresh, Export; every holding with Add and Exit (most portfolios), the footer | rows beyond about 16 |
| 1024 x 768 | the four totals; about 12 rows with Add and Exit | the footer for long lists |
| 390 x 844 | Total Holding Value and Total Profit and Loss with its percentage; the first two holdings with Add and Exit | Total Investment Value can share the second row; the footer at the end |

### 3.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `Holdings.tsx:230` | "Investor Summary" (the rail and menu say "Holdings") |
| Feed state | `:231-247` | "Paused" / "Live" / none, as Positions |
| Description | `:249` | "View your holdings portfolio" |
| Refresh | `:252-260` | outline "Refresh", spins and disables while refreshing |
| Export | `:261-264` | outline "Export" |
| Stale notice | `:217-224` | "Data is being refreshed after tab was inactive..." (5 s, same rule as Positions) |

Summary (`:269-327`); "---" until statistics arrive; recomputed from live prices once any holding streams (`:81-94`):

| Label | Value |
| --- | --- |
| "Total Holding Value" (`:272`) | currency (primary colour today) |
| "Total Investment Value" (`:281`) | currency |
| "Total Profit and Loss" (`:288`) | trend icon + currency, green at 0 or above, red below |
| "Total PnL Percentage" (`:314`) | signed percent, 2 decimals (`:38-40`) |

Table (`:346-471`), 9 columns, no sort, no filters:

| # | Header | Align | Cell |
| --- | --- | --- | --- |
| 1 | Trading Symbol | left | plain text, medium; **not** a chart link |
| 2 | Exchange | left | outline tag |
| 3 | Quantity | right | raw, mono |
| 4 | Avg Price | right | currency, mono, "-" when missing |
| 5 | LTP | right | currency, mono, "-" when missing; live |
| 6 | Product | left | secondary tag (CNC) |
| 7 | Profit and Loss | right | trend icon + currency, no plus sign, green or red |
| 8 | PnL % | right | signed, 2 decimals |
| 9 | Actions | center | "Add" (outline, green today, `:405-419`) and "Exit" (outline, red today, `:420-434`), 28 high |

Footer (`:440-470`): "Total P&L:" across six columns, signed total P&L, signed total PnL %, empty cell under Actions; "-" when there are no statistics.

Add and Exit open the shared order ticket (`:481-499`) prefilled: symbol, exchange, the full held quantity, product CNC, price type MARKET, strategy "Holdings"; Add on BUY, Exit on SELL. The ticket (`components/trading/PlaceOrderDialog.tsx`):

| Part | Source | Exact text and options |
| --- | --- | --- |
| Title | `:400-404` | "Place Order -" then "BUY" or "SELL" (green or red) then the symbol in small muted text |
| Quote | `QuoteHeader.tsx:99`, `:109` | exchange tag, LTP, signed change and percent; "Bid:" price x size, "Ask:" price x size; skeleton while loading |
| Depth | `MarketDepthPanel.tsx:85-154` | toggle "Show Market Depth" / "Hide Market Depth"; columns "Bids", "Asks", 5 levels, "Total" row |
| Action | `:433` | label "Action"; BUY and SELL buttons, the chosen one filled |
| Quantity | `:457` | label "Quantity"; number input, min 1; no Lots / Shares toggle on NSE and BSE (`:178`) |
| Exchange | `:509-517` | label "Exchange"; select NSE, BSE (cash equity only) |
| Price Type | `:525` | select Market (default), Limit, SL-M, SL-L |
| Product | `:543` | select CNC, MIS for equity; Holdings opens it on CNC |
| Price | `:565-595` | shown for Limit and SL-L: minus, number, plus; "Tick size: 0.05" |
| Trigger Price | `:602` | shown for SL-M and SL-L: minus, number, plus |
| Footer | `:640`, `:651` | "Cancel"; "Place BUY Order" / "Place SELL Order"; "Placing..." while sending; disabled until valid |

Toasts

| Trigger | Source | Text | Tone, category |
| --- | --- | --- | --- |
| Order accepted (page) | `Holdings.tsx:494` | "Order {orderid} placed" | success, orders |
| Order accepted (socket) | `hooks/useSocket.ts:216-221` | "{ACTION} Order Placed for Symbol: {symbol}, Order ID: {orderid}" | success for BUY, **error tone for SELL** (source quirk), orders |
| Order refused | `PlaceOrderDialog.tsx:348`, `:354`; `Holdings.tsx:498` | the server's message or "Order placement failed" | error, orders |
| Invalid ticket | `PlaceOrderDialog.tsx:301` | "Please fill all required fields" | error |
| Export | `Holdings.tsx:170`, `:206`, `:208` | "No data to export"; "Downloaded holdings_2026-12-17.csv"; "Failed to export CSV" | error system; success clipboard; error system |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:332-335` | centred 32px spinner; summary "---" |
| Error | `:336-337` | centred muted text: the server's message or "Failed to fetch holdings" (`:112`, `:115`); no button |
| Empty | `:338-343` | wallet glyph, "No holdings found", "Connect a broker to start tracking your portfolio."; no button |

Live updates: LTP, P&L and the four totals stream through `useLivePrice` (`:68-78`); the list refetches on `order_event` and `analyzer_update` (not `close_position_event`, `:135-137`), on mode change (`:161-166`) and on return to the tab (`:140-151`).

### 3.4 Markets

Hidden for crypto brokers: `HoldingsRoute` redirects to /dashboard when `broker_type === 'crypto'` (`App.tsx:131-138`), and the menu drops the entry (`hooks/useProfileMenuItems.ts:26`). No crypto boards. On crypto boards of other pages the rail must not list Holdings (see section 6). The page itself formats currency through `makeFormatCurrency` (`:53`) but never meets a crypto broker.

### 3.5 Today's layout and what is wrong for a trader

Same frame as Positions: header `flex-col sm:flex-row` (`:227`), summary `md:grid-cols-4` (`:269`), table scrolling sideways in a card (`:345`). Problems: the page heading "Investor Summary" does not match the menu word "Holdings"; Add and Exit are green and red (money colours for side actions); the action column is the last of nine and scrolls off a phone; the totals repeat in the summary and the footer with a trend icon that adds nothing; a 1248 column on a wide screen.

### 3.6 Proposed v3 layout

Desktop 1440 x 900 (as drawn, `PageHoldings` Ca6D; keep):

1. Page band 56: description, Live / Paused tag; Refresh (outline 32), Export (outline 32). No primary.
2. Summary strip: Total Holding Value hero 360 (Stat xl, caption `INR`), Total Investment Value, Total Profit and Loss (signed, profit or loss), Total PnL Percentage (signed).
3. Table: `DataTable` (Ca2Z) density 36: Trading Symbol (flexible, about 264, plain mono, no chart link), Exchange 96, Quantity 96, Avg Price 136, LTP 136, Product 72, Profit and Loss 136, PnL % 96, Actions 136 (two 24 buttons: "Add" outline in the buy tone, "Exit" outline in the sell tone). Footer "Total P&L:" with P&L and PnL %.
4. Ticket on the overlay: `PlaceOrderDialog` (Ca2Y) side sell (Exit) or buy (Add), instrument equity, priceType MARKET, with the product shown as CNC (today drawn as a local Segmented patch; see section 6).

Tablet 1024 x 768: same; summary hero 280; table Trading Symbol about 176, Exchange 80, Quantity 80, Avg Price 112, LTP 112, Product 64, Profit and Loss 120, PnL % 80, Actions 120. About 12 rows above the fold. Ticket as desktop (420 dialog).

Tablet 768 x 1024: band one line (two buttons fit). Summary hero full width, then a 3-cell strip. Table density 32 with Trading Symbol frozen at 120 and a sideways scroll of about 40; Actions stay at the right end of the scroll (keep the buttons 24 but the row 32; acceptable on tablet). Ticket as a 420 dialog.

Phone 390 x 844:

1. Band: description; Live tag left; Refresh and Export as labelled secondary buttons 44 at the right (two fit).
2. Summary: Total Holding Value hero (Stat xl, caption `INR`); then three cells: Total Investment Value, Total Profit and Loss, Total PnL Percentage.
3. List: `PhoneListRow` (Ca52) book rows. Line 1: symbol + NSE tag + CNC tag; right: Profit and Loss signed. Line 2: "Quantity 250", "Avg Price 1,412.80", "LTP 1,543.25"; right: PnL % signed. Line 3 actions: "Add" (buy outline, 44) and "Exit" (sell outline, 44), side by side at the right.
4. Footer row at the end: "Total P&L:" with the total and percent.
5. Ticket: `OrderSheet` (Ca3A) or `PhoneOrderTicket` (Ca53, fits 782 under the status bar) side sell, prefilled RELIANCE 250, Market, product CNC.

### 3.7 Sample data (matches the drawn totals)

Totals: Total Holding Value 8,82,089.50; Total Investment Value 8,34,440.00; Total Profit and Loss +47,649.50; Total PnL Percentage +5.71% (INR).

| Trading Symbol | Exchange | Quantity | Avg Price | LTP | Product | Profit and Loss | PnL % |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | 250 | 1,412.80 | 1,543.25 | CNC | +32,612.50 | +9.23% |
| INFY | NSE | 140 | 1,527.50 | 1,612.30 | CNC | +11,872.00 | +5.55% |
| TCS | NSE | 25 | 3,318.70 | 3,198.45 | CNC | -3,006.25 | -3.62% |
| HDFCBANK | NSE | 100 | 940.85 | 987.60 | CNC | +4,675.00 | +4.97% |
| ITC | NSE | 225 | 401.50 | 408.15 | CNC | +1,496.25 | +1.66% |

The quantities reproduce the drawn holding value exactly (the four non-RELIANCE rows total 4,96,277.00 at section 7 prices); the average prices are proposed. If the drawn desktop table shows other averages, copy the drawn ones; the totals agree either way.

Ticket: "Place Order - SELL RELIANCE", NSE, quantity 250, Market, CNC; quote last 1,543.25, +16.85 (+1.10%), Bid 1,543.20 x 1,250, Ask 1,543.30 x 980. Toast "Order 25121700048213 placed".

---

## 4. /pnl-tracker (`pages/PnLTracker.tsx`)

### 4.1 Who comes here and what for

Intraday traders review the day: the mark-to-market curve rebuilt from the tradebook and positions, its best and worst points with their times, and the drawdown from the running peak. They refresh it by hand (there is no auto-refresh, by design: each rebuild costs a history call per symbol, `openalgo-docs/new-features/pnl-tracker.md`) and save a screenshot for a journal or to share.

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Current MTM with its percent; Max MTM, Min MTM with times; Max Drawdown; the whole two-pane chart with its legend; Refresh and Screenshot | nothing |
| 1024 x 768 | the four figures; the whole chart (shorter) | nothing |
| 390 x 844 | Current MTM; Max MTM, Min MTM, Max Drawdown; the chart at about 330 high; Refresh | nothing needs to; Screenshot may share the row with Refresh |

### 4.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `PnLTracker.tsx:424` | "PnL Tracker" (the Dashboard tile says "P&L Tracker") |
| Description | `:425` | "Monitor your intraday profit and loss" |
| Screenshot | `:428-440` | secondary button "Screenshot" with camera icon; while capturing "Capturing..." with a spinner, disabled |
| Refresh | `:441-453` | primary button "Refresh" with refresh icon; while loading "Loading..." with a spinner, disabled |

Summary (`:460-530`); before data: 0 values and "--:--" times (`:119-126`):

| Label | Value | Line under it | Today's colour |
| --- | --- | --- | --- |
| "Current MTM" (`:465`) | currency | signed percent of a fixed 1,00,000: MTM / 100000 x 100, 2 decimals (`:477-478`; docs: "a fixed INR 100,000 reference") | green at 0 or above, red below |
| "Max MTM" (`:488`, TrendingUp icon) | currency | "at HH:MM" (`:495`; server `strftime("%H:%M")` in IST, `openalgo/blueprints/pnltracker.py:1037-1043`) | always green |
| "Min MTM" (`:504`, TrendingDown icon) | currency | "at HH:MM" (`:511`) | always red |
| "Max Drawdown" (`:520`, AlertTriangle icon) | absolute currency (`:525`) | "Peak to trough" (`:527`) | always yellow |

Chart panel (`:533-561`): title "Intraday PnL Curve" (`:536`); legend "MTM PnL" with a split green and red swatch (`:544`), "Drawdown" with a yellow swatch (`:548`); chart 500 high (`:40`, `:558`), aria "Intraday PnL curve and drawdown" (`:172`). Engine: two panes 3 : 1 (`:41-42`, `:199-200`). Upper: MTM as a baseline series at 0, profit above and loss below, fills at 0.28, line 2, value tag coloured by where the day stands (`:60-72`). Lower: drawdown baseline in amber `#eab308`, fill 0.3 below, no value tag; a dashed amber price line labelled with the current drawdown (`:82-92`, `:286-302`). Right price scale formatted by the currency formatter (`:178`, `:185`, `:194`); time scale in IST (module comment `:10-12`). No keyboard shortcuts, no time navigator (`:175-176`). Re-themed in place on theme or mode change (`:223-225`).

Screenshot region: the summary and the chart panel only, not the header (`:458`, `data-pnl-chart` on the chart host `:556`). File `PnL_Tracker_{timestamp}.png` (`:392`).

Toasts (category positions)

| Trigger | Source | Text | Tone |
| --- | --- | --- | --- |
| Server answered with an error in a 200 | `:310` | the server's message, or "Failed to load PnL data" | error |
| Request failed (any non-200, network) | `:313` | "Failed to load PnL data. Please try again." | error |
| Screenshot saved | `:399` | "Screenshot saved successfully!" | success |
| Screenshot failed | `:405` | "Failed to capture screenshot" | error |

Note: a missing API key returns 401 with "API key not configured. Please generate an API key in /apikey" (`openalgo/blueprints/pnltracker.py:229-234`), but the page throws on any non-200 before reading it, so the trader sees "Failed to load PnL data. Please try again."

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:565-574` | a translucent layer over the whole app with a centred card: spinner and "Loading PnL data..."; Refresh reads "Loading..." |
| Empty (no trades, no positions) | server `pnltracker.py:294-307` | no message at all: Current MTM 0.00 and +0.00%, Max MTM 0.00 "at --:--", Min MTM 0.00 "at --:--", Max Drawdown 0.00, empty chart panes |
| Error | `:310-313` | toast only; figures keep their previous values (or zeros); chart empty |
| Capturing | `:428-433` | "Capturing..." |

Live updates: none. One POST to `/pnltracker/api/pnl` on load and on Refresh. The chart only re-themes.

### 4.4 Markets

The page formats money through `makeFormatCurrency(user.broker)` (`:114`): USD in `en-US` for `deltaexchange`, INR otherwise; that formatter also labels the chart's price scale and the drawdown line. Everything else is Indian-only: the percent uses the fixed 1,00,000 reference for every broker; the time axis is IST; the server starts the curve at 09:15 IST (`pnltracker.py:353`, `:962-983`) and dates the day in IST. Markup does not change, so no crypto row is needed (the drawn decision stands). Keep the figures free of a currency glyph and their grouping as a slot; do not draw a 24/7 axis.

### 4.5 Today's layout and what is wrong for a trader

- Inner `container mx-auto py-6 px-4` (`:420`): 16 further in and 24 lower than the other books.
- Header `flex justify-between` on every width (`:422`): on a phone the title, description and two default-size buttons share one row and crowd.
- Cards `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (`:460`).
- Chart fixed at 500 high on every device.
- Estimated at 1440 x 900: the bottom of the chart lands about 40 below the fold. On a phone the four stacked cards take about 480, so the whole chart is below the fold.

Problems: the chart, the point of the page, is pushed down by four cards and does not grow with the screen; on a phone it is entirely off screen; the loading overlay greys the whole app; Max MTM is always green and Min MTM always red even when the day never crossed zero; the drawdown colour is a fixed yellow outside the theme.

### 4.6 Proposed v3 layout

Desktop 1440 x 900 (as drawn, `PagePnlTracker` Ca6H; keep): page band 56 (description; Screenshot secondary 32, Refresh primary 32); summary strip (Current MTM hero 360 with the signed percent under it; Max MTM "at 14:12"; Min MTM "at 10:47"; Max Drawdown in the warning tone, "Peak to trough"); `SectionPanel` (Ca29) "Intraday PnL Curve" with the legend in its header actions slot, body the local two-pane chart filling to the fold (about 619). The summary strip and the chart panel sit in one wrapper (the screenshot region); the band stays outside it.

Tablet 1024 x 768 (body 968 x 692): band 56; strip about 104 (hero 280, three cells about 229); chart panel 40 header + chart about 476 (357 MTM pane, 119 drawdown pane). Fold clear.

Tablet 768 x 1024 (body 712 x 948): strip as four equal cells (178 each; "+5,436.50" at mono 24 is about 130) or hero + three; chart about 680.

Phone 390 x 844 (body 390 x 644):

1. Band 96: description (one line); then Screenshot (secondary) and Refresh (primary) side by side, 44 high, equal widths.
2. Summary 172: Current MTM full width (Stat xl, signed value, percent under it); then three cells on hairlines: Max MTM / at 14:12, Min MTM / at 10:47, Max Drawdown / Peak to trough (Stat md).
3. Chart panel: 40 header ("Intraday PnL Curve" left, legend right), chart about 336 (252 MTM pane, 84 drawdown pane), compact scales: price labels every other step, time labels at 10:00, 12:00, 14:00.
4. Loading: the overlay card centred over the body, not over the top bar and bottom bar; or keep the source's full-screen layer (it covers the app frame today); draw the card at 358 wide.

Components: BooksShell Ca6A / AppShell Ca39, Stat Ca26 (Current MTM, Max MTM, Min MTM), local warning Stat (Max Drawdown; Stat has no warning tone), SectionPanel Ca29, Button CaS, Spinner CaZ, Toast Ca13, local SVG chart (ChartCanvas Ca1 cannot split a baseline at zero or draw two panes).

### 4.7 Sample data (as drawn)

Current MTM +4,810.00, +4.81%; Max MTM +5,436.50 at 14:12; Min MTM -1,842.00 at 10:47; Max Drawdown 2,262.00, Peak to trough. Curve points: 09:15 0.00, 09:52 +420.00 (first peak), 10:47 -1,842.00 (low), 14:12 +5,436.50 (high), 14:35 +4,810.00 (now). Drawdown now -626.50 (dashed line label). Session 09:15 to 14:35 IST.

Empty board: Current MTM 0.00, +0.00%; Max MTM 0.00 at --:--; Min MTM 0.00 at --:--; Max Drawdown 0.00; empty panes; no message.

Toasts: "Failed to load PnL data. Please try again."; "Screenshot saved successfully!".

---

## 5. Board plan for tablet and phone

Three looks for every board (Live dark, Live light, Analyzer), 120 apart, as on Pa8. Device boards exactly the device size, padding 0, one instance each, fold line on.

| Group | Rows (three looks each) |
| --- | --- |
| Tablet, 1024 x 768 | Trading Dashboard; Positions; Positions / Crypto broker; Investor Summary; PnL Tracker |
| Tablet, 768 x 1024 | Trading Dashboard; Positions; Positions / Crypto broker; Investor Summary; PnL Tracker |
| Phone, 390 x 844 | Trading Dashboard; Positions; Positions / Crypto broker; Investor Summary; PnL Tracker |
| States (one look each, rotate looks) | Tablet landscape: Positions Position Settings, Close All Positions?, Grouped by underlying, Loading; Holdings Exit ticket. Phone: Dashboard Checking... and Broker session expired; Positions Settings sheet, Close All Positions?, Grouped, Empty with no filters, Squared-off row, Stale data; Holdings Exit ticket (sheet), Empty; PnL Tracker Loading, Empty |

Crypto rows: Positions only. No crypto Dashboard, Holdings or PnL Tracker boards.

---

## 6. Check against the drawn desktop

Compared the registry notes and component descriptions in `registry/pages-books-a.json` with the source. I could not open the boards (no Paper calls in this task), so items marked "verify" need a look on Pa8.

### 6.1 In the source, not drawn (add a state board or fix the board)

1. Positions "Paused" tag (`Positions.tsx:638-645`) and Holdings "Paused" (`Holdings.tsx:231-238`): only the Live tag is described. Add a Paused variant (warning dot, "Paused").
2. Positions squared-off row: Qty 0 muted, P&L shown, no close button (`:1087-1088`, `:1163`). No board shows it.
3. Positions empty with no filters: the same "No positions match your filters" and helper, without "Clear Filters" (`:968-980`). Only the filtered empty state is drawn.
4. Positions group rows: the source shows group P&L and group P&L % in their columns and a collapsed state (chevron right) (`:1031-1068`). Verify that DataTable group rows on the "Grouped by underlying" board carry both figures; `DataTable` group cells are `{group,count,open,span}` only.
5. Dashboard Master Contract "Downloading..." (warning, pulsing) and "Error" (loss) (`Dashboard.tsx:164-190`): only Ready and Checking... are described.
6. Dashboard toast "Master Contract: {message}" (`hooks/useSocket.ts:186-189`).
7. Positions toasts (row close, Close All squared off, export) and Holdings order toasts, including the socket SELL toast drawn in the error tone (`useSocket.ts:216-221`). Only the PnL Tracker error toast is drawn.
8. Holdings Add ticket (BUY). Only Exit is drawn.
9. PnL Tracker "Capturing..." and the screenshot toasts.
10. Positions and Holdings Refreshing state (Refresh disabled with a spinning icon).
11. Rail per market: the source hides Holdings for crypto (`useProfileMenuItems.ts:26`, `App.tsx:131-138`) and shows Leverage only when the broker has leverage config. The notes say the Rail has no market prop, so the crypto Positions boards list Holdings and the Indian boards list Leverage. Both are wrong; the Rail (Ca25) needs a market or capability prop.

### 6.2 Uncertain on the boards (verify)

1. `ErrorState` (Ca18) defaults `action` to "Retry". The Positions and Holdings errors in the source have **no** button (`Positions.tsx:966-967`, `Holdings.tsx:336-337`). The Positions Analyzer error and Investor Summary Analyzer error boards must pass `action: ''`.
2. "PnL Tracker / Empty, no trades yet": the source draws no message and shows real zeros (0.00, +0.00%, "at --:--"). Check the board has no invented sentence and shows 0.00, not "--" (the server sends 0, it is not missing).
3. PnL Tracker hero: "its percent of 1,00,000" must render only the signed percent ("+4.81%"), no added words about the reference.
4. PnL Tracker error toast: should read "Failed to load PnL data. Please try again." (the only text a failed request can produce).
5. Holdings Trading Symbol: plain text in the source (`Holdings.tsx:364`); check the DataTable symbol cell has `link: false` (no chart glyph).
6. Holdings footer: both the total P&L and the total PnL % cells (`:445-466`).
7. Holdings empty: no button under "Connect a broker to start tracking your portfolio." (`EmptyState` Ca17 `action: ''`).
8. Dashboard "Go to Login" is a text link in the source (`Dashboard.tsx:297-299`): the board should use Button variant `link`, not a filled button. "Reconnect Broker" is primary-styled (`:281-286`).
9. Positions crypto: totals aligned under P&L and P&L % (the source misaligns them by span, section 2.4).
10. Position Settings: the description "Configure grouping and filters" present; Clear All ghost and Done primary.
11. Holdings ticket wording: the library ticket (Ca2Y) titles "Place order" with a side tag; the source says "Place Order -" + "SELL" + symbol (`PlaceOrderDialog.tsx:400-404`) and the submit reads "Place SELL Order" (`:651`). Changing the title's case is a visible copy change that tests may find; confirm with the owner or draw the source string.

### 6.3 Invented or changed (departures the owner should see; keep unless he objects)

1. Currency captions `INR` / `USD` under hero figures: not in the source (it prints ₹ or $ on every figure). Allowed by spec 7.1 as a quiet currency slot; keep them on hero figures only.
2. Dashboard figures signed and grouped ("+4,810.00"); the source prints "4810.00" and "-1100.00" (`Dashboard.tsx:41`). A formatter change at implementation.
3. "Ready (1,18,642 symbols)": the source prints the count raw ("Ready (118642 symbols)"). Either draw it raw, or record grouping as an implementation change.
4. Missing values as `--` during loading and error (source: "...", "0.00", "---", "₹0.00").
5. Skeleton rows for loading tables (source: a spinner).
6. Positions summary order (Total P&L first as hero; source order Open Positions, Long, Short, Total P&L) and counts in ink (source green and red).
7. Qty signed "+250" (source prints "250"); P&L in rows signed (source has no plus sign in rows, only in group and footer totals).
8. Trend icons dropped from P&L cells and the Holdings total (they carry no information beyond sign and colour).
9. Filters-on mark: an accent dot on a secondary Settings button (source: the button turns filled with a red dot).
10. Max MTM and Min MTM coloured by sign on the board (source: always green and always red). With the sample they agree; on a day that never went below zero, Min MTM would be positive and the source still paints it red. Owner decision.
11. Holdings product patch: a local Segmented (CNC, MIS) drawn over the library ticket's Product control because Ca2Y has no product prop. The source control is a select with options CNC and MIS. Fragile; fix Ca2Y (product prop, and the Approved plain words "CNC · Delivery", "MIS · Intraday" on the ticket's Product options).
12. Quick Access as a 3 x 2 monochrome grid (source: 2 columns of tinted gradient cards with coloured icons).
13. PnL chart taller than 500 (fills to the fold), flat fills, warning token for the drawdown instead of `#eab308`. The chart's price scale today prints the currency glyph through the formatter; the board drops it.

### 6.4 Resolved from the source

1. "at HH:MM" is right: the server sends `strftime("%H:%M")` in IST (`openalgo/blueprints/pnltracker.py:1037-1043`); "--:--" when there is no point.
2. Positions crypto Position Settings keeps the Indian exchange chips: correct (`Positions.tsx:777-825` has no market branch).
3. Only Positions needs a crypto row: confirmed. Dashboard markup is identical for every broker; PnL Tracker changes only the currency formatter; Holdings is redirected away.
4. The row close on Positions has no confirmation: confirmed (`:520-536`); do not add one.

---

## 7. Open questions for the owner

1. Phone books: a two-line list (PhoneListRow) on phones instead of the sideways-scrolling table. It is a second markup path at implementation (tests read the `tr` and the fourth cell). Approve, or keep a frozen-symbol scrolling table on phones too.
2. Crypto Dashboard: the funds labels (Collateral, Utilised Margin) and the INR `balance_inr` source on a Delta account (WORDS finding 6). Check on a real account before any crypto Dashboard board.
3. Max MTM and Min MTM colour: by sign, or fixed as today.
4. Ticket title case: "Place Order -" (source) or "Place order" (library).
5. Product plain words: Approved finding 4 covers the ticket. Should the Position Settings Product Type chips also read "CNC · Delivery", "MIS · Intraday", "NRML · Overnight"? Default: codes only, as the source.
