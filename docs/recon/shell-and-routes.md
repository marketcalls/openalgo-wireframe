# OpenAlgo frontend recon: application shell, navigation and route table

Scope: the shell that wraps every page, every navigation surface, and all 120 `<Route path>` entries in `frontend/src/App.tsx`. Read-only reconnaissance of the code as it stands; nothing here is a proposal.

All file paths are relative to `openalgo/` unless they start with `/`.

## 0. What was read, and what was not

Read in full:

- `frontend/src/App.tsx`
- `frontend/src/components/layout/Layout.tsx`, `FullWidthLayout.tsx`, `Navbar.tsx`, `MobileBottomNav.tsx`, `Footer.tsx`, `AccountControls.tsx`, `UpdateBadge.tsx`
- `frontend/src/config/navigation.ts`, `frontend/src/hooks/useProfileMenuItems.ts`, `frontend/src/lib/tools.ts`
- `frontend/src/components/auth/AuthSync.tsx`, `BrokerAuthSignOut.tsx`, `BrokerSwitchConfirm.tsx`, `LogoutConfirmDialog.tsx`, `TwoFactorEnforcement.tsx`
- `frontend/src/stores/themeStore.ts`, `frontend/src/hooks/usePageTitle.ts`, `frontend/src/hooks/use-mobile.ts`, `frontend/src/app/providers.tsx`, `frontend/src/main.tsx`, `frontend/src/components/ui/page-loader.tsx`, `frontend/src/components/ui/sonner.tsx`, `frontend/src/components/socket/SocketProvider.tsx`, `frontend/src/components/agent/AgentEvents.tsx`, `frontend/src/pages/Tools.tsx`

Read in part (the lines named in the text):

- `blueprints/react_app.py`: every `@react_bp.route` decorator, plus the helper functions and the comments around the device, broker, agent and monitoring routes. The static-asset views at the end were not read.
- `frontend/src/components/ui/sidebar.tsx`: constants, `SidebarProvider` and `Sidebar` (lines 19 to 200) and the export list. Its sub-components were not read.
- `frontend/src/index.css`: the token blocks (lines 1 to 124, 336 to 380) and a grep for breakpoints, `container`, safe-area and mode classes. The remaining 1,300 lines were not read.
- Page files: only the top-level wrapper, header and guard of `Home`, `Faq`, `Login`, `Setup`, `ResetPassword`, `Download`, `ServerError`, `RateLimited`, `DeviceApprove`, `NotFound`, `BrokerSelect`, `BrokerConfig`, `BrokerTOTP`, `SamcoAuth`, `Playground`, `Historify`, `HistorifyCharts`, `Trading` (toolbar band only, lines 1745 to 1830), `flow/FlowEditor`, `agent/AgentIndex`, `agent/AgentConfig`, `agent/AgentAutomations`, and the link lists of `Dashboard`, `Platforms`, `LogsIndex`, `admin/AdminIndex`, `Sandbox`.
- `frontend/e2e/navbar-fit.spec.ts` (first 80 lines), `frontend/src/stores/authStore.ts` (first 80 lines), `frontend/src/stores/alertStore.ts` (defaults).

Not read: page bodies, every `*.test.tsx`, the shadcn primitives other than a grep of `sheet.tsx`, the agent chat internals, and the Flask blueprints other than `react_app.py`. Access rules below are what the React router and the page guard enforce; what each server endpoint enforces was not checked.

"Where a route is reached from" was established by grepping `frontend/src` (tests excluded) for each path as a string literal or template. A route linked only from outside the frontend (a Flask redirect, an email, a chat message) is called out as such where the grep found the source.

---

## 1. Route table

`App.tsx` holds 120 `path` attributes: 14 routes with no layout wrapper, 93 inside `<Route element={<Layout />}>`, 12 inside `<Route element={<FullWidthLayout />}>`, and the `*` catch-all. Every page component is `lazy()`-loaded; the Suspense fallback is `PageLoader` (a centred spinner with "Loading..." on a full-height background).

Wrapping order for every route: `ErrorBoundary` (main.tsx) > `Providers` (TanStack Query, `MarketDataProvider`, the sonner `Toaster`) > `BrowserRouter` > `PageTitleUpdater` > `AuthSync` > `Suspense` > `Routes`.

Layout column values:

- **none**: the page is rendered bare. It draws its own page background and any header it wants.
- **Layout**: `components/layout/Layout.tsx`. Navbar, width-capped padded main, footer (md and up), mobile bottom bar (below md).
- **FullWidthLayout**: `components/layout/FullWidthLayout.tsx`. A viewport-high column with no chrome of its own. The page supplies its header: either `<Navbar fluid />` or a header it builds itself.

Access column values:

- **public**: no guard in the router or the page.
- **signed-in**: needs the OpenAlgo password login; a broker login is not required.
- **broker**: needs a broker-connected session. `Layout` and `FullWidthLayout` both redirect to `/login` when `isAuthenticated` is false and to `/broker` when `user.broker` is empty. `isAuthenticated` is true only once a broker is connected (`authStore.setUser` sets it from `isLoggedIn`).
- There is no admin role in the router. OpenAlgo is single-user; `/admin/*` uses the same guard as every other `Layout` page.

Files are under `frontend/src/pages/`.

### 1a. Routes with no layout wrapper (14)

| # | Path | Component | File | Layout | Access | Group |
|---|------|-----------|------|--------|--------|-------|
| 1 | `/` | Home | `Home.tsx` | none (own public header, shared Footer) | public | Public site |
| 2 | `/faq` | Faq | `Faq.tsx` | none (own public header, shared Footer) | public | Public site |
| 3 | `/setup` | Setup | `Setup.tsx` | none (centred two-column grid from lg) | public. First-run account creation; `Login` sends the browser here when `/auth/check-setup` reports `needs_setup` | Auth and onboarding |
| 4 | `/login` | Login | `Login.tsx` | none (centred two-column card page) | public. On load it redirects to `/dashboard` (broker session), `/broker` (signed in, no broker) or `/setup` | Auth and onboarding |
| 5 | `/reset-password` | ResetPassword | `ResetPassword.tsx` | none (single centred card, max 512px) | public | Auth and onboarding |
| 6 | `/download` | Download | `Download.tsx` | none (no header, no footer; content column capped at 896px) | public | Public site |
| 7 | `/error` | ServerError | `ServerError.tsx` | none (centred message, max 448px) | public. Flask redirects here on a server error (`app.py` line 715) | System pages |
| 8 | `/rate-limited` | RateLimited | `RateLimited.tsx` | none (centred message, max 448px) | public. Flask redirects here on a rate limit (`app.py` line 739) | System pages |
| 9 | `/device` | DeviceApprove | `DeviceApprove.tsx` | none (single centred card, max 512px; top-aligned on phones) | public page. A signed-out browser is sent to `/login` with the code remembered, then returns | Device sign-in |
| 10 | `/broker` | BrokerSelect | `BrokerSelect.tsx` | none (own page header, content capped at 1152px) | signed-in. No router guard; the page goes to `/login` when the broker list answers 401 | Broker connect |
| 11 | `/broker/config` | BrokerConfig | `BrokerConfig.tsx` | none (own page header, content capped at 672px) | signed-in. Same page-level guard as `/broker` | Broker connect |
| 12 | `/broker/:broker/totp` | BrokerTOTP | `BrokerTOTP.tsx` | none (single centred card, max 448px) | no router guard; a grep found no redirect to `/login` in the page (body not read) | Broker connect |
| 13 | `/broker/samco/auth` | SamcoAuth | `SamcoAuth.tsx` | none (single centred card, max 512px) | no router guard found (body not read) | Broker connect |
| 14 | `/:broker/auth` | BrokerTOTP | `BrokerTOTP.tsx` | none | as row 12. Flask serves this path only for brokers listed in `VALID_BROKERS` and 404s any other | Broker connect |

