# Brief: Strategy Builder and Strategy Portfolio

Design brief for `/strategybuilder` and `/strategybuilder/portfolio`, written from the source; nothing was run. The owner's direction for this page: "keep the maximum above the fold and the least in the scroll". On one screen at 1440 x 900, the payoff chart, the legs, the Greeks and the strategy library must work together.

Read for this brief:
- `DESIGN-SPEC.md` sections 3 to 5, 7, 7.1 and 7.2, and `WORDS-BY-MARKET.md`.
- Every file in `registry/`, and `briefs/books-a.md` (for format and shell decisions).
- `recon/pages-tools.md` sections 4.16 and 4.17, and `recon/behaviour-contracts.md` (test ids and class pins).
- The docs `analytics-and-options-tools.md`, `crypto/exchanges/delta-exchange.md` and the changelog entries 2.0.0.5, 2.0.2.6 and 2.0.4.2.
- The source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Components it renders |
| --- | --- | --- |
| /strategybuilder | `pages/StrategyBuilder.tsx` (2087 lines) | `components/strategy-builder/`: `SymbolHeader` (288), `TemplateGrid` (218), `ManualLegBuilder` (613), `PositionsPanel` (460), `PayoffChart` (588, Plotly), `GreeksTab` (189), `PnLTab` (342), `StrategyChartTab` (541) with `StrategyChartShell` (596, openalgo-charts), `MultiStrikeOITab` (468), `Simulators` (244), `TemplateDialog` (351), `EditLegDialog` (485), `SaveStrategyDialog` (169). `components/trading/ExecuteBasketDialog.tsx`, `ui/alert-dialog`. |
| /strategybuilder/portfolio | `pages/StrategyPortfolio.tsx` (845 lines) | `ui/tabs`, `ui/alert-dialog`, `ui/button`; `api/strategy-portfolio.ts`; `hooks/useMarketData` |

Both routes sit inside `<Route element={<Layout />}>` (`App.tsx:205`, `:258-259`). The legacy `/tools/strategy` and `/tools/strategy/portfolio` paths redirect to them (`App.tsx:260-268`). Both are in the Tools registry (`lib/tools.ts:16-29`).

---

## 0. Frame, devices and rules for both routes

### 0.1 Frame today

- `Layout.tsx:35` wraps each page in `container mx-auto px-4 py-6 pb-24 md:pb-6`. At 1440 the page is a 1248 column with 96 px empty on each side. The navbar is 56 high, and below 768 there is a phone bottom nav. These two pages add their own `py-6` on top of that (`StrategyBuilder.tsx:1724`, `StrategyPortfolio.tsx:439`).
- Toasts are sonner toasts, positioned top-right and configured as in `books-a.md` 0.1. Every toast on these pages is sent without a category, so the trader's category switches never hide them.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 (1384 x 824 with the rail collapsed) | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Spacing and targets:
- Panels have 16 padding on desktop and 12 on tablet and phone.
- Touch targets are 44 below 768. On tablets, page actions are 36 and row actions stay 24.

Shell:
- **Frame component.** Use `BooksShell` (Ca6A) as the frame. AppShell (Ca39) and TopBar (Ca2I) take no broker or avatar initial, so every board would read `zerodha` and `R`. Crypto boards need `deltaexchange`, and this brief uses initial `T` (user "trader").
- **Extensions needed.** Ca6A draws tablet at 768 wide only. Add the `width` prop that books-a already asked for, so 1024 x 768 boards can be drawn. It also has no `breadcrumb` prop. Add one, or draw the title alone.
- **Rail.** Rail key `tools` on both routes. `strategy` is the Strategies module at /strategy, a different page.
- **Top bar.** Title "Strategy Builder" with breadcrumb "Tools", and "Strategy Portfolio" with breadcrumb "Tools".
- **Phone.** `PhoneBottomBar` (Ca33) `current: 'menu'` on both routes, because neither is one of the four bottom-bar items.

### 0.3 Rules that hold on both pages

1. **Behaviour stays.** The following stay exactly as they are:
   - the option-chain stream and its 30 s OI refresh (`StrategyBuilder.tsx:253`)
   - the 60 s payoff clock (`:1008`)
   - the Live, Refreshing, Stale and Idle rule (`:508-513`)
   - the 400 ms debounced margin request
   - the basket order flow
   - the `?load=` hydration
   - the portfolio's WebSocket and `/multiquotes` feed

   No new control changes what is sent.
2. **Tests pin structure** (`recon/behaviour-contracts.md:330`, `:401-402`, and `pages/StrategyBuilder.accessibility.test.tsx:183-214`).
   - **Visible together.** The accessibility test requires all of these to be visible at once in a populated builder:
     - the library search
     - every manual-leg control (Segment, Expiry, Strike, Option type, Trade side, Position lot quantity)
     - the three sliders
     - the payoff region and its "Representative payoff values" table

     Do not put the library, "Add a Position" or the What-If sliders behind a tab, a `details` disclosure or anything that unmounts them or sets `hidden`. Any narrow-screen switch must be CSS only.
   - **Heading order.** Headings must not skip a level (h1, h2, h3). Keep exactly one h1, "Strategy Builder".
   - **Test ids.** Keep `strategy-builder-page`, `strategy-tabs-scroller` (it keeps `min-w-0 max-w-full overflow-x-auto`), `symbol-header`, `symbol-selectors`, `symbol-metrics`, `net-delta`, `net-gamma`, `net-theta`, `net-vega`, `breakeven-summary`, `representative-payoff-disclosure` and `chart-tooltip`.
   - **Class pins v3 breaks.** Three pins will break under v3 and need their tests updated at implementation:
     - SymbolHeader `overflow-hidden rounded-b-xl` (v3 panels have radius 0)
     - ExecuteBasketDialog chips `bg-emerald-700`, `bg-rose-700` and `bg-sky-700` with `text-white` (v3 recolours them)
     - SymbolHeader `grid w-full min-w-0 grid-cols-1 sm:w-auto`
3. **Words.** Copy every label verbatim from the inventories below. Copy with an em dash or the word "Paper" is listed in section 4 with a proposed fix for the owner. Draw the source text until the owner approves a fix.
4. **Numbers.**
   - **Format.** Figures are mono and right aligned. P&L is always signed. A missing value is `--` (the source prints "—"). A real zero from the math is `0.00`.
   - **Currency.** No currency glyph on figures: the source prints ₹ or $ through `makeFormatCurrency` and hard-codes ₹ in places. Hero money figures (Total P&L, Cumulative P&L) carry a quiet currency code caption, `INR` or `USD`, as on the books boards (spec 7.1).
   - **Grouping.** Indian grouping, L and Cr only on Indian exchanges. CRYPTO uses international grouping and K, M and B (Approved findings 2 and 3).
5. **Colour.**
   - Profit and loss colours go on money only.
   - Buy and sell colours go on sides only: the B and S chips, "Add Buy" and "Add Sell", and the BUY and SELL tags.
   - CE, PE and FUT are codes: neutral mono tags.
   - Direction (Bullish, Bearish, Neutral) is a word, not a colour.
   - The template "Illustrative" tag and the ATM moneyness tag use the warning tone, as today's amber does.
   - The source's violet, pink, amber and fuchsia gradients go.
   - The Plotly and leg-palette hex colours become tokens (section 1.6).
6. **One primary per page.**
   - Builder: "Execute".
   - Portfolio: none. Today every row's "View" is a filled primary button; in v3 it becomes secondary.
   - In dialogs: "Add Strategy", "Modify", "Save" or "Update", "Execute ({n})" and "Clear strategy" are each their dialog's one primary. "Clear strategy" uses the danger variant.
7. **Nothing hover-only.** The leg row's edit and delete buttons appear only on hover today (`PositionsPanel.tsx:318`, `opacity-0 group-hover:opacity-100`). In v3 they are always visible.
8. **"Analyzing" is not Analyzer.** The selector band's micro label "Analyzing" (`SymbolHeader.tsx:123`) is a plain word. Draw it text3 and never in the accent; it must not read as the Analyzer mode identity.

---

## 1. /strategybuilder (`pages/StrategyBuilder.tsx`)

### 1.1 Who comes here and what for

An options trader on an Indian derivatives exchange (NFO, BFO, MCX, NCO) or on a crypto venue (CRYPTO) comes here to design a multi-leg option strategy before placing it. The docs describe it as "Multi-leg option strategies with live Greeks, payoff diagram and what-if simulators" (`analytics-and-options-tools.md:50`). They:

1. pick an underlying and expiry;
2. start from one of 38 templates or add legs by hand;
3. read the payoff at expiry and now (T+0), the breakevens, the max profit and loss, the probability of profit and the net Greeks;
4. stress-test spot, IV and time;
5. save the strategy to a watchlist, or send every leg as one basket order.

They also come back from the Portfolio ("View" opens `/strategybuilder?load={id}`) to review or update a saved strategy against live prices.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower, behind a tab or a switch |
| --- | --- | --- |
| 1440 x 900 | Exchange, Underlying and Expiry; Spot, Futures, ATM IV, DTE and Lot Size; feed status and Refresh; the analysis tabs with the payoff chart at full height (440); Maximum profit, Maximum loss and Breakevens; all legs with their actions; Max Profit, Max Loss, Prob. of Profit, Risk : Reward, Total P&L, Net Credit, Est. Premium and Margin Req.; net Greeks; Save Strategy and Execute; the Strategy Library (search, direction, about 8 templates); Add a Position; the What-If sliders | Representative payoff table and its disclosure (scrolls inside the payoff panel); templates past the 8th (the list scrolls); per-leg Greeks, Live P&L, Strategy Chart and Multi Strike OI (tabs, as today) |
| 1024 x 768 | Selectors, status and Refresh; the five metrics; the analysis tabs and payoff chart (about 330); Maximum profit, Maximum loss and Breakevens; the What-If sliders; the Positions panel with Save Strategy and Execute | Strategy Library and Add a Position (behind a CSS-only switch in the left column, see 1.6); net Greeks (in the Greeks tab); representative table |
| 390 x 844 | Selectors; Spot, Futures, ATM IV, DTE, Lot Size and status; the analysis tabs and payoff chart (about 260); Maximum profit, Maximum loss and Breakevens; the Positions header; Save Strategy and Execute (pinned) | Legs list, metrics, Breakevens, What-If, Strategy Library, Add a Position and the representative table, in that order down the page. With no legs, Library and Add a Position come first (1.6). |

### 1.3 Inventory

#### a. Page header (`StrategyBuilder.tsx:1726-1746`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Eyebrow | `:1730-1733` | Sparkles icon + "Tools / Strategy Builder" (10, uppercase, tracked). v3: becomes the top bar breadcrumb "Tools". |
| Title | `:1735` | h1 "Strategy Builder" (text-3xl). v3: top bar title; must stay the page's only h1. |
| Loaded strategy pill | `:1736-1741` | Only after "View" from the portfolio or `?load=`: violet dot + the saved name, e.g. "NIFTY Long Iron Condor 29DEC26". v3: an accent soft Tag (CaT) on the page band. |
| Description | `:1743-1745` | "Design and analyse multi-leg options strategies with live Greeks and payoff." |
| Header actions | none | The header has no buttons. "Portfolio" sits on the tab band (h). |
| Hidden heading | `:1771` | sr-only h2 "Build a strategy" (keeps heading order). |

#### b. Symbol header (`components/strategy-builder/SymbolHeader.tsx`)

