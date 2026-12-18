# Behaviour contracts: what a visual redesign must leave working

Repository read: `openalgo`, branch `openalgov3`, HEAD `0c641bab`, working tree clean.
Frontend source: `frontend/src` (React 19, react-router 8, Vite 8, Tailwind v4, shadcn "new-york" on Radix, zustand, TanStack Query v5, socket.io-client 4, sonner).

This report covers the behaviour that sits under the skin: live connections, alerts, event-driven refresh, guards, stores, shortcuts, and the markup each of them reads. It also lists what the tests pin, what tooling exists for checking a redesign, how to get screenshots without a broker, and how the built frontend reaches `uv run app.py`.

Method: read-only. Files were read and grepped; nothing was run (no app, no dev server, no npm, no tests, no writing git command). Every statement below comes from a file named beside it. Section 12 lists what was not read.

---

## 1. The rules in one page

A redesign may change: colours, token values, spacing, radius, shadows, typography, the Tailwind classes on almost every element, the arrangement of regions on a page, which shadcn variant a control uses, and the look of toasts, dialogs, tables and cards.

A redesign must leave exactly as it is:

1. **Provider order and placement.** `QueryClientProvider` then `MarketDataProvider` then the page tree, with the sonner `Toaster` and its five props beside it (`frontend/src/app/providers.tsx`). `SocketProvider` with `AgentEvents` inside it wraps the page tree in both `Layout.tsx` and `FullWidthLayout.tsx`, never at the app root and never twice on one page. A new layout shell must mount the same pair once.
2. **One Socket.IO connection, polling only.** Do not add a second connection, do not open one from a page, do not change the options in `hooks/useSocket.ts`. A test counts connections and listeners.
3. **The alert pipeline.** Every toast goes through `showToast` in `utils/toast.ts`, which asks `alertStore` whether that category is on. A redesign restyles the toast; it does not call `toast()` from sonner directly and does not drop the category argument. The alert sound is `/sounds/alert.mp3`.
4. **Refresh on events, not on a timer.** The books (Dashboard, Positions, Orderbook, Tradebook, Holdings) refetch when a Socket.IO event arrives and when Live or Analyze mode changes. A redrawn page keeps its `useOrderEventRefresh(...)` call and its `onModeChange(...)` subscription.
5. **The theme mechanics.** Classes `dark` and `analyzer` on `<html>`, attribute `data-theme="<accent>"` on `<html>`, local storage key `openalgo-theme`, and the exact CSS line `@custom-variant dark (&:is(.dark *, .analyzer *));` in `index.css`. The top-level blocks `:root {`, `.dark {` and `.analyzer {` stay, with their token names, as `oklch(` values.
6. **Token names.** New values, same names. Canvas charts and embedded widgets read `--background`, `--foreground`, `--border`, `--muted-foreground`, `--primary`, `--card`, `--muted`, `--popover`, `--destructive`, `--ring`, `--accent`, `--radius` at runtime.
7. **Accessible names and visible copy.** Tests find controls by role and name about 2,800 times and by text about 2,000 times. Renaming a button, a tab, a dialog title, an `aria-label` or a status word fails them.
8. **Element roles and native elements.** Tables in the books are real `table`/`tr`/`td`. Inputs are real `input`, `textarea`, `select` or carry `role="combobox"`/`role="textbox"`. Dialogs, menus and listboxes are the Radix ones with their `role` and `data-state`. Keyboard shortcuts decide whether to fire from these.
9. **Test ids, data attributes and element ids** listed in sections 4 and 6.
10. **Wording rules** from the repository guide: "Sandbox" and "Live" (never "paper trading"), never "arm/armed" on a screen, no icons or emoji in text, no brand names in `/trading`.

What would break by accident, in order of likelihood:

- Replacing a native `input` on `/scalping` with a custom `div` control: arrow keys would then place orders while the trader edits the field (section 3.9).
- Building a new shell component and forgetting `SocketProvider`/`AgentEvents`: no order popups, no forced logout, no live refresh, and no error to say so (the context returns a silent no-op outside the provider).
- Renaming or restructuring `.dark`/`.analyzer`/`@custom-variant`: every `dark:` class stops applying in Analyze mode and three test files fail.
- Making the navbar full width by default: `Navbar.test.tsx` pins `container mx-auto` on the default row and `w-full` only when `fluid`.
- Changing the navbar breakpoints in CSS only: the "More" menu's contents are computed in JavaScript from `matchMedia('(min-width: 64rem)')` and `'(min-width: 80rem)'`.
- Swapping a table for a card list on desktop in Positions or Orderbook: tests locate the row with `closest('tr')` and the quantity by cell index.
- Using `hsl(var(--token))` in new code: tokens are oklch, and a test fails on any new file that does it.
- Loading a web font from a CDN: the content security policy has `font-src 'self'`.

---

## 2. How the app is put together

`frontend/src/main.tsx` installs the global error reporter and renders `<StrictMode><ErrorBoundary><App/>` into `<div id="root">` (`frontend/index.html`).

`frontend/src/App.tsx`, outermost first:

1. `Providers` (`app/providers.tsx`): one `QueryClient` (stale after 60 s, refetch on window focus, one retry), then `MarketDataProvider`, then the page tree. Beside the tree: the sonner `Toaster` and the React Query devtools.
2. `BrowserRouter`, `PageTitleUpdater`, `AuthSync`, `Suspense` with `PageLoader` as fallback.
3. Routes in three groups:
   - Public and broker-login pages with no shell: `/`, `/faq`, `/setup`, `/login`, `/reset-password`, `/download`, `/error`, `/rate-limited`, `/device`, `/broker`, `/broker/config`, `/broker/:broker/totp`, `/broker/samco/auth`, `/:broker/auth`.
   - `Layout` (about 100 protected pages).
   - `FullWidthLayout`: `/playground`, `/trading`, `/agent*`, `/historify*`, `/flow/editor/:id`.

`components/layout/Layout.tsx` draws, top to bottom: the sticky navbar (56 px), the page inside `main` (class `container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1`), the footer (hidden below 768 px), and on phones a fixed bottom navigation bar (64 px, four links). The extra bottom padding on `main` exists so the bottom bar never covers content.

`components/layout/FullWidthLayout.tsx` draws a full-height, non-scrolling column (`h-screen ... overflow-hidden`) and nothing else; each page inside brings its own top bar. `/historify/charts`, `/agent`, `/agent/config`, `/agent/automations` render `<Navbar fluid />` themselves. `/trading` renders no navbar: its own toolbar carries a Dashboard link at the left and the shared `AccountControls` at the right.

Both layouts apply the same guard before drawing anything (section 3.7) and both wrap their content in `<SocketProvider><AgentEvents/>...`.

Widths the shell reacts to (relevant to the three device groups):

| Width | What the shell shows |
| --- | --- |
| Below 768 px (phone) | Top bar: menu button ("Toggle menu"), logo, account controls. No text tabs. Fixed bottom bar with Dashboard, Orderbook, Tradebook, Positions. Menu button opens a side sheet titled "Navigation Menu" with a "Navigation" list (Trading, Agent, Platforms, Strategies, Logs, Tools) and a "Quick Access" list (the profile menu entries and Docs). Footer hidden. |
| 768 to 1023 px (tablet) | Top bar: logo, text tabs Dashboard, Orderbook, Positions, then a "More" menu holding Tradebook, Trading, Agent, Platforms, Strategies, Logs, Tools. No bottom bar, no menu button. Footer shown. Broker badge hidden. |
| 1024 to 1279 px | Tabs add Tradebook, Trading, Agent. "More" holds Platforms, Strategies, Logs, Tools. Broker badge shown. |
| 1280 px and up (desktop) | All ten tabs in the bar; "More" hidden. |

The tab list, its order and which items collapse at which width live in `config/navigation.ts` and are pinned by `config/navigation.test.ts` and `components/layout/Navbar.test.tsx`. The full per-width shell description is in the sibling report `shell-and-routes.md`.

---

## 3. Behavioural systems

Each entry gives: files, what it does, what markup it depends on, and the reskin rule.

### 3.1 Socket.IO connection and provider

Files: `hooks/useSocket.ts`, `components/socket/SocketProvider.tsx`, `components/socket/useKeepReconnecting.ts`, `components/socket/SocketProvider.test.tsx`, `test/fakeSocket.ts`.

What it does. When the user is authenticated, `useSocket` opens one connection to the page's own host and port with `transports: ['polling']`, `upgrade: false`, `reconnectionAttempts: 5`, `reconnectionDelay: 1000`, `timeout: 20000`, `forceNew: true`, and disconnects on unmount. `SocketProvider` exposes `{ socket, playAlertSound }` through context. Outside a provider `useSocketContext()` returns `{ socket: null, playAlertSound: no-op }`, so a page mounted outside the provider fails silently.

Events it handles itself, and what the trader sees:

