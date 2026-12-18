# Brief: Logs and monitoring (Logs hub, Live Logs, Sandbox Logs, Security, Traffic, Latency, Health)

Design brief for the seven screens of the Logs and monitoring family (eight routes: `/analyzer` and `/logs/sandbox` are one screen). Written from the source only: nothing was run, no browser was opened, nothing was drawn. Where the recon, the docs and the source disagree, the source wins and the disagreement is noted.

Read for this brief: `DESIGN-SPEC.md` (all sections, 5, 7 and 7.1 in detail), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-admin-monitoring.md` (sections 0, 16 to 22, shared patterns), `recon/shell-and-routes.md`, `recon/theme-and-modes.md`, `recon/components.md`, `recon/behaviour-contracts.md`, the briefs `books-a.md`, `portfolio-tools.md` and `python.md` for format and precedent, the docs `new-features/traffic-latency-monitor.md`, `new-features/api-analyzer.md`, `security/ban-ip.md`, `developers/design-documentation/22-log-section.md`, the two docs screenshots `openalgo-ui-latency.png` and `openalgo-ui-analyzer.png`, and the source below. Server files were read only to get real data shapes and strings for the sample data.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Renders | Browser tab title (`hooks/usePageTitle.ts`) |
| --- | --- | --- | --- |
| /logs | `pages/LogsIndex.tsx` (111) | `ui/card`, `ui/badge`, router `Link` | Logs (:64) |
| /logs/live | `pages/Logs.tsx` (472) | `ui/card`, `ui/badge`, `ui/button`, `ui/input`, `ui/collapsible`, `ui/json-editor.tsx` (CodeMirror, 160) | Live Logs (:65) |
| /analyzer and /logs/sandbox | `pages/Analyzer.tsx` (424) | `ui/card`, `ui/badge`, `ui/button`, `ui/input`, `ui/label`, `ui/table`, `ui/dialog`, `ui/json-editor.tsx` | Analyzer (:27) and Sandbox Logs (:66) |
| /logs/security | `pages/monitoring/SecurityDashboard.tsx` (1509) | `ui/tabs`, `ui/card`, `ui/table`, `ui/select`, `ui/input`, `ui/checkbox`, `ui/collapsible`, `ui/alert-dialog`, `ui/badge`, `ui/button`, `ui/label` | Security (:67) |
| /logs/traffic | `pages/monitoring/TrafficDashboard.tsx` (343) | `ui/tabs`, `ui/card`, `ui/table`, `ui/select`, `ui/badge`, `ui/button` | Traffic (:68) |
| /logs/latency | `pages/monitoring/LatencyDashboard.tsx` (746), `api/latency.ts` (166) | `ui/card`, `ui/table`, `ui/dialog`, `ui/progress`, `ui/badge`, `ui/button`, react-query | Latency (:69) |
| /health | `pages/HealthMonitor.tsx` (857), `api/health.ts` | `ui/card`, `ui/table`, `ui/badge`, `ui/button`, openalgo-charts `createChart`, `lib/trading/chartTheme.ts` | Health Monitor (:70) |

Routes: `App.tsx:241` (`/analyzer`), `:320-326` (the six `/logs*` routes and `/health`). Every one sits in the standard `Layout`.

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- `components/layout/Layout.tsx:35` wraps every page in `container mx-auto px-4 py-6 pb-24 md:pb-6`. At 1440 that is a 1248 column with 96 empty each side, 1504 with 208 each side at 1920. Five of the seven pages add a root of `py-6 space-y-6` on top (content starts 104 below the top of the window: navbar 56, layout padding 24, page padding 24). `Analyzer.tsx:172` nests a second `container mx-auto py-6 px-4`; `HealthMonitor.tsx:391` nests `container mx-auto p-6`. Nothing is full width.
- Every block is a shadcn `Card` (12 radius, shadow, 24 padding) stacked with 16 or 24 gaps. Nothing tiles on hairlines.
- How a trader gets here (`config/navigation.ts:54`): "Logs" is a navbar tab that collapses into the More menu below 1280 and lives in the hamburger sheet on phones. The six sub-screens are reached only from the `/logs` cards; Security, Traffic and Latency also from `/admin` cards (`pages/admin/AdminIndex.tsx:68-91`, as "Security Dashboard", "Traffic Dashboard", "Latency Dashboard"); Latency also from a Dashboard quick-access card (`pages/Dashboard.tsx:260`). `/analyzer` is linked from nowhere (`recon/shell-and-routes.md:357`).
- `isActiveRoute` is an exact match, so on every sub-page the Logs tab is not marked current: the trader has no "where am I".
- Back links are inconsistent: `/logs/live` goes back to `/logs` (`Logs.tsx:233`); Security, Traffic and Latency go back to `/dashboard` (`SecurityDashboard.tsx:608`, `TrafficDashboard.tsx:151`, `LatencyDashboard.tsx:219`) although they are opened from `/logs`; Sandbox and Health have none. None of the arrow links has an accessible name.
- Toasts: every call is `showToast.*(…, 'monitoring')`; the `monitoring` category can be muted in Profile, Alerts tab (`stores/alertStore.ts:32`, `pages/Profile.tsx:256`). Sonner, top right. `Analyzer.tsx` raises no toast at all.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer look |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Desktop 1920 x 1080 (optional boards) | Rail 240, top bar 48, strip 28 | 1680 x 1004 | 1680 x 1000 |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Shell: `AppShell` (Ca39) with `device` desktop, tablet (`width` 1024, `height` 768 for landscape) or phone. Phone: `PhoneTopBar` (Ca32), `PhoneBottomBar` (Ca33) with `current="menu"` on every route here (none is among the five), `PhoneMenuSheet` (Ca34) when open. `StatusStrip` (Ca2K) defaults (zerodha, 3 sessions) agree with the Active Sessions sample (3 rows, section 4.7).

| Route | `current` (Rail Ca25 key) | Top bar `title` | `breadcrumb` |
| --- | --- | --- | --- |
| /logs | `logs` | Logs & Monitoring | (none) |
| /logs/live | `logs` | Live Trading Logs | Logs |
| /logs/sandbox and /analyzer | `logs` | Sandbox Request Monitor | Logs |
| /logs/security | `logs` | Security Dashboard | Logs |
| /logs/traffic | `logs` | Traffic Dashboard | Logs |
| /logs/latency | `logs` | Latency Monitor | Logs |
| /health | `logs` | System Health Monitor | Logs |

- The titles are the page headings, verbatim (`LogsIndex.tsx:73`, `Logs.tsx:238`, `Analyzer.tsx:175`, `SecurityDashboard.tsx:613`, `TrafficDashboard.tsx:156`, `LatencyDashboard.tsx:224`, `HealthMonitor.tsx:395`). The rail marks Logs current on every one: this fixes the exact-match highlight without a new word. Do not mark the rail's "Sandbox" item on /logs/sandbox: that item goes to `/sandbox`, the configuration page (`config/navigation.ts:93`).
- The breadcrumb "Logs" is the parent link the spec's top bar asks for; it goes to `/logs`.
- Phone: `PhoneTopBar` title is the same heading. "Sandbox Request Monitor" and "System Health Monitor" are the longest (about 230 at 18 / 600); let them truncate with an ellipsis rather than shrink, and check it on the board.
- Avatar initial: the spec (section 7) says R and `AppShell` draws R; `books-a` and `books-b` drew T for "trader". This brief follows the spec. Open question Q1.

### 0.3 Rules that hold on all seven screens

1. **Behaviour stays.** Same requests, same defaults, same polling, same validation and toast strings, same navigation, same export targets (Live Logs and Traffic open the CSV in a new tab; Sandbox navigates the page to the CSV; Latency and Health open a new tab with `noopener`). Nothing new is fetched or shown: no live dot, no "last refreshed" clock, no counts that the source does not show.
2. **Words.** Copy every string verbatim from the inventories, including the source's own capitals ("Export to CSV" on three pages, "Export CSV" on two; "Ban IP", "Ban Host", "Unban"; "Auto: ON"). The few new words this brief needs (column headers for Live Logs, accessible names for icon-only controls) are listed in 0.7 for the owner.
3. **Times print exactly as the server or the page formats them today.** The family uses five formats and every one is IST. Do not harmonise them in the drawing (that is a behaviour change); draw each as listed. Open question Q4.

   | Where | Example (sample day) | Source |
   | --- | --- | --- |
   | Live Logs `created_at` | `2026-12-17 02:32:08 PM` | `openalgo/blueprints/log.py:66` (`%Y-%m-%d %I:%M:%S %p`) |
   | Sandbox `timestamp` | `2026-12-17 09:29:48` | `openalgo/blueprints/analyzer.py:45` (24 hour) |
   | Security tables (Banned At, Expires At, First and Last Attempt or Error) | `17-12-2026 11:42:19 AM` | `openalgo/blueprints/security.py:58-93` |
   | Login Activity, Active Sessions | `17/12/2026, 9:02:44 am` | `SecurityDashboard.tsx:1326`, `:1418`, `:1435` (`toLocaleString('en-IN', Asia/Kolkata)`) |
   | Traffic `timestamp` | `17-12-2026 02:35:04 PM` | `openalgo/blueprints/traffic.py:30-33` |
   | Latency Recent | `17/12/2026, 02:32:08 pm` | `LatencyDashboard.tsx:59-74` |
   | Health banner, Recent Metrics | `17/12/2026, 02:35:10 pm`, `02:35:10 pm` | `HealthMonitor.tsx:138-156` |

   All times are mono (Data small 12 in dense tables), left aligned like any text column, and sized to fit the longest string without wrapping.
4. **Numbers.** Figures in Geist Mono, right aligned in tables. Missing value `--` (the source uses `-` in several cells and blank cells elsewhere; all become `--`, listed in 0.7). Values copied out of a request (Live Logs Quantity and Price, Sandbox Details) are shown **exactly as the request carried them** (`1552`, `164.7`, `0.05`): a log is a record of what was sent, so it is never regrouped or padded. Latency counts already print with Indian grouping (`count()`, `LatencyDashboard.tsx:57`); Traffic and Security counts print raw (`18642`), proposal: group them the same way (0.7). Durations keep the source's `toFixed(2)` plus `ms` with no space (`176.40ms`), no grouping (`1845.60ms`).
5. **Colour.** These pages carry no money. Colour appears only where it already means something: an outcome (success or done in profit, failure in loss), needs attention (warning), a side (BUY in buy, SELL in sell). Everything else is ink: API types, HTTP methods, exchanges, brokers, login types, endpoint names are neutral tags. The six rainbow tiles of the hub, the rainbow API-type badges, the exchange colour map and the coloured KPI numbers all go. The tone map is in 0.5.
6. **One primary per page** (ink fill): /logs/live "Export to CSV"; Sandbox "Filter"; Security "Save Settings" (Threats tab only); Traffic "Export to CSV"; Latency "Export to CSV". The hub and Health have none today (Health's filled "Auto: ON" is a state, not a primary, see 7.6). Destructive buttons (Ban IP, Ban Host, Ban, Clear, Clear in the 404 dialog) are `danger`.
7. **Nothing hover-only.** The hub cards show their arrow only on hover today (`LogsIndex.tsx:96`): show it always. Row actions (View, Unban, Ban, trash, Details, Acknowledge) are 24 buttons that are always visible. Truncated cells (Path, Host, Device, Order ID, Reason) show the full text in a tooltip on hover and in the expanded or detail view on touch.
8. **No text below 12.** The JSON viewer is 12 (keep). Remove every `text-xs` label below 12 (none here is below 12 px today, so this only guards new drawing). Canvas text in the two Health charts follows spec section 6: system sans, 12.
9. **Back control.** The top bar breadcrumb "Logs" gives every sub-page a way up. The source's back arrows still exist and keep their targets (/logs on Live Logs, /dashboard on Security, Traffic and Latency): draw them as a 28 ghost `IconButton` (arrow-left) at the left end of the page band. Recommend one target (/logs) for all: Q2.
10. **Mode.** The pages read sandbox or live data by route, not by mode. In the Analyzer look nothing changes except the look: Live Trading Logs still shows live-mode calls, Sandbox Request Monitor still shows sandbox calls (calls made in Analyze mode are written to `analyzer_logs`, `openalgo/services/place_order_service.py:47-60`). Health re-themes its two charts with the mode (`HealthMonitor.tsx:351-355`): draw the Analyzer chart on the Analyzer surface. The JSON viewer forces its dark set in Analyze (`ui/json-editor.tsx:120`); in v3 it takes the Analyzer tokens.

### 0.4 Parts shared by the family

Library parts (ids from `registry/`):

| Need | Component | Use here |
| --- | --- | --- |
| Frame | `AppShell` Ca39, `PhoneTopBar` Ca32, `PhoneBottomBar` Ca33, `PhoneMenuSheet` Ca34, `StatusStrip` Ca2K | every board |
| Panels on hairlines | `SectionPanel` Ca29 (header 40, title 14 / 600, `meta` for the source's card description or count line, `actions` slot) | every card becomes one |
| Tables | `DataTable` Ca2Z (density 28 for the two log tables and Traffic; 32 elsewhere; `empty` for the empty rows; `sort` and `sortDir` for Security; `current` for the expanded row) | every table |
| Filters band | `FilterBar` Ca31 (its default placeholder is already "Search logs..."; `actions`, `selects`, size 32) | Live Logs, Sandbox |
| Stats | `StatStrip` Ca30, `Stat` Ca26 (size md: value 18) | Sandbox, Security, Traffic, Latency, Health |
| Key and value lists | `KeyValueList` Ca27 (density 28) | Health stats, Live Logs expanded row on tablet |
| Tabs | `Tabs` Ca1J (40, `stretch` false, counts on Latency) | Security, Traffic, Latency |
| Controls | `Button` CaS, `IconButton` Ca1D, `Input` Ca1E, `SelectTrigger` Ca1G with `Menu` Ca1H, `Checkbox` Ca1L, `Switch` Ca1K, `Field` Ca1O | everywhere |
| Labels | `Tag` CaT, `StatusPill` CaV, `CountPill` CaW, `SymbolCell` Ca1X | see 0.5 |
| Feedback | `Toast` Ca13, `Dialog` Ca15 (confirm 400, `closable` false), `InlineAlert` Ca14, `EmptyState` Ca17, `ErrorState` Ca18, `Skeleton` Ca10, `Spinner` CaZ, `Progress` Ca11 | states |
| Pager | `Pagination` Ca28, `variant="numbered"` (built for this page: "Logs numbered pager with gaps") | Live Logs |
| Phone rows | `PhoneListRow` Ca52 | every table on phone |
| Icons | `Icon` CaB | see below |

Drawn locally (draw each once, reuse on every page; name them so the next designer finds them):

1. **PageBand**: the first band of each body. 48 high, surface, bottom hairline (`c.rule`), padding-x 16 (12 tablet and phone). Left: the back `IconButton` 28 where the source has a back link, then the page's description sentence (Body 14 / 20, text2, one line, ellipsis on tablet; wraps on phone). Right: the page actions. `PageHeader` (Ca2S) `size="compact"` may serve if it can hide its title (the title already sits in the top bar); otherwise local, in the same anatomy, as `books-a` did with its 56 band. Phone: back 44 and the sentence in row 1 (wraps to two lines), actions in row 2 as 44 buttons.
2. **DateField**: `Input` anatomy (32; 44 on phone) holding the native date input's face: `dd/mm/yyyy` in text3 when empty (as the browser draws it for en-IN, see the docs screenshot), the date mono `15/12/2026` when set, a 16 `calendar` icon at the right in text2. The browser's own date picker is not drawn. Sent value stays `yyyy-mm-dd`.
3. **JsonPane**: the read-only JSON viewer (`ui/json-editor.tsx`). A well with 1px line and radius 6; gutter on raised with line numbers (mono 12, text3, 40 min width, right hairline); code Geist Mono 12 / 20 (the source size); 12 padding top and bottom; no wrapping, horizontal scroll inside the well; height `lines x 20 + 24`, at least 120 (Live Logs) or 200 (Sandbox dialog), at most 70% of the viewport (630 at 900). Match the code area of `ScriptPanel` (Ca3Z) so code reads the same everywhere. Syntax colours (proposal, same roles as `python.md` 3.6): property names info, strings text2, numbers warning, booleans and null text at 500, brackets and punctuation text3. Today they are private hex (`json-editor.tsx:37-48`: sky, emerald, orange, purple, red).
4. **LogRowDetail**: the expanded row of Live Logs (section 2.6). A panel under the row, full table width, surface ground, grid hairlines above and below, 12 padding, two `JsonPane`s side by side with a micro label above each ("Request Data", "Response Data").
5. **RingMeter**: 48 ring (4px track in raised, arc in the tone, butt caps) with the rounded percent in mono 12 / 500 at its centre. Latency "Fast Orders" only.
6. **MetricLineChart**: the Health chart (section 7.6): one 2px line, a last-value tag in the line colour, right value scale and bottom time scale in system sans 12 text2, no grid, no crosshair at rest, no logo. Drawn locally in SVG because `ChartCanvas` (Ca1) cannot hide its grid or take a line colour.
7. **HubTile**: the /logs destination tile (section 1.6).
8. **SpeedBandCell**: one Latency Distribution cell (section 6.6).

Library gaps met here (raise them, do not edit others' components): `DataTable` has no expandable row and no loading state (books-a raised the second); `Stat` has no warning tone (books-a raised it); `Button` has no "on" toggle state (needed for "Auto: ON"); no date input, JSON viewer, ring meter or plain line chart in the library; `StatusPill` has no warning tone (needed for Health "warn"); `AppShell` takes no avatar initial.

Icons (`Icon` CaB names, all in `icons/lucide-curated.json` unless marked): `arrow-left`, `arrow-right`, `refresh-cw`, `download`, `search`, `funnel`, `calendar`, `chevron-right`, `chevron-down`, `chevron-left`, `eye`, `eye-off`, `trash-2`, `save`, `clipboard-list`, `flask-conical`, `clock`, `activity`, `shield`, `file-text`, `circle-check`, `circle-alert`, `circle-x`, `wifi-off`, `triangle-alert`. **Missing from the curated set: `heart-pulse`** (the Health Monitor tile). It exists in `icons/lucide-all-icon-nodes.json`: ask for it to be added; until then use `server`. Panel titles and tabs lose their icons (the spec's panel header has none), so `ban`, `log-in`, `monitor`, `memory-stick` (not in the set) are not needed.

### 0.5 Tone map (today against v3)

| Thing | Today | v3 |
| --- | --- | --- |
| API type code (placeorder, placesmartorder, modifyorder, cancelorder, closeposition, others) | solid blue, purple, yellow, red, green, gray (`Logs.tsx:134-149`); solid primary on Sandbox (`Analyzer.tsx:320`) | `Tag` neutral soft, mono |
| Action BUY / SELL | solid green with up arrow, solid red with down arrow (`Logs.tsx:323-338`); primary and destructive (`Analyzer.tsx:340`) | `Tag` buy soft / sell soft, mono, no arrow |
| Exchange code | secondary badge (`Logs.tsx:341`); twelve-colour map (`Analyzer.tsx:62-75`, no entry for CRYPTO) | `Tag` neutral soft, mono (inside `SymbolCell` on Live Logs) |
| Strategy or Source name | outline chip with a bolt icon (`Logs.tsx:319-322`); secondary badge truncated at 120 (`Analyzer.tsx:323`) | plain text 12 (Live Logs column) or `Tag` neutral soft, sans (Sandbox), truncate with tooltip |
| Sandbox Status "Success" / "Error" | green tint with check / yellow tint with triangle (`Analyzer.tsx:346-362`) | `StatusPill` done (profit dot) / failed (loss dot). Q5: keep "Error" in warning instead |
| HTTP method | GET primary, POST secondary, DELETE destructive, others outline (`TrafficDashboard.tsx:122-135`) | `Tag` neutral soft, mono, every method |
| HTTP status code | destructive from 400, secondary below (`:260`) | `Tag` mono: loss soft from 400, neutral soft below |
| Endpoint Errors count | destructive badge, or muted 0 (`:308-312`) | loss soft mono tag, or `0` in text3 |
| Endpoint Success Rate | secondary from 95%, outline from 80%, destructive below (`:316-331`) | neutral soft / outline / loss soft, mono |
| Login status success / failed / other | primary / destructive / secondary (`SecurityDashboard.tsx:1332-1342`) | `StatusPill` done / failed / off, label as sent (lowercase) |
| Login type | outline chip (`:1345`) | `Tag` outline, mono (password, totp, resume, totp_resume, oauth) |
| Session "This device" / "Active" | primary / outline (`:1441-1445`) | `Tag` accent soft (it is the current thing) / outline |
| Expires At "Permanent" | destructive (`:993`) | `Tag` loss soft, sans |
| Ban Count | destructive from 3, else secondary (`:999`) | `Tag` mono: loss soft from 3, neutral soft below |
| Attempts and 404 Count "n/threshold" | outline below 50% of threshold, secondary from 50%, destructive from 80% (`:585-593`) | outline / warning soft / loss soft, mono (proposal: the middle step is "needs attention") |
| Row with 8 or more invalid-key attempts, or 15 or more 404s | `bg-destructive/10` (`:1080`, `:1194`) | lossSoft row ground |
| Auto-Ban switch on | hand-built red switch, red "On" word (`:660-684`) | `Switch` (accent when on), "Off" and "On" words in text (the one that applies) and text3 |
| Unban confirm button | green (`:1473`) | primary (ink) |
| Clear 404 confirm button and its warning line | yellow button, yellow line (`:1490`, `:1500`) | danger button; the line in warning |
| Latency rating Excellent / Good / Acceptable / Slow | green, yellow, orange, red text; badge variants secondary, outline, outline, destructive (`LatencyDashboard.tsx:47-52`) | `Tag` soft: profit / info / warning / loss. Unrated groups: outline neutral. Proposal (orange has no token): Q6 |
| Latency Status | solid green "SUCCESS" / destructive (`:596-600`) | `StatusPill` done / failed, label as sent (`SUCCESS`, `FAILED`) |
| Health pass / warn / fail | green, yellow, red at 500 (`HealthMonitor.tsx:93-105`) | value text / warning / loss with a 6px dot profit / warning / loss before the label; unknown: text2 value, text3 dot |
| Health status banner | 10% tinted strip (`:422-428`) | `InlineAlert` profit / warning / loss as a band |
| Health Recent Metrics status | pass primary, warn secondary, fail destructive (`:837-846`) | `Tag` soft profit / warning / loss, sans, label as sent |
| Health chart lines | `#3b82f6` file descriptors, `#10b981` memory (`:159-160`) | file descriptors info, memory text (proposal, Q7) |