Selectors band:

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Band label | `:121-124` | "Analyzing" (10, uppercase, tracked, muted) |
| Exchange | `:128-148` | Select, aria "Derivative exchange", 92 wide. Options are the broker's F&O exchanges except CDS (`hooks/useSupportedExchanges.ts:79-81`). zerodha: NFO, BFO, MCX, NCO (default NFO). deltaexchange: CRYPTO only. |
| Underlying | `:150-193` | Combobox, aria "Underlying", 168 wide. The button reads the symbol or "Select". Search aria "Search underlyings", placeholder "Search symbol...", empty "No symbol found.". The list starts from `useSupportedExchanges.ts:12-17`: NFO NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY; BFO SENSEX, BANKEX; MCX GOLDM, CRUDEOIL, SILVERM, NATURALGAS, COPPER; CRYPTO BTC, ETH, SOL, BNB, XRP. The server's OI-profile list then replaces it (`StrategyBuilder.tsx:650`). |
| Expiry | `:195-210` | Select, aria "Option expiry", 128 wide, placeholder "Expiry". Values are DDMMMYY ("29DEC26"); the nearest expiry is the default (`StrategyBuilder.tsx:724`). |
| Change confirm | `StrategyBuilder.tsx:2050-2075` | Changing the exchange or underlying while legs exist opens the AlertDialog (n). |
| Feed status | `:105-113`, `:214-238` | "Live", "Refreshing", "Stale" or "Idle" with a dot; hidden below `sm`. Live needs a stream tick within 60 s (`StrategyBuilder.tsx:508-513`). |
| Refresh | `:239-248` | Outline button "Refresh" with RefreshCw; the icon spins and the button is disabled while refreshing. |

Metrics band (`:253-286`):
- Grid: 2 columns, 3 from `sm`, 5 from `lg`.
- Missing values print "—".
- Every figure goes through `formatIndian`, even on CRYPTO.

| Label | Value | Sub line |
| --- | --- | --- |
| Spot | `formatIndian(spot, 2)`, large | none |
| Futures | `formatIndian(forward, 2)`, large, green. This is the chain's forward price (`StrategyBuilder.tsx:748`). | basis "+68.55" (signed) |
| ATM IV | "11.84%", amber | none |
| DTE | "12" | "days to expiry" |
| Lot Size | "75" | none |

#### c. Strategy Library (`components/strategy-builder/TemplateGrid.tsx`, in a card at `StrategyBuilder.tsx:1772-1779`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:96` | "Strategy Library" |
| Sub line | `:97-100` | "{n} templates · click to configure" ("template" when 1). Counts the filtered list. |
| Search | `:104-112` | aria "Search strategy templates", placeholder "Search strategy...". Search spans every direction. |
| Direction pills | `:18-36` | "Bullish" (green dot), "Bearish" (rose dot), "Neutral" (amber dot; value NON_DIRECTIONAL), each with its count: 9, 9, 20. Default Bullish (`StrategyBuilder.tsx:178`). |
| Tile | `:159-214` | A 56-high mini payoff path, stroked in the direction colour. Calendars carry an "Illustrative" tag (`:179-187`). The name, then a chip "{n} legs" ("1 leg"). Click opens TemplateDialog (k). Tiles show no description. |
| Grid | `:159` | 2 columns, 3 `sm`, 4 `md`, 6 `xl` |
| Empty | `:147-157` | `No strategies match "{query}"` and a link button "Clear search" |
| Templates | `lib/strategyTemplates.ts` | Bullish: Long Call, Short Put, Bull Call Spread, Bull Put Spread, Call Ratio Back Spread, Long Synthetic, Range Forward, Bullish Butterfly, Bullish Condor. Bearish: Short Call, Long Put, Bear Call Spread, Bear Put Spread, Put Ratio Back Spread, Short Synthetic, Risk Reversal, Bearish Butterfly, Bearish Condor. Neutral: Long Straddle, Short Straddle, Long Strangle, Short Strangle, Jade Lizard, Reverse Jade Lizard, Call Ratio Spread, Put Ratio Spread, Batman Strategy, Long Iron Fly, Short Iron Fly, Double Fly (8 legs), Long Iron Condor, Short Iron Condor, Double Condor (8 legs), Call Calendar, Put Calendar, Diagonal Calendar, Call Butterfly, Put Butterfly. |

#### d. Add a Position (`components/strategy-builder/ManualLegBuilder.tsx`)

| Item | Source | Exact text, type, default |
| --- | --- | --- |
| Title, sub | `:329-332` | "Add a Position"; "Build legs manually with custom strike, expiry and side" |
| Header LTP | `:335-345` | Pulsing green dot, "LTP", "₹{x.toFixed(2)}" (₹ hard-coded); hidden below `sm` and before a contract resolves |
| Segment | `:352-368` | Select, aria "Segment": "Options", "Futures"; default Options (`:129`) |
| Expiry | `:371-390` | Select, aria "Expiry"; placeholder "None" when the list is empty, else "Select". Futures use the futures expiries. |
| Strike | `:396-447` | Options only. Select, aria "Strike", placeholder "Select"; the label carries the moneyness tag "ATM", "ITM{n}" or "OTM{n}" (`lib/strategyMath.ts:52-61`); each option shows its own tag. |
| Type | `:453-490` | Group, aria "Option type": "CE", "PE"; default CE; options only |
| Side | `:492-524` | Group, aria "Trade side": "Buy", "Sell"; default Buy; green and rose today |
| Lot Qty | `:526-555` | Stepper, min 1, default 1; aria "Decrease lots", "Position lot quantity", "Increase lots" |
| Add button | `:557-580` | "Add Buy" or "Add Sell" with a chip "+1x" or "-1x" (sign by side, number by lots); green or rose; disabled until a contract resolves |
| Status line | `:588-596` | "Loading expiry strikes…" or "Resolving listed contract…" |
| Errors | `:192`, `:199`, `:257`, `:264` | "Option chain is not available for this expiry", "Unable to load strikes for this expiry", "Contract is not listed for this selection", "Unable to resolve this contract" |
| Footer | `:597-610` | The resolved symbol in mono (e.g. "NIFTY29DEC2626000CE"); below `sm` also "₹{ltp}" |

#### e. Empty canvas (`StrategyBuilder.tsx:1797-1835`, shown while there are no legs)

Title "Your canvas awaits". Helper: "Pick a pre-built strategy above, or add a position manually. Payoff chart, Greeks and live P&L will materialize here." Chips "Payoff diagrams", "Greeks & IV", "What-if sims". Decorative floating icons and blur blobs.

While this shows, the Positions panel, tabs, chart and simulator are not rendered at all.

#### f. Positions panel (`components/strategy-builder/PositionsPanel.tsx`, left column at `StrategyBuilder.tsx:1838-1866`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title, meta | `:140-143` | "Positions"; "{active}/{total} active" or "No legs added yet" |
| Reset | `:146-155` | Ghost "Reset" with RotateCw; clears the legs |
| Select all | `:158-178` | Checkbox, title "Exclude all legs" or "Include all legs", label "Select all", count chip |
| List | `:182` | Scrolls past 280 px |
| Empty list | `:184-187` | "No legs yet" / "Pick a template or add manually" |
| Row: index | `:200-210` | 1-based number |
| Row: include | `:212-226` | Checkbox. Titles: "Closed position", "Included in analysis — click to exclude", "Excluded from analysis — click to include". aria "Exclude leg" / "Include leg". |
| Row: side chip | `:228-245` | "B" or "S"; click flips the side. Title "Buy — click to flip to Sell" (or the reverse); "Closed position" when closed. |
| Row: leg | `:247-290` | "{lots}× {strike}{CE\|PE}" or "FUT", and a moneyness tag ("ATM", "ITM2"…) titled "At the Money" or "In the Money · {n} strikes from ATM" / "Out of the Money · {n} strikes from ATM". The expiry sits below. |
| Row: price | `:292-316` | Entry price via `formatCurrency`. A closed leg instead shows its realised P&L chip, titled "Entry {x} → Exit {y}". |
| Row: actions | `:318-340` | Pencil, aria "Edit position"; Trash, aria "Remove position". Hover or focus only today. |
| Save | `:349-360` | Outline "Save Strategy", or "Update Strategy" when loaded; Save icon. Disabled with title "Add at least one leg to save". |
| Execute | `:362-379` | Primary "Execute" with Send icon. Disabled titles: "Add at least one resolved active leg to execute"; "API key required". |
| Metrics | `:384-438` | 2 columns. "Max Profit" (green; "Unlimited" or "—"), "Max Loss" (red; "Unlimited" or "—"), "Prob. of Profit" ("23.74%" or "—"), "Risk : Reward" ("1 : 2.07" or "NA"), "Total P&L" (by sign), "Net Credit" (by sign), "Est. Premium", "Margin Req." ("Calculating…" while loading; the row is hidden when the broker has no margin API) |
| Breakevens | `:440-457` | "Breakevens" with one chip per price via `formatCurrency` |

#### g. Analysis tabs and the Portfolio button (`StrategyBuilder.tsx:1869-1996`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Tabs | `:1870-1916` | Default "payoff". Labels "Payoff", "Greeks", "P&L", "Strategy Chart", "Multi Strike OI" (icons LineChart, Sparkles, TrendingUp, Activity, Layers). The tab list scrolls sideways (`strategy-tabs-scroller`). |
| Portfolio | `:1918-1926` | Outline "Portfolio" with Briefcase; navigates to /strategybuilder/portfolio |
| Payoff | `:1929-1950` | PayoffChart (i) titled `${underlying} — ${expiry or '—'}`. Without a chain, a 440 box reads "Load an option chain to see the payoff chart." |
| Greeks | `:1952-1954` | GreeksTab (j) |
| P&L | `:1955-1964` | PnLTab (k) |
| Strategy Chart | `:1965-1980` | Before the market-data reference resolves (CRYPTO waits for the perpetual, `:1327-1329`): "Resolving the underlying market-data reference...". Otherwise StrategyChartTab (l). |
| Multi Strike OI | `:1981-1995` | Same wait text, then MultiStrikeOITab (m) |
| What-If | `:1997-2007` | Simulators (o) below the tabs, shared by every tab |

#### h. Payoff (`components/strategy-builder/PayoffChart.tsx`, Plotly, height 440)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Traces | `:65`, `:84-87`, `:27` | Profit fill and loss fill. "At Expiry", or "At First Expiry" when legs span expiries: orange line. "T+0", or "T+{n}d {n}h" after a time shift: dashed blue. |
| Bands | `:209-236`, `:281-284` | Stepped ±1σ and ±2σ washes with tick lines, labelled "-2σ", "-1σ", "+1σ", "+2σ" |
| Spot | `:273` | Dotted pink line labelled with `formatIndian(spot, 2)` in bold |
| Watermark | `:320` | "openalgo.in" |
| Axes | `:366`, `:383`, `:399` | "Underlying Price"; "Profit / Loss"; tick labels in `PLOTLY_INDIAN_LOCALE` |
| Hover | `:135-137` | "Underlying:", "Chg. from Scenario:", "P&L:" |
| Colours | `:77-88`, `:345` | Hard-coded hex per look (e.g. paper `#0f172a`, expiry `#fb923c`, T+0 `#60a5fa`, spot `#f472b6`; analyzer `#1a1530`) |
| Scenario line | `:487-506` | Polite live region: "Scenario spot {x}. {At Expiry} {y} and {T+0} {z}." |
| Summary boxes | `:509-529` | "Maximum profit"; "Maximum loss" ("Unlimited" or "Unlimited loss", `:471`); "Breakevens" (`breakeven-summary`): the prices, "({n} of {m} shown)" when clipped, or "None in range" |
| Disclosure | `:532-540` | `representative-payoff-disclosure`: "{n} of {m} representative points shown; the interactive chart retains the full sampled payoff." |
| Table | `:543-588` | Caption (sr-only) "Representative payoff values". Columns "Underlying", "{At Expiry}" and "{T+0}" (when shown); up to 7 rows. All cells are left aligned today. |

#### i. Greeks (`components/strategy-builder/GreeksTab.tsx`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Columns | `:76-81` | Position \| IV \| Delta (underlying units) \| Theta (position currency per day) \| Gamma (delta units / price point) \| Vega (position currency per 1% IV). All left aligned today. |
| Rows | `:94-153` | "+1x 29DEC26 25800PE" (signed lots, expiry, strike and type; "FUT" for futures). IV to 2 decimals with no % sign; Delta 2 decimals; Gamma 6 decimals; missing "-" (`:60`). |
| Total row | `:155-171` | "Positional Greeks" with `net-delta`, `net-theta`, `net-gamma`, `net-vega` |
| Empty | `:86-91` | "No legs yet." / "All legs are excluded. Re-include at least one from the Positions panel." |
| Footer | `:174-186` | Checkboxes "Decimal values" (default) and "Currency values" (Theta and Vega through `formatCurrency`); note "Signed position quantity" |