| Event | Sound | Toast (category) |
| --- | --- | --- |
| `force_logout` | yes | error, 10 s: the server message or "Logged out from another device". Clears the session, goes to `/login` after 2 s. |
| `password_change` | no | info (system) |
| `master_contract_download` | no | info: "Master Contract: " plus message |
| `order_event` | yes, once per batch | "BUY/SELL Order Placed for Symbol: X, Order ID: N". Success style for BUY, error style for SELL (orders) |
| `order_notification` | no | success, error, warning or info from the status text (orders) |
| `cancel_order_event`, `modify_order_event` | yes | none |
| `close_position_event` | yes | success: message or "All Open Positions Squared Off" (positions) |
| `analyzer_update` | yes, except for read-only request types | "Order Placed/Cancelled/Modified ...", "Position Closed", "All Orders Cancelled" (analyzer) |
| `active_sessions_update` | no | none; updates the session count shown in the footer |

Other listeners attached to the same shared socket, each removing only its own handlers on unmount:

- `pages/ActionCenter.tsx`: `pending_order_created` (sound plus warning toast "New Order Queued: ..."), `pending_order_updated`; calls `useKeepReconnecting(socket)` so the connection keeps trying while that page is open.
- `pages/Historify.tsx`: `historify_progress`, `historify_job_complete`, `historify_job_paused`, `historify_job_cancelled`, `historify_schedule_created`, `historify_schedule_updated`, `historify_schedule_deleted`, `historify_schedule_execution_started`, `historify_schedule_execution_complete`.
- `pages/whatsapp/WhatsAppIndex.tsx`: `whatsapp_qr`, `whatsapp_pair_code`, `whatsapp_paired`, `whatsapp_pair_status`, `whatsapp_status`.
- `api/strategy_module.ts`: emits `strategy_subscribe`/`strategy_unsubscribe`; listens to `strategy_snapshot`, `strategy_delta`, `strategy_event`, `strategy_order_update`, `strategy_run_update`, `strategy_terminal`.
- `components/agent/AgentEvents.tsx` with `lib/agent/pageEvents.ts`: `agent_engines`, `agent_conversations`, `agent_sign_in`, `agent_bots`, `agent_check_backs`, `agent_routines`, `agent_watches`, `agent_inbox`, `agent_channels`, `agent_queue`, `agent_status`, and `connect`; each invalidates React Query keys. `lib/agent/useChatQueue.ts` listens too.
- `components/trading/dock/useBlotter.ts`: `order_update`, folded into the React Query cache for the order list, then a throttled invalidate.

`cache_loaded`: the backend emits it (`database/master_contract_cache_hook.py`) and the repository guide names it, but no frontend code subscribes to it. The only match in `frontend/src` is a `cache_loaded?: boolean` field on a reply type in `pages/MasterContract.tsx`.

Markup it depends on: none directly. It depends on where the provider sits in the tree.

Reskin rule. Restyle freely; the hook has no markup. Keep `<SocketProvider><AgentEvents />` as the first thing inside each layout shell, once. `SocketProvider.test.tsx` pins: exactly one polling connection with the options above; exactly one listener per event in both `Layout` and `FullWidthLayout`; never two connections alive while moving between pages; Action Center, WhatsApp and Historify open none of their own; one order alert per order, not two. If the redesign introduces a third shell (for example a new terminal shell), it needs the same pair and the same test.

### 3.2 Event-driven refresh

Files: `hooks/useOrderEventRefresh.ts`, `stores/themeStore.ts` (`onModeChange`), and the call sites below.

What it does. `useOrderEventRefresh(refreshFn, { events, delay, enabled })` attaches listeners to the shared socket and calls `refreshFn` after a short delay (default 500 ms) when any listed event arrives. Events it accepts: `order_event`, `analyzer_update`, `close_position_event`, `cancel_order_event`, `modify_order_event`, `scalping_sl_update`. It never opens or closes a connection.

| Page or component | Events | Delay |
| --- | --- | --- |
| `pages/Dashboard.tsx` (funds) | order_event, analyzer_update, close_position_event | 500 |
| `pages/Positions.tsx` | same three | 500 |
| `pages/OrderBook.tsx` | its `ORDER_BOOK_EVENTS` list | 500 |
| `pages/TradeBook.tsx`, `pages/Holdings.tsx` | order_event, analyzer_update | 500 |
| `pages/Scalping.tsx` | its `BOOK_EVENTS` list | 150 |
| `hooks/useTrailingSL.ts` | scalping_sl_update, order_event, analyzer_update, close_position_event | 200 |
| `components/trading/dock/useBlotter.ts` | `BOOK_EVENTS` | 150 |
| `components/trading/StrategyBooks.tsx`, `StrategiesPanel.tsx` | order events | not read |

Mode change. `onModeChange(callback)` in `themeStore` is a listener list fired when Live or Analyze changes. Subscribers: `pages/Dashboard.tsx`, `Positions.tsx`, `Holdings.tsx`, `TradeBook.tsx`, `OrderBook.tsx`, `components/trading/GttTab.tsx`. Each refetches so the page shows the other mode's data.

Markup it depends on: none.

Reskin rule. The five books fetch by hand (`useState` plus a fetch function), not through React Query. When a book page is redrawn, the fetch function, the `useOrderEventRefresh` call and the `onModeChange` effect move with it unchanged. Do not replace them with a polling interval, and do not add a "Refresh" timer for show.

### 3.3 Market-data WebSocket

Files: `lib/MarketDataManager.ts`, `contexts/MarketDataContext.tsx`, `hooks/useMarketData.ts`, `hooks/useLivePrice.ts`, `hooks/useLiveQuote.ts`, `hooks/useMarketStatus.ts`, `hooks/useOptionChainLive.ts`, `hooks/useOptionChainPolling.ts`, `hooks/useWebSocketTester.ts`, `test/marketDataHarness.ts`.

What it does. A singleton manager. To connect it fetches a CSRF token, reads the feed address from `GET /api/websocket/config`, opens a browser `WebSocket`, reads the key from `GET /api/websocket/apikey` and sends `{action: 'authenticate', api_key}`. Subscriptions are reference-counted per `EXCHANGE:SYMBOL:MODE` (modes LTP, Quote, Depth), so two components asking for the same symbol share one subscription. On an unclean close it retries with exponential backoff (1 s doubling to 30 s, ten attempts); after three failures in a row or ten attempts it falls back to `POST /api/v1/multiquotes` every 5 s. States: disconnected, connecting, connected, authenticating, authenticated, paused.

`MarketDataProvider` at the app root pauses the feed 5 s after the tab is hidden and resumes when it is visible again.

`useLivePrice(items, options)` merges, in order: a fresh tick (within 5 s, market open), the multiquotes reply (refreshed every 30 s), then the figure from the page's own REST fetch. It returns `isLive`, `isConnected`, `isPaused`, `isFallbackMode`, `isAnyMarketOpen`. Pages show these as a small status label.

Consumers: `pages/Positions.tsx`, `Holdings.tsx`, `Scalping.tsx`, `StrategyBuilder.tsx`, `StrategyPortfolio.tsx`, `Arbitrage.tsx`, `ChartTest.tsx`, `WebSocketTest.tsx`; `components/trading/WatchlistPanel.tsx`, `PlaceOrderDialog.tsx`, `StrategiesPanel.tsx`, `BacktestPanel.tsx`, `dock/TradingDock.tsx`; `components/scalping/ScalpChart.tsx`; `components/strategy-builder/PnLTab.tsx`, `StrategyChartTab.tsx`; agent cards `InstrumentCard.tsx`, `LiveQuotesCard.tsx`, `live.tsx`.

Separate raw sockets, each owned by one page or module: `hooks/useWebSocketTester.ts`, `pages/WebSocketTest.tsx`, `pages/WebSocketOrder.tsx` (the diagnostic consoles), and `lib/trading/terminal.ts`, which runs the `/trading` chart's own feed and order stream outside React and reports `live`, `fallback` or `auth failed` to the toolbar. A server-sent event stream feeds `/python` (`new EventSource('/python/api/events')` in `pages/python-strategy/PythonStrategyIndex.tsx`), and the agent chat reads a streamed reply (`lib/agent/stream.ts`).

Markup it depends on: none for the manager. The watchlist marks each figure with `data-column` and `data-direction` (section 4).

Reskin rule. Leave `MarketDataProvider` at the root. Leave the hooks' call signatures and the connection-state values alone. A redesign may restyle the "Live / Paused / Delayed" status label but should keep one, because it is the only sign the trader has that prices have stopped. Do not subscribe from a new presentational component: pass prices down as props, or the reference counts and the 3,000-symbol limit are affected.

### 3.4 Toasts and popup alerts

Files: `utils/toast.ts`, `stores/alertStore.ts`, `components/ui/sonner.tsx`, `app/providers.tsx`, `pages/Profile.tsx` (Alerts tab), and on the terminal `lib/trading/alertDelivery.ts`, `lib/trading/alertNotify.ts`.

What it does. `showToast.success / error / warning / info / dynamic / show / dismissAll` each take an optional category and ask `alertStore.shouldShowToast(category)` first. 101 files import `@/utils/toast`; 3 import sonner directly. Call counts: error 448, success 196, warning 23, info 11.

