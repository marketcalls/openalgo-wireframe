# Brief: Options A (Tools hub and options tools, part 1)

Design brief for the v3 boards of seven routes: the Tools hub and the first six options tools. Written 17 Dec 2026 from the app source (read only), the docs and the design files. Nothing was run. It is a brief for drawing, not a build spec.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 10, 7, 7.1, 7.2), `WORDS-BY-MARKET.md`, every file in `registry/` (component ids and props), `recon/pages-tools.md` (sections 1 to 4.7 and the cross-page patterns), `briefs/books-a.md` (shell precedent), the docs `openalgo-docs/analytics-and-options-tools.md` and `crypto/exchanges/delta-exchange.md`, and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it renders |
| --- | --- | --- |
| `/tools` | `pages/Tools.tsx` (50 lines), registry `lib/tools.ts` | Grid of 20 tool cards |
| `/optionchain` | `pages/OptionChain.tsx` (1109 lines) | Live option chain table, KPI cards, order dialog. Uses `components/option-chain/*`, `hooks/useOptionChainLive.ts`, `hooks/useOptionChainPolling.ts`, `components/trading/PlaceOrderDialog.tsx`, `types/option-chain.ts` |
| `/ivchart` | `pages/IVChart.tsx` (612 lines) | "Option Greeks": IV, Delta, Theta, Vega and Gamma line charts for the ATM call and put (`openalgo-charts` engine) |
| `/oitracker` | `pages/OITracker.tsx` (486 lines) | CE and PE open interest bars by strike (Plotly) |
| `/oirange` | `pages/OIRange.tsx` (771 lines) | The same bars for a chosen strike range, with optional 1 minute auto-refresh (Plotly) |
| `/maxpain` | `pages/MaxPain.tsx` (455 lines) | Total pain by strike, max pain strike marked (Plotly) |
| `/gammadensity` | `pages/GammaDensity.tsx` (606 lines) | Gamma x OI density, convexity zones and sigma bands, two charts (Plotly) |

Routes: `App.tsx:242-249`. All seven sit inside `Layout` (`components/layout/Layout.tsx:35`: `container mx-auto px-4 py-6 pb-24 md:pb-6`). Nav: one "Tools" entry (`config/navigation.ts:55`, `collapseBelow: 'xl'`); the tools themselves are reached only through the hub.

---

## 0. Read this first

### 0.1 Hard rules for these pages

- **Skin only.** Every control, field, column, tab, menu item and message listed below exists today and keeps its words. Nothing is added: no new figures, no new columns, no new settings. Layout, grouping, density, colour, type and shape are free (spec section 0, rule 1).
- **Behaviour stays.** The option chain's WebSocket stream and 30 s OI poll, the 1 minute auto-refresh on OI Range and Gamma Density, the G shortcut, the saved column preferences, the toasts with their categories, and every disabled rule stay as they are. Only the skin changes.
- **Never run the app or open the local server** (a live broker account is connected). Draw from this brief and the source.
- **Words.** Sentence case for anything new the layout needs (none is needed here), the source's own words everywhere else, even where the source uses title case ("Strike Count", "Total OI", "Show All"). "Live" and "Analyze" for the modes, "Sandbox" for the simulated environment, never "paper trading", never "arm". No emoji. No em or en dashes in copy (see 7.3: the Gamma Density page has two in its own text).
- **Numbers.** Figures in Geist Mono, right aligned in tables (except where this brief says the source aligns otherwise). Missing value `--`. Indian grouping and L / Cr on Indian exchanges; international grouping and K / M / B on crypto (Approved findings 2 and 3).
- **Colour is money only.** Profit and loss tones mark outcomes; buy blue and sell orange mark sides (bid in the buy tone, ask in the sell tone). Accent marks only the current thing (ATM strike, current tab, a toggle that is on), never data and never the primary button. Primary is ink. No gradients.

### 0.2 What a designer must not miss

1. **Crypto applies to all six analytics pages, not only the option chain.** Each page takes its exchange list from `useSupportedExchanges().toolsFnoExchanges`, which drops only CDS, BCD and NCDEX and keeps `CRYPTO` (`hooks/useSupportedExchanges.ts:76-78`), with BTC, ETH, SOL, BNB and XRP as the underlyings (`:16`), and every backend branches on crypto (section 0.5). Draw a "Crypto broker" row of three boards for each of the six. The hub has no crypto branch: no crypto row.
2. **The option chain table is the hardest board.** Two header rows ("CALLS" | blank | "PUTS", then the column labels), 8 columns a side plus Strike in Price mode (17), 6 a side plus Strike in Greeks mode (13). CE columns right aligned, PE columns left aligned, Strike centred (`types/option-chain.ts:177+`). The default 10 strikes each side give 21 rows; at 28 rows all 21 fit above the fold at 1440 x 900 (section 2.6).
3. **The B and S order buttons appear only on hover** (`OptionChain.tsx:385-427`, `:476-518`). Desktop keeps hover; tablet and phone need a tap path (section 2.6). They open the order dialog, which on a crypto board draws "Contracts" and no Product picker (Approved findings 1 and 4).
4. **The option chain error replaces the whole page**, controls included: "Error Loading Option Chain", the error text and "Retry" (`OptionChain.tsx:778-795`). The trader then cannot change the underlying or expiry. The v3 board keeps the controls and puts the error in the table area (layout change, flagged).
5. **Missing values differ by page and by kind.** Option chain prices print `0.00` and quantities `0`, Greeks print `-` at half opacity, ratios print `-`; IV chart and Gamma Density print `--`. Draw `--` for every missing figure (spec rule 5) except where the source prints a real zero; the option chain's `0.00` for a missing price is a source behaviour that reads as a real price (finding F5).
6. **Bid is red and ask is green in the source** (`OptionChain.tsx:252`, `:260`). In v3 bid takes the buy tone and ask the sell tone (spec section 3). Spread keeps its three-step tone (good, caution, poor) but see finding F4 for crypto.
7. **Calls are profit-toned and puts loss-toned on every page** (OI bars, IV chart lines, option chain bars and section labels). This follows the drawn `OptionChainPanel` (Ca38) precedent; keep it identical across the six pages so a trader learns it once.
8. **Gamma Density has a "Live" badge** (`GammaDensity.tsx:371-375`) that means "auto-refresh is on", not Live trading. Draw it as a neutral tag, never in the style of the Live / Analyze mode plate (finding F9).
9. **The 5, 10, 15, 20 buttons on OI Range are actions, not a choice.** Nothing stays selected after a press (`OIRange.tsx:671-680`). Draw outline buttons, not a Segmented control.
10. **Plotly charts and the engine charts are drawn locally.** The library has no bar chart, and `ChartCanvas` (Ca1) has no series colour or value-formatter prop. Draw them in tokens (sections 4.6, 6.6, 7.6).
11. **IST is hard-coded on three pages:** "Last updated: ... IST" on OI Range and Gamma Density, and the Option Greeks time axis. The option chain's "Last Update" uses the device clock instead. On crypto boards draw the source text and see finding F3.
12. **Title-case words stay.** "Strike Count", "Total OI", "Put/Call Ratio", "Lot Size", "Show All", "Reset to Defaults", "Save Order", "Strikes above & below ATM". Copy them verbatim.

### 0.3 Frame today

- `Layout` wraps every page in a centred container capped at 1280 (1248 of content at 1440, 96 empty each side), 24 top padding, navbar 56 on top, footer hidden below 768, `MobileBottomNav` below 768 (`Layout.tsx:35-39`). Option Greeks nests a second `container max-w-7xl` inside a Card (`IVChart.tsx:419-422`).
- Each tool page draws its own `h1` (text-2xl, text-3xl on the option chain) with the controls on the same row from `sm` up and below it on phones.
- Toasts: sonner, top right, offset 64 (`components/ui/sonner.tsx:18`), position, count and duration from the trader's settings. Every toast carries a category the trader can switch off.

### 0.4 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48, status strip 28 | 968 x 692 | 968 x 688 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 | 390 x 644 | 390 x 640 |

Shell, following `briefs/books-a.md` 0.2:

- **Desktop:** `BooksShell` (Ca6A) with `current: 'tools'`, `title` = the page's own heading (below), `broker` ('zerodha' on Indian rows, 'deltaexchange' on crypto rows), `initial: 'T'`, `fold: 900`. It is chosen over `AppShell` (Ca39) because only Ca6A takes a broker and an initial; the crypto rows must show `deltaexchange`.
- **Tablet 1024 x 768:** Ca6A draws tablet at 768 wide only. Extend it with a `width` prop (the same gap books-a raised) or, if that is not done first, use `AppShell` (Ca39) `device: 'tablet'`, `width: 1024`, `height: 768`, and note that its status strip cannot show `deltaexchange` (library gap G1).
- **Phone:** `AppShell` (Ca39) `device: 'phone'` with `PhoneTopBar` (Ca32) `title` = the page heading, and `PhoneBottomBar` (Ca33) `current: 'menu'` (no tool page is one of the four).
- **Top bar titles,** exactly as each page's heading: "Tools", "Option Chain", "Option Greeks", "OI Tracker", "OI Range", "Max Pain", "Gamma Density". A `breadcrumb` of "Tools" would help on the six tool pages, but Ca6A has no breadcrumb prop (gap G2); do not draw one on Ca6A boards.
- **Rail on crypto rows:** no Holdings entry; Leverage shown (spec 7.1, Pages row; `briefs/books-a.md` section 3.4).
- **Body:** no max-width container. The page takes the full 1200 (968, 390). Panels tile on hairlines with 16 padding on desktop, 12 on tablet and phone.

### 0.5 Markets: what the source does today

Confirmed from the source; this corrects the first assessment ("option chain only").

| Where | What it does for crypto | Lines |
| --- | --- | --- |
| Exchange list | `toolsFnoExchanges` keeps `CRYPTO` (drops CDS, BCD, NCDEX only). A crypto broker's only exchange is `CRYPTO` (`broker/deltaexchange/plugin.json`: `supported_exchanges ["CRYPTO"]`, `broker_type "crypto"`) | `hooks/useSupportedExchanges.ts:29`, `:52`, `:76-78`, `:85-86` |
| Underlyings | `CRYPTO: ['BTC','ETH','SOL','BNB','XRP']` | `useSupportedExchanges.ts:16` |
| Option chain service | Crypto branch: the underlying quote is the perpetual (`BTCUSDFUT`), crypto expiry and strike handling | `openalgo/services/option_chain_service.py:76`, `:172-194`, `:439-440`, `:483-489`, `:602-621` |
| Option chain live hook | For crypto the streamed underlying is the perpetual | `hooks/useOptionChainLive.ts:258` |
| IV chart service | Crypto branch for the underlying and the option symbols | `openalgo/services/iv_chart_service.py:43`, `:108-109`, `:195-196`, `:260`, `:633`, `:664` |
| OI tracker and max pain | Crypto branch: the perpetual is used as the futures price, so "Futures" equals "Spot" | `openalgo/services/oi_tracker_service.py:20`, `:47-70` |
| Max pain value | Computed in crores for every market: `total / 1e7` | `oi_tracker_service.py:327` |
| Gamma density | Uses the option chain service (strike_count 23); its docstring names crypto | `openalgo/services/gamma_density_service.py:158` |
| Open interest unit | `OpenInterestUnit` is null for `CRYPTO` | `types/option-chain.ts:43-48` |
| Order dialog | `isFnOExchange` includes `CRYPTO`, so the F&O products (NRML, MIS) are offered; the Lots / Shares toggle appears only when `lotSize > 1` | `components/trading/PlaceOrderDialog.tsx:129-131`, `:175-178` |

None of the seven pages branches on `isCrypto` or `broker_type` in its own markup. What changes on a crypto board is data (BTC prices, contract counts, the perpetual as spot) and the formatting rules approved for non-Indian exchanges. The words that do not fit crypto are listed as new findings in section 8.

### 0.6 Shared v3 patterns for the six tool pages

Use these on every tool page so the family reads as one:

1. **Control band** (48 desktop, 48 tablet, 2 x 44 rows on phone): the page's selectors at the left in source order, the page's own toggles next, and the one primary at the far right. Selectors are `SelectTrigger` (Ca1G, size 28 on desktop and tablet, 44 on phone) opening a `Menu` (Ca1H); the Underlying combobox is a `SelectTrigger` opening a `Popover` (Ca16, width 192, padding 0) with a search `Input` (Ca1E, kind search, placeholder "Search underlying...") and a `Menu` list (selected row checked; empty text "No underlying found"). Built as a local band on the surface ground with a bottom hairline; `FilterBar` (Ca31) is close but is shaped for a search box and table filters, so use it only if it accepts `search: false` and a selects list cleanly.
2. **One primary per page: Refresh.** Ink, size 28 (44 on phone), label "Refresh", "Loading..." while loading (the option chain keeps "Refresh" and spins its icon instead, `OptionChain.tsx:900-903`). Today it is primary on the option chain and outline on the other five; promoting it to ink is a skin change (it is the only action each page has).
3. **Figures strip:** the badge rows and KPI cards become one `StatStrip` (Ca30, size md, `divide: 'bottom'`, padding 16 / 12). The label keeps the source word without its colon ("Spot", "Futures", "Lot Size", "PCR (OI)"). Values mono.
4. **Chart panel:** `SectionPanel` (Ca29, header 40) whose header carries the chart's own title text (Plotly title or panel title) and, at the right, the Plotly mode bar drawn as quiet `IconButton`s (Ca1D, size 24): "Download plot as a png", "Zoom", "Zoom in", "Zoom out", "Reset axes" (the source hides pan, select, lasso, autoscale and spike lines and the Plotly logo). Gamma Density hides the mode bar entirely (`GammaDensity.tsx:355`): draw none there. Plot drawn locally in tokens: hairline grid, `text3` tick labels 12 mono, axis titles 12 sans `text2`, hover label as `Tooltip` (Ca12) on the ink ground.
5. **Chart states:** loading, empty and no-data texts are centred in the plot area in `text2` 14, using the source sentence. Draw them inside the chart panel with `EmptyState` (Ca17), `icon` a quiet chart glyph, `title` the source sentence, no helper, no action. Loading puts a `Spinner` (CaZ, 16) before the source sentence.
6. **Toasts:** `Toast` (Ca13) kind error, top right, offset 64 inside the frame (Books precedent: top 64, right 64).

