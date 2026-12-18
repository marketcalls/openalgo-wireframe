# Recon: admin, messaging integrations, logs and health pages

Source: `openalgo/frontend/src` (React 19, Tailwind v4, shadcn-style primitives in `components/ui`). Read-only reconnaissance of what the code renders today. Nothing was run in a browser; every statement comes from reading the files named. Pixel values are Tailwind defaults (`h-8` = 32 px and so on).

Routes covered (22): `/admin`, `/admin/freeze`, `/admin/holidays`, `/admin/timings`, `/admin/diagnostics`, `/admin/remote-mcp`, `/admin/device-sign-in`, `/telegram`, `/telegram/config`, `/telegram/users`, `/telegram/analytics`, `/whatsapp`, `/alerts`, `/slack`, `/discord`, `/logs`, `/logs/live`, `/logs/sandbox`, `/logs/security`, `/logs/traffic`, `/logs/latency`, `/health`.

What I did not read: the `*.test.tsx` files, the bodies of `api/admin.ts`, `api/whatsapp.ts`, `api/health.ts`, `api/alerts.ts`, `api/latency.ts` and the `types/*` files (only the imports and the fields the pages use), `components/layout/AccountControls.tsx`. Event handler bodies in `TelegramUsers.tsx` (55 to 150), `TelegramConfig.tsx` (50 to 88) and `SecurityDashboard.tsx` (144 to 296 and 316 to 590) were skimmed by grep for API calls, timers and toasts only; their JSX was read in full.

This file was checked a second time against the source on 2026-12-17. One statement was corrected (the browser tab title of `/analyzer`, section 18) and one was made more exact (when `/logs/live` refetches, section 17).

---

## 0. What wraps every one of these pages

All 22 routes sit inside `<Route element={<Layout />}>` in `App.tsx` (lines 205 to 331). None uses `FullWidthLayout`. The general shell is described in `recon/shell-and-routes.md`; the points that matter here:

- `components/layout/Layout.tsx`: sticky 56 px `Navbar`, then `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1">`, then `Footer` (hidden below 768 px), then `MobileBottomNav` (below 768 px only, 64 px high, four items: Dashboard, Orderbook, Tradebook, Positions).
- Width: `container` is Tailwind's default (no override in `index.css`), so content is capped at each breakpoint and never exceeds 1536 px. On a 1920 px screen there is about 190 px of empty gutter each side. None of the 22 pages is full width.
- Five pages narrow themselves further or nest a second container inside the layout's:
  - `/whatsapp`: `container mx-auto max-w-3xl space-y-6 p-6` (768 px column).
  - `/alerts`: `container mx-auto max-w-5xl space-y-6 px-4 py-8` (1024 px column).
  - `/slack`, `/discord`: `container mx-auto max-w-3xl space-y-6 px-4 py-8` (768 px column).
  - `/logs/sandbox`: `container mx-auto py-6 px-4`.
  - `/health`: `container mx-auto p-6 space-y-6`.
  The other 16 use a root of `py-6 space-y-6`, which stacks on top of the layout's own `py-6`, so content starts 48 px below the navbar.
- How these pages are reached (`config/navigation.ts`):
  - `/logs` is a main navbar tab ("Logs"), but it collapses into the More dropdown below 1280 px and lives in the hamburger sheet on phones.
  - `/admin` and `/alerts` are entries in the profile dropdown (`profileMenuItems`), repeated in the phone sheet under "Quick Access".
  - Everything else is reached from a hub page: `/admin` cards, `/logs` cards, `/alerts` channel cards (which link to `/telegram`, `/whatsapp`, `/slack`, `/discord`), `/telegram` quick-action cards.
  - `isActiveRoute` is an exact match, so on `/logs/live`, `/logs/security` and so on the Logs tab is not highlighted, and nothing in the navbar shows where the user is on any admin, telegram or alerts sub-page.
- Browser tab titles (`hooks/usePageTitle.ts`): set for `/admin`, `/admin/freeze`, `/admin/holidays`, `/admin/timings`, the four `/telegram*` routes, the six `/logs*` routes and `/health`. Missing for `/admin/diagnostics`, `/admin/remote-mcp`, `/admin/device-sign-in`, `/whatsapp`, `/alerts`, `/slack`, `/discord`; those show plain "OpenAlgo".
- Modes and themes (`index.css`): Live has light and dark token sets plus optional accent themes via `data-theme`. Analyzer mode puts class `analyzer` on the root, swapping every token for a dark purple set (hue 280, primary `oklch(0.7 0.2 280)`); Tailwind `dark:` variants also apply under `.analyzer` (`@custom-variant dark (&:is(.dark *, .analyzer *))`). `index.css` also carries analyzer-only overrides for amber warning alerts (`[data-slot="alert"]` with amber classes get an amber-on-dark treatment) and for a list of red, green and yellow utility classes. Hardcoded palette classes that are not in that override list (blue-500, purple-500, cyan-500, orange-500, emerald, text-green-500, text-yellow-500 and so on) look the same in all three themes.
- Toasts: these pages call `showToast` (sonner, filtered by `stores/alertStore`) with categories `admin`, `telegram`, `whatsapp` and `monitoring`. The alerts pages (`/alerts`, `/slack`, `/discord`) pass no category, so their toasts always show when the master switch is on.
- Shared primitives worth knowing: `components/ui/table.tsx` wraps every `<Table>` in `relative w-full overflow-x-auto`, so wide tables scroll sideways inside their card on a phone. `Card` is `rounded-xl border py-6 shadow-sm` with 24 px gaps. `Badge` is a pill (`rounded-full`, 12 px text) with variants default (primary fill), secondary, destructive, outline. `Alert` has variants default, destructive and warning (amber).

---

## 1. /admin

- File: `pages/admin/AdminIndex.tsx` (208 lines). Layout: `Layout`.
- Heading as shown: "Admin Dashboard" with a gear icon; subtitle "Manage system settings, market data, and configurations".
- Purpose: a hub; the trader picks which admin or monitoring tool to open.

Regions, top to bottom:

1. Header: h1 (24 px bold, icon to its left) and a muted subtitle. No actions.
2. Card grid: 10 link cards. 1 column below 768 px, 2 from 768 px, 3 from 1024 px, 24 px gap. Each card, top to bottom: a 40 px rounded square in a solid colour with a white icon (top left); an optional secondary badge at top right; the title (an arrow fades in after it on hover, and the title turns primary); a one-line description; a muted footer line "Click to manage <title in lower case>". Hover adds a larger shadow.
   - Freeze Quantity (blue-500, `/admin/freeze`, badge "N entries")
   - Market Holidays (green-500, `/admin/holidays`, badge "N holidays")
   - Market Timings (purple-500, `/admin/timings`, badge "7 exchanges"; the 7 is hardcoded)
   - Security Dashboard (red-500, `/logs/security`)
   - Traffic Dashboard (cyan-500, `/logs/traffic`)
   - Latency Dashboard (orange-500, `/logs/latency`)
   - Diagnostics (indigo-500, `/admin/diagnostics`)
   - Agent Config (violet-500, `/agent/config`)
   - Remote MCP (teal-500, `/admin/remote-mcp`)
   - Device sign-in (sky-500, `/admin/device-sign-in`)
   The badge only renders when a numeric count exists, so the last seven cards have no badge even though the code defines labels for them ("monitoring", "troubleshoot", "models and keys", "AI clients", "mobile and TV").
3. "About Admin Settings" card: a muted paragraph and three bullets (Freeze Quantity, Market Holidays, Market Timings) in prose styling.

- Tables: none.
- Controls: none beyond the link cards.
- States: loading is a centred 32 px ring spinner replacing the whole page. A failed stats call is swallowed silently; the cards render without counts. No empty state.
- Live data: one `adminApi.getStats()` call on mount. Static.
- Mobile: grid drops to one column. Nothing else changes.
- Mode differences: none in markup.
- Hardcoded styling: 11 palette classes (ten `bg-<colour>-500` tiles plus `text-white`).
- Complexity: simple.

## 2. /admin/freeze

- File: `pages/admin/FreezeQty.tsx` (522 lines). Layout: `Layout`.
- Heading: "Freeze Quantities" with a snowflake icon; subtitle "Manage F&O freeze quantity limits for automatic order splitting".
- Purpose: maintain the per-symbol F&O freeze quantity list used to split large orders.

Regions:

