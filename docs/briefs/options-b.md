# Brief: Options tools, part 2 (straddles, surfaces, exposure, arbitrage)

For the designer who draws this family in Paper. Written 17 Dec 2026 from the source, the recon, the registry and the trader docs. Read `DESIGN-SPEC.md` and `WORDS-BY-MARKET.md` first; this brief does not repeat them. Nothing here was run in a browser: the app is never started (a live broker account is connected), so every size is read from the source classes, the docs screenshots or worked out from the spec scale.

Routes: `/straddle`, `/straddlepnl`, `/volsurface`, `/gex`, `/strikeprofile`, `/ivsmile`, `/oiprofile`, `/arbitrage`.

Source root for every `file:line` below: `openalgo/frontend/src/` unless the path starts with `services/` or `blueprints/` (those are under `openalgo/`). Recon: `recon/pages-tools.md` sections 4.8 to 4.15 and the common-patterns notes after them. Docs: `openalgo-docs/analytics-and-options-tools.md` (groups: Options Desk, Open Interest, Straddles and Spreads) and the screenshots `openalgo-docs/.gitbook/assets/openalgo-ui-gex.png` and `openalgo-ui-straddle.png`.

---

## 0. What holds for the whole family

### 0.1 Frame

Every route renders inside `Layout` (components/layout/Layout.tsx:35, `container mx-auto px-4 py-6 pb-24 md:pb-6`), so today each page is a centred column: 1248 wide at 1440. v3 has no cap.

- Frame: `BooksShell` (Ca6A) with `current="tools"`, the page title in the top bar and `broker`, `initial="T"` (user "trader"). BooksShell draws the fold line, which these boards need. AppShell (Ca39) and TopBar (Ca2I) take no broker or initial; that is why books-a made BooksShell, so use it rather than drawing a third top bar.
- Tablet is 1024 x 768 for this family. BooksShell's tablet is 768 wide and has no width prop. Either add a `width` prop to BooksShell, or use AppShell (Ca39) `device="tablet" width={1024} height={768}` for the Indian row and note that its top bar reads `zerodha` and `R`. Say which one you chose in the registry notes.
- Top bar title: the page's own h1 or CardTitle, exactly as written: "Straddle Chart", "Straddle PnL Simulator", "Vol Surface", "GEX Dashboard", "Strike Profile", "IV Smile", "OI Profile", "Arbitrage". Breadcrumb "Tools", which is the rail group the spec gives them (spec section 5).
- Body sizes. These are worked out from the spec shell; the Analyzer tape sits inside them.

| Device | Board | Body (w x h) | Panel padding |
| --- | --- | --- | --- |
| Desktop | 1440 x 900, rail expanded 240 | 1200 x 824 (1384 if the trader collapses the rail) | 16 |
| Tablet | 1024 x 768, rail held at 56 | 968 x 692 | 12 |
| Phone | 390 x 844, status bar 62, top bar 48, bottom bar 56 + 34 safe area | 390 x 644 | 12 |

### 0.2 One anatomy for all eight pages

Today each page stacks four things: an h1 or CardTitle, a wrapping row of controls, a row of pill badges, and then one or more cards. v3 turns that stack into bands that tile on hairlines:

1. **Control band**, 48 high on desktop and tablet. The instrument picker (0.3) sits at the left, then the page's own controls, then the page actions at the right. The one primary action is the right-most button. Controls are 32 high with a gap of 8. Where the source has a second row of controls, it becomes a second band of 40 or 48.
2. **Readout strip**. The pill badges become `StatStrip` (Ca30), `size="md"`, `padding={12}`, `divide="bottom"`, about 64 high. Each Stat's label is the badge text before the colon, unchanged ("Spot", "ATM", "Lot Size"...), and its value is the figure. A badge that the source hides when the value is missing stays hidden; do not draw it as `--`.
3. **Work area**. `SectionPanel` (Ca29) panels on hairlines, filling the rest of the body down to the status strip. Charts take every pixel that is left; no fixed 450, 500 or 700 heights.

The one primary action on each page (ink fill, `Button` CaS `variant="primary"`):

| Route | Primary | Why |
| --- | --- | --- |
| /straddle | Refresh | Every other control already reloads the chart, so Refresh is the only explicit action |
| /straddlepnl | Simulate | The simulation runs only when this is pressed (CustomStraddle.tsx:569-607; no effect calls it) |
| /volsurface | Load Surface | The surface loads only on this button |
| /gex, /ivsmile, /oiprofile, /strikeprofile | Refresh | |
| /arbitrage | Place spread order (in the Trade dialog) | On the page itself "Refresh universe" stays secondary and each row's "Trade" is a 24 outline row action |

"Auto: ON" / "Auto: OFF" (GEX, IV Smile, Strike Profile) is a toggle, not an action. Today it is an outline button that turns into the default fill when on. In v3 draw it as a 32 `Button` `variant="outline"` that reads "Auto: OFF" when off; when on it reads "Auto: ON" on accentSoft with accent text. The accent is allowed there because it marks what is on (spec 0.2). Keep the label text exactly.

### 0.3 The instrument picker (seven pages share it; Arbitrage does not have one)

Each page builds the picker itself. Recon counts the same picker on 12 pages; `components/strategy-builder/SymbolHeader.tsx` is the cleanest of them. Draw it once as a local group and reuse it.

- **Exchange**: a Select, placeholder "Exchange", 100 wide today. Options come from `toolsFnoExchanges` (hooks/useSupportedExchanges.ts:76-78): the broker's F&O codes minus CDS, BCD and NCDEX. On an Indian broker that is NFO, BFO, MCX (and NCO on Zerodha). On a crypto broker it is CRYPTO. Draw `SelectTrigger` (Ca1G) 32, `mono`, about 96 wide, and Menu (Ca1H) items in mono.
- **Underlying**: a combobox (Popover plus Command). The trigger is an outline button showing the selected underlying, or "Underlying" when none is chosen, with an up-down chevron. It is 140 wide (Straddle Chart, Straddle PnL, Vol Surface) or 160 (the others). Inside: search placeholder "Search underlying...", empty text "No underlying found", and a check mark on the selected row. Draw `SelectTrigger` (mono value) opening a `Popover` (Ca16, 240 wide, padding 8) with an `Input` (Ca1E) `kind="search"` 32 and a `Menu` with the selected row checked.
- **Expiry**: a Select, placeholder "Expiry", 140 or 160 wide. It shows the raw code "29-DEC-26" and is disabled while the list is empty on GEX, IV Smile and OI Profile. Every page selects the first (nearest) expiry when the list arrives (e.g. GEXDashboard.tsx:124). Strike Profile has a multi-select popover instead (section 5); Vol Surface has chips (section 3).
- **Interval** (Straddle Chart, Straddle PnL, OI Profile): a Select, placeholder "Interval". The options are the broker's interval list (StraddleChart.tsx:398-416). The fallback list is 1m, 3m, 5m, 10m, 15m, 30m, 1h; OI Profile offers only 1m, 5m and 15m.

Chart titles inside the Plotly figures use the compact expiry code, e.g. "NIFTY 29DEC26 - OI Walls" (`convertExpiryForAPI`). The controls use "29-DEC-26". Keep both forms exactly where they occur.

### 0.4 States and toasts

- Toasts are the shared `Toast` (Ca13) with the exact message. Toasts on the straddle pages carry the category `positions` and the Arbitrage success toast carries `orders`, so a trader's alert settings can switch them off (utils/toast.ts). Draw one error toast per page on a state board.
- Server messages: `serverSentence(error, fallback)` (lib/serverSentence.ts) shows the server's own sentence only for 409 and 429 replies; otherwise it shows the fallback. So the fallback strings in each inventory are what a trader normally sees.
- Chart states are centred text in the chart box today ("Loading GEX data...", "Select an underlying and expiry to view OI Walls"). In v3, draw them inside the chart panel. Use `PaneStateOverlay` (Ca2G) only if its message slot can carry the page's own sentence; otherwise draw a local centred 14 text2 line with `Spinner` (CaZ) for loading. Never use the registry's default "Loading RELIANCE 5m".
- Missing values: the spec's `--`. The source prints "-" (IV Smile, the Trade Log, `formatRatio`) or "—" (Arbitrage). Draw `--` in every such cell (see 0.9). Strike Profile's "n/a" is a word the page chose, with a meaning (unpriced or no data), so keep it.

### 0.5 Charts: what is engine, what is Plotly, what to draw

| Page | Chart library today | What to use in Paper |
| --- | --- | --- |
| Straddle Chart | openalgo-charts (the /trading engine), three line series, two price scales | `ChartCanvas` (Ca1) `kind="line"` for the Straddle series; Spot and Synthetic Fut drawn locally over it on boards where they are switched on |
| Straddle PnL | openalgo-charts, baseline P&L series split at zero plus two lines | Local, as books-a did for the PnL Tracker curve (ChartCanvas cannot split a baseline at zero; registry/pages-books-a.json notes) |
| Vol Surface | Plotly 3D surface (WebGL, `lib/plotly-3d`) | The generated placeholder images in `imagery.json`: `vol-surface-dark`, `vol-surface-light`, `vol-surface-analyzer` |
| GEX, IV Smile, OI Profile, Strike Profile chart view | Plotly 2D (`lib/plotly-2d.ts`: scatter, bar, candlestick) | Local, in tokens: bars, lines, candles, dashed reference lines, axis titles in 12 text2, tick labels in mono 12 text3 |

The registry has no Plotly or heatmap component; draw those charts locally from tokens. Plotly's mode bar is on for GEX, IV Smile, OI Profile and Vol Surface (`displayModeBar: true`) and off for Strike Profile. Draw it only on a hover state board, as 24 ghost icon buttons at the plot's top right in text3. Plotly's hover labels become a local tooltip on the overlay ground (Popover Ca16 look) holding the exact hover text.

### 0.6 Colour: the source paints series that are not money (owner decides)

The spec says colour is money (profit, loss, buy, sell, warning), the accent marks the current thing, and everything else is ink. These pages use many fixed hex colours, and they disagree with each other: calls are green on GEX and OI Profile, blue on IV Smile, and red in GEX's "Top Call OI (Resistance)" list. Recommended mapping, to be confirmed by the owner (decision D1):