### 0.7 Colour map (source to v3 token)

| Thing | Source | v3 |
| --- | --- | --- |
| Calls: OI bars, "CALLS" label, IV chart CE line and header, OI chart CE bars | green 500 / theme `upColor` / `#22c55e` | `profit` (fills at `profitSoft`) |
| Puts: the same | red 500 / theme `downColor` / `#ef4444` | `loss` (fills at `lossSoft`) |
| Option chain bid / ask text | red / green (`:252`, `:260`) | `buy` / `sell` |
| B / S order buttons | green 600 / amber 600 | `buy` / `sell` (Button variants buy, sell) |
| LTP tick flash | `bg-green-500/30`, `bg-red-500/30` (`:207-216`) | `profitSoft` / `lossSoft` behind the LTP cell |
| Spread | green at 1 or less, yellow at 2 or less, red above (`:221-224`) | `profit` / `warning` / `loss` text (finding F4) |
| OTM halves | `bg-amber-500/5` (`:374`, `:465`) | `raised` ground (Ca38 precedent) |
| ATM strike cell | `bg-primary/15` (`:452`) | `accentSoft` ground, 1px `accent` inner ring |
| Strike column | `bg-muted/30` | `raised` |
| PCR value | green above 1, yellow otherwise (`OptionChain.tsx:930-934`) | ink (`Stat` has no warning tone, gap G6; PCR is not money). Owner check |
| Total OI share bar | CE share as a green-to-primary gradient on a muted track (`OptionChain.tsx:951-960`) | `Progress` (Ca11) tone `profit`, value = CE share, on its own track |
| Max pain bars | violet `#7c3aed`, max pain bar `#a78bfa` (Analyzer `#8b5cf6` / `#c084fc`) (`MaxPain.tsx:177-178`) | `text3` bars, the max pain bar in ink with its label. Accent is never data |
| Gamma density line / convexity / spot / band | amber `#f59e0b`, green `#22c55e`, blue `#60a5fa` / `#2563eb`, shaded band (`GammaDensity.tsx:194-199`) | density: ink line 1.5 with an 8% ink fill; convexity zone: `text3` fill at 16%; spot: dashed ink line with a "Spot" tag; ±1σ band: `raised` with dashed hairline edges |
| Gamma 1σ Low, 2σ Lower Tail / 1σ High, 2σ Upper Tail | red / green (`:483-500`) | ink. They are price levels, not outcomes. Owner check |
| Hub tool tiles | one Tailwind colour per tool (`lib/tools.ts`, `color`) | neutral: `raised` tile, mono initials in `text2` |
| Wifi icon when streaming | green 500 | `text2` glyph; the status pill carries the state |

---

## 1. `/tools` (`pages/Tools.tsx`, registry `lib/tools.ts`)

### 1.1 Who comes here and what for

Every trader who wants an analysis the trading pages do not show: the hub is the only way into the 20 tools (the nav has one "Tools" entry). Options traders come here first thing in the session and before entering a trade, to open the option chain, check OI and max pain, or look at Greeks and gamma; investors come for the portfolio and SIP backtesters. They scan by name, pick one and leave. Nothing is edited here.

### 1.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | The page sub line and all 20 tiles with title and description | Nothing |
| 1024 x 768 | Sub line and the first 12 tiles (rows 1 to 4), which include all five of this brief's options tools in the registry's first 12 (Option Chain, Option Greeks, OI Tracker, OI Range, Max Pain) | Tiles 13 to 20 |
| 390 x 844 | Sub line and the first five tools | The rest, in registry order |

### 1.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `Tools.tsx:11` | "Tools" (h1, text-2xl bold) |
| Sub line | `:12-14` | "Analytical tools for options trading and market analysis" |
| Grid | `:18` | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`; each card is a `Link` to the tool's `href` |
| Initials tile | `:23-33` | 40 x 40, rounded, the tool's `color`, white bold initials: the first letter of each word (see the note below the table) |
| Card title | `:34-37` | the tool title; hover turns it primary and fades in an `ArrowRight` 16 |
| Description | `:38` | the registry description, full, no clamp |
| Footer line | `:41` | "Click to open {title}", e.g. "Click to open Option Chain" |
| Card hover | `:20` | shadow-lg, pointer |
| States | none | no loading, empty or error state: the list is static |

Initials are the first letter of each space-separated word, in the order of the table below: SB, SP, PB, SB, PA, SR, OC, OG, OT, OR, MP, SC, SP, VS, GD, SP, GD, IS, OP, A. Draw them exactly; the duplicates (SB twice, SP three times, GD twice) are the source's.

The 20 tools in registry order (`lib/tools.ts:16-147`), with the descriptions verbatim:

| # | Title | Description | Route |
| --- | --- | --- | --- |
| 1 | Strategy Builder | Build multi-leg option strategies with live Greeks, payoff diagram and what-if simulators | /strategybuilder |
| 2 | Strategy Portfolio | Saved strategies across MyTrades and Simulation watchlists | /strategybuilder/portfolio |
| 3 | Portfolio Backtester | Backtest a weighted portfolio against an index with real delivery costs, rebalancing rules, crisis periods and a full tearsheet | /portfolio-backtester |
| 4 | SIP Backtester | What a monthly, weekly or quarterly SIP would actually have returned: XIRR, rupee-cost averaging, start-date sensitivity and how it compares with a lumpsum | /sip-backtester |
| 5 | Portfolio Analyzer | Grade the holdings you actually own: concentration, co-movement, drawdown resilience and behaviour in past crises | /portfolio-analyzer |
| 6 | Sector Rotation | Which NSE sectors, stocks and indices are leading, weakening, lagging or improving against a benchmark, with daily or weekly trails | /sector-rotation |
| 7 | Option Chain | Real-time option chain with live Greeks, OI data, and quick order placement | /optionchain |
| 8 | Option Greeks | Historical IV, Delta, Theta, Vega, and Gamma charts for ATM options | /ivchart |
| 9 | OI Tracker | Open Interest analysis with CE/PE OI bars, PCR overlay, and ATM strike marker | /oitracker |
| 10 | OI Range | Open Interest by strike for a custom range with ATM-relative quick selectors and optional 1-minute auto-refresh | /oirange |
| 11 | Max Pain | Max Pain strike calculation with visual pain distribution across strikes | /maxpain |
| 12 | Straddle Chart | Dynamic ATM Straddle chart with rolling strike, Spot, and Synthetic Futures overlay | /straddle |
| 13 | Straddle PnL | Simulated intraday ATM straddle P&L with automated N-point adjustments and trade log | /straddlepnl |
| 14 | Vol Surface | 3D Implied Volatility surface across strikes and expiries using live option chain data | /volsurface |
| 15 | GEX Dashboard | Gamma Exposure analysis with OI Walls, Net GEX per strike, and top gamma strikes | /gex |
| 16 | Strike Profile | GEX and DEX heatmap by strike and expiry with per-expiry peaks, gamma flip, call and put walls | /strikeprofile |
| 17 | Gamma Density | Γ×OI density and convexity zones with intraday & to-expiry views, ATM IV, and ±1σ/±2σ expected-move bands | /gammadensity |
| 18 | IV Smile | Implied Volatility smile with Call/Put IV curves, ATM IV, and skew analysis | /ivsmile |
| 19 | OI Profile | Futures candlestick with OI butterfly and daily OI change across strikes | /oiprofile |
| 20 | Arbitrage | Realtime futures calendar-spread scanner across NFO & MCX, ranked by executable bid/ask spread % with one-click two-leg orders | /arbitrage |

Note the OI Tracker description says "PCR overlay": the OI Tracker page draws no PCR overlay on the chart, only PCR figures in the badges (section 4.3). Draw the description verbatim anyway; logged as F11.

### 1.4 Markets

`Tools.tsx` and `lib/tools.ts` do not branch on the market: the same 20 cards show for every broker. No crypto row. Several descriptions are Indian-specific ("NSE sectors", "rupee-cost averaging", "real delivery costs", "across NFO & MCX"); on a crypto broker those tools exist but describe a market the trader is not on. Logged as finding F10; draw the source text.

### 1.5 Today's layout and what is wrong for a trader

- At 1440 the 3-column grid inside a 1248 container gives cards about 400 wide with 24 gaps; descriptions run 2 to 4 lines, cards are about 190 tall, so 7 rows hold 20 cards and only the first 9 or so are above the fold. The six options tools of this brief sit in rows 3 to 6.
- `md` (768 to 1023) gives 2 columns and 10 rows; below 768 one column of 20 tall cards.
- Colour tiles are 20 different hues with no meaning; they compete with real data colours elsewhere in the app.
- The hover arrow and title colour are the only affordance; on touch there is none beyond the card itself.
- "Click to open {title}" repeats on every card; it is copy, so it stays, but it should be quiet.

### 1.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

- `PageHeader` (Ca2S) default size, padding 16, title "Tools", sub "Analytical tools for options trading and market analysis", no actions: 84.
- Tiles: 4 columns x 5 rows tiled on hairlines (no gaps, no shadows), each 300 x 148: padding 12; row 1 the initials tile (28 x 28, `raised`, radius 6, mono 12 `text2`) then the title 14 / 600 ink on the same line, with the arrow glyph (Icon CaB `arrow-right`, 16, `text3`) at the far right; description 12 / 16 `text2`, up to 4 lines (the longest, SIP Backtester at 150 characters, takes 4 at 276 wide); footer "Click to open {title}" 12 `text3`, pinned to the tile bottom. 84 + 5 x 148 = 824: all 20 above the fold.
- Hover (one board shows it on "Option Chain"): `raised` ground, arrow in ink, title stays ink. No shadow.
- Drawn locally as `ToolTile` (no library tile exists; `SectionPanel` is a panel, not a link tile). Registry order kept.
- Optional proposal board, labelled "Proposal: grouped as in the docs": the same tiles under the docs' five group headings (Options Desk; Open Interest; Straddles and Spreads; Strategy Building; Portfolio and Backtesting, from `openalgo-docs/analytics-and-options-tools.md`). The headings are not in the app today; the base boards keep the registry order.

**Tablet 1024 x 768 (body 968 x 692).** `PageHeader` padding 12 (76). Tiles 3 columns x 7 rows, 322 x 152; 4 rows above the fold (tiles 1 to 12). Arrow always visible (no hover on touch).

**Phone 390 x 844 (body 644).** `PageHeader` padding 12 with the sub line (title stays in `PhoneTopBar`; PageHeader shows the sub only if Ca2S allows an empty title, otherwise drop the PageHeader title and keep the sub as a 12 `text2` line, 40). Then one tool per row, full width, tiled on hairlines: 12 padding, initials 28 + title 14 / 600 on row 1 with the arrow at the right (always visible), description 12 / 16 `text2` (2 to 5 lines), footer line 12 `text3`. Rows run 96 to 128; five tools above the fold. 44 minimum target is the whole row.

### 1.7 Sample data

The 20 registry entries above, verbatim, in that order. No figures. Username "trader", initial "T". Broker badge `zerodha` (no crypto row).

---

## 2. `/optionchain` (`pages/OptionChain.tsx`)

### 2.1 Who comes here and what for

The options trader during market hours (and the crypto options trader around the clock): to read where calls and puts are being written (OI and volume bars), see the ATM strike, spot and PCR, compare premiums, bid and ask and spreads across strikes, switch to Greeks to compare IV and delta, and place an order on a strike straight from the chain with B or S. They keep it open for long stretches; the table streams. Speed of reading the ATM neighbourhood and of getting to B / S matters most.

### 2.2 Priority

| Viewport | Above the fold | Can go lower or behind a disclosure |
| --- | --- | --- |
| 1440 x 900 | Controls band with Refresh; the four figures (Spot, ATM Strike, PCR, Total OI); both header rows; all 21 default rows with the ATM row; the stream status line | Nothing at the default 10 strikes. At 15 to 25 strikes the extra rows scroll inside the table with both header rows pinned |
| 1024 x 768 | Controls band; figures; header rows; 17 rows centred on ATM (25,600 to 26,400); the stream status line | Rows 25,500 to 25,550 and 26,450 to 26,500 scroll |
| 390 x 844 | Underlying, Expiry, Refresh; a one-line figures strip; the strip header; 9 rows centred on ATM (25,800 to 26,200) | Exchange, Strike Count, Price / Greeks, the three settings menus (second control row); remaining rows; the stream status |

The ATM row must be in view on load on every viewport.

### 2.3 Inventory

**Header and controls** (`:799-905`)

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:800-803` | TrendingUp icon + "Option Chain" (h1 text-3xl) |
| Exchange | `:805-817` | Select, w-24, placeholder "Exchange"; items from `toolsFnoExchanges` (NFO, BFO, MCX on an Indian broker; CRYPTO on a crypto broker). Changing it resets underlying and expiry (`:588-592`, `:723-729`) |
| Underlying | `:819-857` | Combobox button w-36, text = the underlying or "Select Underlying"; popover search "Search underlying..."; empty "No underlying found"; selected row checked |
| Expiry | `:859-870` | Select w-36, placeholder "Select Expiry", disabled while no expiries; items like "29-DEC-26" |
| Strike count | `:871-881` | Select w-36, placeholder "Strike Count"; items "5 strikes", "10 strikes", "15 strikes", "20 strikes", "25 strikes" (`:52-58`); default 10 (`types/option-chain.ts:590`) |
| View mode | `:883`, `components/option-chain/ViewModeToggle.tsx` | fieldset aria "Chain view mode", title "Switch columns between prices and Greeks (shortcut: G)", options "Price", "Greeks" (`types/option-chain.ts:160-162`). G toggles it, ignored while typing (`OptionChain.tsx:696-710`) |
| Bar settings | `:884-889`, `components/option-chain/BarSettingsDropdown.tsx` | icon button (BarChart3), sr "Bar settings"; menu groups "Bar Data": "Open Interest", "Volume"; "Bar Style": "Gradient", "Solid". Defaults OI, Gradient |
| Column settings | `:890-894`, `components/option-chain/ColumnConfigDropdown.tsx` | icon button (Settings2), sr "Column settings"; groups "Price Columns" (OI, Volume, Bid Qty, Bid, LTP, Ask, Ask Qty, Spread) and "Greeks" (IV, Vega, Theta, Gamma, Delta), each a checkbox row toggling the CE and PE pair; footer "Reset to Defaults" with RotateCcw |
| Reorder columns | `:895-899`, `components/option-chain/ColumnReorderPanel.tsx` | icon button (Columns3), sr "Reorder columns"; opens dialog "Reorder Columns", description "Drag columns to reorder them. CE and PE columns can only be reordered within their respective sections."; two lists "CALLS (CE)" and "PUTS (PE)", each row a grip, the label and a CE / PE chip; buttons "Cancel", "Save Order" |
| Refresh | `:900-903` | primary, RefreshCw icon + "Refresh"; the icon spins while loading (the label stays); disabled without an expiry or while loading |