1. Header row. Left: a small back arrow (link to `/admin`), icon, h1, subtitle below. Right: "Upload CSV" (outline, upload icon) and "Add Entry" (primary, plus icon). The row is `flex items-center justify-between` with no wrap.
2. KPI row: 3 cards, each a centred 24 px bold number over a small muted label: "Total Symbols", "NFO Symbols", "Other Exchanges". 1 column below 768 px, 3 from 768 px.
3. Table card. Header: "Freeze Quantity List", description "N entries total". Body: a search input (max 384 px wide, magnifier inset at left, placeholder "Search by symbol or exchange...") then a bordered, rounded table.

- Table "Freeze Quantity List", 4 columns: Exchange (medium weight), Symbol, Freeze Qty (thousands separators), Actions (100 px; pencil icon button and red trash icon button, 32 px each).
- Inline edit: clicking the pencil turns the Freeze Qty cell into a 96 px number input followed by a save icon and an X icon; the Actions cell empties for that row.
- Dialogs:
  - "Add Freeze Quantity": Exchange select (NFO, BFO, CDS, MCX), Symbol text input, Freeze Quantity number input; Cancel and "Add Entry".
  - "Upload Freeze Quantities CSV": Exchange select, file input (.csv), helper text naming the columns; Cancel and "Upload".
  - "Delete Entry?" confirmation (alert dialog): Cancel and "Delete".
- States: loading spinner replaces the page. Empty table row spanning all columns: "No freeze quantities configured" or, with a search, "No matching entries found". Errors are toasts only. Buttons show "Adding...", "Uploading...", "Deleting...".
- Live data: static; list fetched on mount and after each change. Search filters client-side. No pagination, the whole list renders.
- Mobile: KPI cards stack; the header row does not wrap, so title and two buttons share one line; table scrolls sideways.
- Mode differences: none.
- Hardcoded styling: none (tokens only).
- Complexity: medium.

## 3. /admin/holidays

- File: `pages/admin/Holidays.tsx` (627 lines). Layout: `Layout`.
- Heading: "Market Holidays" with a calendar icon; subtitle "Manage trading holidays for all supported exchanges".
- Purpose: view and edit the exchange holiday calendar by year, including special sessions such as Muhurat trading.

Regions:

1. Header row. Left: back arrow (to `/admin`), icon, h1, subtitle. Right: "Add Holiday" (primary, plus icon).
2. KPI row: 3 centred-number cards: "Total Holidays (YEAR)", "Trading Holidays", "Special Days". 1 column below 768 px, 3 above.
3. "Holiday Calendar" card. Header row: title at left; at right a year stepper made of a previous icon button, a 120 px year select and a next icon button (the arrows disable when the neighbouring year has no data). Description: "N holidays in YEAR". Body: bordered table.

- Table "Holiday Calendar", 6 columns: Date (medium weight), Day, Description, Type (badge), Closed Exchanges (wrapping row of small outline chips, or "-"), Actions (80 px; red trash icon button).
- Type badge set: "Trading Holiday" destructive red; "Settlement Holiday" secondary grey; "Special Session" solid purple-500; anything else outline.
- Dialogs:
  - "Add Holiday" (max 448 px): Date (native date input), Description, Holiday Type select. If type is Trading Holiday: "Closed Exchanges" with a "Select All" link and a 4-column grid of checkboxes, one per exchange. If type is Special Session: "Exchanges with Special Timings" with an "Add All" link, a helper line, a select "Select exchange to add...", then a bordered list where each row is an exchange chip, a start time input, the word "to", an end time input and a red trash button. Settlement Holiday adds no fields. Footer: Cancel and "Add Holiday".
  - "Delete Holiday?" confirmation.
- States: loading spinner replaces the page. Empty row: "No holidays configured for YEAR". Errors and validation are toasts.
- Live data: static; refetches when the year changes and after add or delete.
- Mobile: KPI cards stack; header row does not wrap; table scrolls sideways; the 4-column checkbox grid stays 4 columns inside the dialog.
- Mode differences: none.
- Hardcoded styling: 2 (`bg-purple-500 hover:bg-purple-600` on the Special Session badge).
- Complexity: medium.

## 4. /admin/timings

- File: `pages/admin/MarketTimings.tsx` (382 lines). Layout: `Layout`.
- Heading: "Market Timings" with a clock icon; subtitle "Configure trading session timings for each exchange".
- Purpose: set default open and close times per exchange and look up the effective timings for today or any date.

Regions:

1. Header: back arrow (to `/admin`), icon, h1, subtitle. No actions.
2. Two-column grid (one column below 1024 px), 24 px gap.
   - Left: "Default Timings" card with description and a bordered table.
   - Right, stacked: "Today's Timings" card (description "Actual market timings for <date>") holding a list of rows on a muted background, each row an exchange badge at left and "HH:MM - HH:MM" in monospace at right; and "Check Timings for Date" card holding a date input with a "Check" button (magnifier icon), then, after a check, a divider and the same row list under "Timings for <date>:".
3. "About Market Timings" card: a 2 by 2 grid (1 column below 768 px) of small headed bullet lists: Equity Markets (NSE, BSE), F&O Markets (NFO, BFO), Currency Markets (CDS, BCD), Commodity Market (MCX).

- Table "Default Timings", 4 columns: Exchange (solid coloured badge, white text), Start Time (monospace), End Time (monospace), Actions (80 px; pencil). Inline edit swaps the two time cells for 112 px native time inputs and the action for save and X icon buttons.
- Exchange badge colours (page-local map): NSE blue-500, BSE red-500, NFO green-500, BFO yellow-500, MCX purple-500, NCO emerald-500, CDS orange-500, BCD pink-500, other gray-500.
- States: loading spinner. Today's card empty: "Markets are closed today (Weekend/Holiday)". Date check empty: "Markets are closed on <date> (Weekend/Holiday)". Errors are toasts; "Checking..." on the button.
- Live data: static.
- Mobile: the two columns stack; nothing else.
- Mode differences: none.
- Hardcoded styling: 12 (nine exchange colours plus `text-white`).
- Complexity: medium.

## 5. /admin/diagnostics

- File: `pages/admin/Diagnostics.tsx` (756 lines) with `pages/admin/webServerSummary.ts`. Layout: `Layout`.
- Heading: "Diagnostics" with a gauge icon. No subtitle under the h1; a help paragraph comes after the mode banner.
- Purpose: read system, build, config and error information when troubleshooting, run connectivity probes, and download a report to attach to a support request.

Regions:

1. Header row (wraps). Left: a ghost "Back" button with arrow (to `/admin`) and the h1. Right: three small outline buttons: "Refresh", "Download .md", "Download .txt".
2. Trading mode banner (a tinted card): left, a tiny uppercase label "Trading Mode" over a 24 px bold mode label from the server; right, one sentence. Amber tint, border and text in analyze mode ("Sandbox mode — orders use sandbox capital and never reach the broker."); emerald in live mode ("Live mode — orders are routed to the real broker account.").
3. Help paragraph (small, muted) telling the user to download the .md and attach it.
4. Two-column grid (one column below 1024 px) of section cards. Each card has a 16 px icon and a small title, then a key/value list: label at left in muted text, value at right in medium weight, a hairline between rows; missing values show italic "not set"; booleans show Yes or No.
   - Host: System, Release, Architecture, Platform, Distro, In Docker, and conditionally Raspberry Pi, Termux, Android.
   - Runtime: Python, Implementation, Process uptime.
   - Web server (description line under the title): an optional amber note box with a warning icon and bullet sentences, then rows built by `webServerRows`.
   - Hardware: CPU count, CPU model, Memory total, Memory available, Disk (log/), Disk (db/).
   - Build: OpenAlgo, OpenAlgo SDK, Git branch, Git commit, Frontend build.
   - Time: Server time, Server timezone, IST time.
   - Brokers: Active broker, User logged in, Configured.
5. "Configuration" card (full width; description "Sensitive values are shown only as set/not set."): two columns of key/value rows (one column below 768 px); then "Secrets (presence only)" as a wrapping row of chips reading "KEY: set" (primary) or "KEY: not set" (secondary); then "Secret strength" chips, primary for "yes", destructive for "NO — using default".
6. "Databases" card with a table.
7. "Latency & Connectivity Probes" card: a row with "Last run: <time>" or "Not run yet" at left and a small "Run checks" button at right (icon spins while running); then a table, or before the first run a one-line prompt.
8. "Errors" card: a wrapping row of stat chips (Total, Last 24h, Last 1h, then one outline chip per level); a two-option segmented control "Grouped (N)" and "Recent (N)" (opens on Recent); then one of two lists.
   - Grouped: a stack of bordered accordion rows. Collapsed row: chevron, outline chip with the repeat count, level badge (destructive for ERROR and CRITICAL, secondary otherwise), module in monospace, the message truncated to one line, and "last: <time>" at the right (hidden below 768 px). Expanded: a muted panel with a 3-column line (Fingerprint, First seen, Logger) and the exception text in a bordered, scrollable monospace block (max 320 px high).
   - Recent: a filter row (native select: All levels, ERROR, CRITICAL, WARNING, INFO; a search input "Search message or exception"; an "Apply" button), then accordion rows: chevron, level badge, timestamp, module, message. Expanded: Logger, File, Request and the exception block.