#### j. P&L (`components/strategy-builder/PnLTab.tsx`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:192` | "Live P&L" |
| Feed chip | `:196-220` | "Streaming", "Paused", "Polling" or "Connecting" (or idle) |
| Counts | `:227-230` | "{n} open · {n} closed" and " · {n} excluded" when any |
| Columns | `:241-262` | Action (centre, 72: "B"/"S" chip) \| Lots (right, 56) \| Position ("25800PE" or "FUT", expiry, "Closed" tag) \| Entry (right, 96) \| Current (right, 112; flashes up or down on each tick) \| Exit (right, 96; "—" while open) \| P&L (right, 128, by sign) |
| Footer | `:329-340` | "Total P&L" (spans 6) and the total |
| Empty | `:266-271` | "No legs yet." / "All legs are excluded. Re-include at least one from the Positions panel." |

#### k. Strategy Chart (`StrategyChartTab.tsx`, `StrategyChartShell.tsx`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Empty | `StrategyChartTab.tsx:409-413` | "Add at least one active option leg to see the Strategy Chart." |
| Pane | `StrategyChartShell.tsx:57`, `:427` | 560 high (full screen when toggled). openalgo-charts line chart with the drawing rail and no top bar (`:506-527`). Symbol label "{UNDERLYING} PREMIUM" (`StrategyChartTab.tsx:427`). The right-click menu has no trade rows, because `onOrder` is absent (`components/chart/OpenAlgoChart.tsx:347-350`). |
| Toolbar | `StrategyChartShell.tsx:428-497` | Interval select (placeholder "Interval"; 1m, 3m, 5m, 10m, 15m, 30m, 1h; default 5m; list from the server). "Indicators" (label hidden below `sm`) with a count. "Refresh", which reads "Loading" while busy. Icon "Chart settings". Icon "Full screen" / "Exit full screen". |
| Readout | `StrategyChartTab.tsx:440-466` | "Spot {x}", "Entry {Credit\|Debit\|Net} {y}", "Current {z}" (en-IN) |
| Notices | `:475-487` | "Futures legs are excluded from the combined premium: price levels are not premia." and "Your broker does not return {interval} candles for the underlying index, so only the strategy premium is drawn. Try a coarser interval to see the underlying overlay." |
| Legend | `:388-400` | Toggles "Strategy" and "{underlying}"; the underlying starts off and is remembered in localStorage (`:62-69`) |
| Tooltip | `StrategyChartShell.tsx:127-136`, `:527` | `chart-tooltip`: "Strategy (Credit\|Debit\|Net)" with the date and time in IST (Asia/Kolkata hard-coded) |
| Dialogs | `:577-595` | ChartContextMenu, IndicatorPickerDialog; chart settings |
| Toasts | `:294`, `:524` | "Full screen is not available in this browser."; "The chart cannot draw {x} candles. Pick another timeframe." |

#### l. Multi Strike OI (`components/strategy-builder/MultiStrikeOITab.tsx`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Empty | `:360-366` | "Add at least one active option leg to see Multi Strike OI." |
| Series | `:32-43`, `:76` | One OI line per leg in a fixed 10-colour hex palette. Labels like "NIFTY 29 DEC 25800 PUT"; the underlying is drawn in amber (`:151`). |
| Figures | `:63` | `formatOI`: Cr, L and K on every exchange |
| Readout | `:386-400` | "Spot {x}" (en-IN), "Legs {n}" |
| Notices | `:411-421` | "{n} leg(s) returned no OI history. Your broker may not report historical open interest for options." (singular "leg"); the underlying-candles notice ending "only leg OI is drawn". |
| Legend | `:440-465` | Toggles for the underlying and each leg |

#### m. What-If Simulator (`components/strategy-builder/Simulators.tsx`)

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title, sub, reset | `:181-196` | "What-If Simulator"; "Stress-test the strategy across spot, IV and time"; ghost "Reset" (RotateCcw), disabled until a slider moves |
| Spot | `:200-212` | "Spot Price" / "Move underlying up or down"; aria "Spot price shift"; -10 to +10, step 0.1; value "+1.5%", "0.0%"; ends "-10.0%" and "+10.0%" with a centre "0" |
| IV | `:214-226` | "Implied Volatility" / "Vol expansion or crush"; aria "Implied volatility shift"; -50 to +50, step 1; "+5%"; ends "-50%" and "+50%", centre "0" |
| Time | `:228-240`, `:153-169` | "Days Forward", or "Hours Forward" inside the last day; "Advance time toward expiry"; aria "Time forward". Values "+0d", "+2d 6h", "+5h", "+12m", "+30s"; disabled when no time remains. Max "+12d 1h" on the sample. |

#### n. Dialogs

TemplateDialog (`TemplateDialog.tsx`, `max-w-md`):

| Item | Source | Exact text |
| --- | --- | --- |
| Title, body | `:168-169` | The template name; its description, e.g. "Bull put spread + bear call spread. Defined-risk range play." |
| Leg row | `:180-260` | Signed chip "+1x" / "-1x"; strike select (aria "Strike for buy call leg 1", etc.); "CE"/"PE"; moneyness tag; an expiry tag on legs of a later expiry; price "₹{x.toFixed(2)}" (₹ hard-coded) or "—" |
| Fields | `:271-318` | "Expiry" select (aria "Strategy expiry"); "Lot Qty" stepper (aria "Decrease strategy lots", "Strategy lot quantity", "Increase strategy lots") |
| Errors (alert) | `:114-115`, `:130`; `lib/templateResolution.ts:78`, `:86`, `:94` | "A later expiry is required for {name}."; "The selected expiry cannot resolve every leg in {name}."; "The required {CE} contract at {strike} is not available in the loaded option chain."; "One or more template strikes are outside the loaded option chain."; "Legs with the same offset must resolve to the same strike."; "Distinct template offsets must resolve to distinct, ordered strikes." |
| Buttons | `:320-347` | "Cancel"; "Add Strategy" (green), or "Validating..." while busy |

EditLegDialog (`EditLegDialog.tsx`, `max-w-md`):

| Item | Source | Exact text |
| --- | --- | --- |
| Title, body | `:232-236` | "Edit Position"; "Update expiry, strike, side, quantity, entry price, or mark the leg closed with an exit price." |
| Fields | `:240-445` | Expiry select, helper "Select Expiry". Strike select, placeholder "Strike", helper "Strike" + moneyness tag. CE/PE, helper "Option Type". "Buy" / "Sell" choice (emerald and rose text). "Lot Qty" stepper. Entry price: helper "Modify Option Entry Price" or "Modify Futures Entry Price"; "Resolving listed contract…" while resolving. Exit price (aria "Exit price", placeholder "0"): helper "Enter Exit Price", and "— leg will be marked as closed" once filled. |
| Validation | `lib/strategyContracts.ts:111-116`; `:124`, `:131` | "Enter a price", "Enter a finite price", "Price must be zero or greater"; "Contract is not listed for this selection", "Unable to resolve this contract". The contract line shows the symbol in mono. |
| Buttons | `:455-480` | Ghost "Close"; primary "Modify"; red trash, aria "Delete position" |

SaveStrategyDialog (`SaveStrategyDialog.tsx`, `max-w-md`):

| Item | Source | Exact text |
| --- | --- | --- |
| Title, body | `:99-102` | "Save Strategy" or "Update Strategy"; "Store this strategy in one of your two watchlists so you can revisit or replay it later." |
| Name | `:107-117` | "Strategy Name", placeholder "e.g. NIFTY Bull Call Spread", autofocus, Enter submits; default "" (or the loaded name) |
| Watchlist | `:122-150`, `:35-47` | "Save to watchlist": cards "MyTrades" / "Live or intended-live positions" and "Simulation" / "Paper / what-if scenarios". Default MyTrades, or the loaded entry's (`StrategyBuilder.tsx:2045`). |
| Errors | `:84`, `:91` | "Strategy name is required"; the server message or "Save failed" |
| Buttons | `:158-165` | "Cancel"; "Save", "Update", or "Saving…" while busy |

Clear strategy (`StrategyBuilder.tsx:2050-2075`): title "Clear the current strategy?". Body "Changing the {exchange\|underlying} clears every leg and resets the current scenario so contracts cannot be mixed across strategy identities." Buttons "Cancel" and "Clear strategy".

ExecuteBasketDialog (`components/trading/ExecuteBasketDialog.tsx`, `max-w-2xl`):

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Title | `:266` | Send icon + "Execute Basket Order" |
| Description | `:268-281` | "Strategy" + the computed name in a mono chip (`StrategyBuilder.tsx:517-526`: the saved name, or underlying + template + expiry + "({n}L)", e.g. "BTC Bull Call Spread 26DEC26 (2L)") · "Exchange" + the code (NFO, BFO, MCX, NCO or CRYPTO) |
| Product Type | `:285-313` | Segmented "NRML" \| "MIS"; default NRML; shown for every exchange, CRYPTO included |
| Price Type | `:314-352` | "LIMIT" \| "MKT"; default LIMIT |
| Columns | `:358-364` | Use (centre, checkbox) \| Symbol \| Lots (right, number input) \| Price (right, input; placeholder "MKT" or "0.00"; disabled for MKT; snapped to tick) |
| Symbol cell | `:396-455` | "B"/"S" chip (emerald-700 or rose-700); "CE"/"PE" chip (emerald-700 or rose-700) or "FUT" (sky-700); the symbol in mono; "Lot size: {n} · Qty: {n}"; after sending, "#{orderid}" or the message, or "Failed" |
| Row error | `:500-502` | "{symbol}: price is outside the supported tick range" |
| Empty | `:367-371` | "No active legs in the strategy." |
| Footer | `:511-523` | "{n} of {m} legs selected"; "Cancel" (becomes "Close" after sending); "Execute ({n})", or "Placing…" while sending |

#### o. Toasts (all without a category)