### 0.6 Toasts (every one in the family; draw with `Toast` Ca13 at the app's top right, 64 offset)

| Page | Kind | Text | Source |
| --- | --- | --- | --- |
| Live Logs | error | Failed to load logs | `Logs.tsx:75` |
| Live Logs | success | Logs refreshed | `Logs.tsx:105` |
| Security | error | Failed to load security data | `SecurityDashboard.tsx:335` |
| Security | success / error | Login history cleared / Failed to clear login history | `:374`, `:376` |
| Security | success | server message, else Settings saved successfully (server sends "Security settings updated successfully", `blueprints/security.py:455`) | `:396` |
| Security | error | server message or error, else Failed to save settings (server errors such as "404 threshold must be between 1 and 1000", "Repeat offender limit must be between 1 and 10", `security.py:427-438`) | `:400`, `:404` |
| Security | error | Please enter an IP address | `:412` |
| Security | success / error | server message ("IP 198.51.100.23 has been banned", `security.py:152`), else IP banned successfully / server error ("Invalid IP address format", "Cannot ban localhost"), else Failed to ban IP | `:429`, `:436`, `:440` |
| Security | error | Please enter a host/domain | `:448` |
| Security | success / error | server message ("Banned 2 IPs associated with host: scanner.example.net"), else Host banned successfully / server error ("No traffic found from host: … To ban specific IPs, use the IP ban form instead."), else Failed to ban host | `:464`, `:470`, `:474` |
| Security | success / error | server message ("IP 198.51.100.23 has been unbanned"), else IP unbanned successfully / Failed to unban IP | `:493`, `:498`, `:502` |
| Security | success / error | server message ("404 tracker cleared for 203.0.113.88"), else Tracker cleared successfully / Failed to clear tracker | `:521`, `:526`, `:530` |
| Security (row Ban) | success / error | as Ban IP (reason sent: "Quick ban from dashboard", 24 hours) | `:536-558` |
| Traffic | error | Failed to load traffic data | `TrafficDashboard.tsx:85` |
| Traffic | success | Data refreshed (shown even when the refresh failed) | `:98` |
| Latency | success | Data refreshed | `LatencyDashboard.tsx:167` |
| Health | success | Metrics refreshed (manual Refresh only) | `HealthMonitor.tsx:262` |
| Health | error | Failed to fetch health metrics | `:265` |
| Health | success / error | Alert acknowledged / Failed to acknowledge alert | `:370`, `:373` |
| Health | success | Exporting metrics to CSV | `:379` |

### 0.7 Changes to text and format the owner should see (all small)

| Where | Today | Proposed | Why |
| --- | --- | --- | --- |
| Security Auto-Ban sentence, off | "Automatic banning is disabled — use manual ban only" (`SecurityDashboard.tsx:651`) | "Automatic banning is disabled: use manual ban only" | spec 0.4 bans em dashes in copy |
| Live Logs table headers | none (fields are badges without labels) | "Timestamp", "API Type", "Source", "Action" over the badge fields | the card list becomes a table (2.6); the four words are the Sandbox table's own headers for the same fields (`Analyzer.tsx:297-302`), so one idea keeps one word across the two pages (WORDS rule 4) |
| Live Logs disclosure | full-width button "View Request/Response Data" (`:402`) | a chevron `IconButton` 24 whose tooltip and accessible name are "View Request/Response Data" | the label does not fit a row; Q3 |
| Back arrows (four pages) | icon only, no name | accessible name "Back to Logs" or "Back to Dashboard" (by target) | an icon button needs a name |
| Missing values | `-` (Security login and sessions, Traffic Host, Health), blank (Live Logs absent fields, Sandbox Details for modify and close) | `--` | spec number rule |
| Traffic and Security counts | raw (`18642`) | grouped as Latency already does (`18,642`) | spec number rule; one format per family |
| Hub footer arrow | appears on hover | always visible | rule 7 |

### 0.8 Markets: crypto does not apply to any of the seven (confirmed from the source)

- `grep -i "crypto|isCrypto|broker_type|currency|formatCurrency"` over the seven page files, `api/latency.ts`, `api/health.ts` and `ui/json-editor.tsx` finds nothing. No page branches on the market, no figure is money, no Product column is driven by the broker. The first assessment ("none") stands: **no "Crypto broker" row of boards for this family.**
- What a crypto broker changes is data only, and the layout must fit it without change:
  - Exchange code `CRYPTO` in the Live Logs Symbol cell and the Sandbox Exchange column (today the Sandbox colour map has no CRYPTO key and falls back to a plain outline chip, `Analyzer.tsx:331`; v3 tags are neutral anyway).
  - Symbols up to `BTC26DEC2698000CE` (17 chars) and `NIFTY29DEC2626000CE` (19 chars): the Symbol columns are sized for 19 mono characters.
  - Request values as sent: a crypto price can carry up to 8 decimals (`2.1234`, `98412.5`), spot quantity can be fractional (`0.0001`). Quantity and Price columns fit 10 mono characters.
  - Broker id `deltaexchange` (13 characters) in Latency's Broker columns and in Login Activity and Active Sessions: those columns are at least 112 wide.
  - Live Logs keeps its Product field for every broker: it shows what the request carried (the ticket sends NRML to Delta, WORDS finding 4). The books' rule "drop Product for a crypto broker" is about books, not about a request log.