- Tables:
  - "Databases", 4 columns: Name, Status (badge "present" primary or "missing" secondary), Size, Modified.
  - "Probes", 4 columns: Status (48 px; green check icon or red X icon), Check, Latency, Detail.
- States: the whole page is replaced by a centred spinner on first load and again every time Refresh is pressed. Errors are toasts. Empty error lists: "No errors recorded."
- Live data: static; four calls on mount (`getSystemInfo`, `getErrors`, `getErrorStats`, `getErrorGroups`); probes on demand.
- Mobile: grids collapse to one column; header wraps; group rows lose the "last seen" text.
- Mode differences: this is the one page in scope whose markup branches on analyze mode (the banner colour and sentence, read from the server's `info.mode.analyze_mode`, not from the theme store).
- Hardcoded styling: 17 palette classes: amber and emerald banner sets with `dark:` pairs, `text-emerald-600` and `text-red-600` on probe icons, amber note box.
- Complexity: complex.

## 6. /admin/remote-mcp

- File: `pages/admin/RemoteMcp.tsx` (901 lines). Layout: `Layout`.
- Heading: "Remote MCP" with a globe icon. No subtitle.
- Purpose: switch remote AI-client access on or off, approve or revoke the OAuth clients that connect, audit every tool call, and revoke all tokens in an emergency.

Regions:

1. Header row (wraps). Left: ghost "Back" button and h1. Right: small outline "Refresh"; and, only while MCP is enabled, a small destructive "Kill switch" button with a warning icon.
2. "Remote MCP settings" card. Header: power icon, title, description mentioning `.env` and a restart; at the right a badge "Currently enabled" (primary) or "Currently disabled" (secondary). Body:
   - MCP URL box (only when a URL exists): muted bordered box with a tiny uppercase label, the URL in monospace, a small outline "Copy" button and a hint line.
   - "Public HTTPS origin": labelled text input with helper text.
   - Three toggle rows, each a bold label and a small helper paragraph at left with a switch at right: "Remote MCP enabled", "Auto-approve hosted clients", "Allow order placement (write:orders)".
   - Footer row above a divider: "Unsaved changes" or "No pending changes" at left; at right a ghost "Discard" (only when dirty) and "Save changes" (spinner while saving).
3. Restart banner (only after a save that the running server has not picked up): amber-bordered alert "Restart required to apply changes" with the shell command in a monospace block.
4. Disabled notice (only when MCP is off): a default alert "Remote MCP is currently disabled". When MCP is off, regions 5 to 9 are not rendered.
5. KPI row: 3 cards in a fixed 3-column grid at every width: tiny uppercase label, 30 px bold number, small caption. Pending (amber-600 number, "awaiting approval"), Approved (emerald-600, "active clients"), Revoked (muted, "disabled").
6. "Pending approvals" card: a stack of client cards or "No clients awaiting approval."
7. "Approved clients" card: client cards or "No approved clients yet."
8. "Revoked clients (N)" card: only when there are any.
9. "MCP tool call audit" card: a wrapping filter row (text input "Filter by tool name (substring)", scope select, outcome select, outline "Apply"); a small line "Showing N of M entries"; then the table or "No tool calls yet."

- Client card (used in regions 6 to 8): a bordered box. Top row: client name in bold with its id in small monospace beneath; at the right a status badge (pending secondary, approved primary, revoked destructive) and an optional outline "public client" chip. Then "Sends the sign-in back to <hosts>" with the hosts in bold monospace; a 2-column grid of small facts (Scopes requested, Created, Approved, Revoked, Last used); a "Redirect URIs" line; an optional amber warning alert "Not the address of a known AI app"; and buttons: "Approve" (pending only) and outline "Revoke" (not shown on revoked clients).
- Table "MCP tool call audit", 6 columns: an unlabelled chevron column (32 px), Time (monospace), Tool (monospace), Scope (outline chip), Outcome (primary badge for success, destructive otherwise), Latency. Clicking a row opens a muted detail row beneath it with Client, JTI, IP and Params hash.
- Dialogs (alert dialogs with destructive confirm buttons): "Revoke <client>?" and "Trigger the Remote MCP kill switch?" (two paragraphs; confirm reads "Revoke all MCP tokens").
- States: loading is a centred spinning loader icon replacing the page (also on every Refresh, approve and revoke). Errors are toasts. Empty texts as quoted.
- Live data: static; three calls on mount. The restart banner state is kept in `localStorage` under `mcp_restart_pending_settings`.
- Mobile: header and filter rows wrap; the 3 KPI cards stay 3 across; client fact grid goes to one column below 768 px; audit table scrolls sideways.
- Mode differences: none in markup; the amber restart alert carries a `dark:` border.
- Hardcoded styling: 5 (`text-amber-600`, `text-emerald-600`, `border-amber-300`, `dark:border-amber-700`).
- Complexity: complex.

## 7. /admin/device-sign-in

- File: `pages/admin/DeviceSignIn.tsx` (404 lines). Layout: `Layout`.
- Heading: "Device sign-in" with a phone-and-monitor icon.
- Purpose: turn code-based sign-in for the mobile and TV apps on or off, decide whether those devices may trade, and set which proxy is trusted for client addresses.

Regions:

1. Header row (wraps). Left: ghost "Back" button and h1. Right: small outline "Refresh".
2. Intro paragraph (muted, max 768 px wide) with an underlined link "Connected devices" to `/devices`.
3. Load error: a destructive alert, only if the settings could not be read.
4. "Settings" card. Header: power icon, title, description; at the right a badge "On" (primary), "Off" (secondary) or "Not ready" (destructive). Body:
   - A one-sentence status line (red text when not ready).
   - Toggle row "Device sign-in" (label, helper paragraph, switch) above a divider.
   - Toggle row "Allow devices to trade".
   - "Advanced" collapsible, opened by a ghost button with a chevron: an explainer, a "Trusted proxies" text input with a small red inline error line when the server refuses it, helper text containing inline code, and an optional amber warning alert with an outline button "Use <value>"; then a "Client IP header" input with the same error and helper pattern.
   - A destructive alert for refusals not tied to those two fields.
   - Footer row above a divider: "Unsaved changes" or "No pending changes"; ghost "Discard" when dirty; "Save changes".

- Tables: none.
- States: loading is a centred loader icon. Field errors appear inline under the input; other errors as alerts and toasts.
- Live data: static.
- Mobile: header wraps; nothing else.
- Mode differences: none.
- Hardcoded styling: none.
- Complexity: medium.

## 8. /telegram

- File: `pages/telegram/TelegramIndex.tsx` (490 lines). Layout: `Layout`.
- Heading: "Telegram Bot" with a message icon; subtitle "Manage your Telegram bot for trade notifications".
- Purpose: start or stop the bot, see its status and usage, send a test or a broadcast, and jump to its configuration, users and analytics.

Regions:

1. Header row (no wrap). Left: h1 and subtitle. No back link. Right: "Stop Bot" (destructive) while running, otherwise "Start Bot" (primary, disabled until a token is configured); then an outline "Configuration" link button.
2. Status card. Header: at left a 48 px circle (green-500 when running, gray-400 when stopped) with a white bot icon, then the bot handle "@name" or "Bot Not Configured" and "Bot is running" or "Bot is stopped"; at right a badge "Online" (green-500) or "Offline" (secondary). Body: 4 tiles on a muted background, centred number over label: "Total Users", "Active Users", "Commands (7d)", "Rate Limit/min". 2 columns on phones, 4 from 768 px.
3. Quick actions: 4 cards (1 column, 2 from 768 px, 4 from 1024 px). Three are link cards with a 40 px coloured icon tile, a title with a hover arrow and a one-line description: Configuration (blue), Users (green), Analytics (purple). The fourth, "Test Message" (orange), is not a link; it holds a small outline "Send Test" button, disabled unless the bot is running.
4. "Your Telegram Link" card (only if this user is linked): handle, "Notifications: Enabled" or "Disabled", and a badge "Active" or "Inactive".
5. "Popular Commands (Last 7 Days)" card (only if there are stats): bordered table.
6. "Broadcast Message" card: a 4-row textarea, a right-aligned "Send Broadcast" button (disabled unless the bot runs and broadcast is enabled), and a hint line when broadcast is disabled.

- Table "Popular Commands", 3 columns: Command (outline chip "/command"), Count, Percentage (a 96 px rounded bar filled in primary plus the percent).
- Dialog: "Confirm Broadcast" (alert dialog) showing the message in a muted box and "This will be sent to N active users (M total users)".
- States: loading spinner. If the call fails: a centred muted line "Failed to load Telegram data". Buttons show "Starting...", "Stopping...", "Sending...", "Broadcasting...". Other errors are toasts.
- Live data: static; one call on mount, repeated after start or stop. No socket.
- Mobile: tile and card grids collapse; the header row does not wrap.
- Mode differences: none.
- Hardcoded styling: 13 palette classes (green-500, gray-400, blue-500, purple-500, orange-500, `text-white`) and 1 inline style (bar width).
- Data viz: CSS percentage bars, no chart library.
- Complexity: medium.

## 9. /telegram/config

- File: `pages/telegram/TelegramConfig.tsx` (314 lines). Layout: `Layout`.
- Heading: "Bot Configuration" with a gear icon; subtitle "Configure your Telegram bot settings".
- Purpose: paste the bot token, set broadcast and rate limit, and read the setup steps and command list.

Regions:

1. Header: back arrow (to `/telegram`), icon, h1, subtitle.
2. Two-column grid (one column below 1024 px):
   - "Bot Token" card (key icon): a green-tinted strip with a check "Token is configured" when one is saved; a label ("Bot Token" or "Update Token (optional)"); a password input with a show or hide eye button inside its right edge; a helper line.
   - "Settings" card: a row with "Broadcast Messages", a helper line and a switch; then "Rate Limit (messages per minute)" as a number input (1 to 60) with helper text.
3. Action row: outline "View Documentation" (external link) at left, primary "Save Configuration" at right. Below 640 px the two stack full width.
4. "Quick Setup Guide" card: a blue-tinted info box with a link, then a numbered list of 5 steps with inline code.
5. "Bot Commands Available" card: a muted, rounded monospace block listing commands under comment-style headings (Account Management, Trading Information, Market Data, Charts) plus `/help`.

- Tables: none.
- States: loading spinner; "Saving..." on the button; toasts.
- Live data: static.
- Mobile: columns stack; the action row stacks.
- Mode differences: none (prose block uses `dark:prose-invert`).
- Hardcoded styling: 5 (green-500 and blue-500 tints at 10 and 20 percent).
- Complexity: simple.

## 10. /telegram/users

- File: `pages/telegram/TelegramUsers.tsx` (376 lines). Layout: `Layout`.
- Heading: "Telegram Users" with a users icon; subtitle "Manage users linked to the Telegram bot".
- Purpose: see who is linked to the bot, message one user, or unlink one.

Regions:

1. Header: back arrow (to `/telegram`), icon, h1, subtitle.
2. KPI row: 4 centred-number cards: "Total Users", "Notifications On", "Linked Accounts", "Commands (30d)". 2 columns on phones, 4 from 768 px.
3. "User List" card: description "N users total"; search input (max 384 px, magnifier, "Search by username..."); bordered table.

- Table "User List", 6 columns: Telegram User (handle or first name in medium weight with "ID: n" in small muted text beneath), OpenAlgo Account (outline chip or muted "Not linked"), Notifications (green badge with a bell "On", or secondary badge with a crossed bell "Off"), Joined, Last Active, Actions (100 px; send icon button and red trash icon button).
- Dialogs: "Send Message" (4-row textarea with "n/4096 characters"; Cancel and "Send Message"); "Unlink User?" confirmation.
- States: loading spinner; empty row "No users registered yet" or "No matching users found"; toasts.
- Live data: static.
- Mobile: KPI cards 2 across; table scrolls sideways.
- Mode differences: none.
- Hardcoded styling: 2 (`bg-green-500 hover:bg-green-600`).
- Complexity: medium.

## 11. /telegram/analytics

- File: `pages/telegram/TelegramAnalytics.tsx` (309 lines). Layout: `Layout`.
- Heading: "Bot Analytics" with a bar-chart icon; subtitle "View usage statistics and trends for your Telegram bot".
- Purpose: see how much the bot is used and which commands are most popular.

Regions:

1. Header: back arrow (to `/telegram`), icon, h1, subtitle.
2. KPI row: 4 cards, each a 40 px coloured icon tile at left and a 24 px number over a label at right: Total Users (blue), Active Users (green), Commands (7d) (purple), Commands (30d) (orange). 2 columns on phones, 4 from 768 px.
3. Two-column grid (one below 1024 px): "Last 7 Days" and "Last 30 Days" cards. Description: "Most used: /cmd (N times)" or "No commands recorded". Body: one row per command with an outline chip "/command" at left and, at right, a 128 px rounded bar filled in primary plus the count.
4. "User Activity" card with a bordered table of the first 10 users and, when there are more, a centred link "View all N users" to `/telegram/users`.

- Table "User Activity", 5 columns: User, OpenAlgo Account (outline chip or "-"), Status (green "Active" or secondary "Inactive"), Joined, Last Active.
- States: loading spinner; centred "Failed to load analytics data"; per-card empty lines; empty table row "No users registered yet".
- Live data: static.
- Data viz: CSS bars only.
- Mobile: grids collapse; table scrolls.
- Mode differences: none.
- Hardcoded styling: 10 palette classes and 2 inline styles (bar widths).
- Complexity: simple.

## 12. /whatsapp

- File: `pages/whatsapp/WhatsAppIndex.tsx` (356 lines). Layout: `Layout`, plus its own 768 px column.
- Heading: "WhatsApp Bot" with a chat icon; a small muted paragraph with inline code for the slash commands.
- Purpose: pair one phone by QR code to receive alerts, disconnect it, and send a one-off message.

Regions (a single narrow column):

1. Header: h1 and paragraph. No back link, no actions.
2. "Status" card. Header: title at left; badge at right, "Connected" (primary, with a check) or "Not paired" (secondary). Description: "Device paired (owner: <user>)", "Device paired" or "No device linked yet". Body:
   - An optional destructive-tinted strip with a warning icon and a status message from the server.
   - Not paired: a muted bordered box with "Pair this device" at left and a small "Start pairing" button at right (spinner and "Pairing…" while in progress). While waiting for a scan: a 256 px square QR image on a white padded background, centred, with a small instruction line; then a bordered box "Or use this pair code" with the code in large, widely spaced monospace. On failure: a destructive strip with the error.
   - Paired: a small destructive "Disconnect" button with a power icon. Confirmation uses the browser's native `window.confirm`, not the app's dialog.
3. "Send a one-off message" card (only when paired; phone icon): a phone input ("E.164 digits, e.g. 919876543210"), a 3-row textarea, a small "Send" button.

- Tables: none.
- States: there is no loading indicator; the page renders as "Not paired" until the config arrives. Errors are toasts and the inline strips.
- Live data: Socket.IO through the shared `SocketProvider`: `whatsapp_qr` (a new QR image about every 30 seconds), `whatsapp_pair_code`, `whatsapp_paired`, `whatsapp_pair_status`, `whatsapp_status`. Plus one config call on mount and after pairing.
- Mobile: no responsive classes; the single column simply narrows.
- Mode differences: none; the QR sits on a hardcoded white square in every theme.
- Hardcoded styling: 1 (`bg-white`).
- Complexity: medium.

## 13. /alerts

- File: `pages/alerts/AlertsIndex.tsx` (277 lines) with `api/alerts.ts`. Layout: `Layout`, plus its own 1024 px column.
- Heading: "Alerts" (no icon); a three-sentence muted paragraph.
- Purpose: choose which channels receive alerts (Telegram, WhatsApp, Slack, Discord) and which groups of events each one hears about.

Regions:

1. Header: h1 and paragraph. No back link, no actions.
2. Channel cards: one per channel the server returns, 2 columns from 640 px, 1 below. Each card: the channel name (18 px) with a status badge beneath it at left and a switch at right; a muted status sentence from the server; then two small buttons, outline "Send test" (send icon, spinner while sending; disabled unless the channel is on and ready) and a ghost link "Set up <channel>" (webhook channels) or "Open <channel> settings" with an arrow.
3. "Which events each channel hears about" card with a description and a plain HTML table (not the shared `Table`): the first column "Events" holds a bold group label with a small description under it; then one centred checkbox column per channel. The card body scrolls sideways if it overflows.

- Status badge set: "Off" (secondary); "Ready" (solid green-600, white text, check icon); "Not ready" or "Needs setup" (outline with amber-500 border and amber-600 text).
- Table "Event routing": 1 + N columns (Events, then one per channel; four channel names exist in the type: telegram, whatsapp, slack, discord). Rows come from the server's category list.
- States: loading is a centred spinner with the words "Loading alert channels". Error is a destructive alert in the column. A checkbox row for a channel disables while its save is in flight; a switch disables while toggling, and cannot be turned on for a webhook channel that has no webhook saved.
- Live data: react-query, key `['alert-channels']`, shared with `/slack` and `/discord`; the cache is patched with each server reply. No polling, no socket.
- Mobile: cards stack below 640 px; the matrix scrolls sideways.
- Mode differences: none.
- Hardcoded styling: 4 (`bg-green-600 text-white`, `border-amber-500 text-amber-600`).
- Complexity: medium.

## 14. /slack

- File: `pages/alerts/WebhookChannelSetup.tsx` (272 lines), rendered with `channel="slack"`. Layout: `Layout`, plus its own 768 px column.
- Heading: "Slack alerts" (the label comes from the server); a muted paragraph with a link to the Alerts page.
- Purpose: save, test or remove the Slack incoming-webhook URL that alerts are posted to.

Regions:

1. Header: a small text link with a left arrow, "All alert channels" (to `/alerts`), then h1 and paragraph.
2. "Status" card: title at left, badge at right ("On" solid green-600 or "Off" secondary); the server's status sentence as description. If a webhook is saved, the body holds a small outline "Send test" and a ghost "Remove webhook" with a trash icon.
3. Webhook card: title "Add a webhook" or "Replace the webhook"; "How to get one:" followed by a numbered list of 4 steps; a form with a "Webhook URL" label, a masked (password) input with placeholder `https://hooks.slack.com/services/...` and a "Save webhook" button; then a small muted note with a shield icon explaining the URL is stored encrypted and never shown again.

- Dialog: "Remove the Slack webhook?" confirmation.
- Tables: none.
- States: loading is a centred spinner with "Loading"; error is a destructive alert; buttons show spinners; all three actions disable while any one runs.
- Live data: react-query, shared key with `/alerts`. Static otherwise.
- Mobile: no responsive classes; the column narrows.
- Mode differences: none.
- Hardcoded styling: 2 (`bg-green-600 text-white`).
- Complexity: simple.

## 15. /discord

- File: the same `pages/alerts/WebhookChannelSetup.tsx`, rendered with `channel="discord"`.
- What differs from `/slack`: the label in every string ("Discord alerts", "Remove the Discord webhook?" and so on), the input placeholder (`https://discord.com/api/webhooks/...`) and the four steps (channel settings, Integrations then Webhooks, "Copy Webhook URL", paste and save). Structure, controls, states and styling are identical.
- Complexity: simple.

## 16. /logs

- File: `pages/LogsIndex.tsx` (111 lines). Layout: `Layout`.
- Heading: "Logs & Monitoring" with a document icon; subtitle "Access trading logs, monitor system performance, and track security events".
- Purpose: a hub; the trader picks which log or monitor to open.

Regions:

1. Header: h1 and subtitle.
2. Card grid: 6 link cards, same card as `/admin` (1, 2 then 3 columns). Each: coloured 40 px icon tile at top left, a secondary badge at top right, title with hover arrow, description, footer line "Click to view <title in lower case>".
   - Live Logs (blue, `/logs/live`, badge "orders")
   - Sandbox Logs (purple, `/logs/sandbox`, "testing")
   - Latency Monitor (orange, `/logs/latency`, "monitoring")
   - Traffic Monitor (cyan, `/logs/traffic`, "monitoring")
   - Security Logs (red, `/logs/security`, "security")
   - Health Monitor (green, `/health`, "health")

- Tables, controls: none.
- States: none; the page is fully static with no data call.
- Mobile: grid drops to one column.
- Mode differences: none.
- Hardcoded styling: 7 (six tile colours plus `text-white`).
- Complexity: simple.

## 17. /logs/live

- File: `pages/Logs.tsx` (472 lines). Layout: `Layout`.
- Heading: "Live Trading Logs" with a document icon; subtitle "View and search your real-time API trading logs".
- Purpose: review each order API call with its request and response, filter by date or text, and export to CSV.

Regions:

1. Header row (no wrap). Left: back arrow (to `/logs`), icon, h1, subtitle. Right: outline "Refresh" (icon spins) and primary "Export to CSV".
2. "Filters" card: 3 columns (1 below 768 px): "Start Date" and "End Date" (native date inputs) and "Search" (input with a magnifier in the primary colour, "Search logs...").
3. Log list: a vertical stack of cards, one per log entry. This is not a table. Each card:
   - A wrapping badge row: API type (solid colour), strategy (outline chip with a bolt icon), action (solid green with an up arrow for BUY, solid red with a down arrow for SELL), exchange (secondary), timestamp (outline, muted).
   - A grid of small muted tiles, each an uppercase 12 px label over a bold value: Symbol, Quantity, Price (hidden when 0), Product, Price Type, Order ID. 2 columns on phones, 3 from 640 px, 6 from 1024 px. Only fields present in the request appear.
   - A full-width muted button "View Request/Response Data" with a chevron. Open, it reveals two muted panels, "Request Data" and "Response Data", each holding a read-only JSON viewer (CodeMirror, `components/ui/json-editor.tsx`) whose height follows the line count (120 px minimum, 70 percent of the viewport maximum).
4. Pagination (only when there is more than one page): centred row with a previous icon button, numbered buttons (current one filled, at most about five visible with "..." gaps) and a next icon button.

- API type badge colours: placeorder blue-500, placesmartorder purple-500, modifyorder yellow-500, cancelorder red-500, closeposition green-500, other gray-500.
- Tables: none.
- States: loading spinner replaces the page. Empty: a card with a faded 48 px document icon and "No logs found for the selected date range". Failure is a toast.
- Live data: not streaming despite the name. `GET /logs/?page=…` on mount, on every filter change (the fetch callback is rebuilt when a date or the search text changes, which fetches at once and again after a 300 ms debounce; dates also refetch on blur) and on Refresh. No socket, no polling.
- Mobile: filter fields stack; detail tiles go 2 across; header row does not wrap.
- Mode differences: none in markup; the JSON viewer picks dark or light syntax colours from the theme store (hex literals inside `json-editor.tsx`), and the date inputs use the `date-input-styled` class which has an analyzer-specific tint in `index.css`.
- Hardcoded styling: 16 palette classes; 2 inline styles (viewer heights).
- Complexity: medium.

## 18. /logs/sandbox

- File: `pages/Analyzer.tsx` (424 lines), the same component that is mounted at `/analyzer`. Layout: `Layout`, plus its own nested container.
- What differs from `/analyzer`: nothing in the component (it takes no props and does not read the route). Only the browser tab title differs (`hooks/usePageTitle.ts`: "Sandbox Logs | OpenAlgo" here, "Analyzer | OpenAlgo" on `/analyzer`). There is no back link to `/logs`.
- Heading: "Sandbox Request Monitor" (30 px, no icon); subtitle "Review and validate your sandbox API requests before going live".
- Purpose: review the API requests made while in sandbox (analyzer) mode and spot the ones with issues.

Regions:

1. Header: h1 and subtitle.
2. "Filters" card (funnel icon): a form in a 4-column grid (1 column below 768 px): "Start Date", "End Date", then a button pair "Filter" (primary) and "Export CSV" (secondary); the fourth column is empty.
3. KPI row: 4 cards (1 column, 2 from 640 px, 4 from 1024 px). Each: a small muted title with an icon, a 30 px bold number, a badge beneath. Total Requests (primary number, badge "Last 24 hours"), Issues Found (yellow-500 number, "Needs Attention"), Unique Symbols ("Tracked"), Active Sources ("Connected").
4. Table card with no header and no padding; the table runs edge to edge.

- Table "Requests", 8 columns: Timestamp, API Type (primary badge), Source (secondary badge, truncated at 120 px), Details (symbol, quantity in brackets, position size for smart orders, or "OrderID: …" for cancels), Exchange (tinted outline chip), Action (BUY primary badge, SELL destructive), Status (yellow-tinted "Error" with a triangle, or green-tinted "Success" with a check), View (small primary button with an eye icon).
- Exchange chip colours (page-local map, 10 percent fill, 30 percent border, 600 text): NSE and NSE_INDEX cyan, NFO purple, CDS blue, BSE and BSE_INDEX gray, BFO yellow, BCD red, MCX primary, NCDEX green, NCO emerald, GLOBAL_INDEX indigo. This is a different map from the one on `/admin/timings`.
- Dialog: "Request Details", nearly the full viewport (98 vw): two JSON viewers side by side ("Request Data", "Response Data"), stacked below 1024 px; the API key is stripped from the request before display.
- States: loading spinner; empty row "No requests found"; fetch failures are swallowed silently (no toast, the page shows zeros).
- Live data: static; fetches on mount and when Filter is submitted. No socket.
- Mobile: filter and KPI grids stack; the table scrolls sideways.
- Mode differences: none in markup. The page shows sandbox data whichever mode is active.
- Hardcoded styling: 40 palette classes (mostly the exchange map); 2 inline styles.
- Complexity: medium.

## 19. /logs/security

- File: `pages/monitoring/SecurityDashboard.tsx` (1509 lines). Layout: `Layout`.
- Heading: "Security Dashboard" with a shield icon; subtitle "Monitor and manage IP bans, suspicious activity, and security settings".
- Purpose: tune auto-ban rules, ban or unban addresses, and review suspicious traffic, login attempts and active sessions.

Regions:

1. Header: back arrow (it goes to `/dashboard`, not `/logs`), icon, h1, subtitle. No actions.
2. Tab bar with three tabs, each with an icon: "Threats" (default), "Login Activity", "Active Sessions".

Threats tab, top to bottom:

a. "Security Threshold Settings" card.
   - Auto-Ban row: a bordered muted box with a bold label and a sentence at left; at right the word "Off", a hand-built switch (red when on) and the word "On".
   - Five fields in a grid (1 column, 2 from 768 px, 3 from 1024 px); the whole grid fades to half opacity and ignores clicks while auto-ban is off: "404 Error Threshold (per day)" number, "404 Ban Duration (hours)" select, "Invalid API Threshold (per day)" number, "API Ban Duration (hours)" select, "Repeat Offender Limit (before permanent)" number. Duration options: 24 Hours, 48 Hours, 72 Hours, 1 Week, 30 Days, 1 Year, Permanent.
   - "Save Settings" button, then three small help lines.
b. KPI row: 4 centred-number cards (1 column below 768 px, 4 above): Total Bans (destructive red), Permanent Bans (yellow-500), Suspicious IPs (blue-500), Near Threshold (purple-500).
c. "Manual IP Ban" card (ban icon): one row of 4 (stacked below 768 px): "IP Address" input, "Reason" input, duration select (24 Hours, 48 Hours, 1 Week, Permanent), destructive "Ban IP" button. Then a horizontal rule with "OR" centred on it. Then "Ban by Host/Domain": host input, a "Permanent Ban" checkbox, destructive "Ban Host" button.
d. "Banned IPs" card (description "N IPs currently banned") with a table.
e. "Invalid API Key Attempts" card (warning icon) with a table.
f. "Suspicious IPs (404 Tracker)" card (warning icon) with a table.

Login Activity tab: one card. Header row: title with icon and "N login attempts recorded" at left; at right a 140 px status select (All, Success, Failed, Resumed), a small outline "Refresh" and, when there is history, a small destructive "Clear" with a trash icon. Then a table.

Active Sessions tab: one card. Header row: title with icon and "N device(s) currently logged in" at left; small outline "Refresh" at right. Then a table.

- Tables:
  - "Banned IPs", 7 columns, the first six sortable (clickable headers with an up, down or neutral arrow): IP Address (monospace), Reason, Banned At, Expires At (or a destructive "Permanent" badge), Ban Count (badge, destructive at 3 or more), Created By, Action (small outline "Unban" in green text).
  - "Invalid API Key Attempts", 6 columns, the first four sortable: IP Address, Attempts (badge "n/threshold": outline, secondary from 50 percent, destructive from 80 percent), First Attempt, Last Attempt, API Keys Tried (an inline "View Keys (Hashed)" toggle with an eye icon that reveals a small scrollable monospace box), Action (small destructive "Ban"). Rows with 8 or more attempts get a faint red fill.
  - "Suspicious IPs (404 Tracker)", 6 columns, the first four sortable: IP Address, 404 Count (same badge), First Error, Last Error, Sample Paths ("View Paths" toggle), Actions (small destructive "Ban" and a ghost trash button). Rows with 15 or more get the red fill.
  - "Login Activity", 8 columns: Time, Status (primary for success, destructive for failed, secondary otherwise), Type (outline chip), Username (monospace), IP Address (monospace), Broker, Device (truncated to 200 px with the full text as a tooltip), Details (failure reason, muted).
  - "Active Sessions", 6 columns: Login Time, IP Address, Broker, Device (truncated to 250 px), Last Seen, Status ("This device" primary badge or "Active" outline).
- Dialogs: "Confirm Unban" (green-600 confirm button); "Clear 404 Tracker" (yellow-600 confirm button with a yellow warning line). Clearing the login history has no confirmation.
- States: loading spinner replaces the page. Each table has an empty row ("No banned IPs", "No invalid API key attempts detected", "No suspicious IPs detected", "No login attempts recorded", "No active sessions"). Errors are toasts; failures of the stats, login and session calls are silent.
- Live data: the four KPI numbers are polled every 30 seconds (`/security/stats`). Everything else loads once on mount and after an action or a manual Refresh. No socket.
- Mobile: grids stack; tables scroll sideways; the Login Activity header row (title, select and two buttons) does not wrap.
- Mode differences: none.
- Hardcoded styling: 10 palette classes (KPI number colours, green Unban, green and yellow confirm buttons, yellow warning text).
- Complexity: complex.

## 20. /logs/traffic

- File: `pages/monitoring/TrafficDashboard.tsx` (343 lines). Layout: `Layout`.
- Heading: "Traffic Dashboard" with an activity icon; subtitle "Monitor HTTP traffic and API requests".
- Purpose: watch recent HTTP requests, their status and duration, and per-endpoint error rates.

Regions:

1. Header row (no wrap). Left: back arrow (to `/dashboard`), icon, h1, subtitle. Right: outline "Refresh" and primary "Export to CSV".
2. KPI row: 3 centred-number cards (1 column below 768 px): "Total Requests", "Error Requests" (red), "Avg Duration" (ms). The numbers follow the active tab below (all traffic or API only).
3. "Traffic Logs" card. Header row: title and "N requests" at left; a 140 px status select with a funnel icon at right (All, Errors Only, Success Only). Body: a two-tab bar, "All Traffic" and "API Traffic", then a bordered table.
4. "API Endpoint Statistics" card (only when there is data; description "Performance breakdown by endpoint") with a bordered table sorted by request count.

- Tables:
  - "Traffic Logs", 7 columns: Timestamp, Method (badge: GET primary, POST secondary, DELETE destructive, others outline), Path (monospace, truncated to 320 px), Status (destructive badge from 400, secondary below), Duration (ms, two decimals), Client IP (monospace), Host (truncated).
  - "API Endpoint Statistics", 5 columns: Endpoint (monospace `/api/v1/<name>`), Total Requests, Errors (destructive badge, or a muted 0), Avg Duration, Success Rate (badge: secondary from 95 percent, outline from 80 percent, destructive below).
- States: loading spinner; empty row "No traffic logs found"; toast on failure and on manual refresh.
- Live data: both endpoints are polled every 30 seconds. No socket. All rows render; no pagination.
- Mobile: KPI cards stack; tables scroll sideways; header row does not wrap.
- Mode differences: none.
- Hardcoded styling: none (tokens only).
- Complexity: medium.

## 21. /logs/latency

- File: `pages/monitoring/LatencyDashboard.tsx` (746 lines) with `api/latency.ts`. Layout: `Layout`.
- Heading: "Latency Monitor" with a gauge icon; subtitle "How long each kind of call takes, one group of endpoints at a time".
- Purpose: see how fast orders and other API calls complete, per endpoint group, per endpoint and per broker, and drill into one call.

Regions:

1. Header row (no wrap). Left: back arrow (to `/dashboard`), icon, h1, subtitle. Right: outline "Refresh", primary "Export to CSV".
2. Group selector: a wrapping row of small pill buttons, one per endpoint group sent by the server (the page opens on "orders"). Each carries a count chip; the selected one is filled. Under it, one muted sentence describing the group.
3. Everything below fades to 60 percent opacity while a newly selected group loads.
4. KPI row: 4 cards (1 column, 2 from 768 px, 4 from 1024 px). Each: small muted label, 24 px bold number, small caption, and a faded 32 px icon at the right.
   - "Orders Tracked" or "Calls Tracked" (primary; caption "Kept for N days" or "All time").
   - "Success Rate" (green-500; caption "N failed").
   - "Average Confirmation Time" (orders) or "Average Response Time" (others); the number is coloured by the speed rating for orders only.
   - Orders: "Fast Orders" percent (green from 95, yellow from 85, red below; caption "Under 150ms (Target: 95%)") with a 64 px round meter at the right showing the rounded percent in its centre (it is the linear `Progress` bar forced into a circle). Other groups: "Typical Call (Median)" with caption "Slowest 1% took X or more".
5. Empty notice card when the group has no records.
6. Orders only: "Performance Levels" card, a legend of 4 badge and range pairs (2 columns on phones, 4 from 768 px): Excellent, under 150 ms (green-500); Good, 150 to 250 ms (yellow-500); Acceptable, 250 to 400 ms (orange-500); Slow, over 400 ms (destructive).
7. Orders only: "Latency Distribution" card, 4 blocks (2 columns on phones, 4 from 768 px), each a label and count on one line, a 16 px tall rounded bar filled to the share in the band colour, and a small percent caption.
8. "By Endpoint" card with a bordered table.
9. "Broker Performance Comparison" card with a bordered table.
10. "Recent Orders" or "Recent Calls" card (description "The N most recent … in <group>") with a bordered table.

- Tables:
  - "By Endpoint", 8 columns: Endpoint, Orders or Calls, Failed, Average (badge), Median (P50), Slowest 1% (P99), Broker, OpenAlgo.
  - "Broker Performance Comparison": for orders 7 columns (Broker, Avg Latency badge, Median (P50), Slowest 1% (P99), Fast Orders %, Total Orders, Performance as a 96 px bar in green, yellow or red); for other groups 5 columns (without Fast Orders % and Performance).
  - "Recent", 8 columns: Time, Order ID or Reference (monospace), Broker, Symbol (bold), Endpoint (outline chip), Latency (badge), Status (solid green "SUCCESS" or a destructive badge), and an unlabelled column with a ghost "Details" button.
- Speed rating badge set (orders only): Excellent (secondary), Good (outline), Acceptable (outline), Slow (destructive); text colours green-500, yellow-500, orange-500, red-500.
- Dialog: "Order Latency Breakdown" or "Latency Breakdown" (max 672 px). Two small cards side by side (Order ID or Endpoint; Performance rating or Result). Then "Where the time went": a muted block with the total and, for orders, a progress bar scaled to 500 ms; the line "This consists of:"; two indented blocks, "Broker API Call" with an "HTTP" chip and "Platform Processing" with an "OpenAlgo" chip, each with its milliseconds at the right; a highlighted "Total Latency" box (primary tint, 2 px primary border); and a destructive strip when the call recorded an error.
- States: loading spinner. A proper error screen when the first load fails: a centred sentence and an outline "Try again" button. Empty rows "No orders recorded yet" or "No calls recorded here".
- Live data: react-query refetches stats and logs every 30 seconds and keeps the previous group's data on screen while the next loads. No socket.
- Data viz: CSS bars and the round meter; no chart library.
- Mobile: grids collapse; tables scroll sideways; header row does not wrap.
- Mode differences: none.
- Hardcoded styling: 20 palette classes (green, yellow, orange and red at 500); 2 inline styles (bar widths).
- Complexity: complex.

## 22. /health

- File: `pages/HealthMonitor.tsx` (857 lines) with `api/health.ts` and `lib/trading/chartTheme.ts`. Layout: `Layout`, plus its own nested container with 24 px padding.
- Heading: "System Health Monitor" (30 px, no icon); subtitle "Real-time infrastructure monitoring • Updates every 10 seconds".
- Purpose: watch the server's file descriptors, memory, database and WebSocket connections and threads, with history, alerts and export.

Regions:

1. Header row (no wrap). Left: h1 and subtitle; no back link. Right: three small buttons: outline "Refresh" (icon spins), "Auto: ON" (filled) or "Auto: OFF" (outline), outline "Export CSV".
2. Status banner: a rounded bordered strip tinted green, yellow or red at 10 percent, with a status icon, "System Status: PASS", "WARN" or "FAIL" in bold, and "Last updated (IST): <date and time>".
3. KPI row: 5 metric cards (1 column, 2 from 768 px, 5 from 1024 px). Each: small muted title, 24 px bold value coloured by status (green, yellow, red, or primary when unknown), small caption, faded 32 px icon at right.
   - "File Descriptors" ("count / limit", "% used") or, where there is no limit, "Process Handles".
   - "Memory Usage" ("X MB", "% of system").
   - "Database Connections" (count, "Active connections").
   - "WebSocket Connections" (count, "N symbols").
   - "Active Threads" (count, "N stuck" or "None stuck").
4. Charts row: 2 cards side by side (stacked below 1024 px): "File Descriptors (6h)" and "Memory Usage (6h)". Each holds a 300 px tall line chart.
5. Stats row: 4 cards (1 column, 2 from 768 px, 4 from 1024 px), each a small title and a list of label and value rows: "File Descriptor Stats" (Current, Average, Min / Max, Warnings in yellow, Failures in red), "Memory Stats" (same rows in MB), "Connection Stats" (DB Current, DB Average, WS Current, WS Average, Threads), "Status Summary" (Overall Pass/Warn/Fail, DB Warn/Fail, WS Warn/Fail, Threads Warn/Fail).
6. "Top Memory Processes" card with a table.
7. "Thread Details" card with a table.
8. "Active Alerts (N)" card (only when there are alerts; red border and red title): a list of tinted rows, each with a status icon, the alert type in upper case, the message, and an outline "Acknowledge" button.
9. "Recent Metrics" card (description "Last 20 samples from the monitoring system") with a table.

- Tables (none has the bordered wrapper the other pages use):
  - "Top Memory Processes", 5 columns: Process, PID, RSS (MB), VMS (MB), Mem % (numeric columns right-aligned).
  - "Thread Details", 4 columns: Thread, ID, Daemon, Alive.
  - "Recent Metrics", 7 columns: Time (monospace), FDs, Memory (MB), DB Conns, WS Conns, Threads, Status (badge: pass primary, warn secondary, fail destructive).
- Data viz: two line charts drawn by `openalgo-charts` (the engine `/trading` uses) through `createChart` on a host div. One line each, 2 px, with a current-value tag; no grid lines, no time navigator, no branding mark, keyboard shortcuts off. Line colours are hex literals: file descriptors `#3b82f6`, memory `#10b981`. Data is the last 6 hours, downsampled to at most 1200 points; the axis is labelled in IST.
- States: first load is a spinner centred in a full-viewport-height block. Each metric card has its own small loader. "No process data available." and "No thread details available." Toasts for refresh, export, acknowledge and failure.
- Live data: four endpoints polled together every 10 seconds; polling pauses while the browser tab is hidden or Auto is off. No socket.
- Mobile: grids collapse; charts stack; the header row (title plus three buttons) does not wrap; tables scroll sideways.
- Mode differences: the only page in scope that reads the theme store. The charts are re-themed in place when light, dark or analyzer mode changes (`buildChartTheme(mode, appMode)` with the card background); the two line colours stay the same in every theme.
- Hardcoded styling: 27 palette classes (green, yellow and red at 500, with 600 and 400 `dark:` pairs) and 2 hex literals.
- Complexity: complex.

---

## Shared visual patterns (candidates for design-system components)

1. Page header. Title with a leading icon, optional muted subtitle, optional right-aligned actions. Three back affordances exist today: a bare arrow icon before the title (`FreezeQty.tsx`, `Holidays.tsx`, `MarketTimings.tsx`, the Telegram sub-pages, `Logs.tsx`, the three monitoring dashboards), a ghost "Back" button (`Diagnostics.tsx`, `RemoteMcp.tsx`, `DeviceSignIn.tsx`), and a text link above the title (`WebhookChannelSetup.tsx`). Some pages have none (`Analyzer.tsx`, `HealthMonitor.tsx`, `WhatsAppIndex.tsx`, `AlertsIndex.tsx`). Title size is 24 px on most and 30 px on `Analyzer.tsx` and `HealthMonitor.tsx`. Best examples: `pages/Logs.tsx`, `pages/admin/Diagnostics.tsx`.
2. Hub link-card grid. Coloured icon tile, optional badge, title with hover arrow, description, footer hint. `pages/admin/AdminIndex.tsx`, `pages/LogsIndex.tsx`; a compact variant in `pages/telegram/TelegramIndex.tsx`.
3. Stat tile row. At least six variants of the same idea:
   - centred number over label: `FreezeQty.tsx`, `Holidays.tsx`, `TelegramUsers.tsx`, `SecurityDashboard.tsx`, `TrafficDashboard.tsx`
   - label, number, caption with a faded icon at right: `LatencyDashboard.tsx`, `HealthMonitor.tsx` (`MetricCard`)
   - coloured icon tile at left with number and label: `TelegramAnalytics.tsx`
   - small title with icon, big number, badge beneath: `Analyzer.tsx`
   - uppercase label, large coloured number, caption: `RemoteMcp.tsx`
   - muted tiles inside a card: `TelegramIndex.tsx`
4. Card-wrapped data table. Card title, a count as the description, optional search or filter above, a bordered rounded table, an empty row spanning all columns. Best: `pages/admin/FreezeQty.tsx`, `pages/telegram/TelegramUsers.tsx`, `pages/monitoring/TrafficDashboard.tsx`.
5. Row actions as 32 px ghost icon buttons (edit, delete in red, send): `FreezeQty.tsx`, `Holidays.tsx`, `TelegramUsers.tsx`. Text-button variant (Ban, Unban, View, Details): `SecurityDashboard.tsx`, `Analyzer.tsx`, `LatencyDashboard.tsx`.
6. Inline row editing (cell becomes an input with save and cancel icons): `FreezeQty.tsx`, `MarketTimings.tsx`.
7. Sortable column header with direction arrow: `SecurityDashboard.tsx` (`SortIcon`).
8. Expandable row or log accordion. Chevron row that opens a muted detail panel with facts and a monospace block: `Diagnostics.tsx` (errors), `RemoteMcp.tsx` (audit rows), `Logs.tsx` (collapsible JSON), `SecurityDashboard.tsx` (in-cell reveal).
9. Filter bar. Date range, search, select and an Apply or Filter button, in several arrangements: `Logs.tsx`, `Analyzer.tsx`, `Diagnostics.tsx`, `RemoteMcp.tsx`; a single select in the card header in `TrafficDashboard.tsx` and `SecurityDashboard.tsx`.
10. Search input with inset magnifier: `FreezeQty.tsx`, `TelegramUsers.tsx`, `Logs.tsx`.
11. Setting toggle row (label, helper paragraph, switch at right) and a settings card footer with dirty state, Discard and Save: `RemoteMcp.tsx`, `DeviceSignIn.tsx`; simpler in `TelegramConfig.tsx` and the channel cards of `AlertsIndex.tsx`. `SecurityDashboard.tsx` builds its own switch by hand instead of using the shared one.
12. Status badge sets, all built from the same pill with different ad hoc colours:
    - on, off, ready, needs setup: `AlertsIndex.tsx` (`StatusBadge`), `WebhookChannelSetup.tsx`, `DeviceSignIn.tsx`, `RemoteMcp.tsx`, `TelegramIndex.tsx`, `WhatsAppIndex.tsx`
    - pass, warn, fail: `HealthMonitor.tsx`
    - success, failed, error: `SecurityDashboard.tsx`, `LatencyDashboard.tsx`, `Analyzer.tsx`, `RemoteMcp.tsx`
    - BUY and SELL: `Logs.tsx` (solid green and red with arrows), `Analyzer.tsx` (primary and destructive)
    - HTTP method and status code: `TrafficDashboard.tsx`
    - log level: `Diagnostics.tsx`
    - holiday type: `Holidays.tsx`
    - API type: `Logs.tsx`
    - speed rating: `LatencyDashboard.tsx`
    - count against threshold: `SecurityDashboard.tsx`
13. Exchange chip. Two unrelated colour maps: solid fills in `MarketTimings.tsx`, tinted outlines in `Analyzer.tsx`; plain outline chips in `Holidays.tsx`.
14. Tinted status banner or inline notice strip (success, warning, danger, info): `Diagnostics.tsx` (mode banner, web server note), `HealthMonitor.tsx` (status banner, alert rows), `RemoteMcp.tsx` (restart and disabled alerts), `TelegramConfig.tsx` (token strip, info box), `WhatsAppIndex.tsx` (error strip), `LatencyDashboard.tsx` (error strip).
15. Key and value list: `Diagnostics.tsx` (`KV`), `HealthMonitor.tsx` (stats lists), `RemoteMcp.tsx` (client facts).
16. Entity card with status, facts and actions: `RemoteMcp.tsx` (`ClientCard`), `AlertsIndex.tsx` (`ChannelCard`), `Logs.tsx` (log entry card).
17. Confirmation dialog for destructive actions (alert dialog; the confirm button colour varies: default, destructive, green, yellow): `FreezeQty.tsx`, `Holidays.tsx`, `TelegramUsers.tsx`, `TelegramIndex.tsx`, `RemoteMcp.tsx`, `SecurityDashboard.tsx`, `WebhookChannelSetup.tsx`. `WhatsAppIndex.tsx` uses the browser's native confirm instead.
18. Form dialog (label and field stack, Cancel and primary in the footer): `FreezeQty.tsx`, `Holidays.tsx`, `TelegramUsers.tsx`.
19. Detail dialog: `LatencyDashboard.tsx` (latency breakdown), `Analyzer.tsx` (near full-screen JSON pair).
20. Read-only JSON viewer pair (request and response): `Logs.tsx`, `Analyzer.tsx`, both using `components/ui/json-editor.tsx`.
21. Meter and bar. Thin rounded horizontal bars for a share or score: `TelegramIndex.tsx`, `TelegramAnalytics.tsx`, `LatencyDashboard.tsx` (`SpeedBand`, broker performance bar, round meter), `components/ui/progress.tsx`.
22. View switchers. Three different controls for the same job: shadcn tabs (`SecurityDashboard.tsx`, `TrafficDashboard.tsx`), a hand-built two-option segmented control (`Diagnostics.tsx`), and a pill button group with counts (`LatencyDashboard.tsx` `GroupSelector`).
23. Refresh and export pair, with an optional auto-refresh toggle: `Logs.tsx`, `TrafficDashboard.tsx`, `LatencyDashboard.tsx`, `HealthMonitor.tsx`; Refresh plus downloads in `Diagnostics.tsx`.
24. Pagination with numbered buttons and gaps: `Logs.tsx` only. Every other list on these pages renders all its rows.
25. Line chart card: `HealthMonitor.tsx` only.
26. Secret input (masked field, show or hide eye, "saved" confirmation, never shown again note): `TelegramConfig.tsx`, `WebhookChannelSetup.tsx`. Copyable monospace value box: `RemoteMcp.tsx` (MCP URL).
27. Setup guide. Numbered steps, a code or command block and a docs link: `TelegramConfig.tsx`, `WebhookChannelSetup.tsx`, `RemoteMcp.tsx` (restart command); QR pairing block in `WhatsAppIndex.tsx`.
28. Info or help card in prose styling at the foot of a page: `AdminIndex.tsx`, `MarketTimings.tsx`, `TelegramConfig.tsx`.
29. Page loading spinner. Two looks: a CSS ring (`animate-spin rounded-full h-8 w-8 border-b-2 border-primary`) on most pages, and a spinning loader icon on `RemoteMcp.tsx`, `DeviceSignIn.tsx`, `HealthMonitor.tsx`, `AlertsIndex.tsx`, `WebhookChannelSetup.tsx`. No page uses skeletons.
30. Empty state. Almost always a muted sentence in a full-width table row; `Logs.tsx` is the only one with an icon and a card.

## Things the designer should know that are not obvious from the route list

- None of these 22 pages is full width; five are narrower than the layout column (see section 0).
- Back links are inconsistent in look and in target: the three monitoring dashboards send the user to `/dashboard` although they are reached from `/logs` and `/admin`.
- Header rows with right-hand actions use `flex items-center justify-between` without wrapping on `FreezeQty`, `Holidays`, `TelegramIndex`, `Logs`, `TrafficDashboard`, `LatencyDashboard` and `HealthMonitor`; there is no phone-specific arrangement for the action buttons. `Diagnostics`, `RemoteMcp` and `DeviceSignIn` do wrap.
- Phone handling across the whole scope is limited to grid columns collapsing and tables scrolling sideways. There is no card-list alternative for any table, and no sticky action bar.
- `Diagnostics` and `RemoteMcp` replace the entire page with a spinner on every Refresh.
- "Live Trading Logs" is a paginated history fetched over HTTP, not a stream. The only Socket.IO consumer in scope is `/whatsapp`. Polling: `/health` 10 s, `/logs/traffic` 30 s, `/logs/latency` 30 s, `/logs/security` 30 s (KPI numbers only).
- Only `/admin/diagnostics` (banner) and `/health` (chart theme) react to analyzer mode beyond the token swap.
- `/logs/sandbox` and `/analyzer` are the same screen.
