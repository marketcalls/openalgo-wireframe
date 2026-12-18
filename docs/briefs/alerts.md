# Brief: Alert channels (Alerts, Slack and Discord, Telegram, WhatsApp)

Design brief for the "Alert channels" family of the OpenAlgo v3 redesign: desktop, tablet and phone. Written from the source on 17 Dec 2026; nothing was run. The designer draws in Paper from this brief and never edits the app.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 9, 7, 7.1, 7.2), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-admin-monitoring.md` sections 0 and 8 to 15 plus the shared patterns, `recon/behaviour-contracts.md` (socket and toast rules), the sibling briefs `books-a.md` and `python.md` (same frame and Paper pages), the docs `trading-platform/telegram.md`, `trading-platform/whatsapp.md`, `api-documentation/v1/utilities-api/slack.md` and `discord.md`, `change-log/release/version-2.0.3.4-released.md` (the Alerts page release note), and the source below, including the server code that writes every sentence the pages print.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Renders | v3 top bar title | v3 breadcrumb |
| --- | --- | --- | --- | --- |
| /alerts | `pages/alerts/AlertsIndex.tsx` (277 lines) | `ui/card`, `ui/badge`, `ui/switch`, `ui/checkbox`, `ui/button`, `ui/alert`, `api/alerts.ts` | Alerts | none |
| /slack | `pages/alerts/WebhookChannelSetup.tsx` (272 lines), `channel="slack"` | `ui/card`, `ui/badge`, `ui/button`, `ui/input`, `ui/label`, `ui/alert`, `ui/alert-dialog`, `api/alerts.ts` | Slack alerts | Alerts |
| /discord | the same file, `channel="discord"` | the same | Discord alerts | Alerts |
| /telegram | `pages/telegram/TelegramIndex.tsx` (490 lines) | `ui/card`, `ui/badge`, `ui/button`, `ui/table`, `ui/textarea`, `ui/alert-dialog`, `types/telegram.ts` | Telegram Bot | Alerts |
| /telegram/config | `pages/telegram/TelegramConfig.tsx` (314 lines) | `ui/card`, `ui/input`, `ui/label`, `ui/switch`, `ui/button` | Bot Configuration | Alerts / Telegram Bot |
| /telegram/users | `pages/telegram/TelegramUsers.tsx` (376 lines) | `ui/card`, `ui/table`, `ui/input`, `ui/textarea`, `ui/dialog`, `ui/alert-dialog`, `ui/badge` | Telegram Users | Alerts / Telegram Bot |
| /telegram/analytics | `pages/telegram/TelegramAnalytics.tsx` (309 lines) | `ui/card`, `ui/table`, `ui/badge` | Bot Analytics | Alerts / Telegram Bot |
| /whatsapp | `pages/whatsapp/WhatsAppIndex.tsx` (356 lines) | `ui/card`, `ui/badge`, `ui/button`, `ui/input`, `ui/textarea`, `api/whatsapp.ts`, `components/socket/SocketProvider` | WhatsApp Bot | Alerts |

Routes: `App.tsx:311-318`. Navigation: one profile menu entry, `{ href: '/alerts', label: 'Alerts', icon: BellRing }` (`config/navigation.ts:83-85`); the comment there says /alerts links to the four channel pages "so none needs an entry of its own". In v3 that entry is the rail item "Alerts" in the Automate group (spec section 5).

Server code that writes the sentences these pages show (read for exact wording): `openalgo/blueprints/alert_channels.py`, `openalgo/services/alerts/categories.py`, `services/alerts/registry.py`, `services/alerts/settings.py`, `services/alerts/channels/{base,telegram,whatsapp,webhook,slack,discord}.py`, `openalgo/blueprints/telegram.py`, `openalgo/blueprints/whatsapp.py`, `openalgo/services/whatsapp_bot_service.py`, `openalgo/database/telegram_db.py`.

Paper pages (Automate group): Desktop `PaA`, Tablet `PaG`, Mobile `PaM` (`design files/openalgo-v3-design-links.md`).

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- All eight routes sit inside `<Layout />`: a 56 navbar, then `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1">`, a footer from 768, and the phone bottom nav (Dashboard, Orderbook, Tradebook, Positions) below 768 (`recon/pages-admin-monitoring.md` section 0).
- Three pages narrow themselves again inside that container: /alerts to `max-w-5xl` (`AlertsIndex.tsx:117`, a 992 content column at 1440), /slack and /discord to `max-w-3xl` (`WebhookChannelSetup.tsx:152`, 736 wide), /whatsapp to `max-w-3xl p-6` (`WhatsAppIndex.tsx:230`, 720 wide). The four Telegram pages use `py-6 space-y-6` on top of the layout's own `py-6`, so content starts 48 below the navbar (`TelegramIndex.tsx:199`, `TelegramConfig.tsx:97`, `TelegramUsers.tsx:162`, `TelegramAnalytics.tsx:84`).
- How the pages are reached today: /alerts from the profile menu (and the phone sheet); /telegram, /whatsapp, /slack, /discord only from the /alerts channel cards; the three Telegram sub-pages only from the /telegram cards and the Configuration button. `isActiveRoute` is exact, so nothing in the navbar marks where the trader is on any of these pages.
- Toasts: sonner, top-right by default, 64 offset, 3 visible, 3 s, close button (`app/providers.tsx:28-34`). Telegram pages pass category `telegram`, WhatsApp passes `whatsapp` (the trader can mute both in Profile, Alerts tab, `stores/alertStore.ts:26-27`); /alerts, /slack and /discord pass no category, so their toasts always show while toasts are on.

### 0.2 v3 frame and device bodies

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48, status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

- Frame: `AppShell` (Ca39). Rail (Ca25) `current: "alerts"` on all eight routes (they all hang off the Alerts entry). Top bar (Ca2I) `title` is the page's own h1 text (table above) and `breadcrumb` the parent pages; breadcrumb segments are links (Alerts to /alerts, Telegram Bot to /telegram). Tablet: `device: "tablet"`, `width: 1024, height: 768` for landscape, defaults for portrait. Phone: `device: "phone"`, PhoneTopBar (Ca32) title as above, PhoneBottomBar (Ca33) `current: "menu"` (none of these pages is among the four).
- Identity: username "trader", avatar initial T, broker badge `zerodha`, as on the books boards. AppShell and TopBar have no `broker` or `initial` prop (registry `pages-books-a.json` notes), so they draw R. Check `get_jsx_component` on Ca39 first; if the props are still missing, do what books-a did (a family frame that imports Rail Ca25, AccountControls Ca1Y with `initial: "T"`, StatusStrip Ca2K and copies the TopBar layout with the breadcrumb), and list the gap in your registry notes. Do not edit Ca39.
- Page band (every route): a local band on the surface ground, bottom hairline, 16 padding (12 on tablet and phone), min 56: the page's description in 14 / 20 text2 at the left, the page's own actions at the right. The h1 text moves into the top bar, so the band does not repeat it (as on the books boards). `PageHeader` (Ca2S) is acceptable instead if it draws with an empty title; check with `get_jsx_component`.
- Panels: `SectionPanel` (Ca29) for every titled card. Panels tile on 1px hairlines (`c.rule`, dashed in Analyzer), 16 padding inside on desktop, 12 on tablet and phone. No cards with gaps, no shadows, no centred column.
- Fold line: draw the quiet 1px dashed text3 fold line at 900 / 768 / 1024 / 844 as the books boards do.
- Toast lane: toasts drawn top-right, 64 from the top, 356 wide (`Toast` Ca13).

### 0.3 Rules that hold on all eight pages

1. **Behaviour stays.** No new saves, no new confirmations, no polling. /alerts, /slack and /discord share one cached list (`ALERT_CHANNELS_KEY`, `api/alerts.ts:58`): a change on one page shows on the others. Every /alerts change saves the moment it is made; there is no Save button and none may be added.
2. **Tests pin these names and orders** (`pages/alerts/AlertsIndex.test.tsx`, `WebhookChannelSetup.test.tsx`). Keep: switch accessible name "Send alerts to {Channel}" (`AlertsIndex.tsx:227`); checkbox name "{Group} on {Channel}" (`:173`); link names "Set up Slack" and "Open Telegram settings" (`:212-214`); one "Send test" button per channel, in server order, so the first is Telegram and the fourth Discord (test lines 160, 201); the heading "{Channel} alerts" on /slack and /discord (test line 59), so the top bar title must stay an h1 at implementation; the field labelled "Webhook URL" of type password (test lines 61, 71); no "Remove webhook" button before a webhook is saved (test line 72); the "On" badge after saving (test line 86); the confirm button named exactly "Remove" (test line 121).
3. **Words.** Copy every label from the inventories below verbatim, including the server's sentences. Sentence case where the source has it; Title Case where the source has it ("Start Bot", "Send Broadcast", "Bot Not Configured", "Rate Limit/min"): do not "fix" case, it is the source's copy. Three source strings break the spec's punctuation rules and are drawn verbatim and listed for the owner (section 10): the WhatsApp QR instruction with "→" arrows, "Pairing…" with an ellipsis character, and the server error "Pairing timed out — please try again" with an em dash.
4. **Status words, colour and icons.** The pages colour status badges by hand today (green-600, green-500, amber). In v3 every status word is a `Tag` (CaT, `mono: false`, soft): good state in profit, waiting on the trader in warning, off in neutral. Icons inside badges (the check on Ready and Connected, the bells on On and Off) are dropped: the word and tone carry it (spec: no icons inside text).

| Word | Page | Today | v3 Tag |
| --- | --- | --- | --- |
| Ready | /alerts | solid green, check icon (`AlertsIndex.tsx:264-270`) | profit |
| Not ready, Needs setup | /alerts | amber outline (`:272-276`) | warning |
| Off | /alerts, /slack, /discord | secondary (`:263`, `WebhookChannelSetup.tsx:179`) | neutral |
| On | /slack, /discord Status | solid green (`WebhookChannelSetup.tsx:177`) | profit |
| Online / Offline | /telegram | green-500 / secondary (`TelegramIndex.tsx:253-258`) | profit / neutral |
| Active / Inactive | /telegram link card | default / secondary (`TelegramIndex.tsx:376-378`) | profit / neutral |
| Active / Inactive | /telegram/analytics | green-500 / secondary (`TelegramAnalytics.tsx:284-288`) | profit / neutral |
| On / Off | /telegram/users Notifications | green-500 with bell / secondary with bell-off (`TelegramUsers.tsx:267-279`) | profit / neutral |
| Connected / Not paired | /whatsapp | default with check / secondary (`WhatsAppIndex.tsx:247-250`) | profit / neutral |

