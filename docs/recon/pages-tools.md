# Options and portfolio tools suite: what exists today

Reconnaissance of the 26 routes in the tools suite, read from `frontend/src` of the OpenAlgo repo at `openalgo`. Read-only; nothing was run.

All paths below are relative to `openalgo/frontend/src` unless they start with `/`.

## 0. How to read this

- "Regions" are listed top to bottom, and left to right inside a row.
- Breakpoints are Tailwind's: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
- "Not read" means the file or block was not opened line by line. Nothing is guessed.

### What was read, and what was not

Read in full or render-complete: `App.tsx`, `lib/tools.ts`, `components/layout/Layout.tsx`, `pages/Tools.tsx`, `pages/OptionChain.tsx`, `pages/IVChart.tsx`, `pages/OITracker.tsx`, the render and chart config of `pages/OIRange.tsx`, `GammaDensity.tsx`, `MaxPain.tsx`, `StraddleChart.tsx`, `CustomStraddle.tsx`, `VolSurface.tsx`, `GEXDashboard.tsx`, `StrikeProfile.tsx`, `IVSmile.tsx`, `OIProfile.tsx`, `Arbitrage.tsx`, `StrategyBuilder.tsx` (imports and render, lines 1-140 and 1700-2087), `StrategyPortfolio.tsx` (render), `PortfolioBacktester.tsx`, `SipBacktester.tsx`, `PortfolioAnalyzer.tsx`, `SectorRotation.tsx` (page render), and these components: `components/option-chain/*`, `components/strategy-builder/{SymbolHeader,TemplateGrid,ManualLegBuilder,PositionsPanel,GreeksTab,Simulators,StrategyChartShell}.tsx` (render), `components/portfolio/{ChargeControls,SymbolSearchInput,AllocationChart,CrisisChart,MetricGuide}.tsx` (render), `components/sector-rotation/InstrumentSearch.tsx`.

Outlined only (headings, labels, table headers, chart calls pulled by search; JSX not read line by line): `pages/PortfolioBacktesterResults.tsx` tabs other than Overview, Cumulative Returns and Health; `pages/SipBacktesterResults.tsx` tab bodies; `components/strategy-builder/{PayoffChart (layout and trace config read, summary block read), PnLTab, StrategyChartTab, MultiStrikeOITab, TemplateDialog, EditLegDialog, SaveStrategyDialog}.tsx`; `components/trading/{PlaceOrderDialog,ExecuteBasketDialog}.tsx`; `components/portfolio/{EoyChart,MonthlyReturnsHeatmap,WeeklyReturnsHeatmap,PortfolioLineChart}.tsx` (header comment and chart calls); `RotationMap`, `RankingTable`, `MethodologyDialog` inside `SectorRotation.tsx`.

Not read: the logic section of `StrategyBuilder.tsx` (lines 140-1700), `components/chart/OpenAlgoChart.tsx`, `components/chart/ChartContextMenu.tsx`, the indicator picker dialog used by `StrategyChartShell`, the hooks (`useOptionChainLive`, `useMarketData`, `useSupportedExchanges`, `useOptionChainPreferences`) beyond their call sites, `Navbar`, `Footer`, `MobileBottomNav`, the list of metric specs inside `MetricGuide.tsx`, all `*.test.tsx`.

## 1. The shell every route shares

Every route in this scope sits inside `<Route element={<Layout />}>` in `App.tsx` (lines 205-327). None uses `FullWidthLayout`, none is public.

`components/layout/Layout.tsx`:

1. `Navbar` at the top.
2. `<main class="container mx-auto px-4 py-6 pb-24 md:pb-6 flex-1">` holding the page. So every page is already inside a centred container with 16 px side padding, and has 96 px bottom padding below `md` to clear the bottom nav.
3. `Footer`, hidden below `md`.
4. `MobileBottomNav` (not read; the `pb-24` implies it is fixed at the bottom on phones).

Layout redirects to `/login` when not signed in and to `/broker` when no broker is connected. It wraps everything in `SocketProvider` and mounts `AgentEvents`.

The navbar entry for the suite is `{ href: '/tools', label: 'Tools', icon: Wrench, collapseBelow: 'xl' }` in `config/navigation.ts` line 55. Individual tools are reached only from the `/tools` grid (and the home page, which reads the same registry).

Two inner-wrapper conventions exist, and they are inconsistent:

| Wrapper on the page root | Pages |
| --- | --- |
| `py-6 space-y-4` or `py-6 space-y-6` (plain, relies on Layout's container) | Tools, Option Chain, OI Tracker, OI Range, Gamma Density, Max Pain, Vol Surface, GEX, Strike Profile, IV Smile, OI Profile, Arbitrage, Strategy Builder, Strategy Portfolio |
| `container mx-auto px-4 py-6 max-w-7xl` (a second container nested in Layout's, capped at 1280 px, whole page is one Card) | Option Greeks (`/ivchart`), Straddle Chart, Straddle PnL |
| `container mx-auto space-y-4 p-4` (a second container, extra 16 px padding) | Portfolio Backtester, Backtest Report, SIP Backtester, SIP results, Portfolio Analyzer, Sector Rotation |

Heading sizes also differ: `text-3xl font-bold` (Option Chain, Strategy Builder), `text-2xl font-bold` (most), `text-xl font-semibold` inside a CardTitle (Option Greeks, Straddle Chart, Straddle PnL).

## 2. Tool registry (`lib/tools.ts`)

20 entries, each `{ title, description, href, color }`. `color` is a Tailwind background class used for the initials tile on the `/tools` card. Order as shipped:

| # | Title | Route | Tile colour class |
| --- | --- | --- | --- |
| 1 | Strategy Builder | /strategybuilder | bg-fuchsia-500 |
| 2 | Strategy Portfolio | /strategybuilder/portfolio | bg-violet-500 |
| 3 | Portfolio Backtester | /portfolio-backtester | bg-emerald-500 |
| 4 | SIP Backtester | /sip-backtester | bg-emerald-500 |
| 5 | Portfolio Analyzer | /portfolio-analyzer | bg-sky-500 |
| 6 | Sector Rotation | /sector-rotation | bg-cyan-500 |
| 7 | Option Chain | /optionchain | bg-emerald-500 |
| 8 | Option Greeks | /ivchart | bg-violet-500 |
| 9 | OI Tracker | /oitracker | bg-blue-500 |
| 10 | OI Range | /oirange | bg-sky-500 |
| 11 | Max Pain | /maxpain | bg-amber-500 |
| 12 | Straddle Chart | /straddle | bg-teal-500 |
| 13 | Straddle PnL | /straddlepnl | bg-orange-500 |
| 14 | Vol Surface | /volsurface | bg-rose-500 |
| 15 | GEX Dashboard | /gex | bg-indigo-500 |
| 16 | Strike Profile | /strikeprofile | bg-blue-600 |
| 17 | Gamma Density | /gammadensity | bg-lime-500 |
| 18 | IV Smile | /ivsmile | bg-cyan-500 |
| 19 | OI Profile | /oiprofile | bg-orange-500 |
| 20 | Arbitrage | /arbitrage | bg-green-600 |

The registry has no category, no icon and no grouping field. The registry order is the display order. Results pages (`/portfolio-backtester/results`, `/sip-backtester/results`) and the redirects are not in it.

## 3. Chart inventory (for placeholder images)

Libraries present in `frontend/package.json`: `plotly.js-dist-min` 3.x with `react-plotly.js` (wrapped in `lib/Plot2D.tsx` and `lib/Plot3D.tsx`), and `openalgo-charts` 2.7.5 (the engine `/trading` uses). No `lightweight-charts`, Recharts or ECharts dependency. Several charts are hand-drawn SVG or plain HTML/CSS.

| Route | Chart | Library | What it plots | Height |
| --- | --- | --- | --- | --- |
| /optionchain | In-row bars behind each side of the chain | CSS divs | OI or volume per strike, calls growing from the left edge, puts from the right edge | row height |
| /optionchain | Total OI split bar in a KPI card | CSS div | CE share of total OI | 8 px |
| /ivchart | 10 line charts (5 metrics x CE and PE), 2 visible at a time | openalgo-charts `createChart`, line series | ATM call and ATM put IV, Delta, Theta, Vega, Gamma over time | 350 px each |
| /oitracker | Grouped vertical bars | Plotly 2D bar | CE OI and PE OI in lots by strike, dashed ATM line with label | 500 px |
| /oirange | Grouped vertical bars | Plotly 2D bar | Same as OI Tracker, limited to a strike range | 500 px |
| /gammadensity | 2 panels: filled bell + line with markers | Plotly 2D scatter | Gamma x OI density by strike (amber line), Gaussian convexity zone around spot (green fill), shaded plus/minus 1 sigma band, dashed spot line | 420 px each |
| /maxpain | Vertical bars | Plotly 2D bar | Total pain in crores by strike, the max-pain strike highlighted, dashed marker line with label | 500 px |
| /straddle | Multi-line time series, two price axes | openalgo-charts line x3 | ATM straddle premium (right axis), spot and synthetic future (left axis) | 500 px |
| /straddlepnl | Baseline area + 2 lines | openalgo-charts baseline + line x2 | Simulated straddle P&L around zero (green above, red below), spot and synthetic future | 480 px |
| /volsurface | 3D surface | Plotly 3D surface | Implied volatility over strike (x) and expiry (y), with colour bar | 700 px |
| /gex | Grouped vertical bars ("OI Walls") | Plotly 2D bar | Call OI and Put OI in lots by strike, ATM line | 450 px |
| /gex | Signed vertical bars ("Net GEX Walls") | Plotly 2D bar | Net gamma exposure by strike, blue positive, orange negative, zero line, ATM line | 450 px |
| /strikeprofile | Heatmap table | HTML table with inline background colours | Net GEX or DEX in Rs crore, strikes down, expiries across, peak cells solid | up to 70vh |
| /strikeprofile | Horizontal signed bars | Plotly 2D bar, `orientation: 'h'` | Net exposure by strike summed over expiries, spot and gamma-flip lines | max(380, rows x 18 + 80) px |
| /ivsmile | Two lines with markers | Plotly 2D scatter | Call IV and Put IV by strike, dashed spot line, dotted ATM line | 500 px |
| /oiprofile | Three-part composite sharing one price axis | Plotly 2D candlestick + horizontal bars | Left 48%: futures candlesticks. Middle 24%: CE vs PE OI butterfly. Right 24%: CE vs PE daily OI change. Dashed ATM line across | 700 px |
| /strategybuilder | Payoff diagram | Plotly 2D scatter | P&L at expiry (solid orange line) and at the scenario date (dashed blue line) against underlying price; green profit fill and red loss fill to zero; stepped grey 1 and 2 sigma bands; dotted pink spot line with price label; watermark text "openalgo.in" | 440 px |
| /strategybuilder | Mini payoff icon per template | Inline SVG path, viewBox 100x40 | Stylised payoff shape with a dashed zero line | 40 px |
| /strategybuilder | Strategy Chart tab | openalgo-charts widget via `components/chart/OpenAlgoChart` | Combined premium of the legs as a line (primary), underlying overlay on the left axis; indicators can be added | 560 px pane, full screen available |
| /strategybuilder | Multi Strike OI tab | Same widget | Underlying as primary line, one OI line per leg on the left axis | 560 px pane |
| /strategybuilder | What-if sliders | Native `input type="range"` | Spot shift, IV shift, time forward | n/a |
| /portfolio-backtester/results | Cumulative returns, drawdown, rolling Sharpe, rolling volatility, equity curves by rebalance rule | openalgo-charts line or area (`components/portfolio/PortfolioLineChart.tsx`) | Equity curve vs benchmark; underwater curve; rolling stats | 240-340 px |
| /portfolio-backtester/results | EOY returns | Hand-drawn SVG (`EoyChart.tsx`) | Grouped bars per calendar year, portfolio vs benchmark, dashed average line | 300 px |
| /portfolio-backtester/results | Monthly returns heatmap | HTML grid (`MonthlyReturnsHeatmap.tsx`) | Years down, months across, colour by return | content |
| /portfolio-backtester/results | Weekly returns heatmap | HTML chip grid with a year picker (`WeeklyReturnsHeatmap.tsx`) | One chip per week with its date | content |
| /portfolio-backtester/results | Correlation heatmap | HTML table with inline rgba backgrounds | Pairwise correlation, red positive, blue negative | content |
| /portfolio-backtester/results | Allocation over time | Hand-drawn SVG stacked area (`AllocationChart.tsx`) with side legend | Weight of each holding from 0 to 100% over the backtest | 320 px |
| /portfolio-backtester/results | Crisis periods | HTML/CSS rows (`CrisisChart.tsx`) | Per crisis: label, timeline band, diverging return bars for portfolio and benchmark | content |
| /portfolio-backtester/results | Metric guide scale bars, health pillar bars, cluster weight bars | CSS divs | Position of a value on a red-amber-green gradient; progress bars | 6-8 px |
| /sip-backtester/results | Value vs invested | openalgo-charts via `PortfolioLineChart` | Two series, "Value" and "Invested" | 340 px |
| /sip-backtester/results | Month by month, and start-month sensitivity | `MonthlyReturnsHeatmap` | Year x month grids | content |
| /sip-backtester/results | Which date of the month | Row of bordered chips | Return per SIP day 1-28, best day outlined green | content |
| /portfolio-analyzer | Crisis periods | `CrisisChart` | Same as the backtest report | content |
| /portfolio-analyzer | Asset returns grid, correlation matrix | HTML tables with tinted cells | Returns per window; pairwise correlation in green alpha | content |
| /sector-rotation | Relative rotation map | Hand-drawn SVG, viewBox 1600x1000, aspect 16:10 | Four tinted quadrants (Improving top-left blue, Leading top-right green, Lagging bottom-left red, Weakening bottom-right amber), one coloured trail per symbol ending in a dot with a label, axes RS-Ratio and RS-Momentum | fluid |

Plotly charts all pass `paper_bgcolor` and `plot_bgcolor` as transparent (except the payoff chart, which paints its own slate or violet background), take text and grid colours from a local `themeColors` object, and show the Plotly mode bar (the Strike Profile chart and both Gamma Density charts hide it).

---

## 4. Routes

### 4.1 `/tools`

- File: `pages/Tools.tsx` (50 lines). Layout: `Layout`.
- Title: "Tools". Subtitle: "Analytical tools for options trading and market analysis".
- Purpose: pick one of the 20 tools.

Regions:
1. Header: h1 "Tools" and one muted sentence.
2. Card grid: 20 cards, 24 px gap. Each card is a link and holds, top to bottom: a 40 px rounded square in the tool's colour with the title's initials in white bold (for example "SB"); the title, with a small right arrow that fades in on hover; the description; a muted footer line "Click to open {title}".

Forms and controls: none. Tables: none. Data: static. States: none (no loading, empty or error). Mobile: grid is 1 column, 2 from `md`, 3 from `lg`. Mode differences: none in the file. Hardcoded styling: the tile colour classes come from the registry (11 distinct palette classes). Complexity: simple.

### 4.2 `/optionchain`

- File: `pages/OptionChain.tsx` (1,109 lines) with `components/option-chain/*`, `components/trading/PlaceOrderDialog.tsx`. Layout: `Layout`.
- Title: "Option Chain" with a trending-up icon to its left.
- Purpose: watch a live mirrored option chain for one underlying and expiry and open an order ticket from any strike.

Regions:
1. Header row. Left: icon and h1. Right, wrapping: Exchange select (96 px), Underlying searchable combobox (144 px), Expiry select (144 px), Strike count select (5, 10, 15, 20, 25 strikes), a two-segment Price | Greeks toggle (keyboard shortcut G), three square icon buttons (bar settings, column visibility, column reorder), and a primary "Refresh" button with a spinning icon while loading.
2. KPI row, 4 cards: "{Underlying} Spot" (large value in primary colour, "Prev Close" below); "ATM Strike" (value, "Expiry: date" below); "PCR" (value green above 1 else yellow, "Put/Call Ratio" below); "Total OI" (CE total in green, a pipe, PE total in red, a thin split bar, "PCR: x" below).
3. Chain table inside a card with no padding, horizontally scrollable. Two header rows: a section row reading "CALLS" (green) | blank | "PUTS" (red), then the column labels. Body: one row per strike. The whole call half is one cell containing flex columns, likewise the put half, with the strike in a fixed 80 px centre column.
   - Each half has a translucent bar behind the numbers sized by OI or volume (green from the left for calls, red from the right for puts; gradient or solid).
   - ATM strike cell is tinted with the primary colour; other strike cells are muted. OTM halves get a faint amber tint.
   - LTP flashes green or red on change. Bid is red text, ask is green text, spread is green, yellow or red by width.
   - On row hover two tiny buttons appear on each half next to the strike: "B" (green) and "S" (amber). They open the order dialog.
4. Status footer row. Left: wifi icon, a badge reading "Streaming N symbols", "Polling", "Paused" or "Disconnected", and "Bar: OI (gradient)". Right: "Last Update: time".
5. `PlaceOrderDialog`: Action buy/sell buttons, Quantity, Exchange, Price Type, Product, Price with steppers, Trigger Price, Cancel and submit (outlined from labels only).

Tables:
- Option chain, Price mode default order: calls OI, Volume, Bid Qty, Bid, LTP, Ask, Ask Qty, Spread | Strike | puts Spread, Ask Qty, Ask, LTP, Bid, Bid Qty, Volume, OI. That is 8 + 1 + 8 = 17 visible columns by default.
- Greeks mode order: calls IV, Vega, Theta, Gamma, Delta, LTP (then the price columns outward) | Strike | puts LTP, Delta, Gamma, Theta, Vega, IV (then price columns outward). Five more optional columns per side exist (IV, Vega, Theta, Gamma, Delta), so the full set is 13 per side plus Strike. Which are visible by default in Greeks mode is set in `types/option-chain.ts` near line 568 (not read in full).

Forms and controls: exchange select; underlying combobox (popover with search field and check marks); expiry select; strike count select; Price/Greeks segmented toggle; bar settings dropdown (radio groups "Bar Data": Open Interest or Volume, "Bar Style": Gradient or Solid); column settings dropdown (checkbox items grouped "Price Columns" and "Greeks", plus "Reset to Defaults"); "Reorder Columns" dialog (two drag lists side by side, "CALLS (CE)" and "PUTS (PE)", Cancel and "Save Order"); Refresh; per-row B and S; Place Order dialog.

Live data: `useOptionChainLive` streams ticks over the market-data WebSocket and re-polls OI every 30 s; pauses when the tab is hidden. Greeks are recomputed client side on every tick.

States: before data, a centred 32 px spinner. On error the whole page is replaced by a centred card "Error Loading Option Chain", the message in red, and a Retry button. No dedicated empty state. Failed expiry load is a toast.

Mobile: header stacks below `sm`; the control strip wraps onto several lines; KPI grid is 1 column, 2 from `sm`, 4 from `lg`; the table keeps all columns and scrolls sideways (`overflow-x-auto`, `table-fixed`). The B and S buttons are hover-only; no touch alternative was found.

Mode differences: none in code; colours are palette classes, so they do not change in analyzer mode.

Hardcoded styling: about 37 palette classes (`text-green-500`, `text-red-500`, `bg-green-500/30`, `bg-amber-500/5`, `bg-green-600`, `bg-amber-600`, `text-yellow-500`), 3 inline styles (bar widths).

Complexity: complex.

### 4.3 `/ivchart`

- File: `pages/IVChart.tsx` (612 lines). Layout: `Layout`, plus its own nested `container max-w-7xl`.
- Title: "Option Greeks" (card title, `text-xl`).
- Purpose: see how the ATM call's and put's IV and Greeks moved through the session.

Regions (everything inside one card):
1. Card header: title.
2. Control row, wrapping: Exchange select, Underlying combobox, Expiry select, Interval select (from the broker; fallback 1m, 3m, 5m, 10m, 15m, 30m, 1h), Days select (1 Day, 5, 10, 15 Days), outline "Refresh" (reads "Loading..." while busy).
3. Info bar (text, wrapping): "ATM Strike: x", "LTP: x", a green dot "CE: symbol" and its latest IV in green, a red dot "PE: symbol" and its latest IV in red.
4. Metric tabs: 5 equal tabs IV, Delta, Theta, Vega, Gamma, max width 448 px.
5. Chart area: two panels side by side. Each has a one-line header (symbol and metric name in green for CE or red for PE; latest value right-aligned in muted text) above a bordered, rounded 350 px chart. Call line uses the theme's up colour, put line the down colour.

Tables: none. Live data: none; fetched on control change and on Refresh. States: no skeleton, charts sit empty until data; button text changes while loading; errors are toasts. Mobile: the two panels stack below `md`; controls wrap. Mode differences: chart chrome and line colours come from `buildChartTheme(mode, appMode)`, so analyzer changes the chart; the header text colours stay green and red. Hardcoded: about 10 palette classes, 2 inline heights. Complexity: medium.

### 4.4 `/oitracker`

- File: `pages/OITracker.tsx` (486 lines). Layout: `Layout`.
- Title: "OI Tracker".
- Purpose: see where call and put open interest sits across strikes for one expiry.

Regions:
1. Header row: h1 left; right: Exchange select (100 px), Underlying combobox (160 px), Expiry select (160 px), outline "Refresh".
2. Badge row (grey secondary badges, wrapping): Spot, Futures (when present), Lot Size, PCR (OI), PCR (Vol), ATM, Total CE OI, Total PE OI.
3. Chart card: grouped bar chart, 500 px. Title inside the plot "{underlying} {expiry} - current"; legend centred under the plot; x ticks rotated 45 degrees.

Chart: Plotly 2D, see inventory. Tables: none. Live data: none (manual refresh). States: "Loading OI data..." centred in the 500 px box; "No OI data available" or "Select an underlying and expiry to view OI data"; errors are toasts. Mobile: header stacks below `sm` but the control group itself does not wrap (`flex items-center gap-3` with fixed widths, so it can overflow on a narrow phone); card padding shrinks; chart is responsive. Mode differences: `isDark = mode === 'dark' || analyzer`; grid colour is violet-tinted and the hover label is `#2d2545` with a `#7c3aed` border in analyzer. Hardcoded: 12 hex and 7 rgba literals (`#22c55e`, `#ef4444`, `#e0e0e0`, `#333333`, `#1e293b`). Complexity: medium.

### 4.5 `/oirange`

- File: `pages/OIRange.tsx` (771 lines). Layout: `Layout`.
- Title: "OI Range".
- Purpose: the OI Tracker chart narrowed to a strike window the trader sets, with optional auto-refresh.

Differs from `/oitracker` by: an auto-refresh switch in the header, a strike-range card, range-specific badges and a last-updated stamp.

Regions:
1. Header row: h1; Exchange, Underlying, Expiry, "Refresh", then a switch labelled "Auto-refresh (1m)".
2. Strike range card, one wrapping row of three labelled groups: "Min Strike" (minus button, number field, plus button), "Max Strike" (same), "Strikes above & below ATM" (buttons 5, 10, 15, 20, "Show All", and a ghost "Reset").
3. Badge row: Spot, Futures, Lot Size, ATM, "Strikes in range: n", "PCR (range)", Total CE OI, Total PE OI; right-aligned muted "Last updated: ... IST".
4. Chart card: same grouped bars as OI Tracker, 500 px.

Live data: 60 s polling when the switch is on. States: as OI Tracker plus "No strikes in the selected range". Mobile, mode differences, hardcoded styling: same as OI Tracker. Complexity: medium.

### 4.6 `/gammadensity`

- File: `pages/GammaDensity.tsx` (606 lines). Layout: `Layout`.
- Title: "Gamma Density", with a "Live" (primary) or "Snapshot" (secondary) uppercase badge beside it. Subtitle: "Γ×OI density and convexity zones — where hedging pressure concentrates".
- Purpose: see at which strikes dealer gamma is concentrated, intraday and to expiry, against the expected move.

Regions:
1. Header: title block left; right, wrapping: Exchange, Underlying, Expiry, a toggle button "Auto: ON" / "Auto: OFF" (filled when on), outline "Refresh".
2. Stat tile row, 8 tiles: Spot, ATM IV, Sigma Move (sub "n d to expiry"), 1σ Low (red), 1σ High (green), 2σ Lower Tail (red), 2σ Upper Tail (green), DTE (sub "days"). Tile: 11 px uppercase label, 18 px bold value, optional 11 px sub line.
3. Two chart cards side by side: "Intraday" (sub "1-day hedging pressure") and "To Expiry" (sub "Terminal pin / gravity"), each 420 px.
4. Footnote paragraph explaining the band and curve, ending with "Last updated".

Live data: 60 s polling when Auto is on. States: "Loading..." in each chart box; "No gamma data available" or "Select an underlying and expiry". Mobile: tiles 2 columns, 4 from `sm`, 8 from `xl`; charts stack below `xl`; header stacks below `lg`. Mode differences: same dark/analyzer switch as OI Tracker for grid and hover label. Hardcoded: 14 hex, 8 rgba (`#f59e0b` density, `#22c55e` convexity, `#60a5fa` / `#2563eb` spot), 4 palette classes. Complexity: medium.

### 4.7 `/maxpain`

- File: `pages/MaxPain.tsx` (455 lines). Layout: `Layout`.
- Title: "Max Pain".
- Purpose: find the strike at which option buyers lose the most at expiry.

Regions: header row (h1; Exchange, Underlying, Expiry, "Refresh"); badge row (Spot, Futures, Lot Size, PCR (OI), PCR (Vol), "Max Pain: strike" in semibold, ATM); chart card with a 500 px bar chart.

Chart: bars are violet (`#7c3aed`, `#8b5cf6` in analyzer) with the max-pain bar lighter (`#a78bfa`, `#c084fc` in analyzer), y axis "Max-Pain (Crs.)". States: "Calculating Max Pain..."; "No data available for Max Pain calculation"; "Select an underlying and expiry to view Max Pain". Live data: none. Mobile and mode behaviour as OI Tracker. Hardcoded: 14 hex, 7 rgba. Complexity: simple.

### 4.8 `/straddle`

- File: `pages/StraddleChart.tsx` (734 lines). Layout: `Layout` plus nested `container max-w-7xl`.
- Title: "Straddle Chart" (card title).
- Purpose: track the rolling ATM straddle premium against spot and the synthetic future.

Regions (one card):
1. Title.
2. Control row: Exchange, Underlying, Expiry, Interval, Days (1, 3, 5), "Refresh".
3. Info bar: "Straddle Price" (coloured like the straddle line), Spot, "Straddle Strike", "{strike} CE", "{strike} PE".
4. Chart, 500 px, bordered and rounded; a floating monospace tooltip box follows the crosshair; a translucent overlay with a small spinner and "Loading straddle data..." covers it while loading.
5. Legend row, centred: three chip buttons that show or hide a series, each with a short coloured line sample: Straddle, Spot, Synthetic Fut (dashed sample). Active chips have a muted fill, inactive ones are 50% opacity.

Live data: none (fetch on change). Mobile: no breakpoint classes in the file; controls and info bar wrap; chart is fluid width, fixed height. Mode differences: straddle line is green (`#16a34a` light, `#4ade80` dark) in live mode and the theme's violet line colour in analyzer; chart chrome from `buildChartTheme`. Hardcoded: 4 hex, 5 inline styles. Complexity: medium.

### 4.9 `/straddlepnl`

- File: `pages/CustomStraddle.tsx` (934 lines). Layout: `Layout` plus nested `container max-w-7xl`.
- Title: "Straddle PnL Simulator" (card title). The registry calls the tool "Straddle PnL".
- Purpose: simulate an intraday short ATM straddle that re-centres every N points, and read its P&L curve and trade log.

Regions:
1. Card 1, top to bottom: title; control row 1 (Exchange, Underlying, Expiry, Interval, Days: 1, 3, 5, 7, 10); control row 2 (inline-labelled number fields "Lot Size", "Lots", "Adj Points", a "Qty: n" readout, outline "Simulate" button that reads "Simulating..." while busy); summary bar ("P&L" green or red, "Adjustments", "Max" green, "Min" red, "Spot", "Entry Strike"); chart 480 px with tooltip box and loading overlay "Running simulation..."; legend chips P&L, Spot, Synthetic Fut (Spot and Synthetic Fut start hidden).
2. Card 2 "Trade Log (n trades)", shown only when trades exist: a table in a 400 px scroll box with a sticky header.

Tables: Trade Log, 9 columns: Time, Type, Strike, CE, PE, Straddle, Spot, Leg P&L, Cumulative. Type text is blue for ENTRY, amber for ADJUSTMENT, purple otherwise; an adjustment shows "old -> new" strikes; P&L cells are green or red; numbers are monospace, right-aligned.

Live data: none. Mobile: no breakpoint classes; rows wrap; the table scrolls sideways. Mode differences: chart only (theme tokens). Hardcoded: 11 palette classes, 2 hex, 4 inline styles. Complexity: medium.

### 4.10 `/volsurface`

- File: `pages/VolSurface.tsx` (440 lines). Layout: `Layout`.
- Title: "Vol Surface".
- Purpose: view implied volatility across strikes and expiries as a rotatable 3D surface.

Regions:
1. Header row: h1; Exchange, Underlying, a "Strikes" select (10, 15, 20, 25, 30, 35, 40 Strikes), outline "Load Surface".
2. Expiry chip row: label "Expiries:" then one small chip button per expiry; selected chips are filled with the primary colour (the first four are preselected).
3. Badge row: Spot, ATM, Expiries count, Strikes count.
4. Chart card: 3D surface, 700 px.

States: spinner with "Computing volatility surface..."; "Select expiries and click "Load Surface" to view the volatility surface"; "Select an underlying to begin". Live data: none; loads only on the button. Mobile: header stacks below `sm`; the control group does not wrap; chart stays 700 px tall. Mode differences: colour scale is `YlOrRd` in light, `Viridis` in dark, `Plasma` in analyzer. Hardcoded: 10 hex, 9 rgba. Complexity: medium.

### 4.11 `/gex`

- File: `pages/GEXDashboard.tsx` (815 lines). Layout: `Layout`.
- Title: "GEX Dashboard".
- Purpose: read gamma exposure and OI walls for one expiry: where support, resistance and the largest gamma strikes are.

Regions:
1. Header row: h1; Exchange, Underlying, Expiry, "Auto: ON/OFF" toggle button, "Refresh".
2. Badge row: Spot, Futures, Lot Size, PCR, ATM, Net GEX.
3. Two chart cards side by side, 450 px each: "OI Walls" and "Net GEX Walls" (titles are inside the plots).
4. Three list cards in a row: "Top Call OI (Resistance)" (values red), "Top Put OI (Support)" (values green), "Top Net GEX Strikes" (blue positive, orange negative). Each lists 5 numbered strikes with a value on the right, hairline separators.
5. "GEX Table" card: scroll box up to 500 px with sticky header and sticky total footer.

Tables: GEX Table, 4 columns: Strike, Call GEX, Put GEX, Net GEX. ATM row has a yellow tint, semibold text and a small "ATM" tag after the strike; Call GEX is red, Put GEX green, Net GEX blue or orange with a sign. Footer row "Total".

Live data: 30 s polling when Auto is on. States: "Loading GEX data..."; "No OI data available" / "No GEX data available"; "Select an underlying and expiry to view ...". Mobile: charts stack below `lg`; the three list cards stack below `md`; header controls wrap. Mode differences: grid and hover label as OI Tracker. Hardcoded: 14 hex, 7 rgba, 14 palette classes. Note the colour meaning flips between places: call bars are green in the chart, call values red in the lists and table. Complexity: complex.

### 4.12 `/strikeprofile`

- File: `pages/StrikeProfile.tsx` (915 lines), helpers in `lib/strikeProfile.ts`. Layout: `Layout`.
- Title: "Strike Profile". Subtitle: "Gamma and delta exposure by strike and expiry, in rupees crore. GEX is per 1% move in the underlying; DEX is delta-weighted open interest."
- Purpose: compare gamma and delta exposure across many expiries at once and spot peaks, the gamma flip and the call and put walls.

Regions:
1. Header: title block left; right, wrapping: Exchange select, Underlying combobox, an Expiries multi-select button (label "n of m expiries"), a "Panes" segmented control (1 | 2), "Auto: ON/OFF", "Refresh".
2. Status line (muted text): "{underlying} spot x", "As of ... IST", "n of m expiries loaded".
3. One or two pane cards. With two, the first opens on GEX and the second on DEX. Each pane, top to bottom:
   - A row of small segmented controls with a text label before each: Exposure (GEX | DEX), View (Table | Chart), and in table view Peaks (All | Max | Off) and Shade (Global | Per expiry).
   - A summary line in small uppercase: "Net GEX +x Cr {expiry}", "Flip x", "C wall x", "P wall x"; on the right a Range segmented control (plus/minus 2%, 5%, 10%, All) and, in table view, a copy icon button.
   - Table view: a bordered scroll box (max 70vh). Chart view: a horizontal bar chart.

Tables: exposure heatmap. First column "Strike" is sticky left; then one column per selected expiry (up to 20) with a two-line header (days to expiry, then date); a sticky footer row "Net GEX" (or DEX) with column totals. Cells are tinted by magnitude; peak cells are solid colour with white text and a glow; the ATM row has dashed top and bottom borders and a bold strike; unavailable cells are blank; unpriced cells read "n/a". Each cell has a multi-line native tooltip.

Forms and controls: the expiry popover has three quick buttons ("All" or "Nearest 20", "Nearest 6", "Nearest"), a checkbox list in a 288 px scroll area, and a footer "n selected" with "Apply".

Live data: 60 s polling when Auto is on. States: a 400 px card reading "Loading n expiries. Each expiry is one option chain, so this can take a few seconds.", "No strike profile loaded" or "Select an underlying and expiries to view the strike profile"; "No strikes in this range" inside a pane; the table dims to 70% while refreshing. Mobile: header stacks below `xl`; the two panes sit side by side only from `2xl`, stacked otherwise; the table scrolls both ways with the sticky strike column. Mode differences: `isDark` includes analyzer. Hardcoded: 11 hex (GEX `#2563eb` / `#3b82f6` positive and `#ea580c` negative; DEX `#0d9488` positive and `#e11d48` negative), 7 rgba, 3 inline styles. Complexity: complex.

### 4.13 `/ivsmile`

- File: `pages/IVSmile.tsx` (574 lines). Layout: `Layout`.
- Title: "IV Smile".
- Purpose: compare call and put implied volatility across strikes and read the skew.

Regions: header row (h1; Exchange, Underlying, Expiry, "Auto: ON/OFF", "Refresh"); badge row (Spot, ATM, ATM IV, "Skew (25d)"); chart card 500 px; "IV Near ATM" table card.

Tables: IV Near ATM, 4 columns: Strike, Call IV (blue header and values), Put IV (red), Diff (PE-CE) (red when positive, blue when negative). The ATM row is tinted and tagged "(ATM)".

Live data: 30 s polling when Auto is on. States: "Loading IV Smile data..."; "No IV data available"; "Select an underlying and expiry to view IV Smile". Mobile: header stacks below `sm`, controls wrap; table scrolls sideways. Mode differences: as OI Tracker. Hardcoded: 12 hex (`#3b82f6` call, `#ef4444` put), 7 rgba, 6 palette classes. Note calls are blue here but green on the OI pages. Complexity: medium.

### 4.14 `/oiprofile`

- File: `pages/OIProfile.tsx` (621 lines). Layout: `Layout`.
- Title: "OI Profile".
- Purpose: read futures price action next to the OI butterfly and the day's OI change on the same price axis.

Regions: header row (h1; Exchange, Underlying, Expiry, Interval select, "Refresh"); badge row (Spot, ATM, Lot Size, Futures symbol, Interval, Candles count); one chart card, 700 px, holding the three-part composite described in the inventory.

Chart colours: candles green `#22c55e` and red `#ef4444`; CE OI green, PE OI red; CE change light green `#86efac`, PE change light red `#fca5a5`; ATM line yellow `#eab308`.

Live data: none. States: "Loading OI Profile data..."; "No data available"; "Select an underlying and expiry to view OI Profile". Mobile: nothing beyond the header stacking; the three sub-plots keep their 48 / 24 / 24 percent split at any width, so they get very narrow on a phone. Mode differences: as OI Tracker. Hardcoded: 17 hex, 5 rgba. Complexity: medium.

### 4.15 `/arbitrage`

- File: `pages/Arbitrage.tsx` (766 lines). Layout: `Layout`.
- Title: "Arbitrage". Subtitle: "Realtime futures calendar-spread scanner (NFO & MCX). Ranks near-vs-next and near-vs-third month pairs by executable bid/ask spread."
- Purpose: scan futures calendar spreads live, ranked by executable spread percent, and place the two-leg order.

Regions:
1. Header: title block left; right: a connection badge ("Live" green filled, "REST fallback (after-hours)" grey, "Authenticating...", or "Connecting..." outline) and an outline "Refresh universe" button.
2. "Filters" card: a 5-column grid of labelled fields: Exchange select (All plus each exchange), Pair type select (All, Near vs Next, Near vs Third), "Min spread %" number field, Underlying text search, and a switch "Two-sided quotes only".
3. "Opportunities" card: title with a muted count "n of m pairs - universe hh:mm:ss", then the table.
4. Trade dialog (opens from a row).

Tables: Opportunities, 10 columns: # | Underlying (with a green or grey freshness dot) | Exch | Type (outline badge "Next" or "Third") | Near (bid/ask) with the expiry in small text above | Far (bid/ask) likewise | Net (right) | Spread % (right, green or red) | Direction (small text "Sell far / Buy near" or "Buy far / Sell near") | Trade (outline button, right).

Forms and controls: the trade dialog "{underlying} calendar spread" has a Direction select, a three-field row (Lots, Price type LIMIT or MARKET, Product NRML or MIS), a bordered summary box with one line per leg (BUY badge filled, SELL badge destructive red, symbol, "qty (lots x lot size)") and a limit price field under each leg when LIMIT, a muted line "Executable net x - y% of near mid", then Cancel and "Place spread order".

Live data: subscribes each leg in Depth mode through `MarketDataManager` (WebSocket) and recomputes the ranked table every 750 ms; a row is fresh if a tick arrived within 6 s.

States: "Loading futures universe..." centred; the error sentence centred in destructive colour; an in-table row "No pairs match the current filters (or no live quotes yet)."

Mobile: filter grid is 1 column, 2 from `sm`, 5 from `lg`. The table has no wrapper of its own in this file; it relies on the shared `Table` component for horizontal scroll (not read). Mode differences: none visual. Hardcoded: 4 palette classes (`bg-emerald-600`, `text-emerald-600`, `text-red-600`, `bg-emerald-500`). Complexity: complex.

### 4.16 `/strategybuilder`

- File: `pages/StrategyBuilder.tsx` (2,087 lines) with `components/strategy-builder/*` and `components/trading/ExecuteBasketDialog.tsx`. Layout: `Layout`.
- Title: "Strategy Builder", under an uppercase eyebrow "Tools / Strategy Builder" with a sparkles icon; subtitle "Design and analyse multi-leg options strategies with live Greeks and payoff." When a saved strategy is loaded, a violet pill with its name sits beside the title.
- Purpose: assemble a multi-leg option strategy from a template or by hand, read its payoff, Greeks, live P&L and history, stress it, save it and execute it as a basket.

Regions:
1. Page header (eyebrow, h1, optional pill, subtitle).
2. Symbol header card (`SymbolHeader.tsx`).
   - Top bar: uppercase label "Analyzing", then one joined control of three cells divided by hairlines: Exchange select (92 px), Underlying combobox (168 px), Expiry select (128 px). Right side: a pulsing dot with "Live", "Refreshing", "Stale" or "Idle" (hidden below `sm`) and an outline "Refresh" button.
   - Metrics strip, 5 cells divided by hairlines: Spot (large), Futures (large, green, basis below), ATM IV (amber), DTE ("days to expiry" below), Lot Size.
3. Strategy Library card (`TemplateGrid.tsx`): heading with icon tile and "n templates - click to configure", a search field on the right; three direction pills with counts (Bullish with a green dot: 9, Bearish red: 9, Neutral amber: 20); a gallery of template tiles. Each tile: a tinted 56 px panel with the mini payoff line (green, red or amber), an optional "Illustrative" tag, the name, and a "n legs" chip. 38 templates in total.
4. "Add a Position" card (`ManualLegBuilder.tsx`): header with icon tile, title, sub-line and a live "LTP Rs x" on the right; one wrapping row of labelled controls: Segment (Options or Futures), Expiry, Strike (select with moneyness tags), Type (CE | PE segmented, active is inverted), Side (Buy | Sell segmented, green or red when active), Lot Qty stepper (minus, number, plus), and a button "Add Buy +1x" (green) or "Add Sell -1x" (red). A thin status strip appears for "Loading expiry strikes...", "Resolving listed contract..." or an error; a footer strip shows the resolved symbol in monospace.
5. Until the first leg exists: a dashed empty panel "Your canvas awaits" with three feature chips (Payoff diagrams, Greeks & IV, What-if sims) and blurred decorative colour blobs.
6. Once legs exist: two columns, 360 px left and the rest right.
   - Left, Positions panel (`PositionsPanel.tsx`): header "Positions" with "n/m active" and a ghost "Reset"; a "Select all" checkbox row with a count pill; the leg list (max 280 px, scrolls) where each row is: index, include checkbox (green when checked), a "B" or "S" side chip that flips side on click, "n x 24500CE" with an ATM / ITM / OTM tag and the expiry below, the entry price (or a realised P&L chip for a closed leg), and edit and delete icon buttons that appear on hover; an action row with outline "Save Strategy" / "Update Strategy" and primary "Execute"; a 2-column metrics grid with hairlines: Max Profit, Max Loss, Prob. of Profit, Risk : Reward, Total P&L, Net Credit, Est. Premium, Margin Req. (when the broker supports it); a "Breakevens" chip row.
   - Right: a tab strip of five tabs with icons (Payoff, Greeks, P&L, Strategy Chart, Multi Strike OI) inside a rounded pill container that scrolls sideways, with an outline "Portfolio" button on the far right; the tab body; then the "What-If Simulator" card with three slider rows (Spot Price plus/minus 10%, Implied Volatility plus/minus 50%, Days or Hours Forward) each with an icon tile, label, sub-label and current value, and a ghost "Reset".
7. Tab bodies:
   - Payoff: the Plotly payoff chart (440 px), then a text summary ("Scenario spot x. At expiry y and T+0 z."), three small boxes (Maximum profit, Maximum loss, Breakevens), and a compact table of up to 7 representative points.
   - Greeks: table plus a footer with two checkboxes "Decimal values" and "Currency values".
   - P&L: header "Live P&L" with a state chip (Live, Paused, Polling, Connecting, Idle), then a fixed-layout table with a total row.
   - Strategy Chart and Multi Strike OI: a 560 px chart pane with a slim toolbar (Interval select, "Indicators" with a count chip, "Refresh", a right-aligned readout such as "Spot x, Entry {tag} y, Current z", settings and full-screen icon buttons), optional notice banners (red error, amber warning, blue info), the chart, and a legend row of toggle chips.
8. Dialogs: template configuration (one row per leg with a signed lots chip, strike select, CE/PE, moneyness tag; then Expiry and Lot Qty; Cancel and confirm); "Edit Position" (expiry, strike, option type, Buy/Sell switch, lot stepper, entry price, exit price; Close, Modify, delete); "Save Strategy" / "Update Strategy" (name field and a choice of watchlist); a confirm "Clear the current strategy?"; "Execute" basket dialog (Product Type, Price Type, a list with columns Use, Symbol, Lots, Price; Cancel and execute). These were outlined from labels, not read in full.

Tables:
- Greeks: Position | IV | Delta (underlying units) | Theta (position currency per day) | Gamma (delta units / price point) | Vega (position currency per 1% IV); last row "Positional Greeks".
- P&L: Action | Lots | Position | Entry | Current | Exit | P&L; last row "Total P&L".
- Payoff representative values: Underlying | {terminal label, for example "At expiry"} | {T+n label}.

Live data: `useOptionChainLive` for the active chain (WebSocket ticks plus polling), `useMarketData` in Depth mode on the page and in LTP mode in the P&L and Strategy Chart tabs, a 60 s clock for time decay, and a serialised queue for broker calls.

States: empty canvas (above); payoff tab "Load an option chain to see the payoff chart."; chart tabs "Resolving the underlying market-data reference..."; inline status and error strips in the leg builder; "No legs yet." in tables; "No strategies match ..." with a "Clear search" link in the template gallery; a chart overlay with spinner and "Loading".

Mobile: the page root is `w-full min-w-0`. The selector cell group stacks vertically below `sm`; metrics strip is 2 columns, 3 from `sm`, 5 from `lg`; template gallery is 2 columns, 3 from `sm`, 4 from `md`, 6 from `xl`; the two working columns stack below `lg` (positions first); the tab strip scrolls sideways; toolbar button labels collapse to icons below `sm`; hover-only edit and delete buttons also show on keyboard focus.

Mode differences: the payoff chart paints its own background (`#ffffff` / `#f8fafc` light, `#0f172a` / `#1e293b` dark, `#1a1530` / `#221a3a` analyzer); chart tabs take theme tokens. Everything else uses fixed palette classes.

Hardcoded styling: heavy. Roughly 10 palette classes on the page, 44 in PositionsPanel, 40 in TemplateGrid, 35 in PnLTab, 27 in ManualLegBuilder, 22 in Simulators; 18 hex and 14 rgba in PayoffChart; 12 hex in MultiStrikeOITab (per-leg line palette). Decorative gradients are common (`bg-gradient-to-r from-muted/30`, gradient icon tiles in violet, emerald, blue, amber and pink). Buy is emerald and sell is rose here, while the option chain uses green-600 and amber-600 for its B and S buttons.

Complexity: complex. This is the largest page in the suite.

### 4.17 `/strategybuilder/portfolio`

- File: `pages/StrategyPortfolio.tsx` (845 lines). Layout: `Layout`.
- Title: "Strategy Portfolio", with a small "Live", "Paused", "Polling" or "Connecting" chip beside it. Subtitle: "Saved strategies across your two watchlists."
- Purpose: review saved strategies with live P&L, open one in the builder, or delete it.

Regions:
1. Header: a ghost "Back" button (to the builder) left of the title block.
2. Two tabs, equal width, max 448 px: "MyTrades" (briefcase icon) and "Simulation" (flask icon), each with a count pill.
3. Tab body: a bar "Cumulative P&L - {watchlist}" with the total right-aligned in green or red; a toolbar bar "n strategies" with text buttons "Expand All" and "Collapse All"; then one card per strategy.
4. Strategy card, collapsed row: chevron; name, an underlying tag, exchange; a muted line "Updated date - n legs - n long - n short"; on the right a status tag (open green, partial amber, closed red), the P&L in green or red, a primary "View" button and a red ghost delete icon.
5. Expanded: a legs table under a hairline.

Tables: legs, 8 columns: Ticker (symbol with expiry below; struck through when closed) | Trade Type (BUY green or SELL red chip) | Qty ("n (lots x lot size)") | Entry Price | Current Price (flashes on change) | Exit Price | P&L | Status (Open, Closed or Expired).

Forms and controls: tabs, expand and collapse, View, delete with a confirm dialog "Delete strategy?".

Live data: `useMarketData` in LTP mode for every open leg's symbol.

States: "Loading..." in a 160 px box; an empty dashed box with the watchlist icon, "No strategies in {watchlist} yet." and an outline "Open Strategy Builder" button; P&L shows a dash until prices arrive.

Mobile: no breakpoint classes at all. The summary row wraps (`flex-wrap`); the legs table has no scroll wrapper, so 8 columns will be cramped on a phone.

Mode differences: none. Hardcoded: about 62 palette classes (emerald, rose, amber, sky). Complexity: medium.

### 4.18 `/tools/strategy`

- File: none. `App.tsx` lines 261-264: `<Navigate to="/strategybuilder" replace />`.
- Layout: `Layout` (the redirect is declared inside it). Purpose: legacy path kept so old bookmarks land on the Strategy Builder. No UI of its own. Complexity: simple.

### 4.19 `/tools/strategy/portfolio`

- File: none. `App.tsx` lines 265-268: `<Navigate to="/strategybuilder/portfolio" replace />`.
- Same as above, for the Strategy Portfolio. No UI of its own. Complexity: simple.

### 4.20 `/portfolio-backtester`

- File: `pages/PortfolioBacktester.tsx` (438 lines) with `components/portfolio/{ChargeControls,SymbolSearchInput}.tsx`. Layout: `Layout` plus nested `container p-4`.
- Title: "Portfolio Backtester". Subtitle: "Build a portfolio, set weights, pick a benchmark, and see how it would have performed. Costs and rebalancing are modelled, not assumed away."
- Purpose: define a weighted equity or ETF portfolio and its assumptions, then run the backtest (the result opens on the report route).

Regions:
1. Header (title and subtitle).
2. Three small cards in a row: "Benchmark" (select of indices plus None, with a help sentence), "Rebalancing" (select: Never "Buy & Hold", Monthly "12x per year", Quarterly "4x per year", Yearly "1x per year", with a help sentence), "Analysis Period" (Start and End date fields side by side).
3. A 4-column grid: the "Portfolio Holdings" card spans 3, the "Transaction costs" panel takes 1.
   - Holdings card header: title, "NSE and BSE cash equity and ETFs.", and outline buttons "Add Stock" and "Distribute Equally".
   - One row per holding: symbol search field (224 px, with a dropdown of matches showing symbol, name and exchange), exchange select (NSE or BSE), weight number field, "%", ghost "Remove".
   - Footer strip above a hairline: "Data source" select (Historify (local) or Broker API), "Risk-free rate (%)" field; right-aligned "Total 100.0%" (green when it is 100), outline "Tearsheet" button, primary "Analyze Portfolio" button.
   - Help line "Weights are normalised, so they need not total 100."
   - Transaction costs panel (bordered box, not a Card): title and help text; "Exchange" two-button toggle NSE | BSE; "Brokerage" two-button toggle "Rs / order" | "% of order" with the matching fields (Per order, or Rate and Cap / order); then six labelled number rows: STT (%), Exchange txn (%), Stamp duty (%), GST (%), SEBI (Rs/crore), Slippage (%), each with a small note.
4. Error card with a red border when a run fails.

Tables: none. Live data: none; one request on "Analyze Portfolio"; benchmarks list cached 5 minutes. States: button text "Analysing..." and "Building..."; error card; no skeleton. Mobile: the three cards stack below `md`; holdings and costs stack below `lg`. Holding rows are a non-wrapping flex row with fixed widths (224 + 80 + 80 px plus buttons), so they will overflow a phone. Mode differences: none. Hardcoded: 3 palette classes. Complexity: medium.

### 4.21 `/portfolio-backtester/results`

- File: `pages/PortfolioBacktesterResults.tsx` (1,564 lines) with `components/portfolio/*`. Layout: `Layout` plus nested `container p-4`.
- Title: "Backtest Report". Subtitle: "{start} to {end} - benchmark {symbol}".
- Purpose: read the full report of one backtest run across 15 tabs. The result lives in a client store set by the builder, so a direct visit or refresh shows the empty state.

Regions:
1. Header: title block left; right: outline "Tearsheet" (downloads an HTML file) and outline "Back to Builder".
2. Optional red-bordered error card; optional amber-bordered data warning card ("Check the data: ...").
3. A single tab strip with 15 tabs: Overview, Cumulative Returns, Performance Stats, Itemised P&L, Correlation, Drawdown, Returns, Rolling Stats, Compare, Robustness, Allocation, Structure, Attribution, Crisis, Health. The file adds no wrapping or scroll class to the strip.
4. Tab bodies (titles, tiles and tables found):
   - Overview: 4 stat tiles (Total Return, CAGR, Max Drawdown, Effective Holdings), 4 more (Sharpe, Sortino, Up / Down Capture, Cost Drag), a card "What the trading cost" with a two-column list (Brokerage, STT, Exchange txn charge, GST, SEBI charges, Stamp duty, Slippage, Total tax and charges, Return given up), and a footnote.
   - Cumulative Returns: one card with a 340 px line chart, Portfolio (blue `#3b82f6`) and benchmark (green `#22c55e`).
   - Performance Stats: heading "Understanding your results", a grid of metric guide cards (each: name, a small category badge, an explanation, a red-amber-green gradient bar with a marker at this portfolio's value, three scale labels, then the value with a verdict chip and a sentence), then a Metric | Value table.
   - Itemised P&L: table.
   - Correlation: 3 tiles (Average Correlation, Diversification Ratio, Largest Weight) and the correlation heatmap.
   - Drawdown: a 260 px drawdown chart and a "Worst Episodes" table.
   - Returns: an EOY bar chart (300 px) beside a "Yearly Returns" table, a "Monthly Returns" heatmap, a "Weekly Returns" chip grid, 6 tiles (Best Month, Worst Month, Avg Up Month, Avg Down Month, Win Months, Win Quarters) and a "Return Quantiles" table.
   - Rolling Stats: two 240 px line charts (Rolling Sharpe, Rolling Volatility).
   - Compare: 2 tiles (Best Risk-Adjusted, Highest Return), a "Rebalancing Comparison" table and an "Equity Curves" chart (320 px).
   - Robustness: 4 tiles (Windows Positive, Median Window, Best, Worst), a "Walk-Forward Windows" table, then a Monte Carlo style block with 3 tiles (Probability of Loss, Median CAGR, Worst Drawdown Seen) and an outcome percentile table.
   - Allocation: the stacked-area allocation chart (320 px) with a side legend, and a "Target versus Realised" table.
   - Structure: 3 tiles (Effective Bets, Largest Cluster, Funds vs Stocks), a "Co-movement Clusters" card (one bordered box per cluster: name, weight, a thin bar green if independent else amber, member chips), and a note card.
   - Attribution: 4 tiles (Excess vs Benchmark, Selection, Allocation, Trading costs), a "How it splits" three-row list, and a "Contribution by Holding" table.
   - Crisis: 4 tiles (Average Return, Hit Rate, Worst Crisis, Best Period), two cards "Domestic events" and "Global shocks", a "Crisis Period Summary" card with the crisis chart, and a table.
   - Health: one card with the letter grade in 48 px type (green, red or muted), "score/100", then one bordered box per pillar: label, "score/100 - n% of grade", a thin bar (green from 70, amber from 40, red below), a comment, "Formula: ..." and the raw inputs as monospace JSON.

Tables:
- What the trading cost: label | amount (no header row).
- Performance stats: Metric | Value.
- Itemised P&L: Symbol | Invested | Net P&L | Costs | Own Return | Contribution | Weight to Final (the header uses an arrow glyph).
- Worst Episodes: Start | Valley | Recovered | Days | Depth.
- Yearly Returns: Year | Portfolio | Benchmark | Difference | Multiplier | Won.
- Return Quantiles: Period | n | Worst | 25% | Median | 75% | Best | Ended down.
- Rebalancing Comparison: Rule | Total | CAGR | Sharpe | Max DD | Cost drag | Turnover | Rebalances.
- Walk-Forward Windows: Window | Return | CAGR | Max DD.
- Outcome percentiles: Outcome | 5% | 25% | Median | 75% | 95%.
- Target versus Realised: Symbol | Target | Average held | Final | Drift.
- Contribution by Holding: Symbol | Weight | Own return | vs benchmark | Contribution.
- Crisis periods: Period | Scope | Window | Portfolio | Benchmark | Excess.
- Correlation heatmap: symbols down and across.

Live data: none; renders from the stored response. States: with no stored result, a centred card "No backtest result to show. Run a backtest first." with a "Go to Portfolio Backtester" button; error and warning cards above the tabs; no loading state (the builder page shows it).

Mobile: tile grids go to 1 column below `md`; tables that are wrapped scroll sideways; the 15-tab strip has no responsive handling in this file; `CrisisChart` uses a fixed grid of 240 px + 160 px + rest with no breakpoint, and `AllocationChart` keeps a 160 px legend beside the chart.

Mode differences: none in page code; line charts follow `buildChartTheme`.

Hardcoded: about 41 palette classes (emerald for good, rose for bad, amber for warnings), 10 hex (series colours), inline rgba backgrounds for heatmap cells. Complexity: complex.

### 4.22 `/portfolio`

- File: none. `App.tsx` lines 226-229: `<Navigate to="/portfolio-backtester" replace />`.
- Layout: `Layout`. Purpose: old address of the Portfolio Backtester, kept so bookmarks do not 404. No UI of its own. Complexity: simple.

### 4.23 `/sip-backtester`

- File: `pages/SipBacktester.tsx` (348 lines), reusing `ChargeControls` and `SymbolSearchInput`. Layout: `Layout` plus nested `container p-4`.
- Title: "SIP Backtester". Subtitle explains that results are measured with XIRR.
- Purpose: define one SIP (symbol, amount, frequency, dates, step-up, charges) and run it.

Same skeleton as `/portfolio-backtester`. What differs: one instrument instead of a holdings list, a schedule card instead of a rebalancing card, no Tearsheet button, no risk-free rate.

Regions:
1. Header.
2. Three cards in a row: "Benchmark" (index select with help text), "SIP Schedule" (frequency select: Weekly "52x per year", Fortnightly "26x per year", Monthly "12x per year", Quarterly "4x per year"; two number fields side by side "SIP date" 1-28, disabled when it does not apply, and "Step-up %/yr"; help text), "Analysis Period" (Start, End, help text).
3. 4-column grid: card "Systematic Investment Plan" (span 3) with a row of Symbol search, Exchange select, "Amount per installment (Rs)" and a muted "about Rs x a year"; then a strip with "Data source" select and a right-aligned primary "Run SIP Backtest"; a help line that changes with the data source. Right column: the same "Transaction costs" panel.
4. Error box (destructive border and tint).

Tables: none. Live data: none. States: button reads "Running..."; error box. Mobile: cards stack below `md`, main and costs stack below `lg`; inner rows wrap. Mode differences: none. Hardcoded: none found in the page. Complexity: medium.

### 4.24 `/sip-backtester/results`

- File: `pages/SipBacktesterResults.tsx` (710 lines). Layout: `Layout` plus nested `container p-4`.
- Title: "{SYMBOL} {EXCHANGE}" (exchange muted). Subtitle: "{amount} {frequency} from {start} to {end} - n% annual step-up - Historify or Broker API".
- Purpose: read what the SIP returned, how timing mattered, and how it compares with alternatives. Rendered from a client store; a direct visit shows the empty state.

Differs from the portfolio report: 4 tabs instead of 15, hand-rolled underline tabs instead of the shared Tabs component, and a plain-language sentence card at the top.

Regions:
1. Header: title block; right: outline "Change" with a left arrow (back to the form).
2. Sentence card in 18 px text: "You invested X across N installments. It became Y - Z x your money. That is +a% on the capital you put in, an XIRR of b% a year, over c years." Optional follow-on sentences about cost averaging and time spent below cost.
3. Headline stat card: 9 compact stats in one card: XIRR, Invested, Current value, Gain, Absolute return, Shares held, Uninvested cash, Max drawdown, Charges.
4. Optional amber warning box "Check this data."
5. Underline tab row: Overview, Starting in a crisis, Comparisons, Detail.
6. Tab bodies:
   - Overview: card "Value against what you put in" (340 px line chart, series Value and Invested); two cards side by side: "Year by year" table and "Month by month" heatmap.
   - Starting in a crisis: "Would starting in a crash have ruined it?" (summary sentence and a table); "Would it have mattered when you started?" (start-month heatmap); a rolling holding-period table; "Which date of the month?" (a wrapping row of 64 px chips, one per day, the best outlined in green, with a summary sentence).
   - Comparisons: "SIP against a lumpsum" (4 stats: SIP value, Lumpsum value, Difference, Lumpsum XIRR); "Would a different frequency have helped?" (table); "What the charges cost you" (4 stats: Total charges, Per installment, Drag, Model); "Against a SIP into {benchmark}" (4 stats).
   - Detail: "Every installment" table, with rolled-forward dates in amber and an explanatory note.

Tables:
- Year by year: Year | Invested | Value | Gain.
- Crisis starts: Crisis | Market | Started into it | Waited for the end | Difference.
- Holding periods: Holding period | Windows | Worst | Median | Best | Profitable.
- Frequency comparison: Frequency | Per installment | Count | Invested | Value | XIRR.
- Every installment: # | Scheduled | Executed | Amount.

Live data: none. States: without a result: h1 "SIP Backtester", "No result to show. Run a backtest first." and a "Set up a SIP" button. Mobile: headline stats are 2 columns, 4 from `md`, 9 from `lg`; paired cards stack below `lg`; inner stat grids 2 columns then 4 from `md`. Mode differences: none in page code. Hardcoded: about 28 palette classes, 3 hex (series colours). Complexity: complex.

### 4.25 `/portfolio-analyzer`

- File: `pages/PortfolioAnalyzer.tsx` (529 lines), reusing `CrisisChart`. Layout: `Layout` plus nested `container p-4`.
- Title: "Portfolio Analyzer". Subtitle: "Your live holdings, graded: concentration, co-movement, drawdown resilience and how they behaved in past crises."
- Purpose: pull the holdings the trader actually has at the broker and grade them. Unrelated to analyzer mode despite the name.

Regions:
1. Header row: title block left; right, bottom-aligned: "Lookback (days)" number field, "Data source" select, primary "Analyse Holdings".
2. Error card (red border) when a run fails. Nothing else renders until a run completes: there is no explicit empty state.
3. 5 metric tiles: Worth Today (sub "n holdings"), Invested, Total P&L (green or red), Health ("score/100 (grade)"), Effective Bets.
4. Optional amber notes: "No cost basis: ..." and "Not analysed: ...".
5. "Holdings" table card.
6. 5 more tiles: CAGR, Volatility, Sharpe, Max Drawdown, Value at Risk.
7. "Asset Returns" card: a table whose cells are tinted green or red chips, stronger for bigger moves.
8. "Asset Correlation Matrix" card: a square grid tinted green by strength.
9. "Health Breakdown" card: one bordered box per pillar with label, "score/100", a thin bar (green, amber or red) and text (the lower part of this block was outlined, not read).
10. Crisis block: 3 tiles (Crises Covered, Beat the Benchmark, Worst Crisis) and a card "In Past Crises" with the crisis chart. A hint about switching the data source to Broker API appears near the end (context not read).

Tables:
- Holdings, 8 columns: Symbol (exchange and product below) | Weight (amber chip above 30%) | Qty | Avg | Live | Invested | Current | P&L (percent below).
- Asset Returns: Symbol | 1W | 1M | 3M | 1Y | 3Y | 5Y.
- Correlation matrix: symbols down and across.

Live data: none; one request per click. States: button reads "Analysing..."; error card; no skeleton and no empty state. Mobile: header wraps; tile rows are 1 column below `md`, 5 from `md`; tables scroll sideways. Mode differences: none. Hardcoded: about 21 palette classes, 1 inline rgba, 3 inline styles. The correlation matrix here is single-hue green while the backtest report's is red and blue. Complexity: medium.

### 4.26 `/sector-rotation`

- File: `pages/SectorRotation.tsx` (956 lines) with `components/sector-rotation/InstrumentSearch.tsx`. Layout: `Layout` plus nested `container p-4`.
- Title: "Sector Rotation". Subtitle: "Which sectors and stocks are leading the benchmark, which are fading, and which are turning up."
- Purpose: place sectors, stocks and indices on a four-quadrant relative-strength map against a benchmark and follow each one's trail.

Regions:
1. Header: title block left; right: outline "Save image" (camera icon, exports the capture area as an image) and an outline button opening the dialog "How the map is built".
2. Control row, bottom-aligned, wrapping: Benchmark select (160 px), Timeframe select (Daily or Weekly), a native range slider labelled "Tail: n days/weeks" (steps 4, 6, 8, 12, 16, 20), Data source select, and a muted status sentence ("Loading history...", "Broker history needs an active broker login." or "Historify works without a broker login.").
3. Add-symbol row: exchange select (144 px) and a search field "Search a stock or index to add..." with a dropdown of results (symbol, name, an exchange tag, and "On map" or a plus icon); then "n of m symbols" and a ghost "Reset to sectors".
4. Optional error box; optional note "Generate an API key on the API Key page to load the sector map."
5. Capture area:
   - Caption line: "Sector Rotation vs {benchmark}, daily, tail n days" left, "As of date" right.
   - Two columns: the map card (fluid) and the ranking panel (420 px).
   - Map card: three small outline icon buttons centred at the top (zoom in, zoom out, reset zoom; zoom steps 1, 1.5, 2, 3, 4) over the SVG map (aspect 16:10).
   - Ranking panel: label "Ranking", buttons to show all and hide all, then a table that scrolls inside the panel.
6. Optional card "Not on the map" listing symbols with a reason and a ghost "Remove" each.
7. Centred disclaimer line.

Tables: Ranking, 7 columns: visibility checkbox | Symbol (with its series colour) | Quadrant (tinted badge: Leading green, Weakening amber, Lagging red, Improving blue) | RS-Ratio (with an info tooltip) | RS-Momentum (with an info tooltip) | Days or Weeks | remove button.

Forms and controls: as listed, plus the methodology dialog (text with the four quadrant definitions) and hover/focus linking between a table row and its trail.

Live data: none; one TanStack Query request per benchmark, timeframe, source or symbol-list change (previous data kept while refetching). Tail, visibility and zoom redraw without a request. Choices persist in a store.

States: a 16:10 bordered box reading "Loading history..." or "No symbols on the map. Search above to add one, or use Reset to sectors."; error box; missing API key note.

Mobile: map and ranking stack below `lg` (map first); control rows wrap; the search row has a 288 px minimum width.

Mode differences: none; the SVG uses fixed fills. Hardcoded: 28 hex (an 18-colour series palette plus quadrant fills `#10b981`, `#f59e0b`, `#f43f5e`, `#3b82f6`), 12 palette classes. Complexity: complex.

---

## 5. Shared visual patterns

1. **Tool page header with right-hand controls.** h1 on the left, a wrapping strip of selects and buttons on the right, stacking below `sm`. Three variants exist (plain, with subtitle, inside a card). Best examples: `pages/OITracker.tsx` (plain), `pages/GammaDensity.tsx` (title, status badge, subtitle), `pages/Arbitrage.tsx` (subtitle and connection badge), `pages/StrategyBuilder.tsx` (eyebrow, title, pill, subtitle).

2. **Derivative instrument picker: Exchange select + Underlying combobox + Expiry select.** The same three controls, copy-pasted with different widths, in 12 pages: OptionChain, IVChart, OITracker, OIRange, GammaDensity, MaxPain, StraddleChart, CustomStraddle, VolSurface, GEXDashboard, StrikeProfile, IVSmile, OIProfile. The underlying combobox is a Popover with a cmdk search list and check marks. The most finished version is the joined three-cell control in `components/strategy-builder/SymbolHeader.tsx`. Variants: multi-expiry popover with quick picks and Apply (`pages/StrikeProfile.tsx`), expiry chips (`pages/VolSurface.tsx`).

3. **Interval and Days selects** for time-series tools: `pages/IVChart.tsx`, `pages/StraddleChart.tsx`, `pages/CustomStraddle.tsx`, `pages/OIProfile.tsx`, `components/strategy-builder/StrategyChartShell.tsx`.

4. **Refresh and auto-refresh.** An outline "Refresh" button whose text becomes "Loading..." everywhere; auto-refresh as a toggle button "Auto: ON/OFF" (`GEXDashboard`, `IVSmile`, `GammaDensity`, `StrikeProfile`) or as a switch "Auto-refresh (1m)" (`OIRange`). Two looks for one idea.

5. **Info badge row.** Grey secondary badges "Label: value" under the header (Spot, Futures, Lot Size, PCR, ATM ...): `OITracker`, `OIRange`, `MaxPain`, `GEXDashboard`, `IVSmile`, `OIProfile`, `VolSurface`. A text variant ("label value" pairs separated by spacing) is used in `IVChart`, `StraddleChart`, `CustomStraddle` and `StrikeProfile`.

6. **KPI / stat tile row.** Five separate implementations of the same tile (label, big value, optional sub line, optional good or bad tone): `StatCard` in `pages/GammaDensity.tsx`, `Stat` in `pages/PortfolioBacktesterResults.tsx`, `Stat` in `pages/SipBacktesterResults.tsx`, `Metric` in `pages/PortfolioAnalyzer.tsx`, the inline cards in `pages/OptionChain.tsx`; plus the hairline-divided strips `MetricCell` in `SymbolHeader.tsx` and `MetricTile` in `PositionsPanel.tsx`.

7. **Chart card.** A Card with tight padding holding a fixed-height chart, with centred muted text for loading, empty and "select something first". Best: `ChartPanel` in `pages/GammaDensity.tsx` (title, subtitle, three states). Time-series variant with overlay spinner, floating tooltip and legend chips: `pages/StraddleChart.tsx`. Full chart pane with toolbar, notices, legend and full screen: `components/strategy-builder/StrategyChartShell.tsx`.

8. **Legend toggle chips.** Small buttons with a coloured line sample that show or hide a series: `pages/StraddleChart.tsx`, `pages/CustomStraddle.tsx`, `LegendToggle` in `components/strategy-builder/StrategyChartTab.tsx`, `MultiStrikeOITab.tsx`.

9. **Segmented control.** At least five hand-built versions: `Segmented` in `pages/StrikeProfile.tsx`, `ViewModeToggle` in `components/option-chain/ViewModeToggle.tsx`, CE/PE and Buy/Sell in `components/strategy-builder/ManualLegBuilder.tsx`, NSE/BSE and brokerage mode in `components/portfolio/ChargeControls.tsx`, direction pills with counts in `components/strategy-builder/TemplateGrid.tsx`, underline tabs in `pages/SipBacktesterResults.tsx`.

10. **Buy / Sell side controls.** Side chip "B"/"S" that flips on click (`PositionsPanel.tsx`), Buy | Sell segmented with a side-coloured submit button (`ManualLegBuilder.tsx`), hover "B" and "S" row buttons (`pages/OptionChain.tsx`), BUY and SELL badges in an order summary (`pages/Arbitrage.tsx`), side chips in tables (`pages/StrategyPortfolio.tsx`, `PnLTab.tsx`). Colours are not consistent: emerald and rose in the builder, green-600 and amber-600 in the option chain, default and destructive badge variants in Arbitrage.

11. **Lot quantity stepper** (minus, number, plus): `ManualLegBuilder.tsx`, `TemplateDialog.tsx`, `EditLegDialog.tsx`; the strike min/max steppers in `pages/OIRange.tsx`.

12. **Live status indicator.** Pulsing dot or chip with Live / Polling / Paused / Connecting / Stale / Idle: `SymbolHeader.tsx`, `PnLTab.tsx`, `pages/StrategyPortfolio.tsx`, the badge in `pages/Arbitrage.tsx`, the wifi icon and badge footer in `pages/OptionChain.tsx`, the Live/Snapshot badge in `pages/GammaDensity.tsx`, the freshness dot per row in `pages/Arbitrage.tsx`.

13. **Dense numeric data table.** Right-aligned tabular numbers, muted header, sticky header and sometimes a sticky total footer, ATM row highlight, signed values in profit and loss colours. Best: `pages/GEXDashboard.tsx` (sticky header and footer), `pages/CustomStraddle.tsx` (trade log), `pages/PortfolioAnalyzer.tsx` (holdings), `components/strategy-builder/GreeksTab.tsx` (total row). Some use the shared `Table` component (`OptionChain`, `Arbitrage`, `GreeksTab`, `PnLTab`), many use raw `<table>` with their own classes.

14. **Mirrored calls | strike | puts table with in-cell bars.** Unique to `pages/OptionChain.tsx`, with its column tools in `components/option-chain/`.

15. **Heatmap grids.** Strike x expiry exposure (`pages/StrikeProfile.tsx`), correlation (`CorrelationHeatmap` in `pages/PortfolioBacktesterResults.tsx` and inline in `pages/PortfolioAnalyzer.tsx`), monthly and weekly returns (`components/portfolio/MonthlyReturnsHeatmap.tsx`, `WeeklyReturnsHeatmap.tsx`), tinted return chips (`pages/PortfolioAnalyzer.tsx`), SIP date chips (`pages/SipBacktesterResults.tsx`). Each has its own colour rule.

16. **Table row actions.** A button per row: "Trade" (`pages/Arbitrage.tsx`), "View" and delete (`pages/StrategyPortfolio.tsx`), hover edit and delete icons (`PositionsPanel.tsx`), visibility checkbox and remove (`RankingTable` in `pages/SectorRotation.tsx`), "Remove" (`pages/PortfolioBacktester.tsx`).

17. **Symbol search with dropdown.** Two separate implementations: `components/portfolio/SymbolSearchInput.tsx` and `components/sector-rotation/InstrumentSearch.tsx` (exchange select plus search, result rows with name and exchange tag).

18. **Filter bar / configuration cards.** "Filters" card with a labelled field grid (`pages/Arbitrage.tsx`); three small setting cards in a row plus a main card and a side panel (`pages/PortfolioBacktester.tsx`, `pages/SipBacktester.tsx`); inline range controls card (`pages/OIRange.tsx`).

19. **Section card header with icon tile.** A 28 px gradient icon square, a title and a one-line description, optional action on the right, over a faint gradient strip: `ManualLegBuilder.tsx`, `PositionsPanel.tsx`, `Simulators.tsx`, `TemplateGrid.tsx`. Only the Strategy Builder uses it.

20. **Notice banners.** Tinted bordered boxes in red (error), amber (warning) and blue (information): `StrategyChartTab.tsx`, `MultiStrikeOITab.tsx`, bordered Cards in `pages/PortfolioBacktesterResults.tsx` and `pages/PortfolioAnalyzer.tsx`, destructive boxes in `pages/SipBacktester.tsx` and `pages/SectorRotation.tsx`.

21. **Empty and prompt states.** Centred muted sentence in the chart box (all Plotly pages); dashed box with icon, sentence and a button (`pages/StrategyPortfolio.tsx`); decorated "Your canvas awaits" panel (`pages/StrategyBuilder.tsx`); "no result, go back" card (`pages/PortfolioBacktesterResults.tsx`, `pages/SipBacktesterResults.tsx`).

22. **Dialogs for orders and edits.** Order ticket (`components/trading/PlaceOrderDialog.tsx`), two-leg spread order (`pages/Arbitrage.tsx`), basket execute (`components/trading/ExecuteBasketDialog.tsx`), leg edit, template configuration, save, destructive confirm (`AlertDialog` in `StrategyBuilder.tsx` and `StrategyPortfolio.tsx`), drag-to-reorder columns (`components/option-chain/ColumnReorderPanel.tsx`), methodology text (`pages/SectorRotation.tsx`).

23. **Progress and scale bars.** Thin score bars coloured by threshold (`pages/PortfolioBacktesterResults.tsx` Health and Structure, `pages/PortfolioAnalyzer.tsx`), a gradient scale with a marker (`components/portfolio/MetricGuide.tsx`), the CE/PE split bar (`pages/OptionChain.tsx`).

24. **Slider rows.** Icon tile, label, sub-label, value and a native range input (`components/strategy-builder/Simulators.tsx`); a bare native range (`pages/SectorRotation.tsx`).

25. **Collapsible list card.** Summary row with chevron, tags, P&L and actions that expands to a table (`pages/StrategyPortfolio.tsx`).

26. **Tool launcher card.** Colour tile with initials, title, description (`pages/Tools.tsx`).

## 6. Things the redesign should know

- **No shared page scaffold.** Each tool page builds its own header, control strip, badge row, stat tiles and chart card. The same instrument picker is duplicated in 12 files. This is the biggest opportunity for design-system components.
- **Colour meaning is not consistent across tools.** Calls are green on the OI pages and option chain, blue on IV Smile, and red in the GEX lists and table. Buy/sell, profit/loss, and positive/negative exposure each use several palettes (green/red, emerald/rose, blue/orange, teal/rose).
- **Analyzer mode is handled per chart, not by tokens.** Plotly pages compute `isDark = mode === 'dark' || appMode === 'analyzer'` and swap a few hex values (violet grid tint, `#2d2545` hover label, `#7c3aed` border; Max Pain bar colour; Vol Surface colour scale; the payoff chart background). openalgo-charts pages take `buildChartTheme(mode, appMode)`. Everything drawn with palette classes or fixed SVG fills (option chain, strategy builder panels, portfolio reports, sector rotation) does not change with the mode at all.
- **Fixed chart heights everywhere** (350 to 700 px), with no change by viewport. The 700 px Vol Surface and OI Profile are tall on a phone; OI Profile's three sub-plots keep fixed percentage widths.
- **Phone support is mostly "stack and wrap".** Three pages have no breakpoint classes at all (Straddle Chart, Straddle PnL, Strategy Portfolio), and neither do several strategy-builder panels (PositionsPanel, PnLTab, GreeksTab, Simulators). Wide tables scroll sideways rather than reflow. Hover-only actions exist on the option chain (B and S) and the positions list (the latter also on focus). The 15-tab report strip has no mobile treatment in its file.
- **Two result pages depend on client state.** `/portfolio-backtester/results` and `/sip-backtester/results` show a "run a backtest first" state on direct load or refresh.
- **Naming mismatches to preserve or fix deliberately:** route `/ivchart` is titled "Option Greeks"; `/straddlepnl` is titled "Straddle PnL Simulator" on the page and "Straddle PnL" in the registry; "Portfolio Analyzer" is about broker holdings and has nothing to do with analyzer mode.
- **Three redirect routes** (`/tools/strategy`, `/tools/strategy/portfolio`, `/portfolio`) need no design.
- **Behaviour that must not change:** `useOptionChainLive` (WebSocket ticks plus 30 s OI poll, pause when hidden), `useMarketData` subscriptions in LTP and Depth modes, `MarketDataManager` subscriptions in Arbitrage, polling intervals (30 s GEX and IV Smile; 60 s OI Range, Gamma Density, Strike Profile), the G shortcut on the option chain, toasts through `showToast`, persisted preferences (option chain columns, sector rotation store, strategy chart overlay choice), and the stores that carry backtest results between routes.