- Not market-specific, but worth a slot: every time on these pages is IST (the server's zone; `HealthMonitor.tsx:436` even prints "Last updated (IST):"). That is true for a crypto install too today. Keep the times as they are (rule 0.3.3); the global architecture may later make the zone a slot. Nothing from the global design is drawn here.

---

## 1. /logs, the hub (`pages/LogsIndex.tsx`)

### 1.1 Who comes here and what for

The trader who wants to check what OpenAlgo did: an order that did or did not reach the broker, a strategy tested in the sandbox, a slow confirmation, strange traffic, a suspected intrusion, or a server that feels sluggish. The page is a switchboard: pick one of six logs and go (docs: `new-features/traffic-latency-monitor.md`, `security/ban-ip.md`, `22-log-section.md`).

### 1.2 Priority

- 1440 x 900, 1024 x 768 and 390 x 844: all six destinations above the fold, each with its name and description. Nothing else is on the page.
- Lower or hidden: nothing to hide; the footer line "Click to view …" is the quietest element.

### 1.3 Inventory

- Root `py-6 space-y-6` (`:68`). Header (`:70-78`): h1 "Logs & Monitoring" with a FileText icon (`:71-74`); subtitle "Access trading logs, monitor system performance, and track security events" (`:75-77`). No actions.
- Card grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` (`:81`), each card a `Link` (`:83`) with `hover:shadow-lg` (`:84`). Card anatomy: coloured 40 tile with a white 20 icon (`:87-91`); secondary badge at top right (`:92`); title with an ArrowRight that appears on hover (`:94-97`); description (`:98`); footer `text-sm muted` "Click to view {title in lower case}" (`:101-103`).
- The six cards (`:16-65`), in order:

| Title | Description | Icon | Href | Badge | Colour today |
| --- | --- | --- | --- | --- | --- |
| Live Logs | View real-time API order logs with request and response data | ClipboardList | /logs/live | orders | blue-500 |
| Sandbox Logs | Track and test your trading strategies before going live | FlaskConical | /logs/sandbox | testing | purple-500 |
| Latency Monitor | Track order execution latency and performance metrics | Clock | /logs/latency | monitoring | orange-500 |
| Traffic Monitor | Monitor HTTP requests, endpoints, and response times | Activity | /logs/traffic | monitoring | cyan-500 |
| Security Logs | Monitor security events, banned IPs, and threat activity | Shield | /logs/security | security | red-500 |
| Health Monitor | Track system health, file descriptors, memory, and connections | HeartPulse | /health | health | green-500 |

  Footers therefore read "Click to view live logs", "Click to view sandbox logs", "Click to view latency monitor", "Click to view traffic monitor", "Click to view security logs", "Click to view health monitor".
- No fields, tables, tabs, filters, dialogs, toasts, loading, empty or error states; no data call. Nothing updates.

### 1.4 Markets

No market branch (0.8). Same board for every broker.

### 1.5 Today's layout and what is wrong for a trader

- md: 2 columns; lg: 3 columns, 24 gaps, inside the 1248 column. At 1440 the six cards fill two rows; the page is fine on space but is a detour: every log is two clicks away and the nav forgets where you are once inside.
- Six saturated colour tiles carry no meaning (red reads as "danger", green as "fine") and break the colour-is-money rule.
- The badges are not counts (the code names them `countLabel`, `:23`) and two of them say "monitoring": they do not help a choice.
- The arrow that says "this is a link" appears only on hover; on a tablet it never appears.

### 1.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: the subtitle sentence at the left; no actions.
2. **Hub grid**: six **HubTile**s, 3 columns x 2 rows, tiled on 1px hairlines (no gaps), each 400 wide x 176 high, in the source's order (Live Logs, Sandbox Logs, Latency Monitor / Traffic Monitor, Security Logs, Health Monitor). Ends at y 400; the rest of the body is empty surface (a hub has nothing else; do not invent figures).
   HubTile anatomy (16 padding, surface, hover raised, focus ring, whole tile is the link): row 1, a 32 raised square with the 20 icon in text2 (monochrome) at left, and the badge word as `Tag` neutral soft, sans, at right ("orders"); row 2 (12 below), the title Heading 18 / 600 with `arrow-right` 16 in text3 at the right end of the row, always visible (text on hover); row 3, the description Body 14 text2, up to two lines; row 4, pinned to the tile's foot, "Click to view live logs" Caption 12 text3.
   Why: the same monochrome 3 by 2 hairline grid as the Dashboard's Quick Access in `books-a`, so hubs look alike; colour removed per spec 3.1.

Tablet landscape (968 x 692): 3 x 2, tiles 322 x 176. Tablet portrait (712 x 948): 2 columns x 3 rows, 356 x 176.

Phone (390 x 644): PageBand (sentence wraps to two lines, 64). Then six full-width rows on hairlines, each about 96: icon square 32 at left; title 16 / 600 and the arrow at right on line 1; description 12 text2 on line 2 (wraps); the badge tag and "Click to view …" (12 text3) on line 3. Six rows end near 640, so the last row may touch the fold; that is acceptable. Whole row is the 44+ target.

### 1.7 Sample data

The six cards exactly as 1.3. Nothing else.

---

## 2. /logs/live, Live Trading Logs (`pages/Logs.tsx`)

### 2.1 Who comes here and what for

A trader whose strategy, TradingView alert, Amibroker or script sends orders through the OpenAlgo API in Live mode, checking that a call reached the broker and what came back: today's calls by default, or a date range, searched by symbol, order id or any text in the request and response; open one call to read its exact JSON; export to CSV. It is a paginated history, not a stream (20 per page, `openalgo/blueprints/log.py:219`; no dates means today in IST, `log.py:96-99`).

### 2.2 Priority

- 1440 x 900: page band with Refresh and Export to CSV; the filter band (Start Date, End Date, Search); a full page of 20 calls as rows, each showing when, which call, from where, side, symbol and exchange, quantity, price, product, price type, order id; the pager. One call can be opened in place without losing the list.
- 1024 x 768: same, with Source and Order ID moved into the opened row; about 17 rows above the fold.
- 390 x 844: Refresh, Export to CSV, Search and the Filters entry in the first 180; then about six calls as two- or three-line rows; tap to open one.
- Lower or behind a disclosure: the request and response JSON (one tap away), the pager (foot of the list), the date fields on phone (inside "Filters").

### 2.3 Inventory

Page and header:
- Loading: the whole page is replaced by a centred 32 spinner (`:219-225`) until the first answer.
- Root `py-6 space-y-6` (`:228`). Header row `flex items-center justify-between`, no wrap (`:230`): back arrow to /logs (`:233-235`); h1 "Live Trading Logs" with a FileText icon (`:236-239`); subtitle "View and search your real-time API trading logs" (`:241`).
- Actions (`:243-252`): outline "Refresh" with RefreshCw that spins while refreshing, disabled while refreshing (`:244-247`); primary "Export to CSV" with Download (`:248-251`), which opens `/logs/export?start_date&end_date&search` in a new tab (`:108-115`).

Filters card "Filters" (`:256-297`), `grid-cols-1 md:grid-cols-3 gap-4` (`:261`):

| Label | Type | Default | Placeholder | Behaviour | Source |
| --- | --- | --- | --- | --- | --- |
| Start Date | native date (`date-input-styled`) | empty | none (browser shows dd/mm/yyyy) | fetches on change and again on blur, page 1 | `:262-271`, `:117-120` |
| End Date | native date | empty | none | same | `:272-281` |
| Search | text, magnifier icon in the primary colour | empty | "Search logs..." | debounced 300 ms, page 1; matches API type, request and response text (`log.py:101-107`) | `:282-294`, `:88-100` |

No helper or validation text. No "Apply" button: every change fetches.

Log list (`:300-466`): a stack of cards, one per call, newest first. Each card (`:314-462`):
- Badge row, wrapping (`:317-346`): API type, solid colour by type (`:318`, colours `:134-149`); strategy name, outline with a bolt icon (`:319-322`); action, solid green with ArrowUp for BUY, solid red with ArrowDown otherwise, only when the request has `action` (`:323-339`); exchange, secondary, only when present (`:340-342`); `created_at`, outline muted (`:343-345`).
- Detail tiles, only when the request has symbol, quantity, price or product (`:349-393`), `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3` (`:353`); each a muted rounded tile with an uppercase 12 label over a semibold value; each tile only when its field is present:

| Label | Field | Rule | Source |
| --- | --- | --- | --- |
| Symbol | `symbol` | present | `:354-359` |
| Quantity | `quantity` | present | `:360-365` |
| Price | `price` | present and not `0` | `:366-371` |
| Product | `product` | present | `:372-377` |
| Price Type | `pricetype` | present | `:378-383` |
| Order ID | `orderid` | present, `text-sm truncate` | `:384-391` |

- Disclosure (`:396-460`): full-width ghost button on muted ground "View Request/Response Data" with ChevronDown, ChevronUp when open (`:398-408`). Open: two muted blocks stacked, "Request Data" and "Response Data" (h4, `:431`, `:444`), each a read-only `JsonEditor`, no wrapping, height `lines x 20 + 24`, at least 120, at most 70% of the window (`:411-427`). Several cards can be open at once (`:54`, `:122-132`). The request never holds the API key (`openalgo/database/apilog_db.py:61`).

Pagination (`:151-217`), only when there is more than one page (`:152`): centred, outline icon buttons "Previous page" and "Next page" (aria labels, `:190`, `:211`), disabled at the ends; up to five numbered buttons, the current one filled, with "..." gap buttons (disabled) when there are more than five pages (`:157-181`).

States:
- Loading: spinner (above). Refreshing: Refresh spins and is disabled.
- Empty (`:301-307`): one card, faded 48 FileText, "No logs found for the selected date range" (shown also when no dates are set and today has no calls).
- Error: toast "Failed to load logs" (`:75`); the list stays as it was (empty on first load).
- Toasts: "Failed to load logs", "Logs refreshed" (`:105`).
- Live: nothing streams. Fetch on mount, on any filter change, on Refresh, on page change.

### 2.4 Markets

No branch (0.8). Request values print as sent, so a crypto call shows `CRYPTO`, `BTCUSDFUT`, `NRML` and a price like `98412.5` in the same columns.

### 2.5 Today's layout and what is wrong for a trader

- md: filters in 3 columns; sm 3 and lg 6 detail tiles. Below md the filters stack.
- Each call is a card about 210 high (badge row, a row of tall tiles, a full-width button, 24 padding). At 1440 x 900 the list starts near y 360 (header, then the Filters card about 150), so **two and a half calls are visible**; a page of 20 is about 4,300 px of scrolling, and the pager sits at the very end.
- The useful facts are scattered: time in a grey badge at the end of the badge row, symbol and price in tiles below, the order id truncated in a tile. Calls cannot be compared down a column.
- BUY green and SELL red contradict the v3 side colours; the API types are rainbow-coloured for no reason.
- "Live" in the title suggests streaming; nothing refreshes by itself.
- Request and response JSON stack vertically, so a long request pushes the response off screen.
- Header actions do not wrap; on a phone the title, subtitle and two buttons fight for one row.

### 2.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: back `IconButton` 28 (to /logs), the subtitle sentence; right: `Button` outline 32 "Refresh" (`refresh-cw`, loading state while refreshing), `Button` primary 32 "Export to CSV" (`download`). The one primary.
2. **Filter band**: `FilterBar` (Ca31) size 32 (48 band), surface: micro label "Filters" at the left (the card's title, kept as the band's label); "Start Date" and "End Date" as inline micro labels each before a 144 **DateField**; "Search" as the FilterBar search (240, placeholder "Search logs..."; the magnifier in text2, not in a colour). No actions on this band.
3. **Log table**: `DataTable` (Ca2Z) density 28 (12 px text), header 28, newest first, inset 12. Columns:

   | # | Header | Width | Align | Cell |
   | --- | --- | --- | --- | --- |
   | 1 | (none) | 32 | centre | `IconButton` 24 `chevron-right` (closed) or `chevron-down` (open); tooltip and name "View Request/Response Data" |
   | 2 | Timestamp | 168 | left | mono 12, `2026-12-17 02:32:08 PM` |
   | 3 | API Type | 128 | left | `Tag` neutral soft mono, `placesmartorder` is the longest |
   | 4 | Source | flexible (about 144) | left | strategy name, 12 text, truncate with tooltip |
   | 5 | Action | 56 | left | `Tag` buy or sell soft mono, `--` when absent |
   | 6 | Symbol | 232 | left | `SymbolCell` (Ca1X) size 12: symbol mono 500 plus exchange tag; `--` when absent |
   | 7 | Quantity | 64 | right | mono as sent |
   | 8 | Price | 88 | right | mono as sent; `--` when absent or `0` (the source hides the tile then) |
   | 9 | Product | 56 | left | mono code |
   | 10 | Price Type | 80 | left | mono code |
   | 11 | Order ID | 128 | left | mono, truncate with tooltip; `--` when absent (only modify and cancel calls carry it) |

   Widths sum to 1200 with the 12 insets. The labels Symbol, Quantity, Price, Product, Price Type, Order ID are the tiles' own labels; the four new headers are explained in 0.7.
4. **Opened row**: the row takes the current-row style (pressed ground, 2px accent rule at its left edge) and a **LogRowDetail** opens under it: "Request Data" and "Response Data" side by side (each about 576 wide), both panes at the taller pane's height (`max(lines) x 20 + 24`, 120 to 630; the Sandbox dialog already uses the larger of the two, `Analyzer.tsx:399-401`). Several rows can be open, as today.
5. **Pager band** 40, canvas-free surface with a top hairline: `Pagination` (Ca28) `variant="numbered"`, centred, only when there is more than one page.

   Fold check: 48 + 48 + 28 header + 20 x 28 rows + 40 pager = 724, so a full page of 20 and the pager sit above 824 with no row open. With one row open (about 200 for an 8-line request) the list scrolls in the body.

Why a table: the trader scans calls down columns (time, side, symbol, price) and opens one; a 28-row table shows the whole page of 20 where the cards showed two. Nothing is lost: every badge and tile becomes a cell.

Tablet landscape (968 x 692): same bands. Table density 28, columns: disclosure 32, Timestamp 168 (flexible), API Type 128, Action 56, Symbol 232, Quantity 64, Price 88, Product 56, Price Type 80 (sum 928 with insets). Source and Order ID move into the opened row: a `KeyValueList` (Ca27, density 28, two columns) with "Source" and "Order ID" above the two JSON panes. About 17 rows above the fold.

Tablet portrait (712 x 948): PageBand; FilterBar wraps to two rows (dates in row 1, Search full width in row 2, 96 total). The list becomes rows on hairlines (`PhoneListRow` Ca52 anatomy at 36 controls): line 1, Action tag, symbol mono 14 / 500 and exchange tag at left, Timestamp mono 12 text3 at right; line 2, API Type tag, Source, `250 @ 1552`-style is **not** used (it would be new wording): instead the micro labels Quantity, Price, Product, Price Type each followed by its value; line 3 (only when present), Order ID. Chevron at the right edge; tap opens the panes stacked (Request Data over Response Data) full width.

Phone (390 x 644):
- PageBand row 1: back 44 and the sentence (two lines); row 2: "Refresh" (outline 44) and "Export to CSV" (primary 44) side by side, each half width. 116 high.
- Search band 68: Search input 44 full width minus a 44 `IconButton` `funnel` named "Filters" (accent dot when a date is set); tapping it opens a bottom sheet titled "Filters" with Start Date and End Date (DateField 44 each, side by side) and the sheet's close.
- List: rows as on tablet portrait at 44+ height (about 76 each: two lines plus Order ID when present), about six visible. Tap opens the row: Request Data, then Response Data, full width, each pane its own height, horizontal scroll inside the pane.
- Pager band 56 at the end of the list: ‹ 1 … 5 6 7 … 11 › with 36 x 44 buttons (9 buttons fit in 356).

States to draw: default (today, 7 rows, no pager); one row open (desktop and phone); date range with many pages (page 6 of 11, gaps shown); empty (`EmptyState` Ca17 under the header row: icon `file-text`, title "No logs found for the selected date range", no helper, no button); loading (bands drawn, 12 `Skeleton` rows; the source shows only a spinner, this is a visual change); refreshing (Refresh in its loading state); toast "Logs refreshed"; toast "Failed to load logs" over the empty state.

### 2.7 Sample data

Today, 17 Dec 2026, no dates set (the server returns today). Seven calls, matching the spec's order book (the RELIANCE SELL LIMIT was placed at 1550 and modified to 1552, so the order book's 1,552.00 holds):

| Timestamp | API Type | Source | Action | Symbol | Exch | Quantity | Price | Product | Price Type | Order ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 02:33:41 PM | modifyorder | TradingView | SELL | RELIANCE | NSE | 250 | 1552 | MIS | LIMIT | 251217000482137 |
| 2026-12-17 02:32:08 PM | placeorder | TradingView | SELL | RELIANCE | NSE | 250 | 1550 | MIS | LIMIT | -- |
| 2026-12-17 02:05:41 PM | placeorder | EMA Crossover | BUY | SBIN | NSE | 400 | 878 | MIS | SL | -- |
| 2026-12-17 01:48:12 PM | placesmartorder | EMA Crossover | BUY | RELIANCE | NSE | 250 | -- | MIS | MARKET | -- |
| 2026-12-17 11:20:33 AM | placeorder | openalgo-cli | BUY | NIFTY29DEC2626000CE | NFO | 150 | 164.7 | NRML | LIMIT | -- |
| 2026-12-17 10:02:17 AM | placeorder | openalgo-cli | BUY | INFY | NSE | 50 | 1598 | CNC | LIMIT | -- |
| 2026-12-17 09:31:05 AM | placeorder | EMA Crossover | SELL | SBIN | NSE | 400 | -- | MIS | MARKET | -- |

Opened row (the 02:05:41 PM SBIN call). Request Data (12 lines, pane 264 high):

```
{
  "strategy": "EMA Crossover",
  "exchange": "NSE",
  "symbol": "SBIN",
  "action": "BUY",
  "product": "MIS",
  "pricetype": "SL",
  "quantity": "400",
  "price": "878",
  "trigger_price": "877.5",
  "disclosed_quantity": "0"
}
```

Response Data:

```
{
  "orderid": "251217000431902",
  "status": "success"
}
```

Order ids by call: SBIN 09:31 `251217000052216`, INFY `251217000117384`, NIFTY CE `251217000226410`, RELIANCE smart `251217000418755`, SBIN SL `251217000431902`, RELIANCE SELL `251217000482137`. The smart order's request adds `"position_size": "250"`.

Paged board: Start Date `01/12/2026`, End Date `17/12/2026`, 214 calls, page 6 of 11 (rows 101 to 120): calls of 8 and 9 Dec 2026 from the same three sources on RELIANCE, SBIN, INFY, HDFCBANK and NIFTY29DEC2626000CE, times between 09:16 AM and 03:12 PM, every API type at least once (one `cancelorder` with only Order ID filled, one `closeposition` with every field `--` except Source).

---

## 3. /analyzer and /logs/sandbox, Sandbox Request Monitor (`pages/Analyzer.tsx`)

### 3.1 Who comes here and what for

A trader testing a strategy in Analyze mode (the Sandbox, simulated funds) who wants to see every API request the strategy sent, which ones failed and why, before switching to Live (docs: `new-features/api-analyzer.md`, "Validation Workflow" step 6 "Review sandbox P&L, order events, and errors"). One screen at two routes: `/analyzer` (unlinked, tab title "Analyzer") and `/logs/sandbox` (from the hub, tab title "Sandbox Logs"); the component reads neither route.

### 3.2 Priority

- 1440 x 900: the four counts (how many requests, how many issues), the date filter with Filter and Export CSV, and about 18 request rows with their Status and View.
- 1024 x 768: the same, Source narrower; about 14 rows.
- 390 x 844: the four counts as a 2 x 2 strip, the filter collapsed behind "Filters", then request rows with the Error ones easy to spot.
- Behind a dialog: the request and response JSON ("Request Details").

### 3.3 Inventory

- Loading (`:160-166`): spinner in a nested container replaces the page, on the first load and on every Filter (the fetch sets `isLoading` each time, `:95`).
- Root `container mx-auto py-6 px-4` (`:172`). Header (`:174-179`): h1 "Sandbox Request Monitor" at 30 (`:175`), subtitle "Review and validate your sandbox API requests before going live" (`:176-178`). No back link, no header actions.
- Filters card, title "Filters" with a Filter icon (`:182-188`); a form `grid-cols-1 md:grid-cols-4 gap-4 items-end` (`:190`):

| Label | Type | Default | Placeholder | Source |
| --- | --- | --- | --- | --- |
| Start Date | native date, id `start_date` | empty | none | `:191-202` |
| End Date | native date, id `end_date` | empty | none | `:203-214` |
| "Filter" | submit, primary, Filter icon | | | `:216-219` |
| "Export CSV" | button, secondary, Download icon; navigates to `/analyzer/export?…` | | | `:220-223`, `:124-131` |

  Dates apply only on Filter (`:119-122`). No validation text.
- Stats row `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4` (`:230`), four cards (title with icon, 30 bold number, badge):

| Title | Value | Badge | Number colour | Source |
| --- | --- | --- | --- | --- |
| Total Requests | `stats.total_requests` | Last 24 hours (default badge) | primary | `:231-242` |
| Issues Found | `stats.issues.total` | Needs Attention (secondary) | yellow-500 | `:244-257` |
| Unique Symbols | `stats.symbols.length` | Tracked (outline) | text | `:259-272` |
| Active Sources | `stats.sources.length` | Connected (outline) | text | `:274-287` |

  The stats always cover the last 24 hours (`openalgo/utils/api_analyzer.py:549`), whatever dates are set; the table follows the dates (today by default, `analyzer.py:115-117`). The badge "Last 24 hours" is the only clue: keep it next to Total Requests.
- Requests table, card with no header and no padding (`:291-377`), all rows, no pager. Columns, in order (`:297-304`): **Timestamp** (text-sm), **API Type** (default badge), **Source** (secondary badge, truncate at 120), **Details** (font-medium: `RELIANCE (250)`; smart orders add ` [Size: 400]`; cancels read `OrderID: …`; modify and close calls carry no symbol and the cell is blank, `:138-151`, `analyzer.py:59-73`), **Exchange** (outline chip, colour map `:62-75`), **Action** (BUY default badge, else destructive), **Status** ("Error" with a triangle when `analysis.issues`, else "Success" with a check, `:345-362`), **View** (small primary button, Eye icon, "View", `:365-368`). No alignment classes: every cell is left aligned.
- Empty row (`:308-313`): "No requests found", spanning 8 columns.
- Dialog "Request Details" (`:380-421`): 98% of the viewport wide, 16 padding, default close button; two columns from lg (stacked below): "Request Data" and "Response Data" (h4), read-only `JsonEditor`s of one shared height `max(lines) x 20 + 24`, at least 200, at most 70% of the window; body scrolls at 85% of the viewport. The API key is removed from the request (`:153-158`). The response pane shows `response_data`, or the analysis object when there is none (`:392-396`). No footer buttons.
- Errors: silent (`:113`); the page shows zeros and the empty row. No toasts on this page.
- Live: fetch on mount and on Filter. Nothing polls.

### 3.4 Markets

No branch (0.8). `CRYPTO` has no entry in the exchange colour map today; in v3 every exchange is the same neutral tag, so it reads like the others.

### 3.5 Today's layout and what is wrong for a trader

- md: filter form in 4 columns (the fourth empty); sm 2 and lg 4 stat cards; the table scrolls sideways below md.
- A double container (layout plus page) adds padding twice. At 1440 the table header sits near y 590: the Filters card (two dates, two buttons) takes about 150, the four tall stat cards about 140, so about 9 rows show above the fold.
- Every row carries a filled primary "View" button: a column of 20 primaries; the eye is the only thing the eye lands on.
- The exchange map paints NSE cyan, NFO purple, BFO yellow, BCD red: noise that looks like meaning. Action BUY is the primary colour and SELL destructive red, opposite to v3 sides.
- "Last 24 hours" sits under Total Requests while the table below follows the date filter: the two can disagree with no explanation on screen.
- The 30 px title and no back link make it look like a different app from its siblings.

### 3.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: the subtitle sentence. No back control (the source has none; the breadcrumb serves). No actions here.
2. **Filter band**: `FilterBar` size 32 (48): micro label "Filters"; "Start Date" DateField 144; "End Date" DateField 144; `Button` primary 32 "Filter" (`funnel`); `Button` secondary 32 "Export CSV" (`download`). Both buttons sit right after the dates, as in the source form, because Export uses the dates. Filter is the one primary.
3. **Stat strip**: `StatStrip` (Ca30) size md, four cells of 300, `divide="bottom"`: label, value, caption = the badge word, quiet (text3): Total Requests / 11 / "Last 24 hours"; Issues Found / 2 / "Needs Attention" (value in warning: `Stat` has no warning tone, draw this cell locally in the Stat anatomy until it does); Unique Symbols / 7 / "Tracked"; Active Sources / 4 / "Connected". About 80 high.
4. **Requests table**: `DataTable` density 28, inset 12, all rows, newest first:

   | Header | Width | Align | Cell |
   | --- | --- | --- | --- |
   | Timestamp | 152 | left | mono 12, `2026-12-17 09:29:48` |
   | API Type | 128 | left | `Tag` neutral soft mono |
   | Source | 128 | left | `Tag` neutral soft sans, max 120, truncate with tooltip |
   | Details | flexible (about 456) | left | symbol mono 500 then ` (250)` and ` [Size: 400]` in text; `OrderID: ` in text2 and the id mono; `--` when blank |
   | Exchange | 88 | left | `Tag` neutral soft mono, `--` when absent |
   | Action | 56 | left | `Tag` buy / sell soft mono, `--` when absent |
   | Status | 96 | left | `StatusPill` done "Success" / failed "Error" |
   | View | 72 | left | `Button` secondary 24 "View" with `eye` |

   Fold check: 48 + 48 + 80 + 28 + 20 x 28 = 764: up to 20 rows above the fold.
5. **Request Details dialog**: `Dialog` (Ca15) "Request Details", closable, width 1376 at 1440 (98% of 1440 is 1411; 32 margins keep the scrim visible), centred, on the scrim. Body 20 padding: micro labels "Request Data" and "Response Data" over two **JsonPane**s side by side (each about 656 wide) at the shared height. No footer.

Why: the stat strip and the filter band together take 128 where the cards took about 290; the table gets the fold; the row action is quiet so Error rows stand out by their status.

Tablet landscape (968 x 692): same bands (FilterBar fits: 52 + 64 + 144 + 64 + 144 + 72 + 104 + gaps, about 680). Stat strip four cells of 242. Table: Timestamp 152, API Type 128, Source 104, Details flexible (about 232), Exchange 80, Action 56, Status 96, View 72. About 17 rows. Dialog 904 wide, panes side by side (lg is 1024 and up in the source).

Tablet portrait (712 x 948): FilterBar in two rows (dates row 1; Filter and Export CSV row 2). Stat strip 2 x 2. Rows as list rows: line 1, Status pill at left, API Type tag, Source tag; Timestamp at right; line 2, Details, Exchange and Action tags; View button 32 at the right end. Dialog 680 wide, panes stacked.

Phone (390 x 644): PageBand (sentence on two lines, 64). A 56 band: `Button` outline 44 "Filters" (`funnel`, accent dot when a date is set) opening a bottom sheet with Start Date, End Date (44 each), then "Filter" (primary 44, stretch) and "Export CSV" (secondary 44, stretch); beside it nothing else. Stat strip 2 x 2 (four cells of 195 x 72). List rows (`PhoneListRow`, about 72): line 1 Status pill, API Type tag, time `09:29:48`-style is not allowed (it would change the format): show the full timestamp mono 12 text3 at the right; line 2 Details and the Exchange and Action tags; the whole row opens "Request Details" as a full-height sheet (title, close, panes stacked full width). "View" stays visible as a 44 text button at the row's right on line 2 so the word survives on touch.

States to draw: default; dialog open (on the 09:24:41 error row); empty table ("No requests found", `EmptyState` with no icon change: icon `inbox`, title "No requests found"); loading (bands and skeletons); the filtered state (dates 16/12/2026 to 16/12/2026, 4 rows) to show that the strip stays at "Last 24 hours".

### 3.7 Sample data

The trader tested in the Sandbox at the open, then switched to Live at 09:30 (so this agrees with Live Logs). Today's eleven requests:

| Timestamp | API Type | Source | Details | Exchange | Action | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 09:29:48 | closeposition | Momentum v2 | -- | -- | -- | Success |
| 2026-12-17 09:27:15 | cancelorder | Momentum v2 | OrderID: 26121733612840 | -- | -- | Success |
| 2026-12-17 09:25:03 | placeorder | openalgo-cli | NIFTY29DEC2626000CE (150) | NFO | BUY | Success |
| 2026-12-17 09:24:41 | placeorder | openalgo-cli | NIFTY29DEC2626000CE (100) | NFO | BUY | Error |
| 2026-12-17 09:22:30 | modifyorder | Momentum v2 | -- | -- | -- | Success |
| 2026-12-17 09:20:12 | placeorder | Momentum v2 | HDFCBANK (100) | NSE | BUY | Success |
| 2026-12-17 09:19:55 | placesmartorder | Momentum v2 | SBIN (400) [Size: 400] | NSE | BUY | Success |
| 2026-12-17 09:17:06 | placeorder | TradingView | RELIANCE (250) | NSE | BUY | Success |
| 2026-12-17 09:16:52 | placeorder | TradingView | RELIANC (250) | NSE | BUY | Error |
| 2026-12-17 09:16:31 | placeorder | Unknown | INFY (50) | NSE | SELL | Success |
| 2026-12-17 09:15:02 | placeorder | openalgo-cli | TCS (25) | NSE | BUY | Success |

Stats: Total Requests 11, Issues Found 2, Unique Symbols 7 (RELIANC, RELIANCE, NIFTY29DEC2626000CE, HDFCBANK, SBIN, INFY, TCS), Active Sources 4 (Momentum v2, openalgo-cli, TradingView, Unknown; "Unknown" is what the server records when a request names no strategy, `analyzer.py:47`). The sandbox order id `26121733612840` is YYMMDD plus the millisecond of the IST day (`openalgo/sandbox/order_manager.py:1475-1483`), so it was placed at 09:20:12.840 by the HDFCBANK row.

Dialog (09:24:41 row). Request Data:

```
{
  "strategy": "openalgo-cli",
  "exchange": "NFO",
  "symbol": "NIFTY29DEC2626000CE",
  "action": "BUY",
  "product": "NRML",
  "pricetype": "MARKET",
  "quantity": "100",
  "price": "0",
  "trigger_price": "0",
  "disclosed_quantity": "0"
}
```

Response Data:

```
{
  "mode": "analyze",
  "status": "error",
  "message": "Quantity must be in multiples of lot size 75"
}
```

The 09:16:52 error responds with `"message": "Symbol RELIANC not found on NSE"` (both strings follow `sandbox/order_manager.py:152`, `:166`). Lot 75 agrees with the spec's NIFTY option position of 150.

---

## 4. /logs/security, Security Dashboard (`pages/monitoring/SecurityDashboard.tsx`)

### 4.1 Who comes here and what for

The person who runs OpenAlgo on a server that the internet can reach (often the trader self-hosting): they look for addresses probing the app (404s, invalid API keys), ban or unban an address or a host, set the auto-ban rules, and after a scare check recent sign-ins and which devices are signed in (docs: `security/ban-ip.md`, "Dashboard Actions" and "Incident Workflow"). Auto-ban is off by default.

### 4.2 Priority

- 1440 x 900 (Threats tab): the four counts, the manual ban controls, and all three evidence tables (Banned IPs with Unban; Invalid API Key Attempts with Ban; Suspicious IPs with Ban and clear) for a normal day. The threshold settings sit below the fold: they are set once and rarely touched.
- 1024 x 768: counts, manual ban, Banned IPs and the top of Invalid API Key Attempts.
- 390 x 844: tabs, counts (2 x 2), the IP ban form; tables as list rows below.
- Behind tabs (as today): Login Activity, Active Sessions. Behind disclosures in a cell (as today): the hashed keys and the sample paths.

### 4.3 Inventory

Page:
- Loading (`:595-601`): spinner replaces the page until `/security/api/data` answers.
- Root `py-6 space-y-6` (`:604`). Header (`:606-619`): back arrow to /dashboard (`:608-610`); h1 "Security Dashboard" with a Shield icon (`:611-614`); subtitle "Monitor and manage IP bans, suspicious activity, and security settings" (`:616-618`). No actions.
- Tabs (`:621-635`), default "threats": "Threats" (Shield), "Login Activity" (LogIn), "Active Sessions" (Monitor).

Threats tab (`:637-1255`), top to bottom:

a. **Card "Security Threshold Settings"**, description "Configure auto-ban thresholds and durations" (`:639-643`).
   - Auto-Ban row (`:645-686`): bold label "Auto-Ban"; sentence "IPs exceeding thresholds will be automatically banned" when on, "Automatic banning is disabled — use manual ban only" when off (`:648-652`); at right "Off", a hand-built switch (red when on, `role="switch"`), "On".
   - Fields grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`, dimmed to 50% and inert while auto-ban is off (`:687-689`):

   | Label (muted suffix) | Type | Options or range | Fallback when emptied | Source |
   | --- | --- | --- | --- | --- |
   | 404 Error Threshold (per day) | number | min 1, max 1000 | 20 | `:690-707` |
   | 404 Ban Duration (hours) | select | 24 Hours, 48 Hours, 72 Hours, 1 Week, 30 Days, 1 Year, Permanent (values 24, 48, 72, 168, 720, 8760, 0) | | `:708-734` |
   | Invalid API Threshold (per day) | number | min 1, max 100 | 10 | `:735-752` |
   | API Ban Duration (hours) | select | same seven options | | `:753-779` |
   | Repeat Offender Limit (before permanent) | number | min 1, max 10 | 3 | `:780-797` |

   Defaults before the server answers: off, 100, Permanent, 100, Permanent, 2 (`:146-153`); the server's defaults are the same (`security/ban-ip.md`).
   - "Save Settings" (primary, Save icon; "Saving..." while busy) (`:799-804`). Toggling the switch changes nothing until Save.
   - Help lines, 12 muted (`:805-816`): "**404 Threshold:** Number of 404 errors per day before auto-ban"; "**API Threshold:** Number of invalid API attempts per day before auto-ban"; "**Repeat Limit:** Number of bans before permanent ban".
b. **Stats** `grid-cols-1 md:grid-cols-4` (`:821-846`), centred number over label: Total Bans (destructive), Permanent Bans (yellow-500), Suspicious IPs (blue-500), Near Threshold (purple-500). Polled every 30 s (`:311`). Suspicious IPs counts trackers with 5 or more 404s, Near Threshold those with 15 to 19 (`security.py:388-392`).
c. **Card "Manual IP Ban"** (Ban icon) (`:849-920`): one row `md:grid-cols-4`: input placeholder "IP Address"; input placeholder "Reason"; select default "24 Hours" (24 Hours, 48 Hours, 1 Week, Permanent; values 24, 48, 168, permanent); destructive "Ban IP" ("Banning..." while busy). Reason sent as "Manual ban" when empty (`:422`). Then a rule with "OR" centred (`:884-891`). Then h3 "Ban by Host/Domain" (`:894`), row `md:grid-cols-3`: input placeholder "Host/Domain (e.g., example.com)"; checkbox "Permanent Ban" (unchecked); destructive "Ban Host" ("Banning..."). No labels other than placeholders; no inline validation (toasts only).
d. **Card "Banned IPs"**, description "{n} IPs currently banned" (`:923-927`). Table in a bordered box; first six headers sortable (click toggles; new column starts descending; default Banned At descending; caret ArrowUpDown at 40% when not sorted, ArrowUp or ArrowDown when sorted, `:119-126`, `:200-223`):

   | Header | Cell | Source |
   | --- | --- | --- |
   | IP Address | mono | `:933-939`, `:988` |
   | Reason | text | `:940-946`, `:989` |
   | Banned At | text | `:947-953`, `:990` |
   | Expires At | text, or destructive "Permanent" badge | `:954-960`, `:991-997` |
   | Ban Count | badge, destructive from 3 | `:961-967`, `:998-1002` |
   | Created By | text (`manual` or `system`) | `:968-974`, `:1003` |
   | Action (80) | small outline "Unban" in green text, opens Confirm Unban | `:975`, `:1004-1013` |

   Empty: "No banned IPs" (`:979-984`).
e. **Card "Invalid API Key Attempts"** (warning icon), description "{n} IPs with invalid API attempts" (`:1024-1031`). First four sortable (default Attempts descending):

   | Header | Cell | Source |
   | --- | --- | --- |
   | IP Address | mono | `:1037-1043`, `:1082` |
   | Attempts | badge "{count}/{threshold}" toned by ratio | `:1044-1050`, `:1083-1092` |
   | First Attempt | text | `:1051-1057`, `:1093` |
   | Last Attempt | text | `:1058-1064`, `:1094` |
   | API Keys Tried | link-style toggle "View Keys (Hashed)" with Eye or EyeOff; opens a mono 12 box, 128 max, scrolling | `:1065`, `:1095-1114` |
   | Action (80) | small destructive "Ban" (24 h quick ban) | `:1066`, `:1115-1123` |

   Row tinted when 8 or more attempts (`:1080`). Empty: "No invalid API key attempts detected" (`:1070-1075`).
f. **Card "Suspicious IPs (404 Tracker)"** (warning icon), description "{n} IPs with 404 errors tracked" (`:1134-1141`). First four sortable (default 404 Count descending):

   | Header | Cell | Source |
   | --- | --- | --- |
   | IP Address | mono | `:1147-1153`, `:1196` |
   | 404 Count | badge "{count}/{threshold}" | `:1154-1160`, `:1197-1206` |
   | First Error | text | `:1161-1169`, `:1207` |
   | Last Error | text | `:1170-1178`, `:1208` |
   | Sample Paths | toggle "View Paths" with Eye or EyeOff; mono box | `:1179`, `:1209-1228` |
   | Actions (120) | destructive "Ban" and a ghost trash button (opens Clear 404 Tracker) | `:1180`, `:1229-1246` |

   Row tinted when 15 or more (`:1194`). Empty: "No suspicious IPs detected" (`:1184-1189`).

Login Activity tab (`:1258-1371`): one card; header row: title "Login Activity" (LogIn icon), description "{n} login attempts recorded"; at right a 140 select (placeholder "Filter"; All, Success, Failed, Resumed; default All), small outline "Refresh", and, only when there is history, small destructive "Clear" with a trash icon (no confirmation, `:1284-1289`). Table (`:1296-1306`):

| Header | Cell | Source |
| --- | --- | --- |
| Time | 12, no wrap, en-IN IST, `-` when missing | `:1324-1330` |
| Status | badge: success default, failed destructive, else secondary; lowercase word as sent | `:1331-1343` |
| Type | outline badge, `-` when missing | `:1344-1346` |
| Username | mono 14 | `:1347` |
| IP Address | mono 14, `-` | `:1348-1350` |
| Broker | `-` when missing | `:1351` |
| Device | 12, max 200, truncated, full text as title; "Mozilla/5.0 " removed, first 60 characters | `:1352-1359` |
| Details | 12 muted, the failure reason or blank | `:1360-1362` |

Empty: "No login attempts recorded" (also when the filter matches nothing) (`:1309-1317`).

Active Sessions tab (`:1374-1455`): card; title "Active Sessions" (Monitor icon), description "{n} device(s) currently logged in" with the plural rule (`:1383-1386`: "1 device currently logged in", "3 devices currently logged in"); small outline "Refresh". Table (`:1398-1403`): Login Time, IP Address (mono), Broker, Device (max 250, first 80 characters), Last Seen, Status ("This device" default badge for the current session, else outline "Active"). Empty: "No active sessions" (`:1407-1412`).

Dialogs:
- "Confirm Unban" (`:1459-1479`): "Are you sure you want to unban IP address **198.51.100.23**?" (address mono bold); buttons "Cancel", "Unban" (green; "Unbanning..." while busy).
- "Clear 404 Tracker" (`:1482-1506`): "Clear 404 tracking data for IP address **203.0.113.88**?" then a yellow line "This will reset the 404 error count for this IP."; buttons "Cancel", "Clear" (yellow; "Clearing..." while busy).

Toasts: see 0.6. States: loading spinner; empty rows above; stats, login and sessions failures are silent. Live: the four counts every 30 s; everything else on mount, after an action, or on a tab's Refresh.

### 4.4 Markets

No branch (0.8). The Broker columns carry `zerodha` or `deltaexchange` as data.

### 4.5 Today's layout and what is wrong for a trader

- md: settings 2 columns, lg 3; stats 4 from md; manual ban 4 from md; host ban 3 from md. Below md everything stacks; tables scroll sideways; the Login Activity header (title, select, two buttons) does not wrap.
- The configuration card comes first and is about 380 high, so at 1440 x 900 the counts sit near y 660 and **the first table starts near y 1,000, below the fold**. The trader who came to unban an address scrolls past settings they did not want.
- Three tables, three cards, three headers with icons, stacked: the Suspicious IPs table starts around y 1,800.
- The hand-built red switch and red "On" make turning a safety feature on look like a danger; green Unban and yellow Clear are one-off colours.
- The "Ban by Host/Domain" form floats under an "OR" rule with no label on its fields beyond placeholders.
- "Clear" on Login Activity wipes the history with no confirmation; it sits next to Refresh at the same size.
- Back goes to the Dashboard although the trader came from Logs.

### 4.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: back `IconButton` 28 (to /dashboard today, Q2), the subtitle sentence. No actions.
2. **Tabs band** 40: `Tabs` (Ca1J) size 40, `stretch` false: Threats, Login Activity, Active Sessions. No icons, no counts (the source has none).

Threats tab (sample day fits above the fold: 48 + 40 + 80 + 96 + 168 + 136 + 200 = 768):

3. **Stat strip**: `StatStrip` size md, four cells of 300: Total Bans 3, Permanent Bans 1, Suspicious IPs 4, Near Threshold 1. All values in ink (counts are not money; Total Bans in loss today, proposal: ink, Q8).
4. **Manual ban panel**: one `SectionPanel` 96 (header 40, body 56) with two titled halves split by a vertical hairline carrying an "OR" micro label in a 24 raised circle at its middle. Header: "Manual IP Ban" over the left half, "Ban by Host/Domain" over the right half (both 14 / 600). Left body (576): `Input` 32 "IP Address" (152, mono value), `Input` 32 "Reason" (200), `SelectTrigger` 32 "24 Hours" (120), `Button` danger 32 "Ban IP" (80). Right body (464): `Input` 32 "Host/Domain (e.g., example.com)" (240), `Checkbox` "Permanent Ban" (120), `Button` danger 32 "Ban Host" (88). Placeholders stay the only labels, as today. Why: both ways to ban sit in one band directly above the list they add to.
5. **Banned IPs**: `SectionPanel` header 40, title "Banned IPs", `meta` "3 IPs currently banned"; `DataTable` density 32 (14 px), inset 16, sortable headers with the 12 sort caret (default Banned At descending):

   | Header | Width | Align | Cell |
   | --- | --- | --- | --- |
   | IP Address | 160 | left | mono (IPv6 truncates with tooltip) |
   | Reason | flexible (about 304) | left | text, truncate with tooltip |
   | Banned At | 200 | left | mono 14 |
   | Expires At | 200 | left | mono 14, or `Tag` loss soft "Permanent" |
   | Ban Count | 104 | right | `Tag` mono |
   | Created By | 112 | left | text |
   | Action | 88 | left | `Button` outline 24 "Unban" |

6. **Invalid API Key Attempts**: `SectionPanel` title "Invalid API Key Attempts", `meta` "2 IPs with invalid API attempts"; columns IP Address 160, Attempts 104 (right, `Tag` mono "84/100"), First Attempt 200, Last Attempt 200, API Keys Tried flexible (about 416: `Button` link 24 with `eye` "View Keys (Hashed)"; open: `eye-off` and a mono 12 well, raised, radius 4, max 128 high, scrolling, under the link inside the cell; the row grows), Action 88 (`Button` danger 24 "Ban"). Rows with 8 or more attempts on lossSoft.
7. **Suspicious IPs (404 Tracker)**: `SectionPanel` title "Suspicious IPs (404 Tracker)", `meta` "4 IPs with 404 errors tracked"; columns IP Address 160, 404 Count 104 (right, tag), First Error 200, Last Error 200, Sample Paths flexible (about 392, "View Paths" toggle as above), Actions 112 (`Button` danger 24 "Ban" and `IconButton` 24 `trash-2` named "Clear 404 Tracker", the dialog's title). Rows with 15 or more on lossSoft.
8. **Security Threshold Settings** (below the fold): `SectionPanel` title "Security Threshold Settings", `meta` "Configure auto-ban thresholds and durations", padding 16. Row 1, the Auto-Ban row on raised (radius 6, 12 padding): "Auto-Ban" 14 / 600 and the state sentence in text2 at left; "Off", `Switch` (Ca1K), "On" at right. Row 2, the five `Field`s (calm labels 14 / 500 with the bracketed suffix in text3 12) in one row of five (224 each, 12 gaps), number `Input`s mono right aligned, duration `SelectTrigger`s; the row at 50% opacity while auto-ban is off. Row 3: `Button` primary 32 "Save Settings" (`save`) at left; the three help lines at its right in 12 text2, each with its bold lead in text at 500. The one primary of the tab.

Login Activity tab: one `SectionPanel` filling the body: title "Login Activity", `meta` "6 login attempts recorded"; actions: `SelectTrigger` 28 (140) "All", `Button` outline 28 "Refresh", `Button` danger-outline 28 "Clear" (`trash-2`, only with history; proposal danger-outline so it does not shout next to Refresh, and it has no confirmation, Q9). `DataTable` density 32: Time 176 (mono 12), Status 104 (`StatusPill`), Type 112 (`Tag` outline mono), Username 128 (mono), IP Address 160 (mono), Broker 128, Device flexible (about 200, the source's own cap; tooltip), Details 160 (12 text2).

Active Sessions tab: one `SectionPanel`: title "Active Sessions", `meta` "3 devices currently logged in", action `Button` outline 28 "Refresh". Columns: Login Time 200, IP Address 160, Broker 128, Device flexible (about 360), Last Seen 200, Status 120 (`Tag` accent soft "This device" / outline "Active").

Dialogs: `Dialog` 400, not closable. "Confirm Unban": body 14 text2 with the address mono 500 in text; footer `Button` outline "Cancel", `Button` primary "Unban". "Clear 404 Tracker": body sentence, then the second line in warning (12, `triangle-alert` 16 is allowed as a leading icon outside the text); footer "Cancel", `Button` danger "Clear".

Tablet landscape (968 x 692): stat strip four cells of 242. Manual ban panel becomes two stacked rows (header-less, each half on its own 48 row, "OR" as a horizontal rule between them; 40 + 48 + 24 + 48 = 160). Tables: Banned IPs drops nothing (IP 144, Reason flexible about 152, Banned At 184 at 12 mono, Expires At 184, Ban Count 80, Created By 88, Action 80); the two tracker tables put First and Last in 12 mono at 168. Settings five fields as 3 + 2.

Tablet portrait (712 x 948): stat strip 2 x 2; manual ban stacked as above; tables become list rows (below); settings fields 2 + 2 + 1.

Phone (390 x 644): PageBand (back 44, sentence two lines). Tabs 44, scrolling if needed. Threats: stat strip 2 x 2 (72 each); "Manual IP Ban" panel with stacked 44 controls (IP Address, Reason, duration select, "Ban IP" danger stretch), the "OR" rule, the "Ban by Host/Domain" title, host input, "Permanent Ban" checkbox row 44, "Ban Host" danger stretch. Then each table as `PhoneListRow`s: Banned IPs row: line 1 IP mono 14 / 500, Ban Count tag at right; line 2 Reason; line 3 "Banned At" and "Expires At" micro labels with their values (or the Permanent tag), Created By; "Unban" outline 44 in the actions slot. Tracker rows: IP and count tag; First and Last; the "View Keys (Hashed)" or "View Paths" 44 toggle opening the mono box full width; Ban (danger 44) and the trash 44. Sort: a `SelectTrigger` 44 "Sort" is **not** added (new control); phone lists keep the source's default order. Settings stacked 44 fields; Save Settings primary stretch 44. Login Activity and Active Sessions as list rows (Status pill, Time at right; Username, IP; Type, Broker; Device on its own line, two lines max). Dialogs as 400-wide centred confirms (they fit 390 minus 16 margins: draw 358).

States to draw: Threats default (auto-ban Off, fields dimmed); auto-ban On (fields live, sentence "IPs exceeding thresholds will be automatically banned"); keys row open; Confirm Unban; Clear 404 Tracker; empty Threats (three empty rows: "No banned IPs", "No invalid API key attempts detected", "No suspicious IPs detected", counts 0); Login Activity with filter Failed; Login Activity empty; Active Sessions; loading (skeleton strip and rows); toasts "IP 198.51.100.23 has been unbanned" and "Please enter an IP address".

### 4.7 Sample data

Addresses are from the documentation ranges (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) and `example.com` style names; never real ones. Settings: auto-ban Off, 404 Error Threshold 100, 404 Ban Duration Permanent, Invalid API Threshold 100, API Ban Duration Permanent, Repeat Offender Limit 2.

Counts: Total Bans 3, Permanent Bans 1, Suspicious IPs 4, Near Threshold 1.

Banned IPs (Banned At descending):

| IP Address | Reason | Banned At | Expires At | Ban Count | Created By |
| --- | --- | --- | --- | --- | --- |
| 203.0.113.45 | Exceeded 404 threshold: 100 errors in 24 hours | 17-12-2026 11:42:19 AM | Permanent | 2 | system |
| 198.51.100.23 | Manual ban | 17-12-2026 09:05:51 AM | 18-12-2026 09:05:51 AM | 1 | manual |
| 192.0.2.77 | Quick ban from dashboard | 16-12-2026 08:14:02 PM | 17-12-2026 08:14:02 PM | 3 | manual |

(The auto-ban reason follows `openalgo/database/traffic_db.py:375`; it shows the history of an earlier day when auto-ban was on.)

Invalid API Key Attempts (threshold 100): 198.51.100.140, 84/100 (loss soft, row lossSoft), 17-12-2026 06:02:11 AM, 17-12-2026 02:28:47 PM, keys `["5f1d…a93c", "c07e…41b8", "9a22…e6d0"]`; 203.0.113.9, 3/100 (outline), 17-12-2026 10:47:30 AM, 17-12-2026 10:48:02 AM, keys `["5f1d…a93c"]`. (Hashes are illustrative fragments; never draw a real key or hash.)

Suspicious IPs (threshold 100): 203.0.113.88, 62/100 (warning soft, row lossSoft), 17-12-2026 03:10:44 AM, 17-12-2026 02:31:09 PM, paths `["/wp-login.php", "/.env", "/admin/config.php", "/xmlrpc.php", "/phpmyadmin/"]`; 198.51.100.61, 17/100 (outline, row lossSoft: 15 or more), 17-12-2026 07:55:20 AM, 17-12-2026 01:02:13 PM; 192.0.2.150, 6/100, 17-12-2026 12:31:08 PM, 17-12-2026 12:33:40 PM; 203.0.113.201, 5/100, 17-12-2026 01:44:51 PM, 17-12-2026 01:45:06 PM.

Login Activity (6):

| Time | Status | Type | Username | IP Address | Broker | Device | Details |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 17/12/2026, 10:15:22 am | success | resume | trader | 192.0.2.10 | zerodha | (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, lik | |
| 17/12/2026, 9:03:10 am | success | oauth | trader | 192.0.2.10 | zerodha | (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTM | |
| 17/12/2026, 9:02:44 am | success | totp | trader | 192.0.2.10 | -- | (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTM | |
| 17/12/2026, 9:02:31 am | failed | totp | trader | 192.0.2.10 | -- | (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTM | invalid_totp |
| 16/12/2026, 9:01:12 am | success | totp_resume | trader | 198.51.100.4 | zerodha | (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1 | |
| 15/12/2026, 11:47:05 pm | failed | password | admin | 203.0.113.45 | -- | (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) C | invalid_credentials |

(Types, statuses and reasons are the server's own words, `openalgo/blueprints/auth.py:504-712`.)

Active Sessions (3, "3 devices currently logged in"): 17/12/2026, 9:03:10 am · 192.0.2.10 · zerodha · Macintosh device string · last seen 17/12/2026, 2:35:02 pm · This device; 17/12/2026, 10:15:22 am · 192.0.2.10 · zerodha · Windows device string · 17/12/2026, 2:30:41 pm · Active; 16/12/2026, 9:01:12 am · 198.51.100.4 · zerodha · iPhone device string · 17/12/2026, 1:12:40 pm · Active.

---

## 5. /logs/traffic, Traffic Dashboard (`pages/monitoring/TrafficDashboard.tsx`)

### 5.1 Who comes here and what for

The self-hoster checking what is hitting the server: the last 100 HTTP requests with their status and duration, errors only when something broke, API traffic only when a strategy misbehaves, and which API endpoints fail or are slow. Paired with Security in the docs' incident workflow ("Confirm the address and attempted paths in Security and Traffic views", `security/ban-ip.md`). No request bodies are stored (docs).

### 5.2 Priority

- 1440 x 900: the scope (All Traffic or API Traffic) and the three counts it drives; the status filter; about 18 of the latest requests. The endpoint statistics one short scroll below.
- 1024 x 768: the same with about 14 rows.
- 390 x 844: scope, counts, filter, then the endpoint statistics (short) before the long request list.

### 5.3 Inventory

- Loading (`:137-143`): spinner replaces the page on first load.
- Root `py-6 space-y-6` (`:146`). Header row, no wrap (`:148-171`): back arrow to /dashboard (`:151-153`); h1 "Traffic Dashboard" with an Activity icon (`:154-157`); subtitle "Monitor HTTP traffic and API requests" (`:159`). Actions: outline "Refresh" (spins, disabled while refreshing, `:162-165`); primary "Export to CSV" (`:166-169`, opens `/traffic/export` in a new tab, `:101-104`; no filters passed).
- Stats `grid-cols-1 md:grid-cols-3 gap-4` (`:174-195`), centred number over label: "Total Requests"; "Error Requests" (destructive); "Avg Duration" (`{n.toFixed(2)}ms`). They follow the tab below (`:120`): All Traffic uses `stats.overall`, API Traffic `stats.api`. Missing values show `0`.
- Card "Traffic Logs", description "{n} requests" (the filtered count) (`:198-204`); at right a 140 select with a Filter icon: All (default), Errors Only (status 400 and up), Success Only (below 400) (`:206-216`).
- Tabs inside the card (`:221-225`): "All Traffic" (default), "API Traffic" (paths starting `/api/v1/`, `:108`).
- Table "Traffic Logs" in a bordered box (`:228-273`), newest first, all rows (the server sends 100, `openalgo/blueprints/traffic.py:79`):

| Header | Cell | Source |
| --- | --- | --- |
| Timestamp | text-sm | `:232`, `:252` |
| Method | badge by method | `:233`, `:253-255` |
| Path | mono 14, max 320, truncated | `:234`, `:256-258` |
| Status | badge, destructive from 400 | `:235`, `:259-263` |
| Duration | `{ms.toFixed(2)}ms` | `:236`, `:264` |
| Client IP | mono 14 | `:237`, `:265` |
| Host | text-sm, max 320, truncated, `-` when missing | `:238`, `:266-268` |

  Empty: "No traffic logs found" (`:242-247`). No alignment classes.
- Card "API Endpoint Statistics", description "Performance breakdown by endpoint", only when the server sends endpoints (`:281-340`); rows with total above 0, sorted by total descending:

| Header | Cell | Source |
| --- | --- | --- |
| Endpoint | mono, `/api/v1/{name}` | `:292`, `:305` |
| Total Requests | number | `:293`, `:306` |
| Errors | destructive badge, or muted `0` | `:294`, `:307-313` |
| Avg Duration | `{ms}ms` | `:295`, `:314` |
| Success Rate | badge `{x.x}%` toned (N/A when total is 0) | `:296`, `:315-331` |

- Toasts: "Failed to load traffic data", "Data refreshed" (0.6). Live: both endpoints polled every 30 s (`:67-73`), whatever tab or filter. Filters and tabs work on the rows in memory.

### 5.4 Markets

No branch (0.8).

### 5.5 Today's layout and what is wrong for a trader

- md: three stat cards in a row; below md they stack; tables scroll sideways; header does not wrap.
- The three counts sit above the card, but they change with the tabs that sit inside the card below them: nothing on screen says the numbers are scoped.
- 100 rows render in full: the API Endpoint Statistics card starts about 3,500 px down. The summary a trader wants after an incident is at the bottom of a long list.
- At 1440 about 9 rows show above the fold (header, stat cards, card header, tabs and the table header take about 520).
- Path and Host cut at 320 even on a 1920 screen.

### 5.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: back `IconButton` 28, the subtitle; right: `Button` outline 32 "Refresh" (loading state), `Button` primary 32 "Export to CSV".
2. **Scope band** 40: `Tabs` size 40, `stretch` false: "All Traffic", "API Traffic". Moved above the counts so the scope reads first (same control, same words; the source puts the tabs inside the table card).
3. **Stat strip**: `StatStrip` size md, three cells of 400: Total Requests, Error Requests (value in loss: an outcome; draw locally until `Stat` takes a loss tone on a non-signed value, or use `tone: 'loss'` if it accepts unsigned), Avg Duration (`41.27ms`). About 80.
4. **Traffic Logs**: `SectionPanel` header 40: title "Traffic Logs", `meta` "100 requests"; actions: `SelectTrigger` 28 (140) with `funnel` and the value ("All", "Errors Only", "Success Only"). The panel is bounded to the fold (it ends at 824) and scrolls inside, header row sticky, so the endpoint table is one page scroll away. `DataTable` density 28, inset 12:

   | Header | Width | Align | Cell |
   | --- | --- | --- | --- |
   | Timestamp | 176 | left | mono 12 |
   | Method | 72 | left | `Tag` neutral mono |
   | Path | flexible (about 464) | left | mono 12, truncate with tooltip |
   | Status | 64 | left | `Tag` mono (loss soft from 400) |
   | Duration | 96 | right | mono, `176.40ms` |
   | Client IP | 136 | left | mono |
   | Host | 168 | left | 12 text, truncate with tooltip, `--` when missing |

   Fold check: 48 + 40 + 80 + 40 + 28 = 236, leaving 588 for 21 rows.
5. **API Endpoint Statistics** (below the fold): `SectionPanel` title "API Endpoint Statistics", `meta` "Performance breakdown by endpoint"; `DataTable` density 28: Endpoint flexible (mono), Total Requests 128 right, Errors 96 right (tag or `0` in text3), Avg Duration 128 right, Success Rate 128 right (tag).

At 1920 (body 1680) the two panels can sit side by side (Traffic Logs 1080, Endpoint Statistics 600) above the fold; optional board.

Tablet landscape (968 x 692): same stack. Traffic table: Timestamp 176, Method 72, Path flexible (about 232), Status 64, Duration 96, Client IP 136, Host 168. Logs panel bounded to the fold (about 13 rows).

Tablet portrait (712 x 948): scope tabs, stat strip three cells of 237, then **API Endpoint Statistics before Traffic Logs** (it is short: about 7 rows) and Traffic Logs as list rows (below). Why: on a narrow screen a bounded inner scroll is awkward, and 100 list rows would bury the summary.

Phone (390 x 644): PageBand (back 44, sentence; row 2 "Refresh" outline 44 and "Export to CSV" primary 44). Scope tabs 44 (two, stretch). Stat strip: three cells of 130 x 72 (values fit: `18,642` mono 18 is 65 wide). Endpoint statistics as rows: line 1 endpoint mono 14, Success Rate tag at right; line 2 micro labels Total Requests, Errors, Avg Duration with values. Then the "Traffic Logs" header with the filter select (44) and list rows: line 1 Path mono 14 / 500 (truncate) and Status tag at right; line 2 Method tag, Duration, Timestamp text3; line 3 Client IP and Host.

States to draw: All Traffic default; API Traffic with Errors Only (the counts change to the API set, meta "4 requests"); empty ("No traffic logs found" under the header; endpoint panel absent when the server sends none); loading; toast "Data refreshed".

### 5.7 Sample data

All Traffic counts: Total Requests 18,642 (source prints `18642`), Error Requests 412, Avg Duration 41.27ms. API Traffic: 6,214, 38, 63.85ms.

Latest requests (first 14 of 100; documentation IPs; `127.0.0.1` is the local strategy runner; `algo.example.com` is the public host):

| Timestamp | Method | Path | Status | Duration | Client IP | Host |
| --- | --- | --- | --- | --- | --- | --- |
| 17-12-2026 02:35:04 PM | POST | /api/v1/positionbook | 200 | 176.40ms | 127.0.0.1 | 127.0.0.1:5000 |
| 17-12-2026 02:35:01 PM | GET | /traffic/api/stats | 200 | 8.12ms | 192.0.2.10 | 127.0.0.1:5000 |
| 17-12-2026 02:35:01 PM | GET | /traffic/api/logs | 200 | 11.64ms | 192.0.2.10 | 127.0.0.1:5000 |
| 17-12-2026 02:34:58 PM | POST | /api/v1/quotes | 200 | 61.27ms | 127.0.0.1 | 127.0.0.1:5000 |
| 17-12-2026 02:33:41 PM | POST | /api/v1/modifyorder | 200 | 121.30ms | 127.0.0.1 | 127.0.0.1:5000 |
| 17-12-2026 02:33:20 PM | GET | /wp-login.php | 404 | 1.12ms | 203.0.113.88 | algo.example.com |
| 17-12-2026 02:32:47 PM | POST | /api/v1/placeorder | 403 | 3.48ms | 198.51.100.140 | algo.example.com |
| 17-12-2026 02:32:08 PM | POST | /api/v1/placeorder | 200 | 312.55ms | 127.0.0.1 | 127.0.0.1:5000 |
| 17-12-2026 02:31:09 PM | GET | /.env | 404 | 0.98ms | 203.0.113.88 | algo.example.com |
| 17-12-2026 02:30:40 PM | GET | /security/stats | 200 | 4.30ms | 192.0.2.10 | 127.0.0.1:5000 |
| 17-12-2026 02:29:11 PM | GET | / | 403 | 0.41ms | 198.51.100.23 | algo.example.com |
| 17-12-2026 02:28:47 PM | POST | /api/v1/funds | 403 | 2.97ms | 198.51.100.140 | algo.example.com |
| 17-12-2026 02:28:30 PM | POST | /api/v1/history | 200 | 1845.60ms | 127.0.0.1 | 127.0.0.1:5000 |
| 17-12-2026 02:27:52 PM | POST | /api/v1/orderbook | 200 | 190.41ms | 127.0.0.1 | 127.0.0.1:5000 |

API Endpoint Statistics (sum 6,214 requests, 38 errors, matching the API counts):

| Endpoint | Total Requests | Errors | Avg Duration | Success Rate |
| --- | --- | --- | --- | --- |
| /api/v1/positionbook | 2,918 | 0 | 176.02ms | 100.0% |
| /api/v1/quotes | 1,806 | 12 | 64.33ms | 99.3% |
| /api/v1/history | 604 | 9 | 845.60ms | 98.5% |
| /api/v1/placeorder | 412 | 6 | 288.14ms | 98.5% |
| /api/v1/funds | 288 | 0 | 152.70ms | 100.0% |
| /api/v1/orderbook | 164 | 0 | 190.41ms | 100.0% |
| /api/v1/cancelorder | 22 | 11 | 205.18ms | 50.0% |

The last row shows the loss tone (below 80%). The 403s are the banned and invalid-key addresses from section 4.7.

---

## 6. /logs/latency, Latency Monitor (`pages/monitoring/LatencyDashboard.tsx`)

### 6.1 Who comes here and what for

A trader asking "how fast do my orders get confirmed, and is it my broker or OpenAlgo?": they read the Orders group (the default and the only one rated Excellent to Slow), compare endpoints and brokers, and open one slow order to see the broker's share against the platform's. Other groups (account and books, market data, options, symbols and settings, tools and alerts, all calls) answer the same for data calls (docs: `new-features/traffic-latency-monitor.md`, "Choose a group").

### 6.2 Priority

- 1440 x 900: the group selector with counts, the group's sentence, the four headline figures, the rating scale and how orders spread across it, the By Endpoint table and the broker comparison; Recent Orders starts at the fold.
- 1024 x 768: selector (scrolling), figures, scale and distribution, top of By Endpoint.
- 390 x 844: selector (scrolling), the four figures 2 x 2, the distribution; tables below as rows.
- Behind a dialog: one call's breakdown ("Details").

### 6.3 Inventory

- Loading: spinner until the first stats answer (`:188-192`). First-load failure (`:174-187`): centred "The latency figures could not be loaded. Check that OpenAlgo is running and try again." and an outline "Try again" with RefreshCw.
- Root `py-6 space-y-6` (`:214`). Header, no wrap (`:216-241`): back arrow to /dashboard; h1 "Latency Monitor" with a Gauge icon; subtitle "How long each kind of call takes, one group of endpoints at a time" (`:227-229`). Actions: outline "Refresh" (spins, disabled; invalidates both queries, `:160-168`), primary "Export to CSV" (opens `/latency/export?group={key}` in a new tab: the group on screen, `:170-172`, `api/latency.ts:165`).
- Group selector (`:104-134`, `:244-247`): `role="group"` named "Endpoint group" (a test pins it, `LatencyDashboard.test.tsx:134`); one small button per group from the server, the selected one filled (`aria-pressed`), each with a count badge (en-IN grouping). Hidden when an older server sends no groups. Under it the group's sentence, 14 muted (`:246`). Groups and sentences come from the server (`openalgo/database/latency_groups.py:78-204`), in this order: Orders ("Placing, changing and cancelling orders. These are the calls a trade waits on."), Account and books ("Order status, positions, holdings, funds and the order and trade books."), Market data ("Quotes, depth and price history. A history call returns a large response and is expected to be the slowest."), Options ("Option chain, Greeks and option symbol lookups."), Symbols and settings ("Symbol search, expiry dates, the market calendar and settings. These are answered from OpenAlgo's own data."), Tools and alerts ("Portfolio, SIP and sector analysis, the strategy module and alert messages."), Other (only when present: "Calls that are in none of the groups above."), All calls ("Every recorded call together. Orders and data calls take very different times, so read the groups for a figure you can act on.").
- Everything below fades to 60% (`aria-busy`) while a newly picked group loads; the previous group's figures stay (`:199`, `:249-252`).
- Stats `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4` (`:254-352`), each card: muted label, 24 bold value, 12 caption, faded 32 icon at right:

| Label (rated / unrated) | Value | Caption | Colour | Source |
| --- | --- | --- | --- | --- |
| Orders Tracked / Calls Tracked | count | "All time" or "Kept for 7 days" | primary | `:255-266`, `:203` |
| Success Rate | `{x.x}%` | "{n} failed" | green-500 | `:268-283` |
| Average Confirmation Time / Average Response Time | `{ms}` | "End-to-end order confirmation" / "From request to response" | by rating, orders only | `:285-306` |
| Fast Orders (orders only) | `{x.x}%` | "Under 150ms (Target: 95%)", plus a 64 round meter with the rounded percent | green from 95, yellow from 85, red below | `:308-335` |
| Typical Call (Median) (other groups) | `{ms}` | "Slowest 1% took {ms} or more" | text | `:337-350` |

- Empty notice when the group has no records (`:354-361`): "No orders have been recorded yet." or "No calls have been recorded here.", followed by " Other calls have been: choose a group above to see them." when another group holds calls.
- Orders only, with records (`:364-434`): card "Performance Levels", description "Total end-to-end time from order submission to confirmation"; four pairs `grid-cols-2 md:grid-cols-4`: Excellent "Under 150ms", Good "150-250ms", Acceptable "250-400ms", Slow "Over 400ms" (badges green, yellow, orange, destructive). Card "Latency Distribution" (only when any order is banded), description "Every order recorded, by how fast it was confirmed"; four blocks `grid-cols-2 md:grid-cols-4`: label and bold count on one line, a 16 rounded bar filled to the share in the band colour, the share `x.x%` (`SpeedBand`, `:77-101`): labels "Excellent (<150ms)", "Good (150-250ms)", "Acceptable (250-400ms)", "Slow (>400ms)".
- Card "By Endpoint" (when the group has endpoints), description "Each endpoint in {Orders} on its own. The median and the slowest 1% cover the last 30 days." (`:437-487`). Columns: Endpoint (semibold), Orders or Calls, Failed, Average (badge by rating), Median (P50), Slowest 1% (P99), Broker (the broker's share, `avg_rtt`), OpenAlgo (the platform's share, `avg_overhead`).
- Card "Broker Performance Comparison", description "{Orders} by broker" (`:490-550`). Columns: Broker (semibold), Avg Latency (badge), Median (P50), Slowest 1% (P99), Fast Orders % (orders only), Total Orders or Total Calls, Performance (orders only: a 96 x 8 bar, green under 150, yellow under 250, else red, width `(400 - avg) / 400`).
- Card "Recent Orders" or "Recent Calls", description "The {n} most recent {orders} in {Orders}" (`:553-614`); up to 100 rows (`openalgo/blueprints/latency.py:239`). Columns: Time, Order ID or Reference (mono), Broker (`N/A` when missing), Symbol (semibold, `N/A`), Endpoint (outline badge, the endpoint's name), Latency (badge by rating), Status (solid green "SUCCESS" or a destructive badge with the word), unlabelled 80 column with a ghost "Details". Empty: "No orders recorded yet" / "No calls recorded here".
- Dialog (`:618-743`), max 672: title "Order Latency Breakdown" / "Latency Breakdown"; description "Detailed latency analysis for order {id}" / "Where the time of this {Endpoint} call went". Two small cards: "Order ID" or "Endpoint" (mono) and "Performance" (the rating word in its colour) or "Result" (the status). "Where the time went" (h4). Muted block: "Total Confirmation Time" / "Total Response Time", sub "What you experience end-to-end", the total at right; orders only, a `Progress` scaled to 500 ms. "This consists of:". Indented block "Broker API Call" with an "HTTP" outline chip, sub "Network latency + broker processing", value; orders only three lines "Network round-trip time", "Broker risk checks & validation", "Exchange order submission". Indented block "Platform Processing" with an "OpenAlgo" chip, sub "Authentication, validation & response formatting", value. Highlighted "Total Latency" box (primary tint, 2px primary border) with the total. When the call recorded an error: a destructive strip with XCircle and the error text. No footer buttons.
- Toasts: "Data refreshed". Live: stats and records every 30 s (`:33-34`, `:144-155`).
- The docs screenshot is older: it shows "Order Latency Monitor", "Track how fast brokers confirm your orders", "Total Orders Tracked", "Breakdown of order speeds", "Latency breakdown by broker" and no group selector. The code wins.

### 6.4 Markets

No branch (0.8). A Delta account fills the Broker columns with `deltaexchange` and the Symbol column with `BTCUSDFUT`; the bands and words do not change.

### 6.5 Today's layout and what is wrong for a trader

- md: stats 2 columns, lg 4; scale and distribution 2 columns on phones, 4 from md; tables scroll sideways below md; header does not wrap.
- Six cards stack: the stats (about 110), the scale card (about 130) and the distribution card (about 150) put By Endpoint near y 800 at 1440, so **no table is above the fold**; Recent Orders starts about 1,400 down.
- The scale and the distribution are two cards that say the same four bands twice.
- Four ad hoc colours (green, yellow, orange, red) plus a green "SUCCESS" fill and a primary-tinted total: colour is everywhere, so the slow orders do not stand out.
- The round meter is a linear progress bar squeezed into a circle.
- The group buttons wrap onto two lines on a tablet and read as filters, not as the scope of everything below.

### 6.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: back `IconButton` 28, the subtitle; right: `Button` outline 32 "Refresh", `Button` primary 32 "Export to CSV".
2. **Group band** 40: `Tabs` (Ca1J) size 40, `stretch` false, `items` = the groups with `count` (mono, en-IN grouping): Orders 686, Account and books 4,212, Market data 2,604, Options 318, Symbols and settings 1,045, Tools and alerts 37, All calls 8,902. The tab underline marks the group (the current thing); it keeps `role="group"`, the name "Endpoint group" and `aria-pressed` at implementation. Why tabs: one choice scopes the whole page, which is what tabs say; seven fit 1200 on one line.
3. **Group sentence band** 32: the group's sentence, 14 text2, left, 16 padding.
4. Everything from here fades to 60% while switching (draw a "switching" board).
5. **Stat strip**: four cells of 300, size md, local Stat-anatomy cells (the tones below need warning and rating tones `Stat` lacks): Orders Tracked 686 / "All time"; Success Rate 97.4% / "18 failed" (ink: a high success rate is not money; Q8); Average Confirmation Time 118.02ms / "End-to-end order confirmation" (in the rating tone, Excellent = profit); Fast Orders 91.3% / "Under 150ms (Target: 95%)" in warning (85 to 94.9), with a **RingMeter** 48 at the cell's right showing "91%". About 88.
6. **Scale and spread** (orders only), one row 152 high: left `SectionPanel` 360 "Performance Levels", `meta` none, body: the source description as the first line (12 text2), then four 28 rows, each a rating `Tag` (Excellent profit, Good info, Acceptable warning, Slow loss, soft) and its range (12 text2: "Under 150ms", "150-250ms", "250-400ms", "Over 400ms"). Right `SectionPanel` 840 "Latency Distribution", description line, then four **SpeedBandCell**s of 210 on hairlines: label and count on one line ("Excellent (<150ms)" 12 text, count mono 14 / 500 right), a 4px bar (`Progress` Ca11 with the rating tone; the source draws 16 rounded), the share `91.3%` mono 12 text2.
7. **By Endpoint**: `SectionPanel` title "By Endpoint", `meta` = the description sentence (it is long: let it truncate in the header at 1440 and show in full on the second line on tablet). `DataTable` density 28: Endpoint flexible (about 424, 12 / 500), Orders 96 right, Failed 80 right, Average 112 right (`Tag` rating tone, mono), Median (P50) 112 right, Slowest 1% (P99) 128 right, Broker 112 right, OpenAlgo 112 right.
8. **Broker Performance Comparison**: `SectionPanel` title, `meta` "Orders by broker"; `DataTable` density 28: Broker flexible, Avg Latency 112 right (tag), Median (P50) 112 right, Slowest 1% (P99) 128 right, Fast Orders % 112 right, Total Orders 112 right, Performance 128 (a 96 x 4 bar on raised, fill in profit under 150, warning under 250, else loss).
9. **Recent Orders**: `SectionPanel` title "Recent Orders", `meta` "The 8 most recent orders in Orders"; `DataTable` density 28: Time 184 (mono 12), Order ID 152 (mono), Broker 128, Symbol flexible (about 232, mono 500), Endpoint 176 (`Tag` outline, sans), Latency 112 right (tag), Status 104 (`StatusPill`), (unlabelled) 88 (`Button` ghost 24 "Details").

   Fold check: 48 + 40 + 32 + 88 + 152 + (40 + 28 + 6 x 28) + (40 + 28 + 28) = 692; Recent Orders' header lands at 692 and its first rows at the fold.
10. **Breakdown dialog**: `Dialog` (Ca15) 640, closable, title and description as the source. Body: two cells side by side on hairlines (micro label "Order ID" or "Endpoint" over the value mono 14 / 500; micro label "Performance" over the rating word in its tone at 18 / 600, or "Result" over the status). "Where the time went" 14 / 600. A raised block (radius 6, 12 padding): "Total Confirmation Time" 14 / 500 with "What you experience end-to-end" 12 text2 under it, the total mono 18 / 500 at right; orders: `Progress` 4 (value = total / 500) in the rating tone. "This consists of:" 12 text2. Two indented rows (16 inset, raised, radius 6): "Broker API Call" with `Tag` outline "HTTP", its sub line, value mono 14 / 500; orders: the three plain lines under it in 12 text2. "Platform Processing" with `Tag` outline "OpenAlgo", sub, value. "Total Latency" block: surface with a 1px lineStrong outline (the source's primary tint and border would make the accent colour data), label 14 / 600, value Data large 24 in ink. Error: `InlineAlert` loss with the error text.

Other groups (draw Market data): the cell labels switch (Calls Tracked / "Kept for 7 days"; Average Response Time / "From request to response", ink; Typical Call (Median) / "Slowest 1% took 1912.40ms or more"); no Performance Levels, no Latency Distribution; tables use Calls; no Fast Orders % or Performance columns; Recent Calls with Reference; rating tags become outline neutral.

Tablet landscape (968 x 692): group tabs scroll horizontally with a fade at the right edge; stat strip four cells of 242 (RingMeter 40); Performance Levels 320 and Distribution 648 (four cells of 162); tables keep their columns at narrower widths (By Endpoint: Endpoint about 200; Recent Orders: Endpoint tag truncates with tooltip).

Tablet portrait (712 x 948): stat strip 2 x 2; Performance Levels as one row of four tag-and-range pairs above the Distribution's four cells (2 x 2); tables as list rows (below).

Phone (390 x 644): PageBand (back 44, sentence on two lines; row 2 "Refresh" and "Export to CSV" 44). Group tabs 44, scrolling. Sentence band (wraps). Stat strip 2 x 2 (four cells 195 x 80; RingMeter 32). Performance Levels as a 2 x 2 grid of tag-and-range; Distribution 2 x 2. By Endpoint rows: line 1 endpoint name 14 / 500 and the Average tag at right; line 2 micro labels Orders, Failed, Median (P50), Slowest 1% (P99) with values; line 3 Broker and OpenAlgo. Broker rows likewise with the Performance bar full width under them. Recent rows: line 1 Symbol mono 14 / 500 and the Endpoint tag, Latency tag at right; line 2 Time and Order ID; line 3 Broker, Status pill, and "Details" (ghost 44) in the actions slot. Dialog as a full-height sheet.

States to draw: Orders default; Market data group; switching (60%); empty Orders with " Other calls have been: choose a group above to see them."; first-load error (`ErrorState` Ca18: message as the source, action "Try again"); loading; dialog for an order (Acceptable) and for a History call; older server (no group band, figures only).

### 6.7 Sample data

Groups and counts: as item 2 above (sum 8,902).

Orders figures: Orders Tracked 686, All time; Success Rate 97.4%, 18 failed; Average Confirmation Time 118.02ms (Excellent); Fast Orders 91.3% (meter 91%). Distribution: Excellent (<150ms) 626, 91.3%; Good (150-250ms) 41, 6.0%; Acceptable (250-400ms) 13, 1.9%; Slow (>400ms) 6, 0.9%.

By Endpoint (Orders; Average = Broker + OpenAlgo):

| Endpoint | Orders | Failed | Average | Median (P50) | Slowest 1% (P99) | Broker | OpenAlgo |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Place order | 512 | 9 | 116.80ms | 104.22ms | 382.10ms | 101.35ms | 15.45ms |
| Smart order | 64 | 2 | 128.90ms | 112.40ms | 410.75ms | 112.06ms | 16.84ms |
| Cancel order | 52 | 4 | 109.75ms | 98.30ms | 301.44ms | 95.92ms | 13.83ms |
| Modify order | 48 | 3 | 121.30ms | 108.60ms | 355.20ms | 106.71ms | 14.59ms |
| Close position | 6 | 0 | 142.10ms | 138.25ms | 190.60ms | 125.30ms | 16.80ms |
| Options order | 4 | 0 | 131.55ms | 129.90ms | 168.20ms | 115.02ms | 16.53ms |

(Endpoint names are the server's labels, `latency_groups.py:88-100`.) Broker Performance Comparison: zerodha, 118.02ms (Excellent), 105.10ms, 389.40ms, 91.3%, 686, bar 70.5% in profit.

Recent Orders (8): 17/12/2026, 02:33:41 pm · 251217000482137 · zerodha · RELIANCE · Modify order · 121.30ms · SUCCESS; 17/12/2026, 02:32:08 pm · 251217000482137 · zerodha · RELIANCE · Place order · 312.55ms (Acceptable) · SUCCESS; 17/12/2026, 02:05:41 pm · 251217000431902 · zerodha · SBIN · Place order · 104.22ms · SUCCESS; 17/12/2026, 01:48:12 pm · 251217000418755 · zerodha · RELIANCE · Smart order · 128.90ms · SUCCESS; 17/12/2026, 11:20:33 am · 251217000226410 · zerodha · NIFTY29DEC2626000CE · Place order · 97.84ms · SUCCESS; 17/12/2026, 10:02:17 am · 251217000117384 · zerodha · INFY · Place order · 168.42ms (Good) · SUCCESS; 17/12/2026, 09:31:05 am · 251217000052216 · zerodha · SBIN · Place order · 91.06ms · SUCCESS; 16/12/2026, 03:12:55 pm · unknown · zerodha · ITC · Place order · 482.70ms (Slow) · FAILED. (The traffic sample's 312.55ms and 121.30ms are the same two calls.)

Order dialog (the 02:32:08 pm row): Order ID 251217000482137, Performance Acceptable; Total Confirmation Time 312.55ms, bar 62.5%; Broker API Call 289.40ms; Platform Processing 23.15ms; Total Latency 312.55ms. Failed row's dialog adds the error strip "Order rejected by broker: insufficient margin" (illustrative text: the broker supplies its own words).

Market data group: Calls Tracked 2,604, Kept for 7 days; Success Rate 99.2%, 21 failed; Average Response Time 214.36ms; Typical Call (Median) 58.90ms, "Slowest 1% took 1912.40ms or more". By Endpoint: Quote 1,806 / 12; Multiple quotes 140 / 0; Market depth 52 / 0; History 604 / 9; Ticker 2 / 0 (sum 2,604, 21 failed). History dialog: "Latency Breakdown", "Where the time of this History call went", Endpoint History, Result SUCCESS, Total Response Time 1845.60ms, Broker API Call 1812.33ms, Platform Processing 33.27ms.

---

## 7. /health, System Health Monitor (`pages/HealthMonitor.tsx`)

### 7.1 Who comes here and what for

The self-hoster when the app feels slow, after a crash, or when an alert appears: is the server healthy now (one word), are file descriptors, memory, database and WebSocket connections and threads within limits, how did they move over six hours, which process holds the memory, and which alerts need acknowledging. Updates every 10 seconds while the tab is visible and Auto is on.

### 7.2 Priority

- 1440 x 900: the status word with its time, any active alert with Acknowledge, the five current figures, both six-hour charts, the four stats lists. Processes, threads and recent samples below.
- 1024 x 768: status, alerts, five figures, both charts side by side.
- 390 x 844: status, alerts, five figures (2 + 2 + 1), the first chart.

### 7.3 Inventory

- Loading (`:382-388`): a spinner centred in a full-viewport block until the first answer. Each metric card also shows a small spinner while `currentMetrics` is missing (`:110-113`), which after a failed first load is forever.
- Root `container mx-auto p-6 space-y-6` (`:391`). Header, no wrap (`:393-418`): h1 "System Health Monitor" at 30 (`:395`), subtitle "Real-time infrastructure monitoring • Updates every 10 seconds" (`:396-398`). No back link. Actions, all small (`:400-417`): outline "Refresh" (spins, disabled while refreshing; toast on success), "Auto: ON" filled or "Auto: OFF" outline (Activity icon) toggling polling, outline "Export CSV" (Download; opens the 24-hour CSV in a new tab and toasts).
- Status banner (`:421-440`), only with metrics: tinted strip by overall status; StatusIcon (CheckCircle, AlertCircle, XCircle, WifiOff for unknown, `:129-134`); "System Status: PASS" (WARN, FAIL) bold; "Last updated (IST): {date time}".
- Metric cards `grid gap-4 md:grid-cols-2 lg:grid-cols-5` (`:443-506`), `MetricCard` (`:91-127`): muted title, 24 bold value coloured by status, 12 caption, faded 32 icon:

| Title | Value | Caption | Icon | Source |
| --- | --- | --- | --- | --- |
| File Descriptors (or "Process Handles" when the server sends no limit) | "{count} / {limit}" (or "{count}") | "{x.x}% used" (or "threshold: OK", or the status word) | HardDrive | `:444-463` |
| Memory Usage | "{x.x} MB" | "{x.x}% of system" | MemoryStick | `:464-475` |
| Database Connections | count | "Active connections" | Database | `:476-483` |
| WebSocket Connections | count | "{n} symbols" | Network | `:484-493` |
| Active Threads | count | "{n} stuck" or "None stuck" | Server | `:494-505` |

- Charts `grid gap-4 lg:grid-cols-2` (`:509-531`): "File Descriptors (6h)", description "Historical FD usage over the last 6 hours"; "Memory Usage (6h)", description "Historical memory consumption in MB over the last 6 hours". Each a 300 high openalgo-charts line chart (`:187-217`): one 2px line with a current-value tag in the line's colour, no grid, no time navigator, no branding, no keyboard shortcuts; axis in IST by the engine's default; file descriptors as integers, memory with 2 decimals; at most 1,200 points; re-themed in place with light, dark and Analyzer. Accessible names "File descriptors over the last 6 hours", "Memory usage in MB over the last 6 hours" (`:312`, `:321`).
- Stats `grid gap-4 md:grid-cols-2 lg:grid-cols-4` (`:534-680`), four cards of label and value rows (24-hour window):
  - "File Descriptor Stats": Current:, Average: (1 decimal), Min / Max:, Warnings: (yellow), Failures: (red).
  - "Memory Stats": Current:, Average:, Min / Max: (all "x.x MB"), Warnings:, Failures:.
  - "Connection Stats": DB Current:, DB Average:, WS Current:, WS Average:, Threads:.
  - "Status Summary": Overall (Pass/Warn/Fail):, DB Warn/Fail:, WS Warn/Fail:, Threads Warn/Fail: (values "a/b/c" or "a/b", `-` when absent).
- Card "Top Memory Processes", description "Highest RSS memory usage across the host" (`:683-718`): Process, PID (right, mono 12, `-`), RSS (MB) (right), VMS (MB) (right), Mem % (right, 2 decimals). Empty: "No process data available.".
- Card "Thread Details", description "Recent thread snapshot from the application" (`:721-754`): Thread, ID (right, mono 12), Daemon (right, Yes or No), Alive (right). Empty: "No thread details available.".
- Card "Active Alerts ({n})" with a red border and red title (AlertCircle), description "System health alerts requiring attention", only when there are alerts (`:757-800`): rows tinted by severity, StatusIcon, the type upper-cased with underscores as spaces ("MEMORY WARN"), the message (server text such as "Memory usage elevated: 512.4 MB (threshold: 500 MB)", `openalgo/utils/health_monitor.py:300`), outline "Acknowledge" when not yet acknowledged.
- Card "Recent Metrics", description "Last 20 samples from the monitoring system" (`:803-854`): Time (mono 12), FDs, Memory (MB), DB Conns, WS Conns, Threads (all right), Status (badge). No empty row (the body is simply empty).
- Toasts: 0.6. Live: four endpoints together every 10 s while Auto is on and the browser tab is visible (`:77`, `:280-299`).

### 7.4 Markets

No branch (0.8). The banner's "(IST)" is the server's zone for every broker.

### 7.5 Today's layout and what is wrong for a trader

- md: metric cards 2 columns, lg 5; charts side by side from lg; stats 2 columns at md, 4 at lg; header does not wrap; tables are not in the bordered box the other pages use.
- At 1440 the banner and the five cards fit, but the charts end near y 900 and the stats are below the fold.
- **Active Alerts, the only thing that asks for action, sits under the processes and threads tables**, about 1,700 down. A trader sees "WARN" in the banner and has to hunt for why.
- Green numbers everywhere when all is well: colour does not single out the one figure that is in trouble.
- "Auto: ON" is a filled primary-looking button that is really a state.
- The 30 px title and missing back link set it apart from its siblings.

### 7.6 Proposed v3 layout

Desktop 1440 (body 1200 x 824):

1. **PageBand** 48: the subtitle sentence; right: `Button` outline 32 "Refresh" (loading state), the Auto toggle 32 ("Auto: ON" drawn as a toggled button: accentSoft ground, 1px accent outline, accent label and `activity` icon; "Auto: OFF" as outline. Local until `Button` has an on state. Accent because it marks "what is on"), `Button` outline 32 "Export CSV". No primary, as today.
2. **Status band** 40: `InlineAlert` (Ca14) tone profit / warning / loss as a full-width band (radius 0, tone hairline below): status icon 16, "System Status: PASS" 14 / 600 in text, then "Last updated (IST): 17/12/2026, 02:35:10 pm" 12 text2 on the same line, right of it.
3. **Active Alerts** (only when there are alerts), moved up to sit under the status that it explains: `SectionPanel` title "Active Alerts (1)" in loss, `meta` "System health alerts requiring attention"; one 48 row per alert on the severity's soft ground: icon 16, type 14 / 500 ("MEMORY WARN"), message 12 text2, `Button` outline 24 "Acknowledge" at the right.
4. **Metric strip**: `StatStrip` five cells of 240, size md, each: a 6px status dot then the label (micro), the value mono 18 / 500 (ink for pass, warning for warn, loss for fail, text2 for unknown), the caption 12 text2. No icons. About 80.
5. **Charts row**: two `SectionPanel`s of 600 on a shared hairline: "File Descriptors (6h)" and "Memory Usage (6h)", `meta` = their descriptions; body a **MetricLineChart** 600 x 240 (16 padding: plot 568 x 208): file descriptors line in info, memory line in text (proposal Q7); last-value tag in the line colour with onFill or onInk text; value scale at the right (system sans 12, text2: file descriptors 360 to 460 in 20s; memory 400.00 to 500.00); time scale at the bottom every hour 09:00 to 14:00. Panel height 40 + 272 = 312.
6. **Stats row**: four `SectionPanel`s of 300 with header 36 and a `KeyValueList` (density 28, labels as the source with their colons, values mono right): "File Descriptor Stats", "Memory Stats", "Connection Stats", "Status Summary". Warnings values in warning, Failures in loss (as the source), only when above 0; 0 stays ink. 36 + 5 x 28 + 8 = 184.

   Fold check (no alert): 48 + 40 + 80 + 312 + 184 = 664: the stats row ends at 664; processes and threads begin above the fold. With one alert (40 + 48 = 88) the stats row still ends at 752.
7. **Processes and threads**, side by side, 600 each: "Top Memory Processes" (`DataTable` density 28: Process flexible, PID 96 right mono, RSS (MB) 104 right, VMS (MB) 104 right, Mem % 88 right) and "Thread Details" (Thread flexible, ID 160 right mono, Daemon 80 right, Alive 80 right). Empty: the source's sentence in the panel body, 14 text2 (`EmptyState` without icon or button would be heavier than the source).
8. **Recent Metrics**: full width, `meta` "Last 20 samples from the monitoring system"; density 28: Time 160 (mono), FDs 120 right, Memory (MB) 120 right, DB Conns 120 right, WS Conns 120 right, Threads 120 right, Status flexible (`Tag` soft by status, label as sent: pass, warn, fail).

Tablet landscape (968 x 692): status band; alerts; metric strip five cells of 193 (labels micro, they fit: "WEBSOCKET CONNECTIONS" condensed at 12 is about 150); charts side by side 484 x 200; stats 2 x 2; processes and threads stacked; Recent Metrics.

Tablet portrait (712 x 948): metric strip 3 + 2 (cells 237 and 356); charts stacked full width 712 x 200; stats 2 x 2; processes and threads stacked.

Phone (390 x 644): PageBand: sentence (two lines), then "Refresh" (outline 44), "Auto: ON" (44), "Export CSV" (outline 44) in one row (about 96 + 100 + 116 plus gaps, fits 366). Status band wraps to two lines (status, then the time). Alerts as rows with "Acknowledge" 44. Metric strip 2 + 2 + 1 (the fifth full width), cells 72. Charts stacked 390 x 200 (`compact` scales: fewer labels). Stats as four `KeyValueList`s stacked. Tables as rows: process (name, PID; RSS, VMS, Mem %), thread (name, ID; Daemon, Alive), recent metric (Time and Status; FDs, Memory, DB, WS, Threads in one mono line with micro labels).

States to draw: PASS default; WARN with one alert; Auto OFF; first-load failure (toast "Failed to fetch health metrics", metric cells as skeletons, no status band, charts empty: draw what the source shows, the spinners become skeletons); loading; "Process Handles" variant (no limit: value "412", caption "threshold: OK").

### 7.7 Sample data

PASS board, 17 Dec 2026, 14:35:10 IST. "System Status: PASS", "Last updated (IST): 17/12/2026, 02:35:10 pm".

| Cell | Value | Caption | Status |
| --- | --- | --- | --- |
| File Descriptors | 412 / 1024 | 40.2% used | pass (warn from 700) |
| Memory Usage | 486.2 MB | 3.0% of system | pass (warn from 500) |
| Database Connections | 4 | Active connections | pass |
| WebSocket Connections | 2 | 48 symbols | pass |
| Active Threads | 38 | None stuck | pass |

(Thresholds: `openalgo/utils/health_monitor.py:46-55`.)

Stats (24 h): File Descriptor Stats: Current: 412, Average: 398.6, Min / Max: 352 / 455, Warnings: 0, Failures: 0. Memory Stats: Current: 486.2 MB, Average: 471.9 MB, Min / Max: 402.7 / 486.2 MB, Warnings: 0, Failures: 0. Connection Stats: DB Current: 4, DB Average: 3.8, WS Current: 2, WS Average: 1.9, Threads: 38. Status Summary: Overall (Pass/Warn/Fail): 8640/0/0, DB Warn/Fail: 0/0, WS Warn/Fail: 0/0, Threads Warn/Fail: 0/0.

Charts: file descriptors from 08:35 to 14:35 IST between 352 and 455, mostly flat near 400 with a rise at 09:15 (market open) and steps when the trader opened the terminal; memory a slow climb from 402.7 to 486.2 MB with small saw teeth every 20 minutes.

Top Memory Processes: python3 · 48211 · 486.2 · 1912.4 · 3.04; caddy · 1022 · 64.8 · 1408.2 · 0.41; systemd-journald · 312 · 52.1 · 118.6 · 0.33; sshd · 980 · 9.4 · 17.8 · 0.06; cron · 744 · 3.1 · 9.2 · 0.02 (figures print as the source does: one or two decimals, no grouping).

Thread Details: MainThread · 140213874651968 · No · Yes; HealthMonitor · 140213601814272 · Yes · Yes; WebSocketProxy · 140213593421568 · Yes · Yes; ZMQ-Subscriber · 140213585028864 · Yes · Yes; ThreadPoolExecutor-0_0 · 140213576636160 · Yes · Yes.

Recent Metrics: twenty rows from 02:35:10 pm back to 02:32:00 pm every 10 seconds: FDs 410 to 412, Memory (MB) 485.9 to 486.2, DB Conns 4, WS Conns 2, Threads 38, Status pass.

WARN board: Memory Usage 512.4 MB, 3.2% of system, warn; "System Status: WARN"; Active Alerts (1): MEMORY WARN, "Memory usage elevated: 512.4 MB (threshold: 500 MB)", Acknowledge; Memory Stats Warnings: 3; Status Summary Overall 8637/3/0; the last three Recent Metrics rows warn.

---

## 8. Boards to draw

Every board in Live dark, Live light and Analyzer, side by side, 120 apart (spec 8). Desktop boards 1440 x 900 with the fold at 900; tablet 1024 x 768 and 768 x 1024; phone 390 x 844. Suggested page components, each `(theme, device, state)`: `PageLogsIndex`, `PageLiveLogs`, `PageSandboxLogs`, `PageSecurity` (plus `tab`), `PageTraffic` (plus `tab`, `filter`), `PageLatency` (plus `group`), `PageHealth`.

| Screen | Desktop | Tablet | Phone | States (desktop unless noted) |
| --- | --- | --- | --- | --- |
| /logs | default | landscape, portrait | default | focus on a tile |
| /logs/live | today | landscape (one row open), portrait | list, one row open, Filters sheet | row open; page 6 of 11; empty; loading; toasts |
| Sandbox | default | landscape, portrait | list, Filters sheet, dialog sheet | dialog; filtered (one day); empty; loading |
| /logs/security | Threats | landscape, portrait | Threats, Login Activity | auto-ban On; keys open; Confirm Unban; Clear 404 Tracker; empty Threats; Login Activity (Failed filter, empty); Active Sessions; loading; toasts |
| /logs/traffic | All Traffic | landscape, portrait | default | API Traffic + Errors Only; empty; loading; toast |
| /logs/latency | Orders | landscape, portrait | Orders, dialog sheet | Market data; switching; empty Orders; error; order dialog; History dialog; older server |
| /health | PASS | landscape, portrait | PASS | WARN with alert; Auto OFF; first-load failure; Process Handles |

No crypto row (0.8). Optional 1920 boards: Traffic (panels side by side) and Live Logs (Source column wide).

## 9. Open questions for the owner

1. Avatar initial: R (spec section 7, used here) or T (books-a and books-b, for "trader")?
2. Back arrows: keep today's targets (/dashboard on Security, Traffic, Latency) or send all four to /logs? Recommend /logs.
3. Live Logs: the row disclosure is a chevron named "View Request/Response Data" (the words survive as tooltip and accessible name, not as visible text). Acceptable, or keep a visible labelled button?
4. Five time formats across the family (0.3.3). Keep as is for the reskin (drawn so), or unify later in the server?
5. Sandbox "Error": loss dot (as drawn) or keep the source's yellow (warning) because a sandbox error is a thing to fix, not a loss?
6. Latency ratings: Excellent profit, Good info, Acceptable warning, Slow loss (the source's orange has no token). Agree?
7. Health chart lines: info and text instead of the fixed blue and green hex. Agree?
8. Counts that today carry a colour with no money meaning (Security Total Bans red, Permanent Bans yellow, Suspicious IPs blue, Near Threshold purple; Latency Success Rate green): drawn in ink. Agree?
9. Login Activity "Clear" wipes the history with no confirmation (behaviour kept); drawn as danger-outline so it does not sit loud beside Refresh. Agree, and should it get a confirm later?

## 10. What a designer must not miss

- `/analyzer` and `/logs/sandbox` are one screen: draw it once.
- "Live Trading Logs" is not a stream: draw no live dot or "Live" tag on it. Only Security counts (30 s), Traffic (30 s), Latency (30 s) and Health (10 s) refresh by themselves.
- Sandbox counts always cover the last 24 hours while its table follows the dates: keep "Last 24 hours" under Total Requests.
- Traffic's three counts follow the All Traffic / API Traffic tabs: put the tabs above the counts.
- Security: the Auto-Ban switch only takes effect on "Save Settings"; the fields are at 50% while it is off. "Clear" on Login Activity has no confirm.
- Health: move "Active Alerts" up under the status band.
- Request values in Live Logs and Sandbox print exactly as sent; Product stays in Live Logs for every broker.
- Only `heart-pulse` is missing from the curated icon set.
- No crypto variant; columns still fit `CRYPTO`, `BTC26DEC2698000CE`, `deltaexchange` and 8-decimal prices.
- Sample IPs only from 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24; no real key, hash, name or email anywhere.
