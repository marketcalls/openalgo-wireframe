# Brief: Chartink and platforms (Platforms, TradingView, GoCharting, Chartink)

Design brief for the "Chartink and platforms" family of the v3 redesign: seven routes in the Automate area, reached from the rail item Platforms. A designer draws desktop boards from this brief in Paper, then tablet and phone. Written 17 Dec 2026 from the source, the recon, the registry and the trader docs; nothing was run.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 9, 7.1, 7.2), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-strategies-agent.md` (Chartink section and the Layout notes), `recon/pages-public-account.md` sections 18 to 20 and the shared patterns, `recon/shell-and-routes.md` rows 23, 24, 32, 75 to 78, `recon/behaviour-contracts.md` (navigation and alert settings), the docs `trading-platform/chartink.md`, `new-features/chartink-integration.md`, `trading-platform/tradingview.md`, `trading-platform/gocharting.md`, `crypto/exchanges/delta-exchange.md`, and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Renders |
| --- | --- | --- |
| /platforms | `pages/Platforms.tsx` (93 lines) | `ui/card`, `ui/alert`, `ui/button`, router `Link` |
| /tradingview | `pages/TradingView.tsx` (473 lines) | `ui/card`, `ui/alert`, `ui/input`, `ui/select`, `ui/tabs`, `ui/json-editor.tsx` (CodeMirror), `hooks/useSupportedExchanges.ts`, `lib/jsonReply` |
| /gocharting | `pages/GoCharting.tsx` (457 lines) | the same set without `ui/tabs` |
| /chartink | `pages/chartink/ChartinkIndex.tsx` (295 lines) | `ui/card`, `ui/alert`, `ui/badge`, `ui/skeleton`, `api/chartink.ts` |
| /chartink/new | `pages/chartink/NewChartinkStrategy.tsx` (240 lines) | `ui/card`, `ui/alert`, `ui/input`, `ui/label`, `ui/select` |
| /chartink/:strategyId | `pages/chartink/ViewChartinkStrategy.tsx` (438 lines) | `ui/card`, `ui/alert`, `ui/badge`, `ui/dialog`, `ui/separator`, `ui/skeleton`, `ui/table` |
| /chartink/:strategyId/configure | `pages/chartink/ConfigureChartinkSymbols.tsx` (546 lines) | `ui/card`, `ui/command`, `ui/popover`, `ui/dialog`, `ui/select`, `ui/tabs`, `ui/textarea`, `ui/table`, `ui/skeleton` |

Shared by all seven: `components/layout/Layout.tsx` (frame), `utils/toast.ts` and `components/ui/sonner.tsx` (toasts), `hooks/usePageTitle.ts` (browser tab titles). Chartink also: `types/chartink.ts` (`CHARTINK_EXCHANGES` NSE, BSE at `:52`; `CHARTINK_PRODUCTS` MIS, CNC at `:56`), `api/chartink.ts`, and the server `openalgo/blueprints/chartink.py`.

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- All seven routes sit in `<Route element={<Layout />}>` (`App.tsx:204-295`). `Layout.tsx:35` wraps each page in `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6">`: a centred column, 1248 of content at 1440 with 96 empty each side, Navbar 56 above, Footer below (hidden under 768), `MobileBottomNav` under 768.
- The four Chartink pages wrap themselves in a second `container mx-auto py-6` (`ChartinkIndex.tsx:110`, `ViewChartinkStrategy.tsx:185`, `ConfigureChartinkSymbols.tsx:251`, `NewChartinkStrategy.tsx:101`), so they get 48 of top padding instead of 24. New strategy is also capped at `max-w-2xl` (672 wide, 288 empty each side inside the 1248 column).
- TradingView and GoCharting add `container mx-auto py-6 px-4 max-w-6xl` (`TradingView.tsx:229`, `GoCharting.tsx:208`): 1120 of content at 1440, 160 empty each side.
- Navigation: only `/platforms` is in the nav ("Platforms", Layers icon, `config/navigation.ts:52`; it moves into the navbar's More menu below 1280 and into the phone sheet below 768). TradingView, GoCharting and Chartink are reached only from the Platforms tiles. The active rule is an exact match (`navigation.ts:105-107`), so on /tradingview, /gocharting and every /chartink route no nav item is lit.
- Browser tab titles (`hooks/usePageTitle.ts:21-23`, `:51-52`, `:86-87`): "Platforms", "TradingView", "GoCharting", "Chartink Strategies", "New Chartink Strategy", "View Chartink Strategy", "Configure Chartink", each followed by " | OpenAlgo".
- Toasts: sonner, top right by default, offset 64 (`components/ui/sonner.tsx:18`), count, duration and position from the trader's alert settings. Every toast here passes a category the trader can switch off in Profile, Alerts: `chartink` ("Chartink strategy operations", 26 toasts, `stores/alertStore.ts:24`), `clipboard`, or `system`.
- None of the seven pages listens to the Socket.IO feed or branches on Live or Analyze. Webhook orders that Chartink, TradingView or GoCharting send later appear as the global order toasts on whatever page is open; that is not part of these pages.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Panel padding 16 on desktop, 12 on tablet and phone. Controls 36 on these calm form pages at desktop and tablet (they are settling pages, spec 3.3), 44 for every touch target below 768. Table rows 36 (52 where a cell has two lines), 44 on phone lists.

**Shell.** Rail key `platforms` on all seven routes (Rail Ca25 lists Platforms under Automate). The library `AppShell` (Ca39) has no `broker` or `initial` prop, so it cannot show `deltaexchange` on the crypto boards or the initial "T" for the user "trader". Build one family frame, `PlatformsShell` (local, section 0.4), on the same pattern as `BooksShell` (Ca6A): Rail Ca25, a local copy of the TopBar Ca2I layout (title block with breadcrumb, Jump to field with Ctrl K, `AccountControls` Ca1Y with `broker` and `initial`), `StatusStrip` Ca2K with `broker`, the fold line and an overlay layer. Phone goes through `AppShell` (Ca39, device phone) with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33, `current: 'menu'`, because Platforms is not one of the five); the phone avatar keeps the library default, a known gap.

**Top bar titles and breadcrumbs.** The title is each page's own heading, verbatim. Breadcrumbs are the parent pages in text3 (spec 5).

| Route | Top bar title (desktop, tablet) | Breadcrumb | Phone top bar title |
| --- | --- | --- | --- |
| /platforms | Trading Platforms | (none) | Platforms |
| /tradingview | TradingView Configuration | Platforms | TradingView |
| /gocharting | GoCharting Configuration | Platforms | GoCharting |
| /chartink | Chartink Strategies | Platforms | Chartink Strategies |
| /chartink/new | Create Chartink Strategy | Platforms / Chartink Strategies | New Chartink Strategy |
| /chartink/:id | the strategy name, e.g. chartink_rsi_oversold (truncates at the title block) | Platforms / Chartink Strategies | View Chartink Strategy |
| /chartink/:id/configure | Configure Symbols | Chartink Strategies / chartink_rsi_oversold | Configure Chartink |

The phone top bar has about 214 px for its title, too little for "TradingView Configuration", so it shows the page's existing browser tab title (`usePageTitle.ts`), and the phone body's first band carries the full heading at 18 / 600 so no copy is lost.

### 0.3 Rules that hold on every page of the family

1. **Behaviour stays.** Fetch on mount and on Refresh; JSON regenerates on every form change; symbol search debounced 300 ms from 2 characters; copy buttons flip to a check for 2 seconds; every toast keeps its text, tone and category; the View page redirects to /chartink when the strategy fails to load; the Configure page renders nothing when it fails. The mapping delete on the View page has no confirmation (`ViewChartinkStrategy.tsx:151-164`, `:398-406`) while Configure has one: keep both as they are.
2. **Words.** Copy every label in the inventories verbatim. Source punctuation stays, including "•" and "→" inside sentences ("Chartink • Created ...", '"BUY - RSI Oversold Stocks" → triggers BUY orders'). The only word changes are the Approved product plain words on the TradingView and GoCharting Product Type options (section 2.4).
3. **Numbers and codes.** Symbols, exchange and product codes, times, webhook IDs, URLs and JSON are mono. Quantities right-aligned mono. Exchange and product tags neutral. Times are drawn in 24-hour form as the source stores them ("09:15"); the native time picker shows the browser's own format.
4. **Colour.** No hue on platform tiles, status bars or keyword badges. Side colours only where a code is a side: BUY and COVER in the buy tone, SELL and SHORT in the sell tone (they become BUY and SELL orders, docs `new-features/chartink-integration.md` table). Active strategy: profit dot; Inactive: text3 dot. Destructive actions (Delete, Remove Symbol, row delete) in loss. The localhost warning is the loss tone. Accent only on the current thing (rail item, selected tab or segment underline, focus ring).
5. **One primary per section.** Listed per page in the layouts below. The source uses the filled default variant on many buttons; v3 keeps one ink primary per section and moves the rest to secondary or outline.
6. **Nothing hover-only.** Today the Platforms arrow appears on hover only (`Platforms.tsx:60`); in v3 it is always visible. Row actions stay visible. Truncated URLs keep their native hover title but must also be copyable by tap.
7. **Secrets.** The generated JSON embeds the trader's real API key in clear (`TradingView.tsx:187`, `:200`; `GoCharting.tsx:180`), and the Chartink webhook ID selects a strategy without any key (docs: "Keep the generated webhook URL private"). Boards use the fake key `0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef` (64 characters, the real key's shape) and invented webhook IDs (section 8). Never draw a real key, host or IP.

### 0.4 Library components and what is drawn locally

Library (import by id, never edit): Rail Ca25, AccountControls Ca1Y, StatusStrip Ca2K, AppShell Ca39 (phone), PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34 (only if a board opens the menu), SectionPanel Ca29, DataTable Ca2Z, StatStrip Ca30, Button CaS, IconButton Ca1D, Input Ca1E, Textarea Ca1F, SelectTrigger Ca1G, Menu Ca1H, Segmented Ca1I, Tabs Ca1J, Field Ca1O, Tag CaT, StatusPill CaV, Toast Ca13, InlineAlert Ca14, Dialog Ca15, Popover Ca16, EmptyState Ca17, Skeleton Ca10, Spinner CaZ, PhoneListRow Ca52, Icon CaB.

App icon names (CaB) for this family: `layers`, `chart-column` (source BarChart3), `chart-line` (source LineChart), `lightbulb`, `arrow-right`, `arrow-left`, `copy`, `check`, `refresh-cw`, `plus`, `settings`, `eye`, `webhook`, `zap`, `clock`, `triangle-alert`, `info`, `power`, `trash-2`, `search`, `upload`, `file-text`, `book-open`, `external-link`, `download`.

