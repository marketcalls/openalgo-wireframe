# Brief: Account and settings pages

For the designer who draws this family in Paper: desktop boards first, then tablet and phone. Written 17 Dec 2026 from the source, the recon, the registry and the trader docs. Read `DESIGN-SPEC.md` and `WORDS-BY-MARKET.md` first; this brief does not repeat them.

Routes: `/profile` (Profile Settings, seven tabs), `/apikey` (API Key), `/devices` (Connected devices), `/leverage` (Leverage Configuration, crypto brokers only).

Source root for every `file:line` below: `openalgo/frontend/src/` unless the path starts with `blueprints/` or `utils/` (those are under `openalgo/`). Recon: `recon/pages-public-account.md` sections "Layout (signed-in app shell)", 17, 21, 23, 25 and "Shared patterns"; `recon/behaviour-contracts.md` lines 156-208 and 386-390; `recon/theme-and-modes.md` lines 141, 214, 231. Docs: `openalgo-docs/new-features/device-sign-in/connected-devices.md`, `new-features/action-center.md`, `crypto/exchanges/delta-exchange.md`, `getting-started/smtp-settings.md`, `connect-brokers/broker-configuration.md`, `openalgo-desktop/webhooks-and-ngrok-tunnel.md`, `installation-guidelines/themes.md`, `getting-started/forgot-password.md`.

---

## 0. What holds for the whole family

### 0.1 Frame

All four routes render inside `Layout` (App.tsx:205-333; Layout.tsx:30-41): navbar, centred container, footer, phone bottom nav. In v3 they sit in the app shell.

- **Desktop and tablet frame: `BooksShell` (Ca6A).** It is the only shell that takes `broker` and `initial` (AppShell Ca39 and TopBar Ca2I print `zerodha` and `R` on every board), and the Leverage boards must read `deltaexchange`. Props: `current` (Rail key `profile`, `apikey`, `devices`, `leverage`), `title`, `broker` (`zerodha`, or `deltaexchange` on the Leverage row), `initial: 'T'`, `fold: 900`, `overlay` for scrims, dialogs and toasts.
- **Phone frame: `AppShell` (Ca39) `device: 'phone'`** with PhoneTopBar (Ca32) and PhoneBottomBar (Ca33) current `menu` (none of these pages is one of the four bottom items). It prints the default broker and initial; accept that, as the books family did, or ask the Ca39 owner for the two props.
- **Gaps in the frame, already raised by other families:** Ca6A draws tablet at 768 only (the 1024 x 768 boards need a 1024 width: ask the Ca6A owner, or build the same frame locally from Rail Ca25 collapsed, a local top bar and StatusStrip Ca2K, as Ca6A itself does); Rail Ca25 has no market prop, so it lists Leverage on Indian boards and Holdings on crypto boards (today the menu hides Leverage unless `leverage_config` and hides Holdings for crypto, hooks/useProfileMenuItems.ts:24-28). Note the gap on the boards rather than editing Ca25.
- **Top bar title rule:** the page's own h1 when it has one, else its nav label. `/profile`: "Profile Settings" (pages/Profile.tsx:705). `/devices`: "Connected devices" (pages/ConnectedDevices.tsx:232). `/apikey`: no h1 (recon 17), so "API Key" (config/navigation.ts:75). `/leverage`: no h1, only a card title, so "Leverage" (config/navigation.ts:94) with "Leverage Configuration" kept as the panel title.
- **Browser tab titles** (hooks/usePageTitle.ts:20, 55, 71, 112): "API Key | OpenAlgo", "Leverage | OpenAlgo", "Profile | OpenAlgo". `/devices` has no entry and shows plain "OpenAlgo".

### 0.2 Before a broker login

`/profile` and `/devices` open before any broker login (lib/brokerProfiles.ts:30-35; Layout.tsx:19-28): a trader signed in to OpenAlgo but not yet to a broker comes to Profile to reach broker keys, and to Connected devices to sign a phone out at any hour. With no broker the top bar has no broker badge (components/layout/AccountControls.tsx:87-96). Draw one pre-broker board: Profile, Broker tab, "No broker logged in", no broker badge, no broker in the status strip. Check that Ca6A hides the badge with `broker: ''`; if it prints an empty tag, build that one board's top bar locally. `/apikey` and `/leverage` need a broker login.

### 0.3 Navigation

Rail System group holds API Key, Connected devices, Leverage, Profile (spec section 5; Rail keys `apikey`, `devices`, `leverage`, `profile`). Profile menu (ProfileMenu Ca2Q) keeps Profile, API Key, Connected devices. Leverage shows only for brokers with `leverage_config` (App.tsx:122-129 route guard sends everyone else to `/dashboard`; hooks/useProfileMenuItems.ts:25).

### 0.4 Toasts

One Toaster (app/providers.tsx:23-33): position, count and duration come from the Alerts tab settings, rich colours, close button. Every `showToast` call carries a category the trader can switch off on the Alerts tab (utils/toast.ts:37-60); a toast without a category always shows when toasts are on. Draw toasts with Toast (Ca13), top right, offset 64 (as the books family placed them), with the exact message. Each route lists its toasts.

### 0.5 Markets

Confirmed from the source:

| Route | Market branch in the source | Crypto row |
| --- | --- | --- |
| `/leverage` | The whole page exists only for brokers with `leverage_config` (App.tsx:119-129); today that is Delta Exchange, the one crypto plugin (docs `crypto/exchanges/delta-exchange.md:3`) | **Yes, and only that row.** There is no Indian Leverage page |
| `/profile` Broker tab | None. `grep` finds no `isCrypto`, `broker_type` or currency in Profile.tsx. Broker names come from the server (`GET /api/broker/list`, `utils/broker_setup_guide.py:194` "Delta Exchange", :1083 "Zerodha") and render as data | No. The first assessment was wrong: the tab does not differ |
| Every other Profile tab, `/apikey`, `/devices` | None | No |

One fixed-market detail to keep, not change: device dates are always formatted in IST, `en-IN` ("17 Dec 2026"), on every broker (lib/deviceText.ts:8-25: "Dates are shown in IST, the platform's clock"). Nothing from the planned global architecture belongs on these pages (no margin mode, no per-symbol leverage, no time in force).

### 0.6 Rules that pin the structure

- **Broker tab structure is fixed.** CLAUDE.md "Broker keys": the Select Broker, Broker Configuration and Profile Broker tab "screens are OpenAlgo Desktop's, and stay so"; behaviour-contracts.md:208: "treat their structure as fixed and their styling as open." Keep the Broker tab's cards, their order and their contents; restyle freely.
- **Tests pin these names and marks** (recon/behaviour-contracts.md:386-390): Profile: test ids `broker-logged-in`, `broker-configured`, links "Select Broker" and "Broker Configuration", placeholder `ws://127.0.0.1:8765`, button "Save Ngrok Settings", text "Restart Required". API Key: button "Regenerate", checkbox "Also sign out all devices", **button "Semi-Auto"** (the mode control must stay two buttons), an alertdialog. Connected devices: h1 "Connected devices", heading "Signed out in the last 30 days", buttons "Sign out", "Sign out all", "Sign out all devices", "Cancel", checkbox "Also replace the signing key", links "API Key page" and "Admin → Device sign-in" (with the U+2192 arrow), **ended rows carry an opacity class**, `ended-reason` test id, no axe violations.

### 0.7 Wording that needs the owner (draw the proposal, label it "Proposed wording, awaiting approval", keep the source in the board note)