| Source | Means | Draw in v3 |
| --- | --- | --- |
| Straddle line green #16a34a / #4ade80 (StraddleChart.tsx:250-290) and "Straddle Price" value in the same green | A price, not a gain | `text` 2px line; value in text |
| Spot line (off by default) | Reference | `text2` 1px |
| Synthetic Fut blue dashed #2563eb / #60a5fa | Reference | `text3` 1px dashed (blue now means buy) |
| P&L baseline above and below zero, P&L summary green or red | Money | `profit` / `loss` (keep) |
| Straddle PnL "Max" always green, "Min" always red | Money | `SignedValue` tone auto (by sign); same result on the sample |
| Trade Log type ENTRY blue, ADJUSTMENT amber, EXIT purple | A code | Neutral mono `Tag` for all three (decision D2: or ADJUSTMENT in warning) |
| Call OI green #22c55e, Put OI red #ef4444 (GEX OI Walls, OI Profile butterflies) | Calls and puts | `profit` for calls, `loss` for puts, soft fills for bars. This follows the precedent the owner already has on `OptionChainPanel` (Ca38: calls profitSoft, puts lossSoft, "the polarity must match the Option Chain page") |
| OI Profile change bars #86efac / #fca5a5 | Calls and puts, lighter | `profitSoft` / `lossSoft` at a lower alpha than the OI bars |
| IV Smile Call IV blue, Put IV red; table headers and cells tinted the same | Calls and puts | Same as above: calls profit, puts loss (blue reads as buy in v3) |
| GEX "Top Call OI (Resistance)" values red, "Top Put OI (Support)" green; GEX Table Call GEX red, Put GEX green | The opposite polarity to the charts | `text`, no tone. The list titles already say which side is which |
| Net GEX sign blue / orange (#3b82f6 / #f97316); Strike Profile GEX blue / orange, DEX teal / rose; IV "Diff (PE-CE)" red above zero, blue below | Sign of an exposure or a difference | `info` for positive, `warning` for negative (decision D3). Blue and orange are now buy and sell, and green and red would claim money. Heatmap tints are alpha steps of the same two tokens; peak cells use the solid token with `onFill` text |
| ATM: GEX row tinted yellow with a yellow "ATM" label; OI Profile ATM line yellow #eab308; IV table ATM row muted; Strike Profile ATM row dashed borders; Plotly ATM lines white or black dashed | The current strike | `accent`: DataTable's current row (pressed ground plus a 2px accent rule) and a 1px dashed accent line on charts. Spec section 7 already marks the ATM row with the accent |
| OI Profile candles green / red | Price direction | `profit` / `loss`, as ChartCanvas does |
| Arbitrage Spread % emerald above 0, red below | Executable credit, money | `profit` / `loss` |
| Arbitrage freshness dot emerald / grey; connection badge "Live" emerald | Feed state | The books-a "Live feed" treatment: outline tag with a profit dot (see 8.6 for the word clash with the mode plate) |
| Arbitrage dialog BUY badge (default fill) / SELL badge (destructive) | Side | `Tag` tone `buy` / `sell`, solid |
| Vol Surface colour scale (YlOrRd light, Viridis dark, Plasma Analyzer) | IV magnitude | The placeholder images, which are already drawn per look |

### 0.7 Number formats (owner decides)

These pages format figures in four different ways, and none of them follows the market:

- Ungrouped `toFixed`: the Straddle Chart info bar ("26012.45"), the Straddle PnL summary Spot and Trade Log prices, Vol Surface "Spot: 26012.45", OI Profile "Spot: 26012.5" (one decimal) and "ATM: 26000", Arbitrage `fmt()` (StraddleChart.tsx:637-662, VolSurface.tsx:396-398, OIProfile.tsx:572-577, Arbitrage.tsx:97-99).
- Indian grouping always, even for CRYPTO: `formatIndian`, `compactIndian` (L and Cr), `toLocaleString('en-IN')` in the straddle tooltips, and `PLOTLY_INDIAN_LOCALE` on GEX, IV Smile and Strike Profile.
- International grouping: OI Profile's Plotly hovers (no locale config there, so "1,398,800").
- Browser locale: Arbitrage "universe {time}" (`toLocaleTimeString()`).

Recommended (decision D4): draw every figure grouped for its market. Indian exchanges get Indian grouping and L / Cr. CRYPTO gets international grouping and K / M / B, as WORDS-BY-MARKET findings 2 and 3 approve. Keep the source's decimals (OI Profile spot keeps one decimal). List each ungrouped site in your registry notes as an implementation change. If the owner says no, draw the raw forms quoted in each inventory.

### 0.8 Markets: crypto is real on seven of the eight pages

The earlier assessment was "only where the source lists CRYPTO for the tool". It is right in effect, but the reason is different:

- No page branches on `isCrypto` or `broker_type` (a grep of all eight files finds none), and `lib/tools.ts` lists no markets for any tool.
- CRYPTO reaches seven of them through the shared hook. `FNO_CODES` includes CRYPTO (hooks/useSupportedExchanges.ts:29), `toolsFnoExchanges` removes only CDS, BCD and NCDEX (:76-78), the default tools exchange falls back to CRYPTO on a crypto broker (:86), and the default underlyings for CRYPTO are BTC, ETH, SOL, BNB and XRP (:16).
- Their services handle CRYPTO: straddle_chart_service.py:63 and :142-145, custom_straddle_service.py:78-81, vol_surface_service.py:61 and :111-114, and oi_profile_service.py:91-94 all use the perpetual `{BASE}USDFUT` as the underlying and build crypto option symbols. gex_service, iv_smile_service and strike_profile_service go through `get_option_chain`, which handles CRYPTO; strike_profile_service.py:21 says CRYPTO open interest "is used as published".
- **Arbitrage is Indian only.** It asks for `arbitrageApi.getUniverse(['NFO', 'MCX'])` (Arbitrage.tsx:191). The service scans only `SUPPORTED_EXCHANGES = ("NFO", "MCX", "BFO", "CDS")` (services/arbitrage_service.py:28), and the subtitle says "(NFO & MCX)". On a crypto broker the page would load zero pairs and show its empty row. It is not hidden from the nav. It gets no crypto row.

So: one extra row of three desktop boards labelled "Crypto broker" for Straddle Chart, Straddle PnL, Vol Surface, GEX Dashboard, Strike Profile, IV Smile and OI Profile.

What changes on the crypto row is data only:
- Exchange `CRYPTO`, underlying `BTC`, broker badge `deltaexchange`.
- "Spot" is the perpetual's price (BTCUSDFUT 98,412.50).
- Option symbols take the crypto form, e.g. BTC26DEC2698000CE. Expiries come as "26-DEC-26", and Delta lists daily expiries.
- Lot size 1 (Delta's `min_order_size`, broker/deltaexchange/database/master_contract_db.py:466).
- International grouping; K / M / B where the Indian row shows L or Cr.
- The session is 24/7, so a 5m OI Profile over 5 days is 1,440 candles.

Words from the wrong market that the crypto row inherits. Draw the source word and put a visible note on the board, labelled "Finding, not in the app"; never draw a replacement silently:
- F1. Strike Profile: "in rupees crore", "Rs crore" and the "Cr" suffix on every cell, readout and footer. The service divides by 1e7 (CRORE) for every market (services/strike_profile_service.py:58-59), so crypto figures are in units of ten million USD labelled crore. Converting to M is a calculation change (1 Cr = 10 M), not a word swap, so the board keeps the source figures.
- F2. "Lot Size", "Lots", "Qty", "Call OI (lots)", "Put OI (lots)", "Open Interest (lots)" on crypto. WORDS-BY-MARKET says crypto derivatives count in Contracts, but that word is approved only for the order ticket (finding 1).
- F3. IST on a 24/7 market. The straddle tooltips and Trade Log add +5:30 by hand (StraddleChart.tsx:116-139, CustomStraddle.tsx:146-169), and Strike Profile prints "As of ... IST". The spec makes the zone a slot.
- F4. Straddle PnL adjustment defaults. `ADJUSTMENT_DEFAULTS` has no crypto entry, so BTC gets 50 points (CustomStraddle.tsx:73-81, :514). That is 0.05% of 98,412.50, so the simulator would adjust on almost every candle. This is an observation for the owner, not a design change.

Nothing from the planned global architecture appears on these pages.

### 0.9 Copy rules the source breaks

- Arbitrage prints "—" (em dash) for a missing figure in four places (Arbitrage.tsx:98, :591, :594, :745). Draw `--`. It uses the single-character ellipsis in "Loading…", "Authenticating…", "Connecting…", "Placing…"; the other seven pages use three ASCII dots. Keep each page's own form; neither is banned.
- Arbitrage's quantity line "65 (1×65)" uses the multiplication sign; keep it. Its meta line "· universe" and "Executable net ... · ..." use the middle dot; keep it.
- "->" in the Trade Log ("25950 -> 26000") and "<->" in OI Profile axis titles ("CE <-> PE OI") are ASCII; keep them.
- Sentence case: keep the source's casing exactly ("Straddle PnL Simulator", "Top Call OI (Resistance)", "Near vs Next"). These are existing words; the spec's sentence-case rule applies to new copy only.

### 0.10 What updates and when

| Route | Data | Updates |
| --- | --- | --- |
| /straddle | History, one request | Reloads when the expiry, interval, days, underlying or exchange changes (StraddleChart.tsx:518-520) and on Refresh. No stream |
| /straddlepnl | Simulation | Only on Simulate. Until then the chart is empty and nothing says why (there is no empty-state text) |
| /volsurface | One surface | Only on Load Surface |
| /gex | Option chain, 45 strikes a side | On expiry change and Refresh; every 30 s while Auto is on (GEXDashboard.tsx:40, :176-186). Auto starts off (:69) |
| /strikeprofile | One chain per selected expiry | On selection or range change (StrikeProfile.tsx:665-673); every 60 s while Auto is on (:54, :677). Auto starts off (:575) |
| /ivsmile | Option chain, 25 strikes a side | On expiry change and Refresh; every 30 s while Auto is on (IVSmile.tsx:38, :176) |
| /oiprofile | Futures candles plus a 20-a-side chain | On expiry or interval change and Refresh (OIProfile.tsx:215-220) |
| /arbitrage | Live depth for every future in the universe | Market data over the shared socket (MarketDataManager, depth mode); the table re-ranks every 750 ms (REFRESH_MS, :41); a quote is fresh for 6 s (FRESH_MS, :43). Universe on load and on "Refresh universe" |

### 0.11 Responsive today

Tailwind breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536. The two straddle pages nest a second `container max-w-7xl px-4` inside the layout's container, so their card is about 1216 wide at 1440. The other six use `py-6 space-y-4` (Arbitrage `space-y-6`). Every page wraps its controls with `flex-wrap`. Chart heights are fixed at 480, 500, 450 or 700, whatever the screen size.

---

## 1. `/straddle` Straddle Chart (pages/StraddleChart.tsx, 734 lines)

### 1.1 Who and why
A trader who sells or buys at-the-money straddles and wants to see how the premium has behaved over the last one to five days. The docs list it as "Dynamic ATM straddle with rolling strike, spot and synthetic futures overlay" under Straddles and Spreads. The strike rolls with spot, so the line is the price of the ATM straddle at every candle. It answers one question: is premium expensive or cheap right now, compared with the recent past?

### 1.2 Priority
- 1440 x 900: the control band, the five readouts (Straddle Price first) and the whole chart down to the fold, with the legend toggles in the chart panel's header. Nothing below the fold.
- 1024 x 768: the same; the chart is shorter (about 540).
- 390 x 844: the control chips, Straddle Price and Spot, then the chart. The CE and PE readouts and the legend toggles can sit just above or below the fold.
- Nothing goes behind a tab or a disclosure.

### 1.3 Inventory
- Frame: `container mx-auto px-4 py-6 max-w-7xl` (:532), one Card. CardTitle "Straddle Chart" (:535).
- Controls row (:539, `flex flex-wrap items-center gap-3 mb-4`), in this order:
  - Exchange Select, 100 wide, placeholder "Exchange" (:540-551).
  - Underlying combobox, 140 wide (:553-590), per 0.3.
  - Expiry Select, 140 wide, placeholder "Expiry" (:592-603).
  - Interval Select, 100 wide, placeholder "Interval" (:605-616). Default "1m" (:162); the list comes from the broker, with fallback 1m, 3m, 5m, 10m, 15m, 30m, 1h (:409, :415).
  - Days Select, 100 wide, placeholder "Days" (:618-629). Options "1 Day", "3 Days", "5 Days"; default "3" (:163).
  - Button outline sm "Refresh", which reads "Loading..." while loading and is disabled then (:631-633).
- Info bar (:637-662), shown once data is in. Each item is a text2 label followed by a value: "Straddle Price " with the value in the straddle colour, semibold, `toFixed(2)`; "Spot " `toFixed(2)`; "Straddle Strike " the ATM strike; "{strike} CE " `toFixed(2)`; "{strike} PE " `toFixed(2)`. All values are from the latest point.
- Chart (:665-671): 500 high (CHART_HEIGHT :60), rounded box with a border. Series (:250-290):
  - "Straddle": right scale, width 2, on by default.
  - "Spot": left scale, off by default.
  - "Synthetic Fut": left scale, dashed, width 1, off by default.
  - Aria label "Straddle chart". The engine draws the last-price tag with the series title ("Straddle 325.55") and its branding glyph and watermark (docs screenshot).
- Tooltip (:672-676, markup :315-340): mono 12 on the popover ground, follows the crosshair, flips left near the edge. Rows, label then value:
  1. "Straddle Price", in the straddle colour, semibold
  2. "• {atm} Call:"
  3. "• {atm} Put:"
  4. "Synthetic Fut", in the synthetic colour, en-IN 2 decimals
  5. "Spot Price", en-IN 2 decimals
  6. Below a hairline: the date "17 Dec" and the time "14:35 PM"
  
  `formatIST` (:116-139) prints the 24-hour hour with an AM/PM suffix, so the afternoon reads "14:35 PM". That is a source quirk; draw it verbatim.
- Loading overlay over the chart (:678-685): a spinner and "Loading straddle data...", on a 60% background wash.
- Legend toggles, centred under the chart (:689-729): "Straddle", "Spot" and "Synthetic Fut", each with a 20 x 2 swatch (the Synthetic Fut swatch is dashed). On: muted ground and 500 weight. Off: 50% opacity.
- Toasts (all category `positions`):
  - `serverSentence(error, 'Failed to fetch expiry dates')` (:475)
  - `res.message || 'Failed to load straddle data'` (:502)
  - `serverSentence(error, 'Failed to fetch straddle data')` (:505)
  
  Server messages a trader can see through `res.message`: "No perpetual futures found for {base} on {exchange}", "No strikes found for {base} {expiry} on {options_exchange}", "No underlying history data available", "Could not determine any ATM strikes", "No straddle data available (option history may be missing)" (services/straddle_chart_service.py).
- No empty-state text. Before any data arrives, the chart is an empty engine pane.

### 1.4 Markets
CRYPTO is offered through the shared hook (0.8). For BTC the service reads `BTCUSDFUT` as the underlying (services/straddle_chart_service.py:142-145) and builds crypto option symbols (:236). So "Spot" is the perpetual and "Synthetic Fut" is strike + CE - PE. The page has no crypto-specific wording. Changes on the crypto row: CRYPTO, BTC, a Delta expiry, international grouping. The tooltip time stays IST (F3).

### 1.5 Today's layout and what is wrong
- The card is capped at 1280 inside a 1248 column. At 1440 the chart is about 1168 x 500 and starts about 330 down, so its bottom edge and the legend toggles sit at or under the 900 fold (docs screenshot).
- The left price scale stays visible with nothing on it while Spot and Synthetic Fut are off (it reads -0.50 to 0.50 in the docs screenshot). That wastes about 50 px and suggests a series is missing.
- The straddle line and the Straddle Price value are profit green, although nothing here is profit.
- The info bar prints ungrouped figures, while the tooltip groups them.
- The legend toggles sit under the chart, far from the readouts they control.
- The fixed 500 height wastes about 170 px of a 900 screen.

### 1.6 v3 layout
Desktop (body 1200 x 824):
- Control band 48 (local group): Exchange 96 · Underlying 140 · Expiry 140 · Interval 88 · Days 96, then at the far right `Button` primary 32 "Refresh" (reads "Loading..." with the loading state while busy).
- Readout strip, `StatStrip` (Ca30) md, five cells: Straddle Price, Spot, Straddle Strike, "26000 CE", "26000 PE". All values in mono text; no green.
- `SectionPanel` (Ca29), header 40, with no new title text: the three legend toggles sit in the header's left as local 28 toggles (swatch plus 12/500 label; on = pressed ground and text, off = text3 with the swatch at 40%), and nothing else. Body: `ChartCanvas` (Ca1) at 1200 x 672 with `kind="line"`, `last={325.55}`, `volume={false}`, `averages={false}`, `position={false}`, `order={false}`, `crosshair`, `branding`. Draw only the right price scale while Spot and Synthetic Fut are off. (The app has to hide the empty left scale; list that in the registry notes as a fix.)
- Tooltip: local, `Popover` (Ca16) padding 8 holding a `KeyValueList` (Ca27) density 28 with the six rows of 1.3, pinned at a crosshair (use the ChartCanvas `crosshairBar` prop).

Tablet (968 x 692): the same band (all five controls plus Refresh fit in 968), the strip, and the chart at about 968 x 540.

Phone (390 x 644):
- A 48 control row, scrolling horizontally and cut at the right edge: chips "NFO", "NIFTY", "29-DEC-26", "1m", "3 Days", 36 high with 44 hit areas, each opening its list in a bottom sheet (Menu rows 44). "Refresh" is pinned at the right as a 36 primary button.
- `KeyValueList` columns 2, density 28, three rows: Straddle Price, Spot, Straddle Strike, 26000 CE, 26000 PE.
- The chart at 390 x about 440.
- The legend toggles in a 36 row under the chart.

Draw also:
- a state board with Spot and Synthetic Fut switched on, showing the left scale and the local dashed line;
- the loading overlay;
- the Underlying combobox open;
- one error toast.

### 1.7 Sample data
Indian row: NFO, NIFTY, expiry 29-DEC-26 (the list starts 22-DEC-26; the trader chose spec section 7's expiry), 1m, 3 Days, so candles run 15 Dec 09:15 to 17 Dec 14:35.
- Readouts: Straddle Price 325.55, Spot 26,012.45, Straddle Strike 26000, 26000 CE 184.35, 26000 PE 141.20.
- Synthetic Fut 26,043.15.
- The line ranges about 300 to 372 over the three days, ending at 325.55.
- Tooltip at the last bar: Straddle Price 325.55, • 26000 Call: 184.35, • 26000 Put: 141.20, Synthetic Fut 26,043.15, Spot Price 26,012.45, "17 Dec", "14:35 PM".

Crypto row (`deltaexchange`): CRYPTO, BTC, 26-DEC-26, 1m, 3 Days.
- Readouts: Straddle Price 1,955.50, Spot 98,412.50, Straddle Strike 98000, 98000 CE 1,184.00, 98000 PE 771.50.
- Synthetic Fut 98,412.50.

---

## 2. `/straddlepnl` Straddle PnL Simulator (pages/CustomStraddle.tsx, 934 lines)

### 2.1 Who and why
A trader testing the rule "sell the ATM straddle at the open, roll it when spot moves N points, close at the end of the day". It replays that rule over the last one to ten days of candles and shows the P&L curve and every trade. The service sells CE and PE at the first candle of each day, adjusts when spot is at least N points from the entry strike, and exits at the last candle (services/custom_straddle_service.py:6-8). The docs call it "Simulated intraday ATM straddle P&L with automated adjustments and a trade log".

### 2.2 Priority
- 1440 x 900: both control groups and Simulate, the six summary readouts (P&L first), the P&L chart, and the Trade Log header with its first three or four rows above the fold.
- 1024 x 768: controls (two bands), summary, chart; the Trade Log starts at the fold.
- 390 x 844: the controls, P&L and Adjustments, then the chart. The Trade Log sits below the fold as two-line rows.
- Nothing behind a tab.

### 2.3 Inventory
- Frame: `container mx-auto px-4 py-6 max-w-7xl` (:621). CardTitle "Straddle PnL Simulator" (:624).
- Row 1 (:628-719):
  - Exchange (placeholder "Exchange", :631).
  - Underlying combobox ("Search underlying...", "No underlying found", :656-658).
  - Expiry (placeholder "Expiry", :683).
  - Interval (placeholder "Interval", :696; default "1m", :209).
  - Days (placeholder "Days", :709). Options "1 Day", "3 Days", "5 Days", "7 Days", "10 Days" (:712-714); default "1" (:210).
- Row 2 (:720-761), each a 12 text2 label beside an input:
  - "Lot Size": number, 80 x 36, min 1, whole numbers only (it clamps to at least 1).
    - The value comes from `/straddlepnl/api/lotsize`.
    - Fallback `LOT_SIZE_DEFAULTS` (:63-71): NIFTY 65, BANKNIFTY 30, FINNIFTY 60, MIDCPNIFTY 120, NIFTYNXT50 25, SENSEX 10, BANKEX 15. Anything else gets 50.
  - "Lots": 70 wide, default 1.
  - "Adj Points": 80 wide. Default from `ADJUSTMENT_DEFAULTS` (:73-81): NIFTY 50, BANKNIFTY 100, FINNIFTY 50, MIDCPNIFTY 25, NIFTYNXT50 50, SENSEX 100, BANKEX 100. Anything else gets 50.
  - "Qty: {lotSize x lots}", 12 text2 with the figure in 500 text.
  - Button outline sm "Simulate", which reads "Simulating..." while running (:758-759).
- Summary bar (:762-795), shown after a run. Each item is a text2 label then a value:
  - "P&L ", semibold, green when 0 or above, red below, `formatINR` (:171-178: en-IN, 2 decimals, a minus sign only, no currency symbol)
  - "Adjustments ", a count
  - "Max ", green
  - "Min ", red
  - "Spot ", `toFixed(2)`
  - "Entry Strike "
- Chart (:797-806): 480 high (CHART_HEIGHT :83).
  - Baseline series "P&L", right scale, profit above zero and loss below.
  - "Spot" and "Synthetic Fut", as on the Straddle Chart.
  - Aria label "Straddle P&L chart".
- Tooltip (:807-808, markup :373-405), mono 12. Rows:
  1. "P&L", in profit or loss colour, semibold
  2. "Spot", en-IN
  3. "ATM Strike"
  4. "Entry Strike"
  5. "Straddle"
  6. "Synthetic Fut", in the synthetic colour
  7. "Adjustments"
  8. Below a hairline: the date and the time, in the same "14:35 PM" form
- Overlay (:811-818): spinner and "Running simulation...".
- Legend toggles (:822-859): "P&L" (profit swatch), "Spot", "Synthetic Fut" (dashed).
- Trade Log card (:861-894), shown when there are trades. Title "Trade Log ({n} trades)". The table scrolls at max 400 high with a sticky header. Columns in order:

  | Column | Align |
  | --- | --- |
  | Time | left |
  | Type | left |
  | Strike | right |
  | CE | right |
  | PE | right |
  | Straddle | right |
  | Spot | right |
  | Leg P&L | right |
  | Cumulative | right |

  Rows (:899-933):
  - Time "{DD Mon} {HH:MM AM/PM}" in text2.
  - Type "ENTRY" blue, "ADJUSTMENT" amber, "EXIT" purple.
  - Strike reads "25950 -> 26000" on an adjustment.
  - Prices `toFixed(2)` in mono.
  - Leg P&L reads "-" on ENTRY, otherwise `formatINR`, green or red.
  - Cumulative `formatINR`, green or red.
- Toasts (category `positions`):
  - `serverSentence(error, 'Failed to fetch expiry dates')` (:558)
  - `res.message || 'Failed to load simulation data'` (:588)
  - The server message, or else 'Failed to fetch simulation data' (:590-593)
- There is no empty-state text before the first Simulate.

### 2.4 Markets
CRYPTO is offered through the hook. The service uses the perpetual (services/custom_straddle_service.py:78-81) and crypto option symbols (:148-150). Lot Size comes from the master contract: 1 for Delta. F2 applies to "Lot Size", "Lots" and "Qty", and F4 to the 50-point default. P&L figures are in the broker's currency (USD) with no symbol on the page; draw them with international grouping (D4). Times stay IST (F3).

### 2.5 Today's layout and what is wrong
- Two control rows, a summary line, a 480 chart and the legend all sit in one card; the Trade Log is a second card under it. At 1440 the Trade Log starts below the fold, so a trader cannot see the P&L curve and the trades that made it at the same time.
- The page opens to an empty chart with no hint that Simulate is needed.
- The Type column uses three colours, none of them money.
- Max and Min are coloured by their label, not by their sign.

### 2.6 v3 layout
Desktop (1200 x 824):
- Control band 48, one row, with a 1px vertical hairline between the two groups:
  - Left group: Exchange 88 · Underlying 128 · Expiry 128 · Interval 72 · Days 88.
  - Right group: "Lot Size" with Input (Ca1E) number 72 · "Lots" with Input 64 · "Adj Points" with Input 72. Labels are 12 text2 beside the input (calm inline, not a Field above). Then "Qty: 65".
  - At the far right: `Button` primary 32 "Simulate".
  
  This totals about 1,130 of 1,168, so it fits.
- `StatStrip` md: P&L (`SignedValue` Ca1W, the hero cell, 240 wide), Adjustments, Max, Min, Spot, Entry Strike.
- `SectionPanel` (no new title; legend toggles "P&L", "Spot", "Synthetic Fut" in the header) holding the local P&L chart at 1200 x 480. Draw a baseline at zero, the area above in profitSoft with a profit line and below in lossSoft with a loss line, right scale, time scale, and the last-value tag. Spot and Synthetic Fut are as in 1.6.
- `SectionPanel` titled with the whole source string "Trade Log (3 trades)" (do not split the count into a `CountPill`). Body: `DataTable` (Ca2Z) density 32, columns as in 2.3:
  - Type as neutral mono `Tag` (D2).
  - Strike, CE, PE, Straddle and Spot as number columns.
  - Leg P&L and Cumulative as signed columns.
  
  The panel takes the 192 left above the fold (a 28 header row and four 32 rows) and scrolls inside, as today.
- Empty first run: draw the chart panel with a centred 14 text2 line. The source has none, so do not invent one: show the empty engine pane with its axes, and put a board note saying the page has no empty-state text (decision D5: add one later).

Tablet (968 x 692):
- Band 1 48: the instrument picker, Interval and Days.
- Band 2 40: Lot Size, Lots, Adj Points, Qty, and "Simulate" primary at the right.
- Strip, chart at 968 x about 360, and the Trade Log header at the fold.

Phone (390 x 644):
- Chip row 48 (NFO, NIFTY, 29-DEC-26, 1m, 1 Day).
- A second row 48 with three compact number inputs (36 high) labelled "Lot Size", "Lots" and "Adj Points", and "Simulate" pinned at the right.
- `KeyValueList` columns 2 (P&L, Adjustments, Max, Min, Spot, Entry Strike).
- The chart at about 330.
- The Trade Log below as `PhoneListRow` (Ca52):
  - Line 1: the Type tag and the strike at the left; Cumulative at the right.
  - Line 2: the time, then CE, PE, Straddle, Spot and Leg P&L as labelled figures.

States to draw: "Simulating..." with the "Running simulation..." overlay, the tooltip, and one error toast.

### 2.7 Sample data
Indian row: NFO, NIFTY, 29-DEC-26, 1m, 1 Day, Lot Size 65, Lots 1, Adj Points 50, "Qty: 65".
- Summary: P&L 776.75, Adjustments 1, Max 912.60, Min -148.20, Spot 26012.45 (26,012.45 under D4), Entry Strike 26000.
- Trade Log, title "Trade Log (3 trades)":

| Time | Type | Strike | CE | PE | Straddle | Spot | Leg P&L | Cumulative |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 Dec 09:15 AM | ENTRY | 25950 | 172.60 | 166.85 | 339.45 | 25951.20 | -- | 0.00 |
| 17 Dec 11:05 AM | ADJUSTMENT | 25950 -> 26000 | 171.25 | 158.90 | 330.15 | 26001.30 | 477.75 | 477.75 |
| 17 Dec 14:35 PM | EXIT | 26000 | 184.35 | 141.20 | 325.55 | 26012.45 | 299.00 | 776.75 |

- Tooltip at the last bar: P&L 776.75, Spot 26,012.45, ATM Strike 26000, Entry Strike 26000, Straddle 325.55, Synthetic Fut 26,043.15, Adjustments 1, "17 Dec", "14:35 PM".

Crypto row: CRYPTO, BTC, 26-DEC-26, 1m, 1 Day, Lot Size 1, Lots 1, Adj Points 50, "Qty: 1".
- Summary: P&L 42.80, Adjustments 6, Max 96.40, Min -31.15, Spot 98,412.50, Entry Strike 98000.
- Last Trade Log row: EXIT 98000, 1,184.00, 771.50, 1,955.50, 98,412.50.

---

## 3. `/volsurface` Vol Surface (pages/VolSurface.tsx, 440 lines)

### 3.1 Who and why
An options trader comparing implied volatility across strikes and expiries at once: term structure (near versus far) and skew (wings versus the money) in one 3D picture. The docs file it under the Options Desk as "3D implied volatility surface across strikes and expiries". The trader uses it to choose which expiry or wing is rich or cheap before building a spread.

### 3.2 Priority
- 1440 x 900: the band with Load Surface, the expiry chips (all of them, the first four selected), the four readouts and the whole surface to the fold.
- 1024 x 768: the same, with a smaller surface.
- 390 x 844: the controls, the expiry chips (scrolling), and the surface as a square under them. The readouts can move under the surface.
- Nothing behind a tab.

### 3.3 Inventory
- Frame `py-6 space-y-4` (:291). The header row is `flex flex-col sm:flex-row sm:items-center sm:justify-between` (:293), so the controls stack under the title below 640. h1 "Vol Surface" (:294).
- Controls (:296-368):
  - Exchange, 100 wide.
  - Underlying combobox, 140 wide.
  - Strikes Select, 100 wide, placeholder "Strikes". Options "10 Strikes" to "40 Strikes" in steps of 5 (STRIKE_COUNTS :33-41, label `{n} Strikes` :355); default "40" (:68). This is strikes each side of ATM; the service intersects the strikes of every chosen expiry, so up to 81 appear.
  - Button "Load Surface", which reads "Loading..." while loading. It is disabled while loading or when no expiry is selected (:361-368).
- Expiry chips (:372-390), shown once expiries arrive. A text2 label "Expiries:", then one toggle chip per expiry with the raw code ("29-DEC-26").
  - Selected: primary fill with a primary border. Unselected: muted ground with a border.
  - The first four are selected automatically (:144-145). At most 8 can be selected; a ninth tap does nothing and nothing says why (:164).
- Badges (:393-409), secondary, shown with data: "Spot: {underlying_ltp.toFixed(2)}", "ATM: {atm_strike}", "Expiries: {n}", "Strikes: {n}".
- Chart card (:412-437), padding 8 (16 from sm). Plotly 3D surface, 700 high:
  - Hover "Strike: %{x}<br>Expiry: %{customdata}<br>IV: %{z:.2f}%" (:217).
  - Colour bar titled "IV %" (:219).
  - Axes "Strike Price", "Expiry" (tick labels are the expiry codes) and "Implied Volatility" (:239-253).
  - Camera from the front left (:259-261).
  - Colour scale Plasma (Analyzer), Viridis (dark) or YlOrRd (light) (:94).
  - Mode bar on, with pan, select, lasso, autoscale and spikelines removed (:271-287).
- States (:414-435):
  - Loading with no data yet: spinner and "Computing volatility surface...".
  - Before a load: 'Select expiries and click "Load Surface" to view the volatility surface'.
  - With no expiries: "Select an underlying to begin".
- Toasts (no category):
  - `serverSentence(error, 'Failed to fetch expiry dates')` (:149)
  - On success with a message, a warning toast with the server's note (:182). Its form is "The surface leaves out {expiry} ({reason})."; reasons include "no {base} futures contract expires on or after it" and "{symbol} returned no price" (services/vol_surface_service.py:132, :183).
  - `res.message || 'Failed to load vol surface'` (:184); a server message here can be "No valid expiry data found".
  - `serverSentence(error, 'Failed to fetch vol surface data')` (:188)

### 3.4 Markets
CRYPTO through the hook. For crypto the service uses the perpetual for every expiry (services/vol_surface_service.py:111-114) and crypto symbols (:148-149). Delta lists daily expiries, so the first four chips are the next four days. No wording changes; grouping per D4.

### 3.5 Today's layout and what is wrong
- The 700 surface starts after the title row, the chips and the badges. At 1440 it begins about 260 down, so its lower third is below the fold.
- The chips use the primary fill for "selected", which in v3 is the ink of the one primary action.
- The ninth expiry silently refuses.
- The surface is 3D WebGL, and on a phone it is 390 wide and 700 tall with most of it empty space.

### 3.6 v3 layout
Desktop (1200 x 824):
- Control band 48: Exchange 96 · Underlying 140 · Strikes 112. At the right, the four readouts inline (micro label text3 plus mono 14 value: SPOT, ATM, EXPIRIES, STRIKES) and `Button` primary "Load Surface". Putting the readouts in the band saves a strip, because this page has only four short ones.
- Expiry row 40: text2 12 "Expiries:", then local chips 28 high on an 8 gap.
  - Selected: accentSoft ground, accent text, 1px accent outline. Accent marks what is selected.
  - Unselected: raised ground, text2.
  - Figures in mono. When eight are selected, the unselected chips show the disabled look. That is a visual state only; the source has no message for it.
- `SectionPanel` with no header (or `header` hidden) filling 1200 x 736. Place the `vol-surface-*` image for the look, `object-fit: contain`, centred. Draw the colour bar "IV %" at the right edge locally (a 12 x 280 gradient matching the image, ticks in mono 12 text3) and a quiet mode bar on the hover board.

Tablet (968 x 692): the band (readouts move into a 32 line under the chips if they do not fit), chips 40, and the surface at about 968 x 580.

Phone (390 x 644):
- Chip row 48: NFO, NIFTY, "40 Strikes", with "Load Surface" pinned.
- Expiry chip row 40, scrolling, with "Expiries:" first.
- The surface at 390 x 390.
- `KeyValueList` columns 2, two rows (Spot, ATM, Expiries, Strikes).

States: the empty prompt, "Computing volatility surface...", a hover tooltip ("Strike: 26000", "Expiry: 29-DEC-26", "IV: 8.58%"), and the warning toast.

### 3.7 Sample data
Indian row: NFO, NIFTY, "40 Strikes".
- Expiry chips, in order: 22-DEC-26, 29-DEC-26, 05-JAN-27, 12-JAN-27 (these four selected), 19-JAN-27, 25-JAN-27, 02-FEB-27, 23-FEB-27, 30-MAR-27, 29-JUN-27, 28-SEP-27, 28-DEC-27.
- Readouts: Spot 26012.45 (26,012.45 under D4), ATM 26000, Expiries 4, Strikes 81.
- IV runs from about 7.9% (calls above spot, near expiry) to about 13% (puts 5% below), ATM 8.58% on 29-DEC-26.

Crypto row: CRYPTO, BTC.
- Chips: 18-DEC-26, 19-DEC-26, 20-DEC-26, 21-DEC-26 (selected), 25-DEC-26, 26-DEC-26, 01-JAN-27, 29-JAN-27.
- Readouts: Spot 98,412.50, ATM 98000, Expiries 4, Strikes 21.

---

## 4. `/gex` GEX Dashboard (pages/GEXDashboard.tsx, 815 lines)

### 4.1 Who and why
An index options trader looking for the strikes where dealers' hedging is likely to pin or push price: open-interest walls, net gamma exposure per strike, and the five biggest of each. The docs: "Gamma exposure with OI walls, net GEX per strike and the top gamma strikes". It is read intraday, often with Auto on, to mark support and resistance for the session.

### 4.2 Priority
- 1440 x 900: the band, the six readouts, both wall charts side by side, and the three top-5 lists. The GEX Table starts at the fold and scrolls below it.
- 1024 x 768: the band, the readouts, both charts side by side as today; the top-5 lists start at the fold.
- 390 x 844: the band, the readouts, then one chart at a time behind two tabs labelled with the chart names ("OI Walls", "Net GEX Walls"). The lists and the table are below the fold.

### 4.3 Inventory
- Frame `py-6 space-y-4` (:498); header row stacks below sm (:500). h1 "GEX Dashboard" (:501).
- Controls (:503-587):
  - Exchange, 100 wide.
  - Underlying, 160 wide.
  - Expiry, 160 wide, placeholder "Expiry", disabled while empty.
  - Toggle button "Auto: ON" (default fill) / "Auto: OFF" (outline) (:575-582).
  - Button outline sm "Refresh" / "Loading..." (:584-587).
- Badges (:590-614), secondary:
  - "Spot: {formatIndian(spot, 2)}"
  - "Futures: {formatIndian(futures, 2)}", only when a futures price came back
  - "Lot Size: {formatIndian(lot, 0)}"
  - "PCR: {formatRatio}", which prints "-" when missing
  - "ATM: {formatStrike}"
  - "Net GEX: {compactIndian(total_net_gex)}"
- Charts, `grid grid-cols-1 lg:grid-cols-2 gap-4` (:618), each in a Card, Plotly 450 high:
  - **OI Walls**:
    - Title "{U} {EXPCODE} - OI Walls" (:307-308).
    - Grouped bars "Call OI (lots)" green #22c55e and "Put OI (lots)" red #ef4444, with OI in lots (`openInterestInLots`).
    - Hovers "Strike %{text}<br>CE OI: %{y:,}" and "...PE OI: ...".
    - X axis "Strike Price" with ticks at -45 degrees; y axis "Open Interest (lots)" (:335, :341).
    - Dashed ATM line with the label "ATM {strike}" (:281).
    - A legend under the plot.
  - **Net GEX Walls**:
    - Title "{U} {EXPCODE} - Net GEX Walls" (:432-433).
    - Bars blue #3b82f6 at 0 or above, orange #f97316 below.
    - Hover "Strike %{text}<br>Net GEX: %{y:,.2f}".
    - Y axis "Net GEX (gamma x open interest in units)" (:457-459).
    - The same ATM line. No legend.
  - Both use `PLOTLY_INDIAN_LOCALE`, x-unified hover, and a mode bar (:213-225).
- Chart states:
  - Loading: "Loading GEX data..." (:622-625, :647-650).
  - No data:
    - OI Walls: "No OI data available" when an expiry is set, otherwise "Select an underlying and expiry to view OI Walls" (:635-639).
    - Net GEX Walls: "No GEX data available" or "Select an underlying and expiry to view Net GEX" (:660-664).
- Top lists, `grid grid-cols-1 md:grid-cols-3 gap-4` (:672), three Cards with 14 semibold titles:
  - "Top Call OI (Resistance)": five rows "{i}. {strike}" in text2, value `compactIndian(lots)` in red.
  - "Top Put OI (Support)": the same, values in green.
  - "Top Net GEX Strikes": ranked by absolute net GEX, value signed with "+", blue or orange.
  
  Rows are 14 text with a hairline between them (:670-735).
- "GEX Table" (:738-806), scrolling at max 500 high, with a sticky header and a sticky footer. Columns:

  | Column | Align | Format |
  | --- | --- | --- |
  | Strike | left | `formatStrike`; the ATM row is tinted yellow and semibold, with a 12 yellow "ATM" after the strike |
  | Call GEX | right | red, `formatIndian` 2 decimals |
  | Put GEX | right | green, `formatIndian` 2 decimals |
  | Net GEX | right | 500 weight, "+" when 0 or above, blue or orange |

  Footer row "Total" with the three totals in the same formats. All 91 strikes are listed (45 each side, services/gex_service.py:47).
- Toasts (no category): `response.message || 'Failed to fetch GEX data'` (:157); `serverSentence(error, 'Failed to fetch GEX data')` (:161).

### 4.4 Markets
CRYPTO through the hook; the chain service handles it. Changes on the crypto row:
- "Lot Size: 1". OI "in lots" is OI divided by 1, because `oi_unit('CRYPTO')` is None, so F2 applies to "(lots)".
- The "Futures" badge appears only if Delta returns a dated future for the expiry. Draw it absent and mark it Check.
- `compactIndian` would print L and Cr above 1,00,000. The crypto sample stays below that, so the row draws plain grouped figures (D4 and finding 2 if larger values appear).

### 4.5 Today's layout and what is wrong
- At 1440 the two 450 charts sit side by side from about 290 to 815 (docs screenshot). The top-5 lists, which are the levels a trader writes down, start at the fold, and the GEX Table is a full screen further down.
- The colours contradict each other: calls green in the chart, red in the list and the table; puts the reverse. Net GEX uses blue and orange, which v3 gives to buy and sell.
- The ATM row is yellow, which v3 reserves for warning.
- Each chart repeats the underlying and expiry already shown in the controls, and a 14 Plotly title costs 50 px of each chart.

### 4.6 v3 layout
Desktop (1200 x 824):
- Control band 48: Exchange 96 · Underlying 160 · Expiry 160, then at the right "Auto: OFF" (0.2) and `Button` primary "Refresh".
- `StatStrip` md, six cells: Spot, Futures, Lot Size, PCR, ATM, Net GEX. Net GEX is a sign value in info or warning (D3), never profit or loss.
- Row 1, 412 high: two `SectionPanel`s side by side (600 each, hairline between).
  - The panel titles are the chart titles verbatim ("NIFTY 29DEC26 - OI Walls", "NIFTY 29DEC26 - Net GEX Walls"), moved from inside the plot to the 40 header, so the plot gets its full height. The OI Walls legend ("Call OI (lots)", "Put OI (lots)" with swatches) sits in the header's actions slot.
  - Body: local bar charts 600 x 372 in tokens (D1, D3).
  - The ATM line is 1px dashed accent with "ATM 26000" in mono 12 accent at its top.
  - Strike ticks in mono 12 text3 at -45 degrees, every fourth strike labelled.
- Row 2: three `SectionPanel`s (400 each) titled "Top Call OI (Resistance)", "Top Put OI (Support)" and "Top Net GEX Strikes". Each body is a `KeyValueList` (Ca27) density 28: label "1. 26100" (sans text2, keep the "{i}. " prefix), value mono right. Values in text (D1), except Net GEX in its sign token. Each panel is 40 + 5 x 28 = 180, so the row ends at 48 + 64 + 412 + 180 = 704, inside the 824 body.
- Row 3: `SectionPanel` "GEX Table", `DataTable` density 28, columns as in 4.3.
  - The ATM row is the DataTable current row (pressed ground, 2px accent rule), with a 12 accent "ATM" after the strike.
  - Footer "Total".
  - The panel header, the column header and the first two rows (the lowest strikes) show above the fold. The board continues below the fold with the full table (draw the 17 sample rows in ascending order; the real table has 91, 23,750 to 28,250).
- Mode bar and hover tooltips on a state board only.

Tablet (968 x 692): the band, the strip, the two charts side by side (484 each, about 340 high, every sixth strike labelled), then the lists at the fold.

Phone (390 x 644):
- Chip row 48: NFO, NIFTY, 29-DEC-26, "Auto: OFF" as a toggle chip, "Refresh" pinned.
- `KeyValueList` columns 2, three rows.
- `Tabs` (Ca1J) 36 with "OI Walls" and "Net GEX Walls". These are words taken from the chart titles: a v3 container, flagged as decision D6.
- The selected chart at 390 x 340.
- Then the three lists stacked, then the GEX Table (four columns fit at 12 text: 80 / 100 / 100 / 110).

States:
- "Loading GEX data..." in both panels.
- The no-expiry prompts.
- Auto on.
- A hover tooltip on Net GEX ("Strike 26,100", "Net GEX: 952.88").
- The error toast.

### 4.7 Sample data
Indian row: NFO, NIFTY, 29-DEC-26.
- Readouts: Spot 26,012.45, Futures 26,081.00, Lot Size 65, PCR 0.94, ATM 26000, Net GEX 1,069.
- Draw strikes 25,600 to 26,400. PCR 0.94 is the ratio of these 17 strikes' put and call OI (the same 17-strike window the owner approved on OptionChainPanel).

The chain, the charts and the GEX Table run in ascending strike order, as the service returns them (services/gex_service.py:83).

| Strike | Call OI (lots) | Put OI (lots) | Call GEX | Put GEX | Net GEX |
| --- | --- | --- | --- | --- | --- |
| 25,600 | 2,835 | 11,705 | 98.86 | 407.78 | -308.92 |
| 25,650 | 1,517 | 6,349 | 58.89 | 245.48 | -186.59 |
| 25,700 | 3,324 | 10,215 | 142.56 | 435.13 | -292.57 |
| 25,750 | 2,200 | 7,408 | 103.38 | 344.82 | -241.44 |
| 25,800 | 4,996 | 16,122 | 254.80 | 812.50 | -557.70 |
| 25,850 | 3,533 | 10,141 | 193.53 | 547.74 | -354.22 |
| 25,900 | 7,401 | 19,166 | 430.43 | 1,097.16 | -666.73 |
| 25,950 | 6,350 | 12,548 | 387.20 | 752.06 | -364.87 |
| 26,000 ATM | 15,210 | 17,819 | 965.00 | 1,130.53 | -165.53 |
| 26,050 | 10,525 | 8,673 | 673.23 | 547.11 | +126.12 |
| 26,100 | 21,520 | 6,762 | 1,380.82 | 427.94 | +952.88 |
| 26,150 | 9,722 | 3,717 | 615.39 | 232.19 | +383.20 |
| 26,200 | 19,790 | 5,632 | 1,214.09 | 341.35 | +872.74 |
| 26,250 | 8,864 | 2,050 | 517.30 | 118.39 | +398.92 |
| 26,300 | 14,781 | 2,797 | 804.71 | 151.02 | +653.68 |
| 26,350 | 6,910 | 1,142 | 343.85 | 56.52 | +287.33 |
| 26,400 | 13,564 | 1,612 | 604.03 | 71.65 | +532.37 |
| Total | | | 8,788.06 | 7,719.37 | +1,068.69 |

- Top Call OI (Resistance): 1. 26100 21,520 · 2. 26200 19,790 · 3. 26000 15,210 · 4. 26300 14,781 · 5. 26400 13,564.
- Top Put OI (Support): 1. 25900 19,166 · 2. 26000 17,819 · 3. 25800 16,122 · 4. 25950 12,548 · 5. 25600 11,705.
- Top Net GEX Strikes: 1. 26100 +953 · 2. 26200 +873 · 3. 25900 -667 · 4. 26300 +654 · 5. 25800 -558.

Crypto row: CRYPTO, BTC, 26-DEC-26.
- Readouts: Spot 98,412.50, Lot Size 1, PCR 0.87, ATM 98000, Net GEX 3. There is no Futures badge.
- Strikes 96,000 to 101,000 step 1,000, OI 300 to 2,400 lots.
- GEX cells are below 1 (e.g. 98000 Call GEX 0.41, Put GEX 0.29, Net GEX +0.12), because Delta OI is in contracts. Draw what the formula gives.

---

## 5. `/strikeprofile` Strike Profile (pages/StrikeProfile.tsx, 915 lines, with lib/strikeProfile.ts)

### 5.1 Who and why
A derivatives trader who wants gamma and delta exposure across many expiries at once, as a strike by expiry heatmap: where the walls are on each expiry, where total gamma flips sign, and the call and put walls. The docs: "GEX and DEX by strike and expiry, with per-expiry peaks, gamma flip and call/put walls". The release notes add "in rupees crore ... up to twenty expiries ... Each expiry costs one option chain request", which is why loading is slow and the loading sentence says so.

### 5.2 Priority
- 1440 x 900: the band, the units sentence, the info line, and both panes side by side (GEX left, DEX right) with their readouts and the ATM row plus about eight strikes either side. The outermost rows scroll inside each table.
- 1024 x 768: the band, the units sentence, the info line, and pane 1 (GEX). Pane 2 (DEX) is below the fold, as today (`2xl:grid-cols-2`).
- 390 x 844: the controls, the units sentence, and pane 1's controls and readouts with the first rows of its table; the table scrolls sideways with the Strike column pinned. Pane 2 follows below.
- The expiry list lives in a popover, as today.

### 5.3 Inventory
- Frame `py-6 space-y-4` (:700). The header stacks until xl: `flex flex-col gap-4 xl:flex-row` (:701).
- h1 "Strike Profile" (:703). Subtitle, 14 text2 (:704-707): "Gamma and delta exposure by strike and expiry, in rupees crore. GEX is per 1% move in the underlying; DEX is delta-weighted open interest."
- Controls (:709-864):
  - Exchange (aria-label "Exchange", 100 wide).
  - Underlying, 160 wide.
  - **Expiries popover button**, outline, 170 wide, disabled while the list is empty. Label "Expiries" (none chosen), "All {n} expiries", or "{k} of {n} expiries" (:692-697).
    - Popover body, 256 wide:
      - Top row of ghost buttons, 28 high: "All" (or "Nearest 20" when there are more than 20), "Nearest 6", "Nearest" (:780-805).
      - A checkbox list, max 288 high, scrolling, one row per raw code. Once 20 are checked, the unchecked rows dim to 50% and cannot be checked (:806-830).
      - Footer: "{n} selected" in 12 text2, and Button sm "Apply", disabled at 0 (:832-839).
    - Defaults: the first 6 (DEFAULT_EXPIRY_COUNT :55); maximum 20 (MAX_EXPIRIES :56).
  - Segmented "Panes" with options 1 and 2, default 2 (:843-852, :572).
  - "Auto: ON" / "Auto: OFF", 60 s (:854-859).
  - "Refresh" / "Loading..." (:861-863).
- Info line (:867-879), 14 text2:
  - "{U} spot {formatIndian(spot, 2)}", with the figure in 500 text
  - "As of {DD Mon YYYY, HH:MM} IST"
  - "{k} of {n} expiries loaded"
- Page states (:881-890), centred in a card:
  - While loading: "Loading {n} expiries. Each expiry is one option chain, so this can take a few seconds."
  - After a failed load: "No strike profile loaded".
  - Otherwise: "Select an underlying and expiries to view the strike profile".
- Panes, `grid gap-4 grid-cols-1 2xl:grid-cols-2` (:892). Pane 1 starts on GEX (:895), pane 2 on DEX (:904).
- Each **ProfilePane** (Card, padding 12, :309-543):
  - Row 1, segmented controls. Each has a 12 text2 label and buttons that fill with the primary colour when selected (local `Segmented` :86-122):
    - "Exposure": GEX | DEX
    - "View": Table | Chart, default Table
    - Table view only: "Peaks" All | Max | Off (default All), "Shade" Global | Per expiry (default Global)
  - Row 2, readouts: 12 uppercase text2 labels with 14 values.
    - "Net {GEX|DEX}" followed by the nearest loaded expiry's net, e.g. "+442 Cr", coloured by sign, then that expiry's short date "22 Dec". It shows "n/a" when there is none.
    - "Flip {level}", "C wall {level}", "P wall {level}". Levels use `formatIndian` 0 decimals, "n/a" when missing.
  - At row 2's right:
    - Segmented "Range": ±2% | ±5% | ±10% | All. The pane starts at ±2% (:145); the page loads ±5% (:571) and fetches more when a pane asks for a wider range.
    - In table view, an icon button "Copy table" (aria and title). Toasts "Table copied" or "Could not copy the table. Your browser blocked clipboard access." (:208-210).
  - Empty range: "No strikes in this range" (:409-412).
  - **Table view** (:426-541): max 70vh, scrolls both ways, dims to 70% while loading. Screen-reader caption "Net {GEX} in rupees crore by strike and expiry".
    - Header:
      - A sticky "Strike" column.
      - One column per expiry: "{n} DTE" (semibold) over "{d Mon}" (text2), e.g. "12 DTE" over "29 Dec". DTE is "n/a" when unknown.
    - Rows run from the highest strike at the top down to the lowest (`visibleStrikeIndexes` iterates downwards, lib/strikeProfile.ts:80-90).
      - The ATM (nearest-to-spot) row is bold, with dashed borders above and below.
      - Other strikes are text2.
    - Cells:
      - Value `formatExposure`: 1 decimal below 100, whole numbers to 999, then "K" and "L" with 1 decimal (lib/strikeProfile.ts:34-46).
      - Tint `withAlpha(colour, 0.04 + 0.6 x strength)`.
      - Peak cells are solid with white text and a glow.
      - "n/a" where a cell is unpriced and 0; an empty cell where the expiry has no data.
      - Cell title (tooltip), four lines: "{strike} {n} DTE ({d Mon})", "Net GEX: {±x} Cr", "Call GEX: {±x} Cr, OI {n}", "Put GEX: {±x} Cr, OI {n}". A fifth line, "Some open interest could not be priced", appears when it applies.
    - Footer: "Net {GEX}" (title "Sum of the strikes shown"), and per expiry the total, "0", or "n/a".
  - **Chart view** (:413-424):
    - Horizontal bars of net exposure summed over the shown expiries, one per strike.
    - Hover "Strike %{y:,}<br>Net GEX %{x:,.1f} Cr<br><br>{per-expiry breakdown}".
    - Dashed spot line labelled "Spot {x}"; dotted flip line labelled "Flip {x}" (:284).
    - X axis "Net GEX, Rs crore, sum of {n} expiries" (:298).
    - Height max(380, rows x 18 + 80) (:306). No mode bar.
- Colours (:64-67): GEX positive #3b82f6 (dark) or #2563eb (light), negative #ea580c; DEX positive #0d9488, negative #e11d48. The comment says they were "validated for colour-blind separation". Keep that property under D3.
- Toasts: `response.message || 'Failed to fetch strike profile'` (:57, :657); serverSentence with the same fallback (:661). Server sentences: "Select at least one expiry.", "No option data for this expiry.", "The underlying price is not available.", "No option data for these expiries.", "The strike profile could not be calculated. Try again."

### 5.4 Markets
CRYPTO through the hook; chains through `get_option_chain`. F1 is the big one: every figure says crore. Also F3 ("As of ... IST"). DTE counts calendar days. Draw both panes as on the Indian row with the crypto figures and a visible F1 note.

### 5.5 Today's layout and what is wrong
- Below 1536 the two panes stack, so at 1440 a trader sees only the GEX pane and must scroll for DEX. The page's main idea, comparing GEX and DEX, does not fit on a laptop.
- The header stacks until 1280, which pushes the panes down by another control row.
- Each table is max 70vh inside a page that also scrolls, so there are two scroll bars.
- The colours are blue and orange (buy and sell in v3), and teal and rose.
- "K" and "L" on crore values ("1.0K Cr") are thousand crore and lakh crore. That is the source's choice; keep it.

### 5.6 v3 layout
Desktop (1200 x 824):
- Control band 48: Exchange 96 · Underlying 160 · Expiries button 176 (`SelectTrigger` look, mono count) · Segmented (Ca1I) "Panes" 1 | 2 with a 12 text2 label · "Auto: OFF" · `Button` primary "Refresh".
- Info band 32: "NIFTY spot 26,012.45", "As of 17 Dec 2026, 14:35 IST", "6 of 6 expiries loaded", on a 24 gap, 12 text2 with mono figures.
- Units band 28: the subtitle sentence, 12 text2, one line (about 900 px at 12).
- Two panes side by side, 600 each, hairline between, 716 high, each a `SectionPanel` with no header:
  - Row 1 (32): Segmented "Exposure", "View", "Peaks", "Shade", 24 high, labels 12 text2. They are words, so `mono={false}`.
  - Row 2 (32): the readouts in micro labels with mono 14 values; Range Segmented and the copy `IconButton` (Ca1D, 24) at the right.
  - The table, local (DataTable has no heatmap cell):
    - Header 40 (two lines 12/16).
    - Rows 28, mono 12.
    - Sticky Strike column 72; expiry columns 84.
    - The ATM row as the current row (accent rule and dashed accent hairlines above and below, replacing the dashed text borders).
    - Footer 28.
    
    About 19 of the 21 rows show; the outer two scroll inside the pane.
  - Tints are alpha steps of info (positive) and warning (negative) (D3). Peaks are the solid token with onFill text.
- Expiry popover: `Popover` (Ca16) 256, padding 0:
  - Top row of three ghost `Button`s 28: "All" or "Nearest 20", "Nearest 6", "Nearest".
  - A list of `Checkbox` (Ca1L) rows 32 with mono codes; rows past 20 are disabled.
  - Footer "6 selected" and `Button` primary 28 "Apply" (the one primary inside the popover).
- Chart view on a state board: local horizontal bars, 600 wide.
  - Spot line dashed text2 with "Spot 26,012.45"; flip line dotted text2 with "Flip 25,908".
  - X axis title "Net GEX, Rs crore, sum of 6 expiries" in 12 text2.

Tablet (968 x 692): the band (fits), info 32, units 28 (one line at 12), then pane 1 full width (968; columns widen to 120). Pane 2 below the fold.

Phone (390 x 644):
- Chip row 48: NFO, NIFTY, "6 of 18 expiries", "Panes 2", Auto toggle; "Refresh" pinned.
- The info line wraps to two lines and the units sentence to three, 12 text2: about 88 together.
- Pane 1:
  - The two control rows wrap to three rows of 32.
  - The table scrolls sideways with Strike pinned at 64, expiry columns 72; about 7 rows above the fold.

States:
- The loading sentence.
- "No strike profile loaded".
- The expiry popover open, with 20 checked so the rest are dimmed.
- Chart view.
- "No strikes in this range".
- A cell tooltip.
- The two copy toasts.

### 5.7 Sample data
Indian row: NFO, NIFTY.
- 18 expiries; selected the nearest 6: 22-DEC-26, 29-DEC-26, 05-JAN-27, 12-JAN-27, 19-JAN-27, 25-JAN-27. Button "6 of 18 expiries".
- Info: "NIFTY spot 26,012.45", "As of 17 Dec 2026, 14:35 IST", "6 of 6 expiries loaded".
- Range ±2% shows 21 strikes, 26,500 at the top to 25,500. The ATM row is 26,000.
- Readouts, GEX pane: "Net GEX +442 Cr 22 Dec", "Flip 25,908", "C wall 26,100", "P wall 25,900".
- Readouts, DEX pane: "Net DEX +1.4K Cr 22 Dec", with the same Flip, C wall and P wall.

GEX pane (values as `formatExposure` prints them; the peaks are marked with *):

| Strike | 5 DTE 22 Dec | 12 DTE 29 Dec | 19 DTE 5 Jan | 26 DTE 12 Jan | 33 DTE 19 Jan | 39 DTE 25 Jan |
| --- | --- | --- | --- | --- | --- | --- |
| 26,500 | 97.0 | 375 | 140 | 94.9 | 62.9* | 178* |
| 26,450 | 43.0 | 127 | 43.9 | 28.8 | 18.8 | 52.6 |
| 26,400 | 165 | 382 | 124 | 79.5 | 51.1 | 142 |
| 26,350 | 108 | 205 | 63.0 | 39.3 | 25.0 | 68.9 |
| 26,300 | 290 | 461 | 136 | 83.1 | 52.3 | 143 |
| 26,250 | 202 | 279 | 79.0 | 47.7 | 29.7 | 81.2 |
| 26,200 | 488 | 604 | 166 | 99.2 | 61.5 | 167 |
| 26,150 | 230 | 262 | 70.7 | 41.8 | 25.8 | 70.2 |
| 26,100 | 601* | 649* | 173* | 102* | 62.6 | 170 |
| 26,050 | 99.8 | 80.6 | 21.3 | 12.5 | 7.7 | 20.9 |
| 26,000 | -138 | -111 | -29.2 | -17.2 | -10.6 | -28.8 |
| 25,950 | -308 | -252 | -67.1 | -39.6 | -24.5 | -66.5 |
| 25,900 | -410* | -454* | -122* | -72.5* | -45.0* | -123* |
| 25,850 | -203 | -238 | -65.4 | -39.1 | -24.4 | -66.7 |
| 25,800 | -294 | -371 | -104 | -63.0 | -39.5 | -108 |
| 25,750 | -115 | -159 | -45.9 | -28.1 | -17.7 | -48.9 |
| 25,700 | -124 | -191 | -56.8 | -35.2 | -22.4 | -62.2 |
| 25,650 | -69.5 | -121 | -37.1 | -23.4 | -15.0 | -41.9 |
| 25,600 | -100 | -198 | -63.2 | -40.4 | -26.2 | -73.6 |
| 25,550 | -41.1 | -93.4 | -31.1 | -20.2 | -13.3 | -37.5 |
| 25,500 | -77.6 | -205 | -71.0 | -47.2 | -31.3 | -88.9 |
| Net GEX | 442 | 1.0K | 324 | 203 | 128 | 347 |

DEX pane:

| Strike | 22 Dec | 29 Dec | 5 Jan | 12 Jan | 19 Jan | 25 Jan |
| --- | --- | --- | --- | --- | --- | --- |
| 26,500 | -107* | 132 | 141 | 149 | 133 | 464 |
| 26,450 | -42.0 | 42.7 | 44.8 | 46.6 | 41.3 | 143 |
| 26,400 | -67.5 | 217 | 153 | 146 | 124 | 419 |
| 26,350 | -38.5 | 121 | 81.5 | 75.9 | 63.9 | 214 |
| 26,300 | -39.1 | 344 | 199 | 177 | 145 | 481 |
| 26,250 | 2.7 | 247 | 130 | 112 | 90.0 | 295 |
| 26,200 | 81.5 | 640 | 309 | 258 | 205 | 665 |
| 26,150 | 64.8 | 327 | 151 | 123 | 97.1 | 313 |
| 26,100 | 463* | 1.1K* | 444* | 342* | 260* | 820* |
| 26,050 | 69.8 | 225 | 102 | 84.8 | 67.3 | 218 |
| 26,000 | 76.8 | 167 | 75.9 | 64.9 | 53.1 | 175 |
| 25,950 | -82.0 | -154 | -56.7 | -39.4 | -27.2 | -80.5 |
| 25,900 | -61.0 | -278* | -118* | -89.1* | -65.7* | -204* |
| 25,850 | 23.8 | -96.0 | -51.6 | -42.5 | -32.9 | -105 |
| 25,800 | 100 | -92.9 | -70.1 | -63.1 | -51.1 | -168 |
| 25,750 | 80.2 | 0.4 | -20.6 | -22.4 | -19.6 | -66.8 |
| 25,700 | 184 | 108 | 4.4 | -9.6 | -12.9 | -51.7 |
| 25,650 | 86.9 | 28.6 | -11.1 | -16.3 | -15.8 | -56.6 |
| 25,600 | 196 | 117 | -0.4 | -17.3 | -20.8 | -80.9 |
| 25,550 | 107 | 75.6 | 4.5 | -6.2 | -9.2 | -37.9 |
| 25,500 | 254 | 195 | 15.4 | -12.6 | -21.0 | -89.5 |
| Net DEX | 1.4K | 3.5K | 1.5K | 1.3K | 1.0K | 3.3K |

Crypto row: CRYPTO, BTC.
- 6 of 31 expiries: 18-DEC-26 to 21-DEC-26, 25-DEC-26, 26-DEC-26.
- "BTC spot 98,412.50".
- Strikes 96,000 to 101,000.
- Single-digit cells, e.g. "Net GEX +12.4 Cr 18 Dec", "Flip 97,640", "C wall 100,000", "P wall 96,000".
- Carry the F1 note on the board.

---

## 6. `/ivsmile` IV Smile (pages/IVSmile.tsx, 574 lines)

### 6.1 Who and why
An options trader reading one expiry's implied volatility across strikes: how steep the put skew is, where the smile bottoms out, and how call and put IV differ strike by strike. The docs: "Call and put IV curves, ATM IV and skew analysis". The ATM IV and the 25-delta skew readouts are the two numbers they quote.

### 6.2 Priority
- 1440 x 900: the band, the four readouts, the smile chart, and the "IV Near ATM" table beside it with the ATM row in view.
- 1024 x 768: the same, side by side but narrower.
- 390 x 844: the controls, the readouts, the chart. The table is below the fold.

### 6.3 Inventory
- Frame `py-6 space-y-4` (:371); header stacks below sm (:373). h1 "IV Smile" (:374).
- Controls:
  - Exchange (:379).
  - Underlying, 160 wide (:405).
  - Expiry, 160 wide, placeholder "Expiry" (:437).
  - "Auto: ON" / "Auto: OFF", 30 s, default off (:454, :67).
  - "Refresh" / "Loading..." (:458-459).
- Badges (:465-485):
  - "Spot: {formatIndian(spot, 2)}"
  - "ATM: {formatStrike}"
  - "ATM IV: {x.xx%}", only when present; the average of the ATM call and put IV
  - "Skew (25d): {+x.xx%}", only when present, with "+" when above 0. It is put IV minus call IV at about 5% out of the money on each side (services/iv_smile_service.py:143-168).
- Chart (:488-509), Plotly 500 high:
  - Title "{U} {EXPCODE} - IV Smile" (:310).
  - Lines "Call IV" blue #3b82f6 and "Put IV" red #ef4444.
  - Hovers "Strike: %{x:,}<br>Call IV: %{y:.2f}%" and "...Put IV..." (:249-263).
  - Dashed spot line labelled "Spot {formatIndian(spot, 2)}" (:286); dotted ATM line (:302).
  - Axes "Strike Price" and "Implied Volatility (%)" with a % suffix (:332, :339).
  - Indian locale, mode bar on.
- Chart states:
  - Loading: "Loading IV Smile data..." (:492).
  - "No IV data available" when an expiry is set, else "Select an underlying and expiry to view IV Smile" (:504-506).
- "IV Near ATM" card (:513-570): every strike within 5% of ATM that has an IV. With 25 strikes a side (services/iv_smile_service.py:43) that is about 51 rows. The table is not capped and scrolls with the page. Columns:

  | Column | Align | Format |
  | --- | --- | --- |
  | Strike | left | "(ATM)" in 12 text2 after the ATM strike; that row tinted muted, 500 |
  | Call IV | right | header and cells blue, `formatPercent` 2 decimals, "-" when missing |
  | Put IV | right | header and cells red, "-" when missing |
  | Diff (PE-CE) | right | "+" above 0; red above 0, blue below, text2 at 0; "-" when missing |

- Toasts: `response.message || 'Failed to fetch IV Smile data'` (:155); serverSentence with the same fallback (:159).

### 6.4 Markets
CRYPTO through the hook; the chain service handles it. No wording changes; grouping per D4.

### 6.5 Today's layout and what is wrong
- The 500 chart and a 51-row table stack vertically. At 1440 the table's ATM row, the most useful row, is two screens down.
- The call and put colours are blue and red (buy and loss in v3) and disagree with the OI pages.
- Diff colours red for positive, which reads as a loss.

### 6.6 v3 layout
Desktop (1200 x 824):
- Control band 48: Exchange 96 · Underlying 160 · Expiry 160 · "Auto: OFF" · `Button` primary "Refresh".
- `StatStrip` md: Spot, ATM, ATM IV, Skew (25d). Skew is a sign value in info or warning (D3).
- Work row, 712 high:
  - Left: `SectionPanel` titled "NIFTY 29DEC26 - IV Smile" (moved from the plot), with the legend "Call IV" and "Put IV" in the header actions. Body 800 x 672: local lines, calls in profit and puts in loss (D1), 1.5px, with point markers at 4. Spot line dashed text2 with "Spot 26,012.45"; ATM line dotted accent.
  - Right: `SectionPanel` "IV Near ATM", 400 wide. `DataTable` density 28, columns as in 6.3, IV figures mono and the column headers in text3 (no tint).
    - The ATM row is the current row, with "(ATM)" kept.
    - Diff is in info or warning (D3).
    - The table scrolls inside the panel and opens with the ATM row centred.

Tablet (968 x 692): the band, the strip, then the chart 600 and the table 368 side by side, about 580 high.

Phone (390 x 644):
- Chip row 48 with "Refresh" pinned.
- `KeyValueList` columns 2, two rows.
- The chart at 390 x 360.
- "IV Near ATM" below. Four columns fit at 12: 88 / 96 / 96 / 98.

States: loading, the no-expiry prompt, a hover tooltip, Auto on, and the error toast.

### 6.7 Sample data
Indian row: NFO, NIFTY, 29-DEC-26.
- Readouts: Spot 26,012.45, ATM 26000, ATM IV 8.58%, Skew (25d) +5.81% (put IV 13.14% at 24,700, call IV 7.33% at 27,300).
- Smile and table rows (draw 25,600 to 26,400; the real table runs 24,750 to 27,250):

The table runs in ascending strike order, as the chain does.

| Strike | Call IV | Put IV | Diff (PE-CE) |
| --- | --- | --- | --- |
| 25,600 | 9.65% | 9.81% | +0.16% |
| 25,700 | 9.37% | 9.53% | +0.16% |
| 25,800 | 9.11% | 9.27% | +0.16% |
| 25,900 | 8.87% | 9.03% | +0.16% |
| 25,950 | 8.75% | 8.91% | +0.16% |
| 26,000 (ATM) | 8.58% | 8.58% | 0.00% |
| 26,050 | 8.57% | 8.69% | +0.12% |
| 26,100 | 8.47% | 8.59% | +0.12% |
| 26,200 | 8.28% | 8.40% | +0.12% |
| 26,300 | 8.10% | 8.22% | +0.12% |
| 26,400 | 7.94% | 8.06% | +0.12% |

Crypto row: CRYPTO, BTC, 26-DEC-26.
- Readouts: Spot 98,412.50, ATM 98000, ATM IV 15.71%, Skew (25d) +1.84%.
- Call IV runs 16.29% at 96,000 down to 15.31% at 101,000; Put IV runs 0.30 above.

---

## 7. `/oiprofile` OI Profile (pages/OIProfile.tsx, 621 lines)

### 7.1 Who and why
A trader who wants price and positioning in one picture: futures candles on the left, and at the same price levels, call and put open interest and today's change in it. The docs: "Futures candlesticks with an OI butterfly and daily OI change across strikes". It is read to see where fresh writing is building as price moves.

### 7.2 Priority
- 1440 x 900: the band, the six readouts, and the whole composite figure (candles, OI butterfly, change butterfly sharing one price axis) to the fold.
- 1024 x 768: the same, narrower.
- 390 x 844: the controls, a compact readout block, and one of the three sub-plots at a time (decision D7) with the shared price axis.

### 7.3 Inventory
- Frame `py-6 space-y-4` (:471); header stacks below sm (:473). h1 "OI Profile" (:474).
- Controls:
  - Exchange (:479).
  - Underlying, 160 wide (:505).
  - Expiry, 160 wide, disabled while empty (:534-537).
  - Interval, 100 wide, placeholder "Interval" (:551). Default "5m" (:92); the offered list from `/oiprofile/api/intervals` is limited to 1m, 5m and 15m. Days follow the interval: 1m gets 1 day, 5m gets 5, 15m gets 7 (INTERVAL_DAYS :32-36).
  - "Refresh" / "Loading..." (:563-564).
- Badges (:569-593):
  - "Spot: {spot.toFixed(1)}"
  - "ATM: {atm}" (raw)
  - "Lot Size: {n}"
  - "Futures: {symbol}", only when present
  - "Interval: {i}"
  - "Candles: {n}"
- Chart (:596-617): one Plotly figure, 700 high, title "{U} {EXPCODE} - Futures with OI Profile" (:401).
  - Candles take x domain 0 to 0.48 (:418), on a category axis with labels every Nth candle in "DD-Mon HH:MM", axis title "Time" (:424). Up candles green, down red; the series name is the futures symbol.
  - The OI butterfly takes 0.50 to 0.74 (:429), titled "CE <-> PE OI" (:434). CE OI bars to the right in green #22c55e, PE OI to the left in red #ef4444, horizontal. Hovers "<b>%{y} CE</b><br>OI: %{x:,.0f}" and the PE equivalent (:321, :335).
  - The change butterfly takes 0.76 to 1 (:442), titled "CE <-> PE Change (D)" (:447). CE change #86efac and PE change #fca5a5. Hovers "...Change: %{x:,.0f}" (:348, :362).
  - Shared y axis "Price / Strike" (:456). Dashed ATM line yellow #eab308 across all three, labelled "ATM {strike}" (:390).
  - No Indian locale config, so hovers group internationally.
- States: "Loading OI Profile data..." (:600); "No data available" when an expiry is set, else "Select an underlying and expiry to view OI Profile" (:612-614).
- Toasts:
  - A warning with the server's message when present (:204). Its form: "Loading the previous day's OI took too long, so the daily OI change is shown for {loaded} of {requested} option contracts. Refresh in a minute to load the rest."
  - `response.message || 'Failed to fetch OI Profile data'` (:206).
  - serverSentence with the same fallback (:210).

### 7.4 Markets
CRYPTO through the hook. The service uses the perpetual as the futures series (services/oi_profile_service.py:91-94), so "Futures: BTCUSDFUT" and "Lot Size: 1". The 24/7 session gives many more candles (5m over 5 days = 1,440). "(D)" means the change against the previous day; on crypto that day boundary is a Check.

### 7.5 Today's layout and what is wrong
- The three sub-plots keep fixed fractions of a 1248 column (about 600 / 300 / 300) at any width. On a phone each butterfly is about 85 wide and unreadable.
- The 700 figure starts below a wrapping controls row and a badge row, so at 1440 its lower part is under the fold.
- The ATM line is yellow (warning in v3). Calls and puts are green and red, as on the GEX page.
- Spot is printed with one decimal and no grouping; the hovers use a different grouping from every other options page.

### 7.6 v3 layout
Desktop (1200 x 824):
- Control band 48: Exchange 96 · Underlying 160 · Expiry 160 · Interval 88 · `Button` primary "Refresh".
- `StatStrip` md: Spot, ATM, Lot Size, Futures (mono symbol), Interval, Candles.
- `SectionPanel` titled "NIFTY 29DEC26 - Futures with OI Profile" (moved from the plot). Body 1200 x 672, drawn locally as three tiles on 1px hairlines that share one price scale at the right edge (mono 12 text3):
  - Candles, 576 wide (48%), in profit and loss. Time labels in mono 12 text3, the axis title "Time" in 12 text2.
  - The OI butterfly, 288 wide, titled "CE <-> PE OI" in 12 text2 at its top. CE to the right in profitSoft, PE to the left in lossSoft (D1).
  - The change butterfly, 288 wide, titled "CE <-> PE Change (D)", at a lower alpha. Negative changes point the other way.
  - The ATM line is 1px dashed accent across all three, with "ATM 26000" in mono 12 accent.
  - The y title "Price / Strike" sits vertically at the far right.

Tablet (968 x 692): the band, the strip, and the figure at 968 x about 560 (466 / 233 / 233).

Phone (390 x 644):
- Chip row 48 (NFO, NIFTY, 29-DEC-26, 5m) with "Refresh" pinned.
- `KeyValueList` columns 2, three rows.
- `Tabs` 36 labelled "Futures", "CE <-> PE OI" and "CE <-> PE Change (D)". These words come from the badge label and the two axis titles (decision D7).
- One sub-plot at 390 x 420 with the shared price axis at the right.

States: loading, the no-expiry prompt, the warning toast about previous-day OI, and a hover on a butterfly bar.

### 7.7 Sample data
Indian row: NFO, NIFTY, 29-DEC-26, 5m.
- Readouts: Spot 26012.5 (26,012.5 under D4), ATM 26000, Lot Size 65, Futures NIFTY29DEC26FUT, Interval 5m, Candles 289. That is 14, 15 and 16 Dec in full plus 17 Dec to 14:35.
- Futures closes near 26,081.00 on the last candle, day range 25,940 to 26,110.
- Chain 25,000 to 27,000 (20 strikes a side). Draw at least 25,600 to 26,400 with CE OI = GEX sample lots x 65. Examples:
  - 26,100 CE OI 1,398,800
  - 26,200 CE OI 1,286,350
  - 25,900 PE OI 1,245,790
  - 26,000 CE OI 988,650, PE OI 1,158,235
- Change (D) examples: 26,100 CE +312,975; 26,200 CE +248,560; 25,900 PE +287,105; 26,000 PE +201,890; 25,800 CE -41,600.

Crypto row: CRYPTO, BTC, 26-DEC-26, 5m.
- Readouts: Spot 98,412.5, ATM 98000, Lot Size 1, Futures BTCUSDFUT, Interval 5m, Candles 1440.

---

## 8. `/arbitrage` Arbitrage (pages/Arbitrage.tsx, 766 lines)

### 8.1 Who and why
A trader running futures calendar spreads on NFO and MCX. The page streams bid and ask for every near, next and third-month future, ranks the pairs by the spread they could actually trade now, and places both legs as one basket. The docs: "Real-time futures calendar-spread scanner across NFO and MCX, ranked by executable bid and ask spread", added in 2.0.1.5. This is the only page in the family that places orders, so it is the one where Live and Analyzer must be unmistakable.

### 8.2 Priority
- 1440 x 900: the page band (description, feed status, Refresh universe), the filters as one band, and the ranked table with about 14 rows above the fold.
- 1024 x 768: the same; about 10 rows.
- 390 x 844: the feed status, a "Filters" button opening a sheet, and the ranked rows as two-line rows with their "Trade" buttons.
- The Trade dialog opens over the page (on the phone, as a bottom sheet).

### 8.3 Inventory
- Frame `py-6 space-y-6` (:424). Header `flex flex-wrap items-start justify-between` (:425).
  - h1 "Arbitrage" (:427).
  - Subtitle, text2 (:428-431): "Realtime futures calendar-spread scanner (NFO & MCX). Ranks near-vs-next and near-vs-third month pairs by executable bid/ask spread."
  - Connection badge (:416-421), one of:
    - "REST fallback (after-hours)" (secondary)
    - "Live" (emerald fill)
    - "Authenticating…" (secondary)
    - "Connecting…" (outline)
  - Button outline sm "Refresh universe" / "Loading…" (:435-437).
- "Filters" card (:440-507), CardTitle "Filters", grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4` (:446):
  - "Exchange": Select, "All" plus the exchanges found (NFO, MCX). Default All (:173).
  - "Pair type": Select with "All", "Near vs Next", "Near vs Third". Default All.
  - "Min spread %": number, step 0.05, placeholder "e.g. 0.5". Empty by default.
  - "Underlying": text input, placeholder "Search e.g. NIFTY".
  - Switch "Two-sided quotes only", off by default (:177).
- "Opportunities" card (:509-612). CardTitle "Opportunities" with the meta "{visible} of {total} pairs", plus " · universe {toLocaleTimeString()}" once the universe has a time (:512-516).
  - Error: `universeError` in the destructive colour, centred: `res.message` or "Failed to load arbitrage universe" (:191-201).
  - Loading: "Loading futures universe…".
  - Table columns (:528-540):

  | Column | Align | Content |
  | --- | --- | --- |
  | # | left, 40 wide | rank, text2 |
  | Underlying | left | freshness dot (emerald when a tick arrived in the last 6 s, title "Live", else grey, title "Stale / no recent tick") then the name, 500 |
  | Exch | left | code |
  | Type | left | outline badge "Next" or "Third" |
  | Near (bid/ask) | left | expiry in 12 text2 above "{bid} / {ask}" |
  | Far (bid/ask) | left | the same |
  | Net | right | executable credit, tabular |
  | Spread % | right | semibold, "x.xx%", emerald above 0, red below |
  | Direction | left, 12 | "Sell far / Buy near" or "Buy far / Sell near" |
  | Trade | right | outline sm "Trade", disabled with no spread |

  - Missing figures print "—" (:98, :591, :594).
  - Sorted by Spread % from high to low, with pairs that have no spread last (:255-260).
  - Empty row: "No pairs match the current filters (or no live quotes yet)." (:546).
- **Trade dialog** (:615-762), max-w-lg (512):
  - Title "{U} calendar spread" (fallback "Spread order").
  - Description "Two-leg basket order. BUY leg is executed before the SELL leg for margin efficiency."
  - "Direction" Select: "Sell far / Buy near (capture far premium)" or "Buy far / Sell near".
  - A three-column row:
    - "Lots": number, min 1, step 1, default "1"
    - "Price type": LIMIT or MARKET, default LIMIT
    - "Product": NRML or MIS, default NRML
  - The leg box (bordered, padding 12, 14 text):
    - Each leg: a BUY (default fill) or SELL (destructive) badge, the symbol, and at the right "{qty} ({lots}×{lot})".
    - Under each leg, with LIMIT only, a number input with placeholder "Near leg limit price" / "Far leg limit price", step = tick (0.05 fallback). It is prefilled from the quote: ask for a buy, bid for a sell, rounded to tick, as `String(number)` (so 26081.50 shows "26081.5").
    - Line "Executable net {net} · {x.xx%} of near mid".
  - Footer: "Cancel" (outline), "Place spread order" / "Placing…".
- Toasts:
  - 'API key not found. Generate one at /apikey'
  - 'Lots must be a positive whole number'
  - 'Missing lot size for one of the legs'
  - 'Enter valid limit prices for both legs'
  - Success "Spread order placed: {ok}/{n} legs", with " (analyzer)" appended in Analyze mode, category `orders` (:403)
  - `res.message || 'Basket order failed'`
  - serverSentence of the error or 'Failed to place spread order'
  
  The basket goes out with the strategy tag `calendar_arbitrage` (:399).

### 8.4 Markets
Indian only (0.8). No crypto row. A crypto trader who opens it sees "0 of 0 pairs" and the empty-row sentence. Do not draw that as a board unless the owner asks.

### 8.5 Today's layout and what is wrong
- The Filters card takes about 150 px (title, labels above inputs).
- The ranked table, the reason for the page, starts about 380 down. With two-line cells and the default row padding, about six rows show above a 900 fold, on a page that re-ranks every 750 ms.
- The "Live" connection badge is an emerald fill, which in v3 would compete with the "LIVE" mode plate in the top bar. In Analyze mode the page would show both "ANALYZE" and "Live".
- The dialog's side badges are the default and destructive variants, so BUY reads as the app's neutral fill and SELL as an error.
- The missing value is an em dash.

### 8.6 v3 layout
Desktop (1200 x 824):
- Page band 56 (the books-a page band):
  - At the left, the subtitle in 14 text2, one line (about 1,000 px).
  - At the right, the feed status as the books-a "Live feed" treatment: outline `Tag` with a 6 dot, the word unchanged ("Live" with a profit dot; "REST fallback (after-hours)" with a warning dot; "Authenticating…" and "Connecting…" with a text3 dot). It must never look like the mode plate (a plate is filled or dashed and uppercase; this is a quiet outline tag in sentence case).
  - Then `Button` secondary 32 "Refresh universe".
- `FilterBar` (Ca31) band 48:
  - A micro label "Filters" first.
  - Exchange `SelectTrigger` 112 ("All").
  - Pair type 144 ("All").
  - "Min spread %" Input number 96, placeholder "e.g. 0.5", the label inline.
  - Underlying `Input` search 200, placeholder "Search e.g. NIFTY".
  - `Switch` (Ca1K) with the label "Two-sided quotes only".
  - Labels sit inline before each control as 12 text2, not above.
- `SectionPanel` "Opportunities" with `meta` "6 of 486 pairs · universe 2:35:08 pm". Body: `DataTable` density 44 (two-line cells), columns and widths:
  - # 40, Underlying 160 (`SymbolCell` without its exchange tag, plus the freshness dot as a 6 `StatusPill`-style dot), Exch 64 (neutral mono `Tag`), Type 72 (neutral outline `Tag`).
  - Near (bid/ask) 180 and Far (bid/ask) 180: expiry 12 text3 over mono 14 "{bid} / {ask}".
  - Net 96 (mono), Spread % 96 (`SignedValue` profit or loss), Direction 176 (12 text2), Trade 72 (`Button` outline 24 "Trade", always visible).
  - Fourteen rows above the fold, then scrolling.
  - Missing figures `--`. A stale row's dot is text3 and its Trade button is disabled.
- Trade dialog: `Dialog` (Ca15) width 480 on the scrim.
  - Fields use `Field` (Ca1O) `labelStyle="calm"`.
  - Direction `SelectTrigger`.
  - A three-column row: Lots `Input` number, Price type `SelectTrigger` mono, Product `SelectTrigger` mono.
  - The leg box as a raised panel:
    - BUY and SELL as `Tag` tone buy and sell, solid, mono, then the symbol in mono 14/500.
    - Quantity "65 (1×65)" in mono text2 at the right.
    - Limit inputs `Input` number 32.
    - The executable line in 12 text2 with mono figures.
  - Footer "Cancel" (secondary) and "Place spread order" (primary, ink).
  
  Draw it in Live and in Analyzer. In Analyzer the frame's tape and the mode plate carry the warning; the dialog adds nothing.

Tablet (968 x 692):
- Page band 64 (the subtitle wraps to two lines).
- FilterBar 48 (it fits at 968).
- Table at 12 text with 12 cell padding: # 32, Underlying 120, Exch 56, Type 64, Near 160, Far 160, Net 88, Spread % 80, Direction 128, Trade 64 = 952. If that overruns, scroll horizontally with # and Underlying pinned.

Phone (390 x 644):
- Page band: the subtitle (four lines, 12 text2) and the feed tag. "Refresh universe" as a 36 secondary button.
- A 48 row with a "Filters" button (opens a bottom sheet with the five controls) and the meta "6 of 486 pairs".
- Rows as `PhoneListRow` (Ca52):
  - Line 1: dot, underlying, Type tag, Exch tag; Spread % at the right.
  - Line 2: Near and Far "{bid} / {ask}" with their expiries, Net, and Direction.
  - "Trade" as a 36 outline button at the row's right on line 2 (44 hit area).
- The dialog becomes a bottom sheet, 390 wide, with "Place spread order" full width at 44.

States:
- "Loading futures universe…".
- The error line.
- The empty row.
- "REST fallback (after-hours)".
- The dialog in LIMIT and in MARKET (no price inputs).
- Each validation toast.
- The success toast in Live and in Analyzer.

### 8.7 Sample data
Indian only. Universe 486 pairs. Meta "6 of 486 pairs · universe 2:35:08 pm" (filtered by the board's search, or show "486 of 486 pairs"). The time is the browser locale; this is the en-IN form.

| # | Underlying | Exch | Type | Near (bid/ask) | Far (bid/ask) | Net | Spread % | Direction |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | NIFTY | NFO | Third | 29-DEC-26 26080.50 / 26081.50 | 30-MAR-27 26532.00 / 26538.50 | 450.50 | 1.73% | Sell far / Buy near |
| 2 | GOLDM | MCX | Next | 05-JAN-27 128410.00 / 128414.00 | 05-FEB-27 129236.00 / 129245.00 | 822.00 | 0.64% | Sell far / Buy near |
| 3 | NIFTY | NFO | Next | 29-DEC-26 26080.50 / 26081.50 | 25-JAN-27 26232.00 / 26234.00 | 150.50 | 0.58% | Sell far / Buy near |
| 4 | BANKNIFTY | NFO | Next | 29-DEC-26 58402.00 / 58405.20 | 25-JAN-27 58731.40 / 58736.00 | 326.20 | 0.56% | Sell far / Buy near |
| 5 | RELIANCE | NFO | Next | 29-DEC-26 1546.10 / 1546.40 | 25-JAN-27 1545.20 / 1546.80 | -0.70 | -0.05% | Buy far / Sell near |
| 6 | NIFTYNXT50 | NFO | Next | 29-DEC-26 -- / -- | 25-JAN-27 -- / -- | -- | -- | -- |

Rows 1 to 5 are fresh (profit dot). Row 6 is stale and its Trade button is disabled. Under D4, prices group the Indian way (26,080.50; 1,28,410.00).

Dialog for row 1:
- Title "NIFTY calendar spread".
- Direction "Sell far / Buy near (capture far premium)", Lots 1, Price type LIMIT, Product NRML.
- BUY NIFTY29DEC26FUT "65 (1×65)", price "26081.5".
- SELL NIFTY30MAR27FUT "65 (1×65)", price "26532".
- "Executable net 450.50 · 1.73% of near mid".

Toasts: "Spread order placed: 2/2 legs" (Live) and "Spread order placed: 2/2 legs (analyzer)" (Analyzer).

---

## 9. Decisions for the owner (draw the recommendation, and label each board that shows one)

- D1. Series colours (0.6). Calls in profit and puts in loss everywhere, following OptionChainPanel. Straddle and reference lines in ink tones. The GEX top lists and the GEX Table in plain text.
- D2. Trade Log types as neutral tags, or ADJUSTMENT in warning.
- D3. Signs of non-money quantities (net GEX, DEX, skew, IV diff) in info and warning, with heatmap alpha steps, instead of the source's blue and orange or teal and rose.
- D4. Figures grouped for their market everywhere (0.7), including the sites that print raw `toFixed` today.
- D5. Straddle PnL has no empty-state text before the first Simulate. Leave it empty, or add one sentence (new copy; owner to approve the words).
- D6. GEX on the phone: the two charts behind Tabs labelled "OI Walls" and "Net GEX Walls".
- D7. OI Profile on the phone: the three sub-plots behind Tabs labelled "Futures", "CE <-> PE OI" and "CE <-> PE Change (D)", instead of today's fixed fractions.
- D8. Arbitrage's missing figure "—" drawn as `--`, IV Smile's and the Trade Log's "-" as `--` (0.9).
- D9. Moving each Plotly title ("{U} {EXPCODE} - OI Walls" and the rest) out of the plot into the panel header, unchanged.
- D10. The Straddle Chart's empty left price scale hidden while Spot and Synthetic Fut are off (1.5).

## 10. Boards to draw

- Per route, Indian: desktop 1440 x 900, tablet 1024 x 768, phone 390 x 844, each in Live dark, Live light and Analyzer.
- Crypto broker row: desktop only, three looks, for Straddle Chart, Straddle PnL, Vol Surface, GEX Dashboard, Strike Profile, IV Smile and OI Profile. Each carries the F1 to F4 notes that apply. There is no crypto row for Arbitrage.
- State boards, each in one look, rotating the looks:
  - The Underlying combobox open (once, on Straddle Chart).
  - Each page's loading state and its first-visit prompt.
  - One error toast per page.
  - Straddle Chart with Spot and Synthetic Fut on.
  - Straddle PnL simulating.
  - Vol Surface with 8 expiries selected and the leave-out warning toast.
  - GEX with Auto on and a Net GEX hover.
  - Strike Profile: the expiry popover at 20, chart view, "No strikes in this range", a cell tooltip, the copy toasts.
  - IV Smile hover.
  - OI Profile: the previous-day OI warning toast.
  - Arbitrage: the Trade dialog (Live and Analyzer), MARKET, the validation toasts, the success toast in Analyzer, "REST fallback (after-hours)", the empty row, the universe error.

Draw the fold line on every desktop and tablet board (BooksShell `fold`).