`alertStore` (local storage key `openalgo-alerts`): `toastsEnabled`, `soundEnabled`, `position` (six positions, default top-right), `maxVisibleToasts` (default 3, range 1 to 10), `duration` (default 3000 ms, range 1000 to 15000), and a switch per category: orders, analyzer, system, actionCenter, historify, positions, chartink, pythonStrategy, telegram, whatsapp, flow, admin, monitoring, clipboard.

The `Toaster` in `providers.tsx` is `<Toaster position={position} richColors visibleToasts={maxVisibleToasts} duration={duration} closeButton />`, with the three values read from `alertStore`. `components/ui/sonner.tsx` adds `className="toaster group"`, `offset="64px"` (so a top toast clears the 56 px navbar), lucide icons per type, and maps `--normal-bg`, `--normal-text`, `--normal-border`, `--border-radius` to `--popover`, `--popover-foreground`, `--border`, `--radius`.

Where toasts appear: stacked in the chosen corner, 64 px in from the edge, at most three by default, each with a close button, newest on top.

One thing to know before designing them: `sonner.tsx` reads the theme from `next-themes` (`useTheme()`), and no `ThemeProvider` from that package exists anywhere in the app (this is the only import of it). The value therefore falls back to `'system'`: plain toasts take the popover tokens and so follow the app, but the coloured success/error/warning/info variants (`richColors`) follow the operating system's light or dark setting, not the app's `dark`/`analyzer` class. Making toasts follow the app theme is a change to `sonner.tsx` only (pass the mode from `themeStore`), and counts as skin.

Trading terminal alerts (`/trading` price alerts) are separate: `lib/trading/alertDelivery.ts` holds per-alert delivery switches (sound, notify, telegram, whatsapp, slack, discord) and synthesises a two-tone beep with WebAudio; `lib/trading/alertNotify.ts` raises an operating-system notification when the page is hidden; chart messages reach `showToast` through `ChartPane.tsx`.

Confirmation popups are Radix dialogs and alert dialogs (`components/ui/dialog.tsx`, `alert-dialog.tsx`), for example "Close All", "Cancel All", logout, switch broker. Tests find them by `role="alertdialog"` or `role="dialog"` and by their title and button names.

Markup it depends on: the `Toaster` props; sonner's own DOM (`[data-sonner-toaster]`, not styled from `index.css`); the dialog roles.

Reskin rule. Restyle the toast and the dialogs as far as wanted through `sonner.tsx` and the `ui` components. Keep the five `Toaster` props wired to `alertStore`, keep `offset` equal to the new navbar height plus 8 px if the navbar height changes, keep the close button, and keep every `showToast` call with its category. Keep the message strings: several are asserted in tests and all are written to the trader-message rule. Keep the Alerts tab on `/profile` able to set position, count, duration, sound and each category.

### 3.5 Audio alerts

Files: `hooks/useSocket.ts`, `pages/ActionCenter.tsx`, `lib/trading/alertDelivery.ts`, `lib/agent/voice.ts` (not read), `frontend/public/sounds/alert.mp3`, `blueprints/react_app.py` (`/sounds/<path>`).

What it does. `useSocket` creates `new Audio('/sounds/alert.mp3')`, and unlocks playback on the first `click`, `touchstart` or `keydown` anywhere on `document`. It plays at most once per second and only if `alertStore.shouldPlaySound()` and the category is on. Action Center creates its own `Audio` for queued orders.

Reskin rule. Nothing to restyle. Do not stop propagation of the first click or key press at the root of a new shell (a full-screen overlay that swallows the first interaction would leave audio locked). Keep the file at `/sounds/alert.mp3`.

### 3.6 TanStack Query

Files: `app/providers.tsx` (the client), 99 non-test files using `useQuery`, `useMutation` or `useQueryClient`.

Where it is used: `components/agent` (53 files), `lib/agent` (14), `pages/strategy` (4), `pages/agent` (3), `components/trading` (3), `components/flow` (3), `pages/flow` (2), `pages/alerts` (2), `pages/monitoring` (1), and single pages: SipBacktester, SectorRotation, Scalping, SandboxCommissions, SandboxCalculator, PortfolioBacktester, HistorifyCharts, ConnectedDevices, BrokerSelect, BrokerConfig, plus `hooks/useStrategyExchanges`, `components/portfolio`, `components/layout/UpdateBadge`, `api/strategy_module`. Thirteen queries poll with `refetchInterval`.

Client defaults: data stale after 60 s, refetch when the window regains focus, one retry.

Reskin rule. Query keys, `enabled` flags and invalidations are behaviour. A page redrawn around a query keeps three visible states (loading, error, value) and never reads a missing value as zero or as "allowed"; the repository guide calls this failing closed. A skeleton or spinner may be restyled; it may not be removed in favour of showing a zero.

### 3.7 Authentication and session guards

Files: `components/auth/AuthSync.tsx`, `components/layout/Layout.tsx`, `FullWidthLayout.tsx`, `stores/authStore.ts`, `stores/sessionStore.ts`, `stores/brokerStore.ts`, `api/client.ts`, `lib/brokerProfiles.ts`, `App.tsx` (`LeverageRoute`, `HoldingsRoute`), `hooks/useProfileMenuItems.ts`.

What it does.
- `AuthSync` runs once on load: `GET /auth/session-status`. A broker session sets the user, the API key, the broker capabilities, the Live/Analyze mode and the session count. A sign-in without a broker sets the user as not broker-logged-in. Anything else logs out. While it waits it shows a centred spinner on an empty page.
- `Layout` guard: not signed in, and not on a pre-broker path, goes to `/login`; signed in without a broker, and not on a pre-broker path, goes to `/broker`. Pre-broker paths are `/profile` and `/devices`. `FullWidthLayout` has the same guard without the pre-broker exception.
- `LeverageRoute` shows `/leverage` only when the broker reports `leverage_config`; `HoldingsRoute` sends crypto brokers away from `/holdings`. The profile menu hides those two entries the same way.
- `api/client.ts`: three axios clients. `apiClient` (`/api/v1`) sends the browser to `/login` on a 401. `authClient` and `webClient` fetch a CSRF token from `/auth/csrf-token` before every POST, PUT, PATCH or DELETE and send it as `X-CSRFToken`.
- `authStore` persists `user`, `apiKey`, `isAuthenticated` under `openalgo-auth`.
- Socket event `force_logout` ends the session from the server side (section 3.1).

Markup it depends on: none, but the guards run inside the layout components, so a new shell must contain them.

Reskin rule. Restyle the spinner and the login, broker and profile pages. Keep the guard logic in whatever component becomes the shell, keep `/profile` and `/devices` reachable before a broker login, and keep forms posting through `authClient`/`webClient` (a raw `fetch` from a redesigned form would miss the CSRF header and be refused). The Select Broker, Broker Configuration and Profile Broker-tab screens follow the desktop app's layout by a standing rule in the repository guide; treat their structure as fixed and their styling as open.

### 3.8 Theme and mode stores

Files: `stores/themeStore.ts`, `hooks/useIsDarkTheme.ts`, `index.css`, `components/layout/AccountControls.tsx`, `pages/Profile.tsx` (Theme tab), `lib/trading/chartTheme.ts`, `test/darkVariant.ts`.

What it does. `themeStore` persists `{ mode, color, appMode }` under `openalgo-theme`. `mode` is `light` or `dark`; `appMode` is `live` or `analyzer`; `color` is one of twelve accent names (zinc, slate, stone, gray, neutral, red, rose, orange, green, blue, yellow, violet), of which `index.css` defines rules for seven (green, blue, violet, orange, slate, gray, neutral).

- In Live: `<html>` gets class `dark` when `mode` is dark, and `data-theme="<color>"`.
- In Analyze: classes `analyzer`, `sandbox`, `dark` are removed and `analyzer` is added. `setMode`, `setColor` and `toggleMode` do nothing while Analyze is on, and the theme toggle button is disabled.
- `toggleAppMode()` posts to `/auth/analyzer-toggle` and applies the server's answer; `syncAppMode()` reads `/auth/analyzer-mode` at sign-in. The mode is the server's, not a local preference.
- After the switch, `AccountControls` shows "Switched to ... mode" and, two seconds into Analyze, a ten-second warning "Analyzer (Sandbox) mode is for testing purposes only".
- `index.css`: line 4 is `@custom-variant dark (&:is(.dark *, .analyzer *));`, so every `dark:` class also applies in Analyze. Token blocks `:root`, `.dark`, `.analyzer`, `.sandbox`. Accent rules are `[data-theme="x"]:not(.analyzer)` and `[data-theme="x"].dark:not(.analyzer)`. Analyze also carries about a hundred class overrides of the form `.analyzer .bg-green-50 { ... }` and rules on `.analyzer [data-slot="alert"]`.
- `useIsDarkTheme()` returns true when `mode` is dark or `appMode` is analyzer. `chartTheme.isLightTheme()` is true only in Live light. Code assumes Analyze is always a dark palette.
- There is no script in `index.html` that applies the theme before React loads; classes arrive when the store rehydrates.