5. **Destructive is loss.** Stop Bot, Disconnect, Remove webhook, the Unlink row icon, and the Remove and Unlink confirm buttons are `danger` or `danger-outline` (source: destructive variant for Stop Bot and Disconnect; ghost for Remove webhook; default style for the Remove and Unlink confirm actions). Accent only on switches that are on, checked checkboxes, focus and the current rail item; never on bars or counts.
6. **One primary per section, no more.** /alerts has none (every change saves at once; the switches are the controls). /slack and /discord: "Save webhook". /telegram: "Start Bot" in the page band (when the bot runs that slot is the danger "Stop Bot"), and "Send Broadcast" in its own panel. /telegram/config: "Save Configuration". /telegram/users and /telegram/analytics: none on the page (the dialogs have their own). /whatsapp: "Start pairing" when not paired, "Send" when paired.
7. **Nothing hover-only.** The Telegram quick-action cards show their arrow only on hover today (`TelegramIndex.tsx:295`, `:312`, `:329`); in v3 the chevron is always shown. Row actions stay visible.
8. **Secrets are never drawn.** The Telegram bot token and the Slack or Discord webhook URL are masked fields that are empty after saving; a saved value is never shown again (`api/alerts.ts:1-5`, `WebhookChannelSetup.tsx:56-59`). Draw a filled field only as masked bullets in a "typing" state, never a token-like string.

### 0.4 Markets

Crypto, as first assessed: none. **Confirmed from the source.** None of the eight page files or `api/alerts.ts` and `api/whatsapp.ts` branches on the market: no `isCrypto`, no `broker_type`, no `makeFormatCurrency`, no currency, quantity, price or exchange code on any of them (grep of `pages/alerts`, `pages/telegram`, `pages/whatsapp`). The server sentences (`services/alerts/channels/*.py`, `categories.py`) are market-free. Dates in the Telegram tables use the browser's own locale (`new Date(...).toLocaleString()`, `TelegramUsers.tsx:148-151`, `TelegramAnalytics.tsx:54-57`), not IST. No crypto row of boards for any of these pages.

What does change by market lives outside the app's pages, so it is not drawn: the Telegram bot's own chat replies print `$` for crypto brokers and the rupee sign otherwise (`openalgo/services/telegram_bot_service.py:290-291`; docs `trading-platform/telegram.md`: "Amounts are printed with the currency symbol that matches the broker recorded when you linked").

Words to flag, not change (WORDS-BY-MARKET rule 1): the "Bot Commands Available" block on /telegram/config is static Indian-market text for every broker ("/quote RELIANCE - Get NSE quote", "/quote NIFTY NSE_INDEX - Index quote", the /chart RELIANCE examples, "/holdings - View holdings", `TelegramConfig.tsx:281-303`). On a Delta account /holdings means nothing and the NSE examples do not apply. Draw it verbatim; listed in section 10. The WhatsApp phone placeholder "E.164 digits, e.g. 919876543210" uses an Indian country code; it is an example of the format, keep it.

### 0.5 What a designer must not miss

1. /alerts is two questions on one screen: where alerts go (four channel cells: status, switch, Send test, setup link) and what goes where (the eight-by-four routing grid). At 1440 x 900 both must be fully above the fold.
2. The routing grid's columns are the channels in the same order as the channel cells, and its rows are the server's eight event groups. Both lists come from the server and can grow (`services/alerts/registry.py:1-6`: "Adding a channel is one line here"): column widths must take a fifth and sixth channel without re-layout.
3. A channel that is off keeps its checkboxes enabled ("Its groups can still be chosen, ready for when it is switched on", `AlertsIndex.tsx:143-144`). Do not dim or disable an off channel's column. Only a channel whose save is running has its column disabled.
4. A Slack or Discord switch is disabled while no webhook is saved (`AlertsIndex.tsx:211`, `:229`); that is the normal fresh state, draw it.
5. Telegram and WhatsApp are on by default with every group, so a fresh install shows them as "Needs setup", not "Off" (`services/alerts/settings.py:3-7`).
6. /slack and /discord are one page; draw Slack. Discord differs only in the label inside every string, the placeholder, the four steps and the URL prefix in the validation error (section 2.3).
7. "Send test" on /alerts is disabled unless the channel is on and ready (`AlertsIndex.tsx:240`); on /slack it is disabled unless the channel is on (`WebhookChannelSetup.tsx:189`) and appears only once a webhook is saved (`:184`).
8. The WhatsApp QR sits on a white plate in every look (`WhatsAppIndex.tsx:289`). Keep the white plate in Live dark and Analyzer too: a QR needs a light quiet zone to scan.
9. WhatsApp "Disconnect" asks with the browser's native `window.confirm` (`WhatsAppIndex.tsx:176-181`), not an app dialog. See section 10 before drawing one.
10. Telegram "Last Active" is always "-" today: the server sends `last_command_at`, the page reads `last_active` (`openalgo/database/telegram_db.py:424-436` against `TelegramUsers.tsx:281`, `TelegramAnalytics.tsx:291`). Draw the column empty (`--`) and flag it (section 10); do not invent timestamps.
11. The "Alerts stopped" notice (WhatsApp logged the device out) reaches every channel that is on, whatever is ticked, and is not a row in the grid (`services/alerts/categories.py:14-16`). Do not add a row for it.

---

## 1. /alerts (`pages/alerts/AlertsIndex.tsx`)

### 1.1 Who comes here and what for

Any trader who wants order and bot alerts off the screen: on a phone through Telegram or WhatsApp, or in a team chat through Slack or Discord. They come to see at a glance which channels would deliver an alert right now and why not, switch channels on or off, send a test, jump to a channel's setup page, and tick which event groups (orders placed, modified, cancelled, positions closed, basket/split/options, GTT, Needs you, OpenAlgo updates) each channel hears about (release note 2.0.3.4; `api-documentation/v1/utilities-api/slack.md`). They return when an alert did not arrive, or when an agent routine should start pinging them ("tick Needs you on the Alerts page", `new-features/agent/chat-apps.md:24`).

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | The description; all four channel cells (name, status, switch, detail, Send test, setup link); the whole routing grid with its title and description | nothing |
| 1024 x 768 | The description; all four channel cells; the grid's title, description, header and first three rows | the remaining grid rows |
| 390 x 844 | Every channel's name, status Tag and switch for the first three channels, with their detail and actions | the fourth channel; the routing grid |

### 1.3 Inventory

Header

| Item | Source | Exact text |
| --- | --- | --- |
| Title | `:119` | "Alerts" (no icon) |
| Description | `:120-124` | "Choose where OpenAlgo tells you about your orders and your bots, and which events each channel hears about. An order that fails on its own is never sent as an alert; a basket, split or options alert lists any of its orders that were rejected." |
| Header actions | none | |