### 1b. Routes inside Layout (93)

All are **broker** access unless the Access column says otherwise.

| # | Path | Component | File | Layout | Access | Group |
|---|------|-----------|------|--------|--------|-------|
| 15 | `/dashboard` | Dashboard | `Dashboard.tsx` | Layout | broker | Trading books |
| 16 | `/positions` | Positions | `Positions.tsx` | Layout | broker | Trading books |
| 17 | `/orderbook` | OrderBook | `OrderBook.tsx` | Layout | broker | Trading books |
| 18 | `/tradebook` | TradeBook | `TradeBook.tsx` | Layout | broker | Trading books |
| 19 | `/holdings` | HoldingsRoute, which renders Holdings | `Holdings.tsx` (guard in `App.tsx`) | Layout | broker, and not a crypto broker: `broker_type === 'crypto'` redirects to `/dashboard` | Trading books |
| 20 | `/search/token` | Token | `Token.tsx` | Layout | broker | Symbol search |
| 21 | `/search` | Search | `Search.tsx` | Layout | broker | Symbol search |
| 22 | `/apikey` | ApiKey | `ApiKey.tsx` | Layout | broker | Account and settings |
| 23 | `/platforms` | Platforms | `Platforms.tsx` | Layout | broker | Platforms and webhooks |
| 24 | `/tradingview` | TradingView | `TradingView.tsx` | Layout | broker | Platforms and webhooks |
| 25 | `/portfolio-backtester` | PortfolioBacktester | `PortfolioBacktester.tsx` | Layout | broker | Tools: portfolio |
| 26 | `/portfolio-backtester/results` | PortfolioBacktesterResults | `PortfolioBacktesterResults.tsx` | Layout | broker | Tools: portfolio |
| 27 | `/portfolio` | Navigate to `/portfolio-backtester` | `App.tsx` (redirect only) | Layout | broker | Legacy redirect |
| 28 | `/sip-backtester` | SipBacktester | `SipBacktester.tsx` | Layout | broker | Tools: portfolio |
| 29 | `/sip-backtester/results` | SipBacktesterResults | `SipBacktesterResults.tsx` | Layout | broker | Tools: portfolio |
| 30 | `/portfolio-analyzer` | PortfolioAnalyzer | `PortfolioAnalyzer.tsx` | Layout | broker | Tools: portfolio |
| 31 | `/sector-rotation` | SectorRotation | `SectorRotation.tsx` | Layout | broker | Tools: portfolio |
| 32 | `/gocharting` | GoCharting | `GoCharting.tsx` | Layout | broker | Platforms and webhooks |
| 33 | `/pnl-tracker` | PnLTracker | `PnLTracker.tsx` | Layout | broker | Trading books |
| 34 | `/sandbox` | Sandbox | `Sandbox.tsx` | Layout | broker | Sandbox |
| 35 | `/sandbox/mypnl` | SandboxPnL | `SandboxPnL.tsx` | Layout | broker | Sandbox |
| 36 | `/sandbox/commissions` | SandboxCommissions | `SandboxCommissions.tsx` | Layout | broker | Sandbox |
| 37 | `/sandbox/calculator` | SandboxCalculator | `SandboxCalculator.tsx` | Layout | broker | Sandbox |
| 38 | `/analyzer` | Analyzer | `Analyzer.tsx` | Layout | broker | Logs and monitoring |
| 39 | `/tools` | Tools | `Tools.tsx` | Layout | broker | Tools hub |
| 40 | `/scalping` | Scalping | `Scalping.tsx` | Layout | broker | Terminals |
| 41 | `/optionchain` | OptionChain | `OptionChain.tsx` | Layout | broker | Tools: options |
| 42 | `/ivchart` | IVChart | `IVChart.tsx` | Layout | broker | Tools: options |
| 43 | `/oitracker` | OITracker | `OITracker.tsx` | Layout | broker | Tools: options |
| 44 | `/oirange` | OIRange | `OIRange.tsx` | Layout | broker | Tools: options |
| 45 | `/gammadensity` | GammaDensity | `GammaDensity.tsx` | Layout | broker | Tools: options |
| 46 | `/maxpain` | MaxPain | `MaxPain.tsx` | Layout | broker | Tools: options |
| 47 | `/straddle` | StraddleChart | `StraddleChart.tsx` | Layout | broker | Tools: options |
| 48 | `/straddlepnl` | CustomStraddle | `CustomStraddle.tsx` | Layout | broker | Tools: options |
| 49 | `/volsurface` | VolSurface | `VolSurface.tsx` | Layout | broker | Tools: options |
| 50 | `/gex` | GEXDashboard | `GEXDashboard.tsx` | Layout | broker | Tools: options |
| 51 | `/strikeprofile` | StrikeProfile | `StrikeProfile.tsx` | Layout | broker | Tools: options |
| 52 | `/ivsmile` | IVSmile | `IVSmile.tsx` | Layout | broker | Tools: options |
| 53 | `/oiprofile` | OIProfile | `OIProfile.tsx` | Layout | broker | Tools: options |
| 54 | `/arbitrage` | Arbitrage | `Arbitrage.tsx` | Layout | broker | Tools: options |
| 55 | `/strategybuilder` | StrategyBuilder | `StrategyBuilder.tsx` | Layout | broker | Tools: options |
| 56 | `/strategybuilder/portfolio` | StrategyPortfolio | `StrategyPortfolio.tsx` | Layout | broker | Tools: options |
| 57 | `/tools/strategy` | Navigate to `/strategybuilder` | `App.tsx` (redirect only) | Layout | broker | Legacy redirect |
| 58 | `/tools/strategy/portfolio` | Navigate to `/strategybuilder/portfolio` | `App.tsx` (redirect only) | Layout | broker | Legacy redirect |
| 59 | `/websocket/test` | WebSocketTest | `WebSocketTest.tsx` | Layout | broker | Developer and diagnostics |
| 60 | `/websocket/order` | WebSocketOrder | `WebSocketOrder.tsx` | Layout | broker | Developer and diagnostics |
| 61 | `/chart/test` | ChartTest | `ChartTest.tsx` | Layout | broker | Developer and diagnostics |
| 62 | `/websocket/test/20` | WebSocketTest with `depthLevel={20}` | `WebSocketTest.tsx` | Layout | broker | Developer and diagnostics |
| 63 | `/websocket/test/30` | WebSocketTest with `depthLevel={30}` | `WebSocketTest.tsx` | Layout | broker | Developer and diagnostics |
| 64 | `/websocket/test/50` | WebSocketTest with `depthLevel={50}` | `WebSocketTest.tsx` | Layout | broker | Developer and diagnostics |
| 65 | `/python` | PythonStrategyIndex | `python-strategy/PythonStrategyIndex.tsx` | Layout | broker | Python strategies |
| 66 | `/python/new` | NewPythonStrategy | `python-strategy/NewPythonStrategy.tsx` | Layout | broker | Python strategies |
| 67 | `/python/:strategyId/edit` | EditPythonStrategy | `python-strategy/EditPythonStrategy.tsx` | Layout | broker | Python strategies |
| 68 | `/python/:strategyId/logs` | PythonStrategyLogs | `python-strategy/PythonStrategyLogs.tsx` | Layout | broker | Python strategies |
| 69 | `/python/:strategyId/schedule` | SchedulePythonStrategy | `python-strategy/SchedulePythonStrategy.tsx` | Layout | broker | Python strategies |
| 70 | `/python/guide` | PythonStrategyGuide | `python-strategy/PythonStrategyGuide.tsx` | Layout | broker | Python strategies |
| 71 | `/strategy` | StrategyList | `strategy/List.tsx` | Layout | broker | Strategy module |
| 72 | `/strategy/new` | StrategyWizard | `strategy/Wizard.tsx` | Layout | broker | Strategy module |
| 73 | `/strategy/:strategyId` | StrategyDetail | `strategy/Detail.tsx` | Layout | broker | Strategy module |
| 74 | `/strategy/:strategyId/edit` | StrategyEdit | `strategy/Edit.tsx` | Layout | broker | Strategy module |
| 75 | `/chartink` | ChartinkIndex | `chartink/ChartinkIndex.tsx` | Layout | broker | Chartink |
| 76 | `/chartink/new` | NewChartinkStrategy | `chartink/NewChartinkStrategy.tsx` | Layout | broker | Chartink |
| 77 | `/chartink/:strategyId` | ViewChartinkStrategy | `chartink/ViewChartinkStrategy.tsx` | Layout | broker | Chartink |
| 78 | `/chartink/:strategyId/configure` | ConfigureChartinkSymbols | `chartink/ConfigureChartinkSymbols.tsx` | Layout | broker | Chartink |
| 79 | `/flow` | FlowIndex | `flow/FlowIndex.tsx` | Layout | broker | Flow |
| 80 | `/flow/shortcuts` | FlowKeyboardShortcuts | `flow/FlowKeyboardShortcuts.tsx` | Layout | broker | Flow |
| 81 | `/leverage` | LeverageRoute, which renders Leverage | `Leverage.tsx` (guard in `App.tsx`) | Layout | broker, and only when `capabilities.leverage_config` is true; otherwise redirects to `/dashboard` | Account and settings |
| 82 | `/admin` | AdminIndex | `admin/AdminIndex.tsx` | Layout | broker (no separate admin role) | Admin |
| 83 | `/admin/freeze` | FreezeQty | `admin/FreezeQty.tsx` | Layout | broker | Admin |
| 84 | `/admin/holidays` | Holidays | `admin/Holidays.tsx` | Layout | broker | Admin |
| 85 | `/admin/timings` | MarketTimings | `admin/MarketTimings.tsx` | Layout | broker | Admin |
| 86 | `/admin/diagnostics` | Diagnostics | `admin/Diagnostics.tsx` | Layout | broker | Admin |
| 87 | `/admin/remote-mcp` | RemoteMcp | `admin/RemoteMcp.tsx` | Layout | broker | Admin |
| 88 | `/admin/device-sign-in` | DeviceSignIn | `admin/DeviceSignIn.tsx` | Layout | broker | Admin |
| 89 | `/telegram` | TelegramIndex | `telegram/TelegramIndex.tsx` | Layout | broker | Alert channels |
| 90 | `/telegram/config` | TelegramConfig | `telegram/TelegramConfig.tsx` | Layout | broker | Alert channels |
| 91 | `/telegram/users` | TelegramUsers | `telegram/TelegramUsers.tsx` | Layout | broker | Alert channels |
| 92 | `/telegram/analytics` | TelegramAnalytics | `telegram/TelegramAnalytics.tsx` | Layout | broker | Alert channels |
| 93 | `/whatsapp` | WhatsAppIndex | `whatsapp/WhatsAppIndex.tsx` | Layout | broker | Alert channels |
| 94 | `/alerts` | AlertsIndex | `alerts/AlertsIndex.tsx` | Layout | broker | Alert channels |
| 95 | `/slack` | WebhookChannelSetup with `channel="slack"` | `alerts/WebhookChannelSetup.tsx` | Layout | broker | Alert channels |
| 96 | `/discord` | WebhookChannelSetup with `channel="discord"` | `alerts/WebhookChannelSetup.tsx` | Layout | broker | Alert channels |
| 97 | `/logs` | LogsIndex | `LogsIndex.tsx` | Layout | broker | Logs and monitoring |
| 98 | `/logs/live` | LiveLogs (default export of `Logs.tsx`) | `Logs.tsx` | Layout | broker | Logs and monitoring |
| 99 | `/logs/sandbox` | Analyzer (same component as `/analyzer`) | `Analyzer.tsx` | Layout | broker | Logs and monitoring |
| 100 | `/logs/security` | SecurityDashboard | `monitoring/SecurityDashboard.tsx` | Layout | broker | Logs and monitoring |
| 101 | `/logs/traffic` | TrafficDashboard | `monitoring/TrafficDashboard.tsx` | Layout | broker | Logs and monitoring |
| 102 | `/logs/latency` | LatencyDashboard | `monitoring/LatencyDashboard.tsx` | Layout | broker | Logs and monitoring |
| 103 | `/health` | HealthMonitor | `HealthMonitor.tsx` | Layout | broker | Logs and monitoring |
| 104 | `/profile` | Profile | `Profile.tsx` | Layout | signed-in. One of two pre-broker paths (`PRE_BROKER_PATHS` in `lib/brokerProfiles.ts`): opens with only a username in the store, before any broker login | Account and settings |
| 105 | `/master-contract` | MasterContract | `MasterContract.tsx` | Layout | broker | Account and settings |
| 106 | `/action-center` | ActionCenter | `ActionCenter.tsx` | Layout | broker | Account and settings |
| 107 | `/devices` | ConnectedDevices | `ConnectedDevices.tsx` | Layout | signed-in. The other pre-broker path | Device sign-in |

