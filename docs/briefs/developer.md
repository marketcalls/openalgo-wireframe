# Developer pages: design brief

For the v3 redesign of the four developer pages: the API Playground, the two WebSocket stream consoles and the chart test page. Written 17 Dec 2026 from the app source (read only), the recon reports and the docs. It is a brief for drawing, not a build spec.

Routes covered:

| Route | Page file | Frame today | Browser tab |
| --- | --- | --- | --- |
| `/playground` | `pages/Playground.tsx` (1198 lines), with `components/playground/WebSocketTesterPanel.tsx` (93), `ConnectionPanel.tsx` (165), `MessageComposer.tsx` (407), `MessageLog.tsx` (286), `hooks/useWebSocketTester.ts` (354), `components/ui/json-editor.tsx` | `FullWidthLayout` (own header, no navbar, no footer, no phone bottom nav) | "Playground \| OpenAlgo" |
| `/websocket/test`, `/websocket/test/20`, `/30`, `/50` | `pages/WebSocketTest.tsx` (1462); the three variants pass `depthLevel` 20, 30, 50 (default 5). One page, four states. | `Layout` | "WebSocket Test \| OpenAlgo" (all four, `hooks/usePageTitle.ts:44` and the `/^\/websocket\/test\/\d+$/` pattern) |
| `/websocket/order` | `pages/WebSocketOrder.tsx` (706) | `Layout` | "Order Stream \| OpenAlgo" (`usePageTitle.ts:45`) |
| `/chart/test` | `pages/ChartTest.tsx` (527); server `blueprints/chart_test.py` | `Layout` | "OpenAlgo" (no entry in `usePageTitle.ts`) |

Registration: `App.tsx:66-69` (lazy imports), `:269-274` (the five Layout routes, inside `Layout` at `:205`), `:336-337` (`FullWidthLayout` and `/playground`). Flask: `blueprints/react_app.py:279` (`/playground`), `:370` (`/chart/test`), `:536-558` (`/websocket/test`, `/20`, `/30`, `/50`, `/websocket/order`). Navigation: none of the four is in `config/navigation.ts`; the only link in the app is "Open Playground" on API Key (`pages/ApiKey.tsx:387`, inside the "API Playground" card at `:340-392`). `ChartTest.tsx:2` says "DEV / TESTING ONLY" and not linked from any menu. The repo's `CLAUDE.md` says the two stream pages "exercise the streaming stack end to end ... Use them to verify a broker feed". Server: `blueprints/playground.py` (`/playground/endpoints`, `/playground/api-key`), `app.py:745` (`/api/config/host`), `/api/websocket/config` and `/api/websocket/apikey`, `blueprints/chart_test.py` (`/chart/test/api/history`). Docs: `openalgo-docs/playground.md`, `api-documentation/v1/websockets.md`. Recon: `recon/pages-terminals.md` sections 9 to 14, `recon/pages-public-account.md` section 24, `recon/shell-and-routes.md:466-470`.

All frontend paths below are relative to `openalgo/frontend/src/` unless they start with `blueprints/`, `collections/`, `broker/`, `app.py` or `/`. Every layout figure for today is estimated from the Tailwind classes; nothing was run or measured.

---

## 0. Read this first

### 0.1 Hard rules

From `DESIGN-SPEC.md` section 0 and the memory notes: skin only (the sockets, the Socket.IO events, the toasts and their categories, the page insights calls all stay); every control, field, column, tab and message keeps its words unless section 9 marks a proposal; never run the app or open `http://127.0.0.1:5000`; sentence case for anything new; "Live" and "Analyze" for the modes, "Sandbox" for the simulated environment; never "paper trading"; never "arm / armed"; no emoji, no icons inside text, no em or en dashes in copy; full width, most content above the fold; one primary action per section; draw a crypto row only where the source handles crypto today; words per `WORDS-BY-MARKET.md`.

### 0.2 Crypto: the first assessment ("none") is corrected

| Route | Crypto today? | Evidence | Boards |
| --- | --- | --- | --- |
| `/playground` | **Yes** | The server picks the Bruno collection by `broker_type`: `collections/openalgo/IN_stock` or `collections/openalgo/crypto` (`blueprints/playground.py:231-240, 345-350`). The crypto list is different (account 6, orders 12, data 15, utilities 0, websocket 16; section A.7) and its bodies are crypto (PlaceOrder: "Crypto Strategy", `CRYPTO`, `BTCUSDFUT`, `NRML`). The WebSocket composer templates switch to `BTCUSDFUT` / `CRYPTO`, and to `BTCUSDFUT`, `ETHUSDFUT`, `SOLUSDFUT` for "Subscribe Multiple" (`MessageComposer.tsx:24-232`, `getMessageTemplates(isCrypto)`). | Crypto row |
| `/websocket/test` | **Yes, partly** | LTP goes through `makeFormatCurrency(user.broker)` (`WebSocketTest.tsx:244`; `lib/utils.ts:31-45`: USD `en-US` for `deltaexchange`, else INR `en-IN`), so it reads "$98,412.50" or "₹1,543.25". The exchange filter lists `CRYPTO` through `useSupportedExchanges` (`:243`). Everything else is Indian whatever the broker: OHLC, depth and average price are `en-IN` with exactly 2 decimals (`formatPrice`, `:105-110`), volume is K / L / Cr (`formatVolume`, `:112-117`). Delta's feed serves depth 1 and 5 only (`broker/deltaexchange/streaming/delta_mapping.py:70-87`: `"CRYPTO": [1, 5]`). | Crypto row, depth 5 only. No crypto 20, 30 or 50 boards. |
| `/websocket/order` | **No branch** | Nothing on the page reads the market. A Delta order simply arrives with exchange `CRYPTO`, Type "MARKET · NRML" and Info "deltaexchange", priced `en-IN` with 2 decimals (`WebSocketOrder.tsx` `formatPrice`). | No crypto row; slots stay neutral (section C.4) |
| `/chart/test` | **No, confirmed** | Exchanges hard-coded Indian (`ChartTest.tsx:45`: NSE, NFO, BFO, BSE, MCX, CDS, NSE_INDEX, BSE_INDEX; no CRYPTO), the IST shift baked in on both sides (`:43` `IST_OFFSET = 19800`, `blueprints/chart_test.py` IST only), last price `en-IN` (`:518`). | No crypto row |

### 0.3 What a designer must not miss

1. **The sockets are the product; restyle only.** `useWebSocketTester.ts`, `WebSocketTest.tsx` and `WebSocketOrder.tsx` each open their own WebSocket to the proxy and authenticate with the key ("independent connection" is in their sub lines). They must stay page-owned and must never be routed through the shared market data manager: that independence is what makes them a feed check. `/chart/test` is the opposite: it uses the shared `useMarketData` hook on purpose (Quote mode) to test the shared path. Nothing in this brief changes either.
2. **The Playground can place real orders.** Its default PlaceOrder body is a market BUY of NHPC, quantity 1, MIS (`collections/openalgo/IN_stock/PlaceOrder.bru`), and Send in Live sends it to the broker. The mode plate (Live / Analyze) must sit in the band at every width, beside the mode switch, never in a menu. On the phone the plate stays in band 1 (A.6).
3. **The API key is on screen in clear text in four places, even while the key bar is masked:** every request body (`Playground.tsx:283-285` injects it into `apikey`), the WebSocket composer templates (`MessageComposer.tsx:285` replaces `{{API_KEY}}`), the automatic "authenticate" SENT row in the Message Log (`useWebSocketTester.ts:186-188` logs `{action: 'authenticate', api_key}`), and the exported log file. On every board use only the fake key `sample-api-key-not-real-0000000000000000`, and draw the key bar masked by default. Flagged for the owner in section 10.
4. **The Playground is a full-screen page with its own header.** v3 gives it the terminal frame of /trading and the Flow editor (Flow brief decision E1): one 40 band, no rail, no top bar, no status strip, the shared AccountControls at the right. That adds the broker badge (missing today) and changes the plate to "Live" / "Analyze" (A.6, P1). The other three pages use the app shell.
5. **Nothing below about 900 px works in the Playground today.** At 390 the account cluster is clipped off the right edge, the sidebar (224, open by default, in flow) leaves 83 px for each pane, and the WebSocket column (450) is wider than the screen. Tablet and phone layouts are new.
6. **Depth levels are broker dependent; draw each depth board with a broker that serves it.** Zerodha streams 5 levels only (`broker/zerodha/streaming/zerodha_adapter.py:756-764`); Dhan serves 20 on NSE and NFO (`broker/dhan/streaming/dhan_mapping.py:85-95`); Fyers serves 50 (`broker/fyers/streaming/fyers_mapping.py:281-313`, "TBT 50-level"); no streaming mapping file I searched lists 30; Delta serves 5. A request for more levels than the feed has falls back silently, so the `/30` board shows the honest fallback: "Market Depth (5/5)" under a "DEPTH 30" header (B.6).
7. **The connection controls never scroll away.** Today the page header of both stream pages is `sticky top-0 z-40` inside a navbar that is `sticky top-0 z-50`, so on scroll the header, its Connect button and its status slide under the navbar. In v3 the connection band is fixed at the top of the page body (desktop and tablet) and sticky on the phone.
8. **One primary, and it moves with the connection state.** Connect while offline; once authenticated, Connect becomes "Disconnect" (outline) and the section's next step (Subscribe on the order stream, Send Message in the Playground's WebSocket mode) becomes the primary. Send is the Playground's REST primary. `/chart/test` has none.
9. **No green or red where nothing was made or lost.** Connection states, HTTP status, BUY and SELL, bids and asks, High and Low, log lines and the JSON syntax colours all move to the mapping in 0.6.
10. **Two "Live" words.** The Order Updates helper says "Live — fills, rejections and cancels stream here" while the mode plate says "Live". Draw stream states as StatusPill (CaV) dots and helper text, never like the ModePlate (CaU). The proposal in section 9 also removes the em dash.
11. **Hover-only controls.** The request tab close button (`Playground.tsx:630-680`, `opacity-0 group-hover`) and the message expand chevron (`MessageLog.tsx:186`) are invisible on touch. v3 shows them (A.6, P3 and P8).
12. **Developer words stay.** Status codes, `ws://` addresses, "cURL", "(code: 1006)", "Mode 1" and the like are the content of a developer tool. The repo's rule that a trader never sees a status code or protocol term (`CLAUDE.md`, "What traders see") is for trader messages; these pages show the protocol by design. Keep them; listed for the owner in section 10.
13. **Numbers follow the market on crypto boards** (approved 17 Dec 2026): international grouping and K / M / B outside Indian exchanges. On the `/websocket/test` crypto board volume reads "1.84M" where the source prints "18.43L" (B.4). Prices keep their source 2 decimals, which would show XRPUSDFUT 2.1234 as "2.12": use BTCUSDFUT, ETHUSDFUT, SOLUSDFUT and BNBUSDFUT on boards and flag XRP (section 10).
14. **After an auto-reconnect nothing is re-subscribed.** Market data, order updates and the per-card LTP / Quote / Depth toggles are not re-sent; the toggles still look on (`WebSocketTest.tsx:366-378` clears only the order flag). The per-card live dot, which goes out 5 s after the last tick, is the honest signal. Draw nothing that implies the page resubscribed.
15. **Not in the navigation.** The rail (Ca25) has no developer key. The three shell pages draw the rail with nothing lit; whether they get a rail entry or a Jump to entry is an owner question (section 11). Do not invent one.

### 0.4 Frames and body sizes

| Page | Device | Frame | Body (Live) | Analyzer |
| --- | --- | --- | --- | --- |
| /websocket/test, /websocket/order, /chart/test | Desktop 1440 x 900 | BooksShell (Ca6A): rail 240 expanded, local top bar 48 with AccountControls (broker, initial T), StatusStrip 28 | 1200 x 824 | 1200 x 820 (4 px tape) |
| same | Tablet 1024 x 768 | AppShell (Ca39) `device: "tablet"`, `width: 1024`, `height: 768`: rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| same | Phone 390 x 844 | AppShell phone: PhoneStatusBar (Ca55) 62, PhoneTopBar (Ca32) 48, PhoneBottomBar (Ca33) 56 + 34 safe area, `current: "menu"` | 390 x 644 | 390 x 640 |
| /playground | Desktop 1440 x 900 | Terminal frame: band 40, nothing else | 1440 x 860 | 1440 x 856 |
| /playground | Tablet 1024 x 768 | Terminal frame | 1024 x 728 | 1024 x 724 |
| /playground | Phone 390 x 844 | PhoneStatusBar 62, band 1 48, content, home indicator 34; no bottom bar (`FullWidthLayout` has none) | 390 x 700 under band 1 | 390 x 696 |