Markup it depends on: classes `dark`, `analyzer` on `<html>`; attribute `data-theme` on `<html>`; the mode badge and two toggle buttons in `AccountControls`.

Reskin rule.
- Free: every token value in `:root`, `.dark`, `.analyzer`; the accent list's values; the badge styling (today Analyze is `bg-purple-500`); removing the `.analyzer .bg-...` overrides once pages use tokens instead of raw palette classes.
- Fixed: the class names, the attribute name, the storage key and its three fields, the `@custom-variant` line character for character, the three top-level block openers (`:root {`, `.dark {`, `.analyzer {`), token names, values written as `oklch(...)`, `--color-series-N: var(--series-N);`, the theme toggle being disabled in Analyze, and the two mode toasts.
- A new and distinct Analyze theme fits inside these rules as long as it stays a dark palette: change the values in `.analyzer { }`. A light Analyze palette, or a light/dark choice inside Analyze, is not a skin change: it needs `themeStore`, `useIsDarkTheme`, `chartTheme.isLightTheme`, the `@custom-variant` line and the tests in section 6.4 changed together.
- The Theme tab on `/profile` must keep working: mode, accent, and (through the Alerts tab) toast settings.

### 3.9 Keyboard shortcuts

Scalping (`pages/Scalping.tsx`, a `keydown` listener on `window`):
- Repeats are ignored.
- F6 closes all positions and F7 cancels all orders, even while typing in a field.
- Otherwise nothing fires when the event target is an `INPUT`, a `TEXTAREA`, content-editable, or has `role="combobox"`.
- Options segment: Up buys the call, Down sells the call, Right buys the put, Left sells the put. Equity and futures: Up or Right buys, Down or Left sells.

The guard list is exactly those four kinds of element. A custom stepper, slider, segmented control or listbox built from `div`s and focused by the trader would not be on it, and an arrow key pressed there would send an order. On this page, quantity, price and symbol controls stay native inputs or carry `role="combobox"`.

Flow editor (`pages/flow/FlowEditor.tsx`): ignored inside `INPUT`, `TEXTAREA`, content-editable. Delete or Backspace removes the selection, Ctrl or Cmd plus S saves, Escape clears the selection, `?` opens the shortcuts page (`pages/flow/FlowKeyboardShortcuts.tsx` documents them).

Trading terminal:
- `lib/trading/drawingKeys.ts` (`chartMayTakeKey`): the chart ignores a key when the target is inside `input, textarea, select, [contenteditable], [role="textbox"]` or inside `[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]`, or when the document contains any of `[data-trading-dialog-open="true"]`, `[data-state="open"][role="dialog"]`, `[role="alertdialog"]`, `[data-state="open"][data-slot="popover-content"]`, `[data-state="open"][role="menu"]`, `[data-state="open"][role="listbox"]`.
- `lib/trading/priceAxis.ts` uses the same idea plus `[aria-modal="true"]`.
- `pages/Trading.tsx` Escape handler also checks `document.body` for `data-scroll-locked` (set by Radix while a modal is open) and looks up the element with id `oa-trading-dock`.
- `components/trading/ChartPane.tsx` ignores clicks that start inside `[data-workspace-control]`; `components/trading/dock/cells.tsx` ignores row clicks on `button, a, input, [role="dialog"]`; `SymbolSearchDialog.tsx` moves through results by `[data-idx="n"]`.
- More `keydown` listeners on `window` or `document`: `WorkspaceReplayBar`, `QuickEntry`, `DrawingRail` (Escape drops the held tool), several dialogs, `Tip`, `lib/trading/terminal.ts`, `hooks/useChartSync.ts`.

Reskin rule. The selectors above are the contract. Popovers must keep `data-slot="popover-content"` and Radix's `data-state`; dialogs, menus and listboxes must keep their roles; a custom overlay on `/trading` that is not a Radix dialog must set `data-trading-dialog-open="true"` while open. Replacing a Radix primitive with a hand-built overlay breaks the guard and lets chart shortcuts fire underneath it.

### 3.10 Page visibility

Files: `hooks/usePageVisibility.ts` and consumers `contexts/MarketDataContext.tsx`, `hooks/useLivePrice.ts`, `hooks/useOptionChainPolling.ts`, `hooks/useChartSync.ts`, `lib/agent/mascot/clock.ts`, `lib/trading/alertNotify.ts`, `lib/trading/terminal.ts`, `pages/HealthMonitor.tsx`, `pages/Holdings.tsx`, `pages/Positions.tsx`, `pages/Scalping.tsx`, `pages/StrategyBuilder.tsx`.

What it does. Wraps the browser Page Visibility API (`visibilitychange`, with window focus and blur as backup) and returns `isVisible`, `wasHidden`, `timeSinceVisible`, `timeSinceHidden`, `lastVisibilityChange`. The feed pauses 5 s after the tab is hidden. Positions fetches only while visible; on return after more than 30 s hidden it shows a stale-data notice for 5 s and refetches. Option chain polling and the health monitor stop polling while hidden. Price alerts switch to operating-system notifications while hidden.

Markup it depends on: none. The stale-data notice on Positions and the "Paused" state of the live label are its visible outputs.

Reskin rule. Keep a place on Positions (and wherever `isPaused` is shown) for the stale or paused notice. Nothing else is visual.

### 3.11 Trading terminal markup contracts

Files: `pages/Trading.tsx`, `components/trading/*`, `components/trading/dock/*`, `lib/trading/*` (the terminal class itself runs outside React).