### 1c. Routes inside FullWidthLayout (12)

All are **broker** access. `FullWidthLayout` has no pre-broker exception.

| # | Path | Component | File | Layout | Access | Group |
|---|------|-----------|------|--------|--------|-------|
| 108 | `/playground` | Playground | `Playground.tsx` | FullWidthLayout, own 48px header | broker | Developer and diagnostics |
| 109 | `/trading` | Trading | `Trading.tsx` | FullWidthLayout, own 40px toolbar band; no app navbar | broker | Terminals |
| 110 | `/agent` | AgentIndex | `agent/AgentIndex.tsx` | FullWidthLayout, page renders `<Navbar fluid />` | broker | Agent |
| 111 | `/agent/c/:conversationId` | AgentIndex | `agent/AgentIndex.tsx` | FullWidthLayout, `<Navbar fluid />` | broker | Agent |
| 112 | `/agent/inbox` | AgentIndex | `agent/AgentIndex.tsx` | FullWidthLayout, `<Navbar fluid />` | broker | Agent |
| 113 | `/agent/config/:section?` | AgentConfig | `agent/AgentConfig.tsx` | FullWidthLayout, `<Navbar fluid />` plus a page header row | broker | Agent |
| 114 | `/agent/config/connectors/:kind/:name` | AgentConfig | `agent/AgentConfig.tsx` | FullWidthLayout, `<Navbar fluid />` plus a page header row | broker | Agent |
| 115 | `/agent/automations/:bot?` | AgentAutomations | `agent/AgentAutomations.tsx` | FullWidthLayout, `<Navbar fluid />` plus a page header row | broker | Agent |
| 116 | `/historify` | Historify | `Historify.tsx` | FullWidthLayout, own header | broker | Historify |
| 117 | `/historify/charts` | HistorifyCharts | `HistorifyCharts.tsx` | FullWidthLayout, `<Navbar fluid />` | broker | Historify |
| 118 | `/historify/charts/:symbol` | HistorifyCharts | `HistorifyCharts.tsx` | FullWidthLayout, `<Navbar fluid />` | broker | Historify |
| 119 | `/flow/editor/:id` | FlowEditor | `flow/FlowEditor.tsx` | FullWidthLayout, own 48px header | broker | Flow |

### 1d. Catch-all (1)

| # | Path | Component | File | Layout | Access | Group |
|---|------|-----------|------|--------|--------|-------|
| 120 | `*` | NotFound | `NotFound.tsx` | none (centred message, max 448px) | public | System pages |