Channel cards (`:127-137`, one per channel the server returns, in server order Telegram, WhatsApp, Slack, Discord, `services/alerts/registry.py:17-22`; card `:208-260`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Name | `:221` | channel label: "Telegram", "WhatsApp", "Slack", "Discord" (18 px today) |
| Status badge | `:262-277` | "Off" when the channel is off; else "Ready" when ready; else "Not ready" when configured, "Needs setup" when not |
| Switch | `:226-231` | accessible name "Send alerts to {Channel}"; checked = on; disabled while its own toggle saves, and disabled while off for a webhook channel with no usable webhook (`:211`, `:229`) |
| Detail | `:235` | the server's sentence, 14 text2 (list below) |
| Send test | `:237-249` | outline small button, send icon, "Send test"; spinner replaces the icon while sending; disabled unless the channel is on and ready and no test of its own is running (`:240`) |
| Setup link | `:250-255` | ghost small link with arrow-right: "Set up Slack", "Set up Discord" (webhook channels) or "Open Telegram settings", "Open WhatsApp settings"; to /slack, /discord, /telegram, /whatsapp |

Status detail sentences (the server's, exactly)

| Channel | State | Sentence | Source |
| --- | --- | --- | --- |
| Telegram | no token | "No bot token is saved. Add one on the Telegram page." | `services/alerts/channels/telegram.py:30` |
| Telegram | stopped | "The bot is stopped. Start it on the Telegram page to receive alerts." | `:36` |
| Telegram | running, nobody linked with notifications on | "The bot is running, but no linked account has notifications on. Send /link to the bot from Telegram." | `:43-44` |
| Telegram | ready | "The bot is running. {n} linked account receives alerts." (n = 1) or "The bot is running. {n} linked accounts receive alerts." | `:46-50` |
| WhatsApp | not paired | "No device is paired. Pair one on the WhatsApp page." | `whatsapp.py:30` |
| WhatsApp | paired, not connected | "WhatsApp logged this device out, so alerts cannot be sent. Pair it again from the /whatsapp page in OpenAlgo." (after a logout, `services/whatsapp_bot_service.py:124-127`) or "The paired device is not connected. Open the WhatsApp page." | `whatsapp.py:33-37` |
| WhatsApp | ready | "Paired and connected. Alerts go to the paired number." | `:42` |
| Slack, Discord | no webhook | "No webhook is saved yet. Add one on the {Channel} page." | `webhook.py:175` |
| Slack, Discord | saved but unusable | "The saved webhook can no longer be used. Save it again on the {Channel} page." | `:182-183` |
| Slack, Discord | ready | "Webhook saved. Alerts post to your {Channel} channel." | `:188` |
| any | status check failed | "OpenAlgo could not check {Channel}. Open its page for details." | `blueprints/alert_channels.py:164` |

Routing card (`:139-196`)

| Part | Source | Exact text |
| --- | --- | --- |
| Title | `:141` | "Which events each channel hears about" |
| Description | `:143-144` | "A channel that is switched off receives nothing, whatever is ticked here. Its groups can still be chosen, ready for when it is switched on." |
| Table | `:148-194` | plain HTML table (not the shared `Table`), scrolls sideways inside the card when it overflows (`:147`) |
| Header | `:151-156` | "Events" (left), then one column per channel, label centred |
| Row head | `:162-165` | group label (500) over its description (12, muted) |
| Cells | `:171-188` | one centred checkbox per channel, accessible name "{Group} on {Channel}"; ticked = the channel receives the group; the whole column of a channel is disabled while one of its saves runs (`:168-175`) |

Event groups, in server order (`services/alerts/categories.py:56-111`)

| # | Label | Description |
| --- | --- | --- |
| 1 | Orders placed | New orders, and smart orders that found nothing to change. |
| 2 | Orders modified | A change to the price or quantity of an open order. |
| 3 | Orders cancelled | One order cancelled, or every open order cancelled at once. |
| 4 | Positions closed | One position or every open position squared off. |
| 5 | Basket, split and options orders | Orders sent together, with how many went through. |
| 6 | GTT orders | GTT orders placed, modified, cancelled, triggered or expired. |
| 7 | Needs you | A bot's order or change waiting on your approval, a question it asked, a routine that could not run, and an engine switched off. |
| 8 | OpenAlgo updates | A newer OpenAlgo release, once per version, with how to update this install. |

Defaults (`services/alerts/settings.py:3-7`, `:68-70`): Telegram and WhatsApp on with every group; Slack and Discord off until a webhook is saved, then on with every group (`:157-164`).

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:92-98` | centred spinner and "Loading alert channels" (no ellipsis) |
| Error | `:101-111` | destructive alert with an alert-circle icon: the server's message, or "The alert channels could not be loaded." |
| Saving a toggle | `:226-231` | that channel's switch disabled |
| Saving routing | `:168-175` | every checkbox in that channel's column disabled |
| Sending a test | `:243-247` | spinner in the channel's Send test button, button disabled |
| Empty | none | the server always returns the channel and group lists |

Toasts (no category)

| Trigger | Source | Text | Tone |
| --- | --- | --- | --- |
| Test sent | `:86` | the server's sentence: "Test message sent to Telegram." (`telegram.py:81`), "Test message sent to WhatsApp." (`whatsapp.py:65`), "Message sent to Slack." / "Message sent to Discord." (`webhook.py:285`); fallback "Test message sent." (`api/alerts.ts:107`) | success |
| Test failed | `:88` | the server's sentence (for example the channel's detail sentence when it is not ready; "Telegram did not accept the test message. Check that the bot token on the Telegram page is still valid."; "Slack did not answer in time. Try again shortly."; "Slack is limiting how fast messages are posted. Try again in a minute."; `webhook.py:259-302`), or "The {Channel} test message could not be sent." | error |
| Switch or routing save failed | `:79` | the server's sentence ("Another change to this channel is still being saved. Try again.", `blueprints/alert_channels.py:179`; "The settings could not be saved. Try again.", `:89`; "Save a {Channel} webhook before turning {Channel} on.", `settings.py:136-137`), or "Could not save the {Channel} settings." | error |
| Switch or routing saved | none | no toast; the cell shows the server's new state |

Live updates: react-query, key `['alert-channels']` shared with /slack and /discord; each reply patches the cache (`:58-68`); refetch when the window regains focus after a minute (`app/providers.tsx:8-15`). No socket, no polling.

### 1.4 Markets

No market branch (section 0.4). One set of boards.

### 1.5 Today's layout and what is wrong for a trader

- A 992 column centred in the 1248 layout column at 1440 (`:117`), 56 of padding before the title.
- Cards `grid gap-4 sm:grid-cols-2` (`:127`): one column below 640, 2 x 2 from 640. Each card is about 180 high, so the routing card starts near 560 below the navbar and only two or three of its eight rows are above a 900 fold.
- The grid scrolls sideways on phones (`:147`); its first column (label plus a sentence) squeezes the four checkbox columns.
- What is wrong: the switch for a channel and its routing column are far apart, so "is Slack on, and what does it hear?" needs scrolling; the status badge is a solid green pill that reads as a money colour; "Needs setup" and "Not ready" look alike; the setup link is a ghost button that reads as secondary text; 448 px of a 1440 screen are empty margins.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band** (local, min 56, 16 padding): the description, 14 / 20 text2, two lines across 1168. No actions.
2. **Main row**, two columns on a vertical hairline, both starting under the band:
   - **Channels, 400 wide.** Four channel cells stacked on hairlines, server order. Cell (16 padding, drawn locally): line 1, 28 high: name 16 / 600 text, 8 gap, status `Tag` (CaT, `mono: false`, tone per 0.3), `Switch` (Ca1K) at the right edge. Line 2 (8 below): the detail sentence 14 / 20 text2, wrapping to two or three lines. Line 3 (12 below), 28 high: `Button` (CaS) `secondary` 28 "Send test" with `iconName: "send"` (state `loading` while sending, `disabled` per 1.3), then 12 gap and the setup link as `Button` `link` 28 with the label and a trailing `arrow-right` 16 (it is a link; `link` keeps it narrow enough to sit on the same line at 368). Cell height about 148 to 168; the column about 640. Reason: one cell per channel answers "will this alert arrive?" in one glance and keeps the switch, the reason and the fix together.
   - **Routing, 800 wide.** `SectionPanel` (Ca29) `title: "Which events each channel hears about"`, header 40. Under the header a description strip: the description in 14 / 20 text2, 16 padding, 1px grid line under it. Then the grid, drawn locally on DataTable metrics (DataTable Ca2Z has no checkbox cell): header row 32 on raised with micro labels "Events" at the left and the four channel labels centred in 104 wide columns; body rows, min 56: label 14 / 500 text over the description 12 / 16 text2 (Events column about 352, one or two lines; "Needs you" wraps to three), one `Checkbox` (Ca1L) centred per channel; 1px grid separators. About 650 high. Reason: the trader sets routing rarely but must read it in full; a fixed 104 column per channel keeps room for more channels.
3. **Toast lane**: top-right, 64 down.

Everything ends about 720 below the top of the body, above the fold, with no scrolling.

Tablet 1024 x 768 (body 968 x 692): page band (two lines). Channels as a 2 x 2 grid on hairlines (484 each; detail wraps to two lines; both actions on one line). Routing `SectionPanel` full width under it: Events column flexible (about 496, descriptions on one line), channel columns 112. Above the fold: band, four channels, grid header and the first three rows.

Tablet 768 x 1024 (body 712 x 948): as landscape; channel cells 356 (detail two to three lines, actions still on one line: 96 + 12 + 160 fits 332); channel columns 96, Events about 304 (descriptions wrap to two lines). Everything but the last two or three grid rows is above the fold.

Phone 390 x 844 (body 390 x 644):

1. Page band, 12 padding: the description in 14 / 20 text2 (five lines).
2. Channel cells stacked, 12 padding: line 1, 44 high: name 16 / 600, Tag, Switch at the right with a 44 hit area; line 2 the detail; line 3, 44 high: "Send test" `secondary` 44 and the setup link `link` 44 side by side. About 170 each; three are above the fold.
3. Routing `SectionPanel`, title on one line, the description strip, then the phone grid: a header row 32 holding the four channel labels as micro labels in four equal columns (91 each) across the full width; each group is a two-line row: line 1 the label 14 / 500 and description 12 text2 across the full width; line 2, 44 high, the four Checkboxes centred under their channel labels (44 targets). About 110 per group. It is the same table (rows are groups, columns are channels), so the accessible names do not change; only the layout of a row does.

States to draw: Loading (body: `Spinner` CaZ 20 text2 and "Loading alert channels", centred, as the source; skeletons would be a departure); Error (`InlineAlert` Ca14 tone loss, the message, at the top of the body under the band); Fresh install; Not ready; Saving (one column locked, one test sending); toasts (one success, one error).

Components: AppShell Ca39 (or the family frame, 0.2), Rail Ca25, TopBar Ca2I, PhoneTopBar Ca32, PhoneBottomBar Ca33, StatusStrip Ca2K, SectionPanel Ca29, Tag CaT, Switch Ca1K, Checkbox Ca1L, Button CaS, Icon CaB (`send`, `arrow-right`, `circle-alert`), Spinner CaZ, InlineAlert Ca14, Toast Ca13. Local: page band, channel cell, the routing grid on DataTable metrics.

### 1.7 Sample data

Default board (17 Dec 2026, 14:35 IST, user trader):

| Channel | Switch | Tag | Detail | Send test | Setup link |
| --- | --- | --- | --- | --- | --- |
| Telegram | on | Ready | The bot is running. 2 linked accounts receive alerts. | enabled | Open Telegram settings |
| WhatsApp | on | Ready | Paired and connected. Alerts go to the paired number. | enabled | Open WhatsApp settings |
| Slack | on | Ready | Webhook saved. Alerts post to your Slack channel. | enabled | Set up Slack |
| Discord | off, disabled | Off | No webhook is saved yet. Add one on the Discord page. | disabled | Set up Discord |

| Group | Telegram | WhatsApp | Slack | Discord |
| --- | --- | --- | --- | --- |
| Orders placed | ticked | ticked | ticked | ticked |
| Orders modified | ticked | ticked | ticked | ticked |
| Orders cancelled | ticked | ticked | ticked | ticked |
| Positions closed | ticked | ticked | ticked | ticked |
| Basket, split and options orders | ticked | ticked | not ticked | ticked |
| GTT orders | ticked | not ticked | not ticked | ticked |
| Needs you | ticked | ticked | ticked | ticked |
| OpenAlgo updates | ticked | not ticked | ticked | ticked |

(Discord is all ticked because a channel never saved uses the defaults; its checkboxes stay enabled although it is off.)

Fresh install board: Telegram on, "Needs setup", "No bot token is saved. Add one on the Telegram page."; WhatsApp on, "Needs setup", "No device is paired. Pair one on the WhatsApp page."; Slack and Discord off (switch disabled), "Off", "No webhook is saved yet. Add one on the {Channel} page."; every Send test disabled; every box ticked.

Not ready board: Telegram on, "Not ready", "The bot is stopped. Start it on the Telegram page to receive alerts."; WhatsApp on, "Not ready", "WhatsApp logged this device out, so alerts cannot be sent. Pair it again from the /whatsapp page in OpenAlgo."; Slack and Discord as the default board.

Saving board: the Slack column disabled (50%) while it saves; Telegram's Send test with the spinner.

Toasts: "Test message sent to Telegram." (success); "Another change to this channel is still being saved. Try again." (error).

---

## 2. /slack and /discord (`pages/alerts/WebhookChannelSetup.tsx`)

Draw Slack. Discord is the same page with the differences in 2.3.

### 2.1 Who comes here and what for

A trader who wants alerts in a Slack (or Discord) channel, often shared with a desk. They come once to paste the incoming-webhook URL they created in Slack, then rarely: to send a test when alerts stop arriving, to replace the webhook when the channel moves, or to remove it. Which events reach the channel is chosen on /alerts, not here (`:57-59`; `api-documentation/v1/utilities-api/slack.md` "Set up Slack").

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back link, description, Status (On or Off, detail, Send test, Remove webhook), the four steps, Webhook URL, Save webhook, the security note | nothing |
| 1024 x 768 | the same | nothing |
| 390 x 844 | Back link, Status with its actions, the webhook panel title, the steps | the field and Save webhook may fall just under the fold; the security note |

### 2.3 Inventory

Header

| Item | Source | Exact text |
| --- | --- | --- |
| Back link | `:154-160` | arrow-left and "All alert channels", to /alerts |
| Title | `:161` | "{Channel} alerts" ("Slack alerts", "Discord alerts") |
| Description | `:162-169` | "OpenAlgo posts your order alerts to a {Channel} channel through an incoming webhook. Choose which orders it hears about on the Alerts page." with "Alerts page" an underlined link to /alerts |

Status card (`:172-210`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:175` | "Status" |
| Badge | `:176-180` | "On" when the channel is on, "Off" when off |
| Detail | `:182` | the server's sentence (section 1.3) |
| Send test | `:186-198` | only once a webhook is saved; outline small, send icon, "Send test"; spinner while sending; disabled unless the channel is on and nothing else is running |
| Remove webhook | `:199-207` | only once saved; ghost small, trash icon, "Remove webhook"; opens the confirm; disabled while anything runs |

Webhook card (`:212-253`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:214-216` | "Replace the webhook" once one is saved, else "Add a webhook" |
| Lead | `:217` | "How to get one:" |
| Steps | `:220-224`, Slack `:37-40` | 1. "In Slack, open api.slack.com/apps and create an app for your workspace ("From scratch")." 2. "Open Incoming Webhooks, switch them on, and choose "Add New Webhook to Workspace"." 3. "Pick the channel the alerts should go to, allow it, and copy the webhook URL." 4. "Paste the URL below and save it." |
| Field label | `:227` | "Webhook URL" |
| Field | `:228-236` | password type (masked), no autocomplete, placeholder "https://hooks.slack.com/services/..."; empty again after every save |
| Save | `:238-245` | primary "Save webhook" with save icon; spinner while saving; disabled while the field is blank or anything runs |
| Note | `:247-251` | shield-check icon and "Anyone holding this URL can post to your channel. OpenAlgo stores it encrypted, never shows it again, and only sends it to {Channel}." (12, muted) |

Validation: none on the page beyond the disabled button; the server refuses a wrong URL and the page shows its sentence as a toast: "That is not a Slack webhook URL. It should begin with https://hooks.slack.com/services/" (`webhook.py:163-165`, prefix `slack.py:34`) or "Paste the Slack webhook URL." (`webhook.py:124`).

Remove confirm (AlertDialog, no close icon, `:255-269`)

| Part | Exact text |
| --- | --- |
| Title (`:258`) | "Remove the {Channel} webhook?" |
| Body (`:259-262`) | "{Channel} alerts stop until you save a webhook again. The webhook itself is not deleted in {Channel}." |
| Buttons | "Cancel" (`:265`), "Remove" (`:266`) |

Toasts (no category)

| Trigger | Source | Text | Tone |
| --- | --- | --- | --- |
| Saved | `:89` | "{Channel} webhook saved. {Channel} alerts are on." | success |
| Save failed | `:91` | the server's sentence, or "The {Channel} webhook could not be saved." | error |
| Test sent | `:101` | "Message sent to {Channel}." | success |
| Test failed | `:103-105` | the server's sentence (`webhook.py:199`, `:259-302`), or "The {Channel} test message could not be sent." | error |
| Removed | `:117` | "{Channel} webhook removed. {Channel} alerts are off." | success |
| Remove failed | `:119-121` | the server's sentence, or "The {Channel} webhook could not be removed." | error |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:127-134` | centred spinner and "Loading" |
| Error | `:136-147` | destructive alert: the server's message, or "The alert settings could not be loaded." |
| Not saved | `:149`, `:184` | Status without buttons; webhook card "Add a webhook" |
| Saved | | Status with Send test and Remove webhook; "Replace the webhook" |
| Busy | `:65`, `:189`, `:202`, `:238` | one action runs at a time; all three buttons disabled meanwhile |

Discord differences (`:43-51`, `discord.py:30-38`): every "{Channel}" reads "Discord"; placeholder "https://discord.com/api/webhooks/..."; steps: 1. "In Discord, open the settings of the channel the alerts should go to (Edit Channel)." 2. "Open Integrations, then Webhooks, and choose "New Webhook". You need the Manage Webhooks permission." 3. "Choose "Copy Webhook URL"." 4. "Paste the URL below and save it."; validation prefix "https://discord.com/api/webhooks/". Nothing else differs.

Live updates: the shared react-query list (section 1.3). Saving turns the channel on and removing turns it off on /alerts too.

### 2.4 Markets

No market branch (section 0.4).

### 2.5 Today's layout and what is wrong for a trader

- A 736 column centred at every width (`:152`); no responsive classes; Status card then webhook card, stacked.
- What is wrong: the page uses half the screen; "Remove webhook" is a quiet ghost button that does not look destructive, and the confirm's "Remove" is the default (primary-looking) style; the Status card has no buttons before a webhook is saved, so the top of the page is a nearly empty card; the security note is small muted text under the button.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band** (local, 16 padding): line 1 the back link as `Button` `ghost` 28 with `arrow-left` and "All alert channels"; line 2 the description 14 / 20 text2 with "Alerts page" as an inline underlined link (text colour). About 84 high.
2. **Main row**, two columns on a vertical hairline:
   - **Status, 400.** `SectionPanel` `title: "Status"`, header 40, the Tag ("On" profit, "Off" neutral) in the header's actions slot. Body (16): the detail 14 / 20 text2; when saved, 12 below, a row of `Button` `secondary` 32 "Send test" (`send`) and `Button` `danger-outline` 32 "Remove webhook" (`trash-2`). Same order as the source: status first.
   - **Webhook, 800.** `SectionPanel` `title: "Add a webhook"` or `"Replace the webhook"`. Body (16): "How to get one:" 14 text2; the four steps as an ordered list (14 / 20 text, numerals in Geist Mono 12 text3 in a 24 gutter, 8 between steps); 24 below, `Field` (Ca1O) `label: "Webhook URL"`, `labelStyle: "calm"`, holding `Input` (Ca1E) size 36, filling the content width (768); 12 below, `Button` `primary` 36 "Save webhook" (`save`), the page's one primary; 16 below, the note: `shield-check` 16 text3 and the sentence in 12 / 16 text2. The steps stay above the field because step 4 says "Paste the URL below".
3. The remove confirm: `Dialog` (Ca15) width 400, `closable: false`, body 14 text2, footer `Button` `outline` "Cancel" and `Button` `danger` "Remove", over the scrim.

About 84 + 440: all above the fold.

Tablet 1024 x 768: the same two columns, 360 and 608. Tablet 768 x 1024: Status full width, then the webhook panel full width.

Phone 390 x 844: page band (back link 44, description three lines); Status panel (Tag in the header; detail; "Send test" and "Remove webhook" side by side, 44 high); webhook panel (steps, field 44, "Save webhook" 44 full width, note). The remove confirm as a `Dialog` 358 wide centred (the source dialog is centred, `ui/alert-dialog.tsx:39`).

Components: SectionPanel Ca29, Tag CaT, Button CaS, Field Ca1O, Input Ca1E, Dialog Ca15, Toast Ca13, Spinner CaZ, InlineAlert Ca14, Icon CaB (`arrow-left`, `send`, `trash-2`, `save`, `shield-check`). Local: page band, the ordered step list.

### 2.7 Sample data

Saved board (default): Status "On", "Webhook saved. Alerts post to your Slack channel."; Send test and Remove webhook enabled; "Replace the webhook"; field empty with its placeholder.

Not saved board: "Off", "No webhook is saved yet. Add one on the Slack page."; no buttons in Status; "Add a webhook"; field empty, Save webhook disabled.

Typing board: "Add a webhook"; the field filled with 44 masked bullets, focused; Save webhook enabled.

Dialog board: "Remove the Slack webhook?" over the saved page.

Toast boards: "Slack webhook saved. Slack alerts are on." (success); "That is not a Slack webhook URL. It should begin with https://hooks.slack.com/services/" (error, wraps to three lines in the 356 toast); "Message sent to Slack." (success).

---

## 3. /telegram (`pages/telegram/TelegramIndex.tsx`)

### 3.1 Who comes here and what for

A trader who reads their account from Telegram (orders, positions, P&L, quotes, charts) and gets order alerts there. They come to start or stop the bot (it auto-starts on later boots, so Start is usually pressed once), check it is Online and how many linked accounts receive alerts, send a test, broadcast a message to everyone linked, and go to the bot's configuration, users and analytics (`trading-platform/telegram.md` "Setup").

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Start Bot or Stop Bot, Configuration; bot handle, running state, Online or Offline; the four figures; the Configuration, Users, Analytics links; Test Message; Your Telegram Link; Broadcast Message; Popular Commands | nothing |
| 1024 x 768 | everything above except the lower rows of Popular Commands | Popular Commands' lower rows |
| 390 x 844 | Start Bot or Stop Bot, Configuration; handle, state, Online; the four figures; the three links | Test Message, Your Telegram Link, Broadcast Message, Popular Commands |

### 3.3 Inventory

Header (`:201-230`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:203-206` | message-square icon and "Telegram Bot" |
| Description | `:207-209` | "Manage your Telegram bot for trade notifications" |
| Stop Bot | `:212-216` | shown while the bot runs: destructive, power-off icon, "Stop Bot" ("Stopping..." while stopping) |
| Start Bot | `:217-221` | shown while stopped: primary, power icon, "Start Bot" ("Starting..."); disabled until a token is configured |
| Configuration | `:223-228` | outline, settings icon, "Configuration", to /telegram/config |

Status card (`:233-281`)

| Part | Source | Exact text |
| --- | --- | --- |
| Bot mark | `:237-243` | 48 circle, green while running, grey while stopped, white bot icon |
| Name | `:245-247` | "@{bot_username}" or "Bot Not Configured" |
| State | `:248-250` | "Bot is running" or "Bot is stopped" |
| Badge | `:253-258` | "Online" or "Offline" |
| Figures | `:262-279` | four centred number-over-label tiles: "Total Users", "Active Users" (users with notifications on, `:196`), "Commands (7d)" (sum of the 7-day command counts), "Rate Limit/min"; plain integers |

Quick actions (`:284-355`)

| Card | Source | Title | Description | Action |
| --- | --- | --- | --- | --- |
| 1 | `:285-300` | "Configuration" | "Configure bot settings" | whole card links to /telegram/config; arrow on hover |
| 2 | `:302-317` | "Users" | "Manage linked users" | links to /telegram/users |
| 3 | `:319-334` | "Analytics" | "View usage statistics" | links to /telegram/analytics |
| 4 | `:336-354` | "Test Message" | "Send a test notification" | outline small button "Send Test" ("Sending..."), disabled unless the bot runs |

Your Telegram Link (`:358-382`, only when the signed-in user has linked a Telegram account)

| Part | Exact text |
| --- | --- |
| Title (`:363`) | bell icon and "Your Telegram Link" |
| Handle (`:369-371`) | "@" then the Telegram username, or "@" then the first name when there is no username |
| Line (`:372-374`) | "Notifications: Enabled" or "Notifications: Disabled" |
| Badge (`:376-378`) | "Active" or "Inactive" |

Popular Commands (`:385-432`, only when there are 7-day stats)

| Part | Exact text |
| --- | --- |
| Title (`:388`) | "Popular Commands (Last 7 Days)" |
| Description (`:389`) | "Most used bot commands" |
| Columns (`:396-398`) | "Command" (left, outline chip "/{command}"), "Count" (left today, integer), "Percentage" (a 96 bar filled to the share, then the percent with one decimal, "30.0%") |
| Order | server order, highest count first (`openalgo/blueprints/telegram.py:338-339`) |

Broadcast Message (`:435-465`)

| Part | Exact text and behaviour |
| --- | --- |
| Title (`:439`) | radio icon and "Broadcast Message" |
| Description (`:441`) | "Send a message to all users" |
| Field (`:444-449`) | textarea, 4 rows, placeholder "Enter your message here..." |
| Button (`:451-457`) | primary, send icon, "Send Broadcast" ("Broadcasting..."); disabled while broadcasting, while the bot is stopped, or when broadcast is off in Configuration; an empty message is not a disabled state, it raises a toast |
| Hint (`:459-463`) | "Broadcast is disabled. Enable it in Configuration." (only when broadcast is off) |

Confirm Broadcast (AlertDialog, `:468-487`)

| Part | Exact text |
| --- | --- |
| Title (`:471`) | "Confirm Broadcast" |
| Body (`:472-474`) | "Are you sure you want to send this message to all users?" |
| Message (`:476-478`) | the typed message in a muted box, line breaks kept |
| Line (`:479-481`) | "This will be sent to {n} active users ({m} total users)" |
| Buttons | "Cancel" (`:483`), "Send Broadcast" (`:484`) |

Toasts (category `telegram`)

| Trigger | Source | Text | Tone |
| --- | --- | --- | --- |
| Load failed | `:79` | "Failed to load Telegram data" | error |
| Start | `:92`, `:95`, `:99` | the server's message ("Bot started successfully", `services/telegram_bot_service.py:1111`; "Bot token not configured", `blueprints/telegram.py:98`) or "Bot started successfully" / "Failed to start bot" | success / error |
| Stop | `:112`, `:115`, `:119` | the server's message ("Bot stopped successfully"; "The bot could not be stopped. Check the server logs for the cause.", `telegram_bot_service.py:1179-1183`) or "Bot stopped successfully" / "Failed to stop bot" | success / error |
| Test | `:132`, `:134`, `:138` | the server's message ("Test message sent", "Test message queued for delivery", or "No Telegram users found. Please ensure at least one user has started the bot with /start", `blueprints/telegram.py:252-264`) or "Test message sent" / "Failed to send test message" | success / error |
| Empty broadcast | `:146` | "Please enter a message to broadcast" | error |
| Broadcast | `:164`, `:167`, `:171` | the server's "Sent to {n} users, failed for {m}" (`blueprints/telegram.py:193`), "Broadcast is disabled" (`:175`), or "Broadcast sent successfully" / "Failed to send broadcast" | success / error |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:177-183` | a centred 32 spinner, no words |
| Failed | `:185-191` | centred muted "Failed to load Telegram data" (with the same toast) |
| Not configured | `:218`, `:246` | "Bot Not Configured", "Bot is stopped", "Offline", Start Bot disabled |
| No stats | `:385` | Popular Commands not shown |
| Not linked | `:358` | Your Telegram Link not shown |

Live updates: one call on mount (`/telegram/api/index`), repeated after Start and Stop (`:93`, `:113`). No socket.

### 3.4 Markets

No market branch (section 0.4). The bot's chat replies change currency by broker, outside the page.

### 3.5 Today's layout and what is wrong for a trader

- Header `flex items-center justify-between` with no wrap (`:201`): on a phone the title and two buttons squeeze into one row.
- Figures `grid-cols-2 md:grid-cols-4` (`:262`); quick actions `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` (`:284`), four coloured icon tiles (blue, green, purple, orange) for three links and one button.
- Below them Your Telegram Link, Popular Commands, then Broadcast at the very bottom: at 1440 x 900 Broadcast starts near 1000, below the fold.
- What is wrong: the colourful link cards take a full row for three links; the "go there" arrow shows only on hover; the bot's state (Online, figures) is boxed in a card with a decorative circle; the one action that sends something to everyone (Broadcast) is the furthest down; Count is left-aligned.

### 3.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band** (local, 56): the description at the left; at the right `Button` `primary` 32 "Start Bot" (`power`) or `Button` `danger` 32 "Stop Bot" (`power-off`, see the icon note in section 9), then `Button` `secondary` 32 "Configuration" (`settings`).
2. **Bot strip**, one row on hairlines, bottom hairline, about 96: a local hero cell 360 wide: a 40 circle (running: profitSoft ground, `bot` glyph in profit; stopped: raised ground, glyph text3), then the name in Geist Mono 14 / 500 ("@..."; "Bot Not Configured" in Mona Sans 14 / 500 when there is none) over the state 12 text2, and the Online or Offline Tag at the right of the cell. Then `StatStrip` (Ca30) `size: "md"`, `divide: "none"`, four items: Total Users, Active Users, Commands (7d), Rate Limit/min (values ink; counts are not money).
3. **Main row**, two columns on a vertical hairline:
   - **Left, 400.** A local list of 56 rows on hairlines: `settings`, `users`, `chart-column` glyphs 20 text2; title 14 / 500; description 12 text2; `chevron-right` 16 text3 at the right (always shown). Rows: Configuration, Users, Analytics. Then the Test Message row: `send` glyph, "Test Message", "Send a test notification", and `Button` `secondary` 28 "Send Test" at the right in place of the chevron. Under the list, when linked, `SectionPanel` `title: "Your Telegram Link"`: the handle in Geist Mono 14 / 500, "Notifications: Enabled" 12 text2 under it, the Active Tag at the right.
   - **Right, 800.** `SectionPanel` `title: "Broadcast Message"`, `meta: "Send a message to all users"`: `Textarea` (Ca1F) `rows: 4`; a footer row with the hint at the left (when broadcast is off) and `Button` `primary` 32 "Send Broadcast" (`send`) at the right. Under it, when there are stats, `SectionPanel` `title: "Popular Commands (Last 7 Days)"`, `meta: "Most used bot commands"`, and a table drawn locally on DataTable metrics (DataTable has no bar cell): header 32 micro labels Command, Count, Percentage; rows 36: a neutral mono Tag "/positions"; Count mono right; Percentage: a 96 x 4 bar (raised track, text2 fill, no accent) then the percent mono right in 56.
4. Confirm Broadcast: `Dialog` (Ca15) 400, `closable: false`; body sentence 14 text2; the message in a raised box (12 padding, radius 6, 14 text, line breaks kept); the count line 12 text2; footer `outline` "Cancel", `primary` "Send Broadcast".

Heights: band 56 + strip 96 + right column (Broadcast about 210, Popular Commands 40 + 32 + 8 x 36 = 360) = about 722: above the fold.

Tablet 1024 x 768: the same; columns 360 and 608; the hero cell 280. Popular Commands' last rows fall under the fold.

Tablet 768 x 1024: band; the hero cell as a full-width row, the four figures as a StatStrip under it; then the link list full width; Your Telegram Link; Broadcast; Popular Commands.

Phone 390 x 844: band: the description, then a row of `Button` `primary` 44 "Start Bot" (flexible) and `secondary` 44 "Configuration"; the hero row (circle, name, state, Tag); figures as a 2 x 2 grid of `Stat` (Ca26) `md` on hairlines; the link list (rows 56); Test Message row with "Send Test" 44; Your Telegram Link; Broadcast (Send Broadcast 44 full width); Popular Commands (Command 120, Count 64, Percentage the rest).

Components: SectionPanel Ca29, StatStrip Ca30, Stat Ca26, Tag CaT, Button CaS, Textarea Ca1F, Dialog Ca15, Toast Ca13, Spinner CaZ, Icon CaB. Local: page band, hero cell, link list, the Popular Commands table and its bars.

### 3.7 Sample data

Running board: "@trader_alerts_bot", "Bot is running", Online; Total Users 3, Active Users 2, Commands (7d) 60, Rate Limit/min 10. Your Telegram Link: "@trader_desk", "Notifications: Enabled", Active. Broadcast: empty (placeholder); broadcast on.

| Command | Count | Percentage |
| --- | --- | --- |
| /positions | 18 | 30.0% |
| /orderbook | 12 | 20.0% |
| /pnl | 9 | 15.0% |
| /quote | 7 | 11.7% |
| /funds | 5 | 8.3% |
| /chart | 4 | 6.7% |
| /tradebook | 3 | 5.0% |
| /help | 2 | 3.3% |

Not configured board: "Bot Not Configured", "Bot is stopped", Offline, Start Bot disabled; Total Users 0, Active Users 0, Commands (7d) 0, Rate Limit/min 10; Send Test and Send Broadcast disabled; no Popular Commands, no Your Telegram Link.

Confirm board: message "Desk review at 16:00. Bots stay paused until then."; line "This will be sent to 2 active users (3 total users)". Toast after sending: "Sent to 2 users, failed for 0".

---

## 4. /telegram/config (`pages/telegram/TelegramConfig.tsx`)

### 4.1 Who comes here and what for

A trader setting up the Telegram bot: they paste the token BotFather gave them, choose whether broadcasts are allowed and the per-user rate limit, save, and read the setup steps and the bot's command list. They return only to replace the token (`trading-platform/telegram.md` "Enable the Telegram Bot in OpenAlgo").

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back, description, Bot Token (configured strip, field, hint), Settings (Broadcast Messages, Rate Limit), View Documentation, Save Configuration, Quick Setup Guide, Bot Commands Available | nothing |
| 1024 x 768 | Bot Token, Settings, the action row, the guide | Bot Commands Available |
| 390 x 844 | Bot Token and its field; Broadcast Messages | Rate Limit, the action row, the guide, the commands |

### 4.3 Inventory

Header (`:99-110`): back arrow link to /telegram with no label (`:101-103`); settings icon and "Bot Configuration" (`:104-107`); "Configure your Telegram bot settings" (`:109`).

Bot Token card (`:114-160`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:116-119` | key icon and "Bot Token" |
| Description | `:120` | "Your Telegram Bot API token from @BotFather" |
| Configured strip | `:123-128` | green-tinted strip, check icon, "Token is configured" (only when a token is saved) |
| Label | `:131` | "Update Token (optional)" when a token is saved, else "Bot Token" |
| Field | `:134-142` | password type (text while shown); placeholder "Enter new token to update" when saved, else "Enter your bot token"; empty after saving |
| Eye button | `:143-152` | icon button inside the field's right end, eye / eye-off, accessible name "Show bot token" / "Hide bot token" |
| Hint | `:155-157` | "Get your token from @BotFather on Telegram" |

Settings card (`:163-195`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:165` | "Settings" |
| Description | `:166` | "Configure bot behavior and limits" |
| Broadcast | `:170-178` | label "Broadcast Messages", helper "Allow sending broadcast messages to all users", switch at the right; default on (`:28`) |
| Rate limit | `:181-193` | label "Rate Limit (messages per minute)", number field, min 1, max 60, default 10 (`:29`; a blank or invalid entry becomes 10, `:186`); hint "Maximum messages per minute per user (1-60)". No validation message. |

Action row (`:199-221`)

| Part | Exact text and behaviour |
| --- | --- |
| View Documentation (`:200-216`) | outline, book icon, "View Documentation", opens https://docs.openalgo.in/trading-platform/telegram in a new tab |
| Save (`:217-220`) | primary, save icon, "Save Configuration" ("Saving..."); sends the token only when one was typed |

Quick Setup Guide (`:224-263`)

| Part | Exact text |
| --- | --- |
| Title (`:226`) | "Quick Setup Guide" |
| Info box (`:229-242`) | "Need detailed instructions?" (bold) "Visit our complete" then the link "Telegram Bot Setup Guide" (same docs URL, new tab) "for step-by-step instructions with screenshots." (blue tint today) |
| Lead (`:245`) | "Quick Steps:" |
| Steps (`:247-259`) | 1. "Get a bot token from **@BotFather** on Telegram" 2. "Paste the token above and click "Save Configuration"" 3. "Start the bot from the dashboard" 4. "Open your bot in Telegram and send `/start`" 5. "Link your account: `/link YOUR_API_KEY YOUR_HOST_URL`" (code in mono chips) |

Bot Commands Available (`:266-311`): title "Bot Commands Available"; description "Commands users can send to your bot"; a muted mono block, exactly:

```
# Account Management
/start - Initialize bot
/link <api_key> <host_url> - Link account
/unlink - Unlink account
/status - Check connection
# Trading Information
/menu - Interactive menu
/orderbook - View orders
/tradebook - View trades
/positions - Open positions
/holdings - View holdings
/funds - Account funds
/pnl - P&L summary
# Market Data
/quote RELIANCE - Get NSE quote
/quote NIFTY NSE_INDEX - Index quote
# Charts (default: 5m intraday)
/chart RELIANCE - 5min chart
/chart RELIANCE NSE daily - Daily chart
/chart RELIANCE NSE intraday 15m 10 - Custom
/chart RELIANCE NSE both - Both charts
/help - Show all commands
```

The "#" headings are muted; the groups are separated by space.

Toasts (category `telegram`): "Failed to load configuration" (`:46`); "Configuration saved successfully" (`:74`); the server's message or "Failed to save configuration" (`:78`, `:82`).

States: loading is a centred 32 spinner (`:88-94`); if loading fails, only the toast shows and the page renders as if nothing were saved (label "Bot Token", broadcast on, rate 10). No error state, no empty state.

Live updates: none; one call on mount, again after saving.

### 4.4 Markets

No market branch. The commands block is Indian-market text for every broker (section 0.4); draw it verbatim.

### 4.5 Today's layout and what is wrong for a trader

- `grid-cols-1 lg:grid-cols-2` for the two cards (`:112`); the action row `flex-col sm:flex-row` (`:199`), full-width buttons below 640 with View Documentation first.
- The commands block is one tall mono column (about 560 high).
- What is wrong: Save sits under both cards, away from the field that needs it on a phone; the blue info box and green strip are hand-coloured tints; at 1440 the commands block runs below the fold while half the width beside it is empty.

### 4.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band** (56): `IconButton` (Ca1D) 32 with `arrow-left` linking to /telegram (it has no visible label in the source; keep it that way), then the description.
2. **Form row**, two `SectionPanel`s side by side on a hairline, 600 each:
   - `title: "Bot Token"`; body: the description 14 text2 as the first line; when saved, `InlineAlert` (Ca14) tone `profit` "Token is configured"; `Field` (Ca1O) `labelStyle: "calm"`, label per state, hint "Get your token from @BotFather on Telegram", holding `Input` (Ca1E) size 36 with a 36 eye `IconButton` laid over its right end (as the sign-in boards do: Input has no trailing slot).
   - `title: "Settings"`; body: the description; a switch row (label 14 / 500, helper 12 text2, `Switch` Ca1K at the right); `Field` "Rate Limit (messages per minute)" with `Input` `kind: "number"` (mono, right-aligned) 120 wide, hint as the source.
3. **Action band** (56, surface, hairlines above and below, spanning both panels): `Button` `secondary` 32 "View Documentation" (`book-open`, and `external-link` 16 text3 after the label) at the left, `Button` `primary` 32 "Save Configuration" (`save`) at the right. Keeping the source's place (under the form) and order.
4. **Lower row**, two panels: `SectionPanel` `title: "Quick Setup Guide"` (480): `InlineAlert` tone `info` with the guide sentence and its link; "Quick Steps:" 14 / 600; the five steps as an ordered list with code chips (Geist Mono 12 on raised, radius 4, 4 x 2 padding). `SectionPanel` `title: "Bot Commands Available"`, `meta: "Commands users can send to your bot"` (720): the block on raised, 16 padding, Geist Mono 12 / 20, in two columns (left: Account Management and Trading Information; right: Market Data, Charts, and /help), "#" headings in text3.

Heights: 56 + about 230 + 56 + about 330 = 672: all above the fold.

Tablet 1024 x 768: form row 484 / 484; action band; lower row 400 / 568 with the commands block in one column (two columns do not fit 536). The commands block runs under the fold.

Tablet 768 x 1024: everything stacked: Bot Token, Settings, action band, guide, commands (one column).

Phone 390 x 844: stacked; inputs and buttons 44; the action band becomes two full-width rows, "View Documentation" then "Save Configuration", as the source stacks them below 640.

Components: SectionPanel Ca29, Field Ca1O, Input Ca1E, IconButton Ca1D, Switch Ca1K, Button CaS, InlineAlert Ca14, Toast Ca13, Spinner CaZ, Icon CaB (`arrow-left`, `eye`, `eye-off`, `save`, `book-open`, `external-link`). Local: page band, action band, the ordered list with code chips, the commands block.

### 4.7 Sample data

Saved board: "Token is configured"; label "Update Token (optional)"; field empty with "Enter new token to update"; Broadcast Messages on; Rate Limit 10.

Fresh board: no strip; label "Bot Token"; placeholder "Enter your bot token"; Broadcast on; 10.

Typing board: the token field filled with 46 masked bullets, the eye button showing `eye`; never draw the token shown in clear.

Toast: "Configuration saved successfully".

---

## 5. /telegram/users (`pages/telegram/TelegramUsers.tsx`)

### 5.1 Who comes here and what for

The owner of the bot checking who has started it and who is linked to an OpenAlgo account, finding one person by name, sending them a direct message, or unlinking an account that should no longer receive anything (`trading-platform/telegram.md` "Link Your Account").

### 5.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back, description, the four figures, the search, the user table with its row actions | nothing for a short list |
| 1024 x 768 | the same, about 10 rows | the rest of a long list |
| 390 x 844 | the four figures (2 x 2), the search, the first three users with their actions | the rest |

### 5.3 Inventory

Header (`:164-175`): back arrow link to /telegram; users icon and "Telegram Users"; "Manage users linked to the Telegram bot".

Figures (`:178-205`): "Total Users" (`:182`), "Notifications On" (`:190`), "Linked Accounts" (users with an OpenAlgo username, `:195-196`), "Commands (30d)" (`:201-202`); plain integers.

User List card (`:208-316`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:210` | "User List" |
| Description | `:211` | "{n} users total" (n counts the rows after the search) |
| Search | `:215-225` | magnifier, placeholder "Search by username...", max 384 wide; matches the Telegram username, the OpenAlgo username or the first name, any case (`:61-73`) |

Table (6 columns, all left-aligned today)

| # | Header | Cell |
| --- | --- | --- |
| 1 | Telegram User | line 1 "@{telegram_username}", or the first name, or "Unknown" (500); line 2 "ID: {telegram_id}" (12, muted) (`:251-258`) |
| 2 | OpenAlgo Account | outline chip with the username, or muted "Not linked" (`:260-266`) |
| 3 | Notifications | "On" (green, bell) or "Off" (secondary, bell-off) (`:267-279`) |
| 4 | Joined | `toLocaleString()` of `created_at`, "-" when missing (`:280`, `:148-151`) |
| 5 | Last Active | the same for `last_active`; always "-" today (section 0.5, item 10) (`:281`) |
| 6 | Actions (100 wide) | two 32 ghost icon buttons: send ("Send message"), trash in destructive red ("Unlink user") (`:282-307`) |

Empty row (`:241-246`): "No matching users found" while searching, else "No users registered yet".

Send Message dialog (`:319-351`, with a close icon)

| Part | Exact text and behaviour |
| --- | --- |
| Title (`:322`) | "Send Message" |
| Description (`:323-328`) | "Send a message to @{username}" (or the first name) |
| Label (`:332`) | "Message" |
| Field (`:333-338`) | textarea, 4 rows, placeholder "Enter your message..." |
| Counter (`:339`) | "{n}/4096 characters" |
| Buttons (`:342-349`) | outline "Cancel"; primary "Send Message" ("Sending..."), disabled while empty |

Unlink User? (AlertDialog, `:354-373`)

| Part | Exact text |
| --- | --- |
| Title (`:357`) | "Unlink User?" |
| Body (`:358-364`) | "Are you sure you want to unlink @{username}? They will need to re-register with /start to receive notifications again." |
| Buttons | "Cancel" (`:367`); "Unlink" ("Unlinking...") (`:368-370`) |

Toasts (category `telegram`): "Failed to load users" (`:87`); "Please enter a message" (`:95`); "Message sent successfully" (`:110`); the server's message or "Failed to send message" (`:114`, `:118`; server texts include "Message too long (max 4096 characters)", `blueprints/telegram.py:304`); "User unlinked successfully" (`:134`); the server's message or "Failed to unlink user" (`:138`, `:142`).

States: loading is a centred 32 spinner (`:153-159`); a failed load shows the toast and an empty table ("No users registered yet"). Live updates: none; one call on mount, again after unlinking.

### 5.4 Markets

No market branch. Dates follow the browser's locale (en-IN on the boards, as the sample session is Indian; no zone label).

### 5.5 Today's layout and what is wrong for a trader

- Figures `grid-cols-2 md:grid-cols-4` (`:178`) as four separate cards; the table scrolls sideways on phones (`ui/table` wrapper).
- What is wrong: four cards for four integers; a 384 search in a 1248 card; Notifications as a solid green pill; dates in sans and left-aligned; the whole Last Active column is "-".

### 5.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band** (56): the back `IconButton` 32 `arrow-left`, the description.
2. `StatStrip` (Ca30) `size: "md"`: Total Users, Notifications On, Linked Accounts, Commands (30d).
3. `SectionPanel` `title: "User List"`, `meta: "{n} users total"`; inside it `FilterBar` (Ca31) with `search: true`, `searchPlaceholder: "Search by username..."`, `searchWidth: 384`, `actions: []`, `size: 32`; then the table, drawn locally on DataTable metrics (DataTable has no two-line cell): header 32 micro labels; rows 44; columns Telegram User (flexible: line 1 the handle in Geist Mono 14 / 500, line 2 "ID: 100000001" in Geist Mono 12 text3), OpenAlgo Account 200 (neutral mono Tag, or "Not linked" 14 text3), Notifications 140 (Tag), Joined 220 and Last Active 220 (Geist Mono 12 / 14, left, like the Time column of the books), Actions 88 right (two `IconButton` 24: `send`, and `trash-2` in loss; both always visible). Empty: a 56 row under the header with the source sentence in 14 text2.
4. Send Message: `Dialog` (Ca15) width 512 (`sm:max-w-lg`), `closable: true`; the description 14 text2; `Field` "Message" (calm) with `Textarea` rows 4; the counter as the hint, mono; footer `outline` "Cancel", `primary` "Send Message". Unlink User?: `Dialog` 400, `closable: false`; footer `outline` "Cancel", `danger` "Unlink".

Tablet 1024 x 768: the same; Joined and Last Active 180.

Tablet 768 x 1024: the table at 12 px (density 32 metrics): Telegram User 150, OpenAlgo Account 96, Notifications 80, Joined 150, Last Active 150, Actions 60 (686 of 688).

Phone 390 x 844: figures as a 2 x 2 grid of `Stat` `md`; search 44 full width; users as `PhoneListRow` (Ca52, `compact: false`): line 1 the handle (mono 14 / 500) and the account Tag, the Notifications Tag at the right; line 2 "ID: 100000001" and, labelled with the column's own header words, "Joined" and the date, "Last Active" and `--`; line 3 the two actions as 44 icon buttons at the right. This is a second rendering path at implementation (section 10).

Components: StatStrip Ca30, Stat Ca26, SectionPanel Ca29, FilterBar Ca31, Tag CaT, IconButton Ca1D, Dialog Ca15, Field Ca1O, Textarea Ca1F, Button CaS, PhoneListRow Ca52, Toast Ca13, Spinner CaZ. Local: page band, the user table.

### 5.7 Sample data

Total Users 3, Notifications On 2, Linked Accounts 2, Commands (30d) 214. "3 users total".

| Telegram User | ID | OpenAlgo Account | Notifications | Joined | Last Active |
| --- | --- | --- | --- | --- | --- |
| @trader_desk | 100000001 | trader | On | 2/12/2026, 9:12:40 am | -- |
| @trader_mobile | 100000002 | trader | On | 5/12/2026, 6:48:03 pm | -- |
| Desk | 100000003 | Not linked | Off | 11/12/2026, 8:30:55 am | -- |

("Desk" is a first name with no Telegram username: it prints without "@".)

Search board: query "mobile", one row, "1 users total" (the source's own plural). Empty search board: query "ops", "No matching users found", "0 users total".

Send Message board: to @trader_desk, message "Check the GTT on SBIN before 15:00.", counter "35/4096 characters". Unlink board: "Are you sure you want to unlink @trader_mobile? They will need to re-register with /start to receive notifications again."

Toasts: "Message sent successfully"; "User unlinked successfully".

---

## 6. /telegram/analytics (`pages/telegram/TelegramAnalytics.tsx`)

### 6.1 Who comes here and what for

The bot owner checking how much the bot is used: how many people use it, how many commands ran in the last 7 and 30 days, which commands are most used, and who was active recently.

### 6.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | the four figures; Last 7 Days and Last 30 Days lists; User Activity with its first rows | the rest of User Activity |
| 1024 x 768 | the four figures; both lists | User Activity |
| 390 x 844 | the four figures; Last 7 Days | Last 30 Days; User Activity |

### 6.3 Inventory

Header (`:86-99`): back arrow link to /telegram; bar-chart icon and "Bot Analytics"; "View usage statistics and trends for your Telegram bot".

Figures (`:102-155`), each with a coloured icon tile today: "Total Users" (users icon, blue), "Active Users" (bell, green; users with notifications on), "Commands (7d)" (message-square, purple), "Commands (30d)" (trending-up, orange).

Lists (`:157-237`), two cards:

| Part | Source | Exact text |
| --- | --- | --- |
| Titles | `:161`, `:201` | "Last 7 Days", "Last 30 Days" |
| Description | `:162-166`, `:202-206` | "Most used: /{command} ({n} times)" or "No commands recorded" |
| Empty body | `:169-172`, `:209-212` | "No command data for the last 7 days", "No command data for the last 30 days" |
| Rows | `:175-192`, `:215-232` | outline chip "/{command}" at the left; at the right a 128 bar filled to the share and the count (right-aligned in 48) |

User Activity (`:240-306`)

| Part | Exact text |
| --- | --- |
| Title (`:242`) | "User Activity" |
| Description (`:243`) | "Recent user activity overview" |
| Columns (`:250-254`) | "User" (handle or first name or "Unknown"), "OpenAlgo Account" (chip or "-"), "Status" ("Active" green or "Inactive"), "Joined", "Last Active" (always "-" today) |
| Rows | the first 10 users (`:265`) |
| Empty (`:258-263`) | "No users registered yet" |
| More (`:298-304`) | "View all {n} users", link to /telegram/users, only when there are more than 10 |

Toast (category `telegram`): "Failed to load analytics" (`:38`). States: loading spinner (`:59-65`); failed: centred muted "Failed to load analytics data" (`:67-73`). Live updates: none.

### 6.4 Markets

No market branch.

### 6.5 Today's layout and what is wrong for a trader

- Figures `grid-cols-2 md:grid-cols-4` (`:102`) with coloured icon tiles; lists `grid-cols-1 lg:grid-cols-2` (`:157`).
- What is wrong: four colours carry no meaning; bars in the primary colour read as the accent; the two lists repeat the same chip-and-bar block without aligned counts; User Activity repeats the Users table with fewer columns.

### 6.6 Proposed v3 layout

Desktop 1440 x 900: page band (back IconButton, description); `StatStrip` `md`: Total Users, Active Users, Commands (7d), Commands (30d) (no icon tiles); two `SectionPanel`s side by side (600 each) with `meta` the "Most used: ..." line: rows 32, a neutral mono Tag at the left, at the right a 128 x 4 neutral bar (raised track, text2 fill) and the count in Geist Mono 14 right-aligned in 48; empty body: the source sentence centred in 14 text2, 48 padding. Then `SectionPanel` `title: "User Activity"`, `meta: "Recent user activity overview"` with `DataTable` (Ca2Z) `density: 36`: User (text, flexible), OpenAlgo Account 200 (tag, neutral mono; `--` when missing), Status 140 (tag), Joined 220, Last Active 220 (mono); the "View all {n} users" `Button` `link` centred in a 44 footer row when there are more than 10.

Heights: 56 + 88 + 40 + 8 x 32 + 24 + 40 + 32 + 3 x 36 = about 650: above the fold.

Tablet 1024 x 768: the same; User Activity under the fold. Tablet 768: the two lists still side by side (356 each: Tag, 128 bar, 48 count fit); the table at 12 px: User 168, OpenAlgo Account 112, Status 96, Joined 156, Last Active 156.

Phone 390 x 844: figures 2 x 2; the two lists stacked; User Activity as `PhoneListRow` rows (handle and account Tag; Status Tag at the right; line 2 "Joined" date, "Last Active" `--`).

Components: StatStrip Ca30, Stat Ca26, SectionPanel Ca29, Tag CaT, DataTable Ca2Z, Button CaS, PhoneListRow Ca52, Spinner CaZ. Local: page band, the command list rows with neutral bars (Progress Ca11 has no neutral tone and accent is not for data).

### 6.7 Sample data

Total Users 3, Active Users 2, Commands (7d) 60, Commands (30d) 214.

Last 7 Days, "Most used: /positions (18 times)": the eight rows of section 3.7.

Last 30 Days, "Most used: /positions (64 times)":

| Command | Count |
| --- | --- |
| /positions | 64 |
| /orderbook | 47 |
| /pnl | 33 |
| /quote | 26 |
| /funds | 18 |
| /chart | 12 |
| /tradebook | 9 |
| /status | 3 |
| /help | 2 |

User Activity: @trader_desk, trader, Active, 2/12/2026, 9:12:40 am, `--`; @trader_mobile, trader, Active, 5/12/2026, 6:48:03 pm, `--`; Desk, `--`, Inactive, 11/12/2026, 8:30:55 am, `--`. No "View all" link (3 users).

Empty board: all figures 0; "No commands recorded" and "No command data for the last 7 days" / "... 30 days"; "No users registered yet".

---

## 7. /whatsapp (`pages/whatsapp/WhatsAppIndex.tsx`)

### 7.1 Who comes here and what for

A trader who wants order alerts and slash-command replies on their own WhatsApp. OpenAlgo runs as a linked device of their account: they pair once by scanning a QR (or typing a pair code), then come back only when WhatsApp logged the device out (it must be paired again), to disconnect it, or to send a one-off message to any number (`trading-platform/whatsapp.md` "Setup").

### 7.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Status (Connected or Not paired, owner line, the logged-out strip); while pairing: Start pairing, the QR, its instruction and the pair code; when paired: Disconnect and the whole one-off message form | nothing |
| 1024 x 768 | the same | nothing |
| 390 x 844 | Status and its strip; Start pairing and the whole QR (256) with its instruction | the pair code; the one-off message form |

### 7.3 Inventory

Header (`:231-241`): message-circle icon and "WhatsApp Bot"; "Pair your phone once. Receive order alerts and run slash-command queries ( /orderbook, /positions, /quote, ... ) from your own device." (the three commands in mono; note the space after "(").

Status card (`:243-323`)

| Part | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:246` | "Status" |
| Badge | `:247-250` | "Connected" (with a check) when paired, else "Not paired" |
| Description | `:252-261` | "Device paired (owner: {username})", "Device paired", or "No device linked yet"; the phone number is never shown (`:253-255`) |
| Status strip | `:264-269` | destructive-tinted strip, alert-circle icon, the server's `status_message` (after a logout: "WhatsApp logged this device out, so alerts cannot be sent. Pair it again from the /whatsapp page in OpenAlgo.") |
| Pair box | `:271-310` | only when not paired: "Pair this device" at the left, small primary "Start pairing" (refresh icon) at the right; while starting or waiting for a scan: spinner and "Pairing…", disabled |
| QR | `:284-296` | while waiting for a scan: a 256 square image on a white padded plate, alt "WhatsApp pairing QR", centred; under it "Open WhatsApp → Linked devices → Link a device → scan. The QR refreshes automatically every ~30 seconds." (12, muted) |
| Pair code | `:297-302` | when the server sends one: a box "Or use this pair code" (12, muted) and the code in mono 18 with wide tracking |
| Failure | `:303-308` | destructive strip with the server's error |
| Disconnect | `:312-321` | only when paired: small destructive "Disconnect" with a power icon; asks with the browser's `window.confirm`: "Disconnect WhatsApp? The paired device will be removed. You will need to scan a new QR to receive alerts again." (`:176-181`) |

Send a one-off message (`:325-353`, only when paired)

| Part | Exact text and behaviour |
| --- | --- |
| Title (`:329`) | phone icon and "Send a one-off message" |
| Description (`:331-334`) | "Send a WhatsApp message to any number, directly from this page. The recipient does not need to be linked." |
| Phone (`:337-341`) | input, placeholder "E.164 digits, e.g. 919876543210", no label |
| Message (`:342-347`) | textarea, 3 rows, placeholder "Message", no label |
| Send (`:348-350`) | small primary, send icon, "Send"; disabled only while sending |

Pair states (`types/whatsapp.ts:33`): `idle`, `starting`, `awaiting_scan`, `paired`, `failed`.

Toasts (category `whatsapp`)

| Trigger | Source | Text | Tone |
| --- | --- | --- | --- |
| Load failed | `:54` | "Failed to load WhatsApp data" | error |
| Paired | `:114` | "WhatsApp paired successfully" (the number is never shown) | success |
| Pairing failed | `:120-121` | the server's error, for example "Pairing timed out — please try again" (`services/whatsapp_bot_service.py:769`) | error |
| Start pairing refused | `:164`, `:169` | "Pair failed to start" (the server's message on a 200 reply, which does not happen in practice) or "Pair request failed" (every refusal, for example "Pairing already in progress", arrives here) | error |
| Disconnected | `:186` | the server's "Device unlinked" (`whatsapp_bot_service.py:1266`), or "Disconnected" | success |
| Disconnect failed | `:197` | "Disconnect failed" | error |
| Missing input | `:205` | "Phone and message are required" | error |
| Sent | `:215` | the server's "Queued to {number}@s.whatsapp.net" (`blueprints/whatsapp.py:379`), or "Sent" | success |
| Send failed | `:218` | "Send failed" on a non-success reply; a refused request (not paired, 409; bad input, 400) shows no toast at all, because the call has no catch (`:209-222`) | error |

States: there is no loading state: until the config arrives the page shows "Not paired", "No device linked yet" and the pair box (`:225-227`). No empty or error state beyond the toasts and strips.

Live updates (Socket.IO through the shared `SocketProvider`, `:65-157`; behaviour contract: no second connection): `whatsapp_qr` replaces the QR about every 30 seconds; `whatsapp_pair_code` sets the code; `whatsapp_paired` flips to paired, toasts and refetches; `whatsapp_pair_status` updates the state (toast on failure); `whatsapp_status` updates running, paired and the status message.

### 7.4 Markets

No market branch (section 0.4).

### 7.5 Today's layout and what is wrong for a trader

- A 720 column at every width (`:230`); no responsive classes; the QR is a fixed 256 square.
- What is wrong: half the screen is empty while the trader holds a phone up to a small QR; the page flashes "Not paired" while it loads, which reads as "my device was dropped"; Disconnect asks in a browser box that matches nothing else in the app; the one-off phone field has no label; a refused send fails silently.

### 7.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824):

1. **Page band**: the description, 14 / 20 text2, the three commands as inline mono chips (Geist Mono 12 on raised, radius 4). No actions.
2. **Paired**: two columns on a hairline.
   - **Status, 400**: `SectionPanel` `title: "Status"`, the Tag in the header (Connected profit, Not paired neutral; the check icon dropped). Body: the description 14 text2; the status strip as `InlineAlert` tone `loss` when present; `Button` `danger` 32 "Disconnect" (`power`).
   - **Send, 800**: `SectionPanel` `title: "Send a one-off message"`: the description 14 text2; `Input` 36, `mono: true` (digits are data), the source placeholder; `Textarea` rows 3, placeholder "Message"; `Button` `primary` 32 "Send" (`send`) right-aligned under them.
3. **Not paired**: one `SectionPanel` `title: "Status"` across the full width with two inner columns: left 400 the description, the status strip (after a logout), and the pair row: "Pair this device" 14 / 500 with `Button` `primary` 32 "Start pairing" (refresh icon; `loading` with "Pairing…") and, on failure, an `InlineAlert` loss with the error; right, centred in the remaining width while waiting for a scan: the QR on its white plate (256 image, 8 padding, radius 4, 1px line), the instruction 12 text2 (max 320 wide) under it, and the pair code box (raised, 12 padding, "Or use this pair code" 12 text2, the code in Geist Mono 18 / 500, tracking 0.2em). In the idle state the right column is empty surface: nothing is added there.

Everything sits within the top 600.

Tablet 1024 x 768: the same (columns 360 and 608). Tablet 768 x 1024: stacked: Status, then the QR block or the Send panel full width.

Phone 390 x 844: page band (five lines); Status panel; the pair row as "Pair this device" over a full-width `primary` 44 "Start pairing"; the QR plate centred (272 with padding), the instruction, the pair code; or, paired, `danger` 44 "Disconnect" full width and the Send panel with 44 fields and a full-width "Send".

Disconnect confirm: the source uses the browser's confirm. Draw it only if the owner accepts the change in section 10, as `Dialog` 400 `closable: false`, title "Disconnect WhatsApp?", body "The paired device will be removed. You will need to scan a new QR to receive alerts again.", footer `outline` "Cancel" and `danger` "Disconnect" (the page's own button word). Until then, draw no dialog.

Components: SectionPanel Ca29, Tag CaT, InlineAlert Ca14, Button CaS, Input Ca1E, Textarea Ca1F, Spinner CaZ, Toast Ca13, Icon CaB (`power`, `send`, `circle-alert`, `refresh-cw` for refresh-ccw, see section 9). Local: page band, the pair row, the QR plate (a placeholder QR pattern drawn as flat black modules on white; no real code), the pair code box.

### 7.7 Sample data

Paired board: "Connected"; "Device paired (owner: trader)"; no strip; the Send panel with both fields empty (placeholders).

Pairing board: "Not paired"; "No device linked yet"; "Pairing…" (disabled); the QR; the instruction; pair code "K7QM-2XPA" (sample, not a real code).

Logged-out board: "Not paired"; "No device linked yet"; the strip "WhatsApp logged this device out, so alerts cannot be sent. Pair it again from the /whatsapp page in OpenAlgo."; the pair row with "Start pairing" enabled.

Failed board: the pair row and an `InlineAlert` loss "Pairing timed out — please try again", with the same text as an error toast.

Toasts: "WhatsApp paired successfully"; "Queued to 910000000000@s.whatsapp.net" (a made-up number, never a real one); "Phone and message are required".

---

## 8. Board plan

Three looks for every board (Live dark, Live light, Analyzer), 120 apart. Device boards are exactly the device size, padding 0, one screen instance each, fold line on. Nothing on these pages differs in Analyzer except the frame's cues (tape, dashed hairlines, mode plate, accent).

| Paper page | Rows (three looks each) | States (one look each, rotating looks) |
| --- | --- | --- |
| Desktop 1440 x 900, `PaA` | Alerts; Slack alerts (saved); Telegram Bot (running); Bot Configuration (saved); Telegram Users; Bot Analytics; WhatsApp Bot (paired); WhatsApp Bot (pairing) | Alerts: Loading, Error, Fresh install, Not ready, Saving, test toast, save error toast. Slack: Not saved, Typing, Remove dialog, invalid URL toast, Loading, Error. Telegram Bot: Not configured, Stopped, Confirm Broadcast, Loading, Failed. Config: Fresh, Typing, saved toast. Users: Send Message, Unlink User?, No matching users found, No users registered yet. Analytics: Empty, Failed. WhatsApp: Logged out, Failed pairing, Idle (not paired) |
| Tablet 1024 x 768 and 768 x 1024, `PaG` | Alerts; Slack alerts; Telegram Bot; Bot Configuration; Telegram Users; Bot Analytics; WhatsApp Bot (paired); WhatsApp Bot (pairing) | Alerts Fresh install (768); Users Send Message (1024) |
| Phone 390 x 844, `PaM` | Alerts (top) and Alerts (scrolled to the routing grid); Slack alerts; Telegram Bot; Bot Configuration; Telegram Users; Bot Analytics; WhatsApp Bot (paired); WhatsApp Bot (pairing) | Slack Remove dialog; Telegram Confirm Broadcast; Users Unlink User? |

No crypto rows (section 0.4). No Discord boards: one note on the Slack row lists the Discord differences (section 2.3).

Build each page as a component with `theme`, `device` and `state` props (as the books pages do), with its parts (band, channel cells, grid, panels, dialogs) as separate blocks so the tablet and phone boards restack them.

---

## 9. Library gaps and what is drawn locally

Library gaps to raise in your registry notes (do not edit components you did not create):

1. AppShell (Ca39), TopBar (Ca2I) and PhoneTopBar (Ca32) have no `broker` or `initial` props (they draw R and `zerodha`).
2. DataTable (Ca2Z) has no checkbox cell (the routing grid), no two-line cell (Telegram User) and no bar cell (Percentage, command lists).
3. Progress (Ca11) has no neutral tone; share bars are data, so they cannot use the accent.
4. Input (Ca1E) has no trailing slot for the token's eye button (lay a 36 IconButton over it, as the sign-in boards do).
5. Icon (CaB, the 239 curated names) lacks `power-off` (Stop Bot), `message-circle` (WhatsApp title icon, which v3 drops with the title anyway) and `refresh-ccw` (Start pairing). All three exist in `icons/lucide-all-icon-nodes.json`. Until they are curated, use `refresh-cw` for Start pairing and ask the icon owner to add `power-off`; do not draw Stop Bot with `power` (it would read as Start).

Drawn locally: the page band on every route; the /alerts channel cell and the routing grid (on DataTable metrics, with the library Checkbox); the ordered step lists with code chips; the Telegram hero cell, the link list, the Popular Commands table and the command list rows with neutral bars; the Telegram user table; the action band on /telegram/config; the commands block; the WhatsApp pair row, QR plate and pair code box; scrim and dialog placement layers; the fold line.

---

## 10. Departures and open questions for the owner

Departures drawn by default (layout and skin only, same words):

1. Every page full width, title in the top bar with a breadcrumb (Alerts; Alerts / Telegram Bot); the in-page back links stay.
2. /alerts: channels as a 400 column beside the routing grid on desktop, all above the fold (source: 2 x 2 cards above the grid). Phone routing rows put the four checkboxes on a second line under the channel labels.
3. Status badges as soft Tags, icons dropped; "Ready", "On", "Online", "Active", "Connected" in the profit tone, "Not ready" and "Needs setup" in warning (source: solid green, amber outline, primary fill).
4. "Remove webhook" drawn danger-outline and the Remove, Unlink confirm actions drawn danger (source: ghost and default style).
5. /telegram: the four coloured quick-action cards become a link list with visible chevrons; Broadcast moves up beside the links; figures as one hairline strip.
6. Bars in neutral ink instead of the primary colour; counts right-aligned in mono.
7. Missing values as `--` (source "-").
8. The Users and Activity tables become two-line list rows on phones: a second rendering path at implementation (as books-a asked for the books).

Open questions:

1. **WhatsApp Disconnect confirm.** Keep the browser's native confirm (nothing to draw), or replace it with the app's confirm dialog using the same sentence split into title and body, with "Cancel" and "Disconnect"? The second is a small behaviour change (in-app dialog instead of a browser one).
2. **Telegram Last Active is always empty** because the server sends `last_command_at` and the pages read `last_active`. It is a one-line data fix, outside the reskin. Fix it, or draw the column as it is today?
3. **Source punctuation the spec forbids**: "→" in the WhatsApp QR instruction, "Pairing…", and the server's "Pairing timed out — please try again". Drawn verbatim; change at implementation?
4. **Indian examples in "Bot Commands Available"** on a crypto broker (NSE quotes, RELIANCE charts, /holdings). Keep verbatim (default), or give crypto brokers their own examples later?
5. **WhatsApp silent send failures**: a refused one-off message shows no toast today. Out of scope for the reskin; flag only.
6. **WhatsApp loading**: the page shows "Not paired" until its data arrives. Keep (default; no loading board), or add a skeleton (a departure)?
7. **Telegram sub-navigation**: the three sub-pages are reachable only from /telegram. A tab band "Telegram Bot, Configuration, Users, Analytics" (existing labels) across the four Telegram routes would remove the back-and-forth; not drawn unless approved.