**Figures** (`:909-967`, grid 1 / sm 2 / lg 4 cards)

| Card | Label | Value | Sub line |
| --- | --- | --- | --- |
| Spot | "{underlying} Spot", e.g. "NIFTY Spot" | `formatPrice` (toFixed 2, ungrouped) in primary colour | "Prev Close: {price}" |
| ATM | "ATM Strike" | raw strike, ungrouped | "Expiry: {expiry_date}" in the API form, e.g. "Expiry: 29DEC26" |
| PCR | "PCR" | `formatRatio`, green above 1 else yellow | "Put/Call Ratio" |
| Total OI | "Total OI" | CE total (green) "|" PE total (red), `formatInLakhs` | bar 8 high: the CE share of total OI as a green-to-primary gradient fill on a muted track; then "PCR: {ratio}" |

**Table** (`:969-1058`; `table-fixed`, `overflow-x-auto`)

- Row 1: "CALLS" (green, bold, centred over the CE columns, right border) | blank cell over Strike | "PUTS" (red, bold, left border).
- Row 2: column labels from `COLUMN_DEFINITIONS`; Strike header "Strike", w-20.
- Price mode default order (`types/option-chain.ts:498-526`): CE OI, Volume, Bid Qty, Bid, LTP, Ask, Ask Qty, Spread | Strike | PE Spread, Ask Qty, Ask, LTP, Bid, Bid Qty, Volume, OI (mirrored).
- Greeks mode default (`:532-560`, visible `:568-582`): CE IV, Vega, Theta, Gamma, Delta, LTP | Strike | PE LTP, Delta, Gamma, Theta, Vega, IV.
- The trader can hide any pair and reorder each side; the choice is saved in local storage `openalgo_option_chain_prefs`. Boards draw the defaults.
- Alignment: CE cells right, PE cells left, Strike centre (`COLUMN_DEFINITIONS`).
- Cell text: mono, tabular, 12 (`:241`).

| Column | Format today | Lines |
| --- | --- | --- |
| OI, Volume | `formatInLakhs`: "0" when missing or zero; 100 lakh and up "1040L" (no decimal); 10 to 100 lakh "28.3L"; 1 to 10 lakh "4.72L"; under a lakh "3.2K"; under a thousand the number | `:61-78`, `:245-248` |
| Bid Qty, Ask Qty | raw integer, `0` when missing | `:249-250`, `:259-260` |
| Bid, Ask | `formatPrice`, toFixed 2, ungrouped; bid red, ask green | `:251-252`, `:257-258` |
| LTP | `formatPrice`, semibold, flash on change | `:253-256` |
| Spread | ask minus bid when both above 0, else 0; tone by size | `:218-224` |
| IV | 2 decimals, semibold; `-` at half opacity when missing | `:92-102`, `:264-268` |
| Delta, Gamma | 4 decimals | `:269-280` |
| Theta, Vega | 2 decimals | `:281-292` |
| Strike | raw `{strike.strike}`, bold, ungrouped, muted ground; ATM on `bg-primary/15` | `:446-457` |

- Bars (`:227-238`): one bar per half, behind the cells, spanning the half's width in proportion to the strike's OI (or volume) over the largest on the page. CE bar anchored at the left (outer) edge, PE bar at the right (outer) edge. Gradient: green 25% fading to clear toward the strike; Solid: flat 20%.
- OTM tint (`:198-201`, `:374`, `:465`): calls above ATM and puts below ATM on `bg-amber-500/5`; the ATM row has no tint.
- Order buttons (`:385-427`, `:476-518`): "B" (green 600) and "S" (amber 600), 10px bold, appear on row hover at the strike side of each half (CE at its right end, PE at its left end). They open the order dialog with the option symbol, the exchange, `lotSize` (default 1) and `tickSize` (default 0.05).

**Status line** (`:1060-1085`)

- Left: Wifi (green) when streaming, WifiOff otherwise; a badge: "Paused" (tab hidden), "Streaming {n} symbols", "Polling", "Disconnected" (destructive). Then "Bar: OI (gradient)" or "Bar: Volume (solid)" etc.
- Right: "Last Update: {time}" by `toLocaleTimeString()` (device locale and zone), "-" before the first update.

**States**

| State | Source | Text |
| --- | --- | --- |
| Loading (no data, no error) | `:1089-1093` | spinner only, no text |
| Error | `:778-795` | replaces the whole page: a centred card in red text, "Error Loading Option Chain" (h2), the error message, Button "Retry" with RefreshCw. Messages from polling: the server's message or "Failed to fetch option chain", "Connection error", "HTTP error! status: {status}" (`hooks/useOptionChainPolling.ts`) |
| Expiry load failure | `:669` | toast error: the server's sentence or "Failed to load expiry dates" |

The "HTTP error! status: 500" form breaks the trader-message rule (it is a status code). Draw it only if a board needs that exact error; prefer the server sentence on the error board. Logged as F12.

**Order dialog** (`components/trading/PlaceOrderDialog.tsx`, mounted at `OptionChain.tsx:1096-1106`, strategy "OptionChain")

| Item | Lines | Text |
| --- | --- | --- |
| Title | `:400` | "Place Order -" {BUY or SELL} {symbol}, e.g. "Place Order - BUY NIFTY29DEC2626000CE" |
| Quote header | `QuoteHeader.tsx` | LTP, change, "Bid:" and "Ask:" with prices |
| Action | `:433-449` | label "Action"; toggle "BUY" / "SELL" |
| Quantity | `:457-499` | label "Quantity"; when `lotSize > 1`: toggle "Lots" / "Shares", input, "Lot size: {n}" and "Total qty: {n}" |
| Price Type | `:525` | label "Price Type"; "Market", "Limit", "SL-M", "SL-L" (`:34-37`); default Market |
| Product | `:543` | label "Product"; F&O: "NRML", "MIS" (`:42-43`); default NRML |
| Price | `:565-595` | label "Price", minus and plus buttons, "Tick size: {n}" (shown for Limit and SL-L) |
| Trigger Price | `:602` | for SL-M and SL-L |
| Market depth | `MarketDepthPanel.tsx:85`, `:93` | "Show Market Depth" / "Hide Market Depth"; "No depth data available" |
| Buttons | `:640`, `:651` | "Cancel"; "Place BUY Order" / "Place SELL Order", "Placing..." while placing |
| Toasts | `:301`, `:306`, `:349`, `:363` | "Please fill all required fields"; "API key not found. Please set up your API key."; the server message or "Order placement failed" (category orders). A success shows no toast here: the order event toast comes from the shared socket handler |

**What updates live**

- Through the shared WebSocket in Depth mode: LTP, bid, ask, bid and ask quantities for 21 x 2 options plus the underlying ("Streaming 43 symbols" at the default 10 strikes) (`hooks/useOptionChainLive.ts:253-305`, `:393`, `:414`).
- OI, volume and Greeks by REST poll every 30 s (`OptionChain.tsx:598-616`, `oiRefreshInterval: 30000`), paused while the tab is hidden ("Paused").
- LTP cells flash up or down on change; bars resize with OI or volume (300 ms transition).

### 2.4 Markets

- **Crypto today:** the exchange select shows "CRYPTO", the underlying BTC (or ETH, SOL, BNB, XRP), the expiry "26-DEC-26", the spot card "BTC Spot" carrying the perpetual's price (`BTCUSDFUT`), strikes 500 apart on the sample boards, lot size 1. OI and volume are contract counts; at BTC's sizes `formatInLakhs` already writes "3.2K", but anything past 1,00,000 contracts would read "L" (Approved finding 2 says K / M / B: draw M where a crypto figure reaches a million).
- **Grouping:** the page prints prices and strikes ungrouped today ("26012.45", "100000"). The v3 board groups every figure (spec rule 5): Indian grouping on NFO, international on CRYPTO (Approved finding 3), so 100,000 not 1,00,000. This is a change at implementation; flagged in section 9.
- **Spread tone:** fixed thresholds in price points (1 and 2) mark every BTC spread as poor (F4). Draw the source behaviour on the crypto board (spreads of 5 to 65 in `loss`).
- **Order dialog on crypto:** Approved finding 1: the quantity field reads "Contracts"; Approved finding 4: no Product picker. Today the dialog shows "Quantity" with no Lots toggle (lot size 1) and offers NRML / MIS. `PlaceOrderDialog` (Ca2Y) has no market or product prop (gap G4): patch locally on the crypto overlay board.
- **Last Update** uses the device clock, so no IST label here.

### 2.5 Today's layout and what is wrong for a trader

- The 1248 container leaves 96 unused each side at 1440 while 17 columns are squeezed to about 69 each.
- Stacked above the table: a 36 high header row, then four KPI cards about 110 tall, then the table. At 1440 x 900 the header, cards and two header rows take about 330, so only about 14 of the 21 rows (row height about 32) are visible; the ATM row sits mid-screen but the lowest 7 rows need a scroll.
- From `md` to `lg` the four cards wrap 2 x 2 (adding about 120), leaving 8 to 10 rows visible at 1024 x 768.
- On phones the table keeps all 17 columns and scrolls sideways with nothing pinned; the strike column scrolls out of view in either direction.
- B / S exist only on hover, so on touch devices the chain has no way to place an order.
- The error state removes the controls, so a trader on a bad expiry must reload the page.
- Bid red and ask green read as loss and profit.
- Gradient bars and the amber OTM tint add colour that is not money.

### 2.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Controls | 48 | Left: Exchange (`SelectTrigger` 28, w 96, mono value "NFO"), Underlying (combobox trigger w 144), Expiry (w 144, mono), Strike count (w 144). Right: `Segmented` (Ca1I, words, size 28) "Price" / "Greeks" with a `Tooltip` (Ca12) title "Switch columns between prices and Greeks (shortcut: G)" chord "G" on hover; three `IconButton`s 28 (Bar settings, Column settings, Reorder columns; Icon CaB `bar-chart-3`, `settings-2`, `columns-3` or their nearest names); primary `Button` 28 "Refresh" with the refresh icon |
| Figures | 72 | `StatStrip` (Ca30) size md, four items: "NIFTY Spot" value 26,012.45 caption "Prev Close: 25,863.50"; "ATM Strike" 26,000 caption "Expiry: 29DEC26"; "PCR" 0.94 caption "Put/Call Ratio"; "Total OI" value "1040L | 978L" with CE in `profit` and PE in `loss` (local value cell), caption "PCR: 0.94" and `Progress` (Ca11) tone profit, value 51.5 (the CE share) |
| Header rows | 28 + 28 | Row 1: "CALLS" in `profit` 12 / 600 centred over the CE half, blank over Strike, "PUTS" in `loss` over the PE half; `raised` ground. Row 2: column labels as micro labels on `raised`, aligned like their cells; "Strike" centred |
| Rows | 21 x 28 = 588 | The chain, drawn locally (below) |
| Status line | 28 | Left: wifi glyph + `StatusPill` (CaV, plate) "Streaming 43 symbols" tone done ("Polling" working, "Paused" off, "Disconnected" failed); then "Bar: OI (gradient)" 12 `text3`. Right: "Last Update: 14:35:08" 12 mono `text2` |

48 + 72 + 56 + 588 + 28 = 792, so 32 to spare at 1440 x 900 (28 in Analyzer). At 15 to 25 strikes the rows scroll inside the table region with the two header rows pinned and the ATM row scrolled into the centre on load.

Chain cells (local `OptionChainTable`, styled to match `OptionChainPanel` Ca38):

- Column width: Strike 80; the other 16 share 1120 (70 each); cell padding 4 / 8; mono 12; numbers grouped.
- CE half right aligned, PE half left aligned, Strike centred mono 12 / 600 on `raised`.
- ATM row: Strike cell on `accentSoft` with a 1px `accent` inner ring; the two halves stay on the surface (the ATM row is neither ITM nor OTM).
- OTM halves (calls above ATM, puts below) on `raised`; ITM halves on the surface.
- OI bars behind the cells: CE `profitSoft` from the left edge, PE `lossSoft` from the right edge, length = OI / largest OI on the page. "Gradient" (default) and "Solid" must still look different without a gradient: draw Solid as a flat fill at full soft tone, and Gradient as the same fill at half the soft tone with a 2px solid edge in the tone at the bar's end (owner check, spec forbids gradients; F13).
- Bid in `buy`, Ask in `sell`, LTP 12 / 600 ink, Spread in `profit` / `warning` / `loss` by the source thresholds, quantities and OI in `text2`.
- One board shows a tick: the 26,000 CE LTP on `profitSoft` (up), the 26,050 PE LTP on `lossSoft` (down).
- Hover row (one board, the 26,050 row): row on `raised`, and at the strike side of each half two 20 x 18 `Button`s, "B" variant buy and "S" variant sell, mono 12 / 600, over the cells nearest the strike (they cover Spread, as the source covers the nearest cells).

Overlay boards (each on the 1440 Live dark board, scrim on `c.scrim` where a dialog shows):