Markup the terminal and its checks read:
- Attributes: `data-workspace-toolbar`, `data-toolbar-pane`, `data-workspace-grid`, `data-workspace-active`, `data-workspace-control`, `data-chart-pane`, `data-trading-bottombar` (exactly one, directly after the grid), `data-drawing-rail`, `data-range` on range buttons, `data-trading-dialog-open`, `data-column`, `data-direction`, `data-idx`, `data-tone`, `data-side`, `data-view-market`, `data-pnl-chart`.
- Ids: `oa-trading-dock`, `oa-panel-watchlist`, `oa-panel-objects`, `oa-panel-agent`, `oa-panel-options`, `oa-panel-data` (the right rail's buttons point at these with `aria-controls`), and an injected style element `oa-bottombar-css`.
- Classes owned by the chart engine or injected by code: `oac-widget`, `oac-alert-host`, `oa-bottombar-root`, `.oac-bottombar*`, `.oac-indset`, `.oa-rail__btn[data-mode]`, `.oa-rail__chev[data-state]`, `.oa-terminal-band`. While dragging a splitter, `document.body` gets `select-none` plus `cursor-col-resize` or `cursor-row-resize`.
- Portals: `ChartToolbar.tsx` portals into a host element; `WorkspaceReplayBar.tsx` and dialogs portal into the fullscreen element when the chart is fullscreen (`dialog.tsx`, `popover.tsx`, `dropdown-menu.tsx` each accept a `container` for this); `Tip.tsx` portals its tooltip.
- Local storage: `oa-trading-panel`, `oa-trading-layout`, `oa-trading-layout-sizes`, `oa-trading-dock-height`, `oa-trading-rail-folded`, `oa-trading-rail-last`, `oa-trading-watchlist`, `oa-trading-watchlist-display`, `oa-trading-optionchain`, `oa-trading-sync`, `oa-chart-sync`, `oa-trading-script-*`, `oa-trading-fav-indicators`, `oa-trading-recent-indicators`, `oa-trading-prev-close`, `oa-trading-agent-chat`.

Standing rules from the repository guide: no app navbar on `/trading`; Dashboard link, mode switch, theme toggle and profile menu visible at every width; the toolbar row fits at 1366 px; every glyph comes from the chart engine's generated icon files; the three looks come from tokens through `chartTheme.ts`; no brand names.

Reskin rule. `/trading` takes its colours from tokens, so a new palette lands there without touching it. Any restructure of its toolbar, rail, dock or panels keeps the attributes and ids above, keeps the `container` prop on portalled overlays, and is checked against `Trading.test.tsx` (840 lines) and the browser harness scripts in `frontend/scripts/`.

### 3.12 Colours read at runtime

Files: `lib/trading/chartTheme.ts`, `lib/agent/mcpApps/hostContext.ts`, `lib/agent/dashboardTheme.ts` (not read; its test was), `pages/PnLTracker.tsx`, `pages/SectorRotation.tsx`, `lib/agent/cardImage.ts`.

What it does. Canvas charts cannot read oklch, so `chartTheme.ts` resolves `var(--token)` through a hidden `span` appended to `document.body` and a 1 by 1 canvas, keeping alpha. Tokens read by name: `--background`, `--foreground`, `--border`, `--muted-foreground`, `--primary`. Embedded agent apps receive a set of tokens read with `getComputedStyle(root).getPropertyValue(...)`. The P&L tracker, sector rotation page and agent cards read `getComputedStyle(document.body).backgroundColor` as the background of exported images.

Token names referenced from TypeScript (not only CSS): `--background`, `--foreground`, `--border`, `--muted-foreground`, `--primary`, `--primary-foreground`, `--card`, `--muted`, `--popover`, `--popover-foreground`, `--destructive`, `--ring`, `--accent`, `--radius`, `--color-primary`, `--sidebar-width`, `--sidebar-width-icon`, `--sidebar-border`, `--sidebar-accent`, `--side-panel-w`, `--tool-cursor`, `--oa-rail-acc`, `--oa-rail-on-bg`, `--oa-rail-elev-2`, and the `--openui-*` family.

Reskin rule. Keep these names and keep `body` carrying the page background colour. `--border` may keep an alpha channel (the code handles it). Because the grid and candle pill colours are derived from `--background`, `--foreground` and `--primary` with a contrast check at 4.5 to 1, a new accent that fails contrast against its tag text makes the chart fall back to the foreground colour for pills; check the chart in all three looks.

### 3.13 Screenshot and image export

Files: `pages/PnLTracker.tsx`, `pages/SectorRotation.tsx`, `lib/agent/cardImage.ts` (all use `html2canvas-pro`).

Markup it depends on: `data-screenshot-ignore` (left out of the image), `data-rotation-capture` (the captured region; its `.overflow-auto` children are unclipped during capture), `data-capture-unbound`, `data-card-capture-ignore`, `data-card-snapshot`.

Reskin rule. Keep these attributes on the same elements. If a redrawn sector rotation page stops using the class `overflow-auto` on its scrolling regions, the export will clip them: the capture code selects `[data-rotation-capture] .overflow-auto` by class name.

### 3.14 Error reporting, stale-bundle reload, page title, loader

Files: `utils/errorReporter.ts`, `components/ErrorBoundary.tsx`, `utils/chunkReload.ts`, `hooks/usePageTitle.ts`, `components/ui/page-loader.tsx`.

What it does. Uncaught errors and render errors are posted to `/admin/api/errors/client` (deduplicated for 30 s, at most 30 a minute, query strings redacted). When a lazy page fails to load because a new build replaced the old chunk files, the app reloads once (session storage key `openalgo:chunk-reload-attempted`, 30 s cooldown). `usePageTitle` sets `document.title` to "<Page> | OpenAlgo" from a path map. `PageLoader` is the fallback while a lazy page loads: a centred spinner, the word "Loading...", and a screen-reader status that fills after 100 ms.

Reskin rule. `page-loader.test.tsx` pins the root classes `min-h-screen flex items-center justify-center`, an element with class `animate-spin`, the text "Loading...", and a `role="status"` element that starts empty. The error boundary's fallback screen can be restyled (its markup past line 60 was not read). A new page added by the redesign needs its title in the `usePageTitle` map.

### 3.15 Navigation configuration

Files: `config/navigation.ts`, `config/navigation.test.ts`, `hooks/useProfileMenuItems.ts`, `components/layout/Navbar.tsx`, `MobileBottomNav.tsx`, `AccountControls.tsx`, `Footer.tsx`, `UpdateBadge.tsx`.

What is pinned: ten main items in this order (Dashboard, Orderbook, Tradebook, Positions, Trading, Agent, Platforms, Strategies, Logs, Tools), with Strategies directly after Platforms and Agent directly after Trading; four bottom items in the order Dashboard, Orderbook, Tradebook, Positions; the profile menu with Action Center directly after API Key; an exact-match active rule. Each item carries a lucide icon component; the desktop tabs are text.

Reskin rule. A redesign may show these as a top bar, a side rail or anything else, but reordering or renaming items, changing the bottom four, or changing what collapses at which width is a product change with tests attached, not a skin change. `AccountControls` is one component used by both the navbar and the `/trading` toolbar; do not fork it.

### 3.16 Component attributes from the `ui` kit

Files: `components/ui/*.tsx`.

Every shadcn component stamps `data-slot="<name>"` (143 uses; names include `button`, `card`, `card-header`, `dialog-content`, `popover-content`, `dropdown-menu-content`, `select-trigger`, `table`, `table-row`, `table-cell`, `tabs-trigger`, `alert`, `badge`, `input`, `sidebar-*`, `tooltip-content`). `Button` also stamps `data-variant` and `data-size`; `button.test.tsx` asserts both for each variant (default, destructive, outline, secondary, ghost, link) and size (default, sm, lg, icon). CSS and keyboard guards select on `data-slot="alert"` and `data-slot="popover-content"`.

Overlays portal to `document.body` (dialog, alert dialog, sheet, popover, dropdown menu, select, tooltip). There is no custom portal root element; `index.html` has only `#root`.

Reskin rule. Rewrite the class strings inside these components freely. Keep the `data-slot`, `data-variant`, `data-size` attributes, the variant and size names, the Radix primitives underneath, and the `container` prop on dialog, popover and dropdown content. Adding variants is safe; removing or renaming one is not.

---

## 4. Test ids, data attributes and ids in source

`data-testid` values (source, not tests):

- Shell: `navbar-row`.
- Trading: `watchlist-columns`, `watchlist-row`, `watchlist-name`, `watchlist-exchange`, `drawing-rail`.
- Strategy builder: `strategy-builder-page`, `strategy-tabs-scroller`, `symbol-header`, `symbol-selectors`, `symbol-metrics`, `net-delta`, `net-gamma`, `net-theta`, `net-vega`, `breakeven-summary`, `representative-payoff-disclosure`, `chart-tooltip`.
- Straddle tools: `straddle-tooltip`, `straddle-pnl-tooltip`.
- Account pages: `broker-logged-in`, `broker-configured` (Profile); `broker-banner`, `rate-plan-hint`, `saved-<field>` (Broker Configuration); `broker-card-<id>` (Select Broker); `ended-reason` (Connected devices); `device-sign-in-status` (Admin device sign-in).
- Sandbox: `plan-<segment>` (Commissions); `calc-<segment>-net` and siblings (Calculator).
- Agent: `compaction-divider`, `engine-compaction-note`, `fresh-start-divider`, `context-meter`, `context-ring`, `chat-row-status`, `agent-media`, `backup-model-note`, `failed-action`, `quick-model-note`, `report-caption`, `user-bubble`, `exact-time`, `time-stamp`, `sidebar-icon-badge`, `stop-turn`, `tool-step`, `turn-status`, `working-dots`, `pairing-code`, `year-bar-<year>`, `setting-off-card`.

Other data attributes in source: `data-slot`, `data-variant`, `data-size`, `data-state`, `data-sidebar`, `data-part`, `data-theme`, `data-message-id`, `data-device-row`, `data-agent-ui`, `data-leaving`, `data-model-page`, and the trading and capture ones listed in 3.11 and 3.13.

Custom classes defined in `index.css` and used by name from code or tests: `.safe-area-top/-bottom/-left/-right`, `.touch-manipulation`, `.no-scrollbar`, `.scrollbar-thin`, `.mono-data`, `.date-input-styled`, `.badge-buy`, `.badge-sell`, `.bg-surface-2`, the flow node classes (`.workflow-node`, `.node-trigger`, `.node-action`, `.node-condition`, `.node-data`, `.node-utility`, `.node-start`, `.node-icon`, `.flow-status-dot`), the `react-flow__*` overrides, the OpenScript highlight classes (`.oscript-*`), and the agent animation classes (`.icon-swap-in`, `.check-pop`, `.menu-in`, `.mascot-in`, `.side-panel`, `.chevron-turn`, `.status-*`, `.working-dot`).

Local storage keys that hold layout or look: `openalgo-theme`, `openalgo-alerts`, `openalgo-auth`, `openalgo_positions_prefs`, `openalgo_option_chain_prefs`, `openalgo-chart-timeframes`, `openalgo-sector-rotation`, `oa-update-dismissed-version`, `oa-agent-sidebar-collapsed`, `oa-agent-model`, `ws_test_symbols`, and the `oa-trading-*` keys in 3.11. A redesign that changes what a stored value means (for example column sets in `openalgo_positions_prefs`) must read old values without failing.

---

## 5. "Page insights API"

Nothing in this codebase carries that name. A case-insensitive search of the whole repository for "insight" (leaving out `.venv`, `node_modules`, `.git`, `dist`, lock files and the secrets file `.env`) finds only:

- `.sample.env` lines 284 to 285 and `start.sh` line 301: a comment that Cloudflare Insights is used for analytics, and `https://static.cloudflareinsights.com` allowed in the default script policy. `grep insights frontend/src` returns nothing, so the frontend does not load it.
- `docs/design/28-environment-config/README.md` line 219: the same setting documented.
- `services/portfolio_service.py` lines 41 and 775: `payload["insights"]`, the findings of the portfolio backtest. The frontend does not read that key.
- One code comment in `frontend/src/lib/trading/intervals.ts` and one docs line.

There are no matches in application code for pageview, web vitals, PageSpeed, Lighthouse, Google Analytics, PostHog, Sentry, `PerformanceObserver` or `sendBeacon`.

The closest things, most likely first:

1. **The Page Visibility API handling** (section 3.10): `hooks/usePageVisibility.ts` and its twelve consumers. It sits beside Socket.IO and event-driven refresh in the project's own websocket documents (`docs/design/06-websockets/README.md`, `docs/audit/websocket-frontend-management.md`, `docs/audit/websocket-integration-guidelines.md`), which is the company the owner named it in. This is the reading to design against.
2. The monitoring pages that report on traffic and speed: `/logs/traffic`, `/logs/latency`, `/logs/security`, `/health`, `/telegram/analytics` (their endpoints were not read here; `pages-admin-monitoring.md` describes the screens).
3. The client error reporter posting to `/admin/api/errors/client` (section 3.14).
4. The Cloudflare Insights allowance in the content security policy, which is server configuration and untouched by a reskin.
5. The unused `insights` field of the portfolio backtest reply.

The owner should confirm which they meant. Under any of the five readings the rule is the same: a reskin does not touch it.

---

## 6. What tests pin about markup

Scale: 444 test files under `frontend/src`, 234 of them `.test.tsx`. Across them: `ByRole(` 2,773 times, `ByText(` 2,002, `ByLabelText(` 404, `toHaveAttribute(` 350, `querySelector` 207, `ByTestId(` 166, `toHaveClass(` 54, `ByTitle(` 29, `toHaveNoViolations` 16. The suite pins accessible names and visible text far more than classes. Only a sample was read; the files below are the ones that were.

### 6.1 Shell

- `components/layout/MobileBottomNav.test.tsx`: one `navigation` landmark; one link per bottom item with its `href`; active link has class `text-primary` and `aria-current="page"`, inactive has `text-muted-foreground`; the nav has class `md:hidden`; links have classes `min-h-[44px]` and `touch-manipulation`; no axe violations.
- `components/layout/Navbar.test.tsx`: links "Positions", "Dashboard"; the desktop nav is found by `classList.contains('md:flex')`; button "Toggle menu"; dialog "Navigation Menu" containing links "Trading", "Platforms", "Profile"; button "More" whose menu items are exactly Platforms, Strategies, Logs, Tools at 1024 px and Tradebook, Trading, Agent, Platforms, Strategies, Logs, Tools at 800 px; "More" has class `text-foreground` only when the current page is inside it; the row (`nav.firstElementChild`) has `container` and `mx-auto` and not `w-full` by default, and the reverse with `fluid`.
- `components/layout/Layout.test.tsx`: guard behaviour only.
- `components/layout/Footer.test.tsx`: a `contentinfo` landmark; text "N sessions" / "1 session", "Copyright 2026", "Open Source Algo Platform for Everyone".
- `components/layout/UpdateBadge.test.tsx`: heading "OpenAlgo <version> is available" in a panel, links by name (read by test titles only).
- `components/ui/page-loader.test.tsx`: see 3.14.
- `components/ui/button.test.tsx`: `data-variant` and `data-size` for each variant and size; `asChild` renders a link; no axe violations.
- `config/navigation.test.ts`: see 3.15.

### 6.2 Books and account pages

- `pages/Positions.test.tsx`: buttons "Close <symbol> position" and one matching /Close All/; the row is found with `closest('tr')`; the fourth cell (`getAllByRole('cell')[3]`) is the quantity, with class `text-muted-foreground` and without `text-red-600` when the quantity is zero.
- `pages/OrderBook.test.tsx`: row via `closest('tr')`; buttons "Cancel order <id>", "Modify order for <symbol>", "Modify Order", "Cancel All"; labels "Trigger Price", "Price"; status text "trigger pending", "open"; text matching "This will cancel all 3 open orders".
- `pages/Profile.test.tsx`: test ids `broker-logged-in`, `broker-configured`; links "Select Broker" (to `/broker`) and "Broker Configuration"; placeholder `ws://127.0.0.1:8765`; button matching /save ngrok settings/; text "Restart Required".
- `pages/BrokerSelect.test.tsx`: test ids `broker-card-<id>`; textbox "Search brokers"; buttons "Login with <Broker>", "Log in to <Broker>", "Open Dashboard", "Cancel"; links "Broker Configuration", "Edit <Broker> keys", "Configure".
- `pages/ApiKey.test.tsx`: button "Regenerate"; checkbox "Also sign out all devices"; button "Semi-Auto"; an `alertdialog`.
- `pages/MasterContract.test.tsx`: button "Force Download".
- `pages/ConnectedDevices.test.tsx`: heading "Connected devices" at level 1; heading "Signed out in the last 30 days"; buttons "Sign out", "Sign out all", "Sign out all devices", "Cancel"; checkbox matching /Also replace the signing key/; links "API Key page" and "Admin (right-arrow character U+2192) Device sign-in"; `[data-device-row="recent"]` has a class matching /opacity/; test id `ended-reason`; an `alertdialog`; no axe violations.
- `pages/ActionCenter.test.tsx`: tab "All Orders"; rows by table structure.
- `pages/SandboxCommissions.test.tsx`: test ids `plan-<segment>`; switch "Charge sandbox trades"; tabs matching /Brokerage Plan/, /Transaction Costs/, /Venue Fee/; buttons matching /Save charges/ and /Export CSV/; spin buttons "<label> percentage of trade value" and "<label> amount per executed order".
- `pages/SandboxCalculator.test.tsx`: the net figure has class `text-green-500` or `text-red-500`.
- `pages/DeviceApprove.test.tsx`: the alert's class matches /destructive/.

Table structure (rows, cells or column headers found by role or by `closest('tr')`) is pinned in: ActionCenter, OrderBook, Positions, SandboxCommissions, StrategyBuilder and its accessibility test, strategy Detail and List, monitoring LatencyDashboard, the agent engines page, and the strategy-builder GreeksTab, PayoffChart and PnLTab.

### 6.3 Trading terminal and tools

- `pages/Trading.test.tsx`: no `[data-testid="navbar-row"]` on `/trading`; link "Dashboard" to `/dashboard`; buttons "Switch to Analyze mode", "Switch to dark mode"/"Switch to light mode", "Open user menu"; text "Live"; `[data-workspace-toolbar]`; exactly one `[data-trading-bottombar]` whose previous sibling is the grid; separators including "Resize chart columns"; region "Workspace replay"; buttons "Stop replay", "Stay", "Leave", "Hide drawing tools"/"Show drawing tools", one starting "Chart layout", "Chart sync"; switch "One-Click"; checkbox "Symbol"; menu items "Profile", "Logout"; test id `drawing-rail`.
- `pages/StrategyBuilder.test.tsx` (1,765 lines): button "Remove position", "Execute", "Add Strategy", buttons matching /Add Buy/, /Neutral/, /Call Calendar/; comboboxes "Underlying", "Expiry"; tabs "Greeks", "Strategy Chart"; sliders; rows and cells.
- Class pins: `SymbolHeader.test.tsx` (`grid w-full min-w-0 grid-cols-1 sm:w-auto`, `overflow-hidden rounded-b-xl`, comboboxes `w-full min-w-0`); `ExecuteBasketDialog.test.tsx` (`bg-emerald-700`, `bg-rose-700`, `bg-sky-700` with `text-white` on the B, S, CE, PE, FUT chips); `OptionChainPanel.test.tsx` (`text-foreground`, `text-emerald-600`, `dark:text-emerald-400`, `ring-inset`, `bg-primary/10`, and not `!bg-accent`); `ChartPane.test.tsx` (`[cursor:var(--tool-cursor,auto)]`); `DrawingRail.test.tsx` (`[data-drawing-rail]` has `hidden`); `StrategyBuilder.accessibility.test.tsx` (`min-w-0 max-w-full`).
- Agent class pins: `AnswerTable.test.tsx` (`text-right tabular-nums`, `text-left`, `text-[#00855d]` with `dark:text-[#14b887]`, `text-[#d42f34]` with `dark:text-[#f0525f]`); `AccountCards.test.tsx` (BUY `text-[#00855d]`, SELL `text-[#d42f34]`); `ToolTimeline.test.tsx` (`text-muted-foreground`, not `text-destructive`); `ConversationSidebar.test.tsx` (the "Conversations" region has `w-64`); `Message.chatLook.test.tsx` (`user-bubble` has `bg-primary`); `providerIcon.test.tsx` (`bg-muted text-muted-foreground`, no hex); `EngineRequestCard.test.tsx` (`dark:bg-amber-950/40`, `dark:text-amber-200`).

### 6.4 Tests that read source files or `index.css`

- `components/trading/tokens.test.ts`: no `hsl(var(` anywhere in `src` except three named files (`components/flow/nodes/BaseNode.tsx`, `components/ui/sidebar.tsx`, `pages/flow/FlowEditor.tsx`), which must still contain it. Fixing or renaming any of the three fails the test until its list is updated in the same change.
- `components/trading/wording.test.ts`: no "Armed" or "Disarmed" in `components/trading`, `lib/trading`, `pages/Trading.tsx`.
- `hooks/useIsDarkTheme.test.tsx` with `test/darkVariant.ts`: Analyze is always dark; the dark variant selector parsed from `index.css` must equal `.dark *, .analyzer *`.
- `lib/agent/dashboardTheme.test.ts`: the top-level `:root {`, `.dark {`, `.analyzer {` blocks must each declare the tokens the agent dashboard theme names, as `oklch(` values; `--color-series-N: var(--series-N);` must be present.
- `components/agent/agentLook.test.tsx`: exact animation declarations in `index.css` (`.icon-swap-in` 140 ms, `.check-pop` 420 ms, `.check-pop path` 300 ms after 140 ms, `.menu-in` 160 ms, `.mascot-in` 380 ms, `.side-panel` 240 ms with `--side-panel-w: 320px`, `.side-panel[data-leaving]` 240 ms, `.chevron-turn` 150 ms), the rule setting lucide stroke width to 1.9 under `[data-agent-ui]`, the reduced-motion block listing those selectors, and a model menu 340 px wide with 32 px rows.
- `components/agent/noLogos.test.ts` and others in that folder were not read.

### 6.5 Accessibility tests

`test/a11y-utils.ts` configures jest-axe (the `region` rule off; contrast, names and labels on). Files using it: `MobileBottomNav.test.tsx`, `button.test.tsx`, `TemplateDialog.test.tsx`, `ConnectedDevices.test.tsx`, `DeviceApprove.test.tsx`, `StrategyBuilder.accessibility.test.tsx`, `admin/DeviceSignIn.test.tsx`. jsdom computes no real colours, so these catch missing names and roles, not contrast.

### 6.6 End-to-end specs (`frontend/e2e/`, against the Vite dev server, no Flask)

- `accessibility.spec.ts`: axe scans of `/` and `/login` at desktop and 375 by 667; it only asserts that results exist, so it reports and does not fail on violations.
- `auth.spec.ts`: `/login` has `input[type="password"]`; `/reset-password` loads.
- `home.spec.ts`: `/` loads; a link matching /login|sign in/ leads to a URL containing "login"; at least one button or link exists.
- `navigation.spec.ts`: `nav.md\:hidden` (the bottom bar, found by that class) is hidden at 1280 px and visible at 375 px; elements with class `touch-manipulation` exist.
- `navbar-fit.spec.ts`: with a stubbed signed-in session, at widths 360, 390, 639, 640, 768, 1023, 1024, 1279, 1280, 1366, 1440, 1470, 1535, 1536, 1728 and 1920 the element with test id `navbar-row` must not scroll sideways; at 1280 the last child of the row (the account controls) must not hang more than 1 px past it; the link "Dashboard" is visible at 1280; the update button named "OpenAlgo 2.0.4.13 is available" is visible.
- `watchlist-fit.spec.ts`: on `/trading` with a full fake backend: `#oa-panel-watchlist`; `watchlist-columns` holds five spans reading Symbol, Last, Chg, Chg%, and an empty one; the header's parent is the scrolling list and the header stays put while it scrolls; each row has `watchlist-name`, `watchlist-exchange`, and figures marked `data-column="last" | "change" | "changePercent"` with `data-direction`; column labels and figures line up at the right edge within 1 px; no figure overflows; values are formatted as `62,585.35`, `-2,049.85`, `-3.17%`.

### 6.7 Browser harness for the chart

`frontend/scripts/check-trading-workspace.mjs`, `check-chart-legend-actions.mjs`, `check-custom-timeframes.mjs` plug into a runner kept in the separate chart library repository (not in this checkout). They pin: toolbar "Chart controls" with `data-toolbar-pane`; `[data-workspace-active]`; region "Workspace replay"; buttons "Workspaces", one starting "Chart layout:", one starting "Interval ", "Comparisons", "Chart snapshot", "Download CSV", "Add custom interval", "Replay", "Stop replay", "Play", "Pause", "Stay", "Leave", "Chart sync", "Select symbol", "Switch to light mode"/"Switch to dark mode"; dialogs "Chart workspaces", "Leave replay?", "Download chart data", "Add custom interval", "Add comparison symbol"; labels "Replay scope", "Saved workspace", "Workspace name", "Interval", "Type", "Comparison scale"; checkbox "Autosave chart changes"; class `.oac-indset`.

---

## 7. Design eval suite: what exists and what does not

`DESIGN.md` (538 lines, read in full) is a written standard with rule ids, six test widths (360, 390, 768, 1024, 1440, 1920) and four breakpoints (768, 1024, 1280, 1536). It names components "to build" (ErrorState, PageHeader, StatTile, Money, Price, Pnl). `docs/design/ui-audit.md` gives static baseline counts (for example 2,205 raw palette classes, 981 font sizes below 12 px, 373 hand-built clickable elements).

The suite it describes is not in this checkout:

- `evals/thresholds/design.json` does not exist. That folder holds only `math-frontend.json`, `math-indicators.json`, `math-options.json`, `math-orders.json`, `math-pnl.json`, `math-portfolio.json`, `trading.json`, `trading-live.json`, `views.json`, `views-live.json`.
- No `design-loop` skill. `.claude/skills/` holds: backtesting, broker-integration, chart-indicator, evals-loop, fd-audit, flow-builder, grokbot-setup, gthread, openscript, production-grade, python-strategy, react-audit, review-bots, security-audit, trading-chart-check, verify, version-bump.
- No route renderer with a fake backend, no MSW handlers, no Storybook. `frontend/src/api/fixtures` holds one JSON file.
- `evals/common/registry.py` lists `design` and `ui` as area names and `evals/evals.md` gives them only an "Intended targets" section. `python -m evals --list` was not run.

What does exist, with exact commands (from `frontend/package.json`; none were run, and `frontend/node_modules` is absent, so `npm install` comes first):

| Purpose | Command (from `frontend/`) |
| --- | --- |
| Install | `npm install` (Node `^22.23.4 || ^24.22.1 || >=26.12.1`) |
| Lint | `npm run lint` (`biome lint ./src`) |
| Lint and format with fixes | `npm run check` (`biome check --write ./src`) |
| Unit and component tests | `npm run test:run` (Vitest, jsdom) |
| Accessibility-named tests only | `npm run test:a11y` |
| Coverage | `npm run test:coverage` |
| React Doctor, as CI runs it | `npm run doctor -- --blocking warning --verbose` |
| React Doctor on changed files | `npm run doctor -- --verbose src/pages/Foo.tsx` |
| Type check and build | `npm run build` (`tsc -b && vite build`) |
| Bundle budget | `node scripts/check-bundle-budget.mjs dist` (at most 450 JS chunks; the view runtime at most 540 KB gzip) |
| Generated icon files unchanged | `node scripts/generate-drawing-tools.mjs --check` and `node scripts/generate-chrome-icons.mjs --check` |
| End-to-end, as CI runs it | `npx playwright install --with-deps chromium` then `npm run e2e -- --project=chromium` |
| End-to-end with the inspector | `npm run e2e:ui` or `npm run e2e:debug` |
| Math evals (frontend formulas) | from the repository root: `uv run python -m evals --area math` |

Notes on these tools:
- `biome.json` lints `src/**` except the two generated icon files; `useButtonType` is a warning; `noStaticElementInteractions` and `useKeyWithClickEvents` are off, so Biome will not catch a clickable `div`.
- `doctor.config.json` keeps Performance, Accessibility and Maintainability findings out of the CI gate; Bugs and Security findings fail it.
- `playwright.config.ts`: tests in `./e2e`, base URL `http://localhost:5173`, projects chromium, firefox, webkit, Mobile Chrome (Pixel 5), Mobile Safari (iPhone 12); it starts `npm run dev` itself and reuses a running one locally; screenshots only on failure.
- CI frontend jobs: frontend-lint, frontend-react-doctor, chart-indicator-skill, openscript-skill, frontend-build (Node 22 and 24), frontend-test, frontend-e2e, commit-dist.
- The repository's definition of done for a frontend change: `npm run lint`, `npm run test:run`, `npm run build`, and the react-audit skill.

So a redesign has lint, about 444 test files, a React runtime check, a bundle budget and six end-to-end specs to hold it, and nothing that measures the DESIGN.md rules. If the redesign wants those rules enforced, the design suite has to be built as part of it.

---

## 8. Cheapest way to render every route with fake data

No tool in the repository renders all routes. There is no command that produces a screenshot set.

The cheapest route that works with what exists is Playwright against the Vite dev server, reusing the stubbing already written in two specs:

1. `e2e/navbar-fit.spec.ts`, helper `signedIn`: stubs `**/auth/session-status` and `**/updates/status`.
2. `e2e/watchlist-fit.spec.ts`, helper `openWatchlist`: a catch-all `page.route('**/*')` that answers every fetch or XHR with a JSON 404 and lets Vite's own module requests through; `page.routeWebSocket(/socket\.io|127\.0\.0\.1:9/, ws => ws.close())`; then specific stubs for `**/auth/session-status` (with `api_key`), `**/auth/csrf-token`, `**/api/websocket/apikey`, `**/api/websocket/config`, `**/watchlist/api/lists`, `**/api/v1/multiquotes`; and a local storage seed (`oa-trading-panel`).

A signed-in session is one stub: `{ status: 'success', logged_in: true, authenticated: true, broker: 'angel', user: 'e2e', api_key: 'e2e', active_sessions: 1 }`.

What a screenshot script has to add (it does not exist yet): a list of routes taken from `App.tsx`; per-page data stubs for the pages whose empty state is not what the designer wants to see; `page.setViewportSize` for each device group; `page.screenshot`. Theme per shot: seed local storage key `openalgo-theme` before load (zustand's persist format, `{"state":{"mode":"dark","color":"zinc","appMode":"live"},"version":0}`; this shape is inferred from the store's `partialize` and zustand's format, not verified by running it), and for Analyze also stub `**/auth/analyzer-mode` with `{ status: 'success', data: { analyze_mode: true } }`, because `AuthSync` asks the server for the mode at sign-in and would otherwise switch back to Live.

Commands that exist today:

```
cd frontend
npm install
npx playwright install chromium
npm run e2e -- --project=chromium
```

That runs the six existing specs. It does not produce the screenshot set.

What each cheaper-looking alternative gives:
- No stubs at all: every protected page redirects to `/login`; only the public pages render.
- Session stub only: pages render inside the shell with their empty or error states (every data request fails).
- Vitest with jsdom: no layout engine, no screenshots.
- `uv run app.py`: the real app, which needs a broker login for real data. Analyze (Sandbox) mode still needs the broker session.

---

## 9. How `frontend/dist` is built, committed and served

Build. `npm run build` in `frontend/` runs `tsc -b && vite build` and writes `frontend/dist`. `vite.config.ts`: plugins react, tailwind and one local plugin; `define: { global: 'globalThis' }`; manual chunks `react-vendor` and `tanstack`; no compression plugin. In development `npm run dev` serves on port 5173 and proxies `/api`, `/socket.io`, `/auth`, `/updates`, `/custom-indicators` to `http://localhost:5000`.

Committed. `.gitignore` lists `frontend/dist/`, but on `main` the folder is tracked (498 tracked files at this HEAD). The CI job `commit-dist` runs only on a push to `main`, after build, lint and test pass: `npm ci && npm run build`, then `git add -f frontend/dist/` excluding `.gz` and `.br`, and commits "chore: auto-build frontend dist [skip ci]". The commit before HEAD is one of these.

Served. `blueprints/react_app.py`: `serve_react_app()` returns `frontend/dist/index.html` with `Cache-Control: no-cache`, or a 503 "Frontend Not Built" page when it is missing. `/assets/<path>` is served with a one-year immutable cache header, choosing a `.br` or `.gz` copy when the browser accepts it. It also serves `/favicon.ico`, `/logo.png`, `/apple-touch-icon.png`, `/images/<path>`, `/sounds/<path>`, `/docs/<path>` from `dist`. `app.py` registers this blueprint only when `frontend/dist/index.html` exists, compresses the assets at start-up, and its 404 handler falls through to `serve_react_app()` so client-side routes work. The file has about 130 route registrations, one per page path.

What a redesign branch must do to be seen through `uv run app.py`:

1. `cd frontend && npm install && npm run build`. Without this, the branch serves whatever `dist` it inherited from `main`: the old interface.
2. Do not stage the result. The build rewrites tracked files under `frontend/dist/`; commit with `git add -A -- . ':!frontend/dist'`, and `git checkout -- frontend/dist` restores the tracked copy. CI rebuilds `dist` once the branch merges to `main`.
3. Restart `uv run app.py` (assets are compressed at start-up) and hard-reload the browser. Hashed asset names change with each build; a tab left open on the old `index.html` reloads itself once when it meets a missing chunk.
4. Any new page needs three registrations in the same change: a route in `frontend/src/App.tsx`, the same path in `blueprints/react_app.py`, and an entry in `frontend/src/config/navigation.ts`.
5. Static files the design adds (fonts, images) go in `frontend/public/` so the build copies them into `dist`; images are served only from `/images/`, and there is no `/fonts/` route today, so self-hosted fonts must either be imported from `src` (they then land in `/assets/`) or get a new route.

Constraints from the content security policy (`csp.py`, `.sample.env`): `default-src 'self'`; `font-src 'self'`; `style-src 'self' 'unsafe-inline'`; `img-src 'self' data:` (the code default adds `blob:`); `connect-src 'self' wss: ws:`. A font or image loaded from another site is blocked. `DESIGN.md` mandates the system font stack.

`frontend/index.html` has `<meta name="theme-color" content="#3b82f6">` (the colour of the phone browser's top bar), which a new palette should update, and no script that applies the theme before React loads, so a dark-theme user sees a light flash on a cold load today.

---

## 10. The owner's three requests against these contracts

**Separate desktop, tablet and phone designs.** The shell already has three states that match (section 2): below 768 px, 768 to 1279 px with a "More" menu, and 1280 px and up. The breakpoints are 768, 1024, 1280 (and 1536 in `DESIGN.md`). If the tablet design moves a breakpoint, change it in three places together: the Tailwind classes, the `collapseBelow` values in `config/navigation.ts`, and the two `matchMedia` strings in `Navbar.tsx`; then update `Navbar.test.tsx`, `navigation.spec.ts` and `navbar-fit.spec.ts`. The phone bottom bar is found by the class `md:hidden` in a test and an end-to-end spec, and its links by `min-h-[44px]` and `touch-manipulation`.

**Full-width layouts.** Today `Layout` centres the page in `container mx-auto` and the navbar row does the same unless `fluid`. Making pages full width is a change to `Layout.tsx`'s `main` classes (not pinned by the tests read) and to the navbar default (pinned: `Navbar.test.tsx` expects `container mx-auto` without `fluid`, `w-full` with it). `navbar-fit.spec.ts` then checks the row does not overflow at sixteen widths, whatever its width rule is. Keep `pb-24` (or its equivalent) on phones so the bottom bar does not cover content.

**Live dark and light plus a new Analyze theme.** Covered in 3.8: new values inside the existing three blocks, Analyze kept dark, accent rules kept behind `:not(.analyzer)`. The repository guide requires every visual change to `/trading` to be checked in all three looks.

---

## 11. Backend sources of the events (for reference)

Found by grep for the event name in Python files; the emit paths themselves were not traced.

| Event | Emitted from |
| --- | --- |
| `order_event`, `cancel_order_event`, `modify_order_event`, `close_position_event`, `order_notification`, `analyzer_update` | `subscribers/socketio_subscriber.py` (and `services/orderstatus_service.py`, `services/openposition_service.py` for `analyzer_update`) |
| `order_update` | `websocket_proxy/server.py`, `subscribers/wsproxy_subscriber.py` |
| `active_sessions_update`, `force_logout` | `blueprints/auth.py`, `utils/session.py`, `utils/auth_utils.py` |
| `master_contract_download`, `download_progress` | broker master-contract modules under `broker/*/database/` |
| `scalping_sl_update` | `services/scalping_risk_monitor_service.py` |
| `pending_order_created`, `pending_order_updated` | `services/order_router_service.py`, `blueprints/orders.py` |
| `cache_loaded` | `database/master_contract_cache_hook.py`, `database/token_db_enhanced.py` (no frontend listener) |
| `historify_*` | `services/historify_service.py` |
| `whatsapp_*` | `blueprints/whatsapp.py`, `services/whatsapp_bot_service.py` |
| `strategy_*` | `services/strategy_module/broadcast.py` |
| `agent_*` | `services/agent/events.py` |
| `password_change` | no Python file matched the quoted name; the frontend listens for it |

---

## 12. Not read, and limits

- Bodies of `hooks/useLiveQuote.ts`, `useMarketStatus.ts`, `useOptionChainLive.ts`, `useOptionChainPolling.ts`, `useWebSocketTester.ts`; `useMarketData.ts` and `useLivePrice.ts` past their first 60 to 75 lines.
- `lib/MarketDataManager.ts`: lines 1 to 200 and 340 to 475 read, the rest grepped.
- `lib/trading/terminal.ts` (over 8,000 lines): grepped only.
- `components/layout/Footer.tsx`, `UpdateBadge.tsx`, `LogoutConfirmDialog`, `BrokerAuthSignOut`, `TwoFactorEnforcement`; `components/ErrorBoundary.tsx` past line 60; `utils/chunkReload.ts` past line 50; `lib/agent/voice.ts`; `lib/agent/dashboardTheme.ts`; `components/trading/StrategyBooks.tsx` and `StrategiesPanel.tsx` call details.
- `index.css` (1,493 lines) was grepped, not read end to end; `theme-and-modes.md` covers it.
- Of 234 component test files, about 35 were sampled. Other files certainly pin more names and some more classes. Treat section 6 as the known pins, not all of them; the full list comes from running `npm run test:run` against the redesign.
- The sibling reports in the same folder were skimmed by heading only, to avoid repeating them.
- The monitoring endpoints behind `/logs/*` and `/health` were not read.
- The zustand local storage shape in section 8 is inferred.
- Nothing was executed: no test, build, lint or eval result in this report is a measured one.