Local components (this family's lane), each a pure function with `theme`:

| Local component | What it is | Why local |
| --- | --- | --- |
| `PlatformsShell` | Family frame: `device` ('desktop' 1440, 'tablet-landscape' 1024 x 768, 'tablet-portrait' 768 x 1024, 'phone'), `current` ('platforms'), `title`, `breadcrumb`, `phoneTitle`, `broker` ('zerodha' or 'deltaexchange'), `initial` ('T'), `fold` (900 / 768 / 1024 / 844, null hides), `overlay` slot, `children`. Desktop and tablet compose Rail Ca25 (240 or 56), a local top bar with AccountControls Ca1Y, StatusStrip Ca2K; phone wraps AppShell Ca39. | AppShell has no broker or initial prop and no 1024 tablet |
| `PageBand` | 56 band on surface with a bottom hairline (`c.rule`), padding 0 16 (12 on tablet): optional back link (Button CaS ghost 32, `arrow-left`), optional 1 x 18 divider, optional status (StatusPill CaV `plate`), description in 14 text2 (truncates on one line at desktop, wraps on phone), actions slot at the right. Phone: back link as its own 44 row, then heading 18 / 600, description, then a row of 44 actions. | PageHeader Ca2S repeats the title the top bar already shows and has no back link |
| `CodeField` | Read-only value box: raised fill, 1px edge, radius 6, mono 14 (12 on phone), padding 8 12, `wrap` false truncates with an ellipsis (TradingView, GoCharting), `wrap` true breaks anywhere (Chartink View); a copy control slot at the right. | Input Ca1E cannot wrap and has no trailing button slot |
| `JsonPane` | Read-only JSON viewer that fills a panel body edge to edge: a 40 wide gutter on raised with a right 1px line, line numbers mono 12 text3 right-aligned; code mono 12 / 20 (source size), 12 top and bottom padding, 12 left; keys text2, string values text, braces, colons and commas text3; selection accentSoft; empty state text centred 14 text2. No syntax hues: green would read as profit and red as loss (spec 1, "Colour is money"). | No code viewer in the library; ScriptPanel Ca3Z is terminal-only |
| `CopyChip` | 24 high outline button (1px edge, radius 4), `copy` glyph 12 then mono 12 label; copied state swaps the glyph for `check` in profit for 2 s. | Button CaS labels are sans; the webhook ID is a code |
| `PlatformTile` | Link tile for the Platforms hub. `variant` tile (desktop and tablet landscape: 40 icon square on raised with 1px line and radius 6, Icon 20 in text; `arrow-right` 16 text3 at the top right; title 18 / 600; description 14 text2; footer 12 text3) or row (tablet portrait and phone: icon square, title and description, arrow at the right, 44 minimum). Hover: raised ground and the arrow in text. | Page specific |
| `StrategyTable` | The Chartink strategies table on DataTable Ca2Z anatomy (32 header of micro labels on raised, 52 rows, grid separators, hover raised): a two-line name cell, StatusPill, Tag, mono hours, CopyChip and two 24 buttons. | DataTable cells are one line and its action labels are sans |
| `StrategyRow` | The same strategy as a stacked row for tablet portrait and phone (layout in 4.6). | Page specific |
| `KeywordReference` | The four keyword cells (side Tag + caption) tiled on hairlines, and the example names block. | Page specific |
| `SymbolResults` | Two result lists. `autocomplete` (TradingView, GoCharting): overlay ground, 1px line, radius 8, shadow, max 256 high, rows 52: symbol mono 14 / 500, name 12 text2 under it, neutral exchange Tag (mono) at the right; 10 rows at most. `command` (Chartink Configure): Popover Ca16 300 wide, padding 0: Input Ca1E kind search 32 at the top with "Search symbols...", then rows 44: symbol mono 14 / 500 over "{name} • {exchange}" 12 text2; the empty line in the list ("Searching..." or "No symbols found."). | Menu Ca1H rows are one line |

---

## 1. /platforms (`pages/Platforms.tsx`)

### 1.1 Who comes here and what for

A trader who wants an outside charting tool to place orders through OpenAlgo opens Platforms and picks the tool to set up: TradingView (Pine Script alerts), GoCharting (webhook alerts, Premium plan) or Chartink (screener alerts). The docs send every setup through it: "Open Trading Platforms from the navigation menu (`/platforms`) and click the ... card" (`trading-platform/tradingview.md`, `chartink.md`, `gocharting.md`). It is a hub; nothing is edited here.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | All three platform tiles; Getting Started with View Documentation | nothing needs to |
| 1024 x 768 | All three tiles; Getting Started | nothing needs to |
| 390 x 844 | Description; the three platform rows; Getting Started | nothing needs to (it all fits) |

### 1.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Page title | `Platforms.tsx:36-39` | "Trading Platforms", Layers icon before it |
| Description | `:40-42` | "Connect your favorite charting platforms with OpenAlgo for automated trading" |
| Header actions | none | |
| Tile 1 | `:9-15` | Title "TradingView"; description "Advanced charting with Pine Script alerts and webhook integration"; link /tradingview; icon BarChart3 on a solid blue square (`bg-blue-500`) |
| Tile 2 | `:16-22` | "GoCharting"; "Professional HTML5 charting optimized for Indian markets"; /gocharting; LineChart on cyan |
| Tile 3 | `:23-29` | "Chartink"; "Custom stock screeners with technical scan automation"; /chartink; Lightbulb on orange |
| Tile footer | `:65-67` | "Click to configure {title}" (e.g. "Click to configure TradingView") |
| Tile hover | `:49`, `:58-60` | shadow, title turns primary, an ArrowRight fades in after the title |
| Getting Started | `:75-90` | Lightbulb icon; title "Getting Started" (bold); text "Each platform requires webhook configuration. Click on a platform to generate your webhook URLs and JSON payloads. Make sure you have set up your API key before configuring webhooks."; outline small button "View Documentation" opening https://docs.openalgo.in in a new tab |

Fields, tables, tabs, filters, dialogs, toasts, loading, empty and error states: none. Live updates: none.

### 1.4 Markets

No branch on the market: the same three tiles for every broker. Under a crypto broker the Chartink tile still shows, and the GoCharting description still says "optimized for Indian markets" (it describes GoCharting; keep it). No crypto row.

### 1.5 Today's layout and what is wrong for a trader

- `py-6 space-y-6` with no container of its own (`:33`), inside Layout's 1248 column. Tiles `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` (`:46`): 1 column below 768, 2 + 1 from 768 to 1023, 3 across from 1024. Getting Started `flex-col sm:flex-row` (`:78`).
- Problems: the coloured icon squares (blue, cyan, orange) are decoration that the spec reserves for money; the "go" arrow only appears on hover, invisible on touch; on tablets the 2 + 1 grid leaves a hole; the page is mostly empty margin at 1440.

### 1.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), `PlatformsShell` desktop, title "Trading Platforms":

1. `PageBand`: description at the left. No actions (the page has none in its header).
2. Platform tiles: three `PlatformTile` (tile) tiled on hairlines, 400 x 184 each: icons `chart-column`, `chart-line`, `lightbulb` in text on a raised square (no hue). Reason: one row reads as a choice of three; the monochrome square keeps colour for money.
3. Getting Started band, under the tiles, full width, 16 padding: `InlineAlert` (Ca14) tone neutral, title "Getting Started", the text, flexed to the left; `Button` (CaS) outline 32 "View Documentation" with `external-link` at its right on the same row. InlineAlert has no action slot, so the row is local; the button stays next to the text it belongs to.
4. The rest of the body stays empty surface. The page has no more content and must not invent any.

No primary on this page (none exists today).

Tablet landscape 1024 x 768 (body 968 x 692): same, tiles 322 wide; Getting Started text wraps to two lines, button at the right.

Tablet portrait 768 x 1024 (body 712 x 948): `PlatformTile` row variant, three rows of 88 (icon square, title 16 / 600, description 14 text2, footer 12 text3 under it, arrow at the right), then Getting Started with the button under the text.

Phone 390 x 844 (body 390 x 644): band (heading "Trading Platforms" 18 / 600, description wraps to two lines); three rows of about 104 (icon, title, description, footer, arrow; whole row is the 44+ target); Getting Started with "View Documentation" as a full-width outline 44 button. All fits above the fold.

### 1.7 Sample data

Static page: the three tiles as listed. Broker `zerodha`, user "trader", initial T. Crypto: not drawn.

---

## 2. /tradingview (`pages/TradingView.tsx`)

### 2.1 Who comes here and what for

A trader with a TradingView strategy or a price alert comes to build the two things TradingView's alert dialog needs: the webhook URL and the alert message (JSON). They choose Strategy Alert (Pine Script `strategy()`, posts to `placesmartorder` with TradingView placeholders) or Line Alert (fixed action and quantity, posts to `placeorder`), pick the symbol, exchange and product, then copy both (docs `trading-platform/tradingview.md`, "Alert modes", "Filling the form"). The API key is embedded automatically.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Localhost warning (when shown); mode switch; Symbol, Exchange, Product Type (and Action, Quantity in Line Alert); Webhook URL with Copy; Generated JSON with Copy; Generate JSON | Need Help (fits anyway) |
| 1024 x 768 | Same as 1440 | Need Help may fall just below on Line Alert with the warning shown |
| 390 x 844 | Description; Webhook URL with Copy; mode switch; Symbol; Exchange | Product Type, Action, Quantity, Generate JSON, Generated JSON with Copy, Need Help (one scroll, in that order) |

### 2.3 Inventory

Header and alerts

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Page title | `TradingView.tsx:232` | "TradingView Configuration" (centred today) |
| Description | `:233-235` | "Generate webhook configuration for TradingView strategy alerts" |
| Header actions | none | |
| Localhost warning | `:239-250` | only when the server reports `is_localhost`. Destructive alert, AlertTriangle icon, text: "**Webhook URL not accessible!** TradingView cannot send alerts to localhost. Use **ngrok**, **Cloudflare Tunnel**, **VS Code Dev Tunnel**, or a **custom domain** to expose your OpenAlgo instance to the internet. Update `HOST_SERVER` in your `.env` file with your external URL." (bold and code runs as marked) |

Webhook URL card (`:256-276`)

| Item | Source | Text |
| --- | --- | --- |
| Title | `:258` | "Webhook URL" (in the primary colour today) |
| Description | `:259` | "Use this URL in your TradingView alerts" |
| Value | `:262-265`, `:110-113` | `{host}/api/v1/placesmartorder` in Strategy Alert, `{host}/api/v1/placeorder` in Line Alert; mono, one line, truncates; native hover title is the full URL. `{host}` is the server's `host_server`, or this page's origin until it loads or when it fails (`:76-93`) |
| Copy | `:266-273` | secondary small button, copy icon, "Copy" |

Configuration card (`:279-410`), title "Configuration" (`:281`)

| Field | Source | Type, options, default, placeholder, helper |
| --- | --- | --- |
| Mode | `:285-290`, `:40` | two-option tabs used as a switch: "Strategy Alert" (default), "Line Alert" |
| Symbol | `:293-336`, `:41` | label "Symbol"; text input, placeholder "Search for symbol...", default "NHPC" ("BTCUSDFUT" for a crypto broker); autocomplete from 2 characters, 300 ms debounce (`:147-155`), up to 10 results filtered by the selected exchange (`:116-144`); a 16 spinner at the right while searching (`:307-311`); results list max 256 high: symbol (500), name (12 muted), exchange chip (primary fill); a click sets symbol and exchange (`:168-172`); a click outside closes it (`:158-166`) |
| Exchange | `:339-353`, `:42`, `:53-57` | label "Exchange"; select, placeholder "Select Exchange"; options the broker's trading exchanges without `_INDEX` codes (`hooks/useSupportedExchanges.ts:58-60`); default the first (`:84`). Zerodha: NSE, BSE, NFO, BFO, CDS, MCX, NCO. Delta Exchange: CRYPTO |
| Product Type | `:356-372`, `:30-34`, `:43` | label "Product Type"; select, no placeholder; options "MIS - Intraday", "NRML - Carry Forward", "CNC - Delivery"; default MIS (NRML for crypto). Hidden for a crypto broker |
| Action | `:378-388` | Line Alert only. Label "Action"; select "BUY" (default), "SELL" |
| Quantity | `:390-400`, `:45` | Line Alert only. Label "Quantity"; number, min 1, default "1", placeholder "Enter quantity" |
| Generate JSON | `:405-408` | full-width default (primary) button, refresh icon, "Generate JSON". The JSON already regenerates on every change (`:215-217`); this button forces it and is the only path that shows the validation toast |

Generated JSON card (`:416-442`)

| Item | Source | Text |
| --- | --- | --- |
| Title | `:419` | "Generated JSON" |
| Copy | `:420-428` | secondary small button "Copy", copy icon, disabled while there is no JSON |
| Body | `:432-439` | read-only CodeMirror JSON, 256 high, line numbers, wrapped lines, 12 px mono, hard-coded syntax colours (`components/ui/json-editor.tsx:37-48`), forced dark in Analyzer (`:117-119`) |
| Empty text | `:436-438` | 'Fill in the form and click "Generate JSON" to see the output' (only before the first render; see 2.5) |

Strategy Alert JSON (`:186-196`), key order exactly:

```
{
  "apikey": "<the trader's key, or YOUR_API_KEY>",
  "strategy": "TradingView Strategy",
  "symbol": "<symbol>",
  "exchange": "<exchange>",
  "action": "{{strategy.order.action}}",
  "product": "<product>",
  "pricetype": "MARKET",
  "quantity": "{{strategy.order.contracts}}",
  "position_size": "{{strategy.position_size}}"
}
```

Line Alert JSON (`:199-208`): `apikey`, `"strategy": "TradingView Line Alert"`, `symbol`, `exchange`, `action` (BUY or SELL), `product`, `"pricetype": "MARKET"`, `quantity` (the typed value as a string). Eleven and ten lines with the braces.

Need Help? card (`:445-468`): accent-tinted card; BookOpen icon and title "Need Help?"; text "Learn how to set up automated trading using TradingView webhooks with our step-by-step guide."; default (primary) button "View Documentation" with an ExternalLink icon, opening https://docs.openalgo.in/trading-platform/tradingview in a new tab.

Toasts

| Text | Tone, category | When | Source |
| --- | --- | --- | --- |
| "Webhook URL copied to clipboard" | success, clipboard | Copy on the URL | `:222` |
| "JSON copied to clipboard" | success, clipboard | Copy on the JSON | `:222` |
| "Copy failed - please copy manually" | error, clipboard | clipboard refused | `:224` |
| "Please select a symbol and exchange" | error, clipboard | Generate JSON with an empty symbol or exchange | `:177` |

Tables, filters, dialogs: none. Loading: the symbol spinner only. Error: a failed search silently shows no results (`:133-139`); a missing API key silently prints `YOUR_API_KEY` (`:96-104`, `:187`).

Live updates: the JSON and the webhook URL follow the form on every change; search results update 300 ms after typing stops.

### 2.4 Markets

The page branches on the market today: `const { tradingExchanges, defaultExchange, isCrypto } = useSupportedExchanges()` (`:37`; `isCrypto` is `broker_type === 'crypto'`, `hooks/useSupportedExchanges.ts:52`). The first assessment is **confirmed**. For a crypto broker (Delta Exchange):

| What | Indian broker | Crypto broker | Source |
| --- | --- | --- | --- |
| Symbol default | NHPC | BTCUSDFUT | `:41` |
| Product default | MIS | NRML (still sent in the JSON) | `:43` |
| Product Type field | shown | hidden ("Delta Exchange ignores it", comment `:355`) | `:356-372` |
| Exchange options | the broker's list (Zerodha: NSE, BSE, NFO, BFO, CDS, MCX, NCO) | CRYPTO only (Delta's `plugin.json` lists `["CRYPTO"]`) | `useSupportedExchanges.ts:58-60` |
| Autocomplete results | e.g. RELIANCE, "RELIANCE INDUSTRIES", NSE | e.g. BTCUSDFUT, "BTC", CRYPTO (Delta stores the underlying root as the name, `openalgo/broker/deltaexchange/database/master_contract_db.py:474-488`) | |
| JSON | `"exchange": "NSE"`, `"product": "MIS"` | `"exchange": "CRYPTO"`, `"product": "NRML"` | `:186-208` |