1. Underlying popover open under the combobox: search field "Search underlying...", list NIFTY (checked), BANKNIFTY, FINNIFTY, MIDCPNIFTY, SENSEX (the NFO / BFO set; draw the NFO list only).
2. Bar settings `Menu` (Ca1H, width 200): label "Bar Data", items "Open Interest" (selected), "Volume"; separator; label "Bar Style", "Gradient" (selected), "Solid".
3. Column settings `Menu` (width 220): label "Price Columns", 8 checkbox rows checked; label "Greeks", 5 rows unchecked; separator; "Reset to Defaults" with the rotate glyph.
4. "Reorder Columns" `Dialog` (Ca15, width 560): the description, two columns "CALLS (CE)" and "PUTS (PE)" with 28 rows each (grip glyph, label, mono CE or PE `Tag`), footer `Button` outline "Cancel" and primary "Save Order".
5. Order dialog: `PlaceOrderDialog` (Ca2Y) side buy, instrument fno, priceType MARKET, over the chain after "B" on 26,000 CE: title "Place Order - BUY NIFTY29DEC2626000CE" (the source title; Ca2Y draws "Place order" + side tag + symbol, keep the source words), Quantity in Lots mode with 1, "Lot size: 75", "Total qty: 75", Product NRML.
6. Error, v3 layout: controls band kept and enabled; figures strip and table replaced by `ErrorState` (Ca18) message "Error Loading Option Chain", detail "Failed to fetch option chain", action "Retry". Flag: today the controls disappear.
7. Loading: controls band, figures strip as `Skeleton` (Ca10) values, header rows drawn, 21 skeleton rows (gap G5: `DataTable` has no loading state; draw locally as Books did). Source shows a bare spinner; the skeleton is a skin change of the same state.
8. Toast: error "Failed to load expiry dates", top right.

**Tablet 1024 x 768 (body 968 x 692).**