| Text | Kind | Source |
| --- | --- | --- |
| "Failed to fetch expiries" (or the server's sentence for a 409/429) | error | `StrategyBuilder.tsx:736` |
| "Option chain not loaded yet" | error | `:1358`, `:1374` |
| "Lot size not detected — load the chain first" | error | `:1370` |
| "Unable to validate option contracts for {expiry}" | error | `:1398` |
| "Received a mismatched option chain for {expiry}" | error | `:1412` |
| "Unable to validate every template contract" (or the server's sentence) | error | `:1423` |
| "A required option contract is not available for this template" | error | `:1437` |
| `Loaded "{name}"` | success | `:1659` |
| The error message or "Failed to load strategy" | error | `:1667` |
| "Add at least one leg before saving" | error | `:1679` |
| "Strategy updated" / "Strategy saved" | success | `:1713` |
| "{symbol}: LIMIT needs a valid price" | error | `ExecuteBasketDialog.tsx:220` |
| The message or "Basket order failed" | error | `:239` |
| "Basket placed: {s}/{n} orders" (dialog closes after 800 ms) | success | `:248` |
| "Basket partial: {s} ok, {f} failed" | error | `:251` |
| "Basket order error: {msg}" | error | `:255` |
| "Full screen is not available in this browser."; "The chart cannot draw {x} candles. Pick another timeframe." | error | `StrategyChartShell.tsx:294`, `:524` |

#### p. States

| State | What shows |
| --- | --- |
| Loading | No skeleton anywhere. The status reads "Refreshing", Refresh spins, and metrics read "—". Manual-leg lines: "Loading expiry strikes…" / "Resolving listed contract…". Margin: "Calculating…". Template dialog: "Validating...". Charts: the busy overlay "Loading". |
| Error | No page-level error state. A chain that fails leaves "Idle" or "Stale" and the payoff placeholder. Errors arrive as toasts (o) and inline field errors (d, n). |
| Empty | Empty canvas (e), "No legs yet" lists, the Library no-match state, the two chart-tab empty sentences, and "No active legs in the strategy." |

#### q. What updates live

| Feed | Source | What it moves |
| --- | --- | --- |
| Option chain stream (`useOptionChainLive`) | `StrategyBuilder.tsx:238-253` | Spot, Futures, ATM IV; leg LTPs; T+0 curve; Total P&L; Greeks; the feed status. OI refreshes every 30 s; the stream pauses while the tab is hidden. |
| Payoff clock | `:1008` | Every 60 s: DTE, the T+0 curve and the Live-to-Stale check |
| P&L tab | `PnLTab.tsx:100-166` | WebSocket LTP; Current flashes up or down |
| Margin | `:1151-1273` | Re-requested 400 ms after any leg change; product NRML, price type LIMIT or MARKET |
| Strategy Chart | `StrategyChartTab.tsx:204-244` | The last candle is built from leg ticks (CandleBuilder). History reloads only on Refresh. |
| Multi Strike OI | `MultiStrikeOITab.tsx:238` | Polls; curves update in place |

### 1.4 Markets

**Crypto applies to this page today.** It is confirmed in the source:
- CRYPTO is in the F&O codes (`hooks/useSupportedExchanges.ts:29`) and so in `strategyBuilderExchanges`, which drops only CDS (`:79-81`).
- The default is CRYPTO when `broker_type` is crypto (`:85-88`). The deltaexchange plugin lists only CRYPTO (`openalgo/broker/deltaexchange/plugin.json`).
- CRYPTO's default underlyings are BTC, ETH, SOL, BNB and XRP (`:16`).
- Currency follows the broker through `makeFormatCurrency(user?.broker)` (`StrategyBuilder.tsx:148`; `lib/utils.ts:28-37`): USD, en-US for deltaexchange.
- The page waits for the crypto underlying reference before the chart tabs (`:1327-1329`).
- The backend prices CRYPTO options against the perpetual, so BTC uses BTCUSDFUT (`openalgo/services/option_chain_service.py:439-457`, error "No perpetual futures found for {base} on {exchange}"), and the strategy chart and reference services handle `CRYPTO_EXCHANGES`.

So the Builder gets a "Crypto broker" row of three boards.

What changes on the crypto row, following WORDS-BY-MARKET.md:

| Concern | Indian row | Crypto row | Status |
| --- | --- | --- | --- |
| Exchange select | NFO, BFO, MCX, NCO; default NFO | CRYPTO only | Source |
| Underlyings | NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY... | BTC, ETH, SOL, BNB, XRP | Source |
| "Spot" figure | the index or stock price | the perpetual's price (BTCUSDFUT 98,412.50). Keep the word "Spot" (source). | Source |
| Currency | INR caption on hero money | USD caption on hero money | Spec 7.1 |
| Digit grouping | Indian (1,00,000) on figures and axis ticks | International (100,000), on axis ticks too. Today `formatIndian` in `SymbolHeader.tsx:259-284`, `PayoffChart.tsx:273`, `:399` (`PLOTLY_INDIAN_LOCALE`), `GreeksTab.tsx:60-68`, and en-IN in the chart readouts (`StrategyChartTab.tsx:106`, `MultiStrikeOITab.tsx:324`, `:391`) group the Indian way on CRYPTO. | Approved finding 3 |
| Big numbers (OI) | L, Cr | K, M, B. Today `formatOI` uses Cr, L and K everywhere (`MultiStrikeOITab.tsx:63`). | Approved finding 2 |
| Product Type in the basket dialog | NRML \| MIS segmented (codes; the plain-word labels of finding 4 belong to the order ticket) | Hidden; the dialog keeps sending NRML. Today the dialog shows NRML \| MIS on CRYPTO (`ExecuteBasketDialog.tsx:285-313`). | Approved finding 4 says "no Product picker on crypto symbols"; applying it to the basket dialog is an extension the owner should confirm (open question 3) |
| Quantity words "Lot Qty", "Lot Size", "Lots", "Lot size: 1 · Qty: 1" | as source | Draw the source words. "Contracts" is the crypto word in the glossary, but only the order ticket is Approved. | Source; proposal in open question 4 |
| Lot size | 75 (NIFTY) | 1. Derivatives are whole contracts; the lot is `min_order_size` (`openalgo/broker/deltaexchange/database/master_contract_db.py:463-468`). | Source (docs) |
| Time zone on the strategy chart tooltip | IST | The instrument's zone slot (UTC). Today IST is hard-coded (`StrategyChartShell.tsx:127-136`). | Spec 7.1 |
| Perpetual expiry | n/a | "Perpetual" wherever an expiry would show for a perpetual leg. The manual Futures segment lists dated futures expiries only, so this only shows if a perpetual leg reaches the list. | Approved finding 5 |
| Currency glyph | ₹ hard-coded in `ManualLegBuilder.tsx:341`, `:603` and `TemplateDialog.tsx:251` | The same lines print ₹ on CRYPTO today; v3 draws no glyph on either row | Spec 7.1 |

Nothing from the planned global architecture is drawn: no time in force, no Post only or Reduce only, no margin mode, no leverage, no funding.

### 1.5 Today's layout and what is wrong for a trader

Stacking order, top to bottom, inside the 1248 column (estimates from the classes, not measured in a browser):

1. **Header** (about 84): eyebrow, h1, description.
2. **Symbol header** (about 116). The selectors are one column below `sm` and a 92/168/128 row from `sm` (`SymbolHeader.tsx:128`). Metrics are 2, 3 or 5 columns (`:255`).
3. **Library card** (about 330 at 1440). A 6-column tile gallery from `xl`, so Bullish is 2 rows of tiles and Neutral is 4.
4. **Add a Position card** (about 150).
5. **The working grid** `grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)]` (`StrategyBuilder.tsx:1837`):
   - Positions on the left at 360.
   - Tabs on the right, with the 440 payoff chart, its summary and its table (about 330).
   - Then the What-If card (about 260) under the tabs.

At 1440 x 900, everything the trader works with is under the fold. The navbar, page padding, header, symbol header, library and leg builder take about 840 px, so the tab bar starts near the fold. The payoff chart, the legs, the metrics, Save and Execute are all below it. Picking a template and seeing its payoff costs a scroll of about one screen. Moving a What-If slider while watching the curve is impossible, because the sliders sit about 900 px below the chart's top.

What else is wrong for a trader:
- **Width.** The 96 px margins each side are wasted, and the chart column is 868 at 1440.
- **The library.** It is the largest block on the page but the least used once legs exist, and it stays at the top.
- **Before the first leg.** The empty canvas pushes even the Positions panel out of the DOM, so the first-run screen is a large decorative card.
- **Greeks.** Net Greeks live only in the Greeks tab, so the trader cannot see payoff and Greeks together, which the owner asked for.
- **Hover-only actions.** Leg edit and delete appear only on hover, so touch users cannot see them.
- **Colour.** The side chips, the Add button, CE/PE chips and P&L share green and red. A "Sell" chip and a loss look the same.
- **Phone.** Selectors stack into three rows. The 38 tiles are a 2-column gallery about 1,900 px tall. The leg builder's fields stack. The payoff sits about two screens down. The feed status is hidden below `sm`.
- **Tablet.** Below `lg` (1024) the working grid is one column, so a 768 portrait tablet scrolls past Positions to reach the chart.

### 1.6 Proposed v3 layout

#### Desktop 1440 x 900 (rail expanded, body 1200 x 824)

```
y (screen)
48   ┌ Page band 40 ─ description (14 text2) · [NIFTY Long Iron Condor 29DEC26] (accent soft Tag, only when loaded) ─────────┐
88   ├ Symbol band 72 ─ ANALYZING │NFO ▾│NIFTY ▾│29DEC26 ▾│ Spot │ Futures +68.55 │ ATM IV │ DTE days to expiry │ Lot Size │ ● Live [Refresh] ┤
160  ├ Library 288 ───────────┬ Analysis 576 (flex) ──────────────────────────┬ Positions 336 ───────────────────┤
     │ Strategy Library   38 │ Payoff  Greeks  P&L  Strategy Chart  Multi   [Portfolio] │ Positions  4/4 active   Reset │
200  │ [Search strategy...]  │ ┌ NIFTY — 29DEC26 ─────────────────────────┐   │ ☑ Select all (4)                  │
     │ [Bullish 9|Bearish 9|Neutral 20]│ │ At Expiry ─  T+0 - -   -2σ -1σ ● +1σ +2σ│   │ 1 ☑ [B] 1× 25800PE OTM4   82.10 ✎ 🗑│
     │ ⌒ Long Call      1 leg│ │   payoff plot 576 x 440                  │   │ 2 ☑ [S] 1× 25900PE OTM2  110.25 ✎ 🗑│
     │ ⌒ Short Put      1 leg│ │                                          │   │ 3 ☑ [S] 1× 26100CE OTM2  121.60 ✎ 🗑│
     │ ...  (about 8 rows,   │ │                                          │   │ 4 ☑ [B] 1× 26200CE OTM4   82.35 ✎ 🗑│
     │  list scrolls)        │ └──────────────────────────────────────────┘   │ POSITIONAL GREEKS                 │
640  ├ Add a Position  LTP 184.35│ Scenario spot 26,012.45. At Expiry 5,055.00 and T+0 -37.50.│ Delta -0.75 │ Theta 138.75     │
     │ Segment   │ Expiry    │ Maximum profit │ Maximum loss │ Breakevens   │ Gamma -0.015000 │ Vega -225.00    │
     │ Strike ATM│ Type CE|PE│ 5,055.00       │ -2,445.00    │ 25,832.60 ...│ Max Profit │ Max Loss            │
     │ Side B|S  │ Lot Qty ± │ 4 of 9 representative points shown... (scrolls)│ Prob. of Profit │ Risk : Reward   │
744  │ [Add Buy  +1x]        ├ What-If Simulator  Stress-test...     Reset ──┤ Total P&L │ Net Credit          │
     │ NIFTY29DEC2626000CE   │ Spot Price      │ Implied Volatility │ Days Forward│ Est. Premium │ Margin Req.     │
     │                       │ ──●──  0.0%     │ ──●──  0%          │ ●──── +0d   │ Breakevens 25,832.60 26,167.40 │
872  └───────────────────────┴───────────────────────────────────────────────┴ [Save Strategy] [Execute] ───────┘
```

Vertical budget in body pixels:
- page band 40
- symbol band 72
- workspace 712
  - Analysis column: tab band 40, then a scrolling tab panel of 540 (chart 440, summary 92, then the disclosure and table, which scroll inside), then What-If 132 pinned at the bottom.
  - Library column: Library 400 (header 40, search and direction 88, list 272), then Add a Position 312.
  - Positions column: header 40, select all 32, legs up to 6 rows of 44 (264), Positional Greeks 92, metrics 128, Breakevens 40, then the action band 56 pinned at the bottom.

Widths: 288 + 576 + 336 with shared hairlines. With the rail collapsed, the analysis column takes the extra 184 (760 wide). In Analyzer the 4px tape comes out of the What-If strip (128).

| Area | Registry components | Drawn locally | Why |
| --- | --- | --- | --- |
| Frame | BooksShell (Ca6A) `current: 'tools'`, title "Strategy Builder", broker `zerodha` or `deltaexchange`, initial `T`, fold 900 | Breadcrumb "Tools" if Ca6A is not extended | Broker and initial must be right on both rows (0.2) |
| Page band (40) | Tag (CaT) tone accent, variant soft, `mono: false` for the loaded name | The band: 14 text2 description, bottom hairline | PageHeader (Ca2S) is 24 over 14, and its compact form repeats the title the top bar already carries. 40 is the least that keeps the description. |
| Symbol band (72) | SelectTrigger (Ca1G) size 32 ×3 (Exchange; Underlying `mono`; Expiry `mono`), Menu (Ca1H) for open lists, Stat (Ca26) size `md` ×5 tiled on hairlines, Button (CaS) `secondary` 28 iconName `refresh-cw` "Refresh" | The three triggers joined into one group with shared hairlines. "Analyzing" micro label (text3). The status dot and word. DTE's "days to expiry" inline after the value (text3 12), because Stat has no inline caption. | One row holds both the "what am I analysing" choices and the facts that drive the payoff. Status and Refresh are visible at every width (today they are hidden below `sm`). Futures basis goes in Stat `delta` ("+68.55"). Values are mono 18. Futures loses its green and ATM IV its amber: they are facts, not P&L. |
| Strategy Library | SectionPanel (Ca29) title "Strategy Library", meta "38 templates · click to configure", header 40; Input (Ca1E) `search` 32 placeholder "Search strategy..."; Segmented (Ca1I) options "Bullish 9", "Bearish 9", "Neutral 20", `mono: false`, stretch, 28; Tag (CaT) warning soft "Illustrative"; Tag neutral mono "2 legs" | Template rows of 32: a 40 x 16 mini payoff glyph (text2 line, dashed text3 zero line), name 14, tags right. No-match state: 14 text2 sentence + Button `link` "Clear search". | A compact list shows about 8 templates in 272 px where today's gallery needs 330 px for 9. Clicking a row opens TemplateDialog as today. The direction dots go, because the word and count carry them. |
| Add a Position | SectionPanel title "Add a Position", actions slot "LTP 184.35" (mono, no glyph); Field (Ca1O) `micro` ×6; Segmented "Options \| Futures", "CE \| PE", "Buy \| Sell" (`mono: false` for words, `true` for CE/PE); SelectTrigger for Expiry and Strike (Strike's moneyness Tag in Field `aside`); Input (Ca1E) `number` `stepper` for Lot Qty; Button `buy` or `sell` 32 stretch "Add Buy" / "Add Sell"; Spinner (CaZ) | Sub line "Build legs manually with custom strike, expiry and side" (12 text3) under the header; the "+1x" chip drawn in the button label; the resolved symbol line (mono 12 text2) | Two columns of three fields fit 264 px. Buy and Sell use the side hues, so the button colour now means the side and nothing else. |
| Analysis tabs | Tabs (Ca1J) size 40, `stretch: false`, items "Payoff", "Greeks", "P&L", "Strategy Chart", "Multi Strike OI"; Button `secondary` 28 iconName `briefcase` "Portfolio" at the right | none | Tab icons dropped so the five labels and Portfolio fit 576. Portfolio stays beside the tabs, where 2.0.0.5 placed it. |
| Payoff plot | Popover (Ca16) + KeyValueList (Ca27) density 28 for the hover card ("Underlying:", "Chg. from Scenario:", "P&L:") | The plot itself, 576 x 440. Profit fill `profit` at 12%, loss fill `loss` at 12%. "At Expiry" solid `text` 2px. "T+0" dashed `accent` 1.5px. Zero line `lineStrong`. ±2σ band `raised`, ±1σ band `pressed`. Spot: dotted `text3` with a mono label on a raised tag ("26,012.45"). σ labels 12 text3. Axis titles "Underlying Price", "Profit / Loss" 12 text2. Ticks mono 12. Watermark "openalgo.in" text3 at low opacity. Legend top left: "At Expiry", "T+0". Title "NIFTY — 29DEC26" 12 text2 top left. | No registry chart draws price on x against P&L on y. The source's orange and blue lines would read as sell and buy in v3, so the lines become ink and accent. |
| Payoff summary | StatStrip (Ca30) size `md`, padding 12, three items "Maximum profit", "Maximum loss", "Breakevens" (tone profit, loss, text) | The scenario sentence (12 text2, figures mono in text) | Keeps the polite live region's sentence verbatim. Figures are signed and coloured only where they are money. |
| Representative table | DataTable (Ca2Z) density 28, columns "Underlying", "At Expiry", "T+0" right aligned | Disclosure line (12 text3) | Kept visible (test), below the summary in the panel's own scroll |
| Greeks tab | DataTable density 32. Columns in the source order; Position left, figures right aligned. Totals footer "Positional Greeks". Checkbox (Ca1L) "Decimal values", "Currency values", and the note "Signed position quantity" in a 36 footer band | none | Right-aligned figures; IV gets no % sign (source) |
| P&L tab | SectionPanel title "Live P&L", meta "4 open · 0 closed", feed StatusPill (CaV) `plate` ("Streaming" working tone, "Paused" off, "Polling" unknown, "Connecting" working); DataTable density 32 with Tag `buy`/`sell` solid "B"/"S", signed P&L, footer "Total P&L" | Price flash: a 300 ms `raised` ground behind the changed cell (no green or red flash) | The flash is a tick cue, not money, so it uses no profit or loss colour |
| Strategy Chart tab | ChartCanvas (Ca1) kind `line`, DrawingRail (Ca3V), ChartContextMenu (Ca3D) target `chart` drawn **without trade rows**, IndicatorPickerDialog (Ca3S), ChartSettingsDialog (Ca4I), Tooltip (Ca12); toolbar of SelectTrigger 28 (Interval), Button `ghost` 28 "Indicators" + CountPill (CaW), "Refresh", IconButton (Ca1D) "Chart settings", "Full screen"; InlineAlert (Ca14) `info` for the two notices | The readout ("Spot", "Entry Credit", "Current") as mono 12 on the toolbar; the hover card "Strategy (Credit)" with date and time and a zone slot (IST, or UTC on crypto) | The pane fills the 540 panel instead of a fixed 560 |
| Multi Strike OI tab | ChartCanvas (Ca1) line, InlineAlert for notices, legend toggles as Checkbox rows | Leg series colours: the theme's info, warning, profit, loss, buy, sell, accent and text2 hues in that order, instead of the hex palette `#a855f7`... | Every colour comes from the theme map (spec) |
| What-If | SectionPanel title "What-If Simulator", meta "Stress-test the strategy across spot, IV and time", actions Button `ghost` 24 iconName `rotate-ccw` "Reset" (disabled until moved); Slider (Ca1N) ×3 (value 50 for the centred zero; `disabled` for time with nothing left) | Each cell: label 14/500, sublabel 12 text3, value mono 14 right; ends and centre "0" 12 text3 under the track | Pinned under the chart, so the trader can drag and watch in one glance |
| Positions | SectionPanel title "Positions", meta "4/4 active" or "No legs added yet", actions Button `ghost` 24 "Reset"; Checkbox (Ca1L) "Select all" + CountPill; Tag `buy`/`sell` solid "B"/"S" as a 24 button; Tag warning soft "ATM", neutral soft "ITM2"/"OTM2"; IconButton 24 `pencil` ("Edit position") and `trash-2` danger ("Remove position") always visible | Leg row 44: index 12 mono text3, checkbox, side tag, "1× 25800PE" mono 14/500 + moneyness, expiry 12 text3 under, entry price mono right. A closed row shows the realised P&L as SignedValue (Ca1W) 12 instead of the price, with the leg text struck through in text3. | Actions visible for touch. Side hues used only for sides. |
| Positional Greeks (new placement) | KeyValueList (Ca27) columns 2, density 32: "Delta", "Theta", "Gamma", "Vega" under a micro heading "Positional Greeks" | none | The owner wants Greeks on the same screen as the payoff. These are the same four totals as the Greeks tab's "Positional Greeks" row. **Departure:** a second place for existing figures; must not reuse the `net-*` test ids. Owner to approve (section 4). |
| Metrics | KeyValueList (Ca27) columns 2, density 32: Max Profit (profit), Max Loss (loss), Prob. of Profit, Risk : Reward, Total P&L (auto), Net Credit (auto), Est. Premium, Margin Req. ("Calculating…" with Spinner) | none | Same order as the source |
| Breakevens | Tag (CaT) neutral mono per price | Micro label row | |
| Actions | Button `secondary` 36 "Save Strategy" / "Update Strategy" iconName `save`; Button `primary` 36 "Execute" iconName `send` | Action band 56 pinned to the panel foot | Execute is the page's one primary, at the end of the reading path |
| Empty canvas | EmptyState (Ca17) icon `line-chart`, title "Your canvas awaits", helper as source; Tag neutral soft ×3 "Payoff diagrams", "Greeks & IV", "What-if sims" | The tags row under the EmptyState | Spans the analysis and Positions columns while there are no legs (the source renders neither). Blobs and floating icons go. The helper says "above"; see section 4. |

#### Tablet landscape 1024 x 768 (body 968 x 692)

```
0    Page band 40: description · loaded Tag
40   Selectors band 48: ANALYZING │NFO│NIFTY│29DEC26│ ................. ● Live [Refresh]
88   Metrics band 48: Spot │ Futures +68.55 │ ATM IV │ DTE │ Lot Size   (label and value on one line)
136  ┌ Left 320 ─────────────────────┬ Analysis 648 ──────────────────────────────┐
     │ [Positions|Strategy Library|Add a Position] (Segmented 28, CSS-only switch) │ Tabs 40 + Portfolio        │
     │ Positions panel (as desktop,   │ Payoff plot 648 x 330                       │
     │  without Positional Greeks)    │ Summary 64 (Max profit · Max loss · Breakevens; scenario line) │
     │ ... Save Strategy │ Execute    │ What-If 120 (three sliders across)          │
692  └────────────────────────────────┴─────────────────────────────────────────────┘
```

- **Left column switch.** The left column switch is a layout switch, not app state. All three panels stay mounted and the switch only shows one with CSS (0.3 rule 2). Its labels are the panels' own titles. It opens on "Positions" when legs exist and on "Strategy Library" when none (Positions is not rendered then).
- **Greeks.** Net Greeks are in the Greeks tab, one tap away.
- **Metrics band.** The metrics use Stat `md` with the label left of the value, so the band is 48. This is drawn locally if Stat cannot place the label inline.
- **Positions vertical budget.** 516 px: header 40, select 32, 4 legs 176, metrics 128, breakevens 40, actions 56. Legs past 4 scroll inside the list.

#### Tablet portrait 768 x 1024 (body 712 x 948)

Bands, top to bottom:
- Page band 40.
- Selectors band 48.
- Metrics band 56 (five cells of 142).
- Positions band 264: two columns, the legs list (392) on the left, and the metrics, Breakevens, Save Strategy and Execute (320) on the right.
- Tabs 40 + payoff 300 + summary 64.
- What-If 132.

That adds up to 944. Strategy Library and Add a Position follow below the fold, in that order.

#### Phone 390 x 844 (body 390 x 644)

With legs:

```
0    Selectors 56: [NFO ▾][NIFTY ▾][29DEC26 ▾] (44 high; 80 / 148 / 122)
56   Metrics 88 (3 x 2 cells of 44): Spot · Futures · ATM IV / DTE · Lot Size · ● Live [⟳ 44]
144  Tabs 44 (scroll): Payoff Greeks P&L Strategy Chart Multi Strike OI      (Portfolio moves to the end of the tab row as a 44 button)
188  Payoff plot 390 x 260
448  Summary 56: Maximum profit │ Maximum loss │ Breakevens
504  Positions header 44: Positions  4/4 active   Reset
588  Action bar 56 pinned above the bottom bar: [Save Strategy] [Execute]
     ── below the fold ── legs (rows 56, actions 44), Positional Greeks, metrics, Breakevens,
     description line, What-If (sliders stacked, 72 each), Strategy Library (list rows 44), Add a Position,
     representative table
```

- **With no legs**, the order is: selectors, metrics, Strategy Library, Add a Position, then the empty canvas. That is today's order, so the empty state's "above" stays true on phone.
- **Implementation note.** The order switch and the pinned action bar are CSS only (`order`, `position: sticky` on an action bar rendered once). Do not render a second Execute, because tests find it by name.
- **Description.** It moves to the end on phone (one line of 12 text2). It is the least useful line on a 390 screen; flagged in section 4.
- **Rows.** List rows use PhoneListRow (Ca52) for legs. Line 1 holds "1× 25800PE" with the side Tag and the price. Line 2 holds the expiry and the moneyness Tag. The actions line holds the edit and delete IconButtons at 44.
- **Dialogs.** All dialogs become bottom sheets at 390, on the same Dialog shell, full width with a 12 radius on the top corners. ExecuteBasketDialog's rows become two lines (symbol line; Lots and Price inputs 44).

#### Dialog boards

| Dialog | Registry | Width |
| --- | --- | --- |
| TemplateDialog | Dialog (Ca15) title = template name; body: description 14 text2, leg rows (Tag signed "+1x" `buy`/`sell` soft, SelectTrigger 28 mono strike, Tag CE/PE neutral mono, moneyness Tag, price mono right); Field "Expiry", Field "Lot Qty" with stepper; InlineAlert (Ca14) `loss` for the validation sentence; footer Button `ghost` "Cancel", `primary` "Add Strategy" (state `loading` "Validating...") | 448 |
| EditLegDialog | Dialog title "Edit Position"; Fields with the source helper lines as `hint`; Segmented "Buy \| Sell" in side hues as a selection (Radio Ca1M if the source keeps radios); Input number with stepper for "Lot Qty"; Input number for entry and exit (exit `error` state on validation); footer IconButton danger `trash-2` ("Delete position") at left, Button `ghost` "Close", `primary` "Modify" | 448 |
| SaveStrategyDialog | Dialog title "Save Strategy"; Field "Strategy Name" (Input text, placeholder as source); "Save to watchlist" as two Radio (Ca1M) cards with title and description; error line; footer "Cancel", `primary` "Save" | 448 |
| Clear the current strategy? | Dialog `closable: false`; body 14 text2; footer "Cancel", `danger` "Clear strategy" | 400 |
| ExecuteBasketDialog | Dialog title "Execute Basket Order" (Icon `send`); description row with Tag mono name and the exchange code; Segmented "NRML \| MIS" (hidden on CRYPTO, finding 4) and "LIMIT \| MKT"; DataTable density 36: Use (Checkbox), Symbol (Tag `buy`/`sell` solid "B"/"S", Tag neutral mono "CE"/"PE"/"FUT", symbol mono, "Lot size: 75 · Qty: 75" 12 text3; result "#{orderid}" text2 or the message in loss), Lots (Input number 64), Price (Input number 96, placeholder "MKT"/"0.00", `error` with the tick sentence); footer "4 of 4 legs selected" at left, "Cancel", `primary` "Execute (4)" | 672 |

### 1.7 Sample data

The session follows spec 7: 17 Dec 2026, 14:35 IST, broker `zerodha`, user "trader" (initial T). The figures below are derived to agree with spec 7. The NIFTY option chain values not given in the spec are invented and plausible (calls fall and puts rise with strike, and the ATM row matches spec 7).

**Indian row, NIFTY, loaded from the portfolio**

Symbol band:
- Selectors: Exchange NFO; Underlying NIFTY; Expiry 29DEC26. The list is 22DEC26, 29DEC26, 26JAN27; the trader picked 29DEC26.
- Metrics: Spot 26,012.45; Futures 26,081.00 (+68.55); ATM IV 11.84%; DTE 12 ("days to expiry"); Lot Size 75.
- Status: Live.

Chain values used (LTP):

| Strike | CE | PE |
| --- | --- | --- |
| 25,800 | 318.40 | 75.40 |
| 25,900 | 244.60 | 101.45 |
| 26,000 (ATM) | 184.35 | 141.20 |
| 26,100 | 133.45 | 190.30 |
| 26,200 | 91.60 | 248.45 |

The loaded strategy is "NIFTY Long Iron Condor 29DEC26" (MyTrades). The page band carries its Tag, and the Save button reads "Update Strategy".

Positions, "4/4 active":

| # | Side | Leg | Moneyness | Expiry | Entry | Current | P&L |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | B | 1× 25800PE | OTM4 | 29DEC26 | 82.10 | 75.40 | -502.50 |
| 2 | S | 1× 25900PE | OTM2 | 29DEC26 | 110.25 | 101.45 | +660.00 |
| 3 | S | 1× 26100CE | OTM2 | 29DEC26 | 121.60 | 133.45 | -888.75 |
| 4 | B | 1× 26200CE | OTM4 | 29DEC26 | 82.35 | 91.60 | +693.75 |

Metrics:

| Metric | Value |
| --- | --- |
| Max Profit | 5,055.00 |
| Max Loss | -2,445.00 |
| Prob. of Profit | 23.74% |
| Risk : Reward | 1 : 2.07 |
| Total P&L | -37.50 (INR) |
| Net Credit | +5,055.00 |
| Est. Premium | 29,722.50 |
| Margin Req. | 32,418.60 |
| Breakevens | 25,832.60, 26,167.40 |

Positional Greeks: Delta -0.75, Theta 138.75, Gamma -0.015000, Vega -225.00.

Payoff panel:
- Title: "NIFTY — 29DEC26".
- Scenario line: "Scenario spot 26,012.45. At Expiry 5,055.00 and T+0 -37.50."
- Summary: Maximum profit 5,055.00; Maximum loss -2,445.00; Breakevens 25,832.60, 26,167.40.
- Disclosure: "7 of 9 representative points shown; the interactive chart retains the full sampled payoff."

Representative table:

| Underlying | At Expiry | T+0 |
| --- | --- | --- |
| 25,600.00 | -2,445.00 | -1,912.40 |
| 25,800.00 | -2,445.00 | -1,186.15 |
| 25,900.00 | +5,055.00 | -420.30 |
| 26,012.45 | +5,055.00 | -37.50 |
| 26,100.00 | +5,055.00 | -310.85 |
| 26,200.00 | -2,445.00 | -1,040.20 |
| 26,400.00 | -2,445.00 | -1,820.75 |

Greeks tab ("Decimal values" checked):

| Position | IV | Delta (underlying units) | Theta (position currency per day) | Gamma (delta units / price point) | Vega (position currency per 1% IV) |
| --- | --- | --- | --- | --- | --- |
| +1x 29DEC26 25800PE | 12.62 | -19.50 | -555.00 | 0.033750 | 1,207.50 |
| -1x 29DEC26 25900PE | 12.18 | 27.00 | 626.25 | -0.042000 | -1,335.00 |
| -1x 29DEC26 26100CE | 11.52 | -30.75 | 637.50 | -0.043500 | -1,365.00 |
| +1x 29DEC26 26200CE | 11.31 | 22.50 | -570.00 | 0.036750 | 1,267.50 |
| Positional Greeks | | -0.75 | 138.75 | -0.015000 | -225.00 |

The P&L tab shows "Live P&L", "Streaming", "4 open · 0 closed". Its rows are as in the Positions table above (Lots 1; Exit "--"), and the Total P&L is -37.50.

What-If, at rest:
- Spot "0.0%" (ends "-10.0%", "+10.0%").
- IV "0%" (ends "-50%", "+50%").
- Days Forward "+0d" (ends "+0d", "+12d 1h").
- Reset disabled.

Strategy Chart:
- Symbol "NIFTY PREMIUM", 5m.
- Readout: "Spot 26,012.45", "Entry Credit 67.40", "Current 67.90".
- Legend: "Strategy" on, "NIFTY" off.

Multi Strike OI:
- Legs "NIFTY 29 DEC 25800 PUT", "NIFTY 29 DEC 25900 PUT", "NIFTY 29 DEC 26100 CALL", "NIFTY 29 DEC 26200 CALL".
- Last OI: 48.62L, 61.30L, 72.15L, 55.84L.
- Readout "Spot 26,012.45", "Legs 4".

Execute Basket Order:
- Strategy "NIFTY Long Iron Condor 29DEC26", Exchange NFO.
- NRML, LIMIT.
- Rows (B or S, PE or CE, symbol, "Lot size: 75 · Qty: 75", Lots 1, price):

| Side | Type | Symbol | Price |
| --- | --- | --- | --- |
| B | PE | NIFTY29DEC2625800PE | 82.10 |
| S | PE | NIFTY29DEC2625900PE | 110.25 |
| S | CE | NIFTY29DEC2626100CE | 121.60 |
| B | CE | NIFTY29DEC2626200CE | 82.35 |

- Footer "4 of 4 legs selected", "Execute (4)".

Manual leg builder at rest:
- Options, Expiry 29DEC26, Strike 26,000 "ATM", CE, Buy, Lot Qty 1.
- "Add Buy" "+1x".
- Footer "NIFTY29DEC2626000CE"; LTP 184.35.

Template dialog sample:
- Title "Long Iron Condor", body "Bull put spread + bear call spread. Defined-risk range play.", Expiry 29DEC26, Lot Qty 1.
- Legs: "+1x" 25800 PE OTM4 75.40; "-1x" 25900 PE OTM2 101.45; "-1x" 26100 CE OTM2 133.45; "+1x" 26200 CE OTM4 91.60.

**Crypto row, BTC, built fresh from a template**

Spec 7.1 values; broker `deltaexchange`, currency USD.

Symbol band:
- Selectors: Exchange CRYPTO (the only option); Underlying BTC (list BTC, ETH, SOL, BNB, XRP); Expiry 26DEC26 (list 18DEC26, 19DEC26, 26DEC26, 29JAN27).
- Metrics: Spot 98,412.50 (the perpetual BTCUSDFUT); Futures 98,436.00 (+23.50); ATM IV 15.84%; DTE 9; Lot Size 1.
- Status: Live.
- ATM 98,000. Strike step 1,000.

ATM IV is derived so that the spec's fixed BTC26DEC2698000CE price of 1,184.00 holds; it is lower than a real BTC IV would be.

Template: Bull Call Spread. The strategy name is "BTC Bull Call Spread 26DEC26 (2L)". No loaded Tag; the button reads "Save Strategy".

Positions, "2/2 active":
1. B 1× 98000CE ATM, 26DEC26, 1,184.00.
2. S 1× 100000CE OTM2, 26DEC26, 392.50.

Metrics:

| Metric | Value |
| --- | --- |
| Max Profit | 1,208.50 |
| Max Loss | -791.50 |
| Prob. of Profit | 44.24% |
| Risk : Reward | 1 : 1.53 |
| Total P&L | 0.00 (USD); a real zero, not `--` |
| Net Credit | -791.50 |
| Est. Premium | 1,576.50 |
| Margin Req. | 791.50 |
| Breakevens | 98,791.50 |

Positional Greeks: Delta 0.31, Theta -8.50, Gamma 0.000026, Vega 9.71.

Greeks tab rows:

| Position | IV | Delta | Theta | Gamma | Vega |
| --- | --- | --- | --- | --- | --- |
| +1x 26DEC26 98000CE | 15.90 | 0.58 | -53.30 | 0.000160 | 60.54 |
| -1x 26DEC26 100000CE | 15.62 | -0.27 | 44.80 | -0.000134 | -50.83 |

Payoff panel:
- Title: "BTC — 26DEC26".
- Scenario line: "Scenario spot 98,412.50. At Expiry -379.00 and T+0 0.00."
- Axis ticks in international grouping (96,000 ... 100,000 ... 102,000).

Strategy Chart:
- Symbol "BTC PREMIUM".
- Readout: "Spot 98,412.50", "Entry Debit 791.50", "Current 791.50".
- Tooltip time with zone slot "UTC".

Multi Strike OI:
- Legs "BTC 26 DEC 98000 CALL", "BTC 26 DEC 100000 CALL".
- OI 12.48K, 9.36K (K, not L).

Execute Basket Order:
- Strategy "BTC Bull Call Spread 26DEC26 (2L)", Exchange CRYPTO.
- No Product Type; LIMIT.
- Rows (each "Lot size: 1 · Qty: 1", Lots 1):
  - B CE BTC26DEC2698000CE, 1,184.00.
  - S CE BTC26DEC26100000CE, 392.50.
- Footer "2 of 2 legs selected", "Execute (2)".

---

## 2. /strategybuilder/portfolio (`pages/StrategyPortfolio.tsx`)

### 2.1 Who comes here and what for

The trader who saves strategies from the Builder comes here to see them all in one place. The docs call it "Saved strategies across MyTrades and Simulation watchlists" (`analytics-and-options-tools.md:51`). They:
- switch between the two watchlists;
- read each strategy's live P&L and the watchlist's cumulative P&L;
- expand a strategy to check every leg against its current price;
- open one back in the Builder ("View");
- delete the ones they no longer need.

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Back; the description and feed status; MyTrades and Simulation tabs with counts; Cumulative P&L; every strategy row (name, underlying, exchange, updated, legs, status, P&L, View, Delete); the first expanded strategy's legs | Further expanded strategies (the table scrolls) |
| 1024 x 768 | The same, with the strategy row's Updated and Legs text merged into one 12 text3 line under the name | Further rows |
| 390 x 844 | Back, tabs, Cumulative P&L; about 5 strategy rows (two-line rows) with P&L and status | Expanded legs (open in place, push rows down); Expand All / Collapse All in the band |

### 2.3 Inventory

| Item | Source | Exact text and behaviour |
| --- | --- | --- |
| Back | `:442-450` | Ghost "Back" with ArrowLeft; to /strategybuilder |
| Title | `:453` | h1 "Strategy Portfolio" |
| Feed chip | `:455-480`, `:343` | "Live", "Paused", "Polling" or "Connecting" (from the market-data hook) |
| Description | `:483` | "Saved strategies across your two watchlists." |
| Tabs | `:489-503`, `:420-436` | "MyTrades" (Briefcase icon) and "Simulation" (FlaskConical icon), each with a count; default MyTrades (`:208`); grid `max-w-md` |
| Loading | `:509-514` | "Loading…" (centred) |
| Empty | `:515-522` | "No strategies in {MyTrades\|Simulation} yet." and outline "Open Strategy Builder" |
| Cumulative bar | `:524-546` | "Cumulative P&L · {label}" and the total: sign + "₹" + en-IN grouping, no decimals; green, red or muted |
| Count bar | `:549-572` | "{n} strategy" / "{n} strategies"; link buttons "Expand All", "Collapse All" (uppercase, primary colour) |
| Row (button role) | `:586-691` | Chevron (rotates when open). Name (16/600). Underlying chip (uppercase). Exchange (11 muted). The line "Updated {17 Dec 2026, 09:42 am} · {n} legs · {n} long · {n} short" (long and short only when > 0; `formatDate` en-IN, `:102-115`). Status tag "open", "partial" or "closed" (green, amber, rose; titles "All legs open", "Partially closed — some legs still open", "All legs closed"). P&L ("+₹1,209", no decimals; "—" when unknown). Primary "View" with Play icon (to `/strategybuilder?load={id}`). Ghost rose trash, aria "Delete". Enter or Space toggles the row. |
| Leg table | `:693-800` | Ticker (left: the symbol or `describeLeg`, with the expiry 10 muted below; struck through when closed). Trade Type (left: "BUY"/"SELL" chip, green or rose). Qty (right: "75" + "(1×75)" muted). Entry Price (right: "₹82.10"). Current Price (right: flashing "₹75.40", or "—" when closed). Exit Price (right: "₹{x}" when closed, else "—"). P&L (right: "+₹660", no decimals, by sign; flashes). Status (centre: "Open", "Closed" or "Expired"; the Expired title is "Contract has expired — live quote unavailable"). |
| Delete dialog | `:812-843` | Title "Delete strategy?". Body "This will permanently remove {name} from your portfolio. This action cannot be undone." Buttons "Cancel"; "Delete" (rose), or "Deleting…" while deleting. |
| Toasts | `:381`, `:385` | "Deleted" (success); the message or "Delete failed" (error) |
| Live | `:241-330` | WebSocket LTP for every open, unexpired leg (mapped through `optionExchangeFor`, `:42-47`), seeded once from /multiquotes; expired legs are never quoted (`:85-100`) |
| Errors | `:222-235`; `api/strategy-portfolio.ts` | A failed list read is caught as an empty list (`.catch(() => [])`), so a failure shows the empty state. API messages: "Failed to list portfolio", "Not found", "Delete failed". |

### 2.4 Markets

The portfolio page has no market branch. It never calls `makeFormatCurrency`. It hard-codes ₹ in `:165`, `:190`, `:541`, `:657`, `:756` and `:766`, and groups en-IN (`:190`, `:542`, `:657`). Strategies saved on CRYPTO do arrive here, carrying `exchange: 'CRYPTO'` from the save (`StrategyBuilder.tsx:1701-1705`), and they are quoted normally. But their prices and P&L print with ₹ and Indian grouping, and their USD P&L is summed into the same Cumulative P&L as any INR strategies.

**No crypto row for this route.** The source does not handle crypto here, so by spec 7.1 there are no "Crypto broker" boards. The v3 boards draw figures with no glyph and an `INR` caption on Cumulative P&L, which is already right for a crypto account once the currency comes from the broker. The ₹ lines and the mixed-currency sum are recorded as findings (section 4).

### 2.5 Today's layout and what is wrong for a trader

The layout is one column with no breakpoint classes at all:
- the header row;
- a `max-w-md` tab list;
- two full-width bars (cumulative, count);
- a card per strategy, whose summary row wraps (`flex flex-wrap`, `:598`);
- the expanded 8-column table, with no horizontal scroll wrapper.

At 1440 x 900, after about 300 px of header, tabs and bars, the trader sees about four collapsed cards (each about 90 high). One expanded card pushes the rest below the fold.

What is wrong for a trader:
- The P&L and status sit at the far right of a wrapping row, so they do not line up from card to card and cannot be scanned as a column.
- Every row has a filled primary "View", so the eye has no single target.
- The two status systems use the same green, amber and rose: open, partial and closed for strategies, and Open, Closed and Expired for legs. Closed reads like a loss.
- On a 390 phone the summary row wraps into four lines and the expanded table overflows the page sideways (`:695`, no `overflow-x-auto`).
- A failed load reads "No strategies in MyTrades yet.", which tells the trader their strategies are gone.

### 2.6 Proposed v3 layout

#### Desktop 1440 x 900 (body 1200 x 824)

```
y (screen)
48   ┌ Page band 48: [← Back]  Saved strategies across your two watchlists.  ● Live ───────────────────────────────┐
96   ├ Tabs 40: MyTrades (3)  Simulation (2) ─────────────────────────────────────────────────────────────────────┤
136  ├ Summary 72: CUMULATIVE P&L · MYTRADES  +1,209  INR │ ........................ 3 strategies  [Expand All] [Collapse All] ┤
208  ├ Strategy table, header 36: (▸) Strategy │ Updated │ Legs │ Status │ P&L │ (actions) ───────────────────────────┤
244  │ ▾ NIFTY Long Iron Condor 29DEC26 [NIFTY] [NFO] │ 17 Dec 2026, 09:42 am │ 4 legs · 2 long · 2 short │ ● open │ -38 │ [View] 🗑 │
280  │    Ticker │ Trade Type │ Qty │ Entry Price │ Current Price │ Exit Price │ P&L │ Status   (nested, density 32, inset 48)│
     │    NIFTY29DEC2625800PE 29DEC26 │ BUY │ 75 (1×75) │ 82.10 │ 75.40 │ -- │ -503 │ Open                                   │
     │    ... 3 more legs                                                                                           │
472  │ ▸ BANKNIFTY Short Straddle 29DEC26 ...                                                     ● partial │ -569 │   │
508  │ ▸ NIFTY Bull Call Spread 22DEC26 ...                                                       ● closed │ +1,815 │  │
872  └─────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

| Area | Registry components | Drawn locally | Why |
| --- | --- | --- | --- |
| Frame | BooksShell (Ca6A) `current: 'tools'`, title "Strategy Portfolio", broker `zerodha`, initial `T` | Breadcrumb "Tools" if Ca6A is not extended | As 0.2 |
| Page band 48 | Button (CaS) `ghost` 28 iconName `arrow-left` "Back" | Description 14 text2; the feed tag (outline, dot) as on the books boards: "Live" profit dot, "Paused" warning, "Polling" text3, "Connecting" text3 pulsing | The h1 moves to the top bar; Back stays first, where the eye starts |
| Tabs 40 | Tabs (Ca1J) size 40, `stretch: false`, items "MyTrades" count "3", "Simulation" count "2" | none | Underline tabs with count pills replace the `max-w-md` pill list. The violet and emerald tab icons go. |
| Summary 72 | Stat (Ca26) size `lg`, label "Cumulative P&L · MyTrades", value signed "+1,209", tone auto, caption "INR"; Button `ghost` 28 "Expand All", "Collapse All" | The count "3 strategies" (14 text2) and the band | The one figure this page totals is the hero; the count and the expand controls share its band, saving the second bar |
| Strategy table | DataTable (Ca2Z) density 36. Columns: (chevron, 32, actions kind) \| "Strategy" (flex; name 14/500 + Tag neutral "NIFTY" + Tag neutral mono "NFO") \| "Updated" (176, text2) \| "Legs" (200, text2: "4 legs · 2 long · 2 short") \| "Status" (104, StatusPill: open `working`, partial `unknown`, closed `done`) \| "P&L" (112, signed) \| actions (120: Button `secondary` 28 "View" iconName `play`, IconButton 28 `trash-2` danger "Delete") | Column headers "Strategy", "Updated", "Legs", "Status", "P&L" (the source has no column headers; it lays these out as a row) | One table aligns P&L and status into scannable columns. View becomes secondary because the page has no primary. StatusPill gives each status a dot and a word, not a colour block, so "closed" no longer reads as a loss. |
| Expanded legs | DataTable density 32, `inset: 16` inside a 48 indent band on `raised`: "Ticker" (flex; SymbolCell Ca1X `exchange: ''` + expiry 12 text3; closed: struck through, text3), "Trade Type" (96; Tag `buy`/`sell` soft "BUY"/"SELL"), "Qty" (112, right; "75" + "(1×75)" text3), "Entry Price" (112, right), "Current Price" (120, right; flash on `raised`), "Exit Price" (112, right; `--` while open), "P&L" (112, right, signed), "Status" (96, centre; StatusPill "Open" `working`, "Closed" `done`, "Expired" `off`) | The indent band | The same table language as the parent |
| Loading | Spinner (CaZ) + "Loading…" centred in the table body | none | Keeps the source text; no skeleton invented |
| Empty | EmptyState (Ca17) icon `briefcase`, title "No strategies in MyTrades yet.", action "Open Strategy Builder" | none | As source |
| Delete | Dialog (Ca15) `closable: false`, title "Delete strategy?", body with the name in 14/500 text; footer "Cancel", `danger` "Delete" (state `loading` "Deleting…") | Scrim layer | Destructive; no close cross, as the app's AlertDialog |
| Toasts | Toast (Ca13) `success` "Deleted", `error` "Delete failed" | none | |

#### Tablet landscape 1024 x 768 (body 968 x 692)

The same bands. The table drops the "Updated" and "Legs" columns and shows them as one 12 text3 line under the name ("Updated 17 Dec 2026, 09:42 am · 4 legs · 2 long · 2 short"); the strategy rows become 52 high. The expanded leg table keeps all 8 columns at density 32: 968 - 48 indent = 920, which fits.

#### Tablet portrait 768 x 1024 (body 712 x 948)

As landscape. The expanded leg table drops "Exit Price" into the Status cell for closed legs ("Closed 388.20") so 7 columns fit 664. Draw it, and flag it as a layout-only merge.

#### Phone 390 x 844 (body 390 x 644)

```
0    Page band 52: [← Back 44]  ● Live          (description moves under the tabs as 12 text2)
52   Tabs 44 (stretch): MyTrades 3 │ Simulation 2
96   Summary 64: CUMULATIVE P&L · MYTRADES  +1,209 INR        [Expand All] [Collapse All] (ghost 44, text)
160  Strategy rows: PhoneListRow (Ca52) 72 each
     line 1: NIFTY Long Iron Condor 29DEC26 ............................ -38
     line 2: [NIFTY] [NFO] · 4 legs · ● open · 17 Dec 2026, 09:42 am
     expanded: leg rows (PhoneListRow compact): NIFTY29DEC2625800PE [BUY] ........ -503
               detail: 75 (1×75) · Entry 82.10 · Current 75.40 · Open
               actions line: [View 44] [Delete 44, danger-outline]
```

Five collapsed strategies fit above the fold. View and Delete move into the expanded area on phone, so a collapsed row has one tap target (expand).

### 2.7 Sample data

The dates follow the source's en-IN format, in browser-local time. P&L figures keep the source's precision (whole units), with the sign and no glyph.

**MyTrades** (3). Cumulative P&L +1,209 INR, from -37.50 - 568.50 + 1,815.00 = +1,209.00.

| Strategy | Underlying | Exch | Updated | Legs | Status | P&L |
| --- | --- | --- | --- | --- | --- | --- |
| NIFTY Long Iron Condor 29DEC26 | NIFTY | NFO | 17 Dec 2026, 09:42 am | 4 legs · 2 long · 2 short | open | -38 |
| BANKNIFTY Short Straddle 29DEC26 | BANKNIFTY | NFO | 16 Dec 2026, 03:12 pm | 2 legs · 2 short | partial | -569 |
| NIFTY Bull Call Spread 22DEC26 | NIFTY | NFO | 15 Dec 2026, 11:05 am | 2 legs · 1 long · 1 short | closed | +1,815 |

Legs:

| Strategy | Ticker | Trade Type | Qty | Entry Price | Current Price | Exit Price | P&L | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iron Condor | NIFTY29DEC2625800PE | BUY | 75 (1×75) | 82.10 | 75.40 | -- | -503 | Open |
| Iron Condor | NIFTY29DEC2625900PE | SELL | 75 (1×75) | 110.25 | 101.45 | -- | +660 | Open |
| Iron Condor | NIFTY29DEC2626100CE | SELL | 75 (1×75) | 121.60 | 133.45 | -- | -889 | Open |
| Iron Condor | NIFTY29DEC2626200CE | BUY | 75 (1×75) | 82.35 | 91.60 | -- | +694 | Open |
| Short Straddle | BANKNIFTY29DEC2658300CE | SELL | 30 (1×30) | 412.60 | -- | 388.20 | +732 | Closed |
| Short Straddle | BANKNIFTY29DEC2658300PE | SELL | 30 (1×30) | 398.40 | 441.75 | -- | -1,301 | Open |
| Bull Call Spread | NIFTY22DEC2625900CE | BUY | 75 (1×75) | 148.20 | -- | 196.40 | +3,615 | Closed |
| Bull Call Spread | NIFTY22DEC2626000CE | SELL | 75 (1×75) | 98.60 | -- | 122.60 | -1,800 | Closed |

The BANKNIFTY lot size of 30 and its prices are invented. The BANKNIFTY spot is 58,286.90 (spec 7).

**Simulation** (2). Cumulative P&L +278 INR, from 3.75 + 274.50.

| Strategy | Underlying | Exch | Updated | Legs | Status | P&L |
| --- | --- | --- | --- | --- | --- | --- |
| NIFTY Short Strangle 29DEC26 | NIFTY | NFO | 17 Dec 2026, 10:18 am | 2 legs · 2 short | open | +4 |
| BANKNIFTY Bear Put Spread 29DEC26 | BANKNIFTY | NFO | 16 Dec 2026, 12:40 pm | 2 legs · 1 long · 1 short | open | +275 |

Simulation legs:
- NIFTY29DEC2626200CE SELL 75 (1×75), 96.80 to 91.60, +390.
- NIFTY29DEC2625800PE SELL 75 (1×75), 70.25 to 75.40, -386.
- BANKNIFTY29DEC2658300PE BUY 30 (1×30), 405.10 to 441.75, +1,100.
- BANKNIFTY29DEC2658100PE SELL 30 (1×30), 322.40 to 349.90, -825.

The NIFTY 29DEC26 leg prices match the Builder's chain, so the two pages agree.

Delete dialog sample: "This will permanently remove NIFTY Bull Call Spread 22DEC26 from your portfolio. This action cannot be undone."

---

## 3. Board plan

Three looks per board (Live dark, Live light, Analyzer), 120 apart, as on Pa8. Device boards are exactly the device size, with padding 0, one instance each, and the fold line on.

| Group | Rows (three looks each) |
| --- | --- |
| Desktop 1440 x 900 | Strategy Builder (NIFTY, loaded, Payoff tab); Strategy Builder / Crypto broker (BTC, Payoff tab); Strategy Portfolio (MyTrades, first strategy expanded) |
| Tablet 1024 x 768 | Strategy Builder (Positions in the left switch); Strategy Builder / Crypto broker; Strategy Portfolio |
| Tablet 768 x 1024 | Strategy Builder; Strategy Portfolio |
| Phone 390 x 844 | Strategy Builder (with legs); Strategy Builder / Crypto broker; Strategy Portfolio |

State boards use one look each, rotating looks.

Builder, desktop:
- First run: no legs, empty canvas.
- Greeks tab.
- P&L tab with one closed leg.
- Strategy Chart tab, with the "Futures legs are excluded..." notice.
- Multi Strike OI tab, with the no-OI notice.
- What-If moved: Spot "+1.5%", Days Forward "+2d 6h", T+0 relabelled "T+2d 6h", Reset enabled.
- Library no match.
- Manual leg error "Contract is not listed for this selection".
- TemplateDialog: valid, and with the error "One or more template strikes are outside the loaded option chain.".
- EditLegDialog with the exit price filled.
- SaveStrategyDialog: "Save Strategy" new, and "Update Strategy".
- "Clear the current strategy?".
- ExecuteBasketDialog: LIMIT; after sending with one failure ("Basket partial: 3 ok, 1 failed" toast, "Failed" on the row).
- ExecuteBasketDialog / Crypto broker, without Product Type.
- Feed "Stale".
- Refreshing with "Calculating…" margin.

Builder, phone:
- No legs (Library first).
- Execute sheet.

Portfolio:
- Loading.
- Empty Simulation.
- Delete strategy? dialog.
- Expanded with an "Expired" leg.
- Phone expanded.

No crypto row for the Portfolio (2.4). No Global-architecture board.

---

## 4. Findings and departures for the owner

### 4.1 Source faults to fix at implementation (draw the v3 rule; record the line)

1. Rupee hard-coded, so it is wrong on CRYPTO:
   - `ManualLegBuilder.tsx:341`, `:603`
   - `TemplateDialog.tsx:251`
   - `StrategyPortfolio.tsx:165`, `:190`, `:541`, `:657`, `:756`, `:766`
2. Indian grouping and Indian locale on CRYPTO:
   - `formatIndian` in `SymbolHeader.tsx:259-284`, `PayoffChart.tsx:273` and `GreeksTab.tsx:60-68`
   - `PLOTLY_INDIAN_LOCALE` (`PayoffChart.tsx:399`)
   - en-IN readouts (`StrategyChartTab.tsx:106`, `MultiStrikeOITab.tsx:324`, `:391`)
   - Approved finding 3.
3. `formatOI` prints L and Cr on CRYPTO (`MultiStrikeOITab.tsx:63`). Approved finding 2.
4. IST hard-coded in the strategy chart tooltip (`StrategyChartShell.tsx:127-136`). Spec 7.1 says use the instrument's zone.
5. NRML | MIS offered on CRYPTO in the basket dialog (`ExecuteBasketDialog.tsx:285-313`). See open question 3.
6. The portfolio sums INR and USD strategies into one Cumulative P&L (`StrategyPortfolio.tsx:524-546`) when a trader has saved strategies under both kinds of broker.
7. A failed portfolio read shows the empty state (`StrategyPortfolio.tsx:227-228`, `.catch(() => [])`). This breaks the platform's fail-closed rule: a failed read is never an empty list. A behaviour fix, not a skin change: listed so that nobody draws an error state that does not exist yet.
8. Leg edit and delete are hover-only (`PositionsPanel.tsx:318`). v3 shows them always: a class change, no new behaviour.
9. Fixed hex palettes instead of theme tokens: `PayoffChart.tsx:77-88`, `:345`; `MultiStrikeOITab.tsx:32-43`, `:151`.

### 4.2 Copy the design rules flag (draw the source until the owner approves the fix)

1. **"Paper" is a forbidden word.** "Paper / what-if scenarios" (`SaveStrategyDialog.tsx:45`) uses it ("Sandbox and Live, never paper trading"). Proposed: "What-if scenarios". Not "Sandbox": the Simulation watchlist is not the sandbox engine.
2. **Em dashes in copy.** No em dashes in v3 copy. Proposed fixes:
   - "Lot size not detected — load the chain first" (`StrategyBuilder.tsx:1370`): "Lot size not detected. Load the chain first."
   - "Included in analysis — click to exclude" and "Excluded from analysis — click to include" (`PositionsPanel.tsx:220-221`): replace " — " with ": ".
   - "{Buy} — click to flip to {Sell}" (`:237`): same fix.
   - "Enter Exit Price — leg will be marked as closed" (`EditLegDialog.tsx:438`): same fix.
   - "Partially closed — some legs still open" (`StrategyPortfolio.tsx:633`): same fix.
   - "Contract has expired — live quote unavailable" (`:788`): same fix.
   - The payoff title `${underlying} — ${expiry}` (`StrategyBuilder.tsx:1933`): "NIFTY 29DEC26".
   - Missing values "—": draw `--` (a number rule, already decided for the books).
3. **"above" in the empty canvas.** The helper says "Pick a pre-built strategy above, or add a position manually." On desktop and tablet in v3 the library is to the left. Proposed: "Pick a pre-built strategy from the Strategy Library, or add a position manually." Phone keeps the library above, so the source text stays true there.
4. **"Analyzing" band label.** Keep it (source), but draw it neutral (0.3 rule 8).

### 4.3 Departures in the proposed layout (keep unless the owner objects)

1. A three-column workspace with the library as a 32-row list, not a 6-column tile gallery. Tile descriptions were never shown, so no copy is lost.
2. A "Positional Greeks" summary in the Positions column, which repeats the Greeks tab's totals. It needs its own test ids, or none; never the `net-*` ids.
3. The What-If strip is pinned under the chart and shared across tabs, as today, but no longer below the fold.
4. Payoff lines recoloured: At Expiry is ink, T+0 is accent dashed, and the σ bands are neutral steps. In v3 orange and blue mean sell and buy.
5. Side colours (blue and orange) on the B and S chips, "Add Buy" and "Add Sell", and BUY and SELL tags. CE, PE and FUT become neutral mono tags. The ExecuteBasketDialog class-pin tests change.
6. Futures and ATM IV lose their green and amber. Direction dots in the library go.
7. Currency captions `INR` / `USD` on hero money only (Total P&L, Cumulative P&L). No glyph on any figure.
8. Tablet landscape left-column switch (Positions | Strategy Library | Add a Position). This is CSS only and new to the page.
9. The phone order changes with and without legs, and the phone action bar is pinned.
10. Portfolio as one table with column headers (the source has none) and a secondary "View". Status as StatusPill words with dots.
11. Portfolio portrait tablet: Exit Price folded into the Status cell for closed legs.

---

## 5. Open questions for the owner

1. **Greeks beside the payoff.** Approve the "Positional Greeks" summary in the Positions column (4.3 item 2). The alternative is to rely on the Greeks tab only, which leaves payoff and Greeks one tap apart.
2. **The rail on this page.** Should desktop boards show the rail collapsed by default on /strategybuilder? It gives the chart 760 instead of 576. Today the rail is the trader's choice and books boards draw it expanded.
3. **Product Type on CRYPTO in the basket dialog.** Extend Approved finding 4 ("no Product picker on crypto symbols") to the basket dialog, still sending NRML? Default if no answer: hide it on the crypto boards, as drawn.
4. **Quantity words on CRYPTO in the Builder.** "Lot Qty", "Lot Size", "Lots" and "Lot size: 1 · Qty: 1" are drawn as source. The glossary's crypto word is "Contracts", approved only for the order ticket. Extend it here ("Contracts", "Contract size")?
5. **Copy fixes in 4.2.** The "Paper" wording and the em dashes: approve the proposed texts, or keep the source.
6. **Empty-canvas helper "above"** (4.2 item 3): approve the position-free sentence?
7. **Portfolio failed-load state** (4.1 item 7): a behaviour change (an error state with "Failed to list portfolio" and a Retry) would need its own decision and change. The boards draw nothing for it.
8. **Phone description placement.** The Builder's description moves to the end of the phone page. Is that acceptable, or should it stay first and cost 40 px above the chart?
