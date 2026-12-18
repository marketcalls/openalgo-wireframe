# Brief: Admin (/admin and its six sub-pages)

Design brief for the "Admin" pages of the v3 redesign: desktop first, then tablet and phone. Written 17 Dec 2026 from the app source (read only) and the docs; nothing was run. It is a brief for drawing, not a build spec.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 10, 7.1), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-admin-monitoring.md` (sections 0 to 7 and the shared patterns), the briefs `python.md` (format) and `options-a.md` (the Tools hub tile, reused here), the backend `openalgo/blueprints/admin.py` (messages, probes, stats, web server notes), `openalgo/database/market_calendar_db.py` (exchanges, default timings, the 2025 to 2027 holiday seed, the Muhurat 2026 session), `openalgo/data/qtyfreeze.csv` (freeze seed), `openalgo/mcp/mcpserver.py` (tool names), the docs `openalgo-docs/developers/design-documentation/21-admin-section.md`, `openalgo-docs/mcp/remote-mcp.md`, `openalgo-docs/new-features/device-sign-in/turn-on-device-sign-in.md` and `openalgo-docs/getting-started/gthread-migration.md`, and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/` or `openalgo-docs/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it renders |
| --- | --- | --- |
| `/admin` | `pages/admin/AdminIndex.tsx` (208 lines) | `ui/card`, `ui/badge`; 10 link cards and an About card |
| `/admin/freeze` | `pages/admin/FreezeQty.tsx` (522) | `ui/table`, `ui/dialog`, `ui/alert-dialog`, `ui/select`, `ui/input` |
| `/admin/holidays` | `pages/admin/Holidays.tsx` (627) | `ui/table`, `ui/dialog`, `ui/alert-dialog`, `ui/select`, `ui/checkbox`, native `type="date"` and `type="time"` inputs |
| `/admin/timings` | `pages/admin/MarketTimings.tsx` (382) | `ui/table`, `ui/card`, native `type="time"` and `type="date"` inputs |
| `/admin/diagnostics` | `pages/admin/Diagnostics.tsx` (756), `pages/admin/webServerSummary.ts` (188) | `ui/card`, `ui/table`, `ui/badge`, a native `<select>`, a hand-made two-button toggle |
| `/admin/remote-mcp` | `pages/admin/RemoteMcp.tsx` (901) | `ui/card`, `ui/switch`, `ui/table`, `ui/select`, `ui/alert`, `ui/alert-dialog` |
| `/admin/device-sign-in` | `pages/admin/DeviceSignIn.tsx` (404) | `ui/card`, `ui/switch`, `ui/collapsible`, `ui/alert`, `ui/input` |

Shared: `api/admin.ts`, `types/admin.ts`, `components/layout/Layout.tsx` (frame), `utils/toast.ts` (every toast on these pages is category `admin`, a switch the trader can turn off). Route table: `App.tsx:141-147` (lazy imports) and `:303-309`. Nav entry: profile menu "Admin", icon Settings (`config/navigation.ts:95`). Tab titles: "Admin", "Freeze Qty", "Holidays", "Market Timings" (`hooks/usePageTitle.ts:56-59`); Diagnostics, Remote MCP and Device sign-in have none (recon). Tests that pin behaviour: `pages/admin/DeviceSignIn.test.tsx`, `pages/admin/Diagnostics.test.tsx`, `pages/admin/RemoteMcp.test.tsx`, `pages/admin/webServerSummary.test.ts`.

Paper pages (System group): Desktop `PaC`, Tablet `PaI`, Mobile `PaO` (`design files/openalgo-v3-design-links.md`). Spec section 5 lists Admin in the System group.

---

## 0. Read this first

### 0.1 Frame today

- All seven routes sit in `Layout` (`components/layout/Layout.tsx:35`): navbar 56, then `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6">`, a centred column capped at 1280 (1248 of content at 1440), footer hidden below 768, `MobileBottomNav` below 768. No Admin page is in that bottom nav.
- Every page wraps itself in a second `py-6 space-y-6` (`AdminIndex.tsx:135`, `FreezeQty.tsx:223`, `Holidays.tsx:284`, `MarketTimings.tsx:138`, `Diagnostics.tsx:232`, `RemoteMcp.tsx:393`, `DeviceSignIn.tsx:194`), so the top padding doubles to 48.
- Three back affordances: an unlabelled arrow icon link on Freeze, Holidays and Timings (`FreezeQty.tsx:227-229`, no accessible name), and a ghost "Back" button on Diagnostics, Remote MCP and Device sign-in (`Diagnostics.tsx:236-240`, `RemoteMcp.tsx:397-401`, `DeviceSignIn.tsx:197-201`).
- Loading: a spinner replaces the whole page on first load on every route; on Diagnostics and Remote MCP also on every Refresh, Approve and Revoke (recon). Device sign-in keeps its data and only disables Refresh.
- No page branches on Live or Analyze in layout. The only mode content is the Diagnostics "Trading Mode" banner, which prints the server's mode (`Diagnostics.tsx:259-289`).

### 0.2 v3 frame and device bodies (spec section 5, same numbers as `python.md` 0.2)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Panels: 16 padding on desktop, 12 on tablet and phone. Targets 44 below 768. Tablet page actions 36, in-row actions 24.

Frame component: `BooksShell` (Ca6A) for desktop and tablet, the only shell that takes `broker` and `initial`. Props: `current: 'admin'` (the Rail key exists in Ca25), `title` (below), `broker: 'zerodha'`, `initial: 'T'`, `fold: 900`, `overlay` for dialogs and toasts. Two known gaps, as in the books and python briefs: Ca6A draws tablet at 768 only (extend it with a 1024 width) and has no breadcrumb (extend it with `breadcrumb`; until then use the one back link in 0.3 rule 6). Phone: `AppShell` (Ca39) device phone with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33) `current: 'menu'` (Admin is not among the five).

Top bar titles are each page's own heading, verbatim, Title Case and the one lower-case title included; sub-pages carry the breadcrumb "Admin" (the nav label):

| Route | Top bar title | Breadcrumb |
| --- | --- | --- |
| /admin | Admin Dashboard | none |
| /admin/freeze | Freeze Quantities | Admin |
| /admin/holidays | Market Holidays | Admin |
| /admin/timings | Market Timings | Admin |
| /admin/diagnostics | Diagnostics | Admin |
| /admin/remote-mcp | Remote MCP | Admin |
| /admin/device-sign-in | Device sign-in | Admin |

### 0.3 Rules for the whole family