- Controls band 48: same order, triggers narrowed (Exchange 88, Underlying 120, Expiry 120, Strike count 120), Segmented, three IconButtons, Refresh. 88 + 3 x 120 + 3 x 8 = 472 at the left, about 330 at the right: fits 944.
- Figures `StatStrip` md, 4 across, 64.
- Header rows 56; rows 28; status line 28. 692 - 48 - 64 - 56 - 28 = 496: 17 rows visible (25,600 to 26,400), ATM centred, the rest scroll inside the table.
- Columns: Strike 64, others 56 (cell padding 4). NIFTY values fit (longest "1,500", "565.10", "4.72L"). The BTC board does not fit at 17 columns ("5,425.50" needs about 66): on the crypto tablet board the table scrolls sideways inside its region, with a right-edge fade on the hairline to show there is more (today's behaviour).
- B / S on touch: tapping a row makes it the current row (`raised` with a 2px `accent` rule at the strike cell's top and bottom) and shows B and S at 28 x 28 in both halves; tap elsewhere to clear. Draw one board with 26,050 current. Flag: a tap path is new behaviour on touch (F7).

**Phone 390 x 844 (body 644).** Proposal, flagged (F8):

| Band | Height | Contents |
| --- | --- | --- |
| Controls row 1 | 52 | Underlying (half, 44), Expiry (half, 44), 8 gaps |
| Controls row 2 | 52 | Exchange (80, 44), Segmented "Price" / "Greeks" (120, 44), a 44 overflow `IconButton` whose `Menu` holds Strike Count (as a submenu with the five counts), Bar settings, Column settings and Reorder columns, then the primary `Button` 44 "Refresh". 80 + 120 + 44 + 96 + 3 x 8 = 364 of 366 |
| Figures | 56 | `StatStrip` md scrolling sideways: Spot, ATM Strike, PCR, Total OI |
| Strip header | 28 | "CALLS" over the left pair, "Strike", "PUTS" over the right pair; then micro labels "OI", "LTP" | "LTP", "OI" |
| Rows | 9 x 44 | Mirrored compact rows: CE OI, CE LTP | Strike | PE LTP, PE OI (Greeks mode: CE Delta, CE LTP | Strike | PE LTP, PE Delta). Bars, OTM ground and the ATM ring as on desktop |
| Status line | 28 | StatusPill and "Last Update: ..." (Bar line moves into the overflow menu's header) |

52 + 52 + 56 + 28 + 396 + 28 = 612: nine rows, 25,800 to 26,200, with ATM in the middle. Tapping a row expands it in place to a detail block (every visible column for both sides as a two-column `KeyValueList` Ca27 at 28, CE left and PE right, labels from `COLUMN_DEFINITIONS`) with "B" and "S" buttons at 44 for each side. Every column stays reachable. Fallback board if the owner prefers: today's full table, sideways scroll, with the Strike column pinned at the left edge.

Phone order: `PhoneOrderTicket` (Ca53) as a sheet for the same order (same fields and words as the dialog).

### 2.7 Sample data

Session 17 Dec 2026, 14:35 IST. Broker `zerodha`, exchange NFO, underlying NIFTY, expiry "29-DEC-26" (KPI "Expiry: 29DEC26"), 10 strikes, Price mode, bars OI / gradient. Spot 26,012.45, Prev Close 25,863.50, ATM 26,000, PCR 0.94, Total OI 1040L | 978L (CE share 51.5%), "Streaming 43 symbols", "Last Update: 14:35:08". Lot size 75, tick 0.05. Greeks are Black-76 (IV in %, theta per calendar day, vega per 1% IV; `lib/optionGreeks.ts:11-12`, `:245-246`, `:295`).

Price mode (draw these 21 rows; grouping as v3 draws it):

| CE OI | CE Volume | CE Bid Qty | CE Bid | CE LTP | CE Ask | CE Ask Qty | CE Spread | Strike | PE Spread | PE Ask Qty | PE Ask | PE LTP | PE Bid | PE Bid Qty | PE Volume | PE OI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 4.72L | 4.34L | 300 | 563.90 | 565.10 | 566.30 | 1,500 | 2.40 | 25,500 | 0.10 | 1,125 | 22.00 | 21.95 | 21.90 | 225 | 116L | 87.9L |
| 3.22L | 5.18L | 600 | 519.05 | 520.25 | 521.45 | 1,500 | 2.40 | 25,550 | 0.10 | 900 | 27.15 | 27.10 | 27.05 | 1,500 | 78.2L | 49.2L |
| 8.05L | 14.0L | 150 | 475.80 | 476.45 | 477.10 | 1,500 | 1.30 | 25,600 | 0.10 | 75 | 33.35 | 33.30 | 33.25 | 900 | 115L | 63.5L |
| 7.74L | 16.2L | 450 | 433.75 | 433.85 | 433.95 | 1,125 | 0.20 | 25,650 | 0.10 | 300 | 40.75 | 40.70 | 40.65 | 300 | 125L | 51.1L |
| 14.2L | 18.8L | 900 | 392.55 | 392.65 | 392.75 | 1,125 | 0.20 | 25,700 | 0.10 | 1,125 | 49.55 | 49.50 | 49.45 | 900 | 176L | 74.7L |
| 15.7L | 38.4L | 750 | 352.90 | 353.00 | 353.10 | 225 | 0.20 | 25,750 | 0.10 | 300 | 59.90 | 59.85 | 59.80 | 225 | 117L | 61.1L |
| 28.3L | 41.4L | 1,125 | 315.05 | 315.15 | 315.25 | 750 | 0.20 | 25,800 | 0.10 | 75 | 72.05 | 72.00 | 71.95 | 150 | 178L | 76.7L |
| 28.2L | 44.8L | 225 | 279.10 | 279.15 | 279.20 | 1,500 | 0.10 | 25,850 | 0.10 | 75 | 86.05 | 86.00 | 85.95 | 450 | 146L | 49.7L |
| 51.9L | 112L | 75 | 245.25 | 245.30 | 245.35 | 450 | 0.10 | 25,900 | 0.10 | 900 | 102.20 | 102.15 | 102.10 | 1,500 | 238L | 73.8L |
| 48.2L | 119L | 750 | 213.60 | 213.65 | 213.70 | 750 | 0.10 | 25,950 | 0.10 | 750 | 120.55 | 120.50 | 120.45 | 1,500 | 199L | 60.1L |
| 132L | 270L | 900 | 184.30 | 184.35 | 184.40 | 225 | 0.10 | **26,000 ATM** | 0.10 | 600 | 141.25 | 141.20 | 141.15 | 150 | 311L | 124L |
| 63.6L | 198L | 75 | 157.45 | 157.50 | 157.55 | 225 | 0.10 | 26,050 | 0.10 | 900 | 164.40 | 164.35 | 164.30 | 300 | 116L | 57.1L |
| 79.6L | 153L | 450 | 133.15 | 133.20 | 133.25 | 750 | 0.10 | 26,100 | 0.10 | 450 | 190.10 | 190.05 | 190.00 | 750 | 127L | 49.6L |
| 64.6L | 97.4L | 1,125 | 111.35 | 111.40 | 111.45 | 750 | 0.10 | 26,150 | 0.10 | 1,500 | 218.30 | 218.25 | 218.20 | 600 | 62.7L | 26.5L |
| 79.6L | 222L | 1,125 | 92.00 | 92.05 | 92.10 | 1,500 | 0.10 | 26,200 | 0.10 | 750 | 248.95 | 248.90 | 248.85 | 1,500 | 72.0L | 26.8L |
| 61.1L | 138L | 300 | 75.15 | 75.20 | 75.25 | 600 | 0.10 | 26,250 | 0.10 | 75 | 282.10 | 282.05 | 282.00 | 450 | 21.7L | 13.8L |
| 91.4L | 213L | 1,500 | 60.60 | 60.65 | 60.70 | 225 | 0.10 | 26,300 | 0.20 | 600 | 317.60 | 317.50 | 317.40 | 1,125 | 33.8L | 13.6L |
| 57.5L | 72.2L | 1,500 | 48.20 | 48.25 | 48.30 | 1,500 | 0.10 | 26,350 | 0.20 | 150 | 355.20 | 355.10 | 355.00 | 300 | 13.2L | 6.40L |
| 67.0L | 83.1L | 1,500 | 37.85 | 37.90 | 37.95 | 450 | 0.10 | 26,400 | 1.30 | 450 | 395.40 | 394.75 | 394.10 | 150 | 7.26L | 5.49L |
| 51.1L | 46.6L | 150 | 29.30 | 29.35 | 29.40 | 900 | 0.10 | 26,450 | 2.40 | 900 | 437.40 | 436.20 | 435.00 | 150 | 3.28L | 2.82L |
| 82.4L | 67.5L | 600 | 22.35 | 22.40 | 22.45 | 150 | 0.10 | 26,500 | 2.40 | 750 | 480.45 | 479.25 | 478.05 | 225 | 6.71L | 4.04L |

Spreads give all three tones: 0.10 / 0.20 `profit`, 1.30 `warning`, 2.40 `loss`. Largest OI on the page: 132L (CE, 26,000), so that bar is full length.

Greeks mode (same strikes):

| CE IV | CE Vega | CE Theta | CE Gamma | CE Delta | CE LTP | Strike | PE LTP | PE Delta | PE Gamma | PE Theta | PE Vega | PE IV |
| ---: | ---: | ---: | ---: | ---: | ---: | :---: | --- | --- | --- | --- | --- | --- |
| 9.28 | 8.54 | -3.29 | 0.0004 | 0.8960 | 565.10 | 25,500 | 21.95 | -0.1040 | 0.0004 | -3.29 | 8.54 | 9.28 |
| 9.20 | 9.71 | -3.71 | 0.0005 | 0.8755 | 520.25 | 25,550 | 27.10 | -0.1245 | 0.0005 | -3.71 | 9.71 | 9.20 |
| 9.12 | 10.94 | -4.15 | 0.0005 | 0.8518 | 476.45 | 25,600 | 33.30 | -0.1482 | 0.0005 | -4.15 | 10.94 | 9.12 |
| 9.05 | 12.20 | -4.59 | 0.0006 | 0.8248 | 433.85 | 25,650 | 40.70 | -0.1752 | 0.0006 | -4.59 | 12.20 | 9.05 |
| 8.98 | 13.46 | -5.02 | 0.0007 | 0.7944 | 392.65 | 25,700 | 49.50 | -0.2056 | 0.0007 | -5.02 | 13.46 | 8.98 |
| 8.91 | 14.69 | -5.43 | 0.0007 | 0.7605 | 353.00 | 25,750 | 59.85 | -0.2395 | 0.0007 | -5.43 | 14.69 | 8.91 |
| 8.84 | 15.83 | -5.81 | 0.0008 | 0.7232 | 315.15 | 25,800 | 72.00 | -0.2768 | 0.0008 | -5.81 | 15.83 | 8.84 |
| 8.77 | 16.85 | -6.14 | 0.0009 | 0.6827 | 279.15 | 25,850 | 86.00 | -0.3173 | 0.0009 | -6.14 | 16.85 | 8.77 |
| 8.71 | 17.71 | -6.40 | 0.0009 | 0.6392 | 245.30 | 25,900 | 102.15 | -0.3608 | 0.0009 | -6.40 | 17.71 | 8.71 |
| 8.65 | 18.35 | -6.59 | 0.0009 | 0.5933 | 213.65 | 25,950 | 120.50 | -0.4067 | 0.0009 | -6.59 | 18.35 | 8.65 |
| 8.59 | 18.75 | -6.68 | 0.0010 | 0.5454 | 184.35 | **26,000 ATM** | 141.20 | -0.4546 | 0.0010 | -6.68 | 18.75 | 8.59 |
| 8.53 | 18.87 | -6.68 | 0.0010 | 0.4963 | 157.50 | 26,050 | 164.35 | -0.5037 | 0.0010 | -6.68 | 18.87 | 8.53 |
| 8.47 | 18.70 | -6.58 | 0.0010 | 0.4467 | 133.20 | 26,100 | 190.05 | -0.5533 | 0.0010 | -6.58 | 18.70 | 8.47 |
| 8.42 | 18.24 | -6.38 | 0.0010 | 0.3973 | 111.40 | 26,150 | 218.25 | -0.6027 | 0.0010 | -6.38 | 18.24 | 8.42 |
| 8.36 | 17.50 | -6.08 | 0.0009 | 0.3491 | 92.05 | 26,200 | 248.90 | -0.6509 | 0.0009 | -6.08 | 17.50 | 8.36 |
| 8.31 | 16.51 | -5.70 | 0.0009 | 0.3028 | 75.20 | 26,250 | 282.05 | -0.6972 | 0.0009 | -5.70 | 16.51 | 8.31 |
| 8.26 | 15.31 | -5.26 | 0.0008 | 0.2590 | 60.65 | 26,300 | 317.50 | -0.7410 | 0.0008 | -5.26 | 15.31 | 8.26 |
| 8.22 | 13.95 | -4.76 | 0.0008 | 0.2185 | 48.25 | 26,350 | 355.10 | -0.7815 | 0.0008 | -4.76 | 13.95 | 8.22 |
| 8.17 | 12.48 | -4.24 | 0.0007 | 0.1816 | 37.90 | 26,400 | 394.75 | -0.8184 | 0.0007 | -4.24 | 12.48 | 8.17 |
| 8.13 | 10.96 | -3.70 | 0.0006 | 0.1486 | 29.35 | 26,450 | 436.20 | -0.8514 | 0.0006 | -3.70 | 10.96 | 8.13 |
| 8.09 | 9.45 | -3.17 | 0.0005 | 0.1197 | 22.40 | 26,500 | 479.25 | -0.8803 | 0.0005 | -3.17 | 9.45 | 8.09 |

One missing Greek for the `--` case: draw the 25,500 PE IV as `--` on one board only (a deep OTM put whose IV did not solve), if a board shows the missing state.

**Crypto board** (row "Crypto broker"). Broker `deltaexchange`, exchange CRYPTO, underlying BTC, expiry "26-DEC-26" (KPI "Expiry: 26DEC26"), 10 strikes. "BTC Spot" 98,412.50 (the perpetual BTCUSDFUT), Prev Close 97,176.50, ATM 98,000, PCR 0.88, Total OI 43.0K | 37.8K (CE share 53.2%), "Streaming 43 symbols". Lot size 1. Spreads all read `loss` under the source thresholds (F4). Strikes 500 apart, 93,000 to 103,000 (note 100,000 and up use international grouping).

| CE OI | CE Volume | CE Bid Qty | CE Bid | CE LTP | CE Ask | CE Ask Qty | CE Spread | Strike | PE Spread | PE Ask Qty | PE Ask | PE LTP | PE Bid | PE Bid Qty | PE Volume | PE OI |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 263 | 26 | 8 | 5,393.00 | 5,425.50 | 5,458.00 | 40 | 65.00 | 93,000 | 5.00 | 25 | 15.50 | 13.00 | 10.50 | 5 | 267 | 2.2K |
| 268 | 66 | 12 | 4,905.00 | 4,934.50 | 4,964.00 | 40 | 59.00 | 93,500 | 5.00 | 20 | 24.50 | 22.00 | 19.50 | 40 | 138 | 1.6K |
| 472 | 53 | 4 | 4,422.00 | 4,449.00 | 4,475.50 | 40 | 53.50 | 94,000 | 5.00 | 2 | 39.00 | 36.50 | 34.00 | 20 | 772 | 2.7K |
| 428 | 60 | 10 | 3,947.00 | 3,970.50 | 3,994.50 | 25 | 47.50 | 94,500 | 5.00 | 8 | 60.50 | 58.00 | 55.50 | 8 | 305 | 2.0K |
| 952 | 226 | 20 | 3,482.50 | 3,503.50 | 3,524.50 | 25 | 42.00 | 95,000 | 5.00 | 25 | 93.50 | 91.00 | 88.50 | 20 | 1.7K | 4.1K |
| 870 | 298 | 15 | 3,033.00 | 3,051.50 | 3,069.50 | 5 | 36.50 | 95,500 | 5.00 | 8 | 141.50 | 139.00 | 136.50 | 5 | 788 | 2.3K |
| 1.4K | 384 | 25 | 2,603.00 | 2,618.50 | 2,634.50 | 15 | 31.50 | 96,000 | 5.00 | 2 | 208.50 | 206.00 | 203.50 | 4 | 1.7K | 2.9K |
| 1.5K | 425 | 5 | 2,197.00 | 2,210.50 | 2,223.50 | 40 | 26.50 | 96,500 | 5.00 | 2 | 300.50 | 298.00 | 295.50 | 10 | 1.8K | 2.3K |
| 2.1K | 1.3K | 2 | 1,821.50 | 1,832.50 | 1,843.50 | 10 | 22.00 | 97,000 | 5.00 | 20 | 422.50 | 420.00 | 417.50 | 40 | 2.2K | 2.8K |
| 2.2K | 1.3K | 15 | 1,480.00 | 1,489.00 | 1,498.00 | 15 | 18.00 | 97,500 | 7.00 | 15 | 580.00 | 576.50 | 573.00 | 40 | 1.2K | 2.6K |
| 3.2K | 1.1K | 20 | 1,177.00 | 1,184.00 | 1,191.00 | 5 | 14.00 | **98,000 ATM** | 9.50 | 12 | 776.50 | 771.50 | 767.00 | 4 | 1.0K | 2.6K |
| 2.8K | 1.1K | 2 | 914.50 | 920.00 | 925.50 | 5 | 11.00 | 98,500 | 12.00 | 20 | 1,013.50 | 1,007.50 | 1,001.50 | 8 | 734 | 2.3K |
| 3.9K | 2.0K | 10 | 693.00 | 697.00 | 701.50 | 15 | 8.50 | 99,000 | 15.50 | 10 | 1,292.50 | 1,284.50 | 1,277.00 | 15 | 866 | 2.1K |
| 2.6K | 1.3K | 25 | 512.00 | 515.00 | 518.00 | 15 | 6.00 | 99,500 | 19.00 | 40 | 1,612.00 | 1,602.50 | 1,593.00 | 12 | 628 | 1.3K |
| 3.8K | 954 | 25 | 367.50 | 370.00 | 372.50 | 40 | 5.00 | 100,000 | 23.50 | 15 | 1,969.50 | 1,957.50 | 1,946.00 | 40 | 818 | 1.8K |
| 2.7K | 1.3K | 8 | 256.00 | 258.50 | 261.00 | 12 | 5.00 | 100,500 | 28.00 | 2 | 2,360.00 | 2,346.00 | 2,332.00 | 10 | 335 | 570 |
| 3.3K | 676 | 40 | 173.50 | 176.00 | 178.50 | 5 | 5.00 | 101,000 | 33.00 | 12 | 2,780.00 | 2,763.50 | 2,747.00 | 25 | 217 | 681 |
| 2.1K | 472 | 40 | 113.50 | 116.00 | 118.50 | 40 | 5.00 | 101,500 | 38.50 | 4 | 3,222.50 | 3,203.50 | 3,184.00 | 8 | 107 | 405 |
| 3.4K | 1.1K | 40 | 72.00 | 74.50 | 77.00 | 10 | 5.00 | 102,000 | 44.00 | 10 | 3,684.00 | 3,662.00 | 3,640.00 | 4 | 83 | 399 |
| 2.2K | 362 | 4 | 44.00 | 46.50 | 49.00 | 20 | 5.00 | 102,500 | 49.50 | 20 | 4,158.50 | 4,134.00 | 4,109.00 | 4 | 29 | 221 |
| 2.6K | 284 | 12 | 25.50 | 28.00 | 30.50 | 4 | 5.00 | 103,000 | 55.50 | 15 | 4,643.50 | 4,615.50 | 4,588.00 | 5 | 33 | 176 |

ATM Greeks for the crypto Greeks board (98,000): CE IV 15.56, Vega 61.03, Theta -52.07, Gamma 0.0002, Delta 0.5726, LTP 1,184.00 | PE LTP 771.50, Delta -0.4274, Gamma 0.0002, Theta -52.07, Vega 61.03, IV 15.56. Other strikes, IV runs 16.47 (93,000) down to 15.31 (103,000); delta CE 0.9856 to 0.0307. (The spec's 1,184.00 for this option forces an ATM IV near 15.5%, low for Bitcoin; it is sample data.)

Crypto order overlay: "B" on 98,000 CE: title "Place Order - BUY BTC26DEC2698000CE", quantity field labelled "Contracts" with 1 (Approved finding 1), no Product row (Approved finding 4), Price Type Market.

---

## 3. `/ivchart` (`pages/IVChart.tsx`, title "Option Greeks")

### 3.1 Who comes here and what for

An options trader checking how the ATM option's implied volatility and Greeks have moved today or over the last few days: whether IV is being crushed or bid up, how fast theta is eating premium, how delta is drifting with spot. Typical use is before entering or adjusting a position, and after a move to see if volatility followed. They read the shape and the latest value; they compare CE with PE.

### 3.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | Controls with Refresh; ATM Strike, LTP and the CE and PE symbols with latest IV; the five metric tabs; both charts (CE and PE) with their latest values | Nothing |
| 1024 x 768 | Same; charts side by side at about 480 wide | Nothing |
| 390 x 844 | Underlying, Expiry, Refresh; the info lines; tabs; the CE chart | Exchange, Interval, Days (second control row); the PE chart below |

### 3.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:422` | CardTitle "Option Greeks" (text-xl) inside one Card in `container max-w-7xl` (`:419-421`) |
| Exchange | `:427-438` | Select w-[100px], placeholder "Exchange", items from `toolsFnoExchanges` |
| Underlying | `:440-477` | combobox w-[140px], text = the underlying or "Underlying"; search "Search underlying..."; empty "No underlying found" |
| Expiry | `:479-490` | Select w-[140px], placeholder "Expiry"; items like "29-DEC-26" |
| Interval | `:492-503` | Select w-[100px], placeholder "Interval"; items from the API, fallback "1m", "3m", "5m", "10m", "15m", "30m", "1h" (`:266-288`); default "5m" |
| Days | `:505-516` | Select w-[100px], placeholder "Days"; "1 Day", "5 Days", "10 Days", "15 Days"; default "1 Day" |
| Refresh | `:518-520` | outline, size sm, "Refresh" / "Loading..." while loading, disabled while loading |
| Info bar | `:524-551` (only with data) | "ATM Strike: " + `formatStrike`; "LTP: " + underlying price (2 decimals, grouped); green dot "CE: " + CE symbol + latest IV in green; red dot "PE: " + PE symbol + latest IV in red |
| Tabs | `:554-562` | grid of 5, max-w-md: "IV", "Delta", "Theta", "Vega", "Gamma" |
| Panels | `:565-607` | per metric, grid 1 / md 2: header "{CE symbol} {label}" in green with the latest value at the right in `text2`; same for PE in red; chart 350 high (`:89`), bordered. Before data: "CE IV" / "PE IV" headers with "--" |
| Value formats | `:53-87` | IV percent, 2 decimals ("8.59%"); Delta, Theta, Vega 4 decimals grouped ("-6.6848"); Gamma 6 decimals ("0.000976"); missing "--" (`:404-413`) |
| Chart engine | `:18-19`, `:104-118` | `openalgo-charts` line series; CE line in the theme's up colour, PE in its down colour; the value tag on the right scale in the line colour; time axis labelled in IST by the engine, clock times on 1 day, dates across days (`:13-15`) |
| Toasts | `:343`, `:370`, `:373` | "Failed to fetch expiry dates"; the server message or "Failed to load data"; "Failed to fetch data" (category positions) |
| Loading, empty, error | none on the page | only the button label changes; empty charts show their headers with "--" |

**What updates:** nothing streams. Data reloads on every control change (`:386-388`) and on Refresh. Switching tabs keeps all ten charts mounted and only shows the current pair.

### 3.4 Markets

- **Crypto today:** exchange "CRYPTO", underlying BTC, expiry "26-DEC-26", symbols `BTC26DEC2698000CE` / `PE`, LTP = the perpetual's last price. The service branches for crypto (section 0.5).
- **Grouping:** values here are under 1,00,000 for BTC, so grouping only shows in the ATM strike above 99,999 ("1,00,000" today, "100,000" with Approved finding 3).
- **Time axis:** labelled in IST by the engine for every market (`:13-15`); a 24/7 market drawn on a "1 Day" range runs midnight to midnight IST. Draw the IST axis on the crypto board (source) and see F3.

### 3.5 Today's layout and what is wrong for a trader

- A Card inside a `max-w-7xl` container inside the Layout container: at 1440 the charts are about 590 wide and 350 tall, leaving about 300 empty below the fold line and margins at both sides.
- Ten charts are mounted; only two show. Fine for behaviour, irrelevant to the skin.
- The info bar wraps unpredictably below 1100; on phones the controls wrap to three rows and the charts stack, each 350 tall.
- The latest value sits at the far right of each header in muted text: the most important number on the page is the quietest.
- No loading or error state: a failed load looks like an empty chart.

### 3.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Controls | 48 | Exchange (w 96), Underlying (w 136), Expiry (w 136), Interval (w 88, mono), Days (w 96); primary "Refresh" at the right |
| Metric band | 40 | `Tabs` (Ca1J, size 40, hairline off; the band draws it) "IV", "Delta", "Theta", "Vega", "Gamma", current "IV". At the right of the same band, the info line: "ATM Strike" 26,000; "LTP" 26,012.45; a 6px `profit` dot, "CE" `NIFTY29DEC2626000CE` (mono) 8.59% in `profit`; a 6px `loss` dot, "PE" `NIFTY29DEC2626000PE` 8.59% in `loss`. Labels 12 `text2`, values 12 mono. Keep the source words "ATM Strike", "LTP", "CE", "PE" |
| Charts | 736 | Two `SectionPanel`s (Ca29, header 40, `divide: 'right'` on the first), 600 wide each. Header: "NIFTY29DEC2626000CE IV" in `profit` 14 / 600 at the left; the latest value "8.59%" at the right in mono 18 ink (promoted from muted; same text). Body 696: the line chart drawn locally in the engine's look (hairline grid, right price scale mono 12 `text3`, time scale `text3`, line 1.5 in the side tone, value tag in the side tone at the right scale). PE panel the same in `loss` |

Local drawing: the chart body (`ChartCanvas` Ca1 has `kind: 'line'` but no series colour or value-formatter prop, gap G3). `ChartPane` (Ca2P) is the /trading pane with a legend and quick entry, which this page does not have.

States (one board each, desktop Live dark): before data (both headers "CE IV" / "PE IV" with "--", empty plot frames, info line hidden); loading (Refresh label "Loading...", disabled; plots keep the last data); toast error "Failed to load data".

**Tablet 1024 x 768 (body 968 x 692).** Controls 48 (widths 88 / 120 / 120 / 80 / 88 + Refresh, fits 944). Metric band 40 with the tabs only; the info line drops to its own 32 band below. Charts side by side, 484 wide, 692 - 48 - 40 - 32 - 40 = 532 plot height.

**Phone 390 x 844 (body 644).** Row 1 (52): Underlying, Expiry (halves, 44). Row 2 (52): Exchange 88, Interval 72, Days 88, primary "Refresh" 86 (44 high). Tabs (44, stretch, 5 equal). Info in three 24 lines (72): "ATM Strike" 26,000 and "LTP" 26,012.45 on line 1; the CE dot, symbol and IV on line 2; the PE dot, symbol and IV on line 3. CE panel: header 36 + plot 300. 52 + 52 + 44 + 72 + 336 = 556; the PE panel's header shows from 556 and its plot is below the fold.

### 3.7 Sample data

NIFTY, NFO, expiry "29-DEC-26", interval "5m", "1 Day", 17 Dec 2026, bars 09:15 to 14:35 IST (65 points). ATM Strike 26,000, LTP 26,012.45. CE `NIFTY29DEC2626000CE`, PE `NIFTY29DEC2626000PE`.

| Metric | CE at 09:15 | CE latest (14:35) | PE at 09:15 | PE latest | Shape |
| --- | --- | --- | --- | --- | --- |
| IV | 9.42% | 8.59% | 9.61% | 8.59% | Both fall through the morning as the market rises, flatten after 13:00 |
| Delta | 0.4705 | 0.5454 | -0.5295 | -0.4546 | CE rises with spot (25,863 at the open to 26,012) |
| Theta | -6.4120 | -6.6848 | -6.4120 | -6.6848 | Slowly more negative |
| Vega | 18.9210 | 18.7458 | 18.9210 | 18.7458 | Gently down |
| Gamma | 0.000941 | 0.000976 | 0.000941 | 0.000976 | Gently up |

Crypto board: BTC, CRYPTO, expiry "26-DEC-26", "5m", "1 Day" (288 points, 14:35 IST on 16 Dec to 14:35 IST on 17 Dec, labelled in IST). ATM Strike 98,000, LTP 98,412.50. CE `BTC26DEC2698000CE`, PE `BTC26DEC2698000PE`. Latest: IV 15.56% both; Delta 0.5726 / -0.4274; Theta -52.0690; Vega 61.0288; Gamma 0.000162. At the start: IV 16.10%, Delta 0.4920 / -0.5080, Theta -50.1200, Vega 62.8000, Gamma 0.000158.

---

## 4. `/oitracker` (`pages/OITracker.tsx`)

### 4.1 Who comes here and what for

An options trader reading where open interest is stacked: the biggest call OI above spot reads as resistance, the biggest put OI below as support. They also want the PCR figures and the futures premium at a glance. Used before the open, at intervals during the day and before choosing strikes to write.

### 4.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | Controls with Refresh; the eight figures; the whole chart with the ATM marker and legend | Nothing |
| 1024 x 768 | Same, chart shorter | Nothing |
| 390 x 844 | Underlying, Expiry, Refresh; the figures strip (sideways); the chart around ATM | The far strikes (scroll inside the chart) |

### 4.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:347` | "OI Tracker" (h1 text-2xl) |
| Exchange | `:349-359` | Select w-[100px], placeholder "Exchange" |
| Underlying | `:361-399` | combobox w-[160px], "Underlying"; "Search underlying..."; "No underlying found" |
| Expiry | `:401-413` | Select w-[160px], placeholder "Expiry" |
| Refresh | `:415-424` | outline sm, "Refresh" / "Loading..." |
| Controls wrap | `:348` | the control group does not wrap (`flex items-center gap-3`) |
| Badges | `:429-457` | "Spot: " (2 decimals, grouped); "Futures: " (only when sent); "Lot Size: "; "PCR (OI): "; "PCR (Vol): " (`formatRatio`, "-" when missing); "ATM: " (`formatStrike`); "Total CE OI: " and "Total PE OI: " (`compactIndian`: L and Cr, whole number below a lakh) |
| Chart | `:199-341`, Plotly, 500 high | Title "{underlying} {expiry as 29DEC26} - current" (`:281`). Traces "Call Options OI (lots)" `#22c55e` and "Put Options OI (lots)" `#ef4444`, grouped bars per strike, OI in lots (`lib/openInterestLots.ts`). Hover "Strike {strike}<br>CE OI: {n}" / "PE OI: {n}". Dashed vertical line at ATM with annotation "{underlying} ATM Strike {strike}" (`:256`). X title "Strike Price", Y title "Open Interest" (`:308`, `:314`). Tick labels every floor(n / 15) strikes, angled -45 (`:306-311`). Legend horizontal under the plot. Mode bar shown without pan, select, lasso, autoscale, spike lines, logo. Indian locale (`PLOTLY_INDIAN_LOCALE`) |
| Loading | `:463-466` | "Loading OI data..." (500 high) |
| Empty | `:475-480` | "No OI data available" (expiry chosen); "Select an underlying and expiry to view OI data" (no expiry) |
| Toast | `:158`, `:162` | "Failed to fetch OI data" |

**What updates:** nothing streams; Refresh and control changes reload. The service returns 47 strikes (`strike_count` 23 each side of ATM).

### 4.4 Markets

- **Crypto today:** "CRYPTO", BTC; "Spot" and "Futures" both show the perpetual's price (the service uses the perpetual as the futures price, `oi_tracker_service.py:47-70`), so the two badges repeat one number (F2). "Lot Size: 1".
- **The legend says "(lots)"** on crypto, where OI is in contracts and lot size is 1 (F1). Draw the source text.
- **Totals:** `compactIndian` writes BTC totals in full ("56,148"), so no L / Cr appears at BTC sizes; above 1,00,000 it would write L (Approved finding 2: K / M / B). Ticks and hover use the Indian Plotly locale, which groups 1,00,000 the Indian way (Approved finding 3: international on crypto).

### 4.5 Today's layout and what is wrong for a trader

- Header, a wrapping badge row (two lines below 1280) and a 500 high chart in a card: at 1440 x 900 the chart's legend and x axis title sit just below the fold.
- Badges are grey pills of equal weight: Spot, PCR and the totals read as one string.
- 47 strikes with labels every 3rd, angled -45, take about 60 px of height that a horizontal label would not need at this width.
- The controls do not wrap, so below about 560 they overflow the row (no `flex-wrap`).
- Phone: a 500 high chart with 47 bar pairs in about 340 px is unreadable without zooming.

### 4.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Controls | 48 | Exchange (w 96), Underlying (w 152), Expiry (w 152); primary "Refresh" at the right |
| Figures | 64 | `StatStrip` (Ca30) md, 8 items: "Spot" 26,012.45; "Futures" 26,081.00; "Lot Size" 75; "PCR (OI)" 0.92; "PCR (Vol)" 1.13; "ATM" 26,000; "Total CE OI" 13.0Cr; "Total PE OI" 12.1Cr. Each item 150 wide |
| Chart | 712 | `SectionPanel` (header 40): title "NIFTY 29DEC26 - current" 14 / 600; mode bar IconButtons 24 at the right. Body 672: plot (local SVG) with y axis "Open Interest" (left, mono ticks grouped "1,50,000"), x axis "Strike Price"; 47 strike groups about 23 wide, CE bar `profit`, PE bar `loss`, each about 9 wide with a 1px gap; ATM: dashed ink vertical line with the annotation "NIFTY ATM Strike 26,000" as a `Tag` neutral at the top; tick labels every 3rd strike, horizontal (they fit at 69 px apart; source angles them -45, flagged); legend row 28 under the plot: two 8px squares with "Call Options OI (lots)" and "Put Options OI (lots)" |

One board shows a hover on the 26,000 pair: `Tooltip` (Ca12) "Strike 26,000" with sub "CE OI: 1,76,194" (CE bar on `profit`, others dimmed to 60%).

**Tablet 1024 x 768 (body 968 x 692).** Controls 48; figures `StatStrip` md with 8 items at 121 each (labels "Total CE OI" fit at 12); chart panel 692 - 48 - 64 = 580 (plot 512 with legend). Ticks every 3rd strike, 55 apart: horizontal still fits ("26,000" is 43 wide in mono 12).

**Phone 390 x 844 (body 644).** Row 1 (52) Underlying, Expiry; row 2 (52) Exchange and primary "Refresh". Figures strip 56, scrolling sideways (8 items). Chart panel: header 36 with the title (mode bar in a 44 overflow menu), body 448. Proposal (F8): rotate the plot so strikes run down the left as rows (20 per strike, grouped CE and PE bars growing right), ATM line horizontal, scrolled so the ATM row is centred; 22 rows visible (25,450 to 26,550); the rest scroll inside the panel. Legend under the panel. Fallback: the source orientation, 340 wide, labels every 6th strike.

States (desktop, one board each): "Select an underlying and expiry to view OI data" (no expiry: figures strip hidden, chart panel with the sentence centred); "Loading OI data..." with a Spinner; "No OI data available"; toast "Failed to fetch OI data".

### 4.7 Sample data

NIFTY, NFO, expiry "29-DEC-26", 47 strikes 24,850 to 27,150. Spot 26,012.45; Futures 26,081.00; Lot Size 75; PCR (OI) 0.92; PCR (Vol) 1.13; ATM 26,000; Total CE OI 13.0Cr; Total PE OI 12.1Cr. OI in lots (CE / PE), consistent with the option chain:

24,850: 2 / 1,761 · 24,900: 7 / 3,832 · 24,950: 9 / 4,250 · 25,000: 35 / 12,941 · 25,050: 37 / 9,820 · 25,100: 101 / 13,748 · 25,150: 104 / 13,862 · 25,200: 248 / 28,065 · 25,250: 351 / 22,291 · 25,300: 816 / 41,796 · 25,350: 915 / 35,798 · 25,400: 1,826 / 61,716 · 25,450: 2,413 / 47,963 · 25,500: 6,288 / 1,17,148 · 25,550: 4,290 / 65,561 · 25,600: 10,729 / 84,642 · 25,650: 10,316 / 68,124 · 25,700: 18,929 / 99,661 · 25,750: 20,918 / 81,479 · 25,800: 37,692 / 1,02,220 · 25,850: 37,541 / 66,201 · 25,900: 69,204 / 98,361 · 25,950: 64,266 / 80,109 · **26,000: 1,76,194 / 1,65,194** · 26,050: 84,830 / 76,076 · 26,100: 1,06,082 / 66,089 · 26,150: 86,092 / 35,335 · 26,200: 1,06,071 / 35,775 · 26,250: 81,468 / 18,377 · 26,300: 1,21,868 / 18,152 · 26,350: 76,607 / 8,536 · 26,400: 89,328 / 7,319 · 26,450: 68,156 / 3,758 · 26,500: 1,09,840 / 5,390 · 26,550: 60,766 / 1,760 · 26,600: 66,426 / 1,530 · 26,650: 43,243 / 805 · 26,700: 46,696 / 627 · 26,750: 25,220 / 342 · 26,800: 31,831 / 206 · 26,850: 19,919 / 107 · 26,900: 16,430 / 83 · 26,950: 9,423 / 29 · 27,000: 14,950 / 34 · 27,050: 4,566 / 9 · 27,100: 3,931 / 5 · 27,150: 2,566 / 2

(The separator "·" is only for this brief.)

Crypto board: BTC, CRYPTO, "26-DEC-26", 47 strikes 86,500 to 109,500 (500 apart). Spot 98,412.50; Futures 98,412.50; Lot Size 1; PCR (OI) 0.86; PCR (Vol) 1.05; ATM 98,000; Total CE OI 56,148; Total PE OI 48,546. Title "BTC 26DEC26 - current"; annotation "BTC ATM Strike 98,000". OI (contracts, CE / PE):

86,500: 0 / 117 · 87,000: 0 / 222 · 87,500: 1 / 216 · 88,000: 2 / 332 · 88,500: 3 / 332 · 89,000: 9 / 543 · 89,500: 12 / 521 · 90,000: 29 / 1,193 · 90,500: 27 / 998 · 91,000: 50 / 1,529 · 91,500: 71 / 1,134 · 92,000: 108 / 1,554 · 92,500: 113 / 1,616 · 93,000: 263 / 2,169 · 93,500: 268 / 1,561 · 94,000: 472 / 2,717 · 94,500: 428 / 2,000 · 95,000: 952 / 4,064 · 95,500: 870 / 2,270 · 96,000: 1,355 / 2,868 · 96,500: 1,522 / 2,344 · 97,000: 2,100 / 2,759 · 97,500: 2,165 / 2,594 · **98,000: 3,162 / 2,620** · 98,500: 2,825 / 2,268 · 99,000: 3,906 / 2,085 · 99,500: 2,595 / 1,309 · 100,000: 3,834 / 1,761 · 100,500: 2,678 / 570 · 101,000: 3,263 / 681 · 101,500: 2,129 / 405 · 102,000: 3,446 / 399 · 102,500: 2,185 / 221 · 103,000: 2,581 / 176 · 103,500: 2,126 / 112 · 104,000: 1,907 / 93 · 104,500: 1,408 / 57 · 105,000: 2,389 / 69 · 105,500: 996 / 22 · 106,000: 1,075 / 22 · 106,500: 610 / 9 · 107,000: 730 / 8 · 107,500: 421 / 3 · 108,000: 419 / 2 · 108,500: 287 / 1 · 109,000: 216 / 0 · 109,500: 140 / 0

---

## 5. `/oirange` (`pages/OIRange.tsx`)

### 5.1 Who comes here and what for

The same trader as OI Tracker, zoomed to the strikes that matter: a window around ATM (5 to 20 strikes each side) or a hand-picked min and max, with PCR and totals for that window only. Many leave it open on a second screen with auto-refresh on, watching OI build at a few strikes through the session.

### 5.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | Controls with the Auto-refresh switch and Refresh; the range controls; the range figures and "Last updated"; the chart | Nothing |
| 1024 x 768 | Same, chart shorter | Nothing |
| 390 x 844 | Underlying, Expiry, Refresh, Auto-refresh; Min and Max Strike; the quick buttons; the chart's top half | Figures strip (sideways), the rest of the chart |

### 5.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:496` | "OI Range" |
| Exchange, Underlying, Expiry, Refresh | `:497-573` | as OI Tracker (widths 100 / 160 / 160), but the group wraps (`flex-wrap`, `:497`) |
| Auto-refresh | `:575-586` | Switch + label "Auto-refresh (1m)"; off by default (`:87`); disabled without an expiry; refetches every 60 s while on (`:45-47`, `:201-210`) |
| Range card | `:591-704` | All controls disabled without data |
| Min Strike | `:595-630` | label "Min Strike"; outline icon buttons 36 with minus (aria "Decrease min strike") and plus ("Increase min strike"); number input w-28, centred, raw value ("25500"). Each press moves one strike step |
| Max Strike | `:632-667` | label "Max Strike"; "Decrease max strike" / "Increase max strike" |
| Strikes above & below ATM | `:669-701` | label "Strikes above & below ATM"; outline sm buttons "5", "10", "15", "20" (each applies, none stays selected); outline "Show All"; ghost "Reset" with a rotate icon (back to 10, `DEFAULT_AROUND`) |
| Badges | `:707-741` | "Spot: ", "Futures: " (when sent), "Lot Size: ", "ATM: ", "Strikes in range: {n}", "PCR (range): ", "Total CE OI: ", "Total PE OI: "; at the right "Last updated: {17 Dec 2026, 14:35} IST" (`formatDateTimeIst`) |
| Chart | `:355-480`, Plotly 500 high | As OI Tracker; title "{underlying} {29DEC26} ({min} - {max})" e.g. "NIFTY 29DEC26 (25,500 - 26,500)" (`:421-428`); ATM marker only when ATM is in range (`:388-389`) |
| Loading | `:746-749` | "Loading OI data..." |
| Empty | `:759-765` | "No strikes in the selected range" (data, nothing in range); "No OI data available"; "Select an underlying and expiry to view OI data" |
| Toast | source | as OI Tracker ("Failed to fetch OI data") |

**What updates:** with Auto-refresh on, the whole page refetches every minute and "Last updated" moves; otherwise on Refresh and control changes. Range changes recompute the chart and the range figures without a fetch.

### 5.4 Markets

As OI Tracker (Spot equals Futures on crypto, "(lots)" in the legend, Indian locale in the chart). Plus "Last updated: ... IST" on crypto (F3). The min and max inputs show raw numbers ("98000") on every market.

### 5.5 Today's layout and what is wrong for a trader

- Four stacked blocks (header, range card about 90 high, badge row, chart 500) push the chart's lower half below the fold at 1440 x 900.
- The quick buttons look like a choice but keep no state, so after pressing "15" nothing on the page says the range is 15 each side, except "Strikes in range: 31".
- "Last updated" floats at the far right of the badge row and wraps under it below 1280.

### 5.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Controls | 48 | Exchange, Underlying, Expiry at the left; then `Switch` (Ca1K) with label "Auto-refresh (1m)"; primary "Refresh" at the right |
| Range | 56 | `Field` (Ca1O, label "Min Strike", micro) with `Input` (Ca1E) kind number, stepper on, size 32, value "25500" (raw, centred as in the source), width 160; the same for "Max Strike" "26500"; then a `Field` "Strikes above & below ATM" with outline `Button`s 28 "5", "10", "15", "20", "Show All", and ghost "Reset" with the rotate glyph. The stepper's minus and plus keep their aria labels |
| Figures | 64 | `StatStrip` md, 8 items: "Spot" 26,012.45; "Futures" 26,081.00; "Lot Size" 75; "ATM" 26,000; "Strikes in range" 21; "PCR (range)" 0.94; "Total CE OI" 10.4Cr; "Total PE OI" 9.8Cr |
| Chart | 656 | `SectionPanel` header 40: title "NIFTY 29DEC26 (25,500 - 26,500)"; at the right, "Last updated: 17 Dec 2026, 14:35 IST" 12 mono `text3`, then the mode bar IconButtons. Body 616 with the legend row. 21 strike groups about 54 wide, every strike labelled |

With Auto-refresh on (one board): the Switch on (accent), and the "Last updated" line gains nothing new (no invented "next refresh" text).

**Tablet 1024 x 768 (body 968 x 692).** Controls 48. Range band wraps to 2 rows (Min and Max in row 1, the quick buttons in row 2): 96. Figures 64. Chart 692 - 48 - 96 - 64 = 484.

**Phone 390 x 844 (body 644).** Row 1 (52) Underlying, Expiry. Row 2 (52) Exchange, Auto-refresh switch with its label, Refresh 44. Range (128): Min and Max side by side (each 177, number input 44 with stepper targets 44); the quick buttons in one row of 44 ("5", "10", "15", "20" at 44 x 44, "Show All", "Reset"). Figures strip 56 sideways. Chart 356: rotated as OI Tracker (21 rows of 16 fit 336), or source orientation with every 2nd label.

States (desktop): "No strikes in the selected range" (Min 27,200, Max 27,400, beyond the chain; figures show "Strikes in range" 0 and "PCR (range)" "-", as the source computes them; verify on build); "Loading OI data..."; "Select an underlying and expiry to view OI data" with the range controls disabled.

### 5.7 Sample data

NIFTY, NFO, "29-DEC-26", range ±10 (25,500 to 26,500): Spot 26,012.45; Futures 26,081.00; Lot Size 75; ATM 26,000; Strikes in range 21; PCR (range) 0.94; Total CE OI 10.4Cr; Total PE OI 9.8Cr; Last updated 17 Dec 2026, 14:35 IST. Bars from the OI Tracker list, 25,500 to 26,500.

Crypto board: BTC, CRYPTO, "26-DEC-26", range 93,000 to 103,000 (Min input "93000", Max "103000"): Spot 98,412.50; Futures 98,412.50; Lot Size 1; ATM 98,000; Strikes in range 21; PCR (range) 0.88; Total CE OI 42,999; Total PE OI 37,841; title "BTC 26DEC26 (93,000 - 1,03,000)" today (Indian grouping of the max), "BTC 26DEC26 (93,000 - 103,000)" with Approved finding 3. Draw the approved form and note it.

---

## 6. `/maxpain` (`pages/MaxPain.tsx`)

### 6.1 Who comes here and what for

An options trader near expiry asking where option writers lose least: the max pain strike, which many treat as a magnet for the expiry close. They glance at the number, check where spot is relative to it, and look at how steep the pain curve is around it.

### 6.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | Controls; the figures with "Max Pain" given weight; the whole chart with the max pain bar marked | Nothing |
| 1024 x 768 | Same | Nothing |
| 390 x 844 | Underlying, Expiry, Refresh; "Max Pain" and "Spot"; the chart around the max pain strike | The other figures, the far strikes |

### 6.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:319` | "Max Pain" |
| Controls | `:320-397` | Exchange, Underlying, Expiry, outline Refresh; the group does not wrap (`:320`) |
| Badges | `:401-426` | "Spot: ", "Futures: " (when sent), "Lot Size: ", "PCR (OI): ", "PCR (Vol): ", "Max Pain: " (semibold), "ATM: " |
| Chart | `:170-310`, Plotly 500 high | One trace "Max Pain": violet bars `#7c3aed`, the max pain strike's bar `#a78bfa` (Analyzer `#8b5cf6` / `#c084fc`) (`:177-178`, `:214`). Hover "Strike {strike}<br>MaxPain: {value with 2 decimals} Crs." (`:216`). Annotation "Max Pain {strike}" (`:234`). X title "Strike Price", Y title "Max-Pain (Crs.)" (`:280`, `:286`). Ticks every floor(n / 15), angled -45. Legend shown under the plot. No chart title |
| Loading | `:432-435` | "Calculating Max Pain..." |
| Empty | `:444-449` | "No data available for Max Pain calculation"; "Select an underlying and expiry to view Max Pain" |
| Toast | `:146`, `:150` | "Failed to calculate Max Pain" |

**What updates:** on Refresh and control changes only.

### 6.4 Markets

- The pain value is computed in crores for every market (`oi_tracker_service.py:327`), and the axis says "(Crs.)". On crypto that is wrong twice: crore is an Indian unit, and Approved finding 2 says K / M / B outside Indian exchanges. The crypto board draws the approved form: y axis "Max-Pain (M)", hover "MaxPain: 41.51 M" (the same pain, 4.15 crore = 41.51 million). This needs a change in the page or the service at implementation (F6).
- "Spot" equals "Futures" on crypto (F2).

### 6.5 Today's layout and what is wrong for a trader

- The one number the trader came for ("Max Pain: 26000") is a grey pill among seven, set semibold only.
- Violet bars carry no meaning and clash with the Analyzer accent (they change shade in Analyzer).
- As OI Tracker: the chart's lower part and legend fall below the fold at 1440 x 900; angled ticks.

### 6.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Controls | 48 | Exchange, Underlying, Expiry; primary "Refresh" |
| Figures | 72 | `StatStrip` md, 7 items in source order, with "Max Pain" drawn at size lg (30 value) inside the strip by a local cell, the others md: "Spot" 26,012.45; "Futures" 26,081.00; "Lot Size" 75; "PCR (OI)" 0.92; "PCR (Vol)" 1.13; "Max Pain" 26,000; "ATM" 26,000 |
| Chart | 704 | `SectionPanel` header 40, no title text in the source: use the trace name "Max Pain" as the panel title (it is the legend's word) and drop the separate legend row (owner check, F14). Body 664: 47 bars `text3` at 70%, the max pain bar ink with the annotation "Max Pain 26,000" as a neutral `Tag` above it; a dashed hairline at spot (none in the source: do not draw one). Y axis "Max-Pain (Crs.)", grouped ticks "2,000"; x axis "Strike Price", every 3rd strike, horizontal |

Hover board: `Tooltip` "Strike 26,000", sub "MaxPain: 736.73 Crs.".

**Tablet 1024 x 768.** Controls 48; figures 72 (7 items at 138); chart 572.

**Phone 390 x 844.** Rows 1 and 2 of controls (104); a 2-item strip "Max Pain" 26,000 (lg) and "Spot" 26,012.45, then the other five scrolling (64); chart 476, rotated with strikes as rows (as OI Tracker) or source orientation.

States: "Calculating Max Pain..." with a Spinner; "No data available for Max Pain calculation"; "Select an underlying and expiry to view Max Pain"; toast "Failed to calculate Max Pain".

### 6.7 Sample data

NIFTY, NFO, "29-DEC-26", 47 strikes from the OI Tracker data. Spot 26,012.45; Futures 26,081.00; Lot Size 75; PCR (OI) 0.92; PCR (Vol) 1.13; Max Pain 26,000; ATM 26,000. Pain in crores by strike:

24,850: 10,816.13 · 24,900: 10,214.21 · 24,950: 9,613.73 · 25,000: 9,014.84 · 25,050: 8,420.82 · 25,100: 7,830.50 · 25,150: 7,245.37 · 25,200: 6,665.48 · 25,250: 6,096.20 · 25,300: 5,535.42 · 25,350: 4,990.61 · 25,400: 4,459.57 · 25,450: 3,952.36 · 25,500: 3,464.05 · 25,550: 3,022.02 · 25,600: 2,606.18 · 25,650: 2,226.11 · 25,700: 1,875.45 · 25,750: 1,569.27 · 25,800: 1,301.48 · 25,850: 1,086.16 · 25,900: 909.75 · 25,950: 796.17 · **26,000: 736.73** · 26,050: 805.31 · 26,100: 934.23 · 26,150: 1,127.72 · 26,200: 1,366.74 · 26,250: 1,658.95 · 26,300: 1,988.61 · 26,350: 2,370.77 · 26,400: 2,784.86 · 26,450: 3,235.19 · 26,500: 3,712.50 · 26,550: 4,233.01 · 26,600: 4,776.97 · 26,650: 5,346.41 · 26,700: 5,932.37 · 26,750: 6,536.08 · 26,800: 7,149.37 · 26,850: 7,774.68 · 26,900: 8,407.50 · 26,950: 9,046.51 · 27,000: 9,689.06 · 27,050: 10,337.23 · 27,100: 10,987.12 · 27,150: 11,638.49

Crypto board: BTC, CRYPTO, "26-DEC-26", 86,500 to 109,500. Spot 98,412.50; Futures 98,412.50; Lot Size 1; PCR (OI) 0.86; PCR (Vol) 1.05; Max Pain 98,000; ATM 98,000. Pain (source unit crores, then the approved M form): 86,500: 43.58 (435.8M) · 90,000: 26.95 · 93,000: 14.46 · 95,000: 8.09 · 96,000: 5.96 · 97,000: 4.60 · 97,500: 4.25 · **98,000: 4.15 (41.51M)** · 98,500: 4.34 · 99,000: 4.78 · 100,000: 6.45 · 101,000: 9.04 · 103,000: 16.22 · 105,000: 25.44 · 107,000: 35.97 · 109,500: 49.82 (498.2M). For the strikes not listed, recompute as Σ CE OI x (K - k) for k below K plus Σ PE OI x (k - K) for k above K over the OI list in 4.7, divided by 1e7.

---

## 7. `/gammadensity` (`pages/GammaDensity.tsx`)

### 7.1 Who comes here and what for

A more advanced options trader asking where dealer hedging may pin or push the price: strikes where gamma times OI is concentrated, the expected one-day and two-sigma ranges from ATM IV, and how the picture differs for today versus expiry. They read the eight figures, then the two curves against spot and the shaded band. Some keep it on auto-refresh during the session.

### 7.2 Priority

| Viewport | Above the fold | Can go lower |
| --- | --- | --- |
| 1440 x 900 | Controls with Auto and Refresh; the eight figures; both charts (Intraday and To Expiry) side by side; the footnote | Nothing |
| 1024 x 768 | Controls; figures; both charts side by side, shorter | The footnote |
| 390 x 844 | Underlying, Expiry, Refresh, Auto; Spot, ATM IV, Sigma Move, 1σ Low, 1σ High; the Intraday chart | 2σ, DTE; the To Expiry chart; the footnote |

### 7.3 Inventory

| Item | Source | Text or behaviour |
| --- | --- | --- |
| Title | `:370` | "Gamma Density" |
| Mode badge | `:371-375` | after the first load: "Live" (auto on, default badge) or "Snapshot" (secondary badge), drawn uppercase |
| Sub line | `:377-379` | "Γ×OI density and convexity zones — where hedging pressure concentrates" (contains an em dash) |
| Exchange, Underlying, Expiry | `:382-453` | widths 100 / 160 / 160; group wraps |
| Auto toggle | `:455-463` | button "Auto: ON" (filled) / "Auto: OFF" (outline); off by default (`:73`); disabled without an expiry; 60 s refetch while on (`:35`) |
| Refresh | `:465-468` | outline sm, "Refresh" / "Loading..." |
| Figures | `:474-502`, grid 2 / sm 4 / xl 8 | "Spot" (2 decimals); "ATM IV" "{x}%"; "Sigma Move" "±{x}" with sub "{dte}d to expiry"; "1σ Low" (red); "1σ High" (green); "2σ Lower Tail" (red); "2σ Upper Tail" (green); "DTE" with sub "days". Labels 11px uppercase; missing "--" (`:47-49`) |
| Charts | `:505-526`, grid 1 / xl 2 | Panel "Intraday", sub "1-day hedging pressure"; panel "To Expiry", sub "Terminal pin / gravity"; each Plotly 420 high |
| Traces | `:240-300` | "Convexity Zone" (hover "Price {x}" with "Convexity"); "Density (Γ×OI)" (hover "Strike {x}<br>Density {y}"); shaded ±1σ rectangle; dashed vertical spot line with annotation "Spot"; x title "Strike / Price" (`:324`); legend on top; mode bar hidden (`:355`) |
| Footnote | `:528-535` | "Shaded band = ±1σ expected range. The density curve marks strikes where dealer Γ×OI is concentrated — spot gravitates to (long gamma) or accelerates away from (short gamma) these zones. Greeks use the Black-76 model (opengreeks)." then "Last updated: {17 Dec 2026, 14:35} IST." (contains an em dash) |
| Panel states | `:586-602` | "Loading…" (ellipsis character); "No gamma data available" (expiry chosen); "Select an underlying and expiry" |
| Toast | `:163`, `:167` | "Failed to fetch gamma density" |

**What updates:** with Auto on, refetch every minute; the badge reads "Live". The figures use the intraday band (spot x ATM IV x √(1/365), `openalgo/services/gamma_density_service.py:328-366`).

### 7.4 Markets

- Crypto today: CRYPTO, BTC; spot is the perpetual; DTE counts to the crypto expiry; the footnote's "Last updated: ... IST." on crypto (F3).
- The figures use `formatIndian`, so 1,00,011 on crypto (Approved finding 3: 100,011).
- "1-day hedging pressure" uses √(1/365) for a market that trades 365 days; the same formula for NIFTY, which trades about 250 days, is a modelling note, not a skin matter (not logged as a finding).

### 7.5 Today's layout and what is wrong for a trader

- At 1440 the eight figures sit in one row (xl:grid-cols-8) only from 1280; the charts are side by side only from xl. Below 1280 the two 420 charts stack, so the To Expiry chart is far below the fold.
- Red and green on the sigma levels read as loss and profit.
- "Live" in a filled badge looks like the Live trading mode.
- The em dashes break the copy rule.

### 7.6 Proposed v3 layout

**Desktop 1440 x 900 (body 1200 x 824).**

| Band | Height | Contents |
| --- | --- | --- |
| Header | 40 | At the left the mode `Tag` (CaT, neutral, soft) "SNAPSHOT" (or "LIVE"), shown after the first load; it sits here because the Ca6A top bar has no slot beside the title. Then the sub line "Γ×OI density and convexity zones: where hedging pressure concentrates" 14 `text2` (colon instead of the source's em dash, owner check, F15) |
| Controls | 48 | Exchange, Underlying, Expiry; the Auto toggle as an outline `Button` 28 "Auto: OFF" (on: "Auto: ON" on `accentSoft` with `accent` text, drawn locally, the IconButton 'on' look); primary "Refresh" |
| Figures | 84 | `StatStrip` md, 8 items, all ink: "Spot" 26,012.45; "ATM IV" 8.57%; "Sigma Move" ±116.69 caption "12.0d to expiry"; "1σ Low" 25,896; "1σ High" 26,129; "2σ Lower Tail" 25,779; "2σ Upper Tail" 26,246; "DTE" 12.0 caption "days". Labels keep the source capitals ("Sigma Move", "2σ Lower Tail") |
| Charts | 612 | Two `SectionPanel`s side by side (600 each), header 40: "Intraday" with meta "1-day hedging pressure"; "To Expiry" with meta "Terminal pin / gravity". Body 572: legend row on top (28: "Convexity Zone", "Density (Γ×OI)"), plot 544. Density: ink line with an 8% ink fill; Convexity Zone: `text3` fill at 16%; ±1σ band: `raised` with dashed hairline edges; spot: dashed ink vertical with a "Spot" `Tag`; x axis "Strike / Price", y axis unlabelled (source) |
| Footnote | 40 | 12 `text3`, the source text with the em dash replaced by a colon (F15), then "Last updated: 17 Dec 2026, 14:35 IST." |

40 + 48 + 84 + 612 + 40 = 824.

**Tablet 1024 x 768 (body 968 x 692).** Header 32 (sub line 12), controls 48, figures 2 rows of 4 (2 x 56 = 112), charts side by side (484 each) 500 high; the footnote below the fold.

**Phone 390 x 844 (body 644).** Sub line 40 (two lines at 12), controls rows 1 and 2 (104; row 2: Exchange, "Auto: OFF" 44, Refresh 44), figures as a `StatStrip` 2 x 2 grid for the first four (Spot, ATM IV, Sigma Move, 1σ Low) plus a sideways remainder: 2 rows of 56 (112), then the Intraday panel (header 36, plot 300). The To Expiry panel and footnote below.

States: "Loading…" (keep the ellipsis character) with a Spinner in each panel; "No gamma data available"; "Select an underlying and expiry" (figures hidden, badge hidden); toast "Failed to fetch gamma density". Auto-on board: tag "LIVE", the toggle on.

### 7.7 Sample data

NIFTY, NFO, "29-DEC-26", 47 strikes (24,850 to 27,150). Spot 26,012.45; ATM IV 8.57%; Sigma Move ±116.69, "12.0d to expiry"; 1σ Low 25,896; 1σ High 26,129; 2σ Lower Tail 25,779; 2σ Upper Tail 26,246; DTE 12.0 "days". (Sigma = 26,012.45 x 0.0857 x √(1/365).)

Intraday density (normalised, peak 1.00): 25,850 0.12 · 25,900 0.28 · 25,950 0.46 · 26,000 1.00 · 26,050 0.51 · 26,100 0.49 · 26,150 0.27 · 26,200 0.24 · 26,250 0.10 · 26,300 0.11; under 0.05 beyond. Convexity zone: a filled hump 25,930 to 26,110. ±1σ band 25,896 to 26,129. Spot line at 26,012.45.

To Expiry density (broader): 25,700 0.18 · 25,800 0.29 · 25,900 0.46 · 26,000 0.62 · 26,100 0.51 · 26,200 0.40 · 26,300 0.33 · 26,400 0.21 · 26,500 0.17; convexity zone 25,820 to 26,240; the band is the to-expiry band, wider (±404 at √(12/365)): 25,608 to 26,417.

Crypto board: BTC, CRYPTO, "26-DEC-26". Spot 98,412.50; ATM IV 15.52%; Sigma Move ±799.46, "9.1d to expiry"; 1σ Low 97,613; 1σ High 99,212; 2σ Lower Tail 96,814; 2σ Upper Tail 100,011; DTE 9.1. Intraday density peaks at 98,000 and 99,000 (0.92, 1.00 as 99,000 carries the most CE OI near the money), band 97,613 to 99,212. "Last updated: 17 Dec 2026, 14:35 IST." (source).

---

## 8. Findings for `WORDS-BY-MARKET.md` and the owner

New findings from these pages (none is approved; draw the source word on the boards unless a line says otherwise):

| # | Where | Today | Proposal |
| --- | --- | --- | --- |
| F1 | OI Tracker, OI Range legend | "Call Options OI (lots)", "Put Options OI (lots)" on crypto, where OI is in contracts | Market word in the unit: "(lots)" on Indian, "(contracts)" on crypto |
| F2 | OI Tracker, OI Range, Max Pain | "Spot" and "Futures" both show the perpetual's price on crypto | On crypto, label the one figure with the perpetual's symbol or hide "Futures" when it equals Spot (a behaviour change; owner decides) |
| F3 | OI Range, Gamma Density ("Last updated: ... IST"), Option Greeks (time axis in IST) | IST on a 24/7 crypto market | Zone slot, as spec 7.1 Session row says for the clock |
| F4 | Option chain Spread tone | thresholds 1 and 2 price points; every BTC spread reads poor | Relative thresholds (spread as % of price) or per-market ticks |
| F5 | Option chain missing price | "0.00" for a missing bid, ask or LTP; "0" for missing quantities | "--" (spec rule 5); a real zero bid stays "0.00" |
| F6 | Max Pain units | "Max-Pain (Crs.)", values in crores for every market | Approved finding 2 applies: M on crypto; needs a code change (`oi_tracker_service.py:327`) |
| F7 | Option chain B / S | hover only | tap a row to show them on touch |
| F8 | Option chain and OI charts on phone | sideways table, 47 bars in 340 px | compact mirrored rows with a tap-to-expand detail; rotated bar charts |
| F9 | Gamma Density badge | "Live" / "Snapshot" | Keep the words; draw as a neutral tag so "Live" is not read as the Live mode |
| F10 | Hub descriptions | "NSE sectors", "rupee-cost averaging", "real delivery costs", "across NFO & MCX" shown to crypto brokers | Market-specific descriptions, or a neutral wording per tool (registry change) |
| F11 | Hub, OI Tracker description | "PCR overlay" | The page shows PCR figures, not an overlay; reword the description |
| F12 | Option chain polling error | "HTTP error! status: {status}" | A trader sentence (CLAUDE.md rule 18) |
| F13 | Option chain Bar Style | "Gradient" option, spec forbids gradients | Keep the option and its word; draw it as a lighter fill with a solid end edge |
| F14 | Max Pain | no chart title | Use the trace name "Max Pain" as the panel title |
| F15 | Gamma Density copy | em dashes in the sub line and the footnote | Colon in the sub line; colon or full stop in the footnote. Copy change, owner approves |

Owner checks on colour (skin decisions, not words): PCR in ink instead of green / yellow; Gamma sigma levels in ink instead of red / green; Max Pain bars neutral instead of violet; hub tiles neutral instead of 20 hues.

---

## 9. Layout and format changes the owner should see

Kept to the skin, but each changes what a trader sees:

1. Option chain numbers grouped (26,012.45; 26,000; 1,184.00); today ungrouped (`formatPrice`, raw strike). Spec rule 5.
2. Option chain error keeps the controls; today the error replaces the page.
3. Option chain loading drawn as skeleton rows; today a bare spinner.
4. Refresh drawn as the ink primary on all six pages; today outline on five.
5. Plotly tick labels horizontal where they fit; today angled -45.
6. Badge colons dropped in the StatStrip labels ("Spot" not "Spot:").
7. Option Greeks latest values shown at 18 ink; today muted 14.
8. Hub at 4 columns with all 20 above the fold.
9. Max Pain value given lg weight inside the strip.

---

## 10. Library gaps (raise with the library owner)

| # | Gap | Workaround on these boards |
| --- | --- | --- |
| G1 | `BooksShell` (Ca6A) tablet is 768 wide only; `AppShell` (Ca39) has no broker or initial prop | Extend Ca6A with `width`, or AppShell at 1024 and note the broker |
| G2 | Ca6A has no breadcrumb | Title only |
| G3 | `ChartCanvas` (Ca1) has no series colour or value-formatter prop; no bar or area chart in the library | Option Greeks lines, OI and Max Pain bars, Gamma curves drawn locally in tokens |
| G4 | `PlaceOrderDialog` (Ca2Y) has no market or product prop and draws "Place order" + side tag instead of the source title | Local patch on the crypto overlay ("Contracts", no Product) and keep the source title text |
| G5 | `DataTable` (Ca2Z) has no loading state, no two-tier header, no in-cell bars, no hover actions | Option chain table drawn locally (`OptionChainTable`), skeleton rows local |
| G6 | `Stat` (Ca26) has no warning tone; `StatStrip` cannot mix sizes | PCR in ink; Max Pain lg cell local |
| G7 | No link tile component | `ToolTile` local on the hub |

---

## 11. Board plan

Three looks for every board (Live dark, Live light, Analyzer), 120 apart, Indian row first, the "Crypto broker" row under it where marked. Device boards exactly the device size, padding 0, fold line on.

| Paper page | Size | Boards (each x 3 looks) |
| --- | --- | --- |
| Pa9 (desktop) | 1440 x 900 | Tools; Tools / proposal grouped (Live dark only); Option Chain (Price); Option Chain (Greeks); Option Chain / Crypto broker; Option Greeks; Option Greeks / Crypto broker; OI Tracker; OI Tracker / Crypto broker; OI Range; OI Range / Crypto broker; Max Pain; Max Pain / Crypto broker; Gamma Density; Gamma Density / Crypto broker |
| Pa9 states (Live dark only) | 1440 x 900 | Option Chain: underlying popover, Bar settings menu, Column settings menu, Reorder Columns dialog, order dialog (NIFTY B), order dialog crypto (BTC B, "Contracts", no Product), hover row with B / S, error, loading, expiry toast. Option Greeks: before data, loading. OI Tracker: select prompt, loading, no data, hover tooltip, toast. OI Range: no strikes in range, auto-refresh on. Max Pain: calculating, no data, hover. Gamma Density: Loading…, no data, Auto on (LIVE tag) |
| PaF (tablet) | 1024 x 768 | Tools; Option Chain; Option Chain / Crypto broker (sideways scroll); Option Chain with a current row and B / S; Option Greeks; Option Greeks / Crypto broker; OI Tracker; OI Tracker / Crypto broker; OI Range; OI Range / Crypto broker; Max Pain; Max Pain / Crypto broker; Gamma Density; Gamma Density / Crypto broker |
| PaL (phone) | 390 x 844 | Tools; Option Chain (compact rows); Option Chain with a row expanded; Option Chain / Crypto broker; Option Chain fallback (sideways table, Live dark only); order sheet (PhoneOrderTicket Ca53); Option Greeks; Option Greeks / Crypto broker; OI Tracker (rotated); OI Tracker / Crypto broker; OI Range; OI Range / Crypto broker; Max Pain; Max Pain / Crypto broker; Gamma Density; Gamma Density / Crypto broker |

Session values on every board: 17 Dec 2026, 14:35 IST on Indian boards; "open 24/7" session on crypto boards (status strip). Username "trader", initial "T". No real names, emails, keys, IPs or account numbers anywhere.