### 1e. Flask registrations compared with App.tsx

Compared by script: the `path` attributes in `App.tsx` against the first string argument of every `@react_bp.route` in `blueprints/react_app.py`.

- In `App.tsx`, absent from `react_app.py`: `/apikey` (a comment there says `api_key_bp` serves it; `blueprints/apikey.py` line 92 registers it), `/agent/inbox` (no Python registration found anywhere under the repo), and `*`.
- In `react_app.py`, no React route: `/security`, `/traffic`, `/latency`. React would render NotFound at these; the pages live at `/logs/security`, `/logs/traffic`, `/logs/latency`.
- `react_app.py` restricts some parameters the React route accepts freely: `/agent/config/<section>` to `models, engines, behaviour, trading, chat-apps, connectors, web-search, voice, move`; `/agent/config/connectors/<kind>/<name>` to kind `module` or `custom`; `/agent/automations/<bot>` to `builtin` or an integer; `/strategy/<id>`, `/chartink/<id>`, `/flow/editor/<id>` and `/agent/c/<id>` to integers.
- `/device` and `/devices` are served through `_serve_unframed()`, which forbids framing by any other site.

---

## 2. Navigation surfaces

Four data sources drive every menu: `navItems`, `bottomNavItems`, `profileMenuItems` (all in `frontend/src/config/navigation.ts`) and `tools` (`frontend/src/lib/tools.ts`). `mobileSheetItems` is derived: `navItems` minus whatever is in `bottomNavItems`.

Current-page highlighting uses `isActiveRoute`, an exact string match on the pathname. A sub-page therefore highlights nothing: on `/strategy/new`, `/logs/live` or `/agent/c/12` no tab is marked current.

No item in any list sets `external`, so every entry is a client-side router link. The code path for full-page links exists in `Navbar.tsx` and `AccountControls.tsx` but is unused today.

### 2a. Top navbar tabs (desktop and tablet, md and up)

Source: `navItems`, rendered by `components/layout/Navbar.tsx`. Text labels only, no icons. Order left to right:

| Order | Label | Path | Leaves the bar below |
|-------|-------|------|----------------------|
| 1 | Dashboard | `/dashboard` | never |
| 2 | Orderbook | `/orderbook` | never |
| 3 | Tradebook | `/tradebook` | lg (1024px) |
| 4 | Positions | `/positions` | never |
| 5 | Trading | `/trading` | lg (1024px) |
| 6 | Agent | `/agent` | lg (1024px) |
| 7 | Platforms | `/platforms` | xl (1280px) |
| 8 | Strategies | `/strategy` | xl (1280px) |
| 9 | Logs | `/logs` | xl (1280px) |
| 10 | Tools | `/tools` | xl (1280px) |

After the last visible tab sits a **More** button (label plus a small down chevron), shown from md and hidden from xl. It opens a 176px-wide dropdown, left-aligned to the button, holding exactly the items not currently in the bar, in the order above:

- 768 to 1023px: bar shows Dashboard, Orderbook, Positions, More. More holds Tradebook, Trading, Agent, Platforms, Strategies, Logs, Tools.
- 1024 to 1279px: bar shows Dashboard, Orderbook, Tradebook, Positions, Trading, Agent, More. More holds Platforms, Strategies, Logs, Tools.
- 1280px and up: all ten tabs, no More.

The More button itself takes the current-page style when the current page is inside it.

Tab style: full bar height, 14px medium text, muted colour when idle, foreground colour on hover and when current. The current tab has a 2px underline with rounded top corners sitting on the navbar's bottom border, inset to the label's horizontal padding (10px, or 12px from xl). The underline colour is `primary`: near-black in Live light, near-white in Live dark, violet in Analyze.

### 2b. Mobile bottom bar (below md)

Source: `bottomNavItems`, rendered by `components/layout/MobileBottomNav.tsx`. Four items, evenly spaced, each an icon (20px) above a 10px medium label:

| Order | Label | Path | Icon (lucide name) |
|-------|-------|------|--------------------|
| 1 | Dashboard | `/dashboard` | LayoutDashboard |
| 2 | Orderbook | `/orderbook` | ClipboardList |
| 3 | Tradebook | `/tradebook` | FileText |
| 4 | Positions | `/positions` | TrendingUp |

The bar is fixed to the bottom edge, full width, 64px high plus the device's bottom safe-area inset, with a top border and a translucent blurred background. Each item is at least 64px wide and 44px high. Current item is `primary` colour; the others are muted. Rendered only inside `Layout`; pages under `FullWidthLayout` and the public pages have no bottom bar.

### 2c. Mobile menu sheet (below md)