AppShell and TopBar take no broker or avatar-initial prop (registry note in `pages-books-a.json`); BooksShell (Ca6A) does. Use BooksShell where its device widths fit (1440, 768, phone through AppShell) and AppShell for 1024 x 768; where a frame cannot take initial "T", note the gap on the board, as `briefs/data.md` and `briefs/alerts.md` do. Pass `current: ""` (no rail item lit) and the top bar titles: "WebSocket Console" (the page's h1; the tab title stays "WebSocket Test"), "Order Stream", "Chart Test".

### 0.5 Parts drawn locally (shared by these pages)

| Local part | What it is | Used on | Why local |
| --- | --- | --- | --- |
| `DevToolBand` | The Playground's 40 band on canvas with a bottom hairline (`c.rule`): sidebar toggle, mark and "openalgo", Dashboard, request tabs, the REST API / WebSocket switch, AccountControls (Ca1Y, toolbar). Phone: two bands (A.6). | /playground | TerminalToolbar (Ca2N) carries /trading's symbol, interval and drawing content; reuse its height, ground, dividers and paddings |
| `RequestTab` | A tab in the band: method Tag (CaT, mono, neutral, 20), name 12/500 truncating at 100 px (source), 6 px `warning` dot when modified, close IconButton (Ca1D) 16 glyph in a 20 hit area; current tab on `surface` with a 2 px `accent` underline, others on `canvas` | /playground | Tabs (Ca1J) has no method tag, dot or close button |
| `EndpointList` | Sidebar list: category rows (micro label, chevron, 28 high), endpoint rows (method Tag and name, 28 high; 44 on touch); current row `pressed` with the rail's 2 px accent rule at the left | /playground | Rail (Ca25) has fixed app keys; Menu (Ca1H) is an overlay |
| `UrlBar` | Method Tag, a read-only mono 14 field on `raised` with the host in `text3` and the path in `text` (WS shows only the URL), and the Send button | /playground | Input (Ca1E) has no two-tone text |
| `JsonPane` | The code area: 40 gutter on `raised` with a right hairline, line numbers mono 12 `text3` right-aligned, code mono 12/20, padding 12. **Monochrome**: keys `text2`, values `text`, braces, colons and commas `text3`; selection `accentSoft`; `editable` adds the caret in `accent` and the current line on `raised`. Same part and same decision as `briefs/chartink-platforms.md` (`JsonPane`, decision 6: `components/ui/json-editor.tsx` is shared with Analyzer, Logs and Playground). Reuse that lane's component if it is registered. | /playground (request body, response, composer, expanded messages) | No code viewer in the library; ScriptPanel (Ca3Z) is terminal-only |
| `MessageRow` | Message Log row (28; 44 on touch): direction Tag, time mono 12 `text3` "HH:MM:SS.mmm", preview mono 12 truncating, expand chevron IconButton 24 always visible; expanded, a `JsonPane` block under the row on `raised` | /playground | DataTable (Ca2Z) rows do not expand |
| `StreamBand` | 48 band on `surface` with a bottom hairline, padding 0 16: page Tag (CaT, mono, neutral: "TEST", "DEPTH 20", "WS"), the sub line 14 `text2` truncating on one line, then at the right Switch (Ca1K) with label "Auto-reconnect", the connection StatusPill (CaV, plate) and the connect Button (CaS 32). Phone: two rows, sticky (B.6) | /websocket/test, /websocket/order | PageHeader (Ca2S) repeats the title the top bar already shows and has no status or switch slot |
| `SymbolChip` | 24 high chip on `raised`, radius 4: mono 12 "NSE:RELIANCE", a 6 px dot in the StatusPill `done` tone when any mode is subscribed, remove IconButton 16 glyph `x` (20 hit; 44 on touch) | /websocket/test | Tag (CaT) has no remove button |
| `QuoteCard` | One market card (B.6): header with expand chevron, symbol, live dot and `ModeToggle`s; LTP block; OHLCV cells; depth disclosure and `DepthLadder`; timestamp | /websocket/test | No library card has the mode toggles and the five OHLCV cells; Stat (Ca26) has no currency slot or cells |
| `ModeToggle` | Three independent on and off chips "LTP", "Quote", "Depth" ("D20", "D30", "D50" on the depth pages), 24 high, mono 12/500; off on `raised` in `text2`, on drawn as IconButton (Ca1D) state `on` (its ground and text tokens) | /websocket/test | Segmented (Ca1I) is single-choice; these are three switches |
| `DepthLadder` | Two columns, "Bids" and "Asks" (micro labels), one row per level, 28 high: price mono 12 `text2` at the left, quantity mono 12/500 at the right in `buy` (bids) or `sell` (asks); a quantity bar behind the row in `buySoft` growing from the left (bids) or `sellSoft` from the right (asks), width = quantity over the side's largest quantity; max height 400 then the ladder scrolls inside (source `max-h-[400px]`) | /websocket/test | MarketDepth (Ca2B) is 5 levels with centre-out bars and a totals row the source does not have |
| `ConsoleLog` | Log body on `surface`: one line per entry, mono 12/20, `[HH:MM:SS]` in `text3`, the message toned per 0.6; padding 12; scrolls, newest at the bottom (source auto-scroll); empty text 12 `text3` | /websocket/test, /websocket/order | ScriptPanel's console drawer (Ca3Z) is diagnostics with codes and fixes |
| `ChartTestPane` | Pane header 36 (status dot, symbol mono 14/500, exchange Tag, note 12 `text3`, last price mono 14/500, Remove IconButton 24) over ChartCanvas (Ca1) | /chart/test | ChartPane (Ca2P) carries /trading's legend, toolbar and words |

### 0.6 Shared colour and state map

| Thing | Source | v3 |
| --- | --- | --- |
| Connection state | "Authenticated" emerald, "Connected" amber or sky (pulse), "Connecting..." amber (pulse), "Offline" / "Disconnected" muted | StatusPill (CaV, plate): "Authenticated" `done`; "Connected", "Connecting..." and "Connecting" `working`; "Offline" and "Disconnected" `off`. No pulse (reduced motion is the default for boards). |
| Card live marker | cyan border, gradient line and glowing orb while the last tick is under 5 s old | 6 px dot in the StatusPill `done` tone after the symbol; no border colour, no gradient (spec: no gradients). Gone when stale, as today. |
| Order status | complete emerald, rejected rose, cancelled amber, open cyan, anything else plain | StatusPill: `complete` done, `open` and `trigger pending` working, `rejected` failed, `cancelled` off, anything else (`expired`) unknown. Text lowercase as received (as `briefs/books-b.md`). |
| BUY / SELL | emerald / rose text | Tag (CaT) `buy` / `sell`, soft, mono |
| Bids / asks | emerald / rose quantities and bars | `buy` / `sell` quantities, `buySoft` / `sellSoft` bars, prices `text2` |
| High / Low (OHLCV) | emerald / rose | `text`, like Open and Close. High and Low are not outcomes. Flag on the board. |
| Change % pill | emerald or rose, with trend icon | SignedValue (Ca1W) `auto`, no icon (a change is an outcome) |
| Last price on /chart/test | green if at or above the previous bar's close, else red (`ChartTest.tsx:436, 502`) | `profit` / `loss` (a direction of change; keep) |
| HTTP status chip | 2xx emerald, 400 and above red, other codes yellow, 0 (network failure) muted | StatusPill plate: 2xx `done`, 400 and above `failed`, other codes `unknown`, 0 `off`. Text unchanged ("200 OK", "400 Error", "0 Error"). |
| Latency "Last:" / "Avg:" | under 100 ms emerald, under 300 amber, else red | under 100 `text`, 100 to 299 `warning`, 300 and over `loss` (drawn as an error, the way field errors are) |
| Method GET / POST / WS | sky / emerald / purple badges | Tag neutral mono (codes carry no hue, spec 3.1) |
| Message direction | SENT sky, RECEIVED emerald, ERROR red, SYSTEM purple | SENT Tag neutral outline, RECEIVED Tag neutral soft, ERROR Tag `loss` soft, SYSTEM Tag `info` soft. Never `buy` / `sell` blue and orange: they would read as sides. |
| Console lines | success emerald, error rose, warn amber, data cyan, info muted | success `text`, error `loss`, warn `warning`, data `info`, info `text2`; timestamps `text3` |
| JSON syntax | keys sky, strings emerald, numbers orange, booleans purple, null red | Monochrome `JsonPane` (0.5) |
| Modified tab dot | amber | `warning` |
| Bulk buttons | "LTP All" amber, "Quote All" cyan, "Depth All" violet, "Unsub All" rose, "Clear All" muted (all outline) | all Button (CaS) outline 28. Nothing here closes a position or cancels an order, so nothing is drawn as destructive. |
| Disconnect | rose outline | outline |
| Logout (profile menu) | destructive | `loss`, as everywhere (spec 3.1) |

---

## A. /playground

### A.1 Who comes here and what they come to do

A trader who scripts (Python, Excel, Amibroker, TradingView alerts) or an integrator who wants to see exactly what an OpenAlgo API call sends and returns before wiring it into their own code. They arrive from API Key ("Open Playground") or by URL, pick an endpoint from the sidebar (the body is pre-filled with their key), edit the JSON, press Send, read the status, time, size and response, and copy the call as cURL. In WebSocket mode they connect to the proxy, send subscribe messages from templates, and watch the raw replies and the ping latency. They work in Live or Analyze; an order sent from here in Live is a real order.

### A.2 Above the fold

| Size | Must be above the fold | May be lower |
| --- | --- | --- |
| 1440 x 900 | The band: request tabs, the REST API / WebSocket switch, broker badge, mode plate and switch, avatar. Sidebar: search, categories, the API key bar. URL bar with Send. Request body and response side by side with the status, time, size, cURL and copy controls. (WebSocket mode: connection block, composer with Send Message, Message Log with filter and its newest rows.) | Nothing; only the lists and code areas scroll inside |
| 1024 x 768 | Same as 1440, narrower panes (399 each) | Nothing |
| 390 x 844 | Band 1 (sidebar toggle, Dashboard, mode plate and switch, avatar); the REST API / WebSocket switch; request tabs; URL bar with Send; the first 8 lines of the body; the response status line ("200 OK · 126ms · 218B"); the first 13 lines of the response. WebSocket mode: connection state and Connect, the composer and Send Message, the log header. | Response lines past the first 13; older log rows. The endpoint list is a sheet, open on first load (A.6). |

### A.3 Inventory (exact wording)

**Band** (`Playground.tsx:611-805`, `h-12`):
- Sidebar toggle, aria "Close sidebar" / "Open sidebar" (`:618-619`).
- Logo 24 and "openalgo" (`:625`).
- Request tabs (`:630-680`): method badge, endpoint name truncated at 100 px (`:654`), amber dot when the body was edited (`:655`), close X shown on hover only, a plus button aria "New request tab" (`:676`) that opens the first endpoint in the list.
- REST / WebSocket switch (`:683-700`): "REST API" and "WebSocket" (Globe icon).
- Mode badge "Live Mode" / "Analyze Mode" from 640 up, "Live" / "Analyze" below (`:713-716`); purple in Analyze.
- Mode toggle, title and aria "Switch to Analyze mode" / "Switch to Live mode" (`:726-727`), spinner while toggling.
- Theme toggle, "Switch to dark mode" / "Switch to light mode" (`:745-746`), disabled outside Live.
- Ghost link "Dashboard" with a Home icon (`:753-754`).
- Avatar, aria "Open profile menu" (`:765`), the username's initial (or "O").
- Profile menu `w-56` (`:772-800`): the 16 `profileMenuItems` (Profile, API Key, Action Center, Connected devices, Master Contract, Alerts, Holdings, Flow Editor, Scalping, Python Strategies, PnL Tracker, Historify, Search, Sandbox, Leverage, Admin; Holdings hidden for crypto, Leverage shown only with leverage config, `hooks/useProfileMenuItems.ts`), "Docs" (opens https://docs.openalgo.in), separator, "Logout" (destructive), which opens the logout dialog.
- No broker badge (`recon/shell-and-routes.md:466-470`).

**Sidebar** (`:820-925`, `w-56`, open by default):
- Search, placeholder "search here" (`:833`), 28 high; filters by name or path; a search with no match shows an empty list, with no message.
- Categories as uppercase 11 px headers with a chevron, in the server's order: account, orders, data, utilities, websocket. "data", "utilities" and "websocket" start collapsed (`:185-219`).
- Endpoint rows: method badge and name. The current row is highlighted by path, so rows that share a path light together (section 10).
- API key bar at the foot (`:896-925`): Key icon; read-only password field, placeholder "No API key" (`:904`); show / hide, aria "Hide API key" / "Show API key" (`:911`); copy, aria "Copy API key" (`:920`).

**URL bar** (`:933-972`):
- Method badge.
- Mono URL: the host from `/api/config/host` (`HOST_SERVER`, default `http://127.0.0.1:5000`, `app.py:745-757`) in a muted tone, then the path. WS endpoints show only their URL.
- "Send" button (emerald, Send icon), with a spinner while loading, disabled.

**Request pane** (`:979-1034`):
- Tabs "Body" and "Headers".
- At the right: a "JSON" label and "Prettify".
- Body: the JSON editor (CodeMirror, line numbers, 12 px mono; forced dark in Analyzer), placeholder `{"apikey": ""}`.
- Headers tab is static text: "Content-Type:" application/json, "Accept:" application/json.

**Response pane** (`:1040-1164`):
- Tabs "Response" and "Headers".
- At the right:
  - Status chip "{status} OK" (2xx) or "{status} Error".
  - Time "{n}ms" (Clock icon).
  - Size "{n}B" or "{x.x}KB" (Download icon; the size of the pretty-printed JSON, `:490-493, 601-604`).
  - "cURL" button (Terminal icon).
  - Copy icon, aria "Copy response" (`:1096`).
- Body: a 40 px line-number gutter and the tokenized JSON (plain text above 100 KB, `:76-116`).
- Empty: Send icon, "No response yet", "Click Send to make a request" (`:1134-1136`).
- Loading: a spinning refresh icon.
- Headers tab empty: "No headers to display" (`:1160`).

**No tab open** (`:1170-1190`): logo 64, h2 "API Playground [WS-TEST]", "Select an endpoint from the sidebar to get started". When there is no key, an outline "Generate API Key" link goes to /apikey.

**WebSocket mode** (replaces the sidebar and panes, `:815-817`; `WebSocketTesterPanel.tsx`):
- Left column `w-[450px] p-3 gap-3` (`:52`): ConnectionPanel, an error strip (red, the hook's error), MessageComposer.
- Right: MessageLog.
- Picking a WS endpoint in REST mode switches to this mode and loads its body into the composer (`:292-301`).

**ConnectionPanel** (`ConnectionPanel.tsx`):
- Status badges:
  - "Connecting..." (`:39`)
  - "Authenticated" (`:51`)
  - "Connected" (`:60`)
  - "Disconnected" (`:68`)
- Buttons:
  - "Connect" when idle (`:93`).
  - Otherwise "Disconnect" (`:104`), disabled while connecting.
  - "Ping" with title "Send ping to measure latency" (`:113-116`), only when authenticated.
- The WebSocket URL in mono with a Globe icon (from `/api/websocket/config`; default `ws://127.0.0.1:8765`).
- Latency "Last:" and "Avg:" in "{n}ms" (`:136-144`).
- Switch "Auto-reconnect" (`:155`), disabled while connected.

**MessageComposer** (`MessageComposer.tsx`):
- Template select, placeholder "Select a template..." (`:344`).
- Groups (`:235-242`): "Authentication", "Subscriptions", "Market Depth", "Order Updates", "Unsubscribe", "Broker Info".
- Items read "{label} - {description}":
  - Authenticate - Authenticate with API key
  - Subscribe LTP - Last Traded Price (Mode 1)
  - Subscribe Quote - Full Quote data (Mode 2)
  - Subscribe Multiple - Multiple symbols at once
  - Depth 5 Levels - Market Depth - 5 bid/ask levels
  - Depth 20 Levels - Market Depth - 20 bid/ask levels
  - Depth 30 Levels - Market Depth - 30 levels (broker dependent)
  - Depth 50 Levels - Full Depth - 50 levels (broker dependent)
  - Subscribe Order Updates - Real-time order status stream (fills, rejections, cancels)
  - Unsubscribe Order Updates - Stop the order status stream
  - Unsubscribe LTP - Unsubscribe from LTP (Mode 1)
  - Unsubscribe Quote - Unsubscribe from Quote (Mode 2)
  - Unsubscribe Depth - Unsubscribe from Depth (Mode 3)
  - Unsubscribe Depth 50 - Unsubscribe from 50-level Depth (broker dependent)
  - Unsubscribe All - Unsubscribe from all symbols
  - Get Broker Info - Current broker information
  - Get Supported Brokers - List all supported brokers
  - Ping - Test connection latency
- "Clear" button (`:371`).
- Editor, placeholder `{"action": "authenticate", "api_key": "..."}` (`:381`), read-only while disconnected.
- Footer: "Ctrl+Enter to send" (`:389`) and "Send Message" (`:402`, sky), disabled unless authenticated and the body is not empty.
- Ctrl or Cmd + Enter sends from anywhere on the page (a global key listener).

**MessageLog** (`MessageLog.tsx`):
- Header "Message Log" (`:207`) with a count badge.
- Icon buttons "Clear messages" and "Export messages" (`:219-231`), disabled when empty.
- Filter, placeholder "Filter messages..." (`:243`).
- Empty: the glyph "⋄" (`:256`), then "No messages match your search" or "No messages yet" (`:258`), plus "Send a message to see it here" (`:262`).
- Rows:
  - Direction badge: "SENT", "RECEIVED", "ERROR" or "SYSTEM" (`:120-147`).
  - Time "HH:MM:SS.mmm" (`:73-76`).
  - Preview: the raw text or the pretty JSON, cut at 100 characters with "..." (`:154-158`).
  - Click a row to expand it into tokenized JSON. The expand chevron shows on hover only (`:186`).

**Hook messages** (`useWebSocketTester.ts`; they appear as SYSTEM or ERROR rows and in the error strip):

| Kind | Messages |
| --- | --- |
| SYSTEM | "Authentication successful"; "Pong received ({n}ms)"; "Connected to WebSocket server"; "Connection closed unexpectedly: {code}"; "Connection closed: {code}"; "Disconnected by user" |
| ERROR | "Authentication failed: {message}"; "WebSocket error: {message}"; "Failed to get WebSocket configuration"; "No API key found - please generate one at /apikey" (log row "No API key found"); "Authentication error: {err}"; "WebSocket connection error"; "Connection failed: {err}"; "Cannot send message: not connected"; "Failed to send message: {err}" (log row "Failed to send: {err}"); "Cannot ping: not connected" |

The log keeps 1000 messages, newest first. It keeps 100 latency samples. Auto-reconnect is on by default and retries after 3 s. Export writes `websocket-messages-{timestamp}.json` with `exportedAt`, `totalMessages` and `messages`.

**Validation and toasts** (`showToast`, category in brackets):

| Kind | Toasts |
| --- | --- |
| Validation errors (`:135-163`) | "Only same-origin requests are allowed"; "Only /api/ and /playground/ endpoints are allowed"; "Invalid URL format" |
| Success | "Logged out successfully" (analyzer, `:178`); "JSON prettified" (analyzer, `:403`); "Response copied!" (clipboard, `:509`); "API key copied!" (clipboard, `:516`); "Copied as cURL" (clipboard, `:569`); "Message sent" (no category, `WebSocketTesterPanel.tsx:45`) |
| Errors | "Failed to load endpoints" (analyzer, `:270`); "Invalid JSON - cannot prettify" (analyzer, `:405`); "Validation error" (analyzer, `:417`); "Invalid JSON for query parameters" (analyzer, `:453, 554`) |
| Warning | "Please select an endpoint" (analyzer, `:411`) |
| Mode switch (`:520-536`) | "Switched to Live mode" or "Switched to Analyze mode" (analyzer); then, 2 s after entering Analyze, the warning "Analyzer (Sandbox) mode is for testing purposes only" (analyzer, 10 s); on failure the server's message or "Failed to toggle mode" (analyzer) |

**Logout dialog** (`components/auth/LogoutConfirmDialog.tsx`):
- Title "Confirm Logout".
- Body "Are you sure you want to logout? Once logged out:", then four bullets:
  - "All automated orders and running strategies will stop working."
  - "External signals from TradingView, ChartInk, or any other source will not be processed."
  - "Open positions will remain as-is but will not be managed automatically."
  - "All devices connected to this account will be logged out immediately." (in the destructive colour)
- Buttons "Cancel" and "Yes, Logout" (destructive).

**Behaviour to keep**:
- Endpoints come from `/playground/endpoints`; the key from `/playground/api-key`, silently.
- GET turns the body into query parameters. POST sends the CSRF token.
- A network failure shows status 0 and `{"error": message}`.
- cURL copies `curl -X {method} "{url}" \ -H "Accept: application/json"`, plus Content-Type and `-d '{body}'` when the method is not GET.
- A tab is reused when both path and name match. Switching endpoints clears the response.

### A.4 Markets

The page renders whatever list and bodies the server sends, so the market is in the data, not the layout.

| | Indian broker (`zerodha`) | Crypto broker (`deltaexchange`) |
| --- | --- | --- |
| Collection | `collections/openalgo/IN_stock` | `collections/openalgo/crypto` |
| Categories | account 9, orders 16, data 17, utilities 9, websocket 16 | account 6, orders 12, data 15, **utilities 0** (the header still renders: the server always returns the five keys, `blueprints/playground.py:233, 356`), websocket 16 |
| Order body | PlaceOrder: "My Strategy", NSE, NHPC, BUY, MIS, MARKET, quantity "1" | "Crypto Strategy", CRYPTO, BTCUSDFUT, NRML |
| Ticker | GET `/api/v1/ticker/NSE:SBIN` | GET `/api/v1/ticker/CRYPTO:BTCUSDFUT` |
| WS templates | RELIANCE / NSE; multi RELIANCE, TCS, INFY | BTCUSDFUT / CRYPTO; multi BTCUSDFUT, ETHUSDFUT, SOLUSDFUT. Depth 20, 30 and 50 templates are still offered, though Delta serves 5 (section 10). |
| Profile menu today | Holdings shown, Leverage hidden | Holdings hidden, Leverage shown. In v3 the avatar menu is ProfileMenu (Ca2Q, 5 items) and neither appears, so the difference moves to the rail and does not reach this page. |

Names are drawn exactly as served (mixed case is the source's: "funds", "Analyzer Status", "orderbook", "Margin Calculator"). The JSON is never reworded: "product": "NRML" stays in a crypto body (the approved "no Product picker on crypto" is about pickers, not raw API bodies).

### A.5 Today's layout and what is wrong with it

**Classes.**
- The root is `FullWidthLayout`: `h-screen flex flex-col overflow-hidden`.
- Header `h-12`, with no wrap and no breakpoints.
- Sidebar `w-56`: in flow when open; `absolute h-full z-50 -translate-x-full` when closed.
- Main is `flex-1`. Request and response are two `flex-1` columns.
- WebSocket mode has a fixed `w-[450px]` left column.
- The only responsive classes on the page are `sm:inline` / `sm:hidden` on the mode badge (`:713, 716`). No `md:` or `lg:` anywhere in the page or its four components.

**1440 x 900.**
- Header 49.
- Sidebar 224.
- URL bar about 45 and pane headers about 40, leaving a code area about 766 high (about 38 lines).
- Each pane about 607 wide.
- Everything fits. This is the one size the page was built for.

**1024 x 768.** Panes about 399 each; code areas about 634 high; usable.

**390 x 844.**
- The header does not wrap: the logo, the tabs and the right cluster (switch about 170, badge, two toggles, Dashboard, avatar) need about 560 px. With `overflow-hidden` on the root, the avatar, theme toggle and Logout are clipped off the right edge and cannot be reached.
- The sidebar is open by default and in flow, leaving about 83 px per pane.
- In WebSocket mode the 450 left column is wider than the screen and the Message Log is squeezed to zero.

**What is wrong for the person using it.**
1. No broker badge, so the page never says which broker a Send goes to.
2. The account cluster is hand-written: a second copy of the mode toggle with its own toasts, drifting from `AccountControls.tsx`. The toasts here carry the "analyzer" category and the avatar aria says "Open profile menu"; AccountControls uses no category and "Open user menu".
3. Green, sky, purple, orange and red syntax and badges read as money and sides.
4. The tab close button and the message expand chevron exist only on hover.
5. No phone or tablet portrait layout.

### A.6 Proposed v3 layout

**Decisions** (flag each one on the boards for the owner):

- **P1. Terminal frame with one 40 band**, like /trading and the Flow editor (E1):
  - No rail, no top bar, no status strip. The route stays in `FullWidthLayout`.
  - AccountControls (Ca1Y, toolbar variant) replaces the hand-written cluster: broker badge, mode plate, mode switch, theme toggle, avatar.
  - That adds the broker badge, and the plate reads "Live" / "Analyze" (the words the page already uses below 640) instead of "Live Mode" / "Analyze Mode".
  - At implementation the mode toasts lose the "analyzer" category and the avatar's accessible name becomes "Open user menu". Both are behaviour, so both are flagged.
  - The avatar menu becomes ProfileMenu (Ca2Q): Profile, API Key, Connected devices, Docs, Logout. That is the v3 shell rule everywhere; the other 11 entries live in the rail, reached through Dashboard.
- **P2. Dashboard moves to the left of the band**, after the mark and "openalgo", as on /trading and in Flow (E1). Source has it at the right.
- **P3. Tab close is always visible on the current tab and on touch.** Other tabs show it on hover on desktop, as today. The hit area is 20 (44 on touch).
- **P4. Monochrome JSON** everywhere on the page (0.5 `JsonPane`).
- **P5. The status chip is a StatusPill** (0.6). Time and size stay as text with their icons.
- **P6. Phone: the sidebar is a sheet.** It is open on first load, as the source state is. Proposed (behaviour, needs approval): picking an endpoint closes the sheet. Without approval it stays open until the toggle closes it.
- **P7. The WebSocket left column is 448** (source 450, on the 8 grid). On the phone the WebSocket blocks stack.
- **P8. The message expand chevron is always visible** in `text3`.
- **P9. "API Playground [WS-TEST]"** looks like a leftover development marker. Draw the source text and propose "API Playground" (section 9).
- **P10. Send is the one primary in REST mode.** In WebSocket mode: Connect while idle, then Send Message once authenticated. Ping and Disconnect are outline.

**Desktop 1440 x 900 (REST mode)**:

```
x 0                                                                                                 1440
y 0    [=] [#] openalgo | Dashboard | POST quotes * x | POST PlaceOrder x | +    [REST API|WebSocket] zerodha LIVE (o) (*) (T)   band 40, canvas
y 40   +--------------- 224 --+---------------------------------------------------------------------------- 1215 --+
       | [search here      ]  | [POST] http://127.0.0.1:5000/api/v1/quotes                                [ Send ] |  URL bar 48
       |----------------------+-------------------------------------------+-------------------------------------------+
       | ACCOUNT          v   | Body  Headers           JSON   Prettify   | Response  Headers  (200 OK) 126ms 218B cURL [c] |  36
       |  POST Analyzer Status|-------------------------------------------+-------------------------------------------+
       |  POST Analyzer Toggle|  1 {                                      |  1 {                                      |
       |  ...                 |  2   "apikey": "sample-api-key-not-...",  |  2   "data": {                            |
       | ORDERS           >   |  3   "symbol": "RELIANCE",                |  3     "ask": 1543.3,                     |
       | DATA             v   |  4   "exchange": "NSE"                    |  ...                                      |
       |  POST depth          |  5 }                                      | 14 }                                      |
       |  ...                 |                                           |                                           |
       |  POST quotes  (cur)  |                                           |                                           |
       | UTILITIES        >   |                                           |                                           |
       | WEBSOCKET        >   |                                           |                                           |
       |----------------------|                                           |                                           |
       | key ************ o c |               JsonPane, editable          |              JsonPane, read-only          |
y 900  +----------------------+--------------------- 607 -----------------+--------------------- 607 -----------------+
```

- **Band 40** (canvas, bottom hairline; Analyzer adds the 4 px tape above it):
  - IconButton (Ca1D) 28 sidebar toggle.
  - Mark 20 and "openalgo" 14/600.
  - 1 x 20 divider, then Button (CaS) ghost 28 "Dashboard" with Icon `house`, then another divider.
  - `RequestTab`s scrolling sideways (about 700 px at 1440, four tabs of about 170), then IconButton 28 "New request tab".
  - Spacer.
  - Segmented (Ca1I) `options: ["REST API","WebSocket"]`, `mono: false`, size 28, `onCanvas: true`.
  - 12 gap, then AccountControls (Ca1Y) `variant: "toolbar"`, `broker: "zerodha"`, `initial: "T"`.
- **Sidebar 224** (surface, right hairline):
  - Search: Input (Ca1E) `kind: "search"`, size 28, placeholder "search here", padding 8.
  - `EndpointList`, scrolling, 776 high.
  - API key bar 40 (top hairline): Icon `key` 16 `text3`, masked value mono 12 `text2` (dots), IconButtons 24 "Show API key" and "Copy API key".
- **URL bar 48** (surface, bottom hairline): Tag mono "POST", `UrlBar` field (flexible), Button primary 32 "Send" with Icon `send`. Loading swaps the icon for Spinner (CaZ) and dims the button.
- **Panes**: two columns, 607 each, on a 1px hairline.
  - Header 36 (surface, bottom hairline): Tabs (Ca1J) size 28, `stretch: false`, `hairline: false`.
  - Request header, right side: micro label "JSON" and Button ghost 24 "Prettify".
  - Response header, right side: StatusPill plate, "126ms" mono 12 `text2` with Icon `clock` 12, "218B" with Icon `download` 12, Button ghost 24 "cURL" with Icon `terminal`, IconButton 24 "Copy response".
  - Code areas are 776 high (38 lines). The Headers tabs show two lines of key and value in mono 12.
- **Empty and loading**:
  - "No response yet" / "Click Send to make a request" as EmptyState (Ca17, Icon `send`, no action).
  - "No headers to display" as 14 `text2` centred.
  - Loading as Spinner 16 centred.
- **No tab open**: EmptyState centred in the main area. Title "API Playground [WS-TEST]" (proposal "API Playground"), helper "Select an endpoint from the sidebar to get started", action "Generate API Key" (outline) only when there is no key.

**Desktop 1440 x 900 (WebSocket mode)**:
- Band as above with "WebSocket" selected.
- Left column 448 (surface, right hairline, padding 12, gap 12):
  - **Connection block**:
    - Row 1: StatusPill plate ("Authenticated"), spacer, Button outline 28 "Ping" (Icon `zap`, Tooltip "Send ping to measure latency"), Button outline 28 "Disconnect" (or primary "Connect" with Icon `plug` when idle).
    - Row 2: Icon `globe` 12 and the URL mono 12 `text2`.
    - Row 3: "Last:" "38ms" and "Avg:" "41ms" (mono 12, tones per 0.6).
    - Row 4: Switch "Auto-reconnect" (disabled while connected, drawn at 50%).
  - **Error strip** when the hook has an error: InlineAlert (Ca14) `tone: "loss"`, text only.
  - **Composer**:
    - SelectTrigger (Ca1G) 32 placeholder "Select a template...", with Button ghost 28 "Clear" beside it.
    - `JsonPane` editable, flexible height.
    - Footer 40: Kbd (CaX) "Ctrl+Enter" plus " to send" in 12 `text3`, and Button primary 32 "Send Message".
    - The open template list is Menu (Ca1H) with group labels and items "{label} - {description}".
- Right column 991 (surface): **Message Log**.
  - Header 40: "Message Log" 14/600, CountPill (CaW), spacer, IconButtons 28 "Clear messages" and "Export messages".
  - Filter row 40: Input search 28 "Filter messages...".
  - Rows: `MessageRow` 28.
  - Empty: EmptyState with Icon `message-square` (replaces the "⋄" glyph), title "No messages yet", helper "Send a message to see it here".

**Tablet 1024 x 768**: the same frame and structure.
- Band: the Dashboard label collapses to IconButton 28 `house` with Tooltip "Dashboard"; tabs get about 300 px.
- REST: sidebar 224 in flow (open by default, as source), panes 399 each, code areas 644 high.
- WebSocket: left 448, log 575.
- Tablet portrait 768 x 1024 (not a required board): the sidebar overlays the panes at 224 with a scrim, and the panes stack (request 360, response the rest).

**Phone 390 x 844** (new; nothing works today):
1. PhoneStatusBar (Ca55) 62.
2. **Band 1** (48, canvas): IconButton 44 sidebar toggle, IconButton 44 `house` ("Dashboard"), spacer, AccountControls (Ca1Y) `variant: "touch"` without the broker badge (plate, mode switch, theme toggle, avatar). The broker badge moves into the profile menu header on this width, as in Flow E1; flag it.
3. **Band 2** (52): Segmented 44 `stretch: true`, "REST API" / "WebSocket".
4. **Tabs strip** (40): `RequestTab`s scroll sideways, close always visible, "New request tab" at the end.
5. **URL bar** (52): Tag "POST", the path only (`/api/v1/quotes`, host hidden; the full URL in the field's tooltip and the cURL), Button primary 44 "Send".
6. **Request**: header 44 (Tabs "Body" / "Headers", Button ghost 44 "Prettify") and `JsonPane` editable 176 high (8 lines; mono 12; long lines wrap).
7. **Response**:
   - Header 44: Tabs "Response" / "Headers", Button ghost 44 "cURL", IconButton 44 "Copy response".
   - Meta line 28: StatusPill "200 OK", "126ms", "218B".
   - `JsonPane` read-only, the rest (264, 13 lines).
8. **Sidebar sheet** (P6): a left sheet 320 wide from under band 1 to the bottom, on `overlay` with a scrim over the rest. Search Input 44, `EndpointList` rows 44, key bar 52 with IconButtons 44.

Phone WebSocket mode: under bands 1 and 2, the blocks stack.
- Connection block, about 172: row 1 StatusPill plus Button 44 Connect (or Disconnect and Ping); URL; latency; Switch row 44.
- Composer, about 264: SelectTrigger 44 and Clear 44; editor 160; footer with "Ctrl+Enter to send" and Send Message 44.
- Message Log: header 44, filter 44, rows 44. The first two rows sit above the fold.

**Component map**:

| Region | Library component (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Band | AccountControls (Ca1Y toolbar, touch), Segmented (Ca1I), Button (CaS ghost), IconButton (Ca1D), Tag (CaT), Tooltip (Ca12) | `DevToolBand`, `RequestTab`, mark placeholder | 0.5 |
| Profile and logout | ProfileMenu (Ca2Q), Dialog (Ca15, 440, `closable: false`), Button (CaS secondary "Cancel", danger "Yes, Logout") | | standard |
| Sidebar | Input (Ca1E search), Tag (CaT), IconButton (Ca1D) | `EndpointList`, key bar | 0.5 |
| URL bar | Tag, Button (CaS primary) | `UrlBar` | 0.5 |
| Panes | Tabs (Ca1J), StatusPill (CaV), Button (CaS ghost 24), IconButton, EmptyState (Ca17), Spinner (CaZ) | `JsonPane` | 0.5 |
| WebSocket | StatusPill, Button, Switch (Ca1K), InlineAlert (Ca14), SelectTrigger (Ca1G), Menu (Ca1H), Kbd (CaX), CountPill (CaW), Input, EmptyState | `JsonPane`, `MessageRow`, connection block layout | 0.5 |
| Toasts | Toast (Ca13) | | |
| Phone | PhoneStatusBar (Ca55), AccountControls (touch), Segmented, Button 44 | bands 1 and 2, sidebar sheet | no phone part fits a code tool |

**Boards to draw** (each in Live dark, Live light, Analyzer):
1. Desktop REST, default.
   - Tabs "quotes" (current, modified) and "PlaceOrder".
   - Sidebar with account expanded, orders collapsed by the trader, data expanded with "quotes" current, utilities and websocket collapsed.
   - Key masked. Response 200 OK. Analyzer look: the plate reads "Analyze" and nothing else differs.
2. Desktop REST, first visit: no key (key bar "No API key"), no tab open, the empty state with "Generate API Key".
3. Desktop REST, states on one board:
   - "400 Error" response.
   - Loading (Send with Spinner).
   - The "Copied as cURL" toast.
   - The profile menu open.
   - The Confirm Logout dialog over a scrim.
4. Desktop WebSocket, authenticated: log with the sample rows, one row expanded, latency shown.
5. Desktop WebSocket, idle: "Disconnected", primary "Connect", composer read-only, empty log.
6. Tablet 1024 x 768: boards 1 and 4.
7. Phone:
   - REST with the sidebar sheet open (first load).
   - REST with the quotes response.
   - WebSocket authenticated.
8. **Crypto row** (`deltaexchange`), desktop:
   - REST with the crypto list (utilities header with nothing under it when expanded) and the PlaceOrder tab current with the crypto body and response.
   - WebSocket with "Subscribe Quote" loaded for BTCUSDFUT.

### A.7 Sample data

Session 17 Dec 2026, 14:35 IST. User "trader", avatar initial **T**. Broker badge `zerodha` (crypto `deltaexchange`). Host `http://127.0.0.1:5000` and `ws://127.0.0.1:8765` are the documented loopback defaults (`app.py:750`, the Bruno files); they are not a user's address. Key: `sample-api-key-not-real-0000000000000000`, masked in the key bar as 24 dots.

**Indian endpoint list** (method, name, path), in the server's order:
- account (9): POST Analyzer Status `/api/v1/analyzer`; POST Analyzer Toggle `/api/v1/analyzer/toggle`; POST Charges `/api/v1/charges`; POST funds `/api/v1/funds`; POST holdings `/api/v1/holdings`; POST Margin Calculator `/api/v1/margin`; POST orderbook; POST positionbook; POST tradebook.
- orders (16): BasketOrder, CancelAllOrder, CancelGTTOrder, CancelOrder, CloseAllPositions (`/api/v1/closeposition`), gttorderbook, ModifyGTTOrder, ModifyOrder, openposition, Options Multi Order, Options Order, Order Status, PlaceGTTOrder, PlaceOrder, PlaceSmartOrder, SplitOrder (all POST).
- data (17): depth, Expiry, history (DB source), history (EOD), history (intraday) (all three `/api/v1/history`), GET Instruments, intervals, Multi Option Greeks, multiquotes, Option Chain, Option Greeks, Option Symbol, quotes, Search, Symbol, Synthetic Future, GET Ticker `/api/v1/ticker/NSE:SBIN` (the rest POST).
- utilities (9): GET chart_get `/api/v1/chart`, POST chart_update `/api/v1/chart`, Discord Notify, Market Holidays, Market Timings, Ping, Slack Notify, Telegram Notify, WhatsApp Notify.
- websocket (16, all WS `ws://127.0.0.1:8765`): Get Broker Info, Get Supported Brokers, Ping (Latency Test), Subscribe Depth 20 Levels (Mode 3), Subscribe Depth 30 Levels (Mode 3), Subscribe Depth 5 Levels (Mode 3), Subscribe Depth 50 Levels (Mode 3), Subscribe LTP (Mode 1), Subscribe Multiple Symbols, Subscribe Quote (Mode 2), Unsubscribe All, Unsubscribe Depth (Mode 3), Unsubscribe Depth 50 Levels (Mode 3), Unsubscribe LTP (Mode 1), Unsubscribe Quote (Mode 2), WebSocket Authenticate.

**Crypto endpoint list**:
- account (6): charges, funds, margin, orderbook, positionbook, tradebook.
- orders (12): BasketOrder, CancelAllOrder, CancelOrder, CloseAllPositions, ModifyOrder, openposition, optionsmultiorder, optionsorder, orderstatus, PlaceOrder, PlaceSmartOrder, SplitOrder.
- data (15): depth, expiry, history (EOD), history (intraday), GET instruments, intervals, multioptiongreeks, multiquotes, optionchain, optiongreeks, optionsymbol, quotes, search, symbol, GET ticker `/api/v1/ticker/CRYPTO:BTCUSDFUT`.
- utilities (0).
- websocket (16): as Indian.

**Board 1, tab "quotes"**: the Bruno default is SBIN; the trader changed it to RELIANCE, so the tab shows the modified dot.

Request body:
```json
{
  "apikey": "sample-api-key-not-real-0000000000000000",
  "symbol": "RELIANCE",
  "exchange": "NSE"
}
```

Response: "200 OK", "126ms", "218B". The keys come in the order Flask's `jsonify` sends them (sorted):
```json
{
  "data": {
    "ask": 1543.3,
    "bid": 1543.2,
    "high": 1548.9,
    "low": 1524.4,
    "ltp": 1543.25,
    "oi": 0,
    "open": 1528,
    "prev_close": 1526.4,
    "volume": 4821000
  },
  "status": "success"
}
```

**Board 3, "400 Error"**: body symbol "RELIANCEX". Response `{"message": "Symbol 'RELIANCEX' not found for exchange 'NSE'. Please verify the symbol name and ensure master contracts are downloaded.", "status": "error"}` (`services/quotes_service.py:36`), "94ms", "164B".

**Tab "PlaceOrder"** (Indian, unmodified): `{"apikey": "sample-api-key-not-real-0000000000000000", "strategy": "My Strategy", "exchange": "NSE", "symbol": "NHPC", "action": "BUY", "product": "MIS", "pricetype": "MARKET", "quantity": "1", "price": "0", "trigger_price": "0", "disclosed_quantity": "0"}`, pretty-printed (13 lines).

**Crypto board, PlaceOrder**:
- Body as above with "strategy": "Crypto Strategy", "exchange": "CRYPTO", "symbol": "BTCUSDFUT", "product": "NRML".
- Live response `{"orderid": "781245096", "status": "success"}` (made up).
- Analyzer look `{"mode": "analyze", "orderid": "26121752508412", "status": "success"}`. The sandbox id is the date and the milliseconds of the day, `sandbox/order_manager.py:1494-1505`.

**WebSocket board** (Message Log, newest first; "Last: 38ms", "Avg: 41ms"):

| Dir | Time | Preview |
| --- | --- | --- |
| RECEIVED | 14:35:09.204 | `{"type":"market_data","symbol":"RELIANCE","exchange":"NSE","mode":2,"broker":"zerodha","data":{"ltp":1...` |
| RECEIVED | 14:35:08.951 | `{"type":"subscribe","status":"success","subscriptions":[{"symbol":"RELIANCE","exchange":"NSE","status"...` |
| SENT | 14:35:08.902 | `{"action": "subscribe", "symbol": "RELIANCE", "exchange": "NSE", "mode": 2}` |
| SYSTEM | 14:35:06.640 | `{ "message": "Pong received (38ms)" }` |
| SENT | 14:35:06.602 | `{ "_pingId": "ping-1765962306602-k3x9q2m1a", "action": "ping", "timestamp": 1765962306602 }` |
| SYSTEM | 14:34:51.318 | `{ "message": "Authentication successful" }` |
| SENT | 14:34:51.210 | `{ "action": "authenticate", "api_key": "sample-api-key-not-real-0000000000000000" }` |
| SYSTEM | 14:34:51.188 | `{ "message": "Connected to WebSocket server" }` |

Expanded row: the market data message pretty-printed, with `"ltp": 1543.25, "open": 1528.0, "high": 1548.9, "low": 1524.4, "close": 1526.4, "volume": 4821000` in `data` (shape from `websockets.md:101-114`).

Crypto composer: "Subscribe Quote" loaded, `{"action": "subscribe", "symbol": "BTCUSDFUT", "exchange": "CRYPTO", "mode": 2}`.

---

## B. /websocket/test (and /20, /30, /50)

### B.1 Who comes here and what they come to do

Someone checking that the broker's market data feed reaches OpenAlgo: after a broker change, a new broker integration, an upgrade, or when a chart looks frozen. They connect a separate socket to the proxy, search and add a few symbols, subscribe them in LTP, Quote or Depth, and watch the prices tick, the depth fill and the console for auth or subscription errors. The /20, /30 and /50 pages ask for that many depth levels and prove whether the broker serves them. The page can also subscribe to the account's order updates.

### B.2 Above the fold

| Size | Must be above the fold | May be lower |
| --- | --- | --- |
| 1440 x 900 | Connection band (status, Auto-reconnect, Connect); Messages, Symbols and Status; the symbol search and exchange filter; the symbol chips; the bulk buttons; the first two cards whole with the depth ladder of the first; the console's newest lines; the Order Updates header with its state | Later cards (the card region scrolls); older order rows |
| 1024 x 768 | Band; stats; search and chips; bulk buttons; the first card whole; the console's newest lines; the Order Updates header | Second card onward |
| 390 x 844 | Band row 1 (Tag, status, Connect) sticky; Auto-reconnect; stats; search and exchange; chips; bulk buttons; the first card's LTP and change | OHLCV and depth of the first card, later cards, Order Updates, Console |

### B.3 Inventory (exact wording)

**Helpers**:
- `formatPrice`: `en-IN`, exactly 2 decimals (`WebSocketTest.tsx:105-110`).
- `formatVolume`: "{x.xx}Cr" from 1,00,00,000, "{x.xx}L" from 1,00,000, "{x.x}K" from 1,000, else the plain number (`:112-117`).
- `formatTime`: `en-IN` "HH:MM:SS", or "--:--:--" (`:119-127`).
- Depth quantities use the browser locale (`:233`, `toLocaleString()` with no locale).
- Page props: `depthLevel` (default 5). `formatCurrency = makeFormatCurrency(user.broker)` for the LTP only (`:244`).

**Header** (`:789-876`):
- `sticky top-0 z-40`, a second `container mx-auto px-4 py-4`.
- A cyan icon tile with a status orb.
- h1 "WebSocket Console" with a badge: "TEST", or "DEPTH {n}" above 5.
- Sub line: "Real-time market data testing interface (independent connection)", or "{n}-level market depth testing (broker dependent)".
- At the right:
  - Switch "Auto-reconnect" (default on).
  - Button "Connect" (cyan gradient), "Connecting" while busy, or "Disconnect" (rose outline).
  - Status text "Authenticated" / "Connected" / "Offline".

**Stats** (`:880-903`, `grid-cols-2 md:grid-cols-3`), each a card with an icon:
- "Messages": the count, sub "{x.x}s ago" or "--".
- "Symbols": the count, sub "{n} subscribed".
- "Status": "Ready" / "Pending" / "Offline", with an orb.

**Symbols card** (`:906-1046`):
- Search, placeholder "Search symbols..." (`:914`).
  - 2 characters minimum, 200 ms debounce, 8 results from `/search/api/search`.
  - Each result shows symbol, name and an exchange badge.
- Exchange select, placeholder "All Exchanges" (`:956`), first item "All Exchanges" (`:959`), then the broker's trading exchanges (indices removed); `w-full lg:w-40`.
- Chips "{EXCHANGE}:{SYMBOL}" with a dot when subscribed and a remove X (no accessible name). Empty: "No symbols. Search to add." (`:994`).
- Bulk buttons:
  - "LTP All" (`:1007`)
  - "Quote All"
  - "Depth All", or "Depth {n} All" above 5
  - "Unsub All" (`:1035`)
  - "Clear All" (`:1043`)
  - The first four are disabled while not connected.
- Symbols persist in local storage `ws_test_symbols` (`:749-766`).

**Order Updates card** (`:1049-1178`):
- h2 "Order Updates" (`:1053`) with an orb when subscribed.
- Helper "Live — fills, rejections and cancels stream here" when subscribed, else "Real-time order status stream (no symbols needed)" (`:1057`).
- Buttons "Clear" (when there are rows) and "Subscribe" / "Unsubscribe" (disabled until authenticated).
- Empty: "Waiting for order events… place, fill, reject or cancel an order to see updates." when subscribed, else "Subscribe, then order status changes (from the broker feed or analyzer mode) appear here in real time." (`:1100-1101`).
- Table columns (`:1108-1116`):
  - "Time"
  - "Order ID"
  - "Symbol" (exchange 10 px below)
  - "Action" (BUY emerald, SELL rose)
  - "Type" ("{pricetype} · {product}")
  - "Status" (uppercase badge)
  - "Filled" ("{filled}/{qty}", right)
  - "Avg Price" (formatted, or "--" when zero, right; `:1167`)
  - "Info" (the rejection reason, else "sandbox" when the event's mode is analyze, else the broker; truncated at 200 px; `:1170`)
- Keeps 100 rows (`:522`).

**Market cards** (`:1181-1383`, `grid-cols-1 lg:grid-cols-2`):
- Live while the last tick is under 5 s old: cyan border, a gradient line, an orb.
- Header:
  - An expand chevron (it only reveals OHLCV before the first tick).
  - "{EXCHANGE}:{SYMBOL}" mono `text-lg`.
  - Toggles "LTP", "Quote", "Depth" ("D{n}" above 5), 10 px bold.
- Body:
  - "LTP" (10 px uppercase) over a `text-3xl` value (`formatCurrency`, or "---" `:1260`).
  - A change pill "+x.xx%" with a trend icon. It defaults a missing change to 0, so an LTP-only card can show "+0.00%" (`:1183-1184`).
- OHLCV cells (`:1285-1311`):
  - "Open"
  - "High" (emerald)
  - "Low" (rose)
  - "Close"
  - "Vol"
  - 8 px labels; "--" when missing.
- Depth disclosure (collapsed by default) "Market Depth ({buy levels}/{sell levels})" (`:1328`). Open: columns "Bids" and "Asks" (9 px labels with arrows), sliced to the page's level, `max-h-[400px]` scrolling (`:1333-1354`).
- Timestamp mono 10 px (`formatTime`).

**Console** (`:1386-1457`):
- "Console" with a count badge (raw count when Raw is shown).
- A button that reads "Raw" while parsed lines show and "Parsed" while raw lines show (Settings2 icon).
- Clear (trash icon, no label, no accessible name).
- Body `h-56` mono 12, auto-scroll to the newest line at the bottom.
- Empty: "Waiting for events..." (parsed, `:1437`), "No raw messages..." (raw, `:1428`).
- Parsed keeps 200 lines; raw keeps 100 lines as "[{time}] {message as received}".

**Console messages** (`logEvent`):
- "Already connected" (warn)
- "Initiating connection..."
- "Connecting to {wsUrl}"
- "Connection established" (success)
- "Auth request sent"
- "No API key found - visit /apikey" (error)
- "Auth error: {err}" (error)
- "Disconnected (code: {code})" (error if not clean)
- "Auto-reconnect in 3s..." (warn)
- "Connection error"
- "Parse error"
- "Connection failed: {err}"
- "Disconnected by user"
- "Authenticated: {user_id} @ {broker}" (success)
- "Auth failed: {message}"
- "Subscribed" / "Sub error: {message}"
- "Unsubscribed"
- "Subscribed to order updates" / "Order sub error: {message}"
- "Unsubscribed from order updates"
- "Order {orderid} {status} ({symbol})" (error tone if rejected, else data)
- "Error: {message}"
- "Unsubscribing order updates..." / "Subscribing order updates..."
- "Sub: {EXCHANGE}:{SYMBOL} [{mode}]"
- "Unsubscribed all"
- "Added: {key}" (success)
- "Removed: {key}"
- "Cleared all symbols"

Market data ticks are not logged in Parsed, only in Raw.

**Toasts** (error, no category): "Not connected" (`:540, 554`), "Add symbols first" (`:625`), "Already added" (`:683`).

**Background**: a noise texture over the page (`:780-785`). v3 drops it (spec: no textures, grounds come from tokens).

### B.4 Markets

| | Indian (`zerodha`) | Crypto (`deltaexchange`) |
| --- | --- | --- |
| Exchange filter | "All Exchanges", NSE, BSE, NFO, BFO, CDS, MCX, NCO (Zerodha's list minus the index codes; `hooks/useSupportedExchanges.ts:20-25, 57-60` removes NSE_INDEX, BSE_INDEX, MCX_INDEX, CDS_INDEX, GLOBAL_INDEX) | "All Exchanges", CRYPTO |
| LTP | "₹1,543.25" | "$98,412.50" |
| OHLC, depth prices, avg price | `en-IN`, 2 decimals | `en-IN`, 2 decimals in the source. Approved (finding 3): international grouping outside Indian exchanges. BTC prices under 1,00,000 read the same either way. |
| Volume | "48.21L" | Source "18.43L". **Approved (finding 2): "1.84M"**. Draw the approved word and mark it "Approved word change" on the board. |
| Depth levels | 5 (zerodha); 20 for dhan; 50 for fyers | 5 only. A crypto trader on /20, /30 or /50 sees "Market Depth (5/5)" under a "DEPTH n" header (section 10). |
| Info column | "zerodha" | "deltaexchange" |

**Currency.** Spec 7.1 says figures carry no currency glyph unless money is labelled, and then it comes from the broker as a quiet slot. The LTP is the one figure the source labels with a currency. Draw the glyph as a quiet slot in 18 `text3` before the 30 mono value ("₹" or "$"); never a drawn-in rupee sign on a crypto board.

### B.5 Today's layout and what is wrong with it

**Classes.**
- Inside `Layout`'s `main.container mx-auto px-4 py-6`, the page opens its own `min-h-screen` root with a sticky header (`sticky top-0 z-40`) and a second `container mx-auto px-4`. So the content is 1216 wide at 1440, with 112 px blank each side.
- Stats `grid-cols-2 md:grid-cols-3`.
- Search row `flex-col lg:flex-row`, select `w-full lg:w-40`.
- Order table in `overflow-x-auto`.
- Cards `grid-cols-1 lg:grid-cols-2`.
- Console `h-56`.

**1440 x 900** (estimated):
| Band | y (px) |
| --- | --- |
| Navbar | 0 to 57 |
| Page header | 81 to 162 |
| Stats | 186 to 295 |
| Symbols card | 319 to 487 |
| Order Updates (empty) | 511 to 619 |
| First card row | 643 to about 898 |
| Console | starts below the fold |

A trader who fails to authenticate sees only "Offline" or "Connected"; the reason ("No API key found - visit /apikey", "Auth failed: ...") is in the console, below the fold.

**1024 x 768.**
- Same stack; the first card starts at about 643, so only its header and LTP show.
- Depth, when opened, is entirely below the fold.

**390 x 844.**
- The header row does not wrap, so the 48 tile, title, badge, sub line, switch, button and status overflow the width.
- Stats 2 + 1.
- The search stacks.
- The bulk buttons wrap to three rows.
- Cards one column.
- The bottom nav covers the last 64 px.

**What is wrong.**
1. On scroll the header, with Connect and the status, slides under the app navbar (z-40 under z-50).
2. Double container: 1216 of 1440 used.
3. The console, the only place errors appear, is below the fold at every size.
4. About 86 hardcoded palette classes (`recon/pages-terminals.md`): cyan, emerald, rose, amber, violet. Green and red are used for High and Low, bids and asks, BUY and SELL, connection states and log lines.
5. The depth ladder, the reason for the /20 to /50 pages, starts collapsed and below the fold.
6. 8 to 10 px labels (spec minimum 12).
7. The Raw / Parsed button names the view you are not looking at.

### B.6 Proposed v3 layout

**Decisions** (flag on the boards):

- **W1. App shell, full width, panels tiled on hairlines**, no cards with gaps. The stream band is fixed at the top of the page body; the card region and the console scroll inside.
- **W2. Two columns.**
  - Left (360): the controls (stats, symbols) and the Console.
  - Right: the market cards and, at the bottom, Order Updates.
  - The Console moves up from the foot of the page into permanent view; Order Updates moves below the cards (it is the same stream /websocket/order shows full size).
- **W3. Parsed / Raw becomes a Segmented control** ("Parsed", "Raw") that shows both words with the current one selected. Same two states, same labels.
- **W4. Depth open on the depth boards.** The source default (collapsed) stays. The /20, /30 and /50 boards draw the ladder open on the first card, because that is the state a trader goes there to read.
- **W5. Colour per 0.6**: High and Low neutral, bids and asks in side colours, statuses as StatusPill, all bulk buttons outline.
- **W6. Labels at 12 minimum.** The micro labels ("LTP", "OPEN", "BIDS") are 12/500 uppercase `text3`, per the spec type scale.
- **W7. Connect is the one primary**, in the band. Once connected it is "Disconnect" (outline), and "Subscribe" in the Order Updates header becomes primary until subscribed.
- **W8. The approved market words on crypto boards** (B.4).

**Desktop 1440 x 900** (body 1200 x 824; y from the top of the body):

```
x 240 (rail)                                                                                              1440
y 0    StreamBand 48: [TEST] Real-time market data testing interface (independent connection)   Auto-reconnect (o) (Authenticated) [Disconnect]
y 48   +---- 360 ---------------------------+---- 839 ----------------------------------------------------------+
       | MESSAGES      SYMBOLS      STATUS   | NSE:RELIANCE (.)   [LTP][Quote][Depth] | NSE:SBIN (.)  [LTP][Quote][Depth] |
       | 862           4            Ready    | LTP                                   | LTP                             |
       | 0.2s ago      4 subscribed          | ₹ 1,543.25                  +1.10%    | ₹ 872.85               +1.08%   |
       |--------------------------------------| OPEN   HIGH   LOW    CLOSE  VOL      | OPEN  HIGH  LOW  CLOSE  VOL     |
       | Symbols                         4    | ...                                    | ...                             |
       | [Search symbols...               ]   | v Market Depth (5/5)                   | 14:35:08                        |
       | [All Exchanges                 v]    | BIDS              ASKS                 |---------------------------------|
       | NSE:RELIANCE . x  NSE:SBIN . x       | 1,543.20  1,250   1,543.30    980      | NFO:NIFTY29DEC26FUT (.) ...      |
       | NFO:NIFTY29DEC26FUT . x  ...         | ...                                    |                                 |
       | [LTP All] [Quote All] [Depth All]    | 14:35:08                               |                                 |
       | [Unsub All] [Clear All]              |                                        |                                 |
       |--------------------------------------+---------------------------------------+---------------------------------|
       | Console  42        [Parsed|Raw] [t]  | Order Updates (.) Live: fills...        [Clear] [Unsubscribe]         |
       | [14:34:51] Initiating connection...  | TIME  ORDER ID  SYMBOL  ACTION  TYPE  STATUS  FILLED  AVG PRICE  INFO  |
       | ...                                  | (empty state or rows, 28 each)                                         |
y 824  +--------------------------------------+------------------------------------------------------------------------+
```

- **StreamBand 48** (0.5):
  - Tag "TEST" ("DEPTH 20", "DEPTH 30", "DEPTH 50" on the variants).
  - Sub line 14 `text2`.
  - Switch "Auto-reconnect".
  - StatusPill plate per 0.6.
  - Button 32: primary "Connect" (Icon `plug`); "Connecting" with Spinner, disabled; or outline "Disconnect".
- **Left column 360** (surface, right hairline):
  - StatStrip (Ca30) `size: "md"`, `divide: "bottom"`, `padding: 12`, items "Messages" (value, caption "0.2s ago"), "Symbols" (value, caption "4 subscribed"), "Status" (value "Ready"). The source orb on Status is dropped: the band's StatusPill carries the state. About 64 high.
  - **Symbols** SectionPanel (Ca29), header 36, title "Symbols" with CountPill (a v3 header; the source card has no title, so this one word is new, flagged), padding 12:
    - Input (Ca1E) search 32 "Search symbols...", full width. The result list is a Popover (Ca16) 336 wide with rows: symbol mono 14/500, name 12 `text2`, exchange Tag.
    - SelectTrigger (Ca1G) 32 "All Exchanges", full width, mono items.
    - `SymbolChip`s wrapping, or 14 `text3` "No symbols. Search to add.".
    - Bulk buttons, outline 28, wrapping three and two.
    - About 276 high.
  - **Console** SectionPanel, header 36:
    - Title "Console" with CountPill.
    - Actions: Segmented 24 "Parsed" / "Raw", `mono: false`; IconButton 24 `trash-2`, Tooltip "Clear". The source button has no name; give it the Tooltip text "Clear" and flag it as an accessible-name addition.
    - Body `ConsoleLog`, about 400 high (20 lines).
- **Right column 839**:
  - Card region (surface, scrolls, about 596 high). Two columns of 419 on hairlines; each cell is a `QuoteCard`:
    - **Header 40**: chevron IconButton 24, symbol mono 14/500 as "{EXCHANGE}:{SYMBOL}", live dot, spacer, the three `ModeToggle`s.
    - **LTP block**: micro "LTP"; value mono 30/36 500 with the currency slot; SignedValue (Ca1W) 14 percent only ("+1.10%") at the right. "---" before the first tick.
    - **OHLCV**: five cells on `raised`, radius 4, gap 8. Micro labels "OPEN", "HIGH", "LOW", "CLOSE", "VOL"; values mono 12/500 `text`; "--" when missing.
    - **Depth disclosure** 24: chevron and "Market Depth (5/5)" 12 `text2`. Open: `DepthLadder`.
    - **Timestamp** mono 12 `text3`.
    - Heights: about 232 closed, about 404 with 5 levels open.
  - **Order Updates** SectionPanel, 180 high, top hairline:
    - Header 40: title "Order Updates", the stream dot (StatusPill `done` tone) when subscribed, meta 12 `text2` with the helper text, actions Button ghost 28 "Clear" (when rows exist) and Button 28 "Subscribe" (primary once authenticated, secondary while disabled) or outline "Unsubscribe".
    - Body: DataTable (Ca2Z) rows 28. Column widths:
      | Column | Width | Cell |
      | --- | --- | --- |
      | Time | 64 | mono |
      | Order ID | 112 | mono |
      | Symbol | 176 | SymbolCell (Ca1X) size 12 with exchange Tag |
      | Action | 48 | Tag buy or sell |
      | Type | 96 | text 12, "MARKET · MIS" |
      | Status | 104 | StatusPill |
      | Filled | 64 | right, mono |
      | Avg Price | 80 | right, mono |
      | Info | about 95 | flexible, truncates, Tooltip with the full text |
    - Empty: 14 `text2` centred, the source sentence.

**Depth variant boards**:
- `/20`: broker badge `dhan`. RELIANCE ladder open with 20 levels: the ladder shows about 13 rows in its 400 and scrolls, and the card region scrolls.
- `/50`: broker badge `fyers`, 50 levels, the scroll thumb visible.
- `/30`: broker badge `zerodha`, ladder open showing "Market Depth (5/5)" under the "DEPTH 30" Tag, toggles "D30", button "Depth 30 All". This is the honest fallback; note it on the board.

**Tablet 1024 x 768** (body 968 x 692):
- Band 48 (the sub line truncates).
- Left column 300:
  - Stats: three cells of 100.
  - Symbols panel: chips one or two per row; bulk buttons in rows of two.
  - Console: the rest, about 270, 11 lines.
- Right 667: cards one per row (the five OHLCV cells need about 76 px each).
- Order Updates 180 at the bottom: the table keeps its nine columns and scrolls sideways with Time pinned.

**Phone 390 x 844** (body 390 x 644, scrolls):
1. **StreamBand, sticky** at the top of the body, two rows on `surface` with a bottom hairline:
   - Row 1 (52): Tag "TEST", StatusPill, spacer, Button 44 "Connect" (primary) or "Disconnect".
   - Row 2 (44): Switch "Auto-reconnect" at the left.
   - The sub line moves under the band as 12 `text2`, wrapping (2 lines).
2. StatStrip, three cells across (130 each), `size: "md"`.
3. Search Input 44 (full width), then SelectTrigger 44 "All Exchanges".
4. Chips, one scrolling row, 44 hit areas.
5. Bulk buttons, one scrolling row of outline 44.
6. Cards, one column, full width:
   - The header puts the toggles on a second line (44 targets).
   - OHLCV as five cells (70 each, values mono 12).
   - Depth ladder as desktop, rows 32.
7. Order Updates as PhoneListRow (Ca52) rows:
   - Line 1: SymbolCell, side Tag, StatusPill at the right.
   - Line 2: "MARKET · MIS · 250/250 · 1,531.40" mono 12.
   - Line 3: time, order id and info in 12 `text3`.
8. Console 224 high, Segmented 44.

Above the fold: band (96), sub (40), stats (64), search and exchange (100), chips (52), bulk (56). The first card's header and LTP start at about 410.

**Component map**:

| Region | Library component (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Frame | BooksShell (Ca6A), AppShell (Ca39), Rail (Ca25, nothing lit), AccountControls (Ca1Y), StatusStrip (Ca2K), PhoneTopBar (Ca32), PhoneBottomBar (Ca33, `menu`) | | 0.4 |
| Band | Tag (CaT), Switch (Ca1K), StatusPill (CaV), Button (CaS), Spinner (CaZ) | `StreamBand` | 0.5 |
| Stats | StatStrip (Ca30) | | |
| Symbols | SectionPanel (Ca29), CountPill (CaW), Input (Ca1E), Popover (Ca16), SelectTrigger (Ca1G), Menu (Ca1H), Button (CaS outline) | `SymbolChip` | 0.5 |
| Cards | SignedValue (Ca1W), IconButton (Ca1D) | `QuoteCard`, `ModeToggle`, `DepthLadder` | 0.5 |
| Order Updates | SectionPanel, DataTable (Ca2Z), SymbolCell (Ca1X), Tag, StatusPill, Tooltip (Ca12); phone PhoneListRow (Ca52) | | |
| Console | SectionPanel, Segmented (Ca1I), IconButton | `ConsoleLog` | 0.5 |
| Toasts | Toast (Ca13) | | |

**Boards to draw** (each in Live dark, Live light, Analyzer):
1. Desktop /websocket/test, authenticated:
   - Four symbols, RELIANCE with Depth open.
   - Order Updates subscribed and waiting.
   - Console parsed.
2. Desktop, offline first visit:
   - Chips restored from storage.
   - Cards with "---" and "--".
   - Status "Offline", primary "Connect".
   - Console "Waiting for events...".
   - Order Updates empty, unsubscribed.
3. Desktop /20 (`dhan`), /30 (`zerodha` fallback), /50 (`fyers`): one board each, as states.
4. Desktop error state:
   - "Disconnected (code: 1006)" and "Auto-reconnect in 3s..." in the console.
   - The band "Offline".
   - Cards stale: no live dots, toggles still on (0.3 item 14).
5. Desktop console Raw.
6. Tablet 1024 x 768: board 1.
7. Phone: board 1 at scroll top; scrolled to the depth ladder.
8. **Crypto row** (`deltaexchange`), desktop: board 1 with the crypto symbols, depth 5, approved volume words.

### B.7 Sample data

Session 17 Dec 2026 14:35 IST, user "trader" (T), broker `zerodha` unless the board says otherwise. Stats: Messages "862", "0.2s ago"; Symbols "4", "4 subscribed"; Status "Ready". (The source prints the count without a separator; keep counts under 1,000 on boards.)

**Cards** (Quote mode on all four, Depth also on RELIANCE). "Close" in Quote mode is the previous close. Timestamps "14:35:08".

| Card | LTP | Change | Open | High | Low | Close | Vol |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE:RELIANCE | ₹ 1,543.25 | +1.10% | 1,528.00 | 1,548.90 | 1,524.40 | 1,526.40 | 48.21L |
| NSE:SBIN | ₹ 872.85 | +1.08% | 866.10 | 874.40 | 864.25 | 863.55 | 91.84L |
| NFO:NIFTY29DEC26FUT | ₹ 26,081.00 | +0.59% | 25,958.00 | 26,104.50 | 25,941.20 | 25,928.70 | 32.15L |
| NFO:NIFTY29DEC2626000CE | ₹ 184.35 | +29.60% | 146.00 | 192.80 | 139.55 | 142.25 | 4.86Cr |

**RELIANCE depth.** Levels 1 to 5 are the depth 5 board; all 20 are the /20 board (`dhan`). Bars scale to the side's largest quantity (bids 8,660, asks 8,745 over 20 levels; bids 5,960, asks 4,380 over 5).

| Level | Bid price | Bid qty | Ask price | Ask qty |
| --- | --- | --- | --- | --- |
| 1 | 1,543.20 | 1,250 | 1,543.30 | 980 |
| 2 | 1,543.15 | 2,310 | 1,543.35 | 1,640 |
| 3 | 1,543.10 | 1,875 | 1,543.40 | 2,205 |
| 4 | 1,543.05 | 3,420 | 1,543.45 | 1,190 |
| 5 | 1,543.00 | 5,960 | 1,543.50 | 4,380 |
| 6 | 1,542.95 | 5,745 | 1,543.55 | 4,640 |
| 7 | 1,542.90 | 8,660 | 1,543.60 | 3,505 |
| 8 | 1,542.85 | 4,140 | 1,543.65 | 3,365 |
| 9 | 1,542.80 | 2,185 | 1,543.70 | 8,240 |
| 10 | 1,542.75 | 7,620 | 1,543.75 | 7,610 |
| 11 | 1,542.70 | 5,930 | 1,543.80 | 7,170 |
| 12 | 1,542.65 | 3,245 | 1,543.85 | 1,525 |
| 13 | 1,542.60 | 675 | 1,543.90 | 2,945 |
| 14 | 1,542.55 | 4,330 | 1,543.95 | 8,745 |
| 15 | 1,542.50 | 8,040 | 1,544.00 | 4,695 |
| 16 | 1,542.45 | 2,980 | 1,544.05 | 5,535 |
| 17 | 1,542.40 | 8,615 | 1,544.10 | 3,650 |
| 18 | 1,542.35 | 6,955 | 1,544.15 | 7,405 |
| 19 | 1,542.30 | 7,815 | 1,544.20 | 4,510 |
| 20 | 1,542.25 | 1,805 | 1,544.25 | 6,040 |

/50 (`fyers`): continue both sides in steps of 0.05 to level 50 (bid 1,540.75, ask 1,545.75), with quantities between 400 and 9,000. Header "Market Depth (50/50)".

**Console, Parsed** (oldest at the top):
```
[14:34:51] Initiating connection...
[14:34:51] Connecting to ws://127.0.0.1:8765
[14:34:51] Connection established
[14:34:51] Auth request sent
[14:34:51] Authenticated: trader @ zerodha
[14:34:58] Sub: NSE:RELIANCE [Quote]
[14:34:58] Sub: NSE:SBIN [Quote]
[14:34:58] Sub: NFO:NIFTY29DEC26FUT [Quote]
[14:34:58] Sub: NFO:NIFTY29DEC2626000CE [Quote]
[14:34:58] Subscribed            (four times)
[14:35:02] Sub: NSE:RELIANCE [Depth]
[14:35:02] Subscribed
[14:35:04] Subscribing order updates...
[14:35:04] Subscribed to order updates
```
Count badge "19". Order Updates: subscribed, empty, "Waiting for order events… place, fill, reject or cancel an order to see updates.".

**Console, Raw**, one line: `[14:35:08] {"type": "market_data", "symbol": "RELIANCE", "exchange": "NSE", "mode": 2, "broker": "zerodha", "data": {"ltp": 1543.25, "open": 1528.0, "high": 1548.9, "low": 1524.4, "close": 1526.4, "volume": 4821000, "change": 16.85, "change_percent": 1.1, "timestamp": "2026-12-17T14:35:08+05:30"}}`, wrapping as the source does (`break-all`).

**Error board** console tail: "[14:36:12] Disconnected (code: 1006)" (`loss`), "[14:36:12] Auto-reconnect in 3s..." (`warning`), "[14:36:15] Initiating connection...".

**Crypto row** (`deltaexchange`). Console "Authenticated: trader @ deltaexchange"; subs "CRYPTO:BTCUSDFUT [Quote]" and so on. BTCUSDFUT has Depth on (5 levels). Volume uses the approved K / M words; the source would print 18.43L, 8.43L, 24.13L and 96.3K.

| Card | LTP | Change | Open | High | Low | Close | Vol |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CRYPTO:BTCUSDFUT | $ 98,412.50 | +1.27% | 97,180.00 | 98,690.00 | 96,905.50 | 97,176.50 | 1.84M |
| CRYPTO:ETHUSDFUT | $ 3,642.35 | -0.77% | 3,668.20 | 3,689.90 | 3,621.05 | 3,670.75 | 842.6K |
| CRYPTO:SOLUSDFUT | $ 214.62 | +2.96% | 208.90 | 216.35 | 207.80 | 208.44 | 2.41M |
| CRYPTO:BNBUSDFUT | $ 712.40 | +0.44% | 709.85 | 715.60 | 706.10 | 709.25 | 96.3K |

BTCUSDFUT depth (contracts):

| Level | Bid price | Bid qty | Ask price | Ask qty |
| --- | --- | --- | --- | --- |
| 1 | 98,412.00 | 1,250 | 98,413.00 | 860 |
| 2 | 98,411.50 | 2,140 | 98,413.50 | 1,975 |
| 3 | 98,411.00 | 975 | 98,414.00 | 3,310 |
| 4 | 98,410.50 | 3,820 | 98,414.50 | 1,440 |
| 5 | 98,410.00 | 2,605 | 98,415.00 | 2,890 |

---

## C. /websocket/order

### C.1 Who comes here and what they come to do

Someone checking that the broker's order updates reach OpenAlgo: after connecting a broker, after an upgrade (the 2.0.3.4 changelog sends Nuvama users here), or when a strategy did not react to a fill. They connect, subscribe (no symbols needed), place or wait for an order elsewhere, and watch each status change arrive. Rejections carry the broker's reason, and Analyze-mode events say "sandbox".

### C.2 Above the fold

| Size | Must be above the fold | May be lower |
| --- | --- | --- |
| 1440 x 900 | Connection band; the four counts (Messages, Orders, Filled, Rejected); Order Updates header with Subscribe; about 13 rows; the console's newest lines | Older rows (the table scrolls) |
| 1024 x 768 | Same, about 10 rows | Older rows |
| 390 x 844 | Band (sticky) with status and Connect; the four counts; the Order Updates header with Subscribe; the first two or three order rows | Older rows, Console |

### C.3 Inventory (exact wording)

**Header** (`WebSocketOrder.tsx:409-494`):
- `sticky top-0 z-40` with a second container.
- Radio icon tile with an orb.
- h1 "Order Stream" (`:423`) with the badge "WS".
- Sub line "Real-time order status stream over WebSocket (independent connection)" (`:432`).
- At the right:
  - Switch "Auto-reconnect" (`:441`).
  - "Connect" / "Connecting" (`:456`) or "Disconnect" (`:465`).
  - Status "Authenticated" / "Connected" / "Offline" (`:488`).

**Stats** (`:498-522`, `grid-cols-2 md:grid-cols-4`):
- "Messages", with sub "{x.x}s ago" or "--".
- "Orders": the row count.
- "Filled": the count of `complete`, with a success orb when above 0.
- "Rejected": the count of `rejected`, with an error orb when above 0.

**Order Updates card** (`:525-654`):
- h2 "Order Updates" (`:529`), orb when subscribed.
- Helper "Live — fills, rejections and cancels stream here" or "Real-time order status stream (no symbols needed)" (`:532-534`).
- "Clear" (`:545`).
- "Subscribe" / "Unsubscribe" (`:562-566`), disabled until authenticated.
- Empty: "Waiting for order events… place, fill, reject or cancel an order to see updates." or "Connect and subscribe, then order status changes (from the broker feed or analyzer mode) appear here in real time." (`:575-577`).
- Table: the same nine columns as B.3 ("Time", "Order ID", "Symbol", "Action", "Type", "Status", "Filled", "Avg Price", "Info"), same cells.
- Keeps 200 rows (`:224`). Time is `en-IN` "HH:MM:SS" of arrival (`:599`).

**Console** (`:657-701`):
- "Console" with a count badge.
- Clear (trash, no label).
- Body `h-56` with "[{time}] {message}". No Raw view.
- Empty "Waiting for events..." (`:681`). Keeps 200 lines.

**Console messages**:
- "Initiating connection..." (`:251`)
- "Connecting to {wsUrl}"
- "Connection established"
- "Auth request sent"
- "No API key found - visit /apikey"
- "Auth error: {err}"
- "Authenticated: {user_id} @ {broker}"
- "Auth failed: {message}"
- "Subscribing order updates..." (`:173`)
- "Subscribed to order updates"
- "Order sub error: {message}"
- "Unsubscribing order updates..."
- "Unsubscribed from order updates"
- "Order {orderid} {status} ({symbol})"
- "Error: {message}"
- "Disconnected (code: {code})"
- "Auto-reconnect in 3s..."
- "Connection error"
- "Parse error"
- "Connection failed: {err}"
- "Disconnected by user"
- "Already connected"

**Toast**: "Not connected" (error, `:347`).

**Not here**: no symbols, no market branching, no Raw log. The subscription is not resent after an auto-reconnect.

### C.4 Markets

No branch. Slots must hold both markets without layout change:
- Symbol up to 19 characters (`NIFTY29DEC2626000CE`, `BTC26DEC2698000CE`).
- Exchange Tag up to 10 characters.
- Type "{pricetype} · {product}" ("MARKET · NRML" on Delta, which reports NRML).
- Avg Price up to "98,412.50" (`en-IN`, 2 decimals in the source).
- Info "zerodha", "deltaexchange", "sandbox" or a long broker rejection text.

Product codes in the Type cell stay codes: the approved plain words are for Product pickers and lists, not this event cell. No crypto boards.

### C.5 Today's layout and what is wrong with it

**Classes**: the same pattern as B.5 (own sticky header, nested container, `py-6 space-y-6`), stats `md:grid-cols-4`, table `overflow-x-auto`, console `h-56`.

**1440 x 900**:
| Band | y (px) |
| --- | --- |
| Header | 81 to 162 |
| Stats | 186 to about 290 |
| Order Updates | from about 314; with rows, about 14 fit above the fold |
| Console | below the fold |

**1024 x 768**: about 10 rows; the console below.

**390 x 844**:
- The header overflows.
- Stats 2 x 2.
- The nine-column table scrolls sideways inside its card.
- The console is far below.

**What is wrong.**
1. Connect and the status slide under the navbar on scroll.
2. Auth and subscription errors are only in the off-screen console.
3. The Filled and Rejected orbs glow green and red.
4. Status badges use four hues.
5. About 46 hardcoded palette classes.
6. 10 px labels.

### C.6 Proposed v3 layout

**Decisions**:
- **O1.** App shell, full width; the stream band fixed; the table scrolls inside its panel; the Console always visible at the foot.
- **O2.** One primary: "Connect" in the band; once authenticated, "Subscribe" in the panel header (secondary and disabled before that).
- **O3.** Filled and Rejected keep their dots as small StatusPill-tone dots (`done`, `failed`) beside the label when above 0. The value stays `text`.

**Desktop 1440 x 900** (body 1200 x 824):
- StreamBand 48: Tag "WS", sub line, Switch, StatusPill, Button.
- StatStrip (Ca30) `size: "md"`, four items, about 64. "Messages" (caption "1.8s ago"), "Orders", "Filled", "Rejected"; the dots per O3 are drawn locally beside the labels (StatStrip has no dot slot).
- Order Updates SectionPanel (Ca29):
  - Header 40: title, stream dot, meta helper text, actions "Clear" (ghost 28) and "Subscribe" (primary 28) or "Unsubscribe" (outline).
  - DataTable (Ca2Z) header 32 and rows 28, about 13 visible. Column widths:
    | Column | Width |
    | --- | --- |
    | Time | 80 |
    | Order ID | 136 |
    | Symbol | 224 |
    | Action | 64 |
    | Type | 128 |
    | Status | 128 |
    | Filled | 88 |
    | Avg Price | 104 |
    | Info | flexible, about 248 |
  - Rejected rows keep the reason in Info with a Tooltip for the full text.
- Console SectionPanel at the foot, 260 high:
  - Header 36: "Console", CountPill, IconButton `trash-2` with Tooltip "Clear".
  - `ConsoleLog` 224 high, as the source's `h-56`.

**Tablet 1024 x 768** (body 968 x 692): same stack. Stats four across (242 each); about 10 rows; Console 200. Column widths:

| Column | Width |
| --- | --- |
| Time | 64 |
| Order ID | 112 |
| Symbol | 176 |
| Action | 48 |
| Type | 96 |
| Status | 104 |
| Filled | 64 |
| Avg Price | 80 |
| Info | 224 |

**Phone 390 x 844**:
1. StreamBand sticky (two rows, as B.6), then the sub line.
2. Stats 2 x 2 (`size: "md"`).
3. Order Updates header as two rows: row 1 title, dot and CountPill; row 2 helper text and Buttons 44 "Clear" and "Subscribe".
4. Rows as PhoneListRow (Ca52), three lines as B.6.
5. Console 224 at the end.

**Component map**: as B.6 without the symbols, cards and Raw toggle. StatStrip (Ca30) with the local O3 dots.

**Boards to draw** (each in three looks):
1. Desktop, subscribed with the six sample rows.
2. Desktop, connected and authenticated, not yet subscribed: "Subscribe" primary, empty "Connect and subscribe, then ...".
3. Desktop, offline: "Connect" primary, everything empty.
4. Tablet: board 1.
5. Phone: board 1 at the top; scrolled to the console.

The Analyzer look of board 1 uses the sandbox rows (C.7). No crypto row.

### C.7 Sample data

Live board, broker `zerodha`. The spec's orders today, each as its latest event, newest first. The board assumes the stream has been subscribed since 09:15. Order ids are made up.

| Time | Order ID | Symbol | Action | Type | Status | Filled | Avg Price | Info |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14:32:08 | 261217401859230 | RELIANCE · NSE | SELL | LIMIT · MIS | open | 0/250 | -- | zerodha |
| 14:05:41 | 261217401402215 | SBIN · NSE | BUY | SL · MIS | trigger pending | 0/400 | -- | zerodha |
| 13:48:12 | 261217401188104 | RELIANCE · NSE | BUY | MARKET · MIS | complete | 250/250 | 1,531.40 | zerodha |
| 11:20:33 | 261217400731562 | NIFTY29DEC2626000CE · NFO | BUY | LIMIT · NRML | complete | 150/150 | 164.70 | zerodha |
| 10:02:17 | 261217400214477 | INFY · NSE | BUY | LIMIT · CNC | rejected | 0/50 | -- | Margin exceeds available funds (sample text) |
| 09:31:05 | 261217400052918 | SBIN · NSE | SELL | MARKET · MIS | complete | 400/400 | 870.10 | zerodha |

Stats: Messages "8" ("1.8s ago"; auth reply, subscribe reply and six events), Orders "6", Filled "3", Rejected "1".

Console:
```
[09:15:02] Initiating connection...
[09:15:02] Connecting to ws://127.0.0.1:8765
[09:15:02] Connection established
[09:15:02] Auth request sent
[09:15:02] Authenticated: trader @ zerodha
[09:15:04] Subscribing order updates...
[09:15:04] Subscribed to order updates
[09:31:05] Order 261217400052918 complete (SBIN)
[10:02:17] Order 261217400214477 rejected (INFY)              (loss tone)
[11:20:33] Order 261217400731562 complete (NIFTY29DEC2626000CE)
[13:48:12] Order 261217401188104 complete (RELIANCE)
[14:05:41] Order 261217401402215 trigger pending (SBIN)
[14:32:08] Order 261217401859230 open (RELIANCE)
```

Analyzer board: the same rows with Info "sandbox" (rejected row: its reason) and sandbox order ids (date plus milliseconds of the day): 26121752328205, 26121750741630, 26121749692118, 26121740833402, 26121736137951, 26121734265044.

---

## D. /chart/test

### D.1 Who comes here and what they come to do

A developer or tester validating live candle rendering (changelog 2.0.1.4: "Live multi-chart streaming page for validating real-time candlestick/volume rendering"). They pick an exchange, search a symbol, add several charts, switch all of them between 1m, 5m and 15m, and watch history load and the forming candle build from ticks while the page reconciles completed bars with the broker every 20 to 30 s. It is labelled "Testing only" and is not in any menu.

### D.2 Above the fold

| Size | Must be above the fold | May be lower |
| --- | --- | --- |
| 1440 x 900 | Controls (exchange, search, timeframe, Remove all); the description; four charts (two rows of two) with their headers, notes and last prices | Fifth chart onward |
| 1024 x 768 | Controls; description; the first row of two charts and the headers of the second row | The rest |
| 390 x 844 | Controls (two rows); description; the first chart whole; the second chart's header | The rest |

### D.3 Inventory (exact wording)

**Page** (`ChartTest.tsx:144-240`, root `py-6 space-y-4`):
- h1 "Chart Test" (`:146`).
- Description "History (1m=1d, 5m=3d, 15m=9d) + live forming candle. The timeframe switches all charts at once. Add multiple charts. Testing only." (`:148-149`).

**Controls** (`:153-227`, `flex flex-wrap items-center gap-3`):
- Exchange Select `w-[140px]`, placeholder "Exchange" (`:156`), default NSE, items NSE, NFO, BFO, BSE, MCX, CDS, NSE_INDEX, BSE_INDEX (`:45`).
- Search Input `w-[280px]`, placeholder "Search symbol (e.g. RELIANCE, NIFTY)" (`:170`).
  - 220 ms debounce; Enter adds the first result.
  - Result list `w-[340px] max-h-80`, 12 results; each shows the symbol (medium) and "{name} · {exchange}" (12, muted).
  - A refused search shows no list.
- Timeframe segmented "1m", "5m", "15m" (`:207-220`, current `bg-primary`), default 1m.
- "Remove all" outline, small, only when charts exist (`:225`).

**Empty**: dashed box "Search a symbol and select it to add a chart. You can add multiple charts." (`:232`).

**Grid**: `grid grid-cols-1 gap-4 xl:grid-cols-2` (`:235`).

**Chart card** (`:504-526`):
- Status dot green when the shared socket is authenticated, else zinc; title "streaming" / "connecting" (`:510`).
- Symbol (semibold), exchange (12 muted).
- Note (12 muted):
  - "loading..." (`:275, 338`)
  - "history error: {message}", or "failed" (`:421`)
  - "no history" (`:428`)
  - "{interval} · {n} bars" (`:438`)
  - "history fetch failed" (`:444`)
- Last price `en-IN` 2 decimals or "-" (`:518`), green when at or above the previous bar's close, else red (`:436, 502`).
- Remove X, title "Remove" (`:520`).
- Chart 340 high (`:524`): `createChart` with the app chart theme on the card ground, shortcuts off, time navigator off, branding off; candles only, no volume series.

**Toast**: "{symbol} ({exchange}) is already added" (info, `:130`).

**Server messages** (`blueprints/chart_test.py`; shown after "history error: "): "Session not found", "No API key found. Generate one at /apikey first.", "symbol and exchange are required", "History fetch failed".

### D.4 Markets

Indian only, confirmed (0.2). The exchange list is hard-coded, the IST offset is fixed on both sides, and the price is `en-IN`. A crypto broker would see Indian exchanges that its master contract does not hold. No crypto row; flagged in section 10.

Keep the slots neutral anyway: the exchange select fits a 10-character code; the last price fits "98,412.50".

### D.5 Today's layout and what is wrong with it

**Classes.** Inside `Layout`'s container: `py-6 space-y-4`, controls `flex-wrap`, grid `xl:grid-cols-2` (two columns only from 1280 viewport), chart 340.

**1440 x 900** (estimated):
| Band | y (px) |
| --- | --- |
| Navbar | 0 to 57 |
| h1 and description | about 105 to 161 |
| Controls | 177 to 213 |
| First row of charts (cards 600 wide) | 229 to 610 |
| Second row | 626 to 1007 (274 px visible) |

**1024 x 768**: one column (992 wide); the description wraps; the first chart sits at about 249 to 630; the second shows 122 px.

**390 x 844**:
- The description wraps to about six lines.
- The controls wrap to three rows (140 + 280 > 358).
- The first chart starts near 420 and runs under the bottom nav.
- The 340 popover just fits.

**What is wrong.**
1. Two charts per screen at 1440, one at 1024.
2. 96 px wasted each side.
3. Green and red last price are fine as direction, but the zinc / green dot and the title-only state ("streaming") are invisible on touch.
4. The tab title is just "OpenAlgo".

### D.6 Proposed v3 layout

**Decisions**:
- **T1. App shell, full width; the panes tile edge to edge on hairlines**, two columns from a 900 body width (so the tablet also gets two), each pane 372 high (header 36 + chart 336) so two rows fill the fold at 1440.
- **T2. No primary.** The search is the entry; "Remove all" is outline (it removes charts from the page, nothing else).
- **T3. The status dot keeps its title** as Tooltip text ("streaming" / "connecting"). It is drawn in the StatusPill `done` or `off` tone.
- **T4. Tab title.** Proposal (not a drawing change): add "Chart Test" to `usePageTitle.ts` (section 10).

**Desktop 1440 x 900** (body 1200 x 824):
- **Controls band 48**: FilterBar (Ca31) with:
  - `selects: [{value: "NSE", width: 140, mono: true}]` (SelectTrigger, placeholder "Exchange").
  - `search: true`, `searchPlaceholder: "Search symbol (e.g. RELIANCE, NIFTY)"`, `searchWidth: 280`.
  - `segments: ["1m","5m","15m"]`, `segmentMono: true`.
  - `actions: [{label: "Remove all", variant: "outline"}]` when charts exist.
  - Results: Popover (Ca16) 340, rows 40: symbol mono 14/500, then "Reliance Industries Ltd · NSE" in 12 `text2`.
- **Description strip 32**: 14 `text2`, one line, padding 0 16, bottom hairline.
- **Grid 744**: two columns (600 and 599 on a 1px hairline), rows of 372.
- **`ChartTestPane`**:
  - Header 36 on `surface`, bottom hairline:
    - 6 px dot.
    - Symbol mono 14/500.
    - Exchange Tag.
    - Note 12 `text3` (for "history error: ..." and "history fetch failed": `loss`).
    - Spacer.
    - Last price mono 14/500 `profit` / `loss`.
    - IconButton 24 `x`, Tooltip "Remove".
  - ChartCanvas (Ca1): `width: 599`, `height: 336`, `kind: "candles"`, `volume: false`, `averages: false`, `crosshair: false`, `position: false`, `order: false`, `branding: false`, `compact: true`, a different `seed` and `last` per pane, `market: "indian"`.
- **Empty**: EmptyState (Ca17), icon `chart-candlestick`, title "Search a symbol and select it to add a chart. You can add multiple charts." (the source sentence, as the title; no action), centred in the grid area with a dashed `edge` outline as today.

**Tablet 1024 x 768** (body 968 x 692):
- FilterBar 48 with exchange 120, search 240, segmented, Remove all.
- The description wraps to two lines (48).
- Two columns of 484, panes 372: row 1 whole, row 2 headers and 224 px of chart.

**Phone 390 x 844** (body 644):
- Controls in two rows:
  - Row 1: SelectTrigger 44 (112) and Input 44 (flexible).
  - Row 2: Segmented 44 and "Remove all" 44.
  - Results as a full-width list under the input (358), rows 44.
- Description 14 `text2`, three lines.
- Panes full width:
  - Header 56: line 1 dot, symbol, Tag, last price, IconButton 44 "Remove"; line 2 the note.
  - Chart 280.

**Component map**:

| Region | Library component (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Frame | BooksShell (Ca6A) / AppShell (Ca39), Rail (Ca25, nothing lit) | | 0.4 |
| Controls | FilterBar (Ca31), SelectTrigger (Ca1G), Input (Ca1E), Segmented (Ca1I), Button (CaS), Popover (Ca16) | result rows | FilterBar has no result list |
| Panes | ChartCanvas (Ca1), Tag (CaT), IconButton (Ca1D), Tooltip (Ca12) | `ChartTestPane` | 0.5 |
| Empty | EmptyState (Ca17) | | |
| Toast | Toast (Ca13, info) | | |

**Boards to draw** (each in three looks):
1. Desktop with four charts at 1m.
2. Desktop states:
   - Empty page.
   - Search open with results.
   - One pane "loading...".
   - One pane "history error: No API key found. Generate one at /apikey first.".
   - The info toast "RELIANCE (NSE) is already added".
3. Tablet: board 1.
4. Phone: board 1.

No crypto row.

### D.7 Sample data

Broker `zerodha`, 1m, 14:35 IST. One trading day of 1m history is 320 completed bars (09:15 to 14:34).

| Pane | Exchange | Note | Last | Tone | ChartCanvas `seed` |
| --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | 1m · 320 bars | 1,543.25 | profit (previous bar 1,542.90) | 11 |
| SBIN | NSE | 1m · 320 bars | 872.85 | loss (previous bar 872.95) | 23 |
| NIFTY29DEC26FUT | NFO | 1m · 320 bars | 26,081.00 | profit (previous bar 26,074.50) | 37 |
| NIFTY | NSE_INDEX | 1m · 320 bars | 26,012.45 | profit (previous bar 26,009.80) | 41 |

Search "REL" on NSE: RELIANCE ("Reliance Industries Ltd · NSE") and two more RELIANCE-prefixed NSE names from the master contract if the designer wants rows. Use generic company names only.

---

## 8. Boards to draw (all routes)

| Route | Desktop 1440 x 900 | Tablet 1024 x 768 | Phone 390 x 844 | Crypto row |
| --- | --- | --- | --- | --- |
| /playground | 5 boards (A.6) | 2 | 3 | 2 (desktop) |
| /websocket/test | 7: authenticated, offline, the /20, /30 and /50 states, error, Raw | 1 | 2 | 1 (desktop, depth 5) |
| /websocket/order | 3 | 1 | 2 | none |
| /chart/test | 2 | 1 | 1 | none |

Each board in Live dark, Live light and Analyzer, laid out per spec section 8. Name artboards "Developer / {Page} / {State} / {Look}". Draw the fold line on every board.

---

## 9. Wording conflicts and proposals

Draw the source text. Where a proposal is listed, draw it on a second state marked "Proposed wording, awaiting approval", with the source text in the board note.

| Where | Source | Proposed | Reason |
| --- | --- | --- | --- |
| Order Updates helper, subscribed (`WebSocketTest.tsx:1057`, `WebSocketOrder.tsx:533`) | "Live — fills, rejections and cancels stream here" | "Live: fills, rejections and cancels stream here" (or, to also end the clash with the mode plate, "Subscribed: fills, rejections and cancels stream here") | em dash; "Live" doubles the mode word |
| Playground empty state (`Playground.tsx:1177`) | "API Playground [WS-TEST]" | "API Playground" | reads as a leftover development marker |
| Message Log empty (`MessageLog.tsx:256`) | the glyph "⋄" above the text | the EmptyState icon instead of a text glyph | no icons inside text |
| Playground mode plate (`Playground.tsx:713-716`) | "Live Mode" / "Analyze Mode" | "Live" / "Analyze" (the plate's words in AccountControls) | P1; one plate across the app |
| Console toggle (`WebSocketTest.tsx:1406`) | one button reading "Raw" or "Parsed" (the other view) | Segmented "Parsed" / "Raw" | W3; same words, clearer state |
| Symbols panel title (new) | none | "Symbols" | the panel needs a header in v3; flag the one new word |

Unchanged on purpose:
- Hyphens in "Market Depth - 5 bid/ask levels" and "No API key found - visit /apikey" (they are hyphens, not dashes).
- Ellipses ("Connecting...", "Waiting for order events…").
- Title Case labels from the source ("LTP All", "Unsub All", "Send Message", "Clear All").
- Mixed-case endpoint names from the Bruno files.
- Lowercase "sandbox", "analyzer mode" and "trigger pending" as received.

Approved word changes to draw (not proposals): K / M / B volume and international grouping on the `/websocket/test` crypto board.

---

## 10. Found while reading (for the owner; do not draw)

1. **The API key in clear text** (0.3 item 3): request bodies, composer templates, the SENT authenticate row and the exported log file all carry the key while the key bar hides it. A screenshot or a shared export leaks it.
2. **Depth pages are broker dependent and silent about it.** Zerodha serves 5 levels, so `/websocket/test/20` on Zerodha shows "D20" toggles over a 5-level ladder with no message. No streaming mapping file I searched lists 30 levels. The Playground offers Depth 20, 30 and 50 templates to every broker, crypto included (Delta serves 5).
3. **After an auto-reconnect nothing is re-subscribed** on any of the three socket pages, and `/websocket/test` keeps its mode toggles lit (`:366-378` clears only the order flag). A trader can read a stale card as a live one once the live dot is ignored.
4. **An LTP-only card shows "+0.00%"** when the feed sends no change field (`WebSocketTest.tsx:1183-1184` default a missing change to 0).
5. **Crypto formatting on `/websocket/test`**: OHLC, depth and average price are `en-IN` with exactly 2 decimals and volume in L / Cr for every broker. XRPUSDFUT 2.1234 would read 2.12. `/websocket/order` has the same `formatPrice`.
6. **Rows that share a path light together** in the Playground sidebar: the three history endpoints (`/api/v1/history`) and chart_get / chart_update (`/api/v1/chart`) highlight at once, because the current row is matched by path only (`Playground.tsx:820-890`).
7. **The crypto sidebar shows an empty "utilities" category**: the server always returns the five keys (`blueprints/playground.py:233, 356`).
8. **Status 0 (network failure) reads neutral** in the Playground (`getStatusColor` treats 0 as no status), while a 404 reads red.
9. **Search with no match shows nothing** in the Playground sidebar (no "no match" message).
10. **Toast categories differ**: the Playground's toasts carry "analyzer" (most of them) or "clipboard"; AccountControls' mode toasts carry none. Moving the Playground onto AccountControls (P1) changes which category its mode toasts use.
11. **/chart/test is Indian only** (hard-coded exchanges, IST in client and server) and has no tab title ("OpenAlgo").
12. **Developer words on screen**: status codes ("Disconnected (code: 1006)", "0 Error"), protocol names, `/apikey` paths. The repo's trader-message rule does not fit a developer console; the owner may want to confirm the exception.
13. **The docs are stale**: `openalgo-docs/playground.md` still lists "WebSocket endpoint testing" under future enhancements; it shipped.
14. **The Playground is reachable only from API Key**, and the three test pages from no menu at all.

---

## 11. Open questions for the owner

1. Do the developer pages get a rail entry (for example under System) or a Jump to entry, or do they stay URL-only?
2. P1 (AccountControls in the Playground band): accept the toast category change and the 5-item avatar menu?
3. P6: close the endpoint sheet on selection on the phone?
4. W2: Console in the left column and Order Updates under the cards on `/websocket/test`. Acceptable, given that `/websocket/order` shows the same stream full size?
5. Depth boards: may they use the broker badges `dhan` and `fyers` (the brokers that serve 20 and 50) instead of the spec's `zerodha`?