1. **Behaviour stays.** Every fetch, toast and toast category, the stale-answer counter on Holidays (`Holidays.tsx:87-105`), the restart flag in local storage (`mcp_restart_pending_settings`, Remote MCP), the two report downloads (plain navigations to `/admin/api/system/report?format=md` and `format=txt`: no toast, no spinner), the native `type="date"`, `type="time"` and `type="file"` inputs, and the native level `<select>` on Diagnostics stay as they are. Draw native controls with the library look (Input Ca1E, SelectTrigger Ca1G) but never draw their open pickers as ours.
2. **Tests pin these names; draw them exactly.** Device sign-in: switches "Device sign-in" and "Allow devices to trade", buttons "Save changes", "Advanced", "Discard", "Use local,docker_gateway", link "Connected devices", labels "Trusted proxies" and "Client IP header", status line `data-testid="device-sign-in-status"`, badge words "Off" and "Not ready" (`DeviceSignIn.test.tsx:64-229`). Diagnostics: the "Web server" panel title, its label cells, and the notes box `role="note"` inside that panel (`Diagnostics.test.tsx:117-128`). Remote MCP: hosts "claude.ai" and "chatgpt.com" as text, the unknown-address warning as `role="alert"`, the button "Approve" (`RemoteMcp.test.tsx:96-131`).
3. **Words.** Copy every label verbatim, Title Case included ("Add Entry", "Holiday Calendar", "Check Timings for Date", "Latency & Connectivity Probes"). Server text (success toasts that print `response.message`, web server notes, refusals, probe names and details, error log lines) is data and is drawn as the server sends it. Em dashes in source copy are drawn verbatim and listed as findings (open question 12).
4. **Numbers and codes.** Quantities, dates, times, versions, sizes, latencies, client ids, URLs, keys, tool names, scopes and exchange codes are mono. Exchange codes are neutral mono tags. Freeze quantities use Indian grouping per spec rule 5 ("1,50,000"); the source prints `toLocaleString()` in the browser's locale (open question 7). Missing values print "—" or "-" today (Diagnostics, Remote MCP and Holidays); the spec says "--" (open question 13).
5. **Colour.** The source paints ten hub tiles in ten hues, exchanges in eight hues on Timings (`MarketTimings.tsx:115-127`), the mode banner emerald or amber, KPI numbers amber and emerald, and uses red badges for "Trading Holiday", "revoked" and audit errors. In v3 those hues are profit, loss, buy and sell, so map them as in 0.4. Destructive actions use the loss colour; nothing else does.
6. **One way back.** Replace the three back affordances with the shell breadcrumb "Admin". If Ca6A does not get a breadcrumb, draw one ghost Button 28 `arrow-left` "Back" at the start of every sub-page band (the word the three newer pages already use) and give it the accessible name "Back".
7. **One primary per page.** /admin: none (tiles are links). Freeze: Add Entry. Holidays: Add Holiday. Timings: none (Check is secondary; edits are in-row). Diagnostics: Download .md (the docs' instruction, `openalgo-docs/getting-started/gthread-migration.md:170`). Remote MCP: Save changes. Device sign-in: Save changes.
8. **Nothing hover-only.** Today the hub's arrow appears on hover only (`AdminIndex.tsx:170`), and every in-row action on Freeze, Holidays and Timings is an icon with a `title` tooltip. In v3 the hub arrow is always drawn, and on touch the icon actions are 44 targets with their existing `aria-label`s.
9. **Analyzer.** The pages have no in-page mode cue except Diagnostics; the shell's tape, plate and dashed hairlines carry it. The Diagnostics mode readout follows the board's look (section 5.6).

### 0.4 Status, buttons and tones (one mapping for every route)

| Source | Where | v3 |
| --- | --- | --- |
| 40px tile in one of ten hues with a white icon (`AdminIndex.tsx:154-158`) | hub | neutral 28 x 28 `raised` tile, radius 6, Icon 16 in `text2` (the `ToolTile` of `options-a.md` 1.6, with the source's glyph instead of initials) |
| Badge secondary "{count} {countLabel}" | hub, first three tiles | `Tag` (CaT) neutral soft mono: "215 entries" |
| Exchange code: plain text (Freeze), outline badges (Holidays), white text on eight hues (Timings), outline badge (special-session rows) | Freeze, Holidays, Timings | Tag neutral soft mono; the Closed Exchanges list uses Tag neutral outline mono (it is a list of facts, not a status) |
| "Trading Holiday" destructive badge | Holidays | Tag neutral soft, sans (a closed market is not a loss) |
| "Settlement Holiday" secondary | Holidays | Tag neutral outline, sans |
| "Special Session" purple badge | Holidays | Tag info soft, sans (the one day the market opens outside its hours) |
| Mode banner emerald (LIVE, UNKNOWN) or amber (ANALYZE) | Diagnostics | local mode readout: neutral surface on Live boards; on Analyzer boards the ModePlate's treatment (dashed accent outline on `accentSoft`). No emerald, no amber |
| "Yes" / "No", italic "not set" (`Diagnostics.tsx:49-68`) | Diagnostics KV | ink text for values; "not set" in `text3`, regular (the type scale has no italic) |
| "{KEY}: set" default badge / "{KEY}: not set" secondary | Diagnostics secrets | Tag neutral soft mono / Tag neutral outline mono in `text3` |
| "{key}: yes" default / "{key}: NO — using default" destructive | Diagnostics strength | Tag neutral soft mono / Tag loss soft mono (a security fault the trader must fix) |
| "present" default / "missing" secondary | Diagnostics databases | `StatusPill` (CaV) tone `done` / tone `off` |
| CheckCircle2 emerald / XCircle red | Diagnostics probes | Icon 16 `circle-check` in profit / `circle-x` in loss, with aria "Passed" and "Failed" (new accessible names; open question 26) |
| Level badge: ERROR and CRITICAL destructive, others secondary | Diagnostics errors | Tag loss soft mono for ERROR and CRITICAL; Tag neutral soft mono for WARNING, INFO and "?" |
| "×{count}", "Total: n", "Last 24h: n", "{LEVEL}: n" | Diagnostics errors | Tag neutral outline mono ("×5"); Tag neutral soft mono for the stat tags |
| Grouped / Recent toggle (primary fill, `Diagnostics.tsx:563-579`) | Diagnostics | `Segmented` (Ca1I) size 28, mono false |
| "Currently enabled" default / "Currently disabled" secondary | Remote MCP | StatusPill plate, tone `done` / tone `off` |
| Client "pending" secondary | Remote MCP | StatusPill shape with a warning dot, label "pending" (CaV has no warning tone: draw locally, as `python.md` did for "Paused") |
| Client "approved" default | Remote MCP | StatusPill tone `done` |
| Client "revoked" destructive | Remote MCP | StatusPill tone `off` (a past state, not a failure) |
| "public client" outline | Remote MCP | Tag neutral outline, sans |
| KPI numbers amber / emerald / muted (`RemoteMcp.tsx:608-630`) | Remote MCP | `Stat` (Ca26) tone `text` (counts are not money); a warning dot before "Pending" when it is above 0 |
| Audit outcome "success" default / others destructive | Remote MCP | StatusPill `done` / `failed` |
| Audit scope outline badge | Remote MCP | Tag neutral outline mono |
| "Kill switch" destructive small | Remote MCP band | `Button` (CaS) `danger` 32, Icon `triangle-alert` |
| "Approve" default small | Remote MCP client | Button `secondary` 28, Icon `circle-check` (Save changes is the page's primary) |
| "Revoke" outline small | Remote MCP client | Button `danger-outline` 28, Icon `ban` |
| "Revoke client", "Revoke all MCP tokens" destructive | Remote MCP dialogs | Button `danger` |
| Restart banner (default alert, amber border) | Remote MCP | `InlineAlert` (Ca14) tone warning |
| "Remote MCP is currently disabled" (default alert) | Remote MCP | InlineAlert tone neutral |
| "Not the address of a known AI app" (warning alert) | Remote MCP | InlineAlert tone warning (keeps `role="alert"`) |
| Badge On default / Off secondary / Not ready destructive | Device sign-in | StatusPill plate `done` "On" / `off` "Off" / `failed` "Not ready" |
| Status line "Not ready: ..." in destructive text | Device sign-in | the same line in `loss` |
| Docker gateway warning alert | Device sign-in | InlineAlert warning with Button `outline` 28 "Use local,docker_gateway" |
| Load error and refusal (destructive alerts) | Device sign-in | InlineAlert tone loss |
| Red trash icons | Freeze, Holidays | `IconButton` (Ca1D) 24 `trash-2`, glyph in loss |
| AlertDialog "Delete" action in the default (primary) style (`FreezeQty.tsx:514`, `Holidays.tsx:619`) | Freeze, Holidays | Button `danger` (open question 6) |
| Inline Save (floppy) and X icons | Freeze, Timings | IconButton 24 `save` and `x` |
| Pencil icons | Freeze, Timings | IconButton 24 `pencil` |

Icon CaB holds 239 curated names; three glyphs these pages need are missing: `snowflake` (Freeze tile), `monitor-smartphone` (Device sign-in tile) and `ban` (Revoke). All three exist in `icons/lucide-all-icon-nodes.json`; add them to CaB (gap A1 in section 8).

### 0.5 What a designer must not miss

1. **Crypto: no crypto row, but CRYPTO is on the boards.** No admin page, `api/admin.ts`, `types/admin.ts` or `openalgo/blueprints/admin.py` reads the broker's market (no `isCrypto`, no `broker_type`). The first assessment ("none") is right about boards and wrong about content: the market calendar always carries nine exchanges, CRYPTO included (`openalgo/database/market_calendar_db.py`, `SUPPORTED_EXCHANGES`), for every broker. So: Market Timings shows a "CRYPTO 00:00 23:59" row in Default Timings and in Today's Timings, and a weekend lookup returns CRYPTO alone; Holidays offers CRYPTO as the ninth Closed Exchanges checkbox and in the special-session exchange list. Freeze Qty offers only NFO, BFO, CDS and MCX (`FreezeQty.tsx:45`). Draw these rows on the ordinary boards; draw no "Crypto broker" row (section 4.4, 3.4).
2. **Diagnostics follows the board's mode.** The Live boards read "LIVE" with "Live mode — orders are routed to the real broker account."; the Analyzer boards read "ANALYZE" with "Sandbox mode — orders use sandbox capital and never reach the broker." (`Diagnostics.tsx:284-285`). Do not draw LIVE on an Analyzer board.
3. **Remote MCP has two page shapes.** With the service disabled, everything under the settings panel (KPIs, clients, audit) and the Kill switch are not rendered (`RemoteMcp.tsx:410`, `:605`); only the disabled notice shows. "Currently enabled" reports the running service, not the switches: after Save the badge stays as it was and the restart banner appears until the service restarts.
4. **The unknown-address warning does not block.** It shows only on pending clients whose redirect host is not a known AI app, and Approve stays enabled under it (`RemoteMcp.tsx:166-176`).
5. **Device sign-in defaults differ.** Device sign-in is off by default and "Allow devices to trade" is on by default (defaults `enabled: false`, `write_enabled: true`). Advanced is collapsed, and opens by itself when the save is refused for a field in it (`DeviceSignIn.tsx:166-168`). The status line has three forms; the device count phrase shows only when On.
6. **Holiday dialog has three shapes by type.** Trading Holiday shows the Closed Exchanges grid (nine checkboxes); Settlement Holiday shows no exchange section; Special Session shows the exchange-with-timings rows (`Holidays.tsx:487-594`). The default is Trading Holiday.
7. **Edits are in-row.** Freeze Qty and Default Timings edit one row at a time in place (number or two time inputs plus Save and Cancel icons). Do not draw an edit dialog.
8. **Hub counts are partial.** Only the first three tiles carry a count; the freeze and holiday counts vanish silently if the stats call fails (`AdminIndex.tsx:31`), while "7 exchanges" is hard-coded (`:64`) and always shows. The calendar has nine exchanges (open question 4).
9. **Kill switch and Delete are the only solid danger buttons**; Revoke is danger-outline. The loss colour appears on nothing else except failed probes, ERROR and CRITICAL tags, failed audit outcomes, "NO — using default" and "Not ready".
10. **Protocol words are the source's.** "OAuth", "JWT", "jti", "SHA-256", "refresh token", "OAuth dance", "public client" appear in Remote MCP copy. They break the trader-message rule but are copy: draw verbatim, flagged (open question 14).

### 0.6 Shared sample context

Session 17 Dec 2026 (a Thursday, a trading day), 14:35 IST. User "trader", avatar initial T. Broker `zerodha`. OpenAlgo 2.0.4.2, SDK 2.4.1. No real names, emails, keys, IPs or account numbers anywhere: addresses use the documentation range (192.0.2.x), hosts use `example.com` or the two AI hosts the tests use (claude.ai, chatgpt.com), the loopback 127.0.0.1 is the shipped default. Missing values print as the source prints them.

---

## 1. /admin (`AdminIndex.tsx`)

### 1.1 Who comes here and what they come to do

The trader who runs this OpenAlgo, usually when something needs setting up or has gone wrong: a freeze limit changed, a holiday was announced, a connector is waiting for approval, support asked for a diagnostics report. It is a launch pad to ten tools, four of which live outside Admin (Security, Traffic, Latency dashboards and Agent Config). Visits are rare and purposeful, so every destination must be visible at once with what it does.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | All ten tiles with title, description and count; the About panel | nothing hidden |
| 1024 x 768 | All ten tiles | About panel may start below the fold |
| 390 x 844 | The first five tiles (Freeze Quantity to Latency Dashboard) | the rest of the list and About |

### 1.3 Inventory

Header (`:137-145`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:138-141` | Settings icon, "Admin Dashboard" |
| Sub line | `:142-144` | "Manage system settings, market data, and configurations" |

Tiles (`:40-124`, rendered `:148-179`), in this order. Each is a link card: icon tile, count badge (only when `count` is defined, `:159-163`), title with an ArrowRight that fades in on hover (`:168-171`), description, footer "Click to manage {title.toLowerCase()}" (`:173`).

| # | Title | Description (verbatim) | Icon | Route | Count badge | Footer |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Freeze Quantity | Manage F&O freeze quantity limits for order splitting | Snowflake | /admin/freeze | "{freeze_count} entries" | Click to manage freeze quantity |
| 2 | Market Holidays | View and manage market holidays for all exchanges | Calendar | /admin/holidays | "{holiday_count} holidays" | Click to manage market holidays |
| 3 | Market Timings | Configure trading session timings for each exchange | Clock | /admin/timings | "7 exchanges" (hard-coded, `:64`) | Click to manage market timings |
| 4 | Security Dashboard | Monitor IP bans, API abuse, and security threats | Shield | /logs/security | none | Click to manage security dashboard |
| 5 | Traffic Dashboard | Monitor HTTP traffic and API request logs | Activity | /logs/traffic | none | Click to manage traffic dashboard |
| 6 | Latency Dashboard | Monitor order execution and API latency | Zap | /logs/latency | none | Click to manage latency dashboard |
| 7 | Diagnostics | System info, errors, latency probes, and downloadable report for support | Gauge | /admin/diagnostics | none | Click to manage diagnostics |
| 8 | Agent Config | LLM providers and models, API keys, trading switch, and web search | Bot | /agent/config | none | Click to manage agent config |
| 9 | Remote MCP | Approve OAuth clients, browse tool-call audit log, kill switch | Globe | /admin/remote-mcp | none | Click to manage remote mcp |
| 10 | Device sign-in | Turn sign-in with a code on or off for the mobile and TV apps, and trading | MonitorSmartphone | /admin/device-sign-in | none | Click to manage device sign-in |

The `countLabel` values of tiles 4 to 10 ("monitoring", "troubleshoot", "models and keys", "AI clients", "mobile and TV") are never shown, because those tiles have no `count`. Do not draw them.

About panel (`:182-205`)

| Item | Exact text |
| --- | --- |
| Title | "About Admin Settings" |
| Paragraph | "The admin dashboard provides tools to manage critical system configurations:" |
| Bullet 1 | "**Freeze Quantity:** Set maximum order quantities for F&O instruments. Orders exceeding these limits will be automatically split." |
| Bullet 2 | "**Market Holidays:** Maintain the holiday calendar for all supported exchanges (NSE, BSE, NFO, BFO, MCX, CDS, BCD)." |
| Bullet 3 | "**Market Timings:** Configure trading session timings for each exchange, including special sessions like Muhurat trading." |

States

| State | Source | What shows |
| --- | --- | --- |
| Loading | `:126-132` | a spinner ring replaces the page until the stats call returns |
| Stats failed | `:31` | swallowed; tiles 1 and 2 lose their badge, tile 3 keeps "7 exchanges" |
| Empty, error | none | the tiles are static |

Data: `adminApi.getStats()` once on mount; `freeze_count` and `holiday_count` (all years) from `/admin/api/stats`. Nothing live.

### 1.4 Markets

No branch. The hub's words are market-neutral except the Indian specifics in copy: "F&O" (tile 1 and About), the seven Indian codes in About bullet 2 and "Muhurat trading" in bullet 3. They are copy and stay. On a crypto broker the same hub shows (Freeze Quantity and Market Holidays still apply to the calendar, not to the broker). No crypto row.

### 1.5 Today's layout and what is wrong for a trader

- Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` (`:148`): one tile per row below 768, two to 1023, three from 1024. At 1440 the ten tiles take four rows of about 190, so tile 10 and About sit below the fold.
- Ten unrelated hues on the tiles carry no meaning and compete with money colours.
- The arrow and the hover shadow are the only affordance; on touch there is none beyond the card.
- "7 exchanges" contradicts the nine-row timings table a click away.
- The loading spinner replaces the page although nine of ten tiles need no data.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. `PageHeader` (Ca2S) default size, padding 16, title "Admin Dashboard", sub "Manage system settings, market data, and configurations", no actions: 84 (the Tools hub pattern, `options-a.md` 1.6).
2. Tiles: 5 columns x 2 rows, tiled on hairlines (no gaps, no shadows), each 240 x 172, padding 16, drawn locally as `ToolTile` (no library link tile exists):
   - Row 1: icon tile 28 x 28 `raised`, radius 6, Icon 16 `text2` at left; count Tag (0.4) at right when present.
   - Row 2 (12 below): title 14 / 600 ink, Icon `arrow-right` 16 `text3` at the far right, always drawn.
   - Row 3 (4 below): description 12 / 16 `text2`, up to 3 lines at 208.
   - Footer pinned to the tile bottom: "Click to manage {title.toLowerCase()}" 12 `text3`.
   - Hover (one board, on "Diagnostics"): `raised` ground, arrow in ink.
   - Source order kept. Icons: `snowflake`, `calendar`, `clock`, `shield`, `activity`, `zap`, `gauge`, `bot`, `globe`, `monitor-smartphone`.
3. About panel: `SectionPanel` (Ca29) header 40, title "About Admin Settings", padding 16; paragraph 14 / 20 `text2`; three bullets 14 / 20 with the lead words in 14 / 600 ink. 172 high.

Fold: 84 + 344 + 172 = 600. Everything is above the fold, with 224 to spare (no padding added to fill it).

Tablet landscape 1024 x 768 (body 968 x 692): PageHeader padding 12 (76). Tiles keep 5 columns x 2 rows, about 194 x 188 (descriptions run to 4 lines, footers to 2). About below: 76 + 376 + 188 = 640, all above the fold. Tablet portrait 768 x 1024 (body 712): 2 columns x 5 rows, 356 x 140; About below the fifth row, partly under the fold.

Phone 390 x 844 (body 644): PageHeader padding 12 with the sub line only (the title is in PhoneTopBar; as `options-a.md` 1.6, keep the sub as a 12 `text2` line, 40). Then one tile per row, full width, tiled on hairlines: 12 padding, icon tile 28 + title 14 / 600 + count Tag + arrow on row 1, description 12 / 16 `text2` (2 to 3 lines), footer 12 `text3`. Rows 96 to 112; five above the fold. The whole row is the target.

Loading: the tiles and About drawn as loaded, with a `Skeleton` (Ca10) 64 x 20 where the first two count Tags go (the other eight tiles need no data). No full-page spinner.

### 1.7 Sample data

Count Tags: "215 entries" (214 seeded NFO rows plus one BFO row the trader added, section 2.7), "31 holidays" (14 in 2025 plus 17 in 2026), "7 exchanges". Tiles 4 to 10 have no Tag. The ten titles, descriptions and footers verbatim from 1.3.

---

## 2. /admin/freeze (`FreezeQty.tsx`)

### 2.1 Who comes here and what they come to do

A trader whose orders in F&O exceed the exchange's per-order freeze limit, so OpenAlgo splits them. They come when the exchange revises limits (a circular, usually monthly), to look up one symbol's limit, fix one value, or bulk-load the exchange's CSV. Accuracy matters: a wrong limit means rejected orders or needless splitting.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Add Entry, Upload CSV, search, about 20 rows with Exchange, Symbol, Freeze Qty and row actions | the three counts (summary strip at the foot) |
| 1024 x 768 | Same; about 15 rows | same |
| 390 x 844 | Add Entry, Upload CSV, search, about 9 rows | counts on one line |

### 2.3 Inventory

Header (`:225-250`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back | `:227-229` | ArrowLeft link to /admin, no accessible name |
| Title | `:230-233` | Snowflake icon, "Freeze Quantities" |
| Sub line | `:235-237` | "Manage F&O freeze quantity limits for automatic order splitting" |
| Upload CSV | `:241-244` | outline, Upload icon, "Upload CSV", opens the upload dialog |
| Add Entry | `:245-248` | primary, Plus icon, "Add Entry", opens the add dialog |

Stats (`:253-276`), three centred cards

| Label | Value |
| --- | --- |
| "Total Symbols" (`:257`) | all entries |
| "NFO Symbols" (`:265`) | entries with exchange NFO |
| "Other Exchanges" (`:273`) | the rest |

List card "Freeze Quantity List" (`:279-393`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:281` | "Freeze Quantity List" |
| Description | `:282` | "{filteredData.length} entries total" (counts the filtered rows) |
| Search | `:287-293` | max-w-sm, Search icon, placeholder "Search by symbol or exchange..."; filters on symbol or exchange in the browser |
| Columns | `:303-306` | "Exchange" (font-medium), "Symbol", "Freeze Qty" (`toLocaleString()`, left-aligned), "Actions" (w-[100px]) |
| Row actions | `:363-383` | ghost icon Pencil, title "Edit freeze quantity", aria "Edit freeze quantity for {symbol}"; ghost icon Trash2 in red, title "Delete entry", aria "Delete freeze quantity for {symbol}" |
| Inline edit | `:326-356` | number input w-24 h-8, min 1, aria "Freeze quantity for {symbol}"; Save icon, title "Save changes", aria "Save freeze quantity for {symbol}"; X icon, title "Cancel editing", aria "Cancel editing {symbol}" |
| Empty | `:313-316` | "No matching entries found" while searching, else "No freeze quantities configured" |

Rows are ordered by symbol (`openalgo/blueprints/admin.py:143`).

Dialogs

| Dialog | Source | Contents |
| --- | --- | --- |
| Add | `:396-451` | title "Add Freeze Quantity"; description "Add a new freeze quantity entry for an F&O symbol."; "Exchange" select (NFO, BFO, CDS, MCX; default NFO); "Symbol" input, placeholder "e.g., NIFTY, RELIANCE" (sent uppercased); "Freeze Quantity" number input, placeholder "e.g., 1800", min 1; footer "Cancel" (outline), "Add Entry" / "Adding...". Close icon present |
| Upload | `:454-500` | title "Upload Freeze Quantities CSV"; description "Upload a CSV file to bulk update freeze quantities. This will replace existing entries for the selected exchange."; "Exchange" select; "CSV File" native file input accepting .csv; helper "CSV should have columns: SYMBOL, VOL_FRZ_QTY (or FRZ_QTY)"; footer "Cancel", "Upload" / "Uploading..." (disabled with no file) |
| Delete (AlertDialog) | `:503-519` | title "Delete Entry?"; body "Are you sure you want to delete the freeze quantity for {symbol} ({exchange})? This action cannot be undone."; "Cancel", "Delete" / "Deleting..." (default button style). No close icon |

Toasts (category `admin`)

| When | Success | Failure |
| --- | --- | --- |
| Load | | "Failed to load freeze quantities" (`:98`) |
| Add | server message, else "Entry added successfully" (`:119`); server: "Added freeze qty for {symbol}: {qty}" | "Please fill in all fields" (`:106`); server message, else "Failed to add entry" (`:124`, `:128`); server: "{symbol} already exists for {exchange}" |
| Edit | server message, else "Entry updated successfully" (`:152`); server: "Updated freeze qty for {symbol}: {qty}" | "Please enter a freeze quantity" (`:141`); "Failed to update entry" (`:156`, `:160`) |
| Delete | server message, else "Entry deleted successfully" (`:174`); server: "Deleted freeze qty for {symbol}" | "Failed to delete entry" (`:178`, `:182`) |
| Upload | server message, else "CSV uploaded successfully" (`:199`); server: "Successfully loaded {count} freeze quantities for {exchange}" | "Please select a CSV file" (`:190`); "Failed to upload CSV" (`:204`, `:208`); server: "Please upload a CSV file", "No file selected", "Error loading CSV file" |

States: loading spinner replaces the page (`:215-219`); empty and no-match texts above; a failed load shows the toast and the empty text.

### 2.4 Markets

Freeze quantities are an Indian F&O concept. The exchange list is fixed to NFO, BFO, CDS and MCX (`:45`); CRYPTO is not offered. Nothing on the page reads the broker. On a crypto broker the page is the same and simply unused. No crypto row.

### 2.5 Today's layout and what is wrong for a trader

- Header row does not wrap (recon): at 390 the two buttons push the title.
- Stats `md:grid-cols-3` take about 100 at the top for three counts a trader rarely needs; at 1440 the first table row starts near y 380, so about 13 of 215 rows are visible.
- Freeze Qty is left-aligned prose text: numbers do not line up.
- The search is capped at 384 inside a 1248 card; the table is four narrow columns across a wide card.
- Every row action is an unlabelled icon; Delete is a red icon next to a grey one with no other guard than the dialog, and the dialog's Delete is styled as an ordinary primary.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), on the blotter template (`PageTemplatesSheet` Ca4G part blotter):

1. **Page band 56** (local, as `python.md` 1.6: surface, bottom hairline, 16 padding): sub line "Manage F&O freeze quantity limits for automatic order splitting" (14 `text2`) at left; at right Upload CSV (Button outline 32, `upload`) and Add Entry (primary 32, `plus`).
2. **List panel**: `SectionPanel` header 40, title "Freeze Quantity List", meta "215 entries total" (mono count), actions slot: `Input` (Ca1E) kind search, size 28, width 280, placeholder "Search by symbol or exchange...".
3. **Table**: `DataTable` (Ca2Z) density 32, inset 16. Columns: "Exchange" 96 (kind tag: Tag neutral soft mono), "Symbol" 280 (kind code, mono 14 / 500), "Freeze Qty" 160 (kind number, right-aligned, mono, Indian grouping), actions flexible and left-aligned so the icons sit beside the number: IconButton 24 `pencil` (aria "Edit freeze quantity for {symbol}") and IconButton 24 `trash-2` in loss (aria "Delete freeze quantity for {symbol}"). The source header "Actions" is kept as the header label.
4. **Summary strip 40** at the foot (the template's strip; hairline cells, micro label `text3` plus mono 14 value): "Total Symbols" 215, "NFO Symbols" 214, "Other Exchanges" 1.

Fold: 56 + 40 + 32 (header) + 40 (strip) = 168, leaving 656: 20 rows of 32 above the fold.

Edit row: the Freeze Qty cell becomes Input kind number size 28, width 112, right-aligned mono, value "1800", state focus; the actions cell shows IconButton 24 `save` (aria "Save freeze quantity for {symbol}") and IconButton 24 `x` (aria "Cancel editing {symbol}"). Row ground `raised`.

Dialogs (`Dialog` Ca15 on a scrim in the shell's `overlay` slot):

- Add: width 400, closable. Body: description 14 / 20 `text2`; `Field` (Ca1O) labelStyle calm "Exchange" holding SelectTrigger 32 "NFO" (Radix select: its open list may be drawn as `Menu` Ca1H); Field "Symbol" with Input placeholder "e.g., NIFTY, RELIANCE"; Field "Freeze Quantity" with Input kind number, placeholder "e.g., 1800". Footer "Cancel" (outline 32), "Add Entry" (primary 32; loading state "Adding...").
- Upload: width 400, closable. Description; Field "Exchange" SelectTrigger "NFO"; Field "CSV File" holding the native file input drawn as Button outline 32 "Choose file" plus the file name in mono 12 `text2` ("NFO_freeze_dec2026.csv"; the browser draws its own words, note it on the board), hint "CSV should have columns: SYMBOL, VOL_FRZ_QTY (or FRZ_QTY)". Footer "Cancel", "Upload" (primary; disabled with no file; "Uploading...").
- Delete: width 400, `closable: false`, title "Delete Entry?", body text, footer "Cancel" (outline) and "Delete" (danger; "Deleting...").

Toasts: `Toast` (Ca13) at the top right under the top bar, kind success or error, the title being the toast text.

Loading: band and panel header drawn, table header drawn, 10 skeleton rows of 32, strip cells with skeleton values. Empty: `EmptyState` (Ca17) under the table header, icon `inbox`, title "No freeze quantities configured", no helper, no action (the band has Add Entry). No match: EmptyState icon `search`, title "No matching entries found".

Tablet landscape 1024 x 768 (body 968 x 692): same stack, padding 12, band actions 36. Table at 944: Exchange 88, Symbol 240, Freeze Qty 144, actions flexible. 15 rows above the fold. Tablet portrait 768: same; 23 rows.

Phone 390 x 844 (body 644):

1. Band: sub line 12 / 16 `text2` (2 lines); a 44 row with Upload CSV (outline 44, labelled) and Add Entry (primary 44) splitting the width.
2. Search Input 44, full width, 12 padding.
3. Counts as one 40 line: "Total Symbols 215 · NFO Symbols 214 · Other Exchanges 1" rendered as three hairline cells (micro label over mono value), not a sentence.
4. List rows 52 on hairlines: Tag exchange and Symbol mono 14 / 500 at left; Freeze Qty mono 14 right-aligned; then IconButton 44 `pencil` and IconButton 44 `trash-2` (loss). Edit row: Input 44 replaces the number, with `save` and `x` IconButtons 44.
5. Dialogs stay centred `Dialog` 358 wide with 44 controls.

About 7 rows above the fold.

### 2.7 Sample data

Total Symbols 215, NFO Symbols 214, Other Exchanges 1. Rows in symbol order (the seed, `openalgo/data/qtyfreeze.csv`, plus one BFO row the trader added):

| Exchange | Symbol | Freeze Qty |
| --- | --- | --- |
| NFO | 360ONE | 20,000 |
| NFO | ABB | 5,000 |
| NFO | ABCAPITAL | 93,000 |
| NFO | ADANIENSOL | 27,000 |
| NFO | ADANIENT | 9,270 |
| NFO | ADANIGREEN | 24,000 |
| NFO | ADANIPORTS | 14,250 |
| NFO | ALKEM | 5,000 |
| NFO | AMBER | 3,000 |
| NFO | AMBUJACEM | 42,000 |
| NFO | ANGELONE | 10,000 |
| NFO | APLAPOLLO | 14,000 |
| NFO | APOLLOHOSP | 3,750 |
| NFO | ASHOKLEY | 1,50,000 |
| NFO | ASIANPAINT | 10,000 |
| NFO | ASTRAL | 17,000 |
| NFO | AUBANK | 30,000 |
| NFO | AUROPHARMA | 22,000 |
| NFO | AXISBANK | 18,750 |
| NFO | BAJAJ-AUTO | 3,000 |
| NFO | BAJAJFINSV | 12,500 |
| NFO | BAJFINANCE | 22,500 |

Search board, query "NIFTY", meta "6 entries total": BANKNIFTY 900, FINNIFTY 1,800, MIDCPNIFTY 2,800, NIFTY 1,800 (in edit, Input "1800"), NIFTYFPI 8,500, NIFTYNXT50 600. The BFO row is SENSEX 1,000 (shown on a search "SENSEX" or in the Delete dialog: "Are you sure you want to delete the freeze quantity for SENSEX (BFO)? This action cannot be undone."). Toast after an edit: "Updated freeze qty for NIFTY: 1800".

---

## 3. /admin/holidays (`Holidays.tsx`)

### 3.1 Who comes here and what they come to do

A trader who needs the platform to know when markets are shut, so schedules, square-off and charts behave. They come when the exchanges publish next year's calendar or announce an unscheduled closure (an election day) or the Muhurat session, to check, add or delete a day. The year's list must be readable at a glance with which exchanges close.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Add Holiday; the year stepper; all 17 rows of 2026 with date, day, description, type, closed exchanges, delete | the three counts (strip at the foot) |
| 1024 x 768 | Same; about 15 rows | the last rows |
| 390 x 844 | Add Holiday, year stepper, the first five holidays with date, description, type | closed-exchange tags may wrap; counts on one line |

### 3.3 Inventory

Header (`:286-305`): back arrow link (no accessible name); Calendar icon and "Market Holidays"; sub "Manage trading holidays for all supported exchanges"; primary "Add Holiday" with Plus.

Stats (`:308-331`): "Total Holidays ({year})", "Trading Holidays" (type TRADING_HOLIDAY), "Special Days" (every other type).

Card "Holiday Calendar" (`:334-440`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:337` | "Holiday Calendar" |
| Year stepper | `:338-375` | outline icon button ChevronLeft, title and aria "Previous year"; Select w-[120px] with the server's years; outline icon button ChevronRight, "Next year". Each arrow is disabled when the neighbouring year is not in the list |
| Description | `:377` | "{n} holidays in {year}" |
| Columns | `:386-391` | "Date" (font-medium, YYYY-MM-DD), "Day" (full weekday name), "Description", "Type" (badge), "Closed Exchanges" (wrapping outline badges, or "-"), "Actions" (w-[80px]) |
| Delete | `:422-430` | ghost icon Trash2 in red, title "Delete holiday", aria "Delete holiday {description}" |
| Empty | `:396-399` | "No holidays configured for {year}" |

Type badges (`:262-273`): "Trading Holiday" destructive, "Settlement Holiday" secondary, "Special Session" purple, anything else outline with the raw type.

Add dialog (`:443-605`), `max-w-md` (448), close icon present

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title, description | `:446-448` | "Add Holiday"; "Add a new market holiday entry." |
| Date | `:451-457` | "Date", native `type="date"` |
| Description | `:459-464` | "Description", placeholder "e.g., Republic Day" |
| Type | `:467-484` | "Holiday Type" select: "Trading Holiday" (default), "Settlement Holiday", "Special Session" |
| Trading Holiday only | `:487-517` | "Closed Exchanges" with a link button "Select All"; checkboxes in `grid-cols-4`, one per server exchange: NSE, BSE, NFO, BFO, MCX, BCD, CDS, NCO, CRYPTO (three rows: four, four, one) |
| Special Session only | `:519-594` | "Exchanges with Special Timings" with a link button "Add All"; helper "Set trading hours for each exchange during this special session (e.g., Muhurat Trading 18:00-19:15)"; select placeholder "Select exchange to add..."; each added row: outline badge with the code, time input w-[110px] (default 18:00, aria "Start time for {exchange}"), "to", time input (default 19:15, aria "End time for {exchange}"), red trash, title "Remove exchange", aria "Remove {exchange} from special session" |
| Settlement Holiday | | no exchange section |
| Footer | `:596-602` | "Cancel" (outline), "Add Holiday" / "Adding..." |

Delete AlertDialog (`:608-625`): title "Delete Holiday?"; body 'Are you sure you want to delete "{description}" on {date}? This action cannot be undone.'; "Cancel", "Delete" / "Deleting..." (default style).

Toasts (category `admin`)

| When | Success | Failure |
| --- | --- | --- |
| Load | | "Failed to load holidays" (`:101`; only for the newest request) |
| Add | server message, else "Holiday added successfully" (`:159`); server: "Added holiday: {description} on {date}" | "Please fill in date and description" (`:117`); "Please select at least one exchange to close" (`:122`); "Please add at least one exchange with timings" (`:128`); "Please enter start and end time for {exchange}" (`:134`); server message, else "Failed to add holiday" (`:170`, `:174`); server: "Special session requires at least one exchange with timings" |
| Delete | server message, else "Holiday deleted successfully" (`:188`); server: "Deleted holiday: {description}" | "Failed to delete holiday" (`:192`, `:196`) |

States: the loading spinner replaces the page on first load and on every year change (`:276-280`); the empty text per year.

Data: `/admin/api/holidays?year=`; years are every year in the table plus this year and next (2025, 2026, 2027; `openalgo/blueprints/admin.py:347-359`); exchanges are the server's nine (`:367`). The rows also carry `open_exchanges` (MCX evening sessions on many trading holidays, the Muhurat windows), which the table does not show.

### 3.4 Markets

No branch on the broker. CRYPTO is the ninth Closed Exchanges checkbox (third row, alone) and is offered in the special-session exchange select, for every broker. The seed never closes CRYPTO and never closes NCO. The words "Muhurat Trading" and "Republic Day" are Indian copy and stay. No crypto row; draw CRYPTO in the checkbox grid on the ordinary dialog board.

### 3.5 Today's layout and what is wrong for a trader

- Header does not wrap (recon). Stats take the top 100 for three counts.
- At 1440 the table starts near y 400; with wrapping badge rows, about 11 of 17 holidays show above the fold.
- "Trading Holiday" is a red destructive badge on 16 of 17 rows: the calendar reads as a list of errors.
- Closed exchanges render as up to seven outline badges per row that wrap at narrower widths, making row heights uneven.
- The year change blanks the page with a spinner.
- The dialog's special-session defaults and helper say 18:00 to 19:15, which the 2026 calendar no longer uses (section 9, item 4).

### 3.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56**: sub line "Manage trading holidays for all supported exchanges" at left; Add Holiday (primary 32, `plus`) at right.
2. **Calendar panel**: SectionPanel header 40, title "Holiday Calendar", meta "17 holidays in 2026", actions slot: IconButton 28 `chevron-left` (aria "Previous year"), SelectTrigger 28 width 96 mono "2026", IconButton 28 `chevron-right` (aria "Next year").
3. **Table**: DataTable density 36 (the closed-exchange tags are 20 high), inset 16. Columns: "Date" 112 (mono), "Day" 104, "Description" flexible (about 352), "Type" 160 (Tag, 0.4), "Closed Exchanges" 392 (Tags neutral outline mono on one line; "-" in `text3` when none), actions 48 (IconButton 24 `trash-2` in loss, aria "Delete holiday {description}"). Header "Actions" kept as the label.
4. **Summary strip 40** at the foot: "Total Holidays (2026)" 17, "Trading Holidays" 16, "Special Days" 1.

Fold: 56 + 40 + 32 + 40 = 168, leaving 656: 18 rows of 36. All 17 holidays of 2026 are above the fold.

Add dialog: `Dialog` width 448, closable. Fields with labelStyle calm: "Date" (Input, mono value "2026-12-31", native date picker not drawn), "Description" (Input, placeholder "e.g., Republic Day"), "Holiday Type" (SelectTrigger). Three boards:

- Trading Holiday: label row "Closed Exchanges" with Button `link` 24 "Select All" at right; nine `Checkbox` (Ca1L) items with mono labels in a 4-column grid: NSE BSE NFO BFO / MCX BCD CDS NCO / CRYPTO.
- Special Session: label row "Exchanges with Special Timings" with "Add All" link; helper 12 / 16 `text2` verbatim; SelectTrigger placeholder "Select exchange to add..."; rows 36: Tag mono, Input 28 width 104 mono "14:20", "to" 14 `text2`, Input 28 "15:30", IconButton 24 `trash-2` in loss (aria "Remove {exchange} from special session"). Draw two rows (NSE, NFO with 15:40) to show the shape; the defaults the dialog fills are 18:00 and 19:15, so a second board state "just added" shows "18:00" and "19:15" (verbatim behaviour).
- Settlement Holiday: the three fields only.

Footer "Cancel" (outline), "Add Holiday" (primary; "Adding...").

Delete: width 400, `closable: false`, title "Delete Holiday?", body with the description in quotes, "Cancel" and "Delete" (danger).

Year change: keep the panel header and table header; skeleton rows in the body while the year loads (no page blank). Empty year (2027): EmptyState icon `calendar`, title "No holidays configured for 2027", no action (the band has Add Holiday); meta "0 holidays in 2027"; the Next arrow disabled.

Tablet landscape 1024 x 768 (body 968 x 692): same stack. Table at 944: Date 104, Day 96, Description flexible, Type 152, Closed Exchanges 320 (tags may wrap to two lines on the seven-exchange rows; row 36 grows to 60), actions 48. About 14 rows above the fold. Tablet portrait 768: Day folds under Date as a second line (12 `text2`), Closed Exchanges wraps; about 16 rows.

Phone 390 x 844 (body 644):

1. Band: sub line; Add Holiday primary 44 full width.
2. Year row 44: IconButton 44 `chevron-left`, SelectTrigger 44 "2026" flexible, IconButton 44 `chevron-right`; meta "17 holidays in 2026" 12 `text2` under it.
3. Counts as three hairline cells, 40.
4. Holiday rows on hairlines, 12 padding: line 1 date mono 14 / 500 and day 12 `text2` at left, IconButton 44 `trash-2` at right; line 2 description 14; line 3 type Tag then closed-exchange Tags, wrapping. Rows 96 to 116; about 4 above the fold.
5. The Add dialog stays a centred `Dialog` 358 wide with a scrolling body; the checkbox grid becomes 3 columns (NSE BSE NFO / BFO MCX BCD / CDS NCO CRYPTO) with 44 targets.

### 3.7 Sample data (2026, from the seed)

Counts: Total Holidays (2026) 17, Trading Holidays 16, Special Days 1. Meta "17 holidays in 2026". "6" below means NSE, BSE, NFO, BFO, CDS, BCD; "7" adds MCX.

| Date | Day | Description | Type | Closed Exchanges |
| --- | --- | --- | --- | --- |
| 2026-01-15 | Thursday | Municipal Corporation Election - Maharashtra | Trading Holiday | 6 |
| 2026-01-26 | Monday | Republic Day | Trading Holiday | 7 |
| 2026-03-03 | Tuesday | Holi | Trading Holiday | 6 |
| 2026-03-26 | Thursday | Shri Ram Navami | Trading Holiday | 6 |
| 2026-03-31 | Tuesday | Shri Mahavir Jayanti | Trading Holiday | 6 |
| 2026-04-03 | Friday | Good Friday | Trading Holiday | 7 |
| 2026-04-14 | Tuesday | Dr. Baba Saheb Ambedkar Jayanti | Trading Holiday | 6 |
| 2026-05-01 | Friday | Maharashtra Day | Trading Holiday | 6 |
| 2026-05-28 | Thursday | Bakri Id | Trading Holiday | 6 |
| 2026-06-26 | Friday | Muharram | Trading Holiday | 6 |
| 2026-09-14 | Monday | Ganesh Chaturthi | Trading Holiday | 6 |
| 2026-10-02 | Friday | Mahatma Gandhi Jayanti | Trading Holiday | 7 |
| 2026-10-20 | Tuesday | Dussehra | Trading Holiday | 6 |
| 2026-11-08 | Sunday | Diwali Laxmi Pujan (Muhurat Trading) | Special Session | - |
| 2026-11-10 | Tuesday | Diwali Balipratipada | Trading Holiday | 6 |
| 2026-11-24 | Tuesday | Prakash Gurpurb Sri Guru Nanak Dev | Trading Holiday | 6 |
| 2026-12-25 | Friday | Christmas | Trading Holiday | 7 |

Draw the closed tags in the order the server sends them (NSE, BSE, NFO, BFO, CDS, BCD, then MCX). Delete dialog: 'Are you sure you want to delete "Christmas" on 2026-12-25? This action cannot be undone.' Add toast: "Added holiday: Christmas on 2026-12-25".

---

## 4. /admin/timings (`MarketTimings.tsx`)

### 4.1 Who comes here and what they come to do

A trader checking whether and when each exchange trades today or on a given date (a special session, an expiry), or correcting a default session window that schedules and square-off depend on. Most visits are reads; edits are rare and careful.

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Default Timings (nine rows with edit), Today's Timings (nine rows), Check Timings for Date with its result | About Market Timings may sit just above or at the fold |
| 1024 x 768 | The three panels | About below the fold |
| 390 x 844 | Today's Timings, then the date check | Default Timings and About below |

### 4.3 Inventory

Header (`:140-151`): back arrow link; Clock icon and "Market Timings"; sub "Configure trading session timings for each exchange". No actions.

Card "Default Timings" (`:155-251`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title, description | `:157-160` | "Default Timings"; "Configure the default trading session timings for each exchange" |
| Columns | `:167-170` | "Exchange" (coloured badge), "Start Time" (mono), "End Time" (mono), "Actions" (w-[80px]) |
| Edit | `:236-242` | ghost icon Pencil, title "Edit timing", aria "Edit timing for {exchange}" |
| Inline edit | `:183-232` | two time inputs w-28 h-8 (aria "Start time for {exchange}", "End time for {exchange}"); Save icon, title "Save changes", aria "Save timing changes for {exchange}"; X icon, title "Cancel editing", aria "Cancel editing {exchange}" |

Card "Today's Timings" (`:256-284`): description "Actual market timings for {today}" (YYYY-MM-DD); rows on a muted ground: coloured badge and mono "{start} - {end}"; empty "Markets are closed today (Weekend/Holiday)".

Card "Check Timings for Date" (`:287-336`): description "Look up market timings for a specific date"; native date input; Button "Check" with Search icon, "Checking...", disabled without a date; results under "Timings for {date}:" in the same row style; empty "Markets are closed on {date} (Weekend/Holiday)".

Card "About Market Timings" (`:341-379`), four headed lists in `md:grid-cols-2`

| Heading | Lines (verbatim) |
| --- | --- |
| "Equity Markets (NSE, BSE)" | "Pre-open session: 09:00 - 09:15"; "Normal market: 09:15 - 15:30"; "Closing auction for stocks with derivatives: 15:30 - 15:45"; "Post-close session: 15:50 - 16:00" |
| "F&O Markets (NFO, BFO)" | "Normal market: 09:15 - 15:45"; "Index futures and options stop at 15:30 on their expiry day" |
| "Currency Markets (CDS, BCD)" | "Normal market: 09:00 - 17:00"; "Extended hours compared to equity" |
| "Commodity Market (MCX)" | "Normal market: 09:00 - 23:55"; "Extended trading into late evening" |

Exchange colours (`:115-127`): NSE blue, BSE red, NFO green, BFO yellow, MCX purple, NCO emerald, CDS orange, BCD pink, anything else (CRYPTO) gray. Dropped in v3.

Toasts (category `admin`): "Failed to load market timings" (`:50`); "Please enter both start and end times" (`:64`); "Invalid time format. Use HH:MM" (`:71`); server message, else "Timing updated successfully" (`:83`), server "Updated timing for {exchange}: {start} - {end}"; "Failed to update timing" (`:87`, `:91`); "Please select a date" (`:99`); "Failed to check timings" (`:109`).

States: loading spinner replaces the page (`:130-134`). No error state beyond the toast.

### 4.4 Markets

No branch on the broker; CRYPTO is data on every board:

- Default Timings has nine rows ordered by code: BCD, BFO, BSE, CDS, CRYPTO, MCX, NCO, NFO, NSE. CRYPTO reads 00:00 to 23:59 and can be edited like any row.
- Today's Timings on a trading day lists all nine in calendar order (NSE, BSE, NFO, BFO, MCX, BCD, CDS, NCO, CRYPTO); on a weekend with no holiday it lists CRYPTO alone (`openalgo/database/market_calendar_db.py:749-765`). On a trading holiday it lists only the exchanges the holiday opens with timings (MCX evening), so CRYPTO and NCO drop out, and on a holiday that opens none it shows "Markets are closed today (Weekend/Holiday)" although CRYPTO trades (open question 20; the board draws what the server sends).
- WORDS-BY-MARKET says crypto hours read "Open 24/7; no holidays"; this page says "00:00 - 23:59" because that is the server's data. Keep it.

The About text names only Indian exchanges; it is copy. No crypto row. Draw one state board "Check Timings for Date, Saturday" (2026-12-19) showing the CRYPTO-only result.

### 4.5 Today's layout and what is wrong for a trader

- `grid-cols-1 lg:grid-cols-2` (`:153`): below 1024 the default table, today and the date check stack, so on a phone the "is it open today" answer sits under a nine-row edit table.
- Eight exchange hues (green NFO, red BSE, orange CDS) borrow money colours; CRYPTO alone is grey and looks disabled.
- Today's rows sit on muted pills with gaps, so nine rows take 400.
- About is two-column prose under everything, about 200 high.

### 4.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 56**: sub line "Configure trading session timings for each exchange". No actions (no page primary).
2. **Three panels of 400 on hairlines**, left to right:
   - "Default Timings": SectionPanel header 40; description line 12 / 16 `text2` (28 with padding); DataTable density 36 inset 16 at 368: "Exchange" 96 (Tag neutral soft mono), "Start Time" 104 (mono), "End Time" 104 (mono), actions 64 (IconButton 24 `pencil`, aria "Edit timing for {exchange}"; header "Actions"). 40 + 28 + 32 + 9 x 36 = 424.
   - "Today's Timings": SectionPanel header 40; description "Actual market timings for 2026-12-17"; rows 32 on hairlines: Tag at left, mono 14 "09:15 - 15:30" at right. 40 + 28 + 9 x 32 = 356.
   - "Check Timings for Date": SectionPanel header 40; description; a 32 row with Input (mono value "2026-11-08", flexible) and Button `secondary` 32 "Check" with `search` (loading "Checking...", disabled without a date); then "Timings for 2026-11-08:" 14 / 500 and the result rows in the Today's style. 40 + 28 + 48 + 28 + 8 x 32 = 400.
3. **About Market Timings**: SectionPanel header 40, padding 16, four columns of 292 (one per heading), heading 14 / 600 ink, lines 14 / 20 `text2` as a plain list. 40 + 16 + 20 + 8 + 4 x 20 + 16 = 180.

Fold: 56 + 424 + 180 = 660. Everything is above the fold.

Edit row (Default Timings): Start and End cells become Input 28 width 88 mono with the native time picker not drawn ("09:15", "15:30"); actions IconButton 24 `save` (aria "Save timing changes for {exchange}") and `x`. Row ground `raised`.

Closed results: a 14 `text2` line in the panel body, "Markets are closed today (Weekend/Holiday)" or "Markets are closed on 2026-12-25 (Weekend/Holiday)" (no EmptyState: it is an answer, not an empty list).

Loading: the three panel headers drawn, skeleton rows of 36 and 32. Toasts as on Freeze.

Tablet landscape 1024 x 768 (body 968 x 692): the three panels at 322 each (Default Timings columns 80, 80, 80, actions 40 at 298). About becomes 2 x 2 and starts at 480, partly below the fold. Tablet portrait 768: Default Timings 356 and Today's 356 side by side; Check full width below; About 2 x 2.

Phone 390 x 844 (body 644), reordered for the question a phone user asks (open question 9):

1. Band: sub line (2 lines).
2. "Today's Timings": nine rows of 40 (Tag and time), 44 header plus description: 44 + 32 + 360 = 436.
3. "Check Timings for Date": Input 44 full width, Button secondary 44 "Check" full width, results.
4. "Default Timings": rows 52: Tag, "09:15" and "15:30" mono, IconButton 44 `pencil`. Edit row: two Inputs 44 and `save` / `x` 44.
5. About: the four headed lists stacked.

### 4.7 Sample data

Default Timings (code order): BCD 09:00 17:00; BFO 09:15 15:45; BSE 09:15 15:30; CDS 09:00 17:00; CRYPTO 00:00 23:59; MCX 09:00 23:55; NCO 09:00 23:55; NFO 09:15 15:45; NSE 09:15 15:30.

Today's Timings, "Actual market timings for 2026-12-17" (calendar order): NSE 09:15 - 15:30, BSE 09:15 - 15:30, NFO 09:15 - 15:45, BFO 09:15 - 15:45, MCX 09:00 - 23:55, BCD 09:00 - 17:00, CDS 09:00 - 17:00, NCO 09:00 - 23:55, CRYPTO 00:00 - 23:59.

Check, 2026-11-08 (Muhurat, `MUHURAT_2026_SESSION`): NSE 14:20 - 15:30, BSE 14:20 - 15:30, NFO 14:20 - 15:40, BFO 14:20 - 15:40, CDS 14:20 - 15:30, BCD 14:20 - 15:30, MCX 14:20 - 15:30, NCO 14:20 - 15:30. Check, 2026-12-19 (Saturday): CRYPTO 00:00 - 23:59. Check, 2026-12-25: "Markets are closed on 2026-12-25 (Weekend/Holiday)". Edit toast: "Updated timing for MCX: 09:00 - 23:55".

---

## 5. /admin/diagnostics (`Diagnostics.tsx`, `webServerSummary.ts`)

### 5.1 Who comes here and what they come to do

A trader whose OpenAlgo misbehaves (orders hanging, no ticks, a broker not answering) and who either troubleshoots or is asked by the community to attach a report. They need four things fast: the report download, whether the probes pass, what errors were logged recently, and what the web server says needs doing (a restart window, a busy thread pool). System facts are for whoever reads the report.

### 5.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Download .md, Download .txt, Refresh; the trading mode; probes with Run checks; Web server with its notes; the error list with its filters | Host, Runtime, Hardware, Build, Time, Brokers, Configuration, Databases |
| 1024 x 768 | Same, the web server panel may be cut | same |
| 390 x 844 | Download .md; mode; probes with Run checks | errors, web server and everything else |

### 5.3 Inventory

Header (`:234-256`), wraps: ghost "Back" with ArrowLeft; Gauge icon and "Diagnostics"; outline small "Refresh" (RefreshCw; reloads everything with the full-page spinner), "Download .md" (Download), "Download .txt" (FileText). Downloads navigate to `/admin/api/system/report?format=md` or `txt`.

Mode banner (`:259-289`), only when the server sends a mode: micro label "Trading Mode"; the server label ("LIVE", "ANALYZE" or "UNKNOWN") at 24 bold; at right "Sandbox mode — orders use sandbox capital and never reach the broker." (Analyze) or "Live mode — orders are routed to the real broker account." (anything else, UNKNOWN included).

Help line (`:291-295`): "Use this page to troubleshoot issues. Click **Download .md** and attach it when asking for help on the OpenAlgo community — secrets and tokens are never included."

KV rows (`:49-68`): label muted at left, value at right; a missing value prints italic "not set"; booleans print "Yes" or "No". Sections (`:70`) are cards with a 16 icon and a title, optional description.

| Section | Source | Rows (labels verbatim) |
| --- | --- | --- |
| Host (Server icon) | `:299-321` | System; Release; Architecture; Platform; Distro ("{name} ({id} {version_id})"); In Docker; only when true: Raspberry Pi (model), Termux (Yes), Android (Yes) |
| Runtime (Cpu) | `:323-331` | Python; Implementation; Process uptime ("Less than a minute", "{m} min", "{h} h {m} min", "{d} d {h} h") |
| Web server | `:333-341`, `webServerSummary.ts` | description "How OpenAlgo serves requests and market data on this server."; notes box `role="note"`, aria "Web server notes" (amber, only with notes); rows when present: "Web server" (eventlet (the default), gthread, Development server, Not detected); "Web server in .env" (", not used by the development server" under dev); "gunicorn"; "Started by launcher"; "Request threads"; "Request threads busy" ("{busy} of {threads}"); "Requests waiting" ("None" or n); "Threads free" ("{idle} of {threads}") or "Threads not held by streams or browser sessions"; "Open streams"; "Browser sessions"; "Market data proxy" ("Separate process started by OpenAlgo", "Inside the OpenAlgo process", "Separate service (Docker or standalone mode)"); "Market data proxy status" ("Running" or "Stopped", with ", restarted N time(s) since OpenAlgo started"); "Broker connections" ("None opened yet" or "{n} open, {n} idle, up to {max}"); "Time to finish requests on stop" ("N seconds"); "Process threads" |
| Hardware (HardDrive) | `:343-374` | CPU count; CPU model; Memory total ("{n} MB"); Memory available ("{n} MB ({p}% used)"); Disk (log/) and Disk (db/) ("{free} GB free of {total} GB") |
| Build (Settings) | `:376-385` | OpenAlgo; OpenAlgo SDK; Git branch; Git commit; Frontend build |
| Time (Settings) | `:387-394` | Server time; Server timezone; IST time |
| Brokers (Network) | `:396-408` | Active broker; User logged in; Configured (comma-joined) |
| Configuration | `:413-463` | description "Sensitive values are shown only as set/not set."; two KV columns: Valid brokers, Log level, Log to file, Log directory, Flask debug, API rate limit / WebSocket host, WebSocket port, Max symbols/WS, Max WS connections; "Secrets (presence only)" badges "{KEY}: set" or "{KEY}: not set" for APP_KEY, API_KEY_PEPPER, BROKER_API_KEY, BROKER_API_SECRET, BROKER_API_KEY_MARKET, BROKER_API_SECRET_MARKET, REDIRECT_URL, "SMTP password (DB)", "Telegram bot token (DB)"; "Secret strength (random vs default placeholder)" badges "{key}: yes" or "{key}: NO — using default" for "APP_KEY randomized", "API_KEY_PEPPER randomized", "FERNET_SALT per-install" |
| Databases (Database) | `:466-494` | table "Name", "Status" ("present" / "missing"), "Size" ("{n} MB" or "—"), "Modified" (or "—"): openalgo, logs, latency, health, sandbox, historify |
| Latency & Connectivity Probes | `:496-543` | description "On-demand checks. No external HTTP calls — TCP-only probes to known endpoints."; "Last run: {ran_at}" or "Not run yet"; Button small "Run checks" (RefreshCw spins while running); table "Status" (w-12, icon), "Check", "Latency" ("{ms} ms" or "—"), "Detail"; before a run: 'Click "Run checks" to probe DB, loopback HTTP, WebSocket proxy, and active broker reachability.' |
| Errors | `:546-753` | description "Browse the tail of log/errors.jsonl, grouped by fingerprint or as a chronological list. Browser errors land here too."; badges "Total: n", "Last 24h: n", "Last 1h: n", then "{LEVEL}: n"; toggle "Grouped ({n})" / "Recent ({n})" (default Recent) |

Probe names and details (`openalgo/blueprints/admin.py`): "DB read (openalgo.db)" / "OK"; "Loopback HTTP" / "HTTP {status} (direct)"; "WebSocket proxy {host}:{port}" / "TCP connect OK"; "Broker reachability ({broker} → {host})" / "TCP/443 connect OK"; with no session "Broker reachability" / "No active broker session"; for a broker missing from the probe list "Broker reachability ({broker})" / "Probe host not in allowlist" (failed).

Errors, Recent view (`:658-750`): native select ("All levels", ERROR, CRITICAL, WARNING, INFO); Input "Search message or exception" (max 200 characters); outline small "Apply". Rows: chevron, level badge, timestamp mono ("YYYY-MM-DD HH:MM:SS", server local time), module mono, message (truncates). Expanded: "Logger:", "File:", "Request:" ("{method} {path}"), then the exception in a pre block. Grouped view (`:584-655`): chevron, outline "×{count}", level badge, module mono, message, "last: {last_seen}" (hidden below 768); expanded "Fingerprint:" (12 hex), "First seen:", "Logger:", and a pre block (max-h-80). Empty: "No errors recorded."

Toasts (category `admin`): "Failed to load diagnostics" (`:171`); "Failed to reload errors" (`:186`); "Diagnostics complete" / "Diagnostics failed" (`:196`, `:198`).

States: the full-page spinner on load and on Refresh (`:224-228`). No error state beyond the toast; sections print "not set" for missing fields.

### 5.4 Markets

No branch on the broker's market. Two data effects:

- On a crypto broker (`deltaexchange`) the broker probe fails with "Probe host not in allowlist", because the probe list holds Indian brokers only (`openalgo/blueprints/admin.py:1824-1842`). A crypto trader sees one red probe on every run (open question 21). Draw it on one state board, not as a crypto row.
- "IST time" is always printed, whatever the venue; it is a server fact and stays.

### 5.5 Today's layout and what is wrong for a trader

- Header row of four controls plus the title; the help sentence sits under a large coloured banner.
- Seven info cards in `lg:grid-cols-2` (`:297`), then Configuration, Databases, Probes and Errors stacked: at 1440 the probes start around y 1500 and the errors around y 1900, two screens below the report buttons.
- The mode banner is emerald or amber at 24 bold, the loudest thing on the page, though the shell already shows the mode. UNKNOWN reads "Live mode — orders are routed to the real broker account."
- Every Refresh blanks the page; error expansion only by clicking a row with no visible affordance beyond the chevron.

### 5.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824). A tall board (1440 x 1700) shows the whole page with the fold line at 900; the standard board shows the fold.

1. **Page band 64**: help sentence 14 / 20 `text2` at left (two lines at 776, "Download .md" in 14 / 600 ink); at right Refresh (Button outline 32, `refresh-cw`), Download .txt (outline 32, `file-text`), Download .md (primary 32, `download`).
2. **Mode strip 56**: micro label "Trading Mode" `text3` over the server label in mono 18 / 600 ink ("LIVE"); the sentence 14 `text2` right-aligned. Live boards: surface ground. Analyzer boards: "ANALYZE" with its sentence, dashed accent outline on `accentSoft` (the ModePlate's treatment). Not drawn when the server sends no mode.
3. **Two columns of 600 on a hairline** (704 high above the fold):
   - Left: "Latency & Connectivity Probes" SectionPanel header 40, meta "Last run: 2026-12-17 14:34:51", actions Button `secondary` 28 "Run checks" with `refresh-cw` (state loading while running); description line 28; DataTable density 32: "Status" 48 (Icon, 0.4), "Check" flexible, "Latency" 80 (mono, right), "Detail" 168. 40 + 28 + 32 + 4 x 32 = 228. Then "Web server" SectionPanel header 40, description line 28, notes box (InlineAlert warning, no title, keeps `role="note"` and aria "Web server notes"; only with notes), `KeyValueList` (Ca27) density 28, mono values. With the eight sample rows: 40 + 28 + 224 = 292 (plus 88 with a note). Left total 520 to 608.
   - Right: "Errors" SectionPanel header 40, title "Errors"; description line 28 (two lines, 44); stat Tags row 36; controls row 44: Segmented 28 "Grouped (4)" / "Recent (12)" at left; in Recent, SelectTrigger 28 width 128 "All levels" (native select), Input search 28 width 224, Button outline 28 "Apply" at right. Rows 32 (local, on the DataTable anatomy): Icon `chevron-right` 16, level Tag, timestamp mono 12 `text2`, module mono 12 `text3`, message 14 truncating. 17 rows above the fold.
4. **Below the fold, four columns of 300**: Host (KeyValueList density 28, 6 rows); Runtime over Time (3 + 3 rows); Hardware (6 rows); Build over Brokers (5 + 3 rows). SectionPanel headers 36. Icons in the headers are dropped (titles carry them).
5. **Then two columns of 600**: Configuration (KeyValueList columns 2 for the ten config rows; "Secrets (presence only)" micro label and wrapping Tags; "Secret strength (random vs default placeholder)" micro label and Tags) and Databases (DataTable density 32: "Name" mono, "Status" StatusPill, "Size" mono right, "Modified" mono `text2`).

Expanded error row: a block under the row on `raised`, 12 padding: "Logger:", "File:", "Request:" as label `text3` plus mono value lines, then the exception in mono 12 / 16 on `canvas`, max 320 high, scrolls. Expanded group: "Fingerprint:", "First seen:", "Logger:", then the pre block.

Probes before a run: the table area holds the source sentence 14 `text2` and meta "Not run yet".

Loading and Refresh: band and mode strip stay; panels show their headers with skeleton rows (no page blank). "Run checks" shows Button state loading only.

Tablet landscape 1024 x 768 (body 968 x 692): band 64 (help wraps to two lines at 588), mode strip 56, two columns of 484: probes use two-line rows (check name over detail 12 `text2`; columns Status 40, Check flexible, Latency 80); Errors at right with the controls on two rows (Segmented; then select, search, Apply). About 9 error rows above the fold. System panels in two columns below. Tablet portrait 768: one column: probes, web server, errors, then panels two-up.

Phone 390 x 844 (body 644):

1. Band: help sentence 12 / 16 (4 lines); a 44 row: IconButton 44 `refresh-cw` (aria "Refresh"), Download .txt (outline 44), Download .md (primary 44).
2. Mode strip 56 (label and sentence stacked).
3. Probes: header with "Run checks" 44; rows two lines (status icon, name; latency right; detail under).
4. Errors: Segmented 44 full width; Recent filters as two rows (select and Apply; search full width); rows two lines (level Tag, timestamp, module; message under).
5. Web server, Host, Runtime, Hardware, Build, Time, Brokers, Configuration, Databases as stacked KeyValueLists.

### 5.7 Sample data

Mode: "LIVE" (Live boards) or "ANALYZE" (Analyzer boards). Probes, "Last run: 2026-12-17 14:34:51":

| Status | Check | Latency | Detail |
| --- | --- | --- | --- |
| passed | DB read (openalgo.db) | 0.6 ms | OK |
| passed | Loopback HTTP | 3.8 ms | HTTP 200 (direct) |
| passed | WebSocket proxy 127.0.0.1:8765 | 0.3 ms | TCP connect OK |
| passed | Broker reachability (zerodha → api.kite.trade) | 14.2 ms | TCP/443 connect OK |

State board (crypto broker): "Broker reachability (deltaexchange)", "—", "Probe host not in allowlist", failed.

Web server (eventlet default): Web server "eventlet (the default)"; Web server in .env "eventlet (the default)"; gunicorn "25.0.0"; Market data proxy "Separate process started by OpenAlgo"; Market data proxy status "Running"; Broker connections "2 open, 1 idle, up to 100"; Time to finish requests on stop "30 seconds"; Process threads "23". Note board (server text, `openalgo/blueprints/admin.py:1351-1353`): "Your .env asks for the gthread web server, but OpenAlgo was started before that change. Restart OpenAlgo after 23:30 IST to apply it."

Host: System "Linux"; Release "6.8.0-49-generic"; Architecture "x86_64"; Platform "Linux-6.8.0-49-generic-x86_64-with-glibc2.39"; Distro "Ubuntu 24.04.3 LTS (ubuntu 24.04)"; In Docker "No". Runtime: Python "3.12.8"; Implementation "CPython"; Process uptime "5 h 20 min". Hardware: CPU count "4"; CPU model "Intel(R) Xeon(R) CPU @ 2.20GHz"; Memory total "7938 MB"; Memory available "3120 MB (60.7% used)"; Disk (log/) and Disk (db/) "41.2 GB free of 77.4 GB". Build: OpenAlgo "2.0.4.2"; OpenAlgo SDK "2.4.1"; Git branch "main"; Git commit "4f9c2a1d7e30"; Frontend build "2026-12-15 18:42:10". Time: Server time "2026-12-17 14:35:08"; Server timezone "IST"; IST time "2026-12-17 14:35:08 IST". Brokers: Active broker "zerodha"; User logged in "Yes"; Configured "zerodha".

Configuration: Valid brokers "zerodha"; Log level "INFO"; Log to file "No"; Log directory "log"; Flask debug "No"; API rate limit "100 per second"; WebSocket host "127.0.0.1"; WebSocket port "8765"; Max symbols/WS "1000"; Max WS connections "3". Secrets: all "set" except "BROKER_API_KEY_MARKET: not set", "BROKER_API_SECRET_MARKET: not set", "SMTP password (DB): not set", "Telegram bot token (DB): not set". Strength: "APP_KEY randomized: yes", "API_KEY_PEPPER randomized: yes", "FERNET_SALT per-install: yes" (one state board with "FERNET_SALT per-install: NO — using default").

Databases: openalgo present 2.41 MB 2026-12-17 14:34:02; logs present 18.6 MB 2026-12-17 14:35:05; latency present 0.84 MB; health present 1.2 MB; sandbox present 0.52 MB; historify present 64.3 MB (modified times on the same day).

Errors: "Total: 12", "Last 24h: 4", "Last 1h: 1", "ERROR: 9", "WARNING: 3". Recent (newest first):

| Level | Time | Module | Message |
| --- | --- | --- | --- |
| ERROR | 2026-12-17 14:21:07 | quotes_service | Error in broker_module.get_quotes: Read timed out. |
| WARNING | 2026-12-17 11:02:45 | audit | [device sign-in] settings.changed ip=192.0.2.10 by=trader changes=enabled |
| ERROR | 2026-12-17 09:16:12 | websocket_client | Error connecting to WebSocket: Connection refused |
| ERROR | 2026-12-16 15:31:40 | quotes_service | Error in broker_module.get_multiquotes: Read timed out. |

Expanded first row: Logger "services.quotes_service"; File "quotes_service.py:156"; Request "POST /api/v1/quotes"; exception three lines ending "httpx.ReadTimeout: Read timed out." Grouped (4): "×5" ERROR quotes_service "Error in broker_module.get_quotes: Read timed out." "last: 2026-12-17 14:21:07"; fingerprint "a3f9c27e1b04".

---

## 6. /admin/remote-mcp (`RemoteMcp.tsx`)

### 6.1 Who comes here and what they come to do

A trader who connects hosted AI assistants (Claude, ChatGPT) to their OpenAlgo. They come to approve a connector they just added, to check that it sends the sign-in back to the right address, to see what tools were called, to change whether connectors may place orders, or in an emergency to cut every connector off. A wrong approval hands over the account (the page says so), so the pending list and its warning must be unmissable.

### 6.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Kill switch; settings with the three switches and Save changes; Pending, Approved and Revoked counts; every pending client with its address and warning; approved clients | revoked clients and the audit log |
| 1024 x 768 | Kill switch; counts; pending clients; the settings switches | approved, revoked, audit |
| 390 x 844 | Kill switch; counts; the first pending client with Approve | settings, the rest |

### 6.3 Inventory

Header (`:395-421`), wraps: ghost "Back"; Globe icon and "Remote MCP"; outline small "Refresh" (reloads with the page spinner); when the service is enabled, destructive small "Kill switch" with AlertTriangle, title "Revoke every active refresh token".

Settings card (`:424-572`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:429-431` | Power icon, "Remote MCP settings" |
| Description | `:433-436` | "Toggle Remote MCP on or off and adjust its OAuth posture. Changes are written to `.env`; the openalgo service must be restarted before they take effect." |
| Badge | `:439-441` | "Currently enabled" (default) or "Currently disabled" (secondary); the running service |
| MCP URL box | `:445-465` | only with a public URL: micro "MCP URL"; the URL mono; outline small "Copy" (Copy icon); hint "Point your hosted AI client (claude.ai, chatgpt.com) at this URL." |
| Public HTTPS origin | `:468-484` | label "Public HTTPS origin"; input placeholder "https://yourdomain.com"; helper "Same as your OpenAlgo dashboard URL. Required when MCP is enabled. Used as the JWT issuer / audience claim — tokens are scoped to this exact origin." |
| Switch 1 | `:488-500` | "Remote MCP enabled"; "Master switch for the `/mcp` and `/oauth/*` endpoints. Local stdio MCP (Claude Desktop / Cursor) is unaffected." |
| Switch 2 | `:504-518` | "Auto-approve hosted clients" (checked means approval is off); "Off by default: each new connector waits below until you approve it, and reconnecting one you approved needs no second approval. When on, anyone can register a connector that sends the sign-in to their own site, and one click on Approve in a link they send you gives them your account." |
| Switch 3 | `:522-536` | "Allow order placement (write:orders)"; "Off by default: connectors can read quotes, holdings, positions and funds only, including ones allowed to trade before. When on, a connector you allowed to place orders on its consent screen can place, modify and cancel live orders." |
| Footer | `:540-569` | "Unsaved changes" or "No pending changes"; ghost "Discard" when dirty; small "Save changes" (Save icon, Loader2 while saving), disabled when clean or saving |

Restart banner (`:575-589`), when the saved settings differ from the running ones: title "Restart required to apply changes"; "Settings saved to `.env`. Run the following on your server to load them:"; pre "sudo systemctl restart openalgo"; "This banner clears automatically once the running service reflects the new values."

Disabled notice (`:592-602`): title "Remote MCP is currently disabled"; "Hosted AI clients can't reach `/mcp` right now. Enable it from the settings card above, then restart the service. Local stdio MCP (Claude Desktop / Cursor / Windsurf) is unaffected and works regardless." Everything below is not rendered while disabled (`:605`).

Counts (`:608-630`), three cards in `grid-cols-3` at every width: "Pending" (amber number, "awaiting approval"), "Approved" (emerald, "active clients"), "Revoked" (muted, "disabled").

Client sections

| Section | Source | Title, description, empty |
| --- | --- | --- |
| Pending | `:633-656` | "Pending approvals"; "A connector you add in Claude or ChatGPT waits here. Approve it only if you added it yourself, after checking where it sends the sign-in back to."; "No clients awaiting approval." |
| Approved | `:659-681` | "Approved clients"; "Currently authorized to complete OAuth flows and call MCP tools."; "No approved clients yet." |
| Revoked | `:684-702` | only when there are any: "Revoked clients ({n})"; "Historical record. These cannot complete OAuth." |

Client card (`:93-191`): name (bold); client id mono (wraps); status badge "pending" / "approved" / "revoked"; outline "public client" when public; "Sends the sign-in back to {hosts}" (hosts mono bold); facts grid "Scopes requested:", "Created:", "Approved:" (when approved), "Revoked:" (when revoked), "Last used:" (dates via `toLocaleString()`, or "—"); "Redirect URIs:" mono; the unknown-address warning; buttons: small "Approve" (CheckCircle2, Loader2 while busy; pending only) and outline small "Revoke" (Ban); none on revoked cards.

Unknown-address warning (`:79-90`, warning Alert): title "Not the address of a known AI app"; "{hosts} is not Claude, ChatGPT, OpenAI or a tool on your own computer. Approve only if you added this connector yourself in the last few minutes."

Audit card (`:705-834`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title, description | `:707-712` | "MCP tool call audit"; "Tail of `log/mcp.jsonl`. Every tool call by any client is recorded with timestamp, jti, scope, and outcome — params themselves are stored as a SHA-256 hash." |
| Filters | `:714-747` | Input "Filter by tool name (substring)" (max 100); scope select w-44 ("All scopes", read:market, read:account, write:orders); outcome select w-44 ("All outcomes", success, error, bad_arguments); outline small "Apply" |
| Count | `:750-752` | "Showing {n} of {total} entries" (the last 100) |
| Columns | `:760-765` | chevron (w-8), "Time" (mono xs, UTC "YYYY-MM-DD HH:MM:SS"), "Tool" (mono), "Scope" (outline badge), "Outcome" (default for success, else destructive), "Latency" ("{ms} ms" or "—"); newest first |
| Expanded | `:804-824` | "Client:", "JTI:", "IP:", "Params hash:" in `md:grid-cols-3` |
| Empty | `:755` | "No tool calls yet." |

Dialogs (AlertDialog, no close icon)

| Dialog | Title | Body | Buttons |
| --- | --- | --- | --- |
| Revoke | "Revoke {client_name}?" with Ban (`:842-845`) | "This immediately revokes the client and every refresh token it owns. The client will be unable to call MCP tools and must complete a fresh OAuth dance to regain access — if it's still approved. Active access tokens already issued continue to work until they expire (15 minutes max)." | "Cancel", "Revoke client" (destructive) |
| Kill switch | "Trigger the Remote MCP kill switch?" with AlertTriangle (`:869-872`) | "This revokes **every** refresh token across **all** approved MCP clients in one shot. Use it if you suspect a stolen token, an unexpected order, or before disabling Remote MCP entirely." then "Active access tokens already issued continue to work until they expire — write tools have a 15-minute hard cap. Clients are forced through a fresh OAuth dance to regain refresh capability." | "Cancel", "Revoke all MCP tokens" (destructive, Loader2 while busy) |

Toasts (category `admin`): "Failed to load Remote MCP state" (`:257`); server message, else "Failed to save settings" (`:275`, `:287`); "Saved. Restart the openalgo service to apply." (`:282`); "MCP URL copied" (`:296`); "Copy failed — copy manually" (`:298`); "Failed to refresh audit log" (`:315`); "Client approved" / "Failed to approve client" (`:329`, `:332`); "Revoked client and {n} active tokens" / "Failed to revoke client" (`:343`, `:347`); "Kill switch fired — {n} tokens revoked" / "Kill switch failed" (`:357`, `:361`). Server refusals: "public_url must be HTTPS (e.g. https://yourdomain.com)."; "Cannot enable Remote MCP while FLASK_DEBUG=True — debug-mode tracebacks would leak bearer tokens. Disable FLASK_DEBUG first."; "Cannot enable Remote MCP without MCP_PUBLIC_URL. Set the dashboard HTTPS origin (e.g. https://yourdomain.com) and try again."

States: Loader2 replaces the page on load, Refresh, Approve and Revoke (`:385-389`).

### 6.4 Markets

No branch. Tool names, scopes and copy are market-neutral ("quotes, holdings, positions and funds"). The same boards serve a crypto broker. No crypto row.

### 6.5 Today's layout and what is wrong for a trader

- One column: the settings card (about 650 high) comes first, so at 1440 the counts start near y 800 and the first pending client sits below the fold, although a waiting connector is the usual reason to come.
- The Kill switch is a small red button beside Refresh with nothing near it explaining it until the dialog opens.
- Pending counts are amber, approved emerald: money colours for security states.
- Each client card is a long stack (name, id, status, address, five facts, redirect URIs, warning, buttons): two pending clients fill a screen.
- Approve, Revoke and Refresh blank the page with a spinner, losing the place in the list.

### 6.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), enabled:

1. **Page band 56**: empty at left (the title is in the top bar); at right Refresh (outline 32, `refresh-cw`) and Kill switch (danger 32, `triangle-alert`, tooltip "Revoke every active refresh token").
2. **Two columns** (768 high above the fold):
   - **Left 440: settings.** SectionPanel header 40, title "Remote MCP settings", actions slot StatusPill plate "Currently enabled". Description 12 / 16 `text2` (3 lines). MCP URL block on `raised`, 12 padding: micro "MCP URL", URL mono 14, Button outline 28 "Copy" with `copy` at right, hint 12 `text2`. Field calm "Public HTTPS origin" with Input 32 mono and hint (3 lines). Three switch rows on hairlines, 12 padding: label 14 / 500 and description 12 / 16 `text2` at left (width 336), `Switch` (Ca1K) at right. Footer 48 on a top hairline: "No pending changes" 12 `text2`, ghost "Discard" (when dirty), "Save changes" (primary 32, `save`; disabled when clean). Total about 700.
   - **Right 760: clients.** Counts strip 72: three hairline cells holding Stat size md tone text: "Pending" 2 caption "awaiting approval" (warning dot before the label when above 0), "Approved" 1 "active clients", "Revoked" 1 "disabled". Then "Pending approvals" SectionPanel header 40 with meta count, description line (2 lines, 44), client rows; then "Approved clients"; then "Revoked clients (1)".
3. **Audit, full width below both columns**: SectionPanel header 40, title "MCP tool call audit", description line; FilterBar (Ca31) with search width 240 placeholder "Filter by tool name (substring)", two selects width 176 ("All scopes", "All outcomes"), action "Apply"; meta "Showing 7 of 7 entries"; DataTable density 32: chevron 32, "Time" 168 mono, "Tool" flexible mono, "Scope" 136 Tag, "Outcome" 128 StatusPill, "Latency" 96 mono right. Expanded row: four label and mono value pairs on `raised`.

Client row (local `ClientRow`, 760 wide, 16 padding, hairline between):

- Line 1: name 14 / 600; status pill (0.4); "public client" Tag when public; at right the actions: Approve (secondary 28, `circle-check`; pending only) and Revoke (danger-outline 28, `ban`); none on revoked rows.
- Line 2: client id mono 12 `text3`.
- Line 3: "Sends the sign-in back to " 14 `text2` then the host(s) mono 14 / 600 ink.
- Line 4: facts in a two-column grid, 12 / 16: label `text2` ("Scopes requested:") and value mono.
- Line 5: "Redirect URIs:" 12 `text2` and the URIs mono 12.
- Warning (pending with unknown host): InlineAlert warning, title and text verbatim, keeps `role="alert"`.

Heights: about 136 per row, 216 with the warning. Above the fold on the right: 72 + 84 + 136 + 216 = 508, then the Approved header and Claude's row (84 + 136) to 728. Revoked and the audit start below the fold.

Disabled board: band without Kill switch; left the settings panel with StatusPill `off` "Currently disabled" and Remote MCP enabled off; right column holds the disabled InlineAlert neutral (title and text verbatim). Nothing else.

Restart board: as enabled, with the restart InlineAlert warning at the top of the right column (title, text, the command in a mono block on `canvas`, closing sentence), and the footer reading "No pending changes" after the save.

Dialogs: `Dialog` width 440, `closable: false`. Revoke: title "Revoke Claude?", body 14 / 20 `text2`, footer "Cancel" (outline) and "Revoke client" (danger). Kill switch: title "Trigger the Remote MCP kill switch?", two paragraphs with "every" and "all" in 14 / 600 ink, footer "Cancel" and "Revoke all MCP tokens" (danger). The source icons in the titles (Ban, AlertTriangle) are dropped: no icons inside text.

Approve, Revoke and Refresh: keep the layout; the acting button shows state loading; the list refreshes in place (no page blank).

Tablet landscape 1024 x 768 (body 968 x 692): band; counts strip full width (72); then two columns: clients 584 at left (they come first on tablet), settings 384 at right; audit full width below. Pending rows above the fold. Tablet portrait 768: one column: counts, pending, approved, revoked, settings, audit.

Phone 390 x 844 (body 644):

1. Band 56: Refresh IconButton 44 (aria "Refresh") at left, Kill switch danger 44 labelled at right.
2. Counts: three hairline cells, 64.
3. Pending approvals: rows full width, actions as a 44 row (Approve and Revoke splitting the width); facts one column.
4. Approved, Revoked.
5. Settings (switch rows with the switch at the right of the label, description under).
6. Audit: filters stacked (search; two selects side by side; Apply 44); rows as two lines (time mono, outcome pill; tool mono, scope tag, latency).

### 6.7 Sample data

Public HTTPS origin "https://openalgo.example.com"; MCP URL "https://openalgo.example.com/mcp". Switches: Remote MCP enabled on; Auto-approve hosted clients off; Allow order placement (write:orders) off. Counts: Pending 2, Approved 1, Revoked 1.

| Name | Client id | Status | Sends the sign-in back to | Scopes requested | Created | Approved / Revoked | Last used | Redirect URIs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ChatGPT | Qm3vT8xLp2Rk9sWd4Hn7Yc1Bf6Zj0Ae5 | pending | chatgpt.com | read:market read:account | 17/12/2026, 2:21:09 pm | | — | https://chatgpt.com/connector_platform_oauth_redirect |
| Claude | Lc8Wq2Nv5Tx0Pz7Ks3Hd9Rb4Mf1Gy6Ju | pending, public client, warning | claude-connector.example.net | read:market read:account write:orders | 17/12/2026, 2:30:44 pm | | — | https://claude-connector.example.net/callback |
| Claude | Vb6Yt1Rk8Ns3Wd0Lq5Hx2Mz9Pf4Gc7Ae | approved | claude.ai | read:market read:account | 10/12/2026, 9:12:03 am | Approved: 10/12/2026, 9:13:40 am | 17/12/2026, 2:34:18 pm | https://claude.ai/api/mcp/auth_callback |
| Research notebook | Hj4Pw9Ex2Tn7Kc0Rs5Ld8Vb3Mq6Zf1Ya | revoked | localhost | read:market | 02/12/2026, 6:40:11 pm | Revoked: 05/12/2026, 10:02:57 am | 04/12/2026, 8:15:30 pm | http://localhost:6274/oauth/callback |

The client ids are invented 32-character strings in the `token_urlsafe(24)` shape; never use a real one. The warning on the second pending row reads "claude-connector.example.net is not Claude, ChatGPT, OpenAI or a tool on your own computer. Approve only if you added this connector yourself in the last few minutes."

Audit (UTC, newest first), "Showing 7 of 7 entries":

| Time | Tool | Scope | Outcome | Latency |
| --- | --- | --- | --- | --- |
| 2026-12-17 09:04:18 | get_quote | read:market | success | 182 ms |
| 2026-12-17 09:04:11 | get_position_book | read:account | success | 240 ms |
| 2026-12-17 09:03:52 | get_funds | read:account | success | 205 ms |
| 2026-12-17 09:03:40 | place_order | write:orders | error | 12 ms |
| 2026-12-17 09:02:05 | get_option_chain | read:market | success | 1210 ms |
| 2026-12-17 09:01:47 | search_instruments | read:market | bad_arguments | 4 ms |
| 2026-12-17 09:01:30 | get_holdings | read:account | success | 198 ms |

Expanded `place_order` row: Client "Vb6Yt1Rk8Ns3Wd0Lq5Hx2Mz9Pf4Gc7Ae"; JTI "7f3c9a21e5b84d06"; IP "192.0.2.24"; Params hash "9c1e4b...d27a" (64 hex in full, truncated by width). Toasts: "Client approved"; "Revoked client and 2 active tokens"; "Kill switch fired — 3 tokens revoked".

---

## 7. /admin/device-sign-in (`DeviceSignIn.tsx`)

### 7.1 Who comes here and what they come to do

A trader who uses the OpenAlgo mobile or TV app. They come once to turn sign-in with a code on, decide whether devices may trade, and, behind a reverse proxy or Docker, tell OpenAlgo which proxy to trust. Later visits are to turn it off quickly or to see how many devices are signed in. The status line must say plainly what is true right now.

### 7.2 Priority

| Viewport | Must be above the fold | Can sit lower or behind a control |
| --- | --- | --- |
| 1440 x 900 | Status badge and status line; both switches; Save changes; Advanced (open on its board) | nothing hidden |
| 1024 x 768 | Same | the Advanced helpers may run under the fold when open |
| 390 x 844 | Status; both switches; Save changes | Advanced, the intro paragraph's second half |

### 7.3 Inventory

Header (`:195-209`): ghost "Back"; MonitorSmartphone icon and "Device sign-in"; outline small "Refresh" (disabled while loading; keeps the data on screen).

Intro (`:211-218`), max-w-3xl: "The OpenAlgo mobile and TV apps sign in to this OpenAlgo with a short code instead of your API key. You approve each sign-in on this web, and see and sign out every device on [Connected devices](/devices). Your API key keeps working exactly as before."

Load error (`:220-224`): destructive Alert with "The device sign-in settings could not be read." (or the server's message).

Card "Settings" (`:226-400`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:231-234` | Power icon, "Settings" (an h2) |
| Description | `:235-238` | "Stored in OpenAlgo's database and applied at once, on the web and on the live feed. Nothing needs a restart or a change to .env." |
| Badge | `:240`, `:108-116` | "On" (default), "Off" (secondary), "Not ready" (destructive) |
| Status line | `:82-106` | `data-testid="device-sign-in-status"`: "On. The OpenAlgo mobile and TV apps can sign in with a code." plus " No device of yours is signed in now." / " 1 device of yours is signed in now." / " {n} devices of yours are signed in now."; or "Off. No device can sign in, and signed-in devices are refused on the API and the live feed until you turn it back on. Nothing is signed out."; or, in destructive text, "Not ready: API_KEY_PEPPER in .env is shorter than 32 characters, which device sign-in needs." / "Not ready: its signing key or tables could not be prepared. The OpenAlgo log has the details; fix the cause, then turn it on again here." |
| Switch 1 | `:246-262` | "Device sign-in"; "Off stops new sign-ins and makes the API and the live feed refuse device tokens. Devices already signed in are not signed out: they work again when you turn it back on." |
| Switch 2 | `:264-280` | "Allow devices to trade"; "On: a device may be given Trading, which you tick for each device when you approve it. Off: devices can read market data and your account only, and none can place orders." |
| Advanced | `:282-296` | ghost button "Advanced" with a chevron; collapsed by default |
| Explainer | `:298-302` | "The approval page says whether a sign-in came from your own network from the device's real address. Behind a reverse proxy, OpenAlgo learns it from that proxy, so it must know which proxy to believe." |
| Trusted proxies | `:304-321` | label "Trusted proxies"; input, placeholder "local"; field error below (`role="alert"`, `:186-190`); helper "Who may tell OpenAlgo a device's real address. `local` (the default) is a reverse proxy on this machine, the official nginx setup. `local,docker_gateway` is for Docker behind the host's nginx. Further IP addresses or CIDR ranges may follow, separated by commas. `none` trusts nobody." |
| Docker warning | `:322-337` | only when the container's gateway is untrusted: warning Alert "OpenAlgo runs in a container, and every connection arrives from its gateway {gw}, which is not trusted: every approval then counts as coming from a different network. If the host's nginx is in front of this container, trust it with local,docker_gateway." and outline small "Use local,docker_gateway" |
| Client IP header | `:339-358` | label "Client IP header"; placeholder "X-Real-IP"; helper "The one header that proxy sets with the device's address. The official nginx sets `X-Real-IP` (the default). A tunnel or proxy on this machine that appends to `X-Forwarded-For` instead (OpenAlgo's ngrok tunnel, cloudflared, Caddy): `X-Forwarded-For`. `CF-Connecting-IP` or `True-Client-IP` only when every request reaches your nginx through that CDN." |
| Refusal | `:364-369` | destructive Alert with the server's refusal when it names no field |
| Footer | `:371-397` | "Unsaved changes" or "No pending changes"; ghost small "Discard" (when dirty; disabled while saving); small "Save changes" (Loader2 while saving; disabled when clean or saving) |

Toasts (category `admin`): "Saved. It applies now; nothing needs a restart." (`:46`); refusals as error toasts with the server's message, else "The device sign-in settings could not be saved." (`:48`). Server refusals: "Trusted proxies cannot be empty. Use local (the default), or none to trust nobody."; "Trusted proxies: 'x' is not local, docker_gateway, none, an IP address or a CIDR range."; "Client IP header cannot be empty. The default is X-Real-IP."; "Client IP header must be one header name, such as X-Real-IP or X-Forwarded-For."; "Device sign-in cannot be turned on: API_KEY_PEPPER in .env is shorter than 32 characters, which device sign-in needs."; "Device sign-in could not be turned on: its signing key or tables could not be prepared. The OpenAlgo log has the details; fix the cause and turn it on again."

States: Loader2 with sr-only "Loading" only before the first answer (`:177-182`).

### 7.4 Markets

No branch. "Trading" is the device's permission, market-neutral. No crypto row.

### 7.5 Today's layout and what is wrong for a trader

- One card at full width with label and switch pushed to opposite edges (1200 apart at 1440): the eye travels across empty space to find the state.
- The status line is plain 14 text under the card title; "Not ready" is the only coloured case.
- The intro paragraph sits above the card at 768 wide, the card spans 1248: two different measures.
- Field errors appear only after Advanced opens itself; nothing else changes visibly near Save.

### 7.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band 64**: the intro paragraph 14 / 20 `text2` at left (two lines, max 880, "Connected devices" as Button `link` inline); Refresh (outline 32, `refresh-cw`) at right.
2. **Settings panel, full width**, SectionPanel header 40, title "Settings", actions slot StatusPill plate (0.4). Under the header, a 12 / 16 `text2` description line (28) and the status line 14 / 20 ink (loss for "Not ready"), 16 padding (52).
3. **Settings rows** (local, the settings part of `PageTemplatesSheet` Ca4G applied as three columns so the page uses its width): label column 280 (14 / 500), description column 640 (12 / 16 `text2`), control column 248 (the Switch at its left edge). Rows on hairlines, 16 padding: "Device sign-in" (56), "Allow devices to trade" (56).
4. **Advanced row 44**: Button ghost 28 "Advanced" with Icon `chevron-right` (collapsed) or `chevron-down` (open).
5. **Advanced, open**: the explainer in the description column (40); "Trusted proxies" row: label at left, Input 32 width 360 mono in the control column spanning into the description column (the input sits in a 640 column, helper 12 / 16 under it, 3 lines), 104; Docker warning InlineAlert warning in the description column with "Use local,docker_gateway" Button outline 28 (when present), 96; "Client IP header" row, 104.
6. **Refusal**: InlineAlert loss above the footer when the server names no field.
7. **Footer 48** on a top hairline: "No pending changes" 12 `text2` at left; ghost "Discard" (when dirty) and "Save changes" (primary 32, `save`) at right.

Fold: 64 + 40 + 80 + 112 + 44 + 448 + 48 = 836 with Advanced open and the Docker warning shown; the footer touches the fold, so on that one board the panel scrolls by 12 (draw the fold line). Collapsed: 388.

Field error: Input state error, the error text 12 / 16 in loss under it (Field `error`, keeps `role="alert"`), `aria-invalid`.

Loading (first answer only): band drawn, panel header with a Skeleton pill, skeleton rows. Refresh with data: the button disabled only.

Tablet landscape 1024 x 768 (body 968 x 692): band 64; settings rows label 240, description 480, control 200. Advanced open runs under the fold. Tablet portrait 768: label and switch on one line (switch at right), description under.

Phone 390 x 844 (body 644):

1. Band: intro 12 / 16 (5 lines), then Refresh outline 44.
2. Panel header with the pill; description; status line.
3. Switch rows: label 14 / 500 and Switch on one 44 line; description under (3 to 4 lines).
4. Advanced 44; fields full width with Inputs 44.
5. Footer as a 56 band at the panel's end (not sticky): status words, Discard and Save changes 44.

### 7.7 Sample data

Default board (Off): StatusPill "Off"; status line "Off. No device can sign in, and signed-in devices are refused on the API and the live feed until you turn it back on. Nothing is signed out."; Device sign-in off; Allow devices to trade on; Trusted proxies "local"; Client IP header "X-Real-IP"; footer "No pending changes".

On board: StatusPill "On"; "On. The OpenAlgo mobile and TV apps can sign in with a code. 1 device of yours is signed in now." Dirty board: Allow devices to trade turned off, footer "Unsaved changes" with Discard. Not ready board: StatusPill "Not ready"; "Not ready: API_KEY_PEPPER in .env is shorter than 32 characters, which device sign-in needs." Docker board: Advanced open; gateway "172.18.0.1" (a private Docker bridge address, not a real host); field value "local". Field error board: Trusted proxies "local,nginx-box", error "Trusted proxies: 'nginx-box' is not local, docker_gateway, none, an IP address or a CIDR range."

---

## 8. Board plan

Three looks per board (Live dark, Live light, Analyzer), left to right, 120 apart (spec section 8). No crypto broker row on any route (0.5 item 1); CRYPTO appears as data on the Timings and Holidays boards.

| Device | Main boards | State boards |
| --- | --- | --- |
| Desktop 1440 x 900 (PaC) | Admin Dashboard; Freeze Quantities; Market Holidays (2026); Market Timings; Diagnostics (fold board and tall 1440 x 1700 board); Remote MCP, enabled; Device sign-in, Off | Hub: hover on Diagnostics, loading. Freeze: search "NIFTY" with NIFTY in edit, loading, empty, Add dialog, Upload dialog (file chosen), Delete dialog. Holidays: Add dialog as Trading Holiday (nine checkboxes, CRYPTO alone on row 3), as Special Session (two rows), Delete dialog, 2027 empty, year loading. Timings: Default Timings row in edit, check 2026-11-08 (Muhurat), check 2026-12-19 (CRYPTO only), check 2026-12-25 (closed). Diagnostics: Analyzer look shows ANALYZE (part of the three looks), web server note, probes not run, broker probe failed on `deltaexchange`, grouped errors with one expanded, recent row expanded, strength "NO — using default". Remote MCP: disabled, restart required, Revoke dialog, Kill switch dialog, audit row expanded, empty pending. Device sign-in: On with 1 device, dirty, Advanced open with Docker warning, field error, Not ready |
| Tablet 1024 x 768 (PaI), plus 768 x 1024 for Freeze, Holidays and Remote MCP | each main board | Freeze edit row, Holidays Add dialog, Remote MCP Kill switch dialog, Diagnostics expanded error |
| Phone 390 x 844 (PaO) | each main board | Freeze edit row, Holidays Add dialog (3-column checkboxes), Timings check result, Remote MCP pending client with warning, Device sign-in Advanced open |

Component gaps to raise with the library (registry style):

| Id | Gap | Use here |
| --- | --- | --- |
| A1 | Icon CaB lacks `snowflake`, `monitor-smartphone`, `ban` | hub tiles 1 and 10, Revoke |
| A2 | No link tile component | `ToolTile` local on the hub (same as `options-a.md` G7) |
| A3 | StatusPill CaV has no warning tone | client "pending", Pending count dot (same gap as `python.md` "Paused") |
| A4 | BooksShell Ca6A: no breadcrumb, tablet at 768 only | every sub-page, the 1024 boards |
| A5 | DataTable Ca2Z: one line per cell, no expandable row, no in-row edit state | Diagnostics errors, Remote MCP audit, Freeze and Timings edit rows (drawn locally on its anatomy) |
| A6 | No settings-row component (label, description, control) | Device sign-in, Remote MCP switches |

---

## 9. Docs against code (the code wins; noted for the owner)

1. `openalgo-docs/developers/design-documentation/21-admin-section.md` "Supported Exchanges" lists seven (NSE, BSE, NFO, BFO, MCX, CDS, BCD); the server supports nine (NCO and CRYPTO added), and the same doc's default timings table lists all nine. The hub's About bullet repeats the seven and its tile says "7 exchanges". Drawn verbatim.
2. `openalgo-docs/mcp/remote-mcp.md` (Daily operations) says the audit shows "timestamp, client, tool, scope, outcome, latency" and filters "by tool or outcome"; the table has no Client column (it is in the expanded row) and also filters by scope. Drawn as the code.
3. `openalgo-docs/new-features/device-sign-in/turn-on-device-sign-in.md:68` says every device sign-in change shows on Admin, Diagnostics: it does, as a WARNING row "[device sign-in] settings.changed ..." in the Errors panel (sample in 5.7).
4. The Holidays dialog defaults new special-session rows to 18:00 and 19:15 and its helper says "e.g., Muhurat Trading 18:00-19:15" (`Holidays.tsx:227`, `:532-533`); the 2026 calendar carries the published 14:20 to 15:30 session, and the backend calls 18:00 to 19:15 "a guess" (`openalgo/database/market_calendar_db.py`, `_MUHURAT_2026_GUESS`). Drawn verbatim.
5. The hub describes Remote MCP as "Approve OAuth clients"; the page and the docs call them connectors.
6. The Holidays table never shows the open sessions a holiday carries (MCX evening on most trading holidays, the Muhurat windows), though the API sends them.

## 10. Open questions for the owner

1. Breadcrumb "Admin" in the shell replaces the three back affordances; without it, one "Back" ghost button on every sub-page (the arrow links have no accessible name today).
2. Hub tiles neutral (ten hues dropped), arrow always visible, glyphs kept; three glyphs to add to Icon CaB.
3. The hub's "Click to manage remote mcp" (lower-cased by code) and "Click to manage diagnostics" are copy produced by `toLowerCase()`; kept verbatim.
4. "7 exchanges" is hard-coded while the calendar has nine. Kept verbatim; flag for a code fix.
5. Holiday type tones: Trading Holiday neutral (was red), Settlement Holiday outline, Special Session info.
6. The two delete confirmations ("Delete Entry?", "Delete Holiday?") get a danger button; the source styles it as an ordinary primary.
7. Freeze Qty right-aligned in mono with Indian grouping ("1,50,000"); the source is left-aligned and uses the browser's locale.
8. Counts moved from top cards to a summary strip at the foot on Freeze and Holidays.
9. Timings in three columns on desktop; on phone, Today's Timings first (the source puts Default Timings first).
10. Diagnostics reordered: probes, web server and errors above the fold; system facts below. The Web server note stays inside its panel (a test pins it there).
11. The mode banner loses emerald and amber; Analyze takes the plate's dashed accent. UNKNOWN still shows the Live sentence (source behaviour).
12. Em dashes in copy, against the spec's no-dash rule, drawn verbatim: `Diagnostics.tsx:284`, `:285`, `:294`, `:457`, `:499`; `RemoteMcp.tsx:298`, `:357`, `:482`, `:710`, `:848`, `:880`; the server's FLASK_DEBUG refusal. The arrow "→" in the broker probe name is server data.
13. Missing values: "—" (Diagnostics, Remote MCP) and "-" (Holidays) against the spec's "--".
14. Protocol terms in trader copy ("OAuth posture", "JWT issuer / audience claim", "jti", "SHA-256", "fresh OAuth dance", "refresh token", "public client"), against the trader-message rule. Kept verbatim.
15. Client status tones: pending warning dot (local), approved done, revoked off (was red).
16. Approve as secondary; Save changes is the page's primary; Revoke as danger-outline (was neutral outline).
17. Remote MCP in two columns with clients beside settings, and clients first on tablet and phone.
18. Loading drawn as skeletons in the loaded layout instead of a page spinner on every route (a visual change; the requests are unchanged).
19. Tab titles are missing for Diagnostics, Remote MCP and Device sign-in. Not a skin change; noted.
20. Today's and checked timings are converted with the server's local time zone (`openalgo/blueprints/admin.py:496-502`), so on a server not set to IST they would print shifted; and on a trading holiday the list omits CRYPTO and NCO, which still trade. Backend matters; the boards draw IST and what the server sends.
21. The broker probe fails with "Probe host not in allowlist" for any broker missing from its list, every crypto broker included: a crypto trader always sees one failed probe.
22. Avatar initial T (user "trader") or the spec's R.
23. The Upload CSV description warns "This will replace existing entries for the selected exchange." in plain description text; an InlineAlert warning would make it louder. Not drawn; asked.
24. The native file input's own words ("Choose file", "No file chosen") belong to the browser and differ by browser; the board draws one example and says so.
25. Device sign-in settings drawn as label, description and control columns at full width.
26. Probe status icons get accessible names "Passed" and "Failed"; the source icons have none.