Unchanged: the "Quantity" label (a neutral word that holds in both markets, WORDS glossary "Qty"), its min 1 and default "1" (a whole contract for a perpetual), the webhook URL, every other label. No currency, grouping, session or time appears on this page.

Words (WORDS-BY-MARKET): the Product Type options are Indian product codes with plain words. The glossary marks "Product in plain words" Approved ("CNC · Delivery, MIS · Intraday, NRML · Overnight", finding 4), and spec 7.2 says to draw the approved word. Draw the options as "MIS · Intraday", "NRML · Overnight", "CNC · Delivery" (the value sent stays the code). This replaces the source's "MIS - Intraday", "NRML - Carry Forward", "CNC - Delivery" and is listed in section 11 for the owner. Codes (MIS, NRML, CNC, NSE, CRYPTO) stay mono.

Source subtlety (not drawn): the symbol and product defaults are read once at mount; if the broker capabilities load after the page mounts, a crypto trader sees NHPC with the exchange re-synced to CRYPTO (`:41-43` against `:53-57`). Capabilities load at login, so the boards draw the normal case.

Crypto row: yes, one row of three boards labelled "Crypto broker" (broker badge `deltaexchange`, no Product Type, CRYPTO, BTCUSDFUT, NRML in the JSON).

### 2.5 Today's layout and what is wrong for a trader

- `container mx-auto py-6 px-4 max-w-6xl` (`:229`): 1120 wide at 1440. Header centred, title 30 / bold, 32 margin under it (`:231`). Localhost alert full width (`:240`). Two columns from 1024 (`grid-cols-1 lg:grid-cols-2 gap-8`, `:252`); below 1024 one column in the order Webhook URL, Configuration, Generated JSON, Need Help. JSON box fixed at 256 (`:432`).
- Problems: about 120 px of centred header before any control; the two things the trader copies (URL and JSON) sit in different columns and cards, separated by the form; two primary buttons (Generate JSON and View Documentation) and a primary-coloured card title; "Generate JSON" looks like a required step although the JSON is already live, so traders press it and wonder what changed; the JSON is boxed at 256 with empty card space around it; the Need Help card is tinted like a highlight; on a phone the JSON and its Copy sit about 1,200 px down the page.
- The empty-JSON placeholder is practically never visible: the JSON is generated right after the first render, and clearing the symbol later keeps the last JSON because `generateJson(false)` returns without clearing it (`:174-180`). Draw it only on a state board, if at all.

### 2.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), `PlatformsShell` desktop, title "TradingView Configuration", breadcrumb "Platforms":