Opened by the hamburger button at the far left of the navbar (44 by 44px). A panel slides in from the left, 288px wide, scrollable, with a close X at its top right (the sheet primitive's default). Top to bottom:

1. Logo (32px) and the word "OpenAlgo", linking to `/dashboard`.
2. Small uppercase heading "Navigation", then the `mobileSheetItems` as rows with icon and label: Trading, Agent, Platforms, Strategies, Logs, Tools.
3. A divider, small uppercase heading "Quick Access", then the filtered profile menu items (section 2d) as rows with icon and label, then **Docs** (external, opens `https://docs.openalgo.in` in a new tab).

Rows are at least 44px high with 12px rounded corners; the current row is filled with `primary`. Logout is not in the sheet; it stays in the avatar dropdown, which is present on phones too.

### 2d. Profile menu (avatar dropdown)

Source: `profileMenuItems`, filtered by `hooks/useProfileMenuItems.ts`, rendered by `AccountControls.tsx`. A 224px-wide dropdown aligned to the right edge of the avatar. Each row is a 16px icon and a label. Order:

| Order | Label | Path | Shown when |
|-------|-------|------|------------|
| 1 | Profile | `/profile` | always |
| 2 | API Key | `/apikey` | always |
| 3 | Action Center | `/action-center` | always. A code comment and a test pin it directly after API Key |
| 4 | Connected devices | `/devices` | always |
| 5 | Master Contract | `/master-contract` | always |
| 6 | Alerts | `/alerts` | always |
| 7 | Holdings | `/holdings` | hidden when the broker is a crypto broker |
| 8 | Flow Editor | `/flow` | always |
| 9 | Scalping | `/scalping` | always |
| 10 | Python Strategies | `/python` | always |
| 11 | PnL Tracker | `/pnl-tracker` | always |
| 12 | Historify | `/historify` | always |
| 13 | Search | `/search/token` | always |
| 14 | Sandbox | `/sandbox` | always |
| 15 | Leverage | `/leverage` | only when the broker reports `leverage_config` true |
| 16 | Admin | `/admin` | always |
| 17 | Docs | `https://docs.openalgo.in` (new tab) | always; hard-coded after the list |
| - | separator | | |
| 18 | Logout | opens the logout confirmation dialog | always; destructive colour |

The same filtered list is reused by the mobile sheet and by the hand-built headers of Playground, Historify and the Flow editor.

Logout confirmation (`components/auth/LogoutConfirmDialog.tsx`): an alert dialog titled "Confirm Logout", one intro line, four bullet points (the last in destructive colour, about all devices being logged out), and two buttons: Cancel and a destructive "Yes, Logout".

### 2e. Tools registry

Source: `frontend/src/lib/tools.ts`, 20 entries. Used by `/tools` (a card per tool) and by the home page (it prints `tools.length` in one sentence). Each entry is a title, a one-sentence description, a path and a Tailwind background colour class. Order:

| Order | Title | Path | Colour class |
|-------|-------|------|--------------|
| 1 | Strategy Builder | `/strategybuilder` | bg-fuchsia-500 |
| 2 | Strategy Portfolio | `/strategybuilder/portfolio` | bg-violet-500 |
| 3 | Portfolio Backtester | `/portfolio-backtester` | bg-emerald-500 |
| 4 | SIP Backtester | `/sip-backtester` | bg-emerald-500 |
| 5 | Portfolio Analyzer | `/portfolio-analyzer` | bg-sky-500 |
| 6 | Sector Rotation | `/sector-rotation` | bg-cyan-500 |
| 7 | Option Chain | `/optionchain` | bg-emerald-500 |
| 8 | Option Greeks | `/ivchart` | bg-violet-500 |
| 9 | OI Tracker | `/oitracker` | bg-blue-500 |
| 10 | OI Range | `/oirange` | bg-sky-500 |
| 11 | Max Pain | `/maxpain` | bg-amber-500 |
| 12 | Straddle Chart | `/straddle` | bg-teal-500 |
| 13 | Straddle PnL | `/straddlepnl` | bg-orange-500 |
| 14 | Vol Surface | `/volsurface` | bg-rose-500 |
| 15 | GEX Dashboard | `/gex` | bg-indigo-500 |
| 16 | Strike Profile | `/strikeprofile` | bg-blue-600 |
| 17 | Gamma Density | `/gammadensity` | bg-lime-500 |
| 18 | IV Smile | `/ivsmile` | bg-cyan-500 |
| 19 | OI Profile | `/oiprofile` | bg-orange-500 |
| 20 | Arbitrage | `/arbitrage` | bg-green-600 |

The `/tools` page (`pages/Tools.tsx`): a heading "Tools" with one line of subtitle, then a card grid: one column on phones, two from md, three from lg, 24px gaps. Each card, top to bottom: a 40px rounded square in the tool's colour holding the title's initials in white bold; the title (an arrow appears beside it on hover); the description; a muted line "Click to open {title}". The whole card is the link.

### 2f. Command palette and search

There is no global command palette, no global search box and no keyboard shortcut to open one. `components/ui/command.tsx` (cmdk) is used only inside popovers as a symbol or underlying picker on individual pages; its `CommandDialog` export is not used anywhere. The profile menu item "Search" opens the symbol search page `/search/token`. The agent has its own chat search (`components/agent/ChatSearch.tsx`, not read).

### 2g. Other entry points (hub pages and in-page links)

- Navbar logo and the mobile sheet logo link to `/dashboard`.
- **Platforms** (`/platforms`) cards: TradingView `/tradingview`, GoCharting `/gocharting`, Chartink `/chartink`.
- **Logs** (`/logs`) cards: Live Logs `/logs/live`, Sandbox Logs `/logs/sandbox`, Latency Monitor `/logs/latency`, Traffic Monitor `/logs/traffic`, Security Logs `/logs/security`, Health Monitor `/health`.
- **Admin** (`/admin`) cards: Freeze Quantity `/admin/freeze`, Market Holidays `/admin/holidays`, Market Timings `/admin/timings`, Security Dashboard `/logs/security`, Traffic Dashboard `/logs/traffic`, Latency Dashboard `/logs/latency`, Diagnostics `/admin/diagnostics`, Agent Config `/agent/config`, Remote MCP `/admin/remote-mcp`, Device sign-in `/admin/device-sign-in`.
- **Alerts** (`/alerts`): one link per channel using the `setup_path` the server sends: `/telegram`, `/whatsapp`, `/slack`, `/discord` (`services/alerts/channels/*.py`).
- **Telegram** (`/telegram`): links to `/telegram/config`, `/telegram/users`, `/telegram/analytics`.
- **Sandbox** (`/sandbox`) header buttons: My P&L `/sandbox/mypnl`, Charges `/sandbox/commissions`, Calculator `/sandbox/calculator`.
- **Dashboard** quick-access cards: OpenAlgo Symbols `/search`, Live Logs `/logs`, Documentation (external), P&L Tracker `/pnl-tracker`, OpenVarsity (external), Latency Monitor `/logs/latency`.
- **Token search** (`/search/token`) submits to `/search?...`; the results page links back.
- **API Key** (`/apikey`) links to `/playground` and `/action-center`.
- **Python Strategies** (`/python`): buttons to `/python/guide` and `/python/new`; per-row links to `/python/{id}/schedule`, `/logs`, `/edit`.
- **Strategies** (`/strategy`): "+ New strategy" to `/strategy/new`; rows to `/strategy/{id}`; edit from the detail page.
- **Chartink** (`/chartink`): button to `/chartink/new`; rows to `/chartink/{id}` and `/chartink/{id}/configure`.
- **Flow** (`/flow`): rows and create actions open `/flow/editor/{id}`; the editor links to `/flow/shortcuts` and back to `/flow`.
- **Historify** (`/historify`) header: a Charts button to `/historify/charts/{symbol}?exchange=...&interval=D` (or `/historify/charts` when empty).
- **Agent**: the conversation sidebar's top row links to Automations (`/agent/automations...`). On the agent page the inbox is a panel opened by a button (`InboxButton` in `components/agent/Inbox.tsx`); visiting `/agent/inbox` opens that panel and closing it returns to `/agent`. The only `<Link>` to `/agent/inbox` in the frontend is in the chart terminal's agent panel (`components/trading/AgentPanel.tsx`); the server also puts that address in messages it sends to chat apps (`services/agent/chat_bridge.py`). Settings (`/agent/config`) is linked from the agent chat, the setup gate, the chart's agent panel and the Admin hub. Chats open at `/agent/c/{id}`.
- **Select Broker** (`/broker`) header: Broker Configuration `/broker/config`, Documentation (external), Sign out. **Profile** links to `/broker`.
- **Public header** (Home and Faq): Home `/`, FAQ `/faq`, Download `/download`; Home's hero has a Login link to `/login`. **Login** links to `/reset-password`.
- **NotFound** and **ServerError**: buttons to `/`, `/login`, `/faq`, `/download`.
- **ErrorBoundary** fallback: a link to `/admin/diagnostics` and a Reload button.

### 2h. Routes with no menu entry

"Menu" here means the four data-driven surfaces: navbar tabs (with More), bottom bar, profile menu, tools registry. 46 routes have a menu entry; the other 74 do not. They split as follows.

**No link found anywhere in `frontend/src` (reachable only by typing the URL, or from outside the app):**

- `/analyzer` (renders the same component as `/logs/sandbox`, which is linked)
- `/websocket/test`, `/websocket/test/20`, `/websocket/test/30`, `/websocket/test/50`
- `/websocket/order`
- `/chart/test` (the file header calls it dev and testing only)
- `/error`, `/rate-limited` (Flask redirects to them)
- `/portfolio`, `/tools/strategy`, `/tools/strategy/portfolio` (legacy redirects)
- `/device` (per the comment in `App.tsx`, "the approval page a device's link opens"; no link to it inside the app)
- `/setup` (reached only by redirect from Login)
- `*`

**Reached only through a hub page card or an in-page link (see 2g):**

- From Platforms: `/tradingview`, `/gocharting`, `/chartink`
- From Logs: `/logs/live`, `/logs/sandbox`, `/logs/security`, `/logs/traffic`, `/logs/latency`, `/health`
- From Admin: `/admin/freeze`, `/admin/holidays`, `/admin/timings`, `/admin/diagnostics`, `/admin/remote-mcp`, `/admin/device-sign-in`
- From Alerts: `/telegram`, `/whatsapp`, `/slack`, `/discord`; from Telegram: `/telegram/config`, `/telegram/users`, `/telegram/analytics`
- From Sandbox: `/sandbox/mypnl`, `/sandbox/commissions`, `/sandbox/calculator`
- From Token search and the Dashboard card: `/search`
- From API Key: `/playground`
- From a tool page: `/portfolio-backtester/results`, `/sip-backtester/results`
- From list pages: `/python/new`, `/python/guide`, `/python/:strategyId/edit`, `/python/:strategyId/logs`, `/python/:strategyId/schedule`, `/strategy/new`, `/strategy/:strategyId`, `/strategy/:strategyId/edit`, `/chartink/new`, `/chartink/:strategyId`, `/chartink/:strategyId/configure`, `/flow/editor/:id`, `/flow/shortcuts`
- From the agent surface: `/agent/c/:conversationId`, `/agent/inbox`, `/agent/config/:section?`, `/agent/config/connectors/:kind/:name`, `/agent/automations/:bot?`
- From Historify: `/historify/charts`, `/historify/charts/:symbol`

**Public and sign-in flow pages (outside the app menus by design):** `/`, `/faq`, `/download`, `/login`, `/reset-password`, `/broker`, `/broker/config`, `/broker/:broker/totp`, `/broker/samco/auth`, `/:broker/auth`.

---

## 3. The shell, per width

### 3a. There is no sidebar

`Layout.tsx` is a top-navbar shell. `frontend/src/components/ui/sidebar.tsx` (a 693-line shadcn sidebar primitive: 256px wide, 288px as a phone sheet, 48px when collapsed to icons, Ctrl or Cmd+B to toggle, state kept in a `sidebar_state` cookie) is not imported by any page or component; the only reference to it in `frontend/src` is a file list inside `components/trading/tokens.test.ts`. `CLAUDE.md` describes `Layout` as "the standard sidebar shell"; the code does not match that sentence.

Sidebars that do exist are page-local, not shell: the agent's conversation sidebar, the Playground's 224px endpoint list, the agent settings section list, and the chart terminal's drawing rail. None were read beyond their presence.

### 3b. Layout: the standard shell (`components/layout/Layout.tsx`)

A full-viewport-height column on the page background, top to bottom:

1. **Navbar** (sticky to the top, above page content).
2. **Main**: the page. Centred, width-capped by Tailwind's `container`, 16px left and right padding, 24px top padding. Bottom padding is 96px below md (to clear the bottom bar) and 24px from md. It grows to fill the height.
3. **Footer**: hidden below md, shown from md.
4. **Mobile bottom bar**: shown below md only, fixed to the bottom edge.

The whole thing is wrapped in `SocketProvider` and mounts `AgentEvents` (both render nothing visible).

Content width (Tailwind v4 default `container`; `index.css` does not override it): full width below 640px, then capped at 640, 768, 1024, 1280 and 1536px as each breakpoint is crossed. The usable width is the cap minus 32px. Between 1280 and 1535px the cap stays at 1280px, so a 1440px or 1470px laptop gets the same 1280px column as a 1280px one, with empty margins either side. On a 1920px screen the column is 1536px with 192px of margin each side.

#### Navbar (`components/layout/Navbar.tsx`)

A 56px-high bar, full viewport width, with a bottom border and a translucent blurred background. Its inner row uses the same centred `container` and 16px side padding as the page, so its ends line up with the content below. Left to right:

**Desktop, 1280px and up**

1. Logo image (32px) and the word "OpenAlgo" (semibold), together a link to `/dashboard`, followed by a 24px gap.
2. Ten text tabs: Dashboard, Orderbook, Tradebook, Positions, Trading, Agent, Platforms, Strategies, Logs, Tools. No More button.
3. Flexible space.
4. Update badge, only when a newer release exists: an outline button with an up-arrow-in-circle icon; from 1536px it also reads "v{version} available".
5. Broker badge: outline pill with the broker's id as stored (for example "angel").
6. Mode badge: "Live" or "Analyze"; from 1536px "Live Mode" or "Analyze Mode".
7. Mode switch: a 32px ghost icon button.
8. Theme toggle: a 32px ghost icon button.
9. Profile avatar: a 32px filled circle with the first letter of the username in capitals ("O" when there is none).

Gaps in the right cluster are 4px, 8px from 1536px.

**Tablet landscape and small laptop, 1024 to 1279px**

Same row, but the tabs are Dashboard, Orderbook, Tradebook, Positions, Trading, Agent, then More. The broker badge is still shown. The update badge is icon only.

**Tablet portrait, 768 to 1023px**

Same row, but the tabs are Dashboard, Orderbook, Positions, then More. The broker badge is hidden. The update badge is icon only. No hamburger, no bottom bar; the footer is shown.

**Phone, below 768px**

1. Hamburger button (44 by 44px), opening the left sheet (section 2c).
2. Logo image; the word "OpenAlgo" appears beside it only from 640px.
3. Flexible space.
4. Update badge when present, here with the label "Update" beside its icon.
5. Mode badge ("Live" or "Analyze").
6. Mode switch button.
7. Theme toggle button.
8. Profile avatar.

No tabs, no broker badge. The four main destinations are in the bottom bar and the rest are in the sheet.

`frontend/e2e/navbar-fit.spec.ts` asserts that the row never overflows at 360, 390, 639, 640, 768, 1023, 1024, 1279, 1280, 1366, 1440, 1470, 1535, 1536, 1728 and 1920px, with the update badge present. Its header comment says the tightest case is the 1280px container, where about 120px remains between the last tab and the account controls, and that wider system fonts (a Linux default runs about 7 percent wider) eat into that. At that width the row holds ten labelled tabs, the update badge and five account controls in 1248px (1280px less the side padding).

#### Footer (`components/layout/Footer.tsx`)

Top border, a faint muted background, the same centred container with 24px vertical padding. Two centred rows:

1. A text line in small muted type: "Copyright 2026 | www.openalgo.in" (the address is a `primary`-coloured link), "Open Source Algo Platform for Everyone", then a secondary badge "v{version}" once `/auth/app-info` has answered, then, when more than zero sessions are active, an outline badge with a small monitor icon and "{n} session" or "{n} sessions". Pipe separators show from md; below md the pieces stack in a centred column.
2. Four 32px ghost icon buttons: GitHub, Discord, X, YouTube (external links).

Inside `Layout` the footer is hidden below md. `Home` and `Faq` render the same component without that class, so there it shows at every width.

### 3c. FullWidthLayout (`components/layout/FullWidthLayout.tsx`)

It guards access (not broker-connected goes to `/login`; no broker goes to `/broker`), mounts `SocketProvider` and `AgentEvents`, and renders one element: a column exactly one viewport high (`h-screen`) on the page background, with overflow hidden. No navbar, no container, no padding, no footer, no bottom bar. The page inside owns every pixel and must manage its own scrolling.

What each page puts at the top:

- **`/agent`, `/agent/c/:id`, `/agent/inbox`** (`AgentIndex`): `<Navbar fluid />`, then an amber one-line banner when the ChatGPT sign-in needs repeating, then one region that fills the rest. `fluid` makes the navbar row span the full viewport width instead of the centred container; everything else about the navbar (tabs, More, hamburger sheet, account controls) is identical. On a phone the hamburger sheet works but there is no bottom bar.
- **`/agent/config/...`** (`AgentConfig`) and **`/agent/automations/...`** (`AgentAutomations`): `<Navbar fluid />`, then a bordered header row with a ghost "Back to chat" button (left arrow) and a small semibold title ("Agent settings" or "Automations"), then the page body. Agent settings is a section list beside a scrolling content column from lg, stacked below lg.
- **`/historify/charts...`** (`HistorifyCharts`): `<Navbar fluid />`, then a chart grid filling the rest.
- **`/trading`** (`Trading`): no app navbar. One 40px toolbar band with a bottom border: at the left a Dashboard link (left chevron; the word "Dashboard" from md), a divider, the chart's own toolbar in the middle (this part scrolls sideways on narrow screens), a divider, and at the right `<AccountControls variant="toolbar" />`. Below it, the drawing rail at the left and the chart area.
- **`/playground`** (`Playground`): its own 48px header on a faint card background. Left: a sidebar toggle button (menu icon), a 24px logo and the lowercase word "openalgo". Centre: request tabs, scrolling sideways. Right: a REST API / WebSocket segmented switch, mode badge, mode switch, theme toggle, a "Dashboard" ghost link with a home icon, and the profile avatar. No broker badge.
- **`/flow/editor/:id`** (`FlowEditor`): its own 48px header. Left: 24px logo and "openalgo". Centre: the muted text "Flow Editor". Right: mode badge, mode switch, theme toggle, "Dashboard" ghost link, profile avatar. No broker badge.
- **`/historify`** (`Historify`): its own taller header, one row from sm and stacked into rows (title, stat chips, controls) below sm. Left: a database icon, the title "Historify" and, from sm, the subtitle "Historical Data Management". Then three small stat chips (database size in MB, record count, symbol count). Right: broker badge (upper-cased here), mode badge (here it carries the mode icon and is itself clickable), mode switch, theme toggle, a "Charts" outline button, a "Dashboard" outline button (both show their label from sm), and the profile avatar. Below the header, a tab row that scrolls sideways on phones.

Playground, the Flow editor and Historify each carry a hand-written copy of the account controls rather than using `AccountControls`. They behave the same (same store actions, same toasts, same logout dialog, same filtered profile menu plus Docs and Logout) but differ in small ways: the mode badge switches between its short and long wording at sm (640px) rather than 2xl, and the broker badge is missing in two of them. The avatar's accessible label is "Open profile menu" there and "Open user menu" in `AccountControls`.

### 3d. Account controls (`components/layout/AccountControls.tsx`)

One component, two placements: `variant="navbar"` in the navbar, `variant="toolbar"` at the end of the chart terminal's toolbar band. The variant changes sizes only. Left to right:

**1. Broker badge.** An outline pill showing `user.broker` exactly as stored. Rendered only when a broker is set, and hidden below lg (1024px) in both variants. Not interactive. Navbar: 12px text. Toolbar: 24px high, 11px medium muted text.

**2. Mode badge.** Not interactive.

- Live: the default (filled `primary`) badge. Text "Live", or "Live Mode" on wide screens.
- Analyze: a purple fill (`bg-purple-500`, hover `bg-purple-600`) with white text. Text "Analyze", or "Analyze Mode" on wide screens.
- The long wording appears from 1536px in the navbar and from 1800px in the toolbar.

**3. Mode switch.** A ghost icon button (32px in the navbar, 28px in the toolbar).

- Icon in Live: a lightning bolt (lucide Zap). Tooltip and accessible name "Switch to Analyze mode".
- Icon in Analyze: a bar chart (lucide BarChart3). Tooltip and accessible name "Switch to Live mode".
- While the request is in flight the icon is replaced by a small spinning ring and the button is disabled.
- On click it calls `toggleAppMode()` in the theme store, which fetches a CSRF token and POSTs to `/auth/analyzer-toggle`. On success: a success toast "Switched to Live mode" or "Switched to Analyze mode"; when the new mode is Analyze, two seconds later a warning toast "Analyzer (Sandbox) mode is for testing purposes only" that stays for ten seconds. On failure: an error toast with the server's message, or "Failed to toggle mode".
- The palette changes with the mode: the store adds the class `analyzer` to the `<html>` element and removes `dark`; going back to Live it removes `analyzer` and restores the saved light or dark choice.

**4. Theme toggle.** A ghost icon button, same sizes.

- Shows a sun when the saved theme is light and a moon when it is dark (the icon names the current theme; the tooltip names the action: "Switch to dark mode" or "Switch to light mode").
- In Live it flips light and dark (`toggleMode()`, which toggles the `dark` class on `<html>`).
- In Analyze it is **disabled**. Analyze has one palette and no light variant. The icon still reflects the saved Live choice.

**5. Profile avatar.** A filled `primary` circle (32px navbar, 28px toolbar with a 2px left margin) with the first letter of the username in capitals, or "O". In Analyze the circle is violet because `primary` is. It opens the profile menu of section 2d: a 224px dropdown aligned to the avatar's right edge.

Logout runs through `LogoutConfirmDialog`. On confirm: `authApi.logout()`, clear the auth store, navigate to `/login`, toast "Logged out successfully". If the request fails it still clears the store and goes to `/login`, without the toast.

**What the three looks are, as the tokens define them** (`frontend/src/index.css`, base layer):

- Live light: white background, near-black text, near-black `primary`, light grey borders.
- Live dark: near-black background, near-white text, near-white `primary`.
- Analyze: a dark purple background (`oklch(0.16 0.02 280)`), slightly lighter purple cards, a violet `primary` (`oklch(0.7 0.2 280)`), purple-grey borders. It is applied instead of the dark theme, never together with it, and the Tailwind `dark:` variant is defined to match both `.dark` and `.analyzer`.
- Live also has an accent-colour setting (`data-theme` on `<html>`, set from the Profile page; CSS overrides exist for green, blue, violet, orange, slate, gray and neutral, with zinc as the default). It is ignored in Analyze.
- `index.css` also defines a `.sandbox` amber palette. The theme store only ever removes that class and never adds it, so it is not in use.

The app mode and the light or dark choice are persisted in local storage under `openalgo-theme` and re-applied on load, deliberately including after logout, so the public and login pages can appear in the Analyze palette if that was the last mode. `AuthSync` re-reads the real mode from `/auth/analyzer-mode` once a broker session is found.

### 3e. Global banners, badges and overlays

- **Update badge** (`components/layout/UpdateBadge.tsx`), in the navbar just left of the account controls. Shown only when the server reports a newer release and the trader has not dismissed that version. It is an outline small button with an up-arrow-in-circle icon; the label is "Update" below md, nothing from md to 1535px, and "v{version} available" from 1536px. Clicking opens a popover aligned to its right edge, 320px wide (384px from sm), at most 512px or the viewport height minus 80px, scrolling inside. Top to bottom: a small heading "OpenAlgo {version} is available"; a muted line with the release name, its publication date and "This install runs {current}"; a "What is new" bullet list; a "How to update ({install type})" numbered list where each step can carry a monospace command block; then a row with two text links (Release notes, Upgrade guide) and a ghost "Not now" button at the right. "Not now" stores the version in local storage (`oa-update-dismissed-version`) and hides the badge until a newer version appears. The check runs hourly. The chart terminal does not show this badge (it renders `AccountControls` only).
- **No sandbox or session banner exists in the shell.** Analyze mode is signalled by the purple mode badge, the whole-app palette change and the toasts on switching. The session count appears only as the footer badge. A broker-token-expired state is handled inside the Dashboard page body ("Broker Session Expired" with a Reconnect Broker button), not as a shell banner.
- **ChatGPT sign-in banner** (`components/agent/ChatGptSignInAgainBanner.tsx`): an amber full-width strip under the navbar, on `/agent`, `/agent/c/:id` and `/agent/inbox` only, dismissible. Only its first 40 lines were read.
- **Toasts** (`app/providers.tsx`, `components/ui/sonner.tsx`): sonner, mounted once for the whole app. Defaults from `stores/alertStore.ts`: top-right, three visible at once, three seconds, with a close button and rich colours; position, count and duration are user settings. The toaster is offset 64px from the screen edge (the navbar is 56px high). Icons: check-circle for success, info, warning triangle, octagon-x for error, spinner for loading. Toast colours follow the popover tokens.
- **Startup spinner** (`AuthSync`): while `/auth/session-status` is being read on first load, the whole screen is a single centred 32px spinning ring.
- **Route loading** (`PageLoader`): a centred 32px spinner with "Loading..." under it, full viewport height.
- **Crash screen** (`components/ErrorBoundary.tsx`): centred, max 448px: "Something went wrong", the error message, a line pointing to Diagnostics, and a Reload button. A stale-bundle error shows "Loading new version..." briefly and reloads by itself.
- **Forced logout**: the `force_logout` Socket.IO event (in `hooks/useSocket.ts`) navigates to `/login`. Behaviour only; no shell element.

### 3f. Public and sign-in pages

None of these use `Layout`. `Layout.tsx` exports a `PublicLayout` (a full-height background wrapper with an outlet) but `App.tsx` never uses it. There is no app navbar, no bottom bar and no account controls on any of them.

- **Home (`/`) and Faq (`/faq`)** share a hand-built public header, duplicated in both files: a sticky 64px bar with a bottom border and a translucent background, inner row in the centred container. Left: below lg a hamburger opening a 320px left sheet (logo and wordmark, then rows: Home, FAQ, a filled Download row, Varsity on Home only, Community, Roadmap, Docs); then the logo, with the word "OpenAlgo" in bold from sm. Centre, from lg: ghost text buttons. Home has Home, FAQ, Varsity, Community, Roadmap, Docs; Faq has Home, FAQ, Community, Roadmap, Docs. Right: a filled small "Download" button and a light or dark toggle. The toggle is not disabled in Analyze, but the store ignores it there. Below the header: full-width sections, each in the centred container with 16px side padding; then the shared Footer at every width.
- **Login (`/login`) and Setup (`/setup`)**: no header or footer. Vertically centred content in a container capped at 1152px, two columns from lg with the text at the left. Login: welcome text at the left, a form card (max 448px, 80px logo on top) at the right; below lg they stack with the form card first. Setup: a two-column grid, intro text at the left; below lg one column with the text first (the right column was not read).
- **Reset password, Device approval, broker TOTP, Samco auth**: a single centred card (448 to 512px wide) on the page background, nothing else. Device approval aligns to the top on phones.
- **Select Broker (`/broker`)**: a page-level header row inside a 1152px column: title "Select Broker" and a welcome line at the left; at the right an outline "Broker Configuration" button, a ghost "Documentation" link and a text "Sign out" control (`BrokerAuthSignOut`, which opens the same logout confirmation as the navbar). The row stacks below md. Then a search box and the broker cards.
- **Broker Configuration (`/broker/config`)**: a 672px column: a "Back to Select Broker" text link, the title and a description, then the form.
- **Download (`/download`)**: a bare 896px column, centred title and intro, a row of jump buttons, then cards. No header and no way back except the browser.
- **Server error, Rate limited, Not found**: centred column, max 448px: an illustration (`/images/yoga.png`, 256px), a large heading, a sentence, buttons to Home and Login, a divider and secondary links.

---

## 4. Breakpoints the shell uses

Tailwind v4 defaults; `index.css` defines no custom breakpoints and no custom `container`.

| Name | Min width | What changes in the shell |
|------|-----------|---------------------------|
| (base) | 0 | Phone shell: hamburger, logo image only, no tabs, bottom bar, no footer, main has 96px bottom padding, update badge reads "Update" |
| sm | 640px | The word "OpenAlgo" appears beside the navbar logo (and the public header logo). Update popover widens from 320 to 384px. Container cap 640px |
| md | 768px | Hamburger and bottom bar go; the tab row appears with three tabs and More; footer appears and its text line becomes one row with pipe separators; main bottom padding drops to 24px; update badge loses its label. Container cap 768px. On `/trading` the Dashboard link gains its label |
| lg | 1024px | Tradebook, Trading and Agent join the bar (six tabs and More); the broker badge appears (both variants). Container cap 1024px. The public header swaps its hamburger for the link row |
| xl | 1280px | Platforms, Strategies, Logs and Tools join the bar; More disappears; tab padding grows from 10 to 12px. Container cap 1280px |
| 2xl | 1536px | Mode badge reads "Live Mode" or "Analyze Mode"; update badge reads "v{version} available"; right-cluster gap grows from 4 to 8px. Container cap 1536px |
| custom | 1800px | Toolbar variant only (`/trading`): the mode badge switches to its long wording |

Breakpoints read in script rather than CSS:

- `Navbar.tsx` runs two media queries, `(min-width: 64rem)` and `(min-width: 80rem)`, to work out which items the More menu lists, so it never duplicates a tab that is showing.
- `hooks/use-mobile.ts` defines a 768px phone threshold. Its users are the unused `sidebar.tsx` and `pages/agent/AgentChat.tsx`.

In device terms: a phone (below 768px) gets the hamburger and the bottom bar; a tablet in portrait (768 to 1023px) gets three tabs and More; a tablet in landscape or a small laptop (1024 to 1279px) gets six tabs and More; a desktop (1280px and up) gets all ten.

---

## 5. Things a designer should know before redrawing the shell

1. **Three structurally different chromes exist today.** The standard navbar shell (`Layout`), the same navbar at full width (`<Navbar fluid />` on the agent and Historify charts pages), and four pages with no app navbar at all (`/trading`, `/playground`, `/historify`, `/flow/editor/:id`), three of which re-implement the account controls by hand. A redesign that changes the account controls has four places to change, not one.
2. **The header is crowded and the fit is tested.** Ten destinations, an update badge and five account controls share one row, held together by the `collapseBelow` rule and an end-to-end test at sixteen widths.
3. **The profile menu is the overflow for everything else.** Sixteen destinations sit in one flat, unsorted dropdown (settings, data tools, terminals, strategy hosts and admin side by side), repeated as "Quick Access" in the phone sheet.
4. **Many pages are two or three clicks deep with no shell-level wayfinding.** There are no breadcrumbs in the shell and the current-tab highlight is exact-match, so sub-pages show no location in the navbar. About 50 routes have no menu entry and are reached only from a hub page (Platforms, Logs, Admin, Alerts, Sandbox) or from a button inside another page (section 2h).
5. **Phones lose the shell on full-width pages.** No bottom bar under `FullWidthLayout`; `/trading`, `/playground`, `/historify` and the Flow editor have no hamburger either, only a Dashboard link and the avatar menu.
6. **Analyze is a third palette, not a dark-mode variant,** and the light or dark toggle is disabled while it is on. The mode badge colour is hard-coded purple (`bg-purple-500`) in four files rather than taken from a token.
7. **Fixed behaviour the skin must keep:** the mode switch's request and its two toasts, the logout confirmation, the capability filtering of Holdings and Leverage, the pre-broker access to `/profile` and `/devices`, the redirects in `Layout` and `FullWidthLayout`, the update check and its dismissal key, and the `data-testid="navbar-row"` hook the fit test reads.
8. **Three words name the second mode on shell surfaces today.** The badge and the switch say "Analyze" ("Analyze Mode", "Switch to Analyze mode"); the warning toast says "Analyzer (Sandbox) mode is for testing purposes only"; the profile menu and the Logs hub say "Sandbox" ("Sandbox", "Sandbox Logs"). Copy is not changed by a reskin; noted so the drawings use the word each surface already uses.
9. **The light or dark toggle shows opposite icons in two places.** `AccountControls` shows a sun while the theme is light and a moon while it is dark. The public header on Home and Faq shows a moon while light and a sun while dark.
10. **Page titles.** `hooks/usePageTitle.ts` sets the browser tab title from a hand-kept map. Several routes are missing from it and show plain "OpenAlgo" (among them `/trading`, `/agent`, `/scalping`, `/alerts`, `/devices`, `/arbitrage`, `/sector-rotation`, the backtesters and three admin pages). Not visual, but relevant if the new shell prints a page title from the same source.