| Where | Source | Problem | Proposal |
| --- | --- | --- | --- |
| 2FA Enforcement description (components/auth/TwoFactorEnforcement.tsx:154) | "Choose where 2FA is required. Default is off — when on, pick which purposes." | em dash | "Choose where 2FA is required. Default is off. When on, pick which purposes." |
| Theme tab notice and About Themes (Profile.tsx:1716-1718, :1849-1851); Current Theme summary 'Analyzer Mode (Purple Theme)' (:1731) | "purple theme" | Analyzer is a petrol blueprint in v3 | Ca36 already keeps the source words and flags them on its board; follow Ca36 |
| Leverage description and hint (Leverage.tsx:94-95, :143-144) | names "Delta Exchange" | wrong for CoinDCX users since main 596b22fa (CoinDCX has `leverage_config: true`, so it shows this page) | Keep verbatim (the source still says it). Note on the board that the venue name is a slot; approved by the owner 18 Dec 2026: the logged-in broker's name, at implementation |
| Permission Details description (Profile.tsx:1550) | "Click on items with issues to see recommended fixes" | rows are not clickable; the fix line is always shown under a failing row | Keep verbatim (copy change is the owner's); draw the fix inline as the source does |
| Password rule pill (Profile.tsx:842) | "Special (@#$%^&*)" | the rule also accepts `!` (:498) | Keep verbatim; note it |

Allowed as they are: spaced hyphens ("Failed to load API key - please refresh", "Current mode: Auto - All orders will execute immediately", "Google Account - Security - 2-Step Verification - App passwords"), the arrow in "Admin → Device sign-in" (text, pinned by a test), curly quotes around device names (lib/deviceText.ts:16-18). Source titles are Title Case ("Change Password", "Account Information"): keep them; sentence case only for anything new.

### 0.8 Responsive today (Tailwind sm 640, md 768, lg 1024, xl 1280)

`Layout` main is `container mx-auto px-4 py-6 pb-24 md:pb-6` (Layout.tsx:35): at 1440 a 1248 column with 96 empty each side. Navbar 56, footer from md, bottom nav (Dashboard, Orderbook, Tradebook, Positions) below md. Per page details are in each section.

### 0.9 v3 frame metrics

| | Desktop 1440 x 900 | Tablet 1024 x 768 | Tablet portrait 768 x 1024 | Phone 390 x 844 |
| --- | --- | --- | --- | --- |
| Frame | Ca6A: rail 240, top bar 48, status strip 28 | rail 56, top bar 48, strip 28 | rail 56, top bar 48, strip 28 | Ca39 phone: status bar 62, top bar 48, bottom bar 56 + 34 |
| Body | 1200 x 824 (820 Analyzer) | 968 x 692 (688) | 712 x 948 (944) | 390 x 644 (640) |
| Panel padding | 16 (24 on calm forms) | 12 / 16 | 12 | 12 |
| Controls | 36 on calm forms, 32 in panel headers and rows, 28 in-row | 36 / 32 | 44 | 44, primary buttons full width |
| Profile sections | section list 240 + content 958 | band 40 + Tabs 40 + content 968 | band 44 + Tabs 44 + content 712 | band 44 + Tabs 44 (scrolls) + content 390 |

### 0.10 Local components this family needs (build them once, reuse on every board)

1. **SettingsSectionList**: the 240 column of Profile (back arrow, lead text, seven rows). Drawn on the Rail pattern.
2. **SettingRow**: title 14/500, description 12/16 `text2` under it, control at the right (Switch Ca1K, Input Ca1E, SelectTrigger Ca1G), 1px `grid` separator, min height 52, padding 12 x 16. Used by Alerts, TOTP, Leverage. (Switch's own `label` puts text at its right and cannot carry a description; recon shared pattern 19.)
3. **PasswordChecklist**: Profile's five rules in the look of PasswordRequirements (Ca5D), with Profile's own labels. Ca5D carries Setup's wording ("Minimum 8 characters"...), so it cannot be used as is.
4. **KeyBar**: raised bar, key icon 16 `text3`, mono value, eye IconButton (Ca1D). The API key; also the TOTP secret with a copy IconButton.
5. **DeviceRow**: active and ended variants (section 3.6).
6. **PermissionRow**: one file-permission check (section 1.6, System).
7. **QrTile**: 192 QR on a white tile with 16 padding. The tile stays white in all three looks, because scanners need dark on light. Draw a placeholder pattern (three finder squares plus a random module field) as local SVG; never a scannable real secret.
8. **ProfileThemeSection**: the Theme tab body at a given width, composed from ThemeModeTile (Ca1U) and AccentTile (Ca2O) with Ca36's copy and states. Needed because ThemeTab (Ca36) is fixed at 1440 wide and draws its own "Profile Settings" header and tab strip (registry/theme-tab.json), so it cannot sit inside the shell's 958 content column. Do not edit Ca36.

Icons: the curated set (Icon CaB) has lock, key, bell, palette, mail, shield, shield-check, smartphone, log-out, gauge, save, refresh-cw, copy, eye, eye-off, zap, arrow-left, arrow-right, check, x, info, circle-alert, triangle-alert, circle-check, circle-x, wrench, send, bug, volume-2, sun, moon, user, loader-circle. Not curated, draw from `icons/lucide-all-icon-nodes.json` at the Icon stroke: folder-check (System tab), tv (TV devices), monitor-smartphone (devices empty state), file-exclamation-point (lucide's current name for FileWarning), rotate-ccw (Reset to Defaults), volume-x (Sound Alerts off).

---

## 1. `/profile` Profile Settings (pages/Profile.tsx, 2154 lines; components/auth/TwoFactorEnforcement.tsx, 253 lines)

### 1.1 Who and why

The trader who runs this install, and only that trader (one user per deployment; "Account Type: Administrator"). They come to change the OpenAlgo password; to see which broker is logged in and jump to Select Broker or Broker Configuration (docs `connect-brokers/broker-configuration.md:3`: "Profile > Broker"); to turn on the ngrok tunnel and set the Host Server URL so TradingView and Chartink webhooks reach them (docs `openalgo-desktop/webhooks-and-ngrok-tunnel.md:32`); to cut toast noise while several strategies run (the Alerts tab's own pitch, :1065-1066); to fix file permissions; to pick light or dark and the accent; to set SMTP so password-reset emails work (docs `getting-started/smtp-settings.md`: "Profile → SMTP Configuration"); and to scan the TOTP QR and decide where 2FA is enforced (docs `getting-started/forgot-password.md`).

### 1.2 Priority

| Viewport | Above the fold | Lower, or behind a tab |
| --- | --- | --- |
| 1440 x 900 | All seven sections in the section list. For the open tab: Account: Change Password with all three fields, strength, rules and the button, and Account Information beside it. Broker: the lead, Brokers (logged in, configured, both links), Server Status, Server Configuration with Save. Alerts: Master Controls, Display Settings, Actions with Current Configuration, Real-time Notifications, Trading Operations, Data & Automation. System: status with Refresh and Fix Issues, all 14 rows. Theme: Current Theme, Theme Mode, Accent Color. SMTP: every field, Save, Test Configuration; Gmail tips beside. TOTP: 2FA Enforcement (master switch, purposes, confirm box) and the QR with Manual Entry | Alerts: Admin & Utilities and "Understanding Notification Categories". System: "Understanding Permissions". Theme: About Themes. SMTP: the debug detail list when long. TOTP: Setup Instructions |
| 1024 x 768 | The seven tabs, the lead band, and the open tab's main panel with its action (Change Password button, Save Ngrok Settings, master switches and display settings, status and first rows, Theme Mode tiles, SMTP fields and Save, 2FA master switch and QR) | Aside panels that fall under the main column; help panels |
| 390 x 844 | Tabs strip (labels visible, scrolls), then the tab's first task: Account Information and the three password fields; Brokers panel; Master Controls and Display Settings; System Status and the first rows; Current Theme and the first mode tile; SMTP Server and Port; 2FA master switch | Everything else in source order; the strength box and Change Password button just under the fold is acceptable (the button stays disabled until the rules are met) |

### 1.3 Inventory

**Frame and header**
- Loading: the whole page is one 32 spinner, `py-16` centred (:687-693) until `/auth/profile-data` answers.
- Frame: `py-6 max-w-3xl mx-auto space-y-6` (:696).
- Header (:698-711): back arrow link to `/dashboard` (ArrowLeft 16, no text, :700-702); h1 user icon + "Profile Settings" (:703-706); sub "Manage your account settings and security preferences" (:708-710).
- On mount it reads `/auth/profile-data` (:335-360; error toast "Failed to load profile data", category admin, :356), `/api/broker/credentials` (:362-374, silent on error) and the broker list (:376-383; error text "Could not load your brokers." or the server's sentence, :381).

**Tabs** (:714-753), `grid w-full grid-cols-7`, each an icon plus a label hidden below sm (:727 etc.), in order: Account (lock), Broker (key), Alerts (bell), System (folder-check; value `permissions`), Theme (palette), SMTP (mail), TOTP (shield). Opening tab from `?tab=` (:272, lib/brokerProfiles.ts:38-44; the broker pages link with `?tab=broker`). Choosing System loads permissions the first time (:716-722); opening the page directly on `?tab=permissions` does not, so that state shows only the lead alert and the help card (draw it as the System tab's "not checked yet" state).

**Account tab** (:756-865)
- Card "Account Information" (:758-774), two columns at every width (:762): "Username", disabled input showing the username (:764-765); "Account Type", badge "Administrator" (:768-771).
- Card "Change Password" (:777-864), a form:
  - "Current Password", password, placeholder "Enter your current password" (:784-790).
  - "New Password", password, placeholder "Enter your new password" (:794-800).
  - "Confirm New Password", password, placeholder "Confirm your new password" (:804-810); once typed, a line "Passwords match" (green) or "Passwords do not match" (red) (:811-815).
  - Strength box, muted (:819-847): "Strength" and the level at right (:820-823); progress bar (:824); five pills in two columns (:826-846), each a check or cross plus "8+ chars", "A-Z", "a-z", "0-9", "Special (@#$%^&*)" (:838-842). Rules (:492-502): length 8+, an uppercase, a lowercase, a digit, one of `!@#$%^&*`. Levels (:508-515): none met "None" 0%; 1-2 "Weak" 40%; 3 "Fair" 60%; 4 "Good" 80%; 5 "Strong" 100% (today gray, red, yellow, blue, green).
  - Button lock icon + "Change Password"; busy refresh spinner + "Changing..." (:849-861). Disabled until the two new fields match, all five rules are met and Current Password is filled (:517-519, :849).
  - Toasts (category system): success the server's "Password changed successfully" (blueprints/auth.py:1845; fallback same words, :542); errors "Current password is incorrect", "New passwords do not match", "All fields are required" (blueprints/auth.py:1807-1815), the strength validator's sentence, "Failed to change password" (:547, :551; blueprints/auth.py:1848).
  - **What happens next:** the server ends every session of the account, signs every device out, and broadcasts `force_logout` (blueprints/auth.py:1832-1841). This page then shows the error toast "Your password was changed. Please log in again with the new password." for 10 seconds and goes to `/login` after 2 seconds (hooks/useSocket.ts:164-175). No confirm dialog exists before it; do not add one. Draw the two toasts together on a state board.

**Broker tab** (:868-1057), structure fixed (0.6)
- Alert, key icon, title "Broker API Credentials", text "Keys are saved per broker, for as many brokers as you like, and one broker is logged in at a time. Changes apply as soon as you save them on the Broker Configuration page." (:871-878).
- Card "Brokers", description "The broker logged in now and the brokers with saved keys" (:880-886):
  - Error alert (destructive) with the list error when it failed (:888-892).
  - "Logged in" (:895-905, test id `broker-logged-in`): green badge with the broker's name, or "No broker logged in" in muted text.
  - "Configured brokers" (:908-922, test id `broker-configured`): a wrapping row of badges, sorted by name, the logged-in one filled and the rest secondary; or "None yet".
  - Buttons: "Select Broker" (default, link to `/broker`) and "Broker Configuration" (outline, link to `/broker/config`) (:925-932).
- Card "Server Status", "Running services and their configured ports" (:937-978), shown only when the server sends it: three tiles in three columns at every width, each a green "Running" badge, a name ("Flask App", "WebSocket", "ZeroMQ") and `host:port` (:944-974). "Running" is hard-coded: it is not a health check.
- Card "Server Configuration", "Configure ngrok for receiving webhook alerts from external services like TradingView, Chartink, GoCharting, etc." (:981-988):
  - Checkbox "Enable Ngrok Tunnel"; a yellow outline badge "Changed" while it differs from the saved value (:990-1002).
  - "Host Server URL", text, placeholder "https://your-domain.ngrok-free.app", hint "Your ngrok domain or custom domain for receiving webhooks."; while edited, a yellow badge "Changed from: {saved value}" (:1004-1019).
  - "WebSocket URL", text, placeholder "ws://127.0.0.1:8765", hint "WebSocket server URL for real-time market data streaming."; same "Changed from: ..." badge (:1021-1036).
  - Button full width, refresh icon + "Save Ngrok Settings"; busy "Saving..."; disabled until something changed (:1038-1054, :436-440).
  - Toasts (admin): success the server's "Settings updated successfully. Updated: NGROK_ALLOW, HOST_SERVER" (the updated keys, blueprints/broker_credentials.py:167); errors the server's "Invalid HOST_SERVER format. Must start with http:// or https://", "Invalid WEBSOCKET_URL format. Must start with ws:// or wss://", "A value contains a line break. Paste it again as a single line.", "No settings provided to update", "Could not write the .env file. Check that OpenAlgo can write to it, then try again." (blueprints/broker_credentials.py:128-160), fallback "Failed to save settings" (:481, :485).
- Dialog after a successful save (:2127-2151): title with a yellow triangle "Restart Required"; body "Your configuration has been saved to the `.env` file." and "To apply these changes, please restart the OpenAlgo application using your usual method (terminal, service manager, or container orchestrator)."; one button "Got it".

**Alerts tab** (:1060-1462). Every control saves at once to the browser and the Toaster follows it live (stores/alertStore.ts; app/providers.tsx:23-33). Defaults (stores/alertStore.ts:63-89): toasts on, sound on, "Top Right", 3, 3 seconds, every category on.
- Alert, bell icon, "Toast Notification Settings", "Configure how toast notifications appear. Useful for power users running multiple strategies who want to reduce notification spam." (:1061-1068).
- Card "Master Controls", "Enable or disable all toast notifications and sounds" (:1071-1116): switch row "Toast Notifications" / "Show popup notifications for events"; switch row "Sound Alerts" (speaker icon, crossed out when off) / "Play audio alert for important events".
- Card "Display Settings", "Customize toast appearance and behavior" (:1119-1182):
  - "Toast Position", select, placeholder "Select position": "Top Left", "Top Center", "Top Right", "Bottom Left", "Bottom Center", "Bottom Right" (:164-171, :1126-1144).
  - "Maximum Visible Toasts", number 1 to 10, 96 wide, caption "(1-10) Additional toasts will be queued" (:1147-1163; clamped in the store, alertStore.ts:102).
  - "Auto-dismiss Duration", number 1 to 15, caption "seconds (1-15)" (:1166-1180; alertStore.ts:104).
- Four category cards, each a list of switch rows (label, description, switch) (:1185-1307):
  - "Real-time Notifications", "High-frequency alerts from Socket.IO events. Disable these to reduce notification spam during active trading.": "Order Notifications" / "Real-time BUY/SELL order placement, cancellation, and modification alerts"; "Analyzer Mode" / "Real-time sandbox/analyzer mode operation notifications"; "System Alerts" / "Password changes, master contract downloads, and system events"; "Action Center" / "Pending order notifications in semi-auto mode" (:174-199).
  - "Trading Operations", "Notifications from position management, strategies, and Chartink integrations": "Positions" / "Position close/update operations and P&L notifications"; "Chartink" / "Chartink strategy operations and scanner integrations" (:201-216).
  - "Data & Automation", "Notifications from historical data, Python strategies, and workflow automation": "Historify" / "Historical data jobs, file uploads, downloads, and schedules"; "Python Strategy" / "Python strategy uploads, execution, logs, and scheduling"; "Flow Workflows" / "Visual workflow creation, execution, and management" (:218-238).
  - "Admin & Utilities", "Notifications from admin panel, Telegram bot, monitoring, and clipboard operations": "Telegram Bot" / "Telegram bot operations, broadcasts, and user management"; "Admin Panel" / "Market timings, holidays, freeze quantities, and admin settings"; "Monitoring" / "Health monitor, latency dashboard, and security alerts"; "Clipboard" / "Copy to clipboard confirmation messages" (:240-265).
- When Toast Notifications is off: Display Settings and the four category cards drop to 60% and their controls are disabled (:1119, :1131, :1209 etc.). Master Controls and Actions stay; Test Toast is disabled.
- Card "Actions", "Test and manage notifications" (:1310-1364): outline buttons "Test Toast" (toast "This is a test success notification", no category, :1320), "Clear All Toasts" (dismisses all, then "All notifications cleared"), "Reset to Defaults" (rotate icon; toast "Settings reset to defaults"). Then a muted box "Current Configuration" with five pairs: "Toasts:" Enabled/Disabled, "Sound:" Enabled/Disabled, "Position:" e.g. "Top Right", "Max Visible:" "3 toasts", "Duration:" "3 seconds" (:1348-1362). It updates live.
- Card "Understanding Notification Categories" (:1367-1461): four groups with bold lead words ("Real-time Notifications (High Priority)": Orders, Analyzer, System, Action Center; "Trading Operations": Positions, Chartink; "Data & Automation": Historify "(67 toasts - highest volume)", Python Strategy, Flow; "Admin & Utilities": Telegram, Admin, Monitoring, Clipboard), then "Tips for Power Users" (five tips, e.g. "Running 5+ strategies? Set max visible to **2-3** and duration to **2 seconds**"). Copy every line verbatim from :1372-1459.

**System tab** (:1465-1706), value `permissions`
- Alert, folder-check icon, "File Permissions Monitor", "Check file and directory permissions for OpenAlgo components. Incorrect permissions may cause the application to malfunction." (:1466-1473).
- Loading (first open): card with spinner and "Checking permissions..." (:1533-1542).
- Card "System Status" (:1476-1530): title plus badge "All OK" (green) or "Issues Found" (destructive); "Platform: {Linux}" plus " (Windows uses access-based checks)" on Windows; buttons "Refresh" (outline sm; icon only while loading) and "Fix Issues" (default sm, wrench; only when issues exist and not on Windows; icon only while fixing).
- Card "Permission Details", "Click on items with issues to see recommended fixes" (:1545-1659): one row per check (14 checks, blueprints/system_permissions.py:61-76), tinted green or red: status icon (circle-check; file-warning when the path exists; x-circle when it does not); path in mono; badges "Sensitive" (lock icon) and "Directory"; the description; "Expected: {755} ({rwxr-xr-x})"; when it exists "Actual: {644} ({rw-r--r--})" in green or red; an issue box: the server's issue ("Path does not exist", "Permission should be 600, currently 644", "Owner permission should be at least 7, currently 5", "Not readable", "Not writable", blueprints/system_permissions.py:176-224) then "Fix: Create the directory or file" or "Fix: `chmod {600} {.env}`" (not on Windows); a yellow warning box "World writable - consider restricting permissions" (:233) when there is no issue.
- Card "Understanding Permissions" (:1662-1705): "Permission Format (Unix/Linux/macOS)", "Permissions are shown as a 3-digit number (e.g., 755) where:", the five digit meanings (7, 5, 6, 4, 0); "Sensitive Files" paragraph (with `.env` and `keys/` chips); "Windows" paragraph.
- Toasts (admin): "Failed to load permission status"; "Fixed {n} permission issues"; "{n} issues could not be fixed automatically" (warning); when nothing was done, the server's "Fixed 0 items, 0 failed" (info); "Failed to fix permissions" (:395, :416-430).

**Theme tab** (:1709-1855). Already designed as ThemeTab (Ca36), ThemeModeTile (Ca1U), AccentTile (Ca2O); reuse their content and states (registry/theme-tab.json). Source, for checking:
- In Analyzer only, destructive alert "Theme Changes Disabled", "Theme customization is disabled while in Analyzer Mode. The purple theme is automatically applied for visual distinction. Switch back to Live Mode to change themes." (:1711-1721).
- Card "Current Theme": description "{Light} Mode with {Zinc} accent" or "Analyzer Mode (Purple Theme)"; four 24 swatches (Primary, Secondary, Accent, Muted); outline "Reset" (disabled in Analyzer or when already Light with Zinc) (:1724-1754).
- Card "Theme Mode", "Choose between light and dark interface": tiles "Light" / "Clean, bright interface for daytime trading" and "Dark" / "Reduced eye strain for extended sessions", check on the selected (:67-80, :1757-1798).
- Card "Accent Color", "Customize the primary accent color": eight swatches Zinc, Slate, Gray, Neutral, Green, Blue, Violet, Orange; 4 across below sm, 8 from sm (:83-92, :1801-1832). (v3 proposal on Ca36: Magenta, Violet, Ink.)
- Card "About Themes": "Light Mode:", "Dark Mode:", "Analyzer Mode:" paragraphs (:1835-1854).
- Mode and accent cards at 60% and disabled in Analyzer.
- Toasts (system): "Theme changed to dark", "Accent color changed to violet", "Theme reset to default", "Cannot change theme while in Analyzer Mode" (:646-672). Changes apply to the whole app at once.

**SMTP tab** (:1858-2044). Defaults before load: server "smtp.gmail.com", port 587, HELO "smtp.gmail.com", TLS on (:290-296); after load the saved values, and the test address prefilled with the SMTP username (:344-353).
- Card "SMTP Configuration", "Configure email settings for password reset notifications" (:1859-1865).
- Alert, mail icon, "Gmail Configuration Tips": "**Personal Gmail:** Server: smtp.gmail.com:587"; "**Password:** Use App Password (not your regular password)"; "**Setup:** Google Account - Security - 2-Step Verification - App passwords" (:1867-1884).
- Form (:1886-1972): "SMTP Server" placeholder "smtp.gmail.com" and "SMTP Port" (number, placeholder "587", hint "587 (STARTTLS) or 465 (SSL/TLS)") side by side at every width; "Username/Email" (email, "your-email@gmail.com"); "Password/App Password" (password; placeholder "Password is set (enter new to change)" when one is saved, else "Enter your App Password"; cleared after save); "From Email" (email, "your-email@gmail.com"); "HELO Hostname" ("smtp.gmail.com"); checkbox "Use TLS/SSL"; button mail icon + "Save SMTP Settings", busy "Saving...".
- "Test Configuration" (h4) and "Send a test email to verify your SMTP settings." (:1975-1979); email input "Enter email address to test"; "Send Test" (outline, send icon; spinner only while sending); "Debug" (ghost, bug icon; spinner only while debugging) (:1980-2018).
- Debug result alert (:2020-2039): green border "SMTP Debug Complete" or yellow border "SMTP Connection Issues"; the message; a list of detail lines from the server (utils/email_debug.py:39-104), e.g. "SMTP Server: smtp.gmail.com", "Use TLS: True", "Starting TLS...", "Authentication successful", "Connection closed successfully"; message "Connection test successful", or "Authentication failed: ..." with "Try using App Password for Gmail".
- Toasts (admin): "SMTP settings updated successfully" (server; fallback "SMTP settings saved successfully"), "Failed to save SMTP settings"; "Please enter an email address to test"; the server's "Test email sent successfully to trader@example.com. Please check your inbox (and spam folder)." (utils/email_utils.py:255), "Please provide a valid email address.", "Failed to send test email" (:581-618).

**TOTP tab** (:2047-2123)
- Card "TOTP Authentication", "Manage your Two-Factor Authentication settings" (:2048-2052).
- Alert, shield icon, "About TOTP Authentication", "TOTP (Time-based One-Time Password) provides an additional layer of security. You'll need an authenticator app like Google Authenticator or Authy to generate codes for password recovery." (:2054-2062).
- Nested card "2FA Enforcement" (TwoFactorEnforcement.tsx:147-251): shield-check icon title; description (em dash, see 0.7); while loading a 20 spinner (:138-144).
  - Bordered row: "Enable 2FA" / "Master switch. When off, every per-purpose toggle below is ignored and the install behaves as it did before this feature." and a switch (:159-168). Turning it off clears every purpose (:90-101).
  - When on, a bordered block: "Apply 2FA to:" with a text button "Select all" / "Clear all" (:174-181); three switch rows: "Dashboard sign-in" / "Require a 6-digit code after password on every login."; "Remote MCP authorization" / "Require a fresh code at the OAuth consent screen when an MCP client requests order-placement scope."; "Password reset" / "Disable the email reset path; force the authenticator app for every password reset." (:24-40).
  - When anything differs from the saved state, an amber box: "Confirm with TOTP code" / "Enter the current 6-digit code from your authenticator app to apply this change. Required whether you are turning 2FA on or off."; a 6-digit numeric field, mono, centred, placeholder "123456", at most 320 wide; "Save 2FA settings" (disabled until 6 digits; spinner while saving) and "Cancel" (outline; restores the saved state) (:199-243).
  - "Last TOTP verification: {date and time in the browser locale}" when known (:245-249).
  - Toasts (system): "Failed to load 2FA settings"; "Enter your 6-digit authenticator code to confirm."; "2FA settings updated."; the server's "Invalid TOTP code." or "TOTP code is required to change 2FA settings." (blueprints/auth.py:749-756); fallback "Failed to update 2FA settings.".
- Muted panel (:2066-2112): "Your TOTP QR Code"; QR image 192 on a white tile; "Manual Entry", "Secret key for manual entry:", the secret in code style with a copy icon button (aria "Copy TOTP secret"; toasts "Copied to clipboard" / "Failed to copy", category clipboard); "Setup Instructions:" numbered: "Install an authenticator app (Google Authenticator, Authy, etc.)", "Scan the QR code above or enter the secret key manually", "Save your backup codes in a safe place", "You'll need the TOTP code to reset your password if you forget it".
- If the QR is missing: destructive alert "TOTP Not Available", "Unable to load TOTP setup. Please contact your administrator." (:2113-2120).

**Tables:** none (lists and pairs only). **Filters:** none. **Live:** no socket subscription of its own; theme and alert settings apply immediately; a mode switch from the top bar locks the Theme tab at once (`appMode` from the store, :269, :325); a password change ends the session through `force_logout`.

### 1.4 Markets

No market branch on any tab (1.3 inspected end to end; grep for `crypto`, `broker_type`, `currency` finds nothing). A crypto trader sees the same page; the Broker tab simply shows "Delta Exchange" as the logged-in and configured name. No crypto row. One optional check board (Broker tab with `deltaexchange` logged in) is enough if the owner wants to see it.

### 1.5 Today's layout and what is wrong

Layout: a 768 column (`max-w-3xl`) centred inside the 1248 container, so at 1440 there are 336 px of empty page on each side (see `reference/current/profile-theme-light-1440.png`). Header 3 rows, a seven-column tab strip, then cards stacked with 24 gaps. Breakpoints: tab labels `hidden sm:inline` (icons only below 640); Account Information `grid-cols-2` always; Brokers `grid-cols-1 sm:grid-cols-2`; Server Status `grid-cols-3` always (cramped on phones); requirement pills `grid-cols-2`; Theme Mode `grid-cols-1 sm:grid-cols-2`; accents `grid-cols-4 sm:grid-cols-8`; SMTP Server/Port `grid-cols-2` always; the test row is input plus two buttons in one row at every width.

What is wrong for a trader:
1. Width wasted: two thirds of a 1440 screen is empty while the Alerts tab runs to about 13 cards and roughly 2,500 px of scrolling.
2. Explanations come before the work: the SMTP tips, the TOTP "About" alert and every tab's intro alert sit above the form, pushing the controls down; the help cards ("Understanding ...", "About Themes") are full cards at the same weight as the settings.
3. On a phone the tabs are seven bare icons (folder-check for System, key for Broker): guesswork.
4. Colour carries no consistent meaning: about 67 hard-coded palette classes; "Good" password strength is blue (the v3 buy colour); the Analyzer theme notice is destructive red for a notice that is not an error; permission rows are tinted green even when nothing needs attention; "Running" is a green badge that never changes.
5. The 2FA confirm box and the "Changed" badges appear far from the control that caused them on a long page.
6. Two primary buttons on the Broker tab, a full-width Save that reads as the page's main action.

### 1.6 v3 layout

Template: Foundations page templates (PageTemplatesSheet Ca4G, part `settings`: "Profile Settings (section list 240, form, context help 320)"). Follow its rules as drawn on that board. This brief applies it from 1280 up and turns the section list into a tab strip below 1280.

**Decision to flag:** ThemeTab (Ca36), drawn earlier on Foundations, shows the Profile page with a horizontal tab strip; Ca4G, drawn later, sets the section list for this exact page. The device boards follow Ca4G; Ca36 stays as the Foundations specimen of the Theme content. Say so in the board note.

#### Desktop 1440 x 900

Frame: Ca6A `current: 'profile'`, `title: 'Profile Settings'`. Body 1200 x 824:

- **Section list, 240** (local SettingsSectionList): surface ground, right hairline (`c.rule`). Head block, 16 padding: IconButton (Ca1D) 28 ghost `arrow-left` (to `/dashboard`, same as the source's bare arrow), then 8 gap, then "Manage your account settings and security preferences" 12/16 `text2` (two lines). Bottom hairline. Seven rows, 40 high, padding 16: icon 16 + label 14/500 in `text2`; hover `raised`; current row `pressed` ground, `text` colour, 2px accent rule at the left edge (the Rail's current mark). Order and labels as the source: Account, Broker, Alerts, System, Theme, SMTP, TOTP. Reason: all seven settings areas stay labelled and visible, and the list costs width (plentiful at 1440) instead of height (the constraint).
- **Content, 958**, scrolls on its own. A tab's content is an optional **lead band** then **tiles**:
  - Lead band (local, surface, bottom hairline, padding 16, height to content, about 56 to 72): the source's intro alert as plain text, not a box (it explains, it does not warn): title 14/600 `text`, text 12/16 `text2`, max line 880. Tabs with a lead: Broker ("Broker API Credentials"), Alerts ("Toast Notification Settings"), System ("File Permissions Monitor"), TOTP ("TOTP Authentication" with "Manage your Two-Factor Authentication settings").
  - Tiles are SectionPanel (Ca29) instances on hairlines: header 40 with the source card title (14/600) and, where the source has one, the card description as a 12/16 `text2` line at the top of the body (the header `meta` slot is too short for most of them). Two tilings: **main 637 + aside 320** (Ca4G's form plus context help) where the tab is one form and has context; **full 958** where the content is long lists or wide rows.

Per tab:

| Tab | Tiling at 1440 | Main (637) or full width | Aside (320) | Primary |
| --- | --- | --- | --- | --- |
| Account | main + aside | "Change Password": Field (Ca1O, calm) + Input (Ca1E, 36, password) x 3 stacked, the match line under Confirm as a 12 caption (`profit` "Passwords match" / `loss` "Passwords do not match": the one place colour carries yes or no); strength block on `raised`, radius 6, 16 padding: "Strength" left and the level right (14/500), Progress (Ca11) tone by level (Weak `loss`, Fair `warning`, Good and Strong `profit`; None empty), PasswordChecklist (local) two columns, met = 16 `circle-check` in `profit` + label in `text`, not met = 16 `x` in `text3` + label in `text2`; Button (CaS) primary 36 lock icon "Change Password" (loading "Changing...") | "Account Information": Field "Username" with Input disabled showing `trader`; Field "Account Type" with Tag (CaT) neutral soft, sans, "Administrator" | Change Password |
| Broker | full 958, source order (structure fixed) | Lead. "Brokers" panel: one row of three zones: "Logged in" (micro label; Tag profit soft, sans, broker name, as BrokerCard Ca5S marks Active; or "No broker logged in" 14 `text2`), "Configured brokers" (micro label; Tags neutral soft, sans, sorted, the logged-in one profit soft; or "None yet"), actions at the right: Button secondary 32 "Select Broker", Button outline 32 "Broker Configuration"; list error as InlineAlert (Ca14) loss above the row. "Server Status" panel (when sent): description line, then three cells tiled on hairlines, each StatusPill (CaV) `done` plate "Running", name 14/500, `host:port` mono 12 `text2`. "Server Configuration" panel: description line; Checkbox (Ca1L) "Enable Ngrok Tunnel" with Tag warning soft "Changed" beside it when changed; "Host Server URL" and "WebSocket URL" side by side (two Fields, each with its hint, and Tag warning soft "Changed from: {saved}" under the field when edited); Button primary 36 "Save Ngrok Settings" (refresh icon; disabled until changed; loading "Saving...") at the left under the fields | none | Save Ngrok Settings |
| Alerts | full 958: two columns 479 / 478, then help full width | Lead with the intro text. Left column: "Master Controls" (2 SettingRows with Switch), "Display Settings" (3 SettingRows: SelectTrigger 36 x 200 for "Toast Position"; number Input 36 x 80 for "Maximum Visible Toasts" with its caption as the row description; same for "Auto-dismiss Duration"), "Actions" (description line; Button outline 32 "Test Toast", "Clear All Toasts", "Reset to Defaults" with rotate icon, in one row; micro label "Current Configuration" and KeyValueList (Ca27) density 28, sans values, the five pairs with their colons). Right column: "Real-time Notifications", "Trading Operations", "Data & Automation", "Admin & Utilities", each description line then SettingRows with Switch. Under both: "Understanding Notification Categories" as one panel, the four groups in four columns, "Tips for Power Users" below them full width. Toasts off: Display Settings and the four category panels at 50% (spec disabled), controls disabled | none | none (every control saves on change) |
| System | full 958 | Lead. "System Status" panel: header title "System Status", Tag profit soft "All OK" or loss soft "Issues Found" beside it, `meta` "Platform: Linux"; header actions Button outline 28 "Refresh" (refresh icon; spinner while loading) and Button primary 28 "Fix Issues" (wrench; only with issues, not on Windows; spinner while fixing). "Permission Details" panel: description line, then 14 PermissionRows (local), 44 high, on hairlines: status icon 16 (`circle-check` `profit`; `file-exclamation-point` `loss`; `circle-x` `loss`) at 32; path mono 14/500 + Tag outline sans "Sensitive" / "Directory" (drop the lock glyph from the tag: no icons inside text) in 240; description 14 `text2` flex; "Expected: 755 (rwxr-xr-x)" mono 12 in 200; "Actual: 755 (rwxr-xr-x)" mono 12 in 200, `profit` or `loss`. A failing row adds a strip under it on `lossSoft`: the issue 14/500 `loss`, then "Fix: chmod 600 .env" (mono for the command) or "Fix: Create the directory or file". A warning row adds a strip on `warningSoft` with the warning text. Correct rows get no tint (colour only where something needs attention). Loading: the panel body shows Spinner (CaZ) 16 + "Checking permissions..." centred. Not checked yet (opened by `?tab=permissions`): lead and help only. Then "Understanding Permissions" as a help panel with three columns (format, sensitive files, Windows) | none | Fix Issues (when shown) |
| Theme | full 958 | ProfileThemeSection (local, 0.10 item 8) at 958: Analyzer notice first (as Ca36 draws it), "Current Theme" row (description, four swatches, Reset outline 32), "Theme Mode" with three ThemeModeTile (Ca1U) at about 293 wide, `chartHeight` 280, "Accent Color" with three AccentTile (Ca2O) and Ca36's proposal note, "About Themes" (may sit below the fold). Same states as Ca36: Live dark selects Dark, Live light selects Light with Reset disabled, Analyzer locks all at 50% | none | none |
| SMTP | main + aside | "SMTP Configuration" panel: description line; Fields (calm, 36): "SMTP Server" and "SMTP Port" (number, mono, hint) side by side (the port 160 wide), then "Username/Email", "Password/App Password", "From Email", "HELO Hostname" full main width; Checkbox "Use TLS/SSL"; Button primary 36 mail icon "Save SMTP Settings" (loading "Saving..."). "Test Configuration" panel: "Send a test email to verify your SMTP settings."; Input (flex) + Button outline 36 send icon "Send Test" + Button ghost 36 bug icon "Debug"; the debug result under it as a local alert block (InlineAlert Ca14 takes plain text only): tone `profit` soft with title "SMTP Debug Complete" or `warning` soft with "SMTP Connection Issues", the message 14, the detail lines as a list in mono 12 `text2` | "Gmail Configuration Tips" panel: the three tips with bold lead words, values like `smtp.gmail.com:587` in mono | Save SMTP Settings |
| TOTP | lead + main + aside | InlineAlert (Ca14) info, title "About TOTP Authentication", the text. "2FA Enforcement" panel (title with shield-check is drawn without the icon if the panel title takes none): description (0.7 proposal), SettingRow "Enable 2FA" (title 14/600) with Switch; when on, micro label "Apply 2FA to:" with Button link 24 "Select all" / "Clear all" at the right, then three SettingRows; when dirty, a confirm block on `warningSoft` with a 1px `warning` outline at 40%, radius 6, 16 padding: "Confirm with TOTP code" 14/600, the explanation 12 `text2`, CodeEntry (Ca5F) `kind: 'field'`, `length: 6`, `placeholder: '123456'`, 320 wide, then Button primary 36 "Save 2FA settings" and Button outline 36 "Cancel"; "Last TOTP verification: ..." 12 `text3` at the foot | "Your TOTP QR Code" panel: QrTile (local) centred; micro label "Manual Entry", "Secret key for manual entry:" 12 `text2`, KeyBar with the secret in mono 12 (wraps by character, never truncates) and an IconButton 28 `copy`; "Setup Instructions:" and the numbered list 12 `text2`. Missing QR: InlineAlert loss "TOTP Not Available" with its text instead | Save 2FA settings (when shown) |

Dialog: "Restart Required" with Dialog (Ca15) 400, `closable: false` (an AlertDialog has no close), on a `scrim` layer through Ca6A `overlay`: body the two paragraphs (`.env` in mono), footer one Button primary "Got it". Dialog titles take no icon in Ca15; draw the `triangle-alert` in `warning` locally before the title if the board note allows, else drop it (as the sign-in family did).

Page loading: keep the section list (it is static) and draw Skeleton (Ca10) blocks in the content column, in place of today's one spinner.

Above-the-fold check at 1440 (body 824): Account about 540 main; Broker about 650; Alerts left column about 700 and right column through Data & Automation about 740; System about 760 with 14 rows and no strips; Theme about 710 before About Themes; SMTP about 610 plus Test Configuration about 130; TOTP about 600. Screenshot each and adjust spacing, never the order.

#### Tablet 1024 x 768

Rail 56, body 968 x 692. The section list becomes:
- Band 40 (surface, bottom hairline, padding 12): IconButton 32 `arrow-left` and the description 14 `text2` on one line.
- Tabs (Ca1J) size 40, labels only (Ca1J has no icons), not stretched, left aligned, current underlined in accent.

Content 968 keeps the desktop tilings: main 647 + aside 320; Alerts two columns of 484; System, Theme and Broker full width (Theme Mode tiles about 296 wide). Height for content is 612: Account fits whole; Alerts shows Master, Display and the top of Actions on the left and Real-time and Trading Operations on the right.

#### Tablet portrait 768 x 1024

Rail 56, body 712 x 948. Band 44 (IconButton 44 visual 32), Tabs 44 (seven labels fit without scrolling, about 570). One column, source order: Account Information then Change Password; Broker as desktop but the Brokers row stacks (Logged in, Configured brokers, then the two buttons) and Server Status keeps three cells; Alerts in one column (Master, Display, the four categories, Actions, help); System rows become two lines (path, tags and status icon on line 1; description and Expected / Actual on line 2); Theme Mode tiles three across if each is at least 200 wide with ChartCanvas `compact`, else two across with the Analyze mode tile starting the next row; SMTP with tips after Test Configuration; TOTP with the QR panel after 2FA Enforcement. Controls 44.

#### Phone 390 x 844

Ca39 phone, title "Profile Settings", bottom bar current `menu`. Body 390 x 644:
- Band 44: IconButton 44 `arrow-left`, description 12 `text2` (one line).
- Tabs 44, horizontally scrolling, labels visible (fixes today's icon-only strip), the current tab scrolled into view, 16 between labels.
- Content one column, 12 padding, every control 44, buttons full width. Source order per tab as in the 768 portrait list. Specifics: Account Information as two KeyValue rows (Username, Account Type); SMTP Server and Port stack (port no longer squeezed); the test row stacks (input, then Send Test and Debug side by side); System rows as two-line cards; Alerts SettingRows keep the switch at the right with the description wrapping under the title; Theme Mode and Accent tiles one per row (rarely visited, the preview is the point, so scrolling is acceptable). TOTP: put Manual Entry (secret and Copy) above the QR inside its panel: on a phone the trader usually adds the key to an authenticator on the same phone and cannot scan their own screen.

#### Analyzer look

Tokens and the seven cues only, plus the Theme tab's lock (Ca36's Analyzer state: notice, everything at 50%, Reset disabled, theme toggle disabled in the top bar).

### 1.7 Sample data

- Session 17 Dec 2026, 14:35 IST. Broker badge `zerodha`, user "trader", avatar initial T (the books and later families use T; the spec's section 7 says R: keep T on every board of this family).
- Account: Username `trader`; Account Type "Administrator". Default board: empty password fields, Strength "None", all five rules unmet, button disabled. State board: Current 10 bullets, New 11 bullets, Confirm 11 bullets with "Passwords do not match", Strength "Good" 80% (missing the special character). Success board: toast "Password changed successfully" stacked under "Your password was changed. Please log in again with the new password.".
- Broker: Logged in "Zerodha"; Configured brokers "Angel One", "Delta Exchange", "Zerodha". Server Status: Flask App `127.0.0.1:5000`, WebSocket `127.0.0.1:8765`, ZeroMQ `127.0.0.1:5555`. Server Configuration: ngrok off, Host Server URL `http://127.0.0.1:5000`, WebSocket URL `ws://127.0.0.1:8765`. Changed state: ngrok on with "Changed", Host Server URL `https://openalgo.example.com` with "Changed from: http://127.0.0.1:5000", Save enabled; then the Restart Required dialog and the toast "Settings updated successfully. Updated: NGROK_ALLOW, HOST_SERVER". Pre-broker board: "No broker logged in", Configured brokers "Zerodha", no broker badge.
- Alerts: defaults (all on, Top Right, 3, 3 seconds; Current Configuration Enabled, Enabled, Top Right, 3 toasts, 3 seconds). Power-user state (from the source's own tips): Maximum Visible 2, Duration 2, Analyzer Mode off, Historify off, with the toast "This is a test success notification" at the top right. Toasts-off state: Toast Notifications off, dependent panels dimmed, Current Configuration "Toasts: Disabled".
- System: Platform "Linux", 14 rows in source order (`db` Directory, `db/openalgo.db`, `db/latency.db`, `db/logs.db`, `db/sandbox.db`, `db/historify.duckdb`, `.env` Sensitive, `log` Directory, `log/strategies` Directory, `keys` Sensitive Directory, `strategies` Directory, `strategies/scripts` Directory, `strategies/examples` Directory, `tmp` Directory) with the server's descriptions (blueprints/system_permissions.py:62-75). Default board: all correct, "All OK". Issues board: `.env` Expected 600 (rw-------), Actual 644 (rw-r--r--), "Permission should be 600, currently 644", "Fix: chmod 600 .env"; `tmp` Expected 755, Actual 777 (rwxrwxrwx), correct with the warning "World writable - consider restricting permissions"; "Issues Found", Fix Issues shown.
- Theme: as Ca36 (dark selects Dark, light selects Light, Analyzer locked).
- SMTP: SMTP Server `smtp.gmail.com`, Port 587, Username/Email `trader@example.com`, password saved (placeholder "Password is set (enter new to change)"), From Email `trader@example.com`, HELO `smtp.gmail.com`, Use TLS/SSL checked, test address `trader@example.com`. Debug board: "SMTP Debug Complete", "Connection test successful", details: "SMTP Server: smtp.gmail.com", "SMTP Port: 587", "Username: trader@example.com", "Password: ****************", "Use TLS: True", "HELO Hostname: smtp.gmail.com", "SSL Context created (certificate and host name verified)", "Using SMTP with STARTTLS (port 587)", "Starting TLS...", "TLS started successfully", "Connection established", "Attempting authentication...", "Authentication successful", "Connection closed successfully".
- TOTP: default board 2FA off (master switch only). State board: Enable 2FA on, Dashboard sign-in on, Remote MCP authorization on, Password reset off, confirm box with code `482193`, "Last TOTP verification: 17/12/2026, 9:12:44 am". Secret `ROIFSF6BYLX25Q4M3HKUKJMSV67A22D6` (random, never a working secret) and the placeholder QR.

---

## 2. `/apikey` API Key (pages/ApiKey.tsx, 446 lines)

### 2.1 Who and why

The trader wiring OpenAlgo to the outside: TradingView, Amibroker, ChartInk, Excel, Python, MCP all authenticate with this one key (docs `getting-started/windows-installation/accessing-openalgo.md:7`: "Generate the OpenAlgo API key at /apikey"). They come to copy the key, regenerate it when it leaked, and choose whether outside orders execute at once or wait in Action Center ("Open the profile menu's API Key page ... In Order Execution Mode, choose Semi-Auto", docs `new-features/action-center.md:21-22`). The API Playground card sends them on to test calls.

### 2.2 Priority

| Viewport | Above the fold | Lower |
| --- | --- | --- |
| 1440 x 900 | The key with show and hide, Copy, Regenerate; Order Execution Mode with both choices, their captions and the current-mode line; the Playground panel beside | nothing needs to go lower |
| 1024 x 768 | Same, two columns | the Playground "How it Works" list may reach the fold |
| 390 x 844 | The key (wrapped), Copy and Regenerate, Order Execution Mode with the current-mode line | API Playground |

### 2.3 Inventory

- Loading: one 32 spinner, `py-16` (:198-204). Read `GET /apikey` as JSON (:58-85); errors as toasts (system): "Failed to load API key - please refresh" (:77), "Failed to load API key" (:81).
- Frame: `py-6`, `grid grid-cols-1 lg:grid-cols-2 gap-6` (:207-208). No page heading (recon 17).
- Card "API Key Management" (key icon) (:210-334):
  - Description: "Your API key was automatically generated during account creation. You can view it below or generate a new one if needed." or, with no key, "Your API key could not be found. Please generate a new one." (:216-220).
  - Key bar, muted (:224-244): key icon; the key in mono, `truncate`, shown masked as the first 8 characters, 32 bullets, the last 8 (:227-231), in full when revealed, or "No API key generated"; ghost icon button, title and aria "Show API key" / "Hide API key", eye or eye-off, disabled with no key.
  - Buttons sm (:247-262): "Copy" (default, copy icon; disabled with no key; toasts "API key copied to clipboard" / "Failed to copy API key", category clipboard) and "Regenerate" or "Generate" (outline, refresh icon spinning while regenerating).
  - Divider, then "Order Execution Mode" (h3) and "Choose between automatic execution or manual approval." (:265-273).
  - Two buttons on a muted track (:275-295): "Auto Mode" (check icon; solid green when current) and "Semi-Auto" (alert-circle icon; solid yellow when current). Pressing the other one switches at once, no confirm; both disabled during the request. Captions under them: "Execute immediately", "Queue for approval" (:296-299).
  - Alert with info icon, green or yellow tinted (:302-330): "Current mode: **Auto** - All orders will execute immediately" or "Current mode: **Semi-Auto** - All orders will be queued in **Action Center** for approval" ("Action Center" links to `/action-center`).
  - Toasts (system): "Order mode updated to Semi-Auto" / "Order mode updated to Auto" (:184-187); errors the server's sentence or "Failed to update order mode" (:189, :192). Server refusals (blueprints/apikey.py:72-81, :165-180): "Your sign-in has ended. Sign in again, then retry.", "The request could not be read. Reload the page and try again.", "This request names an account other than the one signed in. Reload the page and try again.", 'Invalid mode. Must be "auto" or "semi_auto"', "An error occurred while updating order mode".
- Card "API Playground" (:337-393): title with a 32 icon tile (yellow to amber gradient, zap); description "Test and explore OpenAlgo REST APIs directly in your browser. Send requests, view responses, and experiment with all available endpoints without writing any code."; "Features" (green ticks): "Send GET/POST requests to any endpoint", "Syntax highlighted JSON responses", "Copy response or cURL command"; "How it Works" numbered: "Select an endpoint from the sidebar", "Modify the request body as needed", "Click Send to execute the request", "View the JSON response instantly"; muted tip "**Tip:** Your API key is automatically injected into requests when you use the Playground. No need to copy it manually."; button arrow-right + "Open Playground" to `/playground` (full width below sm).
- Dialog (alertdialog) (:397-443): title "Regenerate API Key?" or "Generate API Key?"; description "Are you sure you want to regenerate your API key? The current key will be invalidated and any applications using it will need to be updated." or "Generate a new API key for authenticating your API requests?"; when devices are signed in with a code (read when the dialog opens, :98-108), a bordered block: "Devices signed in with a code keep working: they use the new key on the server."; if any can trade, "These devices can place orders:" and a bulleted list "“{device name}” ({client name})"; Checkbox "Also sign out all devices". Footer "Cancel" and "Regenerate" / "Generate".
- Regenerate toasts (system): "API key generated successfully" (the key is then revealed, :148-151); errors the server's sentence or "Failed to generate API key" (:154, :157); with the checkbox, "Signed out {n} device(s)." or "The devices are still signed in. {reason}" / "The devices are still signed in. Sign them out on Connected devices." (:110-123).
- Tables, tabs, filters: none. Live: none.

### 2.4 Markets

No branch. The key and the order mode apply to every broker. No crypto row.

### 2.5 Today's layout and what is wrong

Two equal cards side by side from lg (612 each at 1440), stacked below; no page heading. Problems: the Order Execution Mode, a safety setting that decides whether outside orders reach the broker unreviewed, hides under the key inside the same card; Auto and Semi-Auto are painted green and yellow, which read as profit and warning; the Playground card, a link to another page, has the same weight as the key and a gradient tile; "Copy", the thing most visits are for, is a small button; the full key truncates without a way to see it all on narrow screens.

### 2.6 v3 layout

**Desktop 1440 x 900.** Ca6A `current: 'apikey'`, `title: 'API Key'`. Body 1200 tiled on hairlines: left column 800, right column 400.
- Left top: SectionPanel (Ca29) "API Key Management": description 14 `text2`; KeyBar (local) 44 high on `raised`, radius 6: key icon 16 `text3`, key in mono 14 (masked `09c2e504••••••••••••••••••••••••••••••••9a37b847`, or the full 64 characters, which fit at 14 in 800), IconButton (Ca1D) 32 eye / eye-off at the right; then Button (CaS) primary 36 copy icon "Copy" and Button outline 36 refresh icon "Regenerate". Copy is the page's one primary: copying the key into a platform is why most traders come.
- Left below: SectionPanel "Order Execution Mode" (split from the key card: different concern, same words): "Choose between automatic execution or manual approval." 14 `text2`; Segmented (Ca1I) `options: ['Auto Mode', 'Semi-Auto']`, `mono: false`, `stretch: true`, size 36, both segments buttons (the test pins button "Semi-Auto"); the captions "Execute immediately" and "Queue for approval" 12 `text3`, each centred under its segment; then the current-mode line as InlineAlert (Ca14): tone `neutral` for Auto, `warning` for Semi-Auto (orders wait for someone; that needs attention), text "Current mode: Auto - All orders will execute immediately" / "Current mode: Semi-Auto - All orders will be queued in Action Center for approval" with "Action Center" as a text link (local, InlineAlert text is plain: draw the link run locally). No green, no yellow fills on the segments: Segmented has no accent by rule. The source's segment icons (check, alert-circle) are dropped: Segmented takes words only.
- Right: SectionPanel "API Playground", full height: description 14 `text2`; micro label "Features" and the three lines with a 16 `check` in `text2` (not green: colour is money); micro label "How it Works" and the numbered list; the tip on `raised`, radius 6, 12 padding, 12 `text2` with "Tip:" at 500; Button outline 36 arrow-right "Open Playground". No icon tile, no gradient.
- Dialog: Dialog (Ca15) 400, `closable: false`, on a scrim: title, description 14 `text2`, the devices block on `raised` radius 6 12 padding (the sentence; micro label-free line "These devices can place orders:" 14/500 and the list; Checkbox "Also sign out all devices"); footer Button outline "Cancel" and Button danger "Regenerate" (loss fill because the old key stops working at once, spec 3.1; the source uses the default style, flag it). "Generate" (no key yet) stays primary.
- States: no key (description, "No API key generated" in `text3`, eye and Copy disabled, "Generate"); revealed key; Semi-Auto; regenerate dialog with devices; loading (Skeleton Ca10 blocks in the three panels instead of the lone spinner); toasts "API key generated successfully" and "Order mode updated to Semi-Auto".

**Tablet 1024 x 768.** Body 968: left 608, right 360. The revealed key at mono 14 needs about 540 + icon and eye: use mono 12 below 1280 so all 64 characters fit on one line. Never cut the middle of a key.

**Tablet portrait 768 x 1024.** One column: key panel, mode panel, Playground panel. Controls 44.

**Phone 390 x 844.** Ca39 phone, title "API Key". One column, 12 padding. KeyBar: the key wraps onto two lines in mono 12 (break anywhere; the source truncates, which hides the last 8 characters the mask is meant to show), eye IconButton 44 at top right of the bar; Copy and Regenerate side by side, 44, each half width. Segmented 44 stretched, captions under; InlineAlert. Playground panel below the fold, "Open Playground" full width.

### 2.7 Sample data

Key (random, never a working key): `09c2e50404a369a411c33c4d0bfba5a879c97089ddd3fc69edac6cde9a37b847`; masked `09c2e504` + 32 bullets + `9a37b847`. Order mode Auto on the default board; Semi-Auto on a state board. Regenerate dialog devices: “Android phone” (OpenAlgo Mobile) under "These devices can place orders:"; “Living room TV” is signed in but not listed (no Trading). Session, broker and initial as 1.7.

---

## 3. `/devices` Connected devices (pages/ConnectedDevices.tsx, 403 lines; lib/deviceText.ts; api/devices.ts; components/devices/SignInOff.tsx)

### 3.1 Who and why

The owner of the install, checking which phones and TVs are signed in with a code (OpenAlgo Mobile, OpenAlgo TV), what each may do and when it was last used, and signing one or all of them out at once, for example after losing a phone (docs `new-features/device-sign-in/connected-devices.md`: "If you lose your phone, sign it out here"). It opens before a broker login so this works at any hour.

### 3.2 Priority

| Viewport | Above the fold | Lower |
| --- | --- | --- |
| 1440 x 900 | Description and "Sign out all devices"; any alert; every signed-in device with its permissions, history lines and its "Sign out" | "Signed out in the last 30 days" may start above the fold; fine either way |
| 1024 x 768 | Same; three device rows fit | Recent list |
| 390 x 844 | Description, "Sign out all devices", alerts, the first device with "Sign out" | Other devices, the recent list |

### 3.3 Inventory

- Reads (TanStack Query, no polling): discovery (is device sign-in off and why), then the catalogue, then the list (:141-164). No loading view: until they answer the page shows the header without its button and an empty card.
- Frame `py-6 space-y-6` (:227). Header row, wraps (:228-248): h1 monitor-smartphone icon + "Connected devices"; "Phones and TVs signed in to this OpenAlgo with a code. Signing one out takes effect at once."; once the catalogue loaded, a destructive button "Sign out all devices" (disabled while busy or with no device).
- Alerts, as they apply (:250-288):
  - Sign-in off (default style): "Device sign-in is turned off on this server. An admin can turn it on in Admin → Device sign-in." / "Device sign-in is not ready on this server. Admin → Device sign-in says why." / "Device sign-in is not available on this server." (SignInOff.tsx:21-37; "Admin → Device sign-in" links to `/admin/device-sign-in`).
  - Trading off (default): "Trading from devices is turned off on this server. Devices can read market data and your account, but cannot place orders. An admin can allow it in Admin → Device sign-in." (SignInOff.tsx:39-45).
  - No API key (warning): "Create your API key on the API Key page first. Your devices use it on the server and never see it." ("API Key page" links to `/apikey`).
  - Errors (destructive): the server's sentence, or "Could not reach OpenAlgo. Check the connection and try again." / "That did not work. Try again in a moment." (api/devices.ts:135-136).
- Card "Signed in" (h2), "To sign a device in, start the sign-in in the OpenAlgo app on it and approve the code here in the browser." (:290-318). Empty: "No devices are signed in." (:302-303).
- Active row (:74-118), bordered: smartphone icon (tv icon for OpenAlgo TV); “{device name}” bold; badge "New" (approved within 24 hours); outline sm "Sign out" with log-out icon at the right; client name ("OpenAlgo Mobile" / "OpenAlgo TV", utils/device_auth/clients.py:34-43) muted; the permission labels joined by commas, prefixed by a screen-reader-only "May use: " (labels from the server: "Market data", "Account", "Trading", "Charts", utils/device_auth/scopes.py:52-95); then muted lines:
  - "Approved on {17 Dec 2026} from {ip} ({network}). Requested from {ip} ({network})." Network words: "your local network", "the internet", "a network this server cannot place"; a missing address reads "an address that was not recorded" (:65-67; api/devices.ts:292-296).
  - "Last used {5 minutes ago} from {ip} ({network}), by {the API | the live feed | a sign-in refresh | the app}." or "Not used yet." (lib/deviceText.ts:28-46).
  - "Signs out on {date} if unused."
  - Trading only: "Trading ends on {date}; approve it again after that."
- Section "Signed out in the last 30 days" (h2) (:320-329): rows at 60% opacity (the test pins an opacity class): icon, “name”, client, the reason ("Signed out by you", "Signed out on the device", "Password changed", "Used from two places", "Lapsed: not used for 30 days", "Trading period ended", fallback "Signed out"; lib/deviceText.ts:48-60) and " on {date}".
- Dialog (alertdialog) "Sign out “{name}”?": "It stops working at once, including its live feed. It can sign in again with a new code." Buttons "Cancel", "Sign out" (:331-355).
- Dialog "Sign out all devices?": "Every device stops working at once, including its live feed. Each can sign in again with a new code."; bordered block with Checkbox "Also replace the signing key" and help "Use this if you think a device's sign-in was stolen. Every access token stops at once, including Remote MCP clients', which sign in again by themselves." Buttons "Cancel", "Sign out all" (:357-400).
- Toasts (system): "“{name}” is signed out."; "Signed out {n} device(s)." or "Signed out {n} device(s) and replaced the signing key."; errors the server's sentence or "That did not work. Try again." (:182-224).
- Live: the list re-reads after each sign-out; no socket, no polling.

### 3.4 Markets

No branch. Dates always IST in `en-IN` (lib/deviceText.ts:8-13), on every broker. No crypto row.

### 3.5 Today's layout and what is wrong

Full container width (1248), no breakpoint classes: header and rows are wrapping flex rows. Each device is a bordered card of five stacked lines, so three devices take most of a screen; the permissions, the thing that matters most for safety (can this device trade?), are an unlabelled comma list in body text; ended rows at 60% opacity on muted text fall under readable contrast; the loud filled red "Sign out all devices" competes with the page title; no loading state, the card is simply empty.

### 3.6 v3 layout

**Desktop 1440 x 900.** Ca6A `current: 'devices'`, `title: 'Connected devices'` (the page keeps an h1 with these words for the test; in v3 the top bar title can be that h1). Body 1200:
- Page band 56 (surface, bottom hairline, padding 16; PageHeader Ca2S if it renders without a title, else local as the books pages draw it): the description 14 `text2` at the left; Button danger-outline 32 "Sign out all devices" at the right (loss outline instead of a fill: destructive but not the page's main event; it confirms first).
- Alerts strip (only when one applies): InlineAlert (Ca14), full width with 16 padding around, tones: sign-in off and trading off `info`, no API key `warning`, errors `loss`. Links drawn locally inside the text (InlineAlert text is plain).
- SectionPanel "Signed in": the description 12/16 `text2` line at the top of the body, then DeviceRows tiled on `grid` separators:
  - Active DeviceRow, padding 16, three zones: identity 360 (icon 20 `text2`; “name” 14/600 with Tag info soft "New"; client name 12 `text2`; the permissions as Tags neutral soft, sans, one per label, under it: easier to scan for "Trading" than a comma list; keep the screen-reader prefix "May use:"); history flex (the three or four sentences, 12/16 `text2`, one per line, addresses in mono); action at the right: Button outline 28 log-out icon "Sign out" (visible always).
  - Empty: EmptyState (Ca17) `icon` monitor-smartphone (local glyph), `title: 'No devices are signed in.'`, no helper, no action.
  - Loading: three Skeleton (Ca10) rows in the same zones (visual only, no new words).
- SectionPanel "Signed out in the last 30 days": ended DeviceRow, 56 high: icon, “name” 14/500, client 12, then the reason and date 14 at the right of the identity. Keep the row-level opacity (the test pins it), at 60% as today, and set the text inside it to `text` and `text2` (not `text2` and `text3`) so it still reads after the opacity.
- Dialogs: Dialog (Ca15) 400, `closable: false`, scrim. Single: title "Sign out “Android phone”?", body, footer Button outline "Cancel", Button danger "Sign out". All: title, body, the checkbox block on `raised` radius 6 12 padding (Checkbox Ca1L, label 14/500, help 12 `text2`), footer "Cancel", danger "Sign out all".

Above the fold at 1440: band 56 + header 40 + description 32 + three rows at about 96 + recent header 40 + two rows at 56 = about 570.

**Tablet 1024 x 768.** Body 968: identity 300, history flex, action 88. Same everything else.

**Tablet portrait 768 x 1024.** Active row on two lines: identity (icon, name, New, client, tags) with "Sign out" at the right on line 1; the sentences under it full width. Band: description, then the button on the right if it fits, else under it.

**Phone 390 x 844.** Ca39 phone, title "Connected devices". Band: description 12 `text2`, then Button danger-outline 44 full width "Sign out all devices". Rows as cards on hairlines: line 1 icon, “name”, New, and IconButton-sized Button outline 44 "Sign out" at the right; client; tags (wrap); sentences. Dialogs as bottom-centred Dialogs at 358 wide with 44 buttons.

### 3.7 Sample data

IPs from documentation ranges only (`192.168.1.x` local; `203.0.113.x`, `198.51.100.x` internet). Device names are the devices' own words, generic.

Signed in:
1. “Android phone”, OpenAlgo Mobile, New, Market data, Account, Trading, Charts. "Approved on 17 Dec 2026 from 192.168.1.24 (your local network). Requested from 192.168.1.24 (your local network)." "Last used 5 minutes ago from 192.168.1.24 (your local network), by the live feed." "Signs out on 16 Jan 2027 if unused." "Trading ends on 17 Mar 2027; approve it again after that."
2. “Living room TV”, OpenAlgo TV, Market data, Account, Charts. "Approved on 2 Dec 2026 from 192.168.1.24 (your local network). Requested from 192.168.1.37 (your local network)." "Last used 2 hours ago from 192.168.1.37 (your local network), by the live feed." "Signs out on 16 Jan 2027 if unused."
3. “Travel phone”, OpenAlgo Mobile, Market data, Account. "Approved on 28 Nov 2026 from 203.0.113.45 (the internet). Requested from 198.51.100.17 (the internet)." "Last used 3 days ago from 198.51.100.17 (the internet), by the API." "Signs out on 13 Jan 2027 if unused."

Signed out in the last 30 days: “Old tablet”, OpenAlgo Mobile, "Signed out by you on 9 Dec 2026"; “Office TV”, OpenAlgo TV, "Lapsed: not used for 30 days on 1 Dec 2026".

State boards: empty; sign-in turned off plus no API key (two alerts); trading off; error "Could not reach OpenAlgo. Check the connection and try again."; single sign-out dialog; sign out all dialog with the checkbox ticked; toast "Signed out 3 devices and replaced the signing key.".

---

## 4. `/leverage` Leverage Configuration (pages/Leverage.tsx, 152 lines), crypto brokers only

### 4.1 Who and why

A trader on a crypto venue (today Delta Exchange). Delta needs leverage set by a separate call before each order; OpenAlgo makes that call, using the order's own `leverage` field, else this saved common value, else the environment fallback (docs `crypto/exchanges/delta-exchange.md:23`). They come to set that default once, or to put it back to the venue's own setting.

### 4.2 Priority

Everything (one field, one button, one hint) is above the fold at every size. Nothing sits lower.

### 4.3 Inventory

- Guard: renders only when the broker reports `leverage_config`; any other broker goes to `/dashboard` (App.tsx:122-129). Needs a broker login.
- Loading: a 32 spinner centred in a 400 high area (:77-83).
- Frame: `container mx-auto py-6 space-y-6 max-w-2xl` (:86), one card (:87-149):
  - Gauge icon (primary colour) and title "Leverage Configuration" (:89-92).
  - Description "Set leverage for crypto futures. This leverage is applied before every order via the Delta Exchange leverage API." (:93-96).
  - Label "Default Leverage" (:103).
  - Select 250 wide (:105-120), options "Default (Broker Setting)", "1x", "2x", "3x", "5x", "10x", "20x", "50x" (values 0, 1, 2, 3, 5, 10, 20, 50; :16-25). Disabled after a failed read.
  - Beside it a small button "Set" with a save icon: default (primary) style when the choice differs from the saved value, secondary otherwise, always enabled except while saving (spinner in place of the icon) (:127-139). After a failed read it is replaced by a destructive "Retry" with a refresh icon (:121-125).
  - Hint "Default uses the leverage already set on your Delta Exchange account. Other values will set leverage before every order." (:142-145).
- Toasts (no category): success the server's "Leverage set to 20x" or "Leverage set to Default" (blueprints/leverage.py:52-55); errors "Failed to fetch leverage setting" (:46), "Failed to save leverage" (:69; every 400 lands here because the client throws), "Failed to save" (:66). Server validation (blueprints/leverage.py:34-48: "Missing leverage field", "Invalid leverage value", "Leverage cannot be negative", "Leverage must be a whole number") cannot arise from this select.
- Tables, tabs, filters, dialogs: none. Live: none.

### 4.4 Markets

Crypto only, so the boards are one row labelled "Crypto broker": broker badge `deltaexchange`, Rail current `leverage`. Words per `WORDS-BY-MARKET.md`: "Leverage", "Default Leverage" (Source); values are codes, so "1x" to "50x" are mono, "Default (Broker Setting)" is words in sans. No currency, quantity or session on this page. Do not draw anything from the global architecture here (no margin mode, no isolated or cross, no per-symbol leverage, no leverage on the ticket: those belong to the labelled "Global architecture, not in the app yet" board, which is not part of this brief). Rail gap: Ca25 still lists Holdings on this crypto board (0.1).

### 4.5 Today's layout and what is wrong

A 672 card centred in the container (384 empty each side at 1440) for one select and one small button; no breakpoint classes. The "Set" button is small and always enabled, so its state (saved or not) shows only by a colour change; a failed read is shown by a toast plus a red Retry that replaces Set, with nothing next to the field saying why it is disabled; the page has no heading, the card title stands in.

### 4.6 v3 layout

**Desktop 1440 x 900.** Ca6A `current: 'leverage'`, `title: 'Leverage'`, `broker: 'deltaexchange'`. Body 1200: one SectionPanel (Ca29) full width, title "Leverage Configuration", body:
- Line 1: `gauge` icon 16 `text2` and the description 14 `text2`.
- A settings row on hairlines (SettingRow, local, min height 72): left 320, "Default Leverage" 14/500 and the hint 12/16 `text2` under it; right, SelectTrigger (Ca1G) 36 x 256 (value "10x" in mono, or "Default (Broker Setting)" in sans) and Button (CaS) 36 save icon "Set", 8 apart: `primary` when the selection differs from the saved value, `secondary` when not (the source's behaviour), `loading` while saving.
- Error state: SelectTrigger `disabled`, Button danger-outline 36 refresh icon "Retry" in place of Set (the source's red Retry, quieter outline), plus the toast "Failed to fetch leverage setting".
- The rest of the body stays empty surface: the page has nothing else, and nothing is invented to fill it.
- Open list board: Menu (Ca1H) under the trigger, eight items, "10x" selected with the check, numeric items `mono`.
- Loading: Skeleton (Ca10) in place of the trigger and button, inside the same panel.

**Tablet 1024 x 768.** Same with body 968; label column 280.

**Tablet portrait 768 x 1024.** Same as 1024 with the label column above the controls if 280 + 256 + 8 + Set does not fit with padding (it fits at 712; keep side by side), controls 44.

**Phone 390 x 844.** Ca39 phone, title "Leverage" (Ca39 prints the default broker; note it). Panel full width, 12 padding: description; "Default Leverage" label; the select (flex) and "Set" (88) on one 44 row; the hint under them.

### 4.7 Sample data

Saved leverage 10x. Default board: "10x" selected, Set `secondary`. Modified board: "20x" selected, Set `primary`. Saved board: toast "Leverage set to 20x". Error board: Retry, toast "Failed to fetch leverage setting". Menu board: list open on "10x". Broker `deltaexchange`, initial T, 17 Dec 2026 14:35 IST (the status strip shows no market hours; nothing to add for 24/7).

---

## 5. Boards

Every board in Live dark, Live light and Analyzer, left to right, 120 apart. Lane, page and tops come with the drawing task.

| Route | Desktop 1440 x 900 (three looks each) | States (one look each, rotate the looks) | Tablet and phone (three looks each) |
| --- | --- | --- | --- |
| /profile | Account, Broker, Alerts, System, Theme, SMTP, TOTP (21 boards) | Page loading; password typing with mismatch; password changed toasts; Broker pre-broker (no badge); ngrok changed; Restart Required dialog; Alerts power user with test toast; toasts off; System loading; System issues; SMTP debug result; 2FA on with confirm box; TOTP Not Available | 1024: Account, Alerts, Theme; 768: Account; 390: Account, Alerts, TOTP |
| /apikey | Default (Auto, masked) | No key (Generate); revealed key; Semi-Auto; regenerate dialog with devices; loading; toasts | 1024, 768, 390 default |
| /devices | Default (3 active, 2 recent) | Empty; sign-in off + no API key; trading off; error; loading; Sign out dialog; Sign out all dialog with checkbox; success toast | 1024, 768, 390 default |
| /leverage | Crypto broker row only: default | Modified; menu open; saving; saved toast; error with Retry; loading | 1024, 768, 390 default |

---

## 6. Things a designer must not miss

1. Leverage is crypto only: one "Crypto broker" row, no Indian row, `deltaexchange` on every board. Nothing else in this family branches on the market; the Profile Broker tab does not differ for crypto.
2. The Profile Broker tab's structure is fixed by a standing rule (OpenAlgo Desktop's screen): keep its cards, their order and their contents.
3. `/profile` and `/devices` work before a broker login: one pre-broker board without a broker badge.
4. ThemeTab (Ca36) cannot be placed inside the shell (fixed 1440, its own header and tabs). Compose the Theme body from Ca1U and Ca2O at the content width, and flag that the device boards use Ca4G's section list where Ca36 drew tabs. Ca36 also draws a third "Analyze mode" tile that the source does not have (the source offers Light and Dark only, Profile.tsx:67-80): confirm with the owner that it stays.
5. Keep what the tests pin: two buttons named "Auto Mode" and "Semi-Auto"; h1 "Connected devices"; the opacity on ended device rows; "Admin → Device sign-in" with its arrow; the `ws://127.0.0.1:8765` placeholder; "Restart Required".
6. A password change signs out every session and every device at once; the page shows two toasts and goes to the login page. Do not add a confirm dialog.
7. No green, yellow or blue as meaning-free decoration: Auto is neutral, Semi-Auto is warning; "Good" strength is not blue; permission rows tint only when something is wrong; "Running" is a status pill, not a green badge.
8. Wording flags in 0.7 (the em dash in 2FA Enforcement, "purple theme", "Delta Exchange" in the Leverage copy).
9. Sample data: user "trader", initial T, IPs from documentation ranges, the random key and secret above, `trader@example.com`; never a real name, email, key, IP or account number.
10. Library gaps to report in the registry notes: Ca6A has no 1024 tablet width and no empty-broker check; Ca39 and TopBar take no broker or initial; Rail Ca25 has no market prop; Ca5D has fixed Setup labels; Ca15 dialog titles take no icon; InlineAlert takes plain text only (links and lists inside alerts are local).