1. `PageBand`: description at the left; no actions.
2. Localhost warning (when shown): full-width band, 12 padding, `InlineAlert` (Ca14) tone loss, title "Webhook URL not accessible!" (the source's bold lead becomes the alert title) and the rest of the text with `ngrok`, `Cloudflare Tunnel`, `VS Code Dev Tunnel`, `custom domain` at 500 and `HOST_SERVER`, `.env` in mono. About 88 high.
3. Main row, two columns on a vertical hairline, filling the body to the status strip:
   - **Left, 456: inputs.** `SectionPanel` (Ca29) "Configuration", header 40, padding 16, `divide: right`. Body, 16 gap: `Segmented` (Ca1I) words, `stretch`, size 36, options "Strategy Alert", "Line Alert" (it switches what is produced, so a segmented control rather than content tabs); `Field` (Ca1O, labelStyle calm) "Symbol" with `Input` (Ca1E) kind search, mono, 36, placeholder "Search for symbol..." (the Spinner CaZ 16 replaces the search glyph while searching); `Field` "Exchange" with `SelectTrigger` (Ca1G) mono; `Field` "Product Type" with SelectTrigger (value "MIS · Intraday"); Line Alert adds `Field` "Action" (SelectTrigger mono, BUY or SELL) and `Field` "Quantity" (Input number 36, right-aligned mono); then `Button` secondary 36 `stretch` "Generate JSON" with `refresh-cw`. Height 400 (528 in Line Alert).
   - Under it in the same column: **Need Help?** band (16 padding, top hairline): `book-open` 16 and "Need Help?" 14 / 600, the paragraph in 14 text2, then `Button` outline 32 "View Documentation" with `external-link`. About 140.
   - **Right, 744: outputs.** `SectionPanel` "Webhook URL", meta "Use this URL in your TradingView alerts", padding 16: `CodeField` (wrap false) with `Button` secondary 36 "Copy" (`copy`) at its right. 108 high. Then `SectionPanel` "Generated JSON", header action `Button` **primary** 28 "Copy" (`copy`; disabled state when empty); body `JsonPane` filling the rest of the column (about 620 high, the JSON uses 244 of it).
   Reason: inputs left, the two outputs stacked right in the order TradingView's alert dialog asks for them (Webhook URL, then Message), so the trader copies top to bottom without hunting. Copy on the JSON is the page's one primary: copying the message is the last step of the job. Generate JSON becomes secondary because it only forces a refresh (docs: "the Generate JSON button forces a refresh").
4. Autocomplete: `SymbolResults` (autocomplete) under the Symbol input, the Symbol input's full width (424), up to 10 rows, overlay with shadow.
5. Toasts: `Toast` (Ca13) top right, 64 from the top of the viewport.

Tablet landscape 1024 x 768 (body 968 x 692): same two columns, left 400, right 568. JSON lines wrap (the `apikey` line wraps once). Need Help may drop below the fold in Line Alert with the warning shown.

Tablet portrait 768 x 1024 (body 712 x 948): one column on hairlines: Webhook URL panel (full width); Configuration panel with the Segmented full width and the fields in a 2-column grid (Symbol | Exchange; Product Type | Generate JSON aligned to the field bottom; Line Alert: Action | Quantity on a third row); Generated JSON panel (Copy primary in its header, JsonPane at content height, 244); Need Help band. About 870 tall: all above the fold.

Phone 390 x 844 (body 390 x 644), `AppShell` phone, top bar "TradingView":

1. `PageBand` phone: heading "TradingView Configuration" 18 / 600, description.
2. Localhost warning (when shown), 12 padding.
3. Webhook URL panel: `CodeField` (12 mono, truncates) flexing, with `Button` secondary 44 "Copy" (`copy`) at its right (the source's button has the word, so it keeps it).
4. Configuration panel: Segmented 44 stretch; fields one per row, controls 44; "Generate JSON" secondary 44 full width.
5. Generated JSON panel: header with "Copy" primary 44; JsonPane at content height, lines wrap.
6. Need Help: paragraph, "View Documentation" outline 44 full width.

Autocomplete on phone: the result list opens under the Symbol field, full width minus 24, rows 52.

### 2.7 Sample data

Host `https://algo.example.com`. Broker `zerodha`, user "trader", initial T.

Main board (Strategy Alert): Symbol RELIANCE, Exchange NSE, Product Type "MIS · Intraday". Webhook URL `https://algo.example.com/api/v1/placesmartorder`. JSON:

```
{
  "apikey": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "strategy": "TradingView Strategy",
  "symbol": "RELIANCE",
  "exchange": "NSE",
  "action": "{{strategy.order.action}}",
  "product": "MIS",
  "pricetype": "MARKET",
  "quantity": "{{strategy.order.contracts}}",
  "position_size": "{{strategy.position_size}}"
}
```

Line Alert state: RELIANCE, NSE, MIS, Action BUY, Quantity 250; URL `https://algo.example.com/api/v1/placeorder`; JSON with `"strategy": "TradingView Line Alert"`, `"action": "BUY"`, `"quantity": "250"`.

Autocomplete state, typed "RELI" (exchange NSE): RELIANCE / RELIANCE INDUSTRIES / NSE; RELINFRA / RELIANCE INFRASTRUCTURE / NSE; RELIGARE / RELIGARE ENTERPRISES / NSE.

Localhost state: warning shown; URL `http://127.0.0.1:5000/api/v1/placesmartorder`. No-key state: `"apikey": "YOUR_API_KEY"`.

Crypto row (broker `deltaexchange`): Symbol BTCUSDFUT, Exchange CRYPTO, no Product Type field; JSON `"symbol": "BTCUSDFUT"`, `"exchange": "CRYPTO"`, `"product": "NRML"`, the rest as the Strategy Alert above. Crypto autocomplete, typed "BTC": BTCUSDFUT / BTC / CRYPTO; BTC26DEC2698000CE / BTC / CRYPTO; BTC26DEC2698000PE / BTC / CRYPTO. Crypto Line Alert: BUY, Quantity 2.

---

## 3. /gocharting (`pages/GoCharting.tsx`)

### 3.1 Who comes here and what for

A GoCharting Premium user comes to build the webhook URL and the JSON for a GoCharting alert: pick the symbol, exchange, product, a fixed action and quantity, then copy both into GoCharting (docs `trading-platform/gocharting.md`, "Step 1"). The page also hands out a downloadable setup guide and states that webhook alerts need GoCharting's Premium plan.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Localhost warning (when shown); Symbol, Exchange, Product Type, Action, Quantity; Webhook URL with Copy; Generated JSON with Copy | Need Help with Premium Required, Download Guide, Online Docs (fits anyway) |
| 1024 x 768 | Same as 1440 | Need Help (falls partly below the fold) |
| 390 x 844 | Description; Webhook URL with Copy; Symbol; Exchange; Product Type | Action, Quantity, Generate JSON, Generated JSON with Copy, Need Help |

### 3.3 Inventory

The same page as /tradingview with these exact differences (everything not listed is identical in wording and behaviour, with GoCharting line numbers):

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Page title | `GoCharting.tsx:211` | "GoCharting Configuration" |
| Description | `:212-214` | "Generate webhook configuration for GoCharting strategy alerts" |
| Localhost warning | `:218-229` | "**Webhook URL not accessible!** GoCharting cannot send alerts to localhost. Use **ngrok**, **Cloudflare Tunnel**, **VS Code Dev Tunnel**, or a **custom domain** to expose your OpenAlgo instance to the internet. Update `HOST_SERVER` in your `.env` file with your external URL." |
| Webhook URL description | `:238` | "Use this URL in your GoCharting alerts" |
| Webhook URL value | `:107-109` | always `{host}/api/v1/placeorder` |
| Mode switch | none | no Strategy or Line tabs |
| Fields, in order | `:264-370` | Symbol (`:264-307`), Exchange (`:310-324`), Product Type (`:327-343`, hidden for crypto), Action (`:346-357`, always shown), Quantity (`:360-370`, always shown), Generate JSON (`:373-376`) with the same labels, options, defaults and placeholders as TradingView |
| Search failure | `:128-134` | a refused search throws and shows no results (TradingView reads the reply instead); no visible difference |
| JSON | `:179-188` | `apikey`, `"strategy": "GoCharting Alert"`, `symbol`, `exchange`, `action`, `product`, `"pricetype": "MARKET"`, `quantity`: ten lines |
| Need Help? text | `:421-424` | "Learn how to set up automated trading using GoCharting webhooks with our comprehensive step-by-step guide." |
| Premium notice | `:427-432` | blue info alert, Info icon: "**Premium Required:** Webhook alerts require GoCharting Premium Plan." |
| Help buttons | `:434-450` | outline small "Download Guide" (downloads `/docs/gocharting_webhook_setup.md`, which exists at `frontend/public/docs/`); default small "Online Docs" with ExternalLink, opening https://docs.openalgo.in/trading-platform/gocharting in a new tab |

Toasts: "Webhook URL copied to clipboard", "JSON copied to clipboard" (success, clipboard, `:201`); "Copy failed - please copy manually" (error, **system**, `:203`); "Please select a symbol and exchange" (error, **system**, `:174`).

### 3.4 Markets

Same branch as TradingView, confirmed: `isCrypto` (`:35`); Symbol default BTCUSDFUT (`:38`); product NRML (`:40`), still sent in the JSON; Product Type hidden (`:326-343`); Exchange options CRYPTO only. Action and Quantity unchanged. The Product Type options take the Approved plain words as on TradingView. Crypto row: yes.

### 3.5 Today's layout and what is wrong for a trader

Same frame as TradingView (`:208`, `:210`, `:231`). Extra: the Need Help card is the tallest block (paragraph, a blue alert and two buttons, one of them primary) and sits beside the JSON, so the help competes with the output; the Premium notice, which decides whether the page is useful at all, is buried in the help card.

### 3.6 Proposed v3 layout

Desktop 1440 x 900: as TradingView 2.6 without the Segmented. Left 456: Configuration panel (Symbol, Exchange, Product Type, Action, Quantity, Generate JSON secondary; about 508 high), then the Need Help band: `book-open` + "Need Help?", paragraph, `InlineAlert` (Ca14) tone info with title "Premium Required:" and text "Webhook alerts require GoCharting Premium Plan.", then `Button` outline 32 "Download Guide" (`download`) and `Button` outline 32 "Online Docs" (`external-link`). Right 744: Webhook URL panel and Generated JSON panel (Copy primary). The source's "Online Docs" is a default (primary) button; it becomes outline so the JSON Copy stays the one primary.

Tablet landscape 1024 x 768: two columns 400 and 568; the Need Help band starts around 580 and its buttons fall below the 692 fold. Accept it (help is the lowest priority).

Tablet portrait 768 x 1024: one column: Webhook URL; Configuration with fields in a 2-column grid (Symbol | Exchange; Product Type | Action; Quantity | Generate JSON); Generated JSON (content height 224); Need Help.

Phone 390 x 844: as TradingView 2.6 without the Segmented; the Premium notice sits inside Need Help; "Download Guide" and "Online Docs" stacked full width, 44 each.

### 3.7 Sample data

Main board: Symbol SBIN, Exchange NSE, Product Type "MIS · Intraday", Action SELL, Quantity 400. Webhook URL `https://algo.example.com/api/v1/placeorder`. JSON:

```
{
  "apikey": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "strategy": "GoCharting Alert",
  "symbol": "SBIN",
  "exchange": "NSE",
  "action": "SELL",
  "product": "MIS",
  "pricetype": "MARKET",
  "quantity": "400"
}
```

Crypto row (`deltaexchange`): ETHUSDFUT, CRYPTO, no Product Type, Action SELL, Quantity 5; JSON `"symbol": "ETHUSDFUT"`, `"exchange": "CRYPTO"`, `"action": "SELL"`, `"product": "NRML"`, `"quantity": "5"`.

---

## 4. /chartink (`pages/chartink/ChartinkIndex.tsx`)

### 4.1 Who comes here and what for

A trader who runs Chartink scanners comes to see their Chartink strategies, which are active, and to copy a strategy's webhook URL into a Chartink alert; from here they create a new strategy or open one to view it or configure its symbols (docs `trading-platform/chartink.md`, "Setting Up a Strategy"; `new-features/chartink-integration.md`). The page also reminds them that the scan's alert name must contain BUY, SELL, SHORT or COVER.

### 4.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | New Strategy, Refresh; localhost warning (when shown); the strategies with status, type, hours, webhook copy, Symbols and View (8 or more rows); the Chartink Webhook keyword line | Alert Keywords Reference (fits with up to about 5 strategies) |
| 1024 x 768 | New Strategy, Refresh; warning; the first 6 strategies with every column | Keyword line and reference |
| 390 x 844 | New Strategy, Refresh; the first two or three strategies with their webhook copy, Symbols and View | Warning text beyond its first lines, keyword line, Alert Keywords Reference |

### 4.3 Inventory

Header and alerts

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Page title | `ChartinkIndex.tsx:114` | "Chartink Strategies" |
| Description | `:115` | "Manage your Chartink webhook integrations" |
| Refresh | `:118-121` | outline small, RefreshCw icon, "Refresh"; refetches the list |
| New Strategy | `:122-125` | default (primary), Plus icon, "New Strategy"; goes to /chartink/new |
| Localhost warning | `:130-141` | only when `is_localhost`. Destructive alert, AlertTriangle icon; title "Webhook URL not accessible!"; text "Chartink cannot send alerts to localhost. Use **ngrok**, **Cloudflare Tunnel**, **VS Code Dev Tunnel**, or a **custom domain** to expose your OpenAlgo instance to the internet. Update `HOST_SERVER` in your `.env` file with your external URL." |
| Keyword alert | `:144-154` | Webhook icon; title "Chartink Webhook"; text "Receive alerts from Chartink screeners. Use these keywords in your alert name:" then code chips "BUY", "SELL", "SHORT", "COVER" separated by commas |

Strategy card (one per strategy, `:173-250`)

| Item | Source | Text and behaviour |
| --- | --- | --- |
| Status bar | `:176-180` | 4px bar on top: green when active, grey when not |
| Name | `:185` | the strategy name (stored with the `chartink_` prefix) |
| Caption | `:186` | "Chartink" |
| Status badge | `:188-190` | "Active" (default) or "Inactive" (secondary) |
| Type badge | `:197-199` | "Intraday" or "Positional" (outline) |
| Exchanges badge | `:200-202` | "NSE/BSE Only" (outline) |
| Hours | `:206-214` | intraday with a start time only: Clock icon, "{start_time} - {end_time} (SqOff: {squareoff_time})", e.g. "09:15 - 15:00 (SqOff: 15:15)" |
| Webhook copy | `:217-231` | full-width outline small button, mono 12: ".../{first 8 characters of the webhook id}..." with a Copy icon; after copying a green Check for 2 s (`:85-87`). Copies `{host}/chartink/webhook/{webhook_id}` (`:76-79`) |
| Symbols | `:235-240` | outline small, Settings icon, "Symbols"; goes to /chartink/:id/configure |
| View | `:241-246` | default (primary) small, Eye icon, "View"; goes to /chartink/:id |

Alert Keywords Reference card (`:255-292`)

| Item | Source | Text |
| --- | --- | --- |
| Title | `:257` | "Alert Keywords Reference" |
| Description | `:258-260` | "Include these keywords in your Chartink alert name to trigger orders" |
| Keywords | `:264-279` | "BUY" (green badge) "Open long position"; "SELL" (red) "Close long position"; "SHORT" (orange) "Open short position"; "COVER" (blue) "Close short position" |
| Examples | `:281-290` | bold "Example Alert Names:" then three lines: '• "BUY - RSI Oversold Stocks" → triggers BUY orders', '• "SELL Signal - Moving Average Cross" → triggers SELL orders', '• "SHORT - Bearish Breakout" → triggers SHORT orders' |

States

| State | Source | Exact text |
| --- | --- | --- |
| Loading | `:93-107` | skeletons: a title bar and a button, then three 192-high card blocks |
| Empty | `:157-170` | Zap icon 48; "No Chartink Strategies"; "Create your first Chartink strategy to receive screener alerts."; default button "Create Strategy" with Plus, to /chartink/new |
| Error | `:39-41` | toast only; the list stays empty, so the empty state shows under the toast |

Toasts: "Failed to load Chartink strategies" (error, chartink, `:40`); "Webhook URL copied to clipboard" (success, clipboard, `:86`); "Failed to copy URL" (error, clipboard, `:89`).

Tables, tabs, filters, dialogs: none. Live updates: none (fetch on mount and on Refresh).

### 4.4 Markets

No market branch. Chartink is cash-market only by design: NSE and BSE, MIS and CNC (`types/chartink.ts:51-57`, server `openalgo/blueprints/chartink.py:84` `VALID_EXCHANGES = ["NSE", "BSE"]`; docs "Chartink strategies are cash-market only"). Under a crypto broker the pages render unchanged, still read "NSE/BSE Only", and Configure's symbol search finds nothing (the master contract holds only CRYPTO rows and the page keeps NSE and BSE results only). No crypto row for any Chartink route. The default trading hours (09:15, 15:00, 15:15) are the NSE session in IST (docs table "all IST"); the page does not label the zone, so do not add one.

### 4.5 Today's layout and what is wrong for a trader

- Doubled container (`:110`); header `flex-col sm:flex-row` (`:112`); cards `grid gap-4 md:grid-cols-2 lg:grid-cols-3` (`:172`): 1 column below 768, 2 to 1023, 3 from 1024; keyword grid `grid-cols-2 md:grid-cols-4` (`:263`).
- Problems: each strategy is a card about 260 tall, so at 1440 only one row of three fits above the fold once the two alerts are shown, and the Keywords reference is always below it; status is a 4px colour bar plus a badge, the bar unreadable to colour-blind eyes; every card has a primary "View", so the page has as many primaries as strategies plus New Strategy; statuses, types and hours do not line up across cards, so comparing strategies means reading each card; the keyword badges use four unrelated colours, two of them green and red (money colours) for actions; on a phone each card is a full screen.

### 4.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), `PlatformsShell` desktop, title "Chartink Strategies", breadcrumb "Platforms":

1. `PageBand`: description at the left; at the right `Button` secondary 32 "Refresh" (`refresh-cw`) and `Button` **primary** 32 "New Strategy" (`plus`). New Strategy is the page's one primary.
2. Localhost warning (when shown): `InlineAlert` loss, title "Webhook URL not accessible!", full width, 12 padding.
3. Keyword line: `InlineAlert` tone neutral (`webhook` icon), title "Chartink Webhook", text with the four keywords as mono code chips, on one line at 1168 wide. 68 with padding.
4. `StrategyTable`, full width, inset 16, 52 rows:

| Column (header) | Width | Content |
| --- | --- | --- |
| Strategy Name | flex (392) | line 1 the name in sans 14 / 500 (a name, not market data); line 2 "Chartink" 12 text3, then `Tag` outline (words, not mono) "NSE/BSE Only" |
| Status | 104 | `StatusPill` (CaV): "Active" tone done (profit dot) or "Inactive" tone off |
| Type | 112 | `Tag` neutral, words: "Intraday" or "Positional" |
| Trading Hours | 216 | mono 12 "09:15 - 15:00 (SqOff: 15:15)"; positional rows "--" in text3 |
| Webhook URL | 168 | `CopyChip` ".../5e2f8a1c..." |
| (no header) | 176 | `Button` outline 24 "Symbols" (`settings`), `Button` secondary 24 "View" (`eye`) |

   Headers reuse the source's own words from the View and New pages ("Strategy Name" `NewChartinkStrategy.tsx:133`, "Status" `ViewChartinkStrategy.tsx:233`, "Type" `:239`, "Trading Hours" `:260`, "Webhook URL" `:294`). Reason: a table lines up status, type and hours so ten strategies read at a glance; the card's 4px colour bar becomes a labelled dot; every action stays visible on its row.
5. `SectionPanel` "Alert Keywords Reference", meta "Include these keywords in your Chartink alert name to trigger orders", `divide: frame` top hairline, padding 16. Body: `KeywordReference`, left 640: four cells tiled on hairlines, each `Tag` soft mono (BUY buy, SELL sell, SHORT sell, COVER buy) above its caption in 14 text2; right 528: "Example Alert Names:" 14 / 500 and the three example lines in 14 text2 with the quoted alert names in mono 12. About 150 high.

Vertical budget at 1440: band 56 + keyword line 68 + header 32 + 3 rows 156 + reference 190 = 502; with the warning 590. With up to about 6 strategies everything fits above 824.

Loading: the band is real (its text is static); the table header and three skeleton rows (`Skeleton` Ca10, 12 high, widths 60%, 64, 72, 160, 120, 152) replace the rows; the reference renders. Empty: under the band and alerts, `EmptyState` (Ca17) icon `zap`, title "No Chartink Strategies", helper "Create your first Chartink strategy to receive screener alerts.", action "Create Strategy" (secondary, because New Strategy above is already the primary). Error: the empty state plus the toast "Failed to load Chartink strategies".

Tablet landscape 1024 x 768 (body 968 x 692): same stack. Table inset 12, widths Status 96, Type 104, Trading Hours 208, Webhook URL 152, actions 168, name flex 216. The keyword line wraps to two lines. About 6 rows above the fold; the reference below.

Tablet portrait 768 x 1024 (body 712 x 948): band; warning; `StrategyRow` list (rows about 96): line 1 name 14 / 500 with `StatusPill` at the right; line 2 "Chartink" 12 text3, Tag "Intraday", Tag outline "NSE/BSE Only", hours mono 12 text2; line 3 right-aligned `CopyChip` (36 high), "Symbols" outline 36, "View" secondary 36. Then the keyword line and the reference (2 x 2 keyword cells, examples under them).

Phone 390 x 844 (body 644), top bar "Chartink Strategies":

1. `PageBand` phone: heading "Chartink Strategies" 18 / 600, description, then a row: "Refresh" secondary 44 and "New Strategy" primary 44, side by side.
2. Localhost warning (when shown), tone loss, full text (it wraps to about 7 lines; it pushes the list down, which is right: nothing works until it is fixed).
3. `StrategyRow` list, rows about 136: name and StatusPill; tags and hours; then the webhook `CopyChip` at 44 high flexing, "Symbols" outline 44, "View" secondary 44. Two to three rows above the fold.
4. Keyword line, then the reference: keyword cells 2 x 2, examples under them.

### 4.7 Sample data

Host `https://algo.example.com`. Three strategies:

| Strategy Name | Status | Type | Trading Hours | Webhook id (copy chip shows) | Created |
| --- | --- | --- | --- | --- | --- |
| chartink_rsi_oversold | Active | Intraday | 09:15 - 15:00 (SqOff: 15:15) | 5e2f8a1c-3b7d-4c9e-a6f0-1d4b7e9c2a58 (.../5e2f8a1c...) | 12 Dec 2026 |
| chartink_ma_crossover | Active | Positional | -- | 9a41d6e0-7c25-4b8f-b3e9-6f1a2d8c4e07 (.../9a41d6e0...) | 10 Dec 2026 |
| chartink_bearish_breakout | Inactive | Intraday | 09:30 - 14:45 (SqOff: 15:10) | c7b3e915-2f6a-4d0c-8e14-a59d3b7f6c21 (.../c7b3e915...) | 15 Dec 2026 |

Copied state: row 1's chip shows the profit check, toast "Webhook URL copied to clipboard". Localhost state: warning shown.

---

## 5. /chartink/new (`pages/chartink/NewChartinkStrategy.tsx`)

### 5.1 Who comes here and what for

A trader setting up a new Chartink scanner names the strategy and chooses Intraday (with start, end and square-off times) or Positional, then lands on the new strategy's page to copy its webhook URL and add symbols (docs `trading-platform/chartink.md`, "Setting Up a Strategy", step 3). The name gets the `chartink_` prefix.

### 5.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back link; Strategy Name with its helper and the final-name preview; Strategy Type; Trading Hours (intraday); Cancel and Create Strategy | nothing needs to |
| 1024 x 768 | Same | nothing needs to |
| 390 x 844 | Back link; Strategy Name, preview, Strategy Type; the three times | the hours helper and Create Strategy may sit just below the fold on Intraday |

### 5.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:103-108` | ghost button, ArrowLeft, "Back to Chartink Strategies", to /chartink |
| Page title | `:112` | "Create Chartink Strategy" |
| Description | `:113-115` | "Set up a new Chartink webhook strategy to receive screener alerts" |
| Card title | `:121-124` | Zap icon, "Strategy Details" |
| Card description | `:125-127` | "Configure your Chartink strategy settings (NSE/BSE only)" |
| Strategy Name | `:132-145` | label "Strategy Name"; text input, placeholder "My Chartink Strategy", default empty; helper "3-50 characters. Letters, numbers, spaces, hyphens, and underscores only."; on error the border turns red and the error shows above the helper |
| Name errors | `:35-41` | "Strategy name is required"; "Name must be between 3 and 50 characters"; "Name can only contain letters, numbers, spaces, hyphens, and underscores" |
| Final name preview | `:96-98`, `:148-156` | shown once a name is typed: Info icon, "Final strategy name: " then a mono chip `chartink_` + the name lowercased with spaces as underscores |
| Strategy Type | `:159-176` | label "Strategy Type"; select, placeholder "Select type", options "Intraday" (default), "Positional"; helper "Intraday strategies have trading hours and auto square-off." |
| Trading Hours box | `:179-219` | Intraday only; a bordered muted box titled "Trading Hours"; three time inputs side by side: "Start Time" (default 09:15), "End Time" (15:00), "Square Off" (15:15); helper "Orders will only be placed during trading hours. Positions will be squared off at the specified time." |
| Time errors | `:44-56`, `:213` | under the inputs: "All time fields are required for intraday strategies"; "Start time must be before end time"; "End time must be before square off time" |
| Cancel | `:223-230` | outline, half width, "Cancel", to /chartink |
| Create Strategy | `:231-233` | submit, half width, "Create Strategy"; "Creating..." and disabled while sending |

Toasts: "Please fix the form errors" (error, chartink, `:66`); "Chartink strategy created successfully" (success, chartink, `:83`), then the page goes to /chartink/{new id} (`:84`); on a refusal the server's message (through `api/client.ts:155-167`), e.g. "Start time must be before end time" or "Strategy name can only contain letters, numbers, spaces, hyphens and underscores" (`openalgo/blueprints/chartink.py:247-280`, `:945-966`), else "Failed to create strategy" (`:86`, `:89`).

Loading, empty, live: none.

### 5.4 Markets

No branch. Indian only (NSE/BSE, IST session defaults). No crypto row.

### 5.5 Today's layout and what is wrong for a trader

- `container mx-auto py-6 max-w-2xl` (`:101`): a 672 column centred in the page, 384 empty each side at 1440. Times `grid-cols-3` at every width (`:183`), so on a phone three native time pickers share 342 px. Buttons `flex-1` each (`:222-234`).
- Problems: a narrow card in a wide empty page; the final-name preview sits between the name and the type as a full alert box; Cancel and Create carry the same visual weight; the helper text of the hours lives far from the inputs on a phone.

### 5.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), title "Create Chartink Strategy", breadcrumb "Platforms / Chartink Strategies". The settings pattern (Foundations PageTemplatesSheet Ca4G, part settings): sections tiled on hairlines, a 320 description column at the left and the fields at the right, at most 560 wide.

1. `PageBand`: back link "Back to Chartink Strategies" (ghost 32), divider, description.
2. Section "Strategy Details" (`zap` icon dropped; titles carry no icons in v3): left column title 14 / 600 "Strategy Details" and "Configure your Chartink strategy settings (NSE/BSE only)" in 14 text2. Right column: `Field` (Ca1O, calm) "Strategy Name" with `Input` 36 and the helper (error replaces the border colour with loss and puts the message above the helper, as the source orders them); under it the preview as `InlineAlert` tone neutral (`info`), text "Final strategy name:" with the mono chip; `Field` "Strategy Type" with `SelectTrigger` 36 and its helper.
3. Section "Trading Hours" (Intraday only; Positional removes the whole section): left column title "Trading Hours" and the helper "Orders will only be placed during trading hours. Positions will be squared off at the specified time." Right column: three `Field`s in a row, 176 each: "Start Time", "End Time", "Square Off", `Input` 36 mono with the value "09:15" and a `clock` glyph at the right; the time error under the row in 12 loss.
4. Footer band 64, top hairline: `Button` secondary 36 "Cancel" and `Button` **primary** 36 "Create Strategy" at the right (loading: Spinner and "Creating...").

Reason: the label column explains each group without crowding the fields, the form uses the full width without stretching inputs to unreadable lengths, and the one primary sits where the eye ends.

Tablet landscape 1024 x 768: same, description column 240, fields up to 560. Tablet portrait 768 x 1024: description column 200, the three times at 144 each. 

Phone 390 x 844, top bar "New Chartink Strategy": back link row 44; band with heading "Create Chartink Strategy" and description; "Strategy Details" title and its description stacked over the fields; controls 44; the three times stay three across (114 each, as the source keeps them 3-up); the hours helper under them; Cancel and Create Strategy side by side, 44, at the end of the form (not sticky).

### 5.7 Sample data

Name typed "momentum_breakout"; preview `chartink_momentum_breakout`; Intraday; 09:15, 15:00, 15:15. Error state: name "ab" shows "Name must be between 3 and 50 characters"; times 09:15, 15:20, 15:15 show "End time must be before square off time"; toast "Please fix the form errors". Positional state: the Trading Hours section is gone. Busy state: "Creating...".

Use names typed in lower case with underscores on every board: the preview lowercases and joins spaces with underscores, but the server stores `chartink_` plus the name exactly as typed (`openalgo/blueprints/chartink.py:264-280`), so "RSI Oversold" previews as `chartink_rsi_oversold` and is saved as `chartink_RSI Oversold` (section 10).

---

## 6. /chartink/:strategyId (`pages/chartink/ViewChartinkStrategy.tsx`)

### 6.1 Who comes here and what for

A trader opens one Chartink strategy to copy its webhook URL into the Chartink alert, check its type and hours, see which symbols it will trade, and switch it on or off or delete it. The docs stress the switch: "An inactive strategy accepts the webhook and does nothing" (`new-features/chartink-integration.md`, "Setting Up the Alert", step 5).

### 6.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Status and Activate or Deactivate; Delete; Webhook URL with copy; Chartink Setup steps; Symbol Mappings with Configure Symbols (first 8 or more rows); Strategy Details with the hours | Important Notes (fits anyway) |
| 1024 x 768 | Status, toggle, Delete; Webhook URL with copy; Symbol Mappings (first rows); Strategy Details | Chartink Setup steps, Important Notes |
| 390 x 844 | Back link; status, toggle, Delete; Webhook URL with copy; the start of Symbol Mappings with Configure Symbols | the mapping rows past the first two, Strategy Details, Chartink Setup, Important Notes |

### 6.3 Inventory

Header

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:187-192` | ghost, ArrowLeft, "Back to Chartink Strategies", to /chartink |
| Page title | `:197-202` | the strategy name, with a badge "Active" (default) or "Inactive" (secondary) beside it |
| Subtitle | `:203-205` | "Chartink • Created {date}"; the date is `toLocaleDateString()` in the browser's locale (en-IN prints 12/12/2026) |
| Toggle | `:208-215` | Power icon; "Deactivate" (outline) when active, "Activate" (default, primary) when inactive; "Updating..." and disabled while sending |
| Delete | `:216-219` | destructive, Trash2 icon, "Delete"; opens the dialog |

Strategy Details card (`:225-280`): title "Strategy Details", description "Configuration and settings"; a 2 x 2 grid of muted labels and values: "Status" with the Active or Inactive badge; "Type" with "Intraday" or "Positional" (outline badge); "Exchanges" "NSE, BSE only"; "Products" "MIS, CNC only". For intraday with a start time: a separator, then Clock icon and "Trading Hours", then three small muted tiles "Start", "End", "Square Off" with mono times.

Webhook Configuration card (`:283-328`): Webhook icon and title "Webhook Configuration"; description "Use this URL in your Chartink screener"; muted label "Webhook URL"; the full URL in a mono code block that wraps anywhere (`break-all`, `:296`), `{host}/chartink/webhook/{webhook_id}` (`:181-182`); an outline icon button with Copy, flipping to a green Check for 2 s, aria labels "Copy webhook URL" and "Webhook URL copied" (`:299-310`). Then an info alert: "Chartink Setup:" (500) and an ordered list: "Go to your Chartink screener settings", "Add this webhook URL", "Include BUY/SELL/SHORT/COVER in alert name", "Save and enable alerts" (`:318-324`).

Important Notes alert (`:332-351`): AlertTriangle icon, title "Important Notes", bullets: "Orders are processed only when the strategy is **active**"; intraday only "Orders are processed only during trading hours ({start_time} - {end_time})"; "Chartink symbol must be configured in the mappings below"; "Only NSE and BSE exchanges are supported"; "Only MIS and CNC product types are supported".

Symbol Mappings card (`:354-414`): title "Symbol Mappings"; description "Chartink symbols configured for this strategy ({n} total)"; default (primary) button "Configure Symbols" with Settings icon, to /chartink/:id/configure.

| Column | Align | Content | Source |
| --- | --- | --- | --- |
| Chartink Symbol | left | symbol, 500 | `:381`, `:391` |
| Exchange | left | NSE or BSE, plain text | `:382`, `:392` |
| Quantity | right | the number as stored, no grouping | `:383`, `:393` |
| Product | left | outline badge MIS or CNC | `:384`, `:394-396` |
| (no header, 64) | | ghost icon button, red Trash2, aria "Delete symbol mapping"; deletes at once, no confirmation | `:385`, `:397-406` |

The table scrolls sideways when narrow (`components/ui/table.tsx:9`). Empty mappings (`:370-376`): "No symbols configured yet." and a link button "Add your first symbol" to /chartink/:id/configure.

Delete dialog (`:417-435`): title "Delete Strategy"; text 'Are you sure you want to delete "{name}"? This action cannot be undone. All symbol mappings will also be deleted.'; buttons "Cancel" (outline) and "Delete Strategy" (destructive; "Deleting..." while sending); the dialog has the close X (`components/ui/dialog.tsx:42`, `:65-71`).

States: loading (`:166-174`) three skeleton blocks (title, 192 block, 256 block); failed load (`:63-66`) toast "Failed to load strategy" and a redirect to /chartink; no localhost warning on this page.

Toasts: "Copied to clipboard" (success, clipboard, `:104`); "Failed to copy" (error, clipboard, `:107`); "Strategy activated" or "Strategy deactivated" (success, chartink, `:118-121`); the server's message or "Failed to toggle strategy" (error, chartink, `:123`, `:126`); "Strategy deleted successfully" (success, chartink, `:138`), then /chartink; "Failed to delete strategy" (`:141`, `:144`); "Symbol mapping deleted" (success, chartink, `:157`); "Failed to delete mapping" (`:159`, `:162`).

Live updates: none; the toggle updates the badge and button after the reply.

### 6.4 Markets

No branch; Indian only. No crypto row.

### 6.5 Today's layout and what is wrong for a trader

- Doubled container; header `flex-col sm:flex-row` (`:195`); the two cards side by side from 1024 (`grid gap-6 lg:grid-cols-2`, `:223`), stacked below; Important Notes and Symbol Mappings full width under them.
- Problems: the Symbol Mappings table, the list of what this strategy will actually trade, starts around y 880 at 1440 (estimate from the spacing classes: navbar, doubled padding, back link, header, the two cards and the notes) and needs a scroll on every device; the status appears twice and the only switch that matters (Activate or Deactivate) sits next to a filled red Delete of equal weight; two primary-filled buttons when the strategy is inactive (Activate and Configure Symbols); on a phone the URL, the setup steps and the notes stack into a long read before the mappings.

### 6.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), title = the strategy name, breadcrumb "Platforms / Chartink Strategies":

1. `PageBand`: back link "Back to Chartink Strategies"; divider; `StatusPill` plate "Active" (done) or "Inactive" (off); "Chartink • Created 12/12/2026" in 14 text2. Right: the toggle, `Button` secondary 32 "Deactivate" (`power`) when active, **primary** 32 "Activate" when inactive ("Updating..." with a Spinner while sending); `Button` danger-outline 32 "Delete" (`trash-2`).
2. Two columns on a vertical hairline:
   - **Left, 744:** `SectionPanel` "Webhook Configuration", meta "Use this URL in your Chartink screener", padding 16: `Field` calm "Webhook URL" with `CodeField` (wrap true, 14 mono; the sample URL fits one line at 676) and an outline `IconButton` (Ca1D) 36 `copy` at its right (icon-only as in the source; its aria labels "Copy webhook URL" and "Webhook URL copied" stay; the copied state shows `check` in profit for 2 s); then `InlineAlert` neutral (`info`) "Chartink Setup:" with the ordered list. About 280 high. Then `SectionPanel` "Symbol Mappings", meta "Chartink symbols configured for this strategy (5 total)", header action `Button` **primary** 28 "Configure Symbols" (`settings`); body `DataTable` (Ca2Z) 36: Chartink Symbol (symbol kind, no exchange tag, flex), Exchange (tag, 96), Quantity (number, right, 112), Product (tag, 96), actions (icon `trash-2`, tone danger, 56). Empty: `EmptyState` (Ca17) title "No symbols configured yet." with no helper and no button, then `Button` link "Add your first symbol" under it (EmptyState draws a secondary button, the source is a link).
   - **Right, 456:** `SectionPanel` "Strategy Details", meta "Configuration and settings", padding 16: a 2 x 2 label and value grid on hairlines (labels 12 text3: "Status", "Type", "Exchanges", "Products"; values: StatusPill, Tag "Intraday", "NSE, BSE only", "MIS, CNC only"); then "Trading Hours" with `clock` 16 as a micro label and `StatStrip` (Ca30) size md, three cells "Start" 09:15, "End" 15:00, "Square Off" 15:15, values mono, `divide: frame`. Then `InlineAlert` neutral (`triangle-alert`) "Important Notes" with the bullets ("active" at 500).
   Reason: the URL and the symbols are what the trader acts on, so they get the wide column and sit at the top; the switch and the status share the first band so "is it on?" is answered before anything else; Delete becomes an outline so it does not compete with the switch, and its dialog still asks.
3. Delete dialog: `Dialog` (Ca15) 400 wide, closable (the source has the X), title "Delete Strategy", body text in 14 text2 with the name in mono, footer `Button` secondary "Cancel" and `Button` danger "Delete Strategy" (loading "Deleting..."). On the overlay with `c.scrim`.

Budget at 1440: band 56; left 280 + 40 + 32 + 5 rows 180 = 532; right about 500. Up to 13 mapping rows fit above the fold.

Tablet landscape 1024 x 768 (body 968 x 692): band (the description truncates if needed; the status and buttons stay); columns 584 and 384. Left: Webhook Configuration with the setup steps moved under the URL as before (the URL wraps to two lines), then Symbol Mappings (about 6 rows above the fold). Right: Strategy Details, Important Notes.

Tablet portrait 768 x 1024 (body 712 x 948): one column: band; Webhook Configuration (URL and copy, then the steps); Symbol Mappings; Strategy Details and Important Notes side by side (352 and 360) at the end.

Phone 390 x 844, top bar "View Chartink Strategy":

1. Back link row 44.
2. Band: the name 18 / 600 (wraps), `StatusPill` and "Chartink • Created 12/12/2026" under it; then the toggle and "Delete" side by side, 44 each.
3. Webhook Configuration: URL `CodeField` 12 mono wrapping to two lines with the copy `IconButton` 44 at the right.
4. Symbol Mappings: header with "Configure Symbols" primary 44 on its own row under the title and count; rows as `PhoneListRow` (Ca52): symbol "RELIANCE", tags [NSE, MIS], value the quantity "250", actions slot `IconButton` 44 `trash-2` in loss.
5. Strategy Details (2 x 2 grid, the three times as a 3-cell StatStrip), Chartink Setup, Important Notes.

### 6.7 Sample data

chartink_rsi_oversold, Active, Intraday, created 12/12/2026, hours 09:15 / 15:00 / 15:15. URL `https://algo.example.com/chartink/webhook/5e2f8a1c-3b7d-4c9e-a6f0-1d4b7e9c2a58`. Notes bullet "Orders are processed only during trading hours (09:15 - 15:00)".

Mappings (5 total), oldest first:

| Chartink Symbol | Exchange | Quantity | Product | Added (Configure only) |
| --- | --- | --- | --- | --- |
| TATAMOTORS | BSE | 150 | MIS | 15/12/2026 |
| HDFCBANK | NSE | 100 | MIS | 16/12/2026 |
| INFY | NSE | 50 | MIS | 16/12/2026 |
| RELIANCE | NSE | 250 | MIS | 17/12/2026 |
| SBIN | NSE | 400 | MIS | 17/12/2026 |

Inactive state: chartink_bearish_breakout (Inactive, "Activate" primary, hours 09:30 / 14:45 / 15:10). Delete dialog text: 'Are you sure you want to delete "chartink_rsi_oversold"? This action cannot be undone. All symbol mappings will also be deleted.' Empty mappings state on chartink_ma_crossover (Positional: no Trading Hours block, no hours bullet).

---

## 7. /chartink/:strategyId/configure (`pages/chartink/ConfigureChartinkSymbols.tsx`)

### 7.1 Who comes here and what for

After creating a strategy the trader adds the symbols a scan may trade, each with an exchange (NSE or BSE), a quantity in units and a product (MIS or CNC), one at a time or as pasted CSV lines, and removes ones they no longer want (docs `trading-platform/chartink.md`, "Configuring Symbols"). A symbol the scan returns that is not mapped here is skipped (`new-features/chartink-integration.md`).

### 7.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back link, Refresh; Single Symbol and Bulk Import tabs; all five fields and Add Symbol (or the CSV box, its helper and Import Symbols); Current Symbol Mappings (18 or more rows) | nothing needs to |
| 1024 x 768 | Same; about 14 mapping rows | nothing needs to |
| 390 x 844 | Back link; tabs; the five fields and Add Symbol | Current Symbol Mappings (one scroll) |

### 7.3 Inventory

Header

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back link | `:253-258` | ghost, ArrowLeft, "Back to {strategy name}", to /chartink/:id |
| Page title | `:263` | "Configure Symbols" |
| Description | `:264-266` | "Add Chartink symbols to {strategy name} (NSE/BSE only)" |
| Refresh | `:268-271` | outline, RefreshCw, "Refresh"; refetches the strategy and mappings |

Add Symbols card (`:275-457`): title "Add Symbols"; description "Add individual symbols or bulk import from CSV (NSE/BSE exchanges, MIS/CNC products only)"; two equal tabs, "Single Symbol" (Plus icon, default) and "Bulk Import" (Upload icon) (`:284-294`).

Single Symbol (`:297-417`), fields in order:

| Field | Source | Type, options, default, placeholder |
| --- | --- | --- |
| Search Symbol | `:301-348` | combobox: an outline button showing the picked symbol or "Search...", Search icon at the right; opens a 300 wide popover with a search input "Search symbols..."; from 2 characters, 300 ms debounce, filtered by the chosen exchange if any (`:95-123`); list shows NSE and BSE results only (`:328`), each: symbol (500) over "{name} • {exchange}" (12 muted); empty line "Searching..." while loading, else "No symbols found."; picking one fills Chartink Symbol with the same symbol, sets Exchange when it is NSE or BSE, sets Product to MIS, closes the popover (`:125-135`) |
| Chartink Symbol | `:351-358` | text input, placeholder "RELIANCE", forced to upper case as typed |
| Exchange | `:361-378` | select, placeholder "Select", options "NSE", "BSE"; default empty |
| Quantity | `:381-390` | number, min 1, default "1", placeholder "Qty" |
| Product | `:393-410` | select, placeholder "Select", options "MIS", "CNC"; default empty |
| Add Symbol | `:413-415` | submit, "Add Symbol"; "Adding..." and disabled while sending |

Validation toasts, checked in this order (`:140-155`): "Please enter the Chartink symbol"; "Please select an exchange (NSE or BSE only)"; "Quantity must be at least 1"; "Please select a product type (MIS or CNC)". After success the form resets to empty, Quantity "1", and the table refetches (`:168-176`).

Bulk Import (`:420-454`):

| Item | Source | Text and behaviour |
| --- | --- | --- |
| Label | `:423` | "CSV Data" |
| Text box | `:424-431` | 6 rows, mono 14, max 102,400 characters; placeholder three lines: "ChartinkSymbol,Exchange,Quantity,Product", "RELIANCE,NSE,100,CNC", "TATAMOTORS,BSE,50,MIS" |
| Helper | `:432-437` | "Format: ChartinkSymbol,Exchange,Quantity,Product (one per line, no header). Max 100KB." then on a new line "Exchange: NSE or BSE only \| Product: MIS or CNC only" |
| Import Symbols | `:441-443` | submit, "Import Symbols"; "Importing..." while sending |
| Clear | `:444-451` | outline, "Clear"; disabled while the box is empty |

Bulk toasts: "Please enter CSV data" (error, `:191`); success "Added {added} symbols" or "Added {added} symbols, {failed} failed" (`:200-204`); "Failed to add symbols" (`:208`, `:211`).

Current Symbol Mappings card (`:460-522`): FileText icon and title "Current Symbol Mappings"; description "{n} symbol configured" or "{n} symbols configured" (`:467`).

| Column | Align | Content | Source |
| --- | --- | --- | --- |
| Chartink Symbol | left | symbol, 500 | `:480`, `:491` |
| Exchange | left | outline badge NSE or BSE | `:481`, `:492-494` |
| Quantity | right | number as stored | `:482`, `:495` |
| Product | left | secondary badge MIS or CNC | `:483`, `:496-498` |
| Added | right | date, `toLocaleDateString()`, muted 14 | `:484`, `:499-501` |
| (no header, 64) | | ghost red Trash2, aria "Delete symbol mapping"; opens the Remove Symbol dialog | `:485`, `:502-514` |

Empty (`:471-475`): "No symbols configured yet." and "Add symbols using the form above."

Remove Symbol dialog (`:525-543`): title "Remove Symbol"; text "Are you sure you want to remove this symbol from the strategy? This action cannot be undone."; "Cancel" (outline) and "Remove Symbol" (destructive). Toasts: "Symbol removed" (success, `:224`); "Failed to remove symbol" (`:226`, `:229`).

Other toasts: "Failed to load strategy" (error, chartink, `:82`); "Symbol added successfully" (success, `:167`); "Failed to add symbol" (`:178`, `:181`). All in the chartink category.

States: loading (`:236-244`) three skeleton blocks (title, 256, 192); failed load: the toast, and the page renders nothing (`:246-248`), so the body is blank under the shell.

Live updates: none; the table refetches after add, import, and Refresh; removal drops the row locally.

### 7.4 Markets

No branch; NSE and BSE, MIS and CNC only. Quantity is units, not lots (docs). No crypto row. The Approved product plain words are not drawn here: the source shows codes only and the mapping tables carry codes; the owner can extend them (section 12, question 1).

### 7.5 Today's layout and what is wrong for a trader

- Doubled container; header `flex-col sm:flex-row` (`:261`); fields `grid-cols-1 md:grid-cols-2 lg:grid-cols-5` (`:299`): one per row below 768, 2 + 2 + 1 from 768 to 1023, five across from 1024; the table under the form card.
- Problems: the table, the result of every add, starts around y 640 at 1440 and around y 1,000 on a tablet, so the trader cannot see what they just added without scrolling; Bulk Import gets a 6-row box although a pasted list is often longer; the CSV placeholder shows a header line while the helper says "no header" (section 10); the search combobox and the Chartink Symbol input look like two ways of doing one thing with no hint that picking fills both.

### 7.6 Proposed v3 layout

Desktop 1440 x 900 (body 1200 x 824), title "Configure Symbols", breadcrumb "Chartink Strategies / chartink_rsi_oversold":

1. `PageBand`: back link "Back to chartink_rsi_oversold"; divider; description; right `Button` secondary 32 "Refresh".
2. Two columns on a vertical hairline:
   - **Left, 432: add.** `SectionPanel` "Add Symbols", padding 16. Body: the description in 12 text2 (two lines); `Tabs` (Ca1J) 36, stretch, "Single Symbol", "Bulk Import" (the tab icons are dropped, Tabs has no icon slot); Single Symbol: `Field` calm "Search Symbol" with `Input` kind search 36, placeholder "Search..." (the combobox trigger; opens `SymbolResults` command variant under it); `Field` "Chartink Symbol" `Input` mono 36 placeholder "RELIANCE"; a row of `Field` "Exchange" (`SelectTrigger` mono, placeholder "Select") and `Field` "Quantity" (`Input` number 36, value 1, placeholder "Qty"), 192 each; `Field` "Product" (`SelectTrigger` mono, placeholder "Select"); `Button` **primary** 36 stretch "Add Symbol" ("Adding..."). About 520 high. Bulk Import: `Field` "CSV Data" with `Textarea` (Ca1F) mono, rows 12 (it may grow taller in v3; the 100KB limit stays), placeholder the three lines; helper the two lines in 12 text2; `Button` primary 36 "Import Symbols" and `Button` secondary 36 "Clear" (disabled when empty).
   - **Right, 768: result.** `SectionPanel` "Current Symbol Mappings" (icon dropped), meta "5 symbols configured"; body `DataTable` 36: Chartink Symbol (symbol kind, no tag, flex), Exchange (tag, 88), Quantity (number, right, 96), Product (tag, 88), Added (text, right, text3, 112), actions (icon `trash-2`, tone danger, 56). Empty: `EmptyState` title "No symbols configured yet.", helper "Add symbols using the form above." (on desktop the form is at the left; keep the source words anyway).
   Reason: add on the left and see the row arrive on the right without scrolling; the table gets the whole height (about 18 rows).
3. Remove Symbol: `Dialog` (Ca15) 400, closable, title "Remove Symbol", the text, `Button` secondary "Cancel", `Button` danger "Remove Symbol".

Tablet landscape 1024 x 768 (body 968 x 692): columns 384 and 584; the Exchange and Quantity row splits 172 / 172; about 14 table rows above the fold.

Tablet portrait 768 x 1024 (body 712 x 948): one column: Add Symbols panel with fields in a 2-column grid (Search Symbol | Chartink Symbol; Exchange | Quantity; Product | Add Symbol); then Current Symbol Mappings, about 15 rows above the fold.

Phone 390 x 844, top bar "Configure Chartink": back link row 44 ("Back to chartink_rsi_oversold"); band with heading "Configure Symbols", description, "Refresh" secondary 44; Add Symbols with Tabs 44, fields one per row (Exchange and Quantity side by side, 177 each), "Add Symbol" primary 44 full width; then the mappings as `PhoneListRow` (Ca52): symbol, tags [exchange, product], value the quantity, detail "Added" 17/12/2026, actions `IconButton` 44 `trash-2` in loss. The search popover opens full width (366).

### 7.7 Sample data

Strategy chartink_rsi_oversold with the five mappings of 6.7 (Added column filled). Search state, typed "RELI": RELIANCE "RELIANCE INDUSTRIES • NSE"; RELIANCE "RELIANCE INDUSTRIES • BSE"; RELINFRA "RELIANCE INFRASTRUCTURE • NSE". After picking: Search Symbol "RELIANCE", Chartink Symbol "RELIANCE", Exchange NSE, Quantity 1, Product MIS. Bulk state: CSV box holding "ICICIBANK,NSE,75,MIS", "ITC,NSE,200,MIS", "TCS,BSE,20,MIS"; toast "Added 3 symbols" (see section 10 for what the source prints today). Remove dialog over the row SBIN.

---

## 8. Sample data shared by every board

- Session 17 Dec 2026, 14:35 IST. User "trader", avatar initial T. Broker badge `zerodha` (Indian boards), `deltaexchange` (crypto rows of TradingView and GoCharting).
- Host `https://algo.example.com` (localhost state `http://127.0.0.1:5000`). API key in JSON: `0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef`; no-key state `YOUR_API_KEY`.
- Instruments from spec section 7: RELIANCE (TradingView), SBIN SELL 400 (GoCharting), the five Chartink mappings. Crypto from 7.1: BTCUSDFUT (TradingView), ETHUSDFUT SELL 5 (GoCharting).
- Chartink strategies, webhook IDs and dates as in 4.7. Dates drawn as en-IN `toLocaleDateString()` prints them (12/12/2026); the browser's locale decides.
- Toast samples, one per board family: "JSON copied to clipboard" (TradingView), "Webhook URL copied to clipboard" (Chartink list), "Strategy activated" (View), "Symbol added successfully" (Configure), "Please fix the form errors" (New, error).

## 9. Board plan

Three looks per board (Live dark, Live light, Analyzer), 120 apart, as the other families. Device boards exactly the device size, padding 0, fold line on. Paper pages: Desktop Automate (PaA), Tablet Automate (PaG), Mobile Automate (PaM) per `design files/openalgo-v3-design-links.md`.

| Group | Rows (three looks each) |
| --- | --- |
| Desktop 1440 x 900 | Trading Platforms; TradingView Configuration (Strategy Alert); TradingView / Crypto broker; GoCharting Configuration; GoCharting / Crypto broker; Chartink Strategies; Create Chartink Strategy; View Chartink Strategy; Configure Symbols |
| Tablet 1024 x 768 | the same nine rows |
| Tablet 768 x 1024 | the same nine rows |
| Phone 390 x 844 | the same nine rows |
| States, desktop (one look each, rotate looks) | TradingView: Line Alert; autocomplete open; localhost warning with `YOUR_API_KEY`; Copy toast. TradingView crypto: autocomplete "BTC". GoCharting: localhost warning. Chartink list: loading; empty; localhost warning; copied chip with toast. New: errors; Positional; Creating... View: Inactive; Delete Strategy dialog; empty mappings (Positional strategy). Configure: Bulk Import; search popover open; Remove Symbol dialog; empty; failed load (blank body with the "Failed to load strategy" toast) |
| States, phone | TradingView autocomplete; Chartink list empty; View Delete dialog; Configure search popover; New errors |

Crypto rows: TradingView and GoCharting only. Nothing else in this family branches on the market.

## 10. Source findings a designer must not "fix" by drawing (report to the owner)

These are behaviour or copy issues in the source. The skin keeps them; they are listed so nobody draws a fix by accident.

1. **Bulk import count.** The server answers a successful bulk import with `{"status": "success"}` and no counts (`openalgo/blueprints/chartink.py:709-710`), so the toast reads "Added 0 symbols" every time (`ConfigureChartinkSymbols.tsx:200-204`). The boards draw "Added 3 symbols" to show the template; the real fix is a server change.
2. **CSV header line.** The placeholder starts with "ChartinkSymbol,Exchange,Quantity,Product" while the helper says "no header"; a pasted header line fails the import ("Invalid exchange: Exchange", toast "Failed to add symbols"). Keep both texts as they are.
3. **Name preview against the stored name.** The preview shows `chartink_` + lower case with underscores (`NewChartinkStrategy.tsx:96-98`); the server stores `chartink_` + the name as typed (`openalgo/blueprints/chartink.py:270-272`). Sample names are lower case with underscores so both agree.
4. **Mapping delete without confirmation on the View page**, with a confirmation on Configure. Keep.
5. **Toast categories differ** between TradingView (clipboard) and GoCharting (system) for the same two error messages. Keep.
6. **The empty JSON placeholder** is practically never shown (2.5).
7. **No localhost warning on the View page**, although it shows the webhook URL. Keep.
8. Recon said the View table has no scroll wrapper; it has one (`components/ui/table.tsx:9`).

## 11. Departures the owner should see (keep unless he objects)

1. **Product plain words** on the TradingView and GoCharting Product Type options: "MIS · Intraday", "NRML · Overnight", "CNC · Delivery" (Approved glossary row, finding 4) instead of the source's "MIS - Intraday", "NRML - Carry Forward", "CNC - Delivery". A copy change at implementation. Chartink's MIS and CNC selects stay codes only (source).
2. **Rail highlight**: Platforms is lit on all seven routes (`current: 'platforms'`), with breadcrumbs. Today the exact-match rule lights nothing on /tradingview, /gocharting and /chartink/* (`config/navigation.ts:105-107`; the old navbar test pins the exact rule).
3. **Button weights**: JSON "Copy" becomes the primary on TradingView and GoCharting; "Generate JSON", "View Documentation" and "Online Docs" drop to secondary or outline; per-row "View" on the Chartink list drops to secondary; "Delete" on the View page becomes danger-outline (its dialog button stays danger).
4. **Chartink list as a table** instead of cards, with column headers taken from the View and New pages ("Strategy Name", "Status", "Type", "Trading Hours", "Webhook URL"); "--" for a positional strategy's hours (the card shows nothing).
5. **Keyword tags in side colours** (BUY and COVER buy, SELL and SHORT sell, by the order each keyword sends) instead of green, red, orange, blue.
6. **Monochrome JSON** (keys text2, values text, punctuation text3) instead of the editor's sky, emerald, orange, purple, red syntax colours. `components/ui/json-editor.tsx` is shared with Analyzer, Logs and Playground, so this choice holds there too.
7. **Phone top bar titles** use the browser tab titles ("TradingView", "Configure Chartink"), with the full heading in the body band.
8. **No colour on the platform tiles**, the arrow always visible, the Getting Started button beside its text.
9. **Icons dropped from panel titles**: SectionPanel has no title icon, so "Strategy Details" (Zap), "Webhook Configuration" (Webhook) and "Current Symbol Mappings" (FileText) lose their icons, as do the Single Symbol and Bulk Import tabs (Plus, Upload). Icons stay where the block is local or an alert: Need Help keeps `book-open`, the keyword line `webhook`, Trading Hours `clock`, the alerts their tone icons.

## 12. Open questions for the owner

1. Extend the Approved product plain words to the Chartink Product selects ("MIS · Intraday", "CNC · Delivery")? Default: codes only, as the source.
2. Rail highlight on the sub-pages (11.2): approve, or keep nothing lit as today.
3. The bulk import count (10.1) and the CSV header line (10.2): fix in the server and the copy at implementation, or leave?
4. Should "View" on the Chartink list also be reachable by clicking the row? Today only the buttons navigate; the brief adds nothing.
