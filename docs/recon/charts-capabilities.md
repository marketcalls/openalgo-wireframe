# Recon: chart engine capabilities for /trading (openalgo-charts 2.7.5)

A read-only gap analysis for the v3 redesign of `/trading`. It covers three things:

- what the chart engine can show a trader;
- what `/trading` wires up today;
- what the v3 Paper design already has.

The redesign is skin only, so section 3 lists engine features that are out of scope unless the owner opts in.

Written 2026-12-17. Nothing was run and nothing was edited apart from this file.

## How to read the references

| Prefix | Means |
| --- | --- |
| `docs/x.mdx:n` | `openalgo-charts/website/pages/docs/x.mdx`, line n |
| `engine src/...` | `openalgo-charts/src/...` (version 2.7.5, `package.json:3`) |
| no prefix (for example `lib/trading/terminal.ts:2580`) | `openalgo/frontend/src/...`. The app pins `"openalgo-charts": "2.7.5"` (`frontend/package.json:64`) |
| v3 component names | Paper components from `registry/*.json`. `ChartCanvas` is the shared `Ca1` described in `DESIGN-SPEC.md` section 2 |

**Who draws each thing.** Every row in the table says which of three owners draws the surface:

- **[canvas]**: the engine paints it on the chart canvas. It can only be restyled through engine options and the theme.
- **[engine DOM]**: DOM from the engine's widget tier, mounted by the app. It is styled through `--oac-*` tokens.
- **[app]**: React DOM in `frontend/src`. It is fully restylable.

### The fact that shapes everything below

`/trading` builds each pane on the bare engine, `createChart(...)` at `lib/trading/terminal.ts:2580`. It does not use the packaged widget, `createWidget`. That call appears only in `components/chart/OpenAlgoChart.tsx:29`, which serves `/historify/charts` and is out of scope.

Two consequences:

- **The engine's own top bar, drawing rail, status line, right-click menu, Objects panel, watchlist, news, shortcuts panel and mobile layout are not on `/trading`.** The app draws its own chrome around the canvas.
- **Only four engine DOM surfaces appear on `/trading`:**
  - the bottom bar (`lib/trading/bottomBar.ts:305`);
  - the Data window body (`components/trading/DataWindowPanel.tsx:43`);
  - the Go to dialog and the timezone menu that open from the bottom bar (`lib/trading/bottomBar.ts:298`, `:337`);
  - the engine alert editor, which is only a fallback (`lib/trading/terminal.ts:4622`). It is never reached on `/trading` because `ChartPane` passes `onAlerts` (`components/trading/ChartPane.tsx:591`), which opens the app's own dialog.

---

## 1. Capability table

The table has one row per capability, grouped by area. In the "wired" column, "not wired" means no evidence was found in `frontend/src`. "Unverified" means the evidence is indirect.

### A. Canvas, readouts and scales

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Price series and chart types [canvas] | 19 types in 4 groups. Bars (OHLC), Candles, Hollow Candles, Volume Candles, High-Low / Line, Line + Markers, Step, Area, HLC Area, Baseline / Heikin Ashi, Renko, Range Bars, Line Break, Point & Figure, Kagi / Time Price Opportunity, Session Volume Profile | docs/chart-types.mdx, docs/transforms.mdx, docs/series-and-styling.mdx | Yes. `lib/trading/chartTypes.tsx:33-126`; series built at `lib/trading/terminal.ts:2689-2694` | ChartTypeMenu (menu). ChartCanvas draws only candles, line and area | Kagi (Thick/Thin) and P&F (X/O) have their own colour pairs in Chart settings > Price. Every other type takes its colours from the theme. |
| A2 | Box-type settings (Renko, Point & Figure) [app over engine transform] | A gear beside the chart type, with tooltip "{type} settings" / "Box size, reversal and colours". It opens the dialog "Renko settings" or "Point & Figure settings": Colors; "Brick size" / "Box size" with Absolute or Percent and placeholder "Auto" ("Blank or 0 sizes it from the loaded history"); Construction with "Close only" / "High and low"; a reset ("Restore the size, construction and colours to their defaults"); validation lines such as "Enter a number above 0" | docs/transforms.mdx | Yes. Gear at `ChartPane.tsx:1221`, dialog at `:1632`; labels in `BoxChartSettingsDialog.tsx:45-46, 62-63, 89-101, 298, 384, 409-410, 436` | **missing** (no gear in TerminalToolbar, no dialog) | Only shown when Renko or P&F is the type. |
| A3 | Profiles: TPO and session volume profile [canvas] | TPO letters or blocks with POC and value area (engine `MarketProfile`), and per-session volume histograms. Right-click on a session shows the session date as a header row, then "Split this session" / "Unsplit this session". Chart settings > Price is replaced by profile fields with a description line: "Volume is estimated from the loaded OHLCV bars. Up/Down volume follows candle direction." or "Each letter represents a time block at a price. Profiles use the loaded intraday history." | docs/market-profile.mdx, docs/volume-profile.mdx, docs/profiles-and-orderflow.mdx | Yes. Types at `chartTypes.tsx:119-125`; drawn by `lib/trading/chartProfiles.ts:228, 942-948`; menu at `chartProfiles.ts:856-857` and `ChartPane.tsx:1939-1947`; settings at `lib/trading/profileSettingsView.ts:5-25` | ChartTypeMenu lists them. **Canvas, menu rows and the settings variant are missing** | Profile colours are profile options, not `ChartTheme` keys. A theme switch alone does not restyle `MarketProfile` (docs/themes.mdx:30-39). |
| A4 | Volume histogram [canvas] | Volume bars in the price pane. Right-click "Hide volume" / "Show volume". "V" in the legend | docs/series-and-styling.mdx | Yes. `ChartPane.tsx:2222`; colours from `lib/trading/chartTheme.ts` (`volumeColor`, `quietVolumeStyle`) | ChartCanvas (`volume`), ChartContextMenu row | The Analyzer volume colour is a fixed violet-era hex, `#332f55`, in `chartTheme.ts` `volumeColor`. It needs a code edit to turn blueprint. |
| A5 | Crosshair and value tags [canvas] | Crosshair lines (dashed by default) with price and time tags. The time tag reads like `Wed 05 Jun '24 19:00` and shows seconds on sub-minute bars. Chart settings has modes "Cross" / "Magnet" and "Snap to candle center". With Crosshair sync on, other panes show a follower vertical line at fixed 0.55 alpha | docs/crosshair-and-legend.mdx, docs/chart-linking.mdx:181-189, docs/timezones.mdx:146-152 | Yes. Colours at `chartTheme.ts` (`crosshair`, `crosshairLabelBackground`); move handler at `terminal.ts:2785`; link group at `pages/Trading.tsx:949` | ChartCanvas (crosshair, accent tags); ChartGrid | ChartGrid shows a crosshair only on the focused pane. When Crosshair sync is on, the other panes do show the follower line. |
| A6 | Last-price tag with bar countdown [canvas] | Axis tag in the up or down colour, with a second countdown row. It shows `--:--:--` when the interval cannot be read | docs/price-levels.mdx:245-303 | Yes. `terminal.ts:2601` (`barCountdown: true`) | ChartCanvas ("last price tag with countdown") | Covered. |
| A7 | Corner session clock [canvas] | Clock plus offset row (`UTC+5:30`, plain `UTC`) in the bottom-right axis corner | docs/price-levels.mdx:255-270 | Yes. `terminal.ts:2601` (`sessionClock: { showOffset: true }`) | **missing** (not in ChartCanvas's list of what it draws) | The Axes tab switch "Corner clock" turns it off. The offset row drops when the time axis is under about 20 px. |
| A8 | Price levels [canvas] | Optional line and/or axis tag for Last price, Previous close, Day high, Day low, Bid, Ask. All are off by default | docs/price-levels.mdx:19-228 | Yes. Labels at `lib/trading/priceAxis.ts:57-64`; `new PriceLevels` at `priceAxis.ts:331` | **missing** (both the menu and the canvas lines) | The engine also has four pre- and post-market kinds that `/trading` does not offer. |
| A9 | Session shading [canvas] | Faint bands. Pre-open is an accent tint, post-close amber, extended hours grey | docs/instruments.mdx:203-230 | Yes. `lib/trading/sessionHours.ts:237` (`attachSessionShading`) | **missing** | Colours are engine defaults; the app passes no options. |
| A10 | Grid [canvas] | Right-click "Grid" submenu: Grid, Horizontal, Vertical, None. The Appearance tab has the full grid controls | docs/themes.mdx:104-142 | Yes. `ChartPane.tsx:2241-2256` | ChartContextMenu (Grid submenu), ChartCanvas | The engine's Alt+V / Alt+H grid chords are deliberately unbound (`terminal.ts:2626-2628`). |
| A11 | Time navigator [canvas] | A row of 26 px buttons that fades in above the time axis when the pointer comes within 64 px of the bottom: "Zoom out", "Zoom in" / "Reset view" (hint Home) / "Move left", "Move right", with tooltips | docs/interactions.mdx:82-112 | Yes, by engine default. `engine src/core/chart.ts:458` sets `timeNavigator ?? true`, and `terminal.ts:2580` does not turn it off (only `BacktestChart.tsx:204` does) | **missing** | Colours derive from the theme background, axisText and axisLine. |
| A12 | Branding [canvas + app] | Corner logo glyph at the plot's bottom-left. On hover the label "Chart by OpenAlgo" unrolls; a click opens openalgo.in. The toolbar also shows a text link "Chart by OpenAlgo" at 11 px | docs/branding-and-watermarks.mdx:5-48 | Yes. Engine default in `engine src/core/chart.ts:500` and `chart-appearance.ts:84-87`; toolbar link at `ChartPane.tsx:1431-1441` through `terminal.ts:2666, 2940-2952` | **missing** | **Conflicts with DESIGN-SPEC rule 4 (no brand names inside /trading).** Removing it means passing `branding: false`, which is a behaviour change. The owner must decide. |
| A13 | Background watermark [canvas] | Large faint symbol and interval text behind the series, off by default. Appearance tab: "Show watermark", "Text (blank uses symbol and interval)", "Color", "Opacity", "Text size" | docs/branding-and-watermarks.mdx:56-100 | Yes, through the settings schema (`terminal.ts:4888`) | **missing** (the Appearance tab is not drawn) | |
| A14 | Pane OHLC readout [app] | Symbol, interval, exchange, O H L C V, change and OI. Below it the lot line "2 × 75 = 150 qty", with " ⚠ freeze N" when over the freeze quantity, or "quote-only (no trading)" | docs/crosshair-and-legend.mdx:10-21 | Yes. `terminal.ts:2160-2183`; `lib/trading/legend.ts:116, 128, 150-160` | PaneLegend | App DOM, so fully restylable. V and OI use the engine's `compactVolume` (K, M, B) for every market (`terminal.ts:2171`). |
| A15 | Study legend rows [canvas] | One row per study: name, parameters, and a reading per plot in the plot's colour. Hover reveals glyph buttons: eye (hide), gear (settings), source (scripted studies) and close. The lead row of a sub-pane adds up, down, collapse and maximize. A hidden study dims with a hollow eye. Comparison rows show symbol and exchange with hide and close | docs/scales-and-panes.mdx:474-532, docs/indicators.mdx:596-616 | Yes. `legendOffset` at `terminal.ts:2647`; events at `terminal.ts:2881-2906`; comparison rows at `lib/trading/terminalComparisons.ts:667-672, 691-692` | StudyLegendRow (eye, settings, remove only) | **Missing: the source button, the pane controls on a sub-pane's lead row, and comparison rows.** Canvas, so the font is fixed (`engine src/primitives/pane-legend.ts:223`, ui-sans-serif) and cannot be Geist Mono. Buttons default to 16 px; `legendIconSize` allows 12 to 28, and the app sets none. |
| A16 | Collapsed legends [canvas] | With Readout > "Collapse indicator legends" on, the rows fold into one "Indicators N" control (just the number when narrow) | docs/crosshair-and-legend.mdx:54-63 | Yes, through the settings schema (`terminal.ts:4888`) | **missing** | Fixed 500 11 px type (`engine src/primitives/indicator-legend-toggle.ts:35-47`). |
| A17 | Panes [canvas] | Sub-panes for oscillators. Dragging a separator resizes (row-resize cursor). Double-click or double-tap maximizes the pane under the pointer; doing it again restores. A collapsed pane is one legend row tall. A study pane's right-click: settings, Remove, "Move pane up" / "Move pane down", "Collapse pane" / "Expand pane" | docs/scales-and-panes.mdx:222-469 | Yes. `terminal.ts:2618` (`doubleClick: 'maximize'`), `:2899-2903`; `ChartPane.tsx:1998-2030` | ChartContextMenu (study target); ChartCanvas (`study: 'rsi'`) | **Missing: the maximized and collapsed pane states.** The separator is solid; only its colour can change. |
| A18 | Navigation [canvas] | The wheel zooms around the latest bar; Ctrl or Cmd with the wheel zooms at the pointer. Dragging the plot pans time and price. Dragging the price axis rescales it (manual); dragging the time axis changes bar spacing. Keys: arrows, `=` / `-`, Home / `0` | docs/interactions.mdx, docs/keyboard-shortcuts.mdx:31-42 | Yes. `terminal.ts:2625` (`zoomAnchor: 'right'`). Pan stays the engine default "both" (comment at `terminal.ts:2581-2596`) | n/a (behaviour) | Nothing to draw. Reset is "Reset chart view" in the menu. |
| A19 | Price-scale menu (right-click on the price axis) [app over engine state] | "Auto-fit to the data" Alt+A, "Fit to primary prices only", "Invert scale" Alt+I, "Reset price scale" Alt+R. Heading "Scale" with a radio group: Linear, Logarithmic Alt+L, Percent Alt+P, Indexed to 100 Alt+1. "Move scale to the left" / "...right". Heading "Price levels": Last price, Previous close, Day high, Day low, Bid, Ask, each with Line and Tag toggles and "no data" when unavailable. "Chart settings..." | docs/settings-and-menus.mdx:470-723 | Yes. `terminal.ts:7722-7733`; `ChartPane.tsx:1907`; `PriceScaleMenu.tsx:80-140`; `priceAxis.ts:57-64, 108-111, 140-144` | **missing** (chart-pane.json notes: "The price scale right-click menu is not drawn here") | Axis labels read `+3.42%` in Percent and `103.42` in Indexed to 100. |
| A20 | Bottom bar [engine DOM] | The 28 px strip under the grid, left to right:<br>(1) Ranges 1D 5D 1M 3M 6M YTD 1Y 5Y All. The active range is pressed on the soft accent; tooltip "Range {range}".<br>(2) "Go to": calendar glyph plus text; the text hides at 760 px and below.<br>(3) Market status: phase glyph, bold label ("Market open", "Pre-open", "Post-close", "Extended hours", "Market closed", "Holiday") and a detail ("closes 15:30", "opens Mon 09:15", "until {time}"). The detail hides at 760 px and below, the label at 360 px and below.<br>(4) Clock `14:32:05` with a small `UTC+5:30`; the zone hides at 600 px and below.<br>(5) Three glyph toggles with tooltips "Auto-fit to the data", "Logarithmic scale", "Percent scale".<br>The app also hides ranges by width: at 700 px and below 5D, 3M, 6M; at 540 px YTD, 5Y; at 420 px 1M, All | widget.mdx:480-592; docs/timezones.mdx | Yes. `lib/trading/bottomBar.ts:305-341`, host CSS at `:77-86`; `pages/Trading.tsx:1976`; engine labels at `engine src/widget/bottombar-status.ts:28-35`, `ranges.ts:83-93`, `bottombar.ts:169-172, 742-750` | ChartBottomBar (partial) | **Corrections:**<br>- The scale toggles are glyph icons, not the text "%", "log" and "auto" that v3 draws.<br>- The status is glyph, label and detail.<br>- The clock opens a menu.<br>- Engine CSS fixes the buttons at 22 px and the text at 11.5 and 10.5 px (`bottombar.ts:705-735`). Only colours and fonts are reachable, through the `--oac-*` tokens. |
| A21 | Go to dialog [engine DOM] | Dialog "Go to" with modes "Date" and "Range". Fields "Date" (with "Time") or "From" / "To" (with "From time" / "To time"); button "Go". Errors "Enter a valid date" and "The end must not be before the start"; status "Loading history". The bottom-bar button is disabled with "Go to needs a time-based interval" | widget.mdx:1040-1078 | Yes. `bottomBar.ts:298` (`openDateNavigation`); labels at `engine src/widget/date-navigation-dialog.ts:80-184` | **missing** | |
| A22 | Timezone menu [engine DOM] | Opened from the bottom-bar clock: search "Find a zone", a list "All zones" with offsets, current zone checked. Tooltip "Timezone: {zone}" / "The zone the time axis and the sessions are read in" | docs/timezones.mdx | Yes. `bottomBar.ts:337-339` (`onTimezone`) | **missing** | Chart settings > Axes also has a "Timezone" select. |
| A23 | Data loading states [app over engine controller] | Pane card: loading dots ("Loading RELIANCE 5m"), "No data for ...", "Could not load ...", with Try again and Dismiss | docs/data-loading.mdx | Yes. `terminal.ts:8072` (`DataLoadingController`); `ChartPane.tsx:1682` | PaneStateOverlay | Covered. |

### B. Indicators

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Indicator picker [app over engine registry] | Search, category rail, list with favourites, active list | docs/indicators.mdx:200-201, 1389-1428 | Yes. `ChartPane.tsx:1608` | IndicatorPickerDialog | Covered. |
| B2 | Indicator settings dialog [app over engine descriptor] | Title is the study name. Tabs "Inputs (n)" and "Style (n)".<br>Inputs lead with "Compute on" ("Chart bars" / "Underlying bars", with an explanation line on transformed charts), then grouped fields from the engine descriptor: number, select, colour, source, interval ("Chart interval" first), time, symbol and session.<br>Price and time inputs get a "Pick {label} on the chart" button; while picking, a line names the field. Rows with conditions are disabled with a reason.<br>Style rows: swatches, "Opacity", "Thickness", "Line style", plot type.<br>Footer "Defaults", Cancel, Ok. Empty state "Nothing to configure here." | docs/indicators.mdx:18-144, 1394-1407, 2142-2146; docs/interactions.mdx:119-177 | Yes. `ChartPane.tsx:1649`; `IndicatorSettingsDialog.tsx:52-58, 250-253, 269, 378, 389, 487`; `PlotStyleRow.tsx:183-229`; `terminal.ts:2881` (gear event), `:5323-5337` (`beginPick`) | **missing** (terminal-dialogs.json notes: "IndicatorSettingsDialog ... has no component") | Opened from the legend gear, the study right-click and the picker's Settings, so it is reached constantly. |
| B3 | Indicator templates [app over engine workspace parser] | Save, replace, add, rename, duplicate, delete, import and export | docs/workspaces.mdx | Yes. `pages/Trading.tsx:1729`; `IndicatorTemplates.tsx` | IndicatorTemplatesDialog | Covered. |
| B4 | Study input anchors [canvas] | A ring handle in the first plot's colour for price and time inputs, with guides while dragging. Escape cancels | docs/indicators.mdx:68-89 | Unverified (engine default once a study has price or time inputs) | **missing** | Only relevant to studies with price or time inputs. |
| B5 | Study refusals and data status | A toast with the engine's sentence when an input is refused | docs/indicators.mdx:3165-3171 | Yes. `terminal.ts:4849-4863` | Toast | Covered by Toast. |

### C. Drawing

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | Drawing rail [app over engine draw tier] | The rail holds:<br>- A Cursor button whose flyout offers "Cursor" (Esc) and "Eraser".<br>- 11 groups with flyouts: Lines, Channels, Fibonacci & Gann, Shapes, Cycles, Patterns, Geometric studies, Forecasting, Volume studies, Measurers, Arrows & notes.<br>- A magnet flyout: off, weak, strong.<br>- "Keep tool selected" ("The tool stays picked after each drawing, until Esc").<br>- "Delete selected" ("Right-click to hide or lock them instead") with a "Drawing actions" flyout: "Hide selected", "Lock selected", "Delete selected" (Del), "Select all drawings (n)", "Remove all drawings (n)".<br>- "Undo chart change" and "Redo chart change".<br>- "Hide drawing tools" and "Show drawing tools", plus a folded tab | docs/drawing-tools.mdx | Yes. `Trading.tsx:1790, 1831`; `DrawingRail.tsx:302-310, 459-528, 559-625`; `lib/trading/drawTools.tsx:27-191` | DrawingRail, DrawingFlyout, MagnetFlyout | **Missing: the Cursor/Eraser flyout and the Drawing actions flyout rows.** |
| C2 | Drawing on the canvas [canvas] | Live preview while placing; a dashed guide on multi-point tools; drawing past the last candle; handles (faint on hover, solid when selected); magnet ring; eraser ring; locked and read-only states; Shift locks to 45°. Tool readouts: Long and Short Position (R:R, risk, size), Measure chip, harmonic OK / OUT, Elliott labels, regression R² | docs/drawing-tools.mdx:426-556, 72-261 | Yes. `terminal.ts:3289-3295` (`DrawingController`), events at `:3331-3358` | Partial: the Desktop "draw" scenario shows one selected trend line, drawn locally | Handles and rings have no theme colour key. Touch doubles the hit areas (section 4). |
| C3 | Modifier gestures [canvas] | Shift+click shows a temporary measure chip (price change, %, bars, time). Ctrl+drag draws a box-select rectangle. Alt+drag drags a copy. Ctrl while placing gives the strong magnet | docs/drawing-tools.mdx:471-539 | Yes, by engine default ("Every gesture is on by default", docs/drawing-tools.mdx:478). `terminal.ts:3289-3295` passes no `gestures` | **missing** (measure chip, box-select rectangle) | Needs modifier keys, so desktop only. |
| C4 | Drawing style bar and levels editor [app] | Colour, thickness, line style, fill, extend, levels, edit text, lock, delete, more | docs/drawing-tools.mdx | Yes. `ChartPane.tsx:1564`; `DrawingStyleBar.tsx:173-283` | DrawingStyleBar | Covered. The v3 swatches use theme hues (chart-pane.json note 3); the app uses fixed hex values. |
| C5 | Drawing text dialog [app] | Title is the tool's name ("Text", "Note", "Callout" and so on). Font colour, Font size, Bold, Italic; a textarea "Type a note. Shift+Enter for a new line."; "Background" with a colour; "Border" with a colour; "Text wrap"; Cancel, Ok | docs/drawing-tools.mdx:801-854 | Yes. `ChartPane.tsx:1601`; `DrawingTextDialog.tsx:70, 117-158, 225-260` | **missing** (DrawingStyleBar has "Edit text" but no dialog) | |
| C6 | Remove-all confirm [app] | "Remove all n drawings from SYMBOL?", with Keep them / Remove all | n/a | Yes. `ChartPane.tsx:1765-1783` | ConfirmOverlay | Covered. |
| C7 | Clipboard [engine draw tier] | Copy, Cut, Paste and Delete drawing in the right-click menu and on chords. A paste lands 2 bars and 16 px lower and is selected | docs/drawing-clipboard.mdx:230-261 | Yes. `lib/trading/drawingClipboard.ts`; clipboard port at `terminal.ts:3294` | ChartContextMenu | Covered. |
| C8 | Objects list [app over engine `ChartObjects`] | One row per chart object with Hidden and Locked tags | docs/objects.mdx | Yes. `terminal.ts:2533`; `Trading.tsx:2033` | ObjectsPanel | Covered. The engine's own Objects panel (Earlier, Later, groups) is not used. |
| C9 | Undo and redo [engine `ChartHistory`] | "Undo chart change" (sub "Orders are never undone") and "Redo chart change", Mod+Z and Mod+Y | docs/undo-history.mdx | Yes. `lib/trading/chartHistory.ts`; `ChartPane.tsx:1397-1414`; `DrawingRail.tsx:559-576` | TerminalToolbar, DrawingRail | Covered. |

### D. Trading on the chart

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| D1 | Inline BUY / SELL panel [canvas] | A panel at the top-left under the legend: SELL with bid (or LTP), a qty chip, BUY with ask (or LTP). Colours are muted while One-Click is off. It is absent on quote-only symbols and hidden during replay, and left out of snapshots | docs/trading.mdx:81-114 | Yes. `terminal.ts:2771-2783` (`BuySellButtons`, `scale: 0.72`, margin 14 / 44); prices at `:6637, 6660, 6768`; muted colours at `:7407-7415`; clicks at `:2852-2854` | QuickEntry (drawn as DOM) | **The engine draws it on canvas, not the app.**<br>- It is 190×42 at scale 1, so about 137×30 at the app's 0.72. Labels come out about 7 to 9 px, below the spec's 12 px floor.<br>- The scale only runs from 0.6 to 1.5; the 44 px touch size in TradingTablet needs about 1.05.<br>- The font is system-ui.<br>- There is no stepper, only a qty chip (`trade:qty` is unhandled).<br>- Colours come from theme `buy` and `sell`. |
| D2 | Working order lines [canvas] | A dashed line per working order in its side colour. Pill: side badge (BUY / SELL), qty, order type on the left (LIMIT, SL, SL-M), ✕. Hover thickens the line and brightens the pill. Dragging (ns-resize cursor) leaves a dimmed ghost at the old price; release modifies, snapped to tick. ✕ cancels with the toast "order {id} cancelled" | docs/trading.mdx:50-74, 248-296 | Yes. `terminal.ts:2186-2203, 2814-2851, 2855-2864` | ChartCanvas (`order`, `orderPrice`, `orderLabel`), static only | **Missing: the hover, drag-ghost and ✕ states.** Colours are hard-coded `#26a69a` / `#ef5350` (`terminal.ts:2192`), not theme. v3 blue buy / orange sell needs a code edit. |
| D3 | Position line [canvas] | Solid 2 px line at the average price. Badge LONG / SHORT, qty, label `@ 1,540.25  +₹1,234.00`, and ✕, which closes the position | docs/trading.mdx:606-609 | Yes. `terminal.ts:2206-2243, 2853` | ChartCanvas (`position`, `positionPrice`, `positionQty`, `positionPnl`) | Colours are hard-coded `#2e7d6b` / `#a14a52` (`terminal.ts:2233`). **"₹" is hard-coded in the label (`terminal.ts:2209`)**, which is wrong for a crypto broker. |
| D4 | Right-click order rows and position actions [app] | Buy / Sell at Market, Limit @, Stop @; "Cancel orders on SYMBOL (n)", "Close position", "Close half", "Reverse position". Each asks for confirmation | docs/settings-and-menus.mdx:394-468 | Yes. `ChartPane.tsx:2104-2139`; `terminal.ts:7716-7800` | ChartContextMenu, ConfirmOverlay | Covered. |

### E. Alerts

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| E1 | Alert lines [canvas] | A line at each alert's price.<br>- While watching: dashed blue with the badge "Alert".<br>- Other states: "Triggered" (green), "Disabled" (slate), "Expired" (amber), all dotted; "Paused" when viewed on another timeframe.<br>- The left label is the title, plus " (5m)" off its timeframe, plus " (lower)" / " (upper)" for ranges.<br>- Price and study lines drag with ns-resize.<br>- Spent lines are hidden | docs/alerts.mdx:114-253 | Yes. `terminal.ts:4260-4263` (`AlertController`, `spentLines: 'hide'`), `:4275-4284` | ChartCanvas (`alert`, `alertPrice`). Desktop "draw" scenario | **Colours, dashes and badge words are fixed in the engine** (`engine src/alerts/visuals.ts:7, 23-26, 132`). Draw them as painted; tokens cannot reach them. |
| E2 | Alert editor dialog [app over engine controller] | Title "Create alert" / "Edit alert", sub "{symbol} on this chart".<br>- **Condition:** "What to watch" (Price, Study plot, Drawing level, Candle condition); Study, Plot, Drawing, Level, Condition; Upper bound.<br>- **Trigger:** Repeat ("Only once" / "Every time"); Evaluate ("On bar close" / "Intrabar touch", with an explanation line).<br>- **Expiration:** "Expires" checkbox and a date-time, or "Open-ended: this alert keeps watching until you remove it."<br>- **Alert name:** name, "Message (optional)", placeholder chips, "Active as soon as it is saved".<br>- **When it fires:** Sound, Desktop notification, Telegram, WhatsApp, Slack, Discord, each with a "means" line.<br>- Footer Cancel and Create / Save | docs/alerts.mdx | Yes. `ChartPane.tsx:591, 1642-1644`; `AlertsDialog.tsx:118-123, 231-235, 246-466, 495-505`; `lib/trading/alertsModel.ts:162-165`; `terminal.ts:4593-4614` | **missing** | Every alert goes through it: toolbar Alerts, right-click "Create price alert at ...", "Create drawing alert", "Create study alert", and the panel's Settings. |
| E3 | Alerts list and log [app] | Alerts and Log tabs, rows, actions menu | docs/alerts.mdx | Yes. `Trading.tsx:31-32, 2022` | AlertsPanel | Covered. |

### F. Multi-chart, linking, workspaces, replay

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Layout presets and chart grid [app] | 7 presets: Single, 2 columns, 2 rows, 1 + 2, 2 x 2, 3 x 2, 4 x 2. Draggable dividers; a "Selected chart" list; "Send this browser's charts to your devices" | docs/chart-grid.mdx (engine grid, not used) | Yes. `Trading.tsx:1529, 1569, 1895, 1905`; `lib/trading/preparedGrid.ts:36` | LayoutPicker, ChartGrid | ChartGrid's `layout` prop draws 5 of the 7 presets; **3 x 2 and 4 x 2 are not drawn**. |
| F2 | Chart sync [engine `createLinkGroup`] | "Sync across panes": "Crosshair" ("Mirror the hovered bar"), "Time range" ("Mirror pan and zoom"), "Symbol" ("Load the same instrument everywhere"), "Interval" ("Use the same interval where supported"). Disabled with one pane | docs/chart-linking.mdx | Yes. `Trading.tsx:949, 1617-1624`; `terminal.ts:5768` | ChartSyncMenu | Covered. The engine's chartType, appearance and drawings channels are not exposed. |
| F3 | Workspaces [app over engine `WorkspaceCatalog`, IndexedDB] | Dialog, plus an alert strip "Workspace not saved: ..." and "Loading workspace... [Cancel]" | docs/workspaces.mdx | Yes. `hooks/useChartWorkspaceCatalog.ts`; `Trading.tsx:1446, 1739-1752` | WorkspacesDialog | **The alert strip is missing.** |
| F4 | Symbol comparison [app popover; canvas series] | Popover: "Comparisons", "Add comparison", a scale select, rows (Hidden, "Loading history", error with Retry), empty text "Add symbols to compare with this chart.". On the canvas: comparison lines, legend rows with hide and close, and axis labels in percent | docs/symbol-comparison.mdx | Yes. `ChartPane.tsx:1318`; `ComparisonMenu.tsx:94-234`; `terminalComparisons.ts:238, 667-692` | ComparePopover | **Missing: the comparison lines and legend rows on the canvas.** |
| F5 | Market replay [app transport; canvas shade] | **Pane:** "Select a bar" (a shade follows the pointer) or "Loading replay history", with Cancel; transport Prev, Play / Pause, Next, scrub ("Scrub the session"), n / total, forming-bar step k / n, speed ("Bars per second", 0.5x to 10x), Exit; confirm "Leave replay?" with Stay / Leave.<br>**Canvas:** a dark shade right of the cut with a line, and a large "Replay" watermark. The BUY / SELL panel is hidden.<br>**Workspace:** "Replay: {label}", scope "Selected chart" / "All charts", a "Simulated" tag | docs/market-replay.mdx | Yes. `terminal.ts:6320-6332, 6409, 6520-6532`; `ChartPane.tsx:1700-1905`; `Trading.tsx:1942` | ReplayPill, WorkspaceReplayBar, ConfirmOverlay | **Missing: the canvas shade and the "Replay" watermark.** The shade defaults to `rgba(12,14,20,0.62)` with a `#3b82f6` line (`engine src/primitives/replay-shade.ts:42-43`), even in Live light. |

### G. Data, time and symbols

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| G1 | Interval menu and custom intervals [app over engine preferences] | Favourite intervals inline. The menu has groups Seconds, Minutes, Hours, Days, Weeks, Months, Ticks, Other, each shown only when it has intervals; star to favourite; remove on custom rows; "Add custom interval". The dialog ("Choose the interval type and a positive whole number.") has Type, Interval, Cancel and Add | docs/custom-intervals.mdx, docs/timeframes-and-tick-charts.mdx | Yes. `ChartPane.tsx:1167`; `TimeframeMenu.tsx:62, 172, 334-398`; `lib/trading/timeframePreferences.ts:1`; seconds appear when the broker lists them (`lib/trading/intervals.ts:94-110`) | TimeframeMenu, CustomIntervalDialog | **The Seconds section is missing** from the v3 menu, which shows Minutes to Months. |
| G2 | Quick interval box [app] | Typing a digit on the chart opens it | widget.mdx:183-187 | Yes. `ChartPane.tsx:1049, 1588`; `QuickEntry.tsx:26-45` | QuickIntervalBox | Covered. |
| G3 | Symbol search with expressions [app over engine transform] | Search, operator keypad, results | docs/transforms.mdx | Yes. `ChartPane.tsx:1138, 2281`; `SymbolSearchDialog.tsx` (`parseExpression`) | SymbolSearchDialog | Covered. Typing a letter on the chart opens it, seeded. |
| G4 | Open interest | "OI" in the legend; Readout > "Open interest", with "Open interest is unavailable for this instrument."; an "Open interest" row in the Data window; OI studies in the picker | docs/open-interest.mdx | Yes. `terminal.ts:2647-2660, 4896-4897`; `legend.ts:128` | PaneLegend (OI not drawn, unverified) | Shown only for instruments with OI (`lib/trading/openInterest.ts`). |
| G5 | Data window [engine DOM] | Section "Price" (Open, High, Low, Close, Volume, Open interest), then one section per study, following the crosshair. A missing value reads "Unavailable" | widget.mdx:105-131 | Yes. `DataWindowPanel.tsx:39-54` (locale `'en-IN'` at `:42`) | DataWindowPanel (body left as a placeholder) | Draw the real rows. The engine writes "Unavailable", not "--". |

### H. Settings, export, keys and look

| # | Capability | What the trader sees | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | Chart settings dialog [app over engine schema] | Tabs "Price", "Readout", "Axes", "Appearance", "Trading". Footer "Reset to defaults", Cancel, Ok. Full labels in section 6 | docs/settings-and-menus.mdx:28-339; docs/themes.mdx:104-215 | Yes. `terminal.ts:4884-4915`; `ChartPane.tsx:1621`; `ChartSettingsDialog.tsx:127` | ChartSettingsDialog (Price tab, candles only) | **Missing:**<br>- the Readout, Axes, Appearance and Trading tabs;<br>- the Price-tab variants for line, area, baseline, bars, Kagi, P&F, profiles and box types.<br>The Trading tab is shown (no filter found), but `/trading` paints its own order and position lines in fixed colours, so whether that tab changes anything is unverified. |
| H2 | Snapshot image [app over engine canvas] | "Chart snapshot" menu: "Download image", "Download CSV", "Copy image". Shift-click saves. Alt+Shift+S "Screenshot (PNG)" | docs/interactions.mdx:208-231 | Yes. `ChartPane.tsx:1469-1551`; `terminal.ts:2627-2636, 7575` | SnapshotMenu | Covered. The BUY / SELL panel is left out of the image (`terminal.ts:2780-2782`). |
| H3 | CSV export dialog [app over `exportChartDataCsv`] | "Download chart data": Bars ("All loaded bars" / "Bars on screen"), Studies (a checkbox per study, or "No studies on this chart"), "Comparison closes (n)"; Cancel and "Download CSV" | docs/chart-data-export.mdx | Yes. `ChartPane.tsx:1540, 1578`; `ChartDataDialog.tsx`; `terminal.ts:5297` | **missing** (SnapshotMenu has the row, but there is no dialog) | |
| H4 | Keyboard shortcuts [engine keymap plus app chords] | Engine: arrows, Mod+arrows, `=` / `-`, Home / `0`, Alt+F, Alt+M. App: Alt+Shift+S; Alt+A / I / R / L / P / 1 on the axis; drawing chords Alt+T / H / J / V / C; Mod+Z / Mod+Y | docs/keyboard-shortcuts.mdx | Yes. `terminal.ts:2626-2640`; `priceAxis.ts:108-144` | TerminalTip, DrawingFlyout and Menu chords | No shortcuts help panel exists on `/trading`. Do not add one. |
| H5 | Canvas look per mode [canvas] | Background, grid, axes, candles, crosshair, accent | docs/themes.mdx | Yes. `chartTheme.ts:126-171`; rebuilt on toggle (`terminal.ts` `applyTheme`) | ChartCanvas (`theme`) | See section 5. |
| H6 | Backtest trade marks [canvas] | Entry and exit markers from Backtest "Show trades on chart"; "Clear marks" | docs/series-and-styling.mdx (markers) | Yes. `terminal.ts:3882-3892`; `lib/trading/backtestMarkers.ts` | BacktestPanel (controls only) | **The markers on the canvas are missing.** |
| H7 | Drawing tools that are studies [canvas] | Anchored VWAP and Fixed Range Volume Profile drawings, in the Volume studies group | docs/drawing-tools.mdx:169-194 | Yes. `drawTools.tsx` (group 'volume') | DrawingFlyout lists them | No canvas specimen. |

### I. Engine capabilities not exposed by /trading (details in section 3)

| # | Capability | What the trader would see | Engine doc | Wired in /trading? | v3 component | Note for the designer |
| --- | --- | --- | --- | --- | --- | --- |
| I1 | Depth-of-market ladder [canvas] | A strip docked at the right edge, aligned to the price scale; bid and ask rows that can be clicked; fixed 9 px quantities | docs/depth-of-market.mdx:233-248 | Not wired (no `DomLadder` anywhere in `frontend/src`) | n/a. MarketDepth is the app's 5-level ladder inside the order ticket, a different thing | Out of scope. |
| I2 | Footprint and order flow [canvas] | Bid / ask, delta and imbalance cells; stats; CVD; zones | docs/profiles-and-orderflow.mdx, pages/order-flow.mdx | Not wired | n/a | Out of scope. |
| I3 | Data-driven trading layer (`chart.trading`, `TradeController`) [canvas] | Brackets with "SL <price>", "TP <price>", "R:R 2.00"; executions as chevron or bubble ("B" / "S"); a P&L band; partial fills "3/10"; pending lines dimmed | docs/trading-api.mdx, docs/trading.mdx:586-628 | Not wired. `/trading` uses plain `addPriceLine` (`terminal.ts:2188, 2229`) | n/a | Out of scope. |
| I4 | Account summary in the status line [engine DOM] | Equity and margin, switch menu, "Analyzer" tag | docs/trading-accounts.mdx:181-194 | Not wired | n/a | Out of scope. |
| I5 | Timeline events [canvas plus engine DOM popup] | Badges near the time axis: E (earnings), D (dividend), S (split), news, X (F&O expiry); a details popup | docs/events.mdx:152-307 | Not wired (no `setEvents`) | n/a | Out of scope. |
| I6 | Watchlist and News panels [engine DOM] | Engine panels | docs/watchlists-and-news.mdx | Not wired. The app has its own WatchlistPanel | WatchlistPanel is the app's | Out of scope. |
| I7 | Packaged widget chrome and mobile mode [engine DOM] | Top bar, rail, status line; compact header plus Draw / Studies / Objects / More bar; Drawing sheet | docs/mobile.mdx:94-145; widget.mdx | Not wired (`createChart` only) | n/a | A reference for phone ideas only. |
| I8 | Engine chart grid [engine DOM] | 1 to 16 charts, link groups A to P, swap, maximize, grid bar | docs/chart-grid.mdx | Not wired (the app has its own grid) | n/a | Out of scope. |
| I9 | Tick, volume and range intervals | `T500`, `V10K` bars | docs/custom-intervals.mdx:86-108 | Not wired. `lib/chart/intervalRegistry.ts:57-63` registers only calendar intervals; the "Ticks" group label in `TimeframeMenu.tsx:62` has nothing feeding it (unverified) | n/a | Out of scope. |
| I10 | Shortcuts editor (`?`) | Rebind rows "Change", "Replace", "Reset all" | docs/keyboard-shortcuts.mdx:189-292 | Not wired | n/a | Out of scope. |
| I11 | Session or data-variant picker in the bottom bar | "Regular hours only" / "With extended hours" / "Source default" | widget.mdx:549-560 | Unverified. The engine mounts it (`engine src/widget/bottombar.ts:478`) but shows it only when variants are offered; no variant source was seen in `bottomBar.ts` | n/a | Out of scope. |

---

## 2. Wired in /trading but missing from the v3 design (priority order)

The order weighs money risk first, then how often a trader meets the surface, then how much of it is missing. Each item is live in `/trading` today with the evidence in section 1, and has no v3 component or only a partial one.

1. **Alert editor dialog** (E2). "Create alert" / "Edit alert": the Condition, Trigger, Expiration, Alert name and When it fires sections, plus the delivery channels. Every way of making or editing an alert lands here. Evidence: `AlertsDialog.tsx:231-505`, `ChartPane.tsx:1642-1644`.
2. **Indicator settings dialog** (B2). It has:
   - tabs Inputs and Style;
   - "Compute on";
   - pick-on-chart buttons and the picking state;
   - conditional rows that are disabled with a reason;
   - the Style rows "Opacity", "Thickness", "Line style";
   - footer Defaults, Cancel, Ok.

   Opened from the legend gear, the study right-click and the picker. Evidence: `IndicatorSettingsDialog.tsx`, `ChartPane.tsx:1649`.
3. **On-chart order, position and alert lines in all their states** (D2, D3, E1). ChartCanvas draws one static order line and one static position line. Missing:
   - hover (thicker line, bright pill);
   - the drag ghost at the old price;
   - the ✕ cancel and close targets;
   - the order-type label;
   - LONG / SHORT with "@ avg ±P&L";
   - several orders at once;
   - the alert badges "Alert", "Triggered", "Disabled", "Expired", "Paused", with "(lower)" / "(upper)".

   These are where money moves. Note that their colours are hard-coded today (section 5).
4. **Price-scale right-click menu with Price levels** (A19, A8). Auto-fit, fit-to-primary, invert and reset with chords; the Scale radio group; move scale left or right; six price levels with Line and Tag toggles; "Chart settings...". Also the price-level lines and tags on the canvas. Evidence: `PriceScaleMenu.tsx`, `priceAxis.ts:57-64`.
5. **Chart settings: the four undrawn tabs and the Price-tab variants** (H1). Readout, Axes, Appearance (watermark, grid, crosshair, scale text, margins) and Trading, plus the Price tab for line, area, baseline, bars, Kagi, P&F, profile and box types. Labels are in section 6.
6. **The bottom bar as the engine draws it, the Go to dialog and the timezone menu** (A20, A21, A22). v3 ChartBottomBar draws text toggles ("%", "log", "auto"); the engine draws three glyphs with tooltips. The status is glyph, label and detail ("Market open, closes 15:30"). The clock carries a small "UTC+5:30" and opens a zone menu. Go to opens a Date / Range dialog. Width rules are in section 4.
7. **Renko / Point & Figure settings** (A2). The gear beside the chart type and its dialog (Colors, Brick or Box size, Absolute or Percent, Construction, reset).
8. **Download chart data dialog** (H3). Bars, Studies, "Comparison closes (n)", Cancel and "Download CSV". The SnapshotMenu row "Download CSV" leads to a dialog that has no design.
9. **Branding** (A12). Owner decision needed. The toolbar link "Chart by OpenAlgo" and the canvas corner logo are live by engine default. They break the spec's no-brand rule inside `/trading`, but removing them changes behaviour (`branding: false`). Either draw them or get the owner's opt-in to switch them off.
10. **Drawing text dialog** (C5). Font colour, size, Bold, Italic, the note textarea, Background, Border, Text wrap, Cancel and Ok.
11. **Study legend rows: the full control set and states** (A15, A16, A17).
    - Controls missing from StudyLegendRow: the source button, and up / down / collapse / maximize on a sub-pane's lead row.
    - States missing: the "Indicators N" collapsed control, and the maximized and collapsed panes.
    - Comparison legend rows with hide and close are also missing.
12. **Time navigator** (A11). The hover-revealed strip of Zoom out, Zoom in, Reset view, Move left, Move right at the bottom of the plot.
13. **Replay on the canvas** (F5). The pick shade and cut line, and the large "Replay" watermark. The transport is already drawn.
14. **Profile chart types on the canvas** (A3). TPO and Session Volume Profile renderings, the right-click session header with "Split this session" / "Unsplit this session", and the profile variant of the Price tab.
15. **Drawing rail flyouts** (C1). The Cursor flyout (Cursor, Eraser) and the Drawing actions flyout ("Hide selected", "Lock selected", "Delete selected", "Select all drawings (n)", "Remove all drawings (n)").
16. **Drawing canvas states** (C2, C3). Selection handles, the magnet and eraser rings, the Shift-click measure chip, the Ctrl-drag box-select rectangle, and the Long / Short Position readouts.
17. **Seconds in the interval menu** (G1). Shown when the broker lists second intervals.
18. **Canvas readouts that ChartCanvas does not list** (A7, A9, H6, F4). The corner session clock, session shading, backtest trade markers and comparison series.
19. **Terminal boot and workspace states** (F3). "No API key found for charting." with "Generate an API key" (`Trading.tsx:1821`); "Loading charting terminal…" (`Trading.tsx:1981`); the aria-live strip "Workspace not saved: ..." / "Loading workspace..." (`Trading.tsx:1739-1752`).
20. **ChartGrid presets 3 x 2 and 4 x 2** (F1). LayoutPicker offers them, but the ChartGrid component cannot draw them.

Not engine-related, but noticed while checking. All are live and none has a design:

- a GTT row with data, and the "Modify GTT" dialog (`GttTab.tsx:473-637`; terminal-dock.json says neither is drawn);
- the toolbar product control, which is a single toggle ("Product MIS, click for CNC", `ChartPane.tsx:1255`) and not a segmented MIS / CNC / NRML (TradingTablet notes flag the same thing).

---

## 3. Engine can do it, but /trading does not expose it (out of scope)

**Out of scope for a skin-only redesign unless the owner opts in.** Drawing any of these would add a feature. Listed so the owner can choose; do not put them on boards.

- **Depth-of-market ladder on the chart** (`DomLadder`, docs/depth-of-market.mdx). A docked bid / ask strip with clickable rows.
- **Footprint and order flow** (docs/profiles-and-orderflow.mdx, pages/order-flow.mdx). Footprint cells, delta and imbalance, CVD, stacked imbalance, absorption, zone alerts, stats table, themes ocean, ember, forest, neon, monochrome and daylight.
- **Volume profile overlay for the visible range** (docs/volume-profile.mdx). `/trading` has the session profile chart type and the Fixed Range Volume Profile drawing, but not the `VolumeProfile` primitive.
- **Data-driven trading layer** (docs/trading-api.mdx). Brackets with SL / TP zones and an R:R chip, execution markers, a position P&L band, partial-fill counts, dimmed pending orders, and the theme-driven order colours in Chart settings > Trading.
- **Order engine gates and validation messages** (docs/trading.mdx:180-508). For example "price 3200 outside band 2700-3100" and "quantity 2000 exceeds freeze limit 1800".
- **Account manager and the account summary** in the status line (docs/trading-accounts.mdx).
- **Timeline events** (docs/events.mdx). Earnings, dividends, splits, news and expiry badges with a details popup.
- **Engine watchlist and news panels** (docs/watchlists-and-news.mdx).
- **Packaged widget chrome**: top bar, engine rail, status line, the engine's own right-click menu ("Fit all bars", "Reset view"), the Objects panel with Earlier / Later and groups, the drawing properties dialog with a Coordinates tab, drawing style templates ("Save as default for this tool", "Save as template..."), and pinning a drawing to the screen (Anchor: Time and price / Screen).
- **Widget mobile mode** (docs/mobile.mdx:94-145). Compact header plus a Draw / Studies / Objects / More bar, and a Drawing sheet with Finish, Cancel, Undo, Redo, Magnet and Stay.
- **Engine chart grid** (docs/chart-grid.mdx). Up to 16 charts, link groups A to P with a channel menu, drawing sharing, swap by drag, a grid capture menu with "Every chart".
- **Extra link channels**: chartType, appearance, drawings (docs/chart-linking.mdx).
- **Tick, volume and range-based intervals** (`T500`, `V10K`) and quarterly calendar intervals beyond those the app registers.
- **Shortcuts editor** (`?` panel with Change, Replace, Reset all).
- **Session or data-variant picker** (regular or extended hours, raw or adjusted). Unverified whether it could appear.
- **Drawings per interval** ("Hidden on 1D") and **drawing link groups**.
- **Extended-hours price levels**: pre-market and post-market open and close.
- **SVG export** (`exportSVG`).
- **Market profile extras**: day type and open type labels, the "Split all days" demo control.

---

## 4. Phone and tablet: what the designs must respect

`/trading` has no phone layout today (recon pages-terminals.md section 2). The engine canvas still behaves on touch, though, because these gestures are built into `createChart` and need no wiring. The phone and tablet boards must match this behaviour, not invent other gestures.

### Gestures on the chart (engine, live on /trading)

| Gesture | What happens on /trading | Source |
| --- | --- | --- |
| One finger drag | Pans time and price together. Touch always pans both axes, whatever the "Mouse drag" setting says. A fast swipe glides. | docs/mobile.mdx:23-27; docs/settings-and-menus.mdx:361 |
| Two finger pinch | Zooms time around the midpoint. Moving the midpoint sideways pans time; up or down pans the touched pane's price. All four in one frame. | docs/mobile.mdx:29-38 |
| Double tap | **Maximizes the pane under the finger, and restores it on a second double tap.** It does not reset the view. | `terminal.ts:2618` (`doubleClick: 'maximize'`) |
| Tap (under 3 px of movement) | A click. It hits BUY / SELL on the panel (D1), ✕ on order and position lines, legend buttons and alert badges. | docs/mobile.mdx:58; `terminal.ts:2852-2864` |
| Drag on a line | Moves a working order (modify on release) or an alert. A pinch during the drag cancels it. | docs/mobile.mdx:66; docs/events.mdx:113, 381 |
| Long press | No long-press crosshair mode exists in the docs or engine input code. On touch the engine clears hover on release (`engine src/core/chart-input.ts:952, 987`). | |

Consequences of that last row:

- Nothing on the chart has a resting hover state on touch.
- The legend reads the latest bar (TradingTablet already does this).
- How a touch reaches the hover-revealed study legend buttons is unverified; design them visibly reachable or note the question.

### Hit sizes the engine gives

- **Drawings** double their targets on touch: grab radius 6 to 12 px, handle radius 5 to 10 px (`engine src/draw/layer.ts:48-58, 278-282`). The magnet works on touch.
- **Modifier gestures do not exist on touch.** The strong magnet (Ctrl), measure chip (Shift-click), box select (Ctrl-drag) and drag-copy (Alt-drag) all need keys.
- **Study legend buttons** are 16 px glyphs. They can be set from 12 to 28 px (`legendIconSize`), which is still under 44 px. The app sets nothing today.
- **BUY / SELL panel:** about 137×30 at the app's scale 0.72. The engine allows 0.6 to 1.5, so 44 px tall means a scale of about 1.05 (an option change in `terminal.ts:2776`). There is no stepper inside it.
- **Time navigator:** 26 px buttons that appear only when the pointer comes within 64 px of the bottom. Whether a finger reveals it is unverified.
- **Bottom bar:** 22 px buttons at 11.5 px text, fixed in engine CSS (`engine src/widget/bottombar.ts:713-716`). It cannot reach 44 px without an engine change. TradingTablet notes this too.

### What collapses on small screens today

| Where | What hides | Source |
| --- | --- | --- |
| Bottom bar (engine container queries) | At 760 px and below: the status detail and the "Go to" text (glyph stays). At 600 px: the clock's zone. At 360 px: the status label (glyph stays). | `engine src/widget/bottombar.ts:742-750` |
| Bottom bar (app container queries) | At 700 px and below: 5D, 3M, 6M. At 540 px: YTD, 5Y. At 420 px: 1M, All. 1D and 1Y always stay. | `lib/trading/bottomBar.ts:77-86` |
| Toolbar | Labels collapse at 1536 and 1800 px; "Dashboard" text hides below 768 px (`Trading.tsx:1774`); favourite intervals hide below 640 px. The middle scrolls sideways. | recon pages-terminals.md section 2 |
| Hover labels | `Tip` never opens on touch (`components/trading/Tip.tsx:158`). Every icon-only control on phone and tablet has no visible name. | |

That last point means icon-only chips on the phone need a visible word, or an icon whose meaning is beyond doubt. The design spec's chip band (mode plate, interval, chart type, Indicators, Alerts, Compare, Replay, layout, more) should carry text.

### Other touch-related facts

- **Branding link:** already gets a 44 px minimum height below the `sm` breakpoint (`ChartPane.tsx:1436`, `min-h-11 ... sm:min-h-0`).
- **Grid dividers:** take touch (`touch-none` at `GridDividers.tsx:142`). On a phone, more than one pane will be very small, and the app has no single-pane-with-tabs rule. The engine grid's rule (dense cell under 560×340, only the active chart at 640 px and below, `docs/chart-grid.mdx:384-413`) is a reference only. Showing one pane on the phone is a layout choice for the owner, not existing behaviour.
- **Reduced motion:** zoom and autoscale snap instead of easing (`terminal.ts:2648`, `chartMotionOptions`).
- **Dialogs:** the engine's own dialogs on `/trading` (Go to, timezone menu) are engine DOM. Docs say narrow widget dialogs switch to horizontal tabs and phone sheets cannot be dragged (widget.mdx:336-337, 438-440). Whether Go to renders as a sheet on a phone through `/trading`'s mount is unverified.

### Engine mobile widget (reference only, not wired)

The packaged widget's breakpoints (docs/mobile.mdx:101-106):

- 640 px wide or less: compact.
- 641 to 960 px wide and under 600 px tall: compact with a coarse pointer, desktop with a fine one.
- 641 to 960 px wide and 600 px or taller: desktop.
- Over 960 px: desktop.

A phone in landscape stays compact; a tablet gets the desktop rail. This matches the spec's tablet plan (full rail on tablet), and is a useful sanity check for the phone plan.

### Rules the tablet and phone boards should follow

1. **Keep the canvas behaviours as they are.** Double tap maximizes a pane; one finger pans both axes; pinch zooms time.
2. **Do not draw hover states as the only way to reach a control on touch.** That covers legend buttons, watchlist row remove, and order-line hover.
3. **Draw the BUY / SELL panel as the engine draws it**, at the size the scale option allows (a 44 px band is about scale 1.05), with a qty chip and no stepper. A phone "trade bar" outside the canvas (DESIGN-SPEC section 6) would be new app UI around an existing action. That is fine as a skin, as long as it calls the same `placeFromMenu` path.
4. **The bottom bar stays 28 px with 22 px controls** unless the engine changes.

---

## 5. Theming: what the engine lets the app colour, and how

### Where the colours come from today

- **The canvas:** `lib/trading/chartTheme.ts:126-171` (`buildChartTheme`) reads the app's CSS tokens (`--background`, `--foreground`, `--primary`, `--muted-foreground`, `--border`), rasterizes them to rgb, and fills an engine `ChartTheme` (`engine src/theme.ts:7-50`). Re-tokening `index.css` therefore recolours most of the canvas with no further code.
- **Engine DOM:** the bottom bar, Data window and Go to dialog take `--oac-*` tokens from `widgetTokens(theme)` (`engine src/widget/tokens.ts:178-238`, applied at `bottomBar.ts:373`). The app may write tokens after the engine does; `chartTheme.ts` already does this with `applyChartDialogMetrics` for `--oac-ctl-h`, `--oac-fs` and `--oac-radius`.

### Element by element

| Chart element | Engine key or option | Set today by | Live dark / Live light / Analyzer (from DESIGN-SPEC 3.1) | Limits |
| --- | --- | --- | --- | --- |
| Plot background | `background` | `--background` | surface #0A0A0A / #FFFFFF / #002532 | `'transparent'` skips the fill. |
| Grid lines | `grid`, `gridStyle` ('solid' / 'dashed' / 'dotted'); trader settings `canvas.grid.*` win over the theme | mixed from background and foreground (`chartTheme.ts:159`) | grid #141414 / #F0F0F0 / #0B3542; Analyzer `gridStyle: 'dotted'` | **No dot grid.** 'dotted' is a dash pattern of 1 px on, 3 px off along each line (`engine src/render/grid.ts:39-40`), not dots at intersections. Spacing is a trader setting, 20 to 200, default 60. |
| Axis text | `axisText`, `axisFontSize` (default 11); setting `canvas.scales.fontSize` clamps 10 to 14 | `--muted-foreground` | text3 | Font family is fixed (system-ui). Set `axisFontSize: 12` to meet the 12 px floor. |
| Axis lines | `axisLine` | `--border` | line | Solid only. |
| Pane separators | `paneSeparator` | `--border` | line | **Solid 1 px only**: no dashed separator inside a chart, even in Analyzer. |
| Crosshair | `crosshair`, `crosshairStyle` (default 'dashed'), `crosshairWidth` | `--muted-foreground` | text3, dashed in all looks | The trader's Appearance settings win. |
| Crosshair tags | `crosshairLabelBackground`, `crosshairLabelVisible` | `--primary`, falling back to foreground below 4.5:1 contrast (`chartTheme.ts:154-155`) | accent; text onAccent | |
| Candles | `upColor`, `downColor`, `wickUpColor`, `wickDownColor`; borders and body from the series style (Chart settings > Price) | `RETURN_COLORS` pair (`chartTheme.ts:149`, `returnTone.ts`) | profit / loss | **Hollow is not a theme key.** It is series style `bodyVisible: false` (the "Body" switch, both directions) or the 'hollow-candle' chart type (up candles only). An Analyzer-only hollow look needs code that changes a trader's chart setting default. Owner decision. |
| Last-price tag | `lastPriceUp`, `lastPriceDown`, `lastPriceText` | candle pair; text white or background | profit / loss; onFill | |
| Line, area, baseline | `lineColor`, `areaTopColor`, `areaBottomColor`, `baseline*` | accent and the candle pair | accent; profit / loss | |
| Volume | series style of the volume series | app `volumeColor` / `quietVolumeStyle` (`chartTheme.ts`) | | The Analyzer hex `#332f55` is hard-coded. |
| BUY / SELL panel | theme `buy`, `sell`; `setColors()`; `buyLabel`, `sellLabel`, `scale` | `buy` = up, `sell` = down (`chartTheme.ts:165-166`); muted 55% toward background while One-Click is off (`chartTheme.ts:283-301`) | buy / sell (blue / orange) | Possible by changing two lines in `chartTheme.ts`. Size and font are as in section 4. |
| Working order lines | per line `color`, `dashed` / `lineStyle`, `lineWidth` | **hard-coded `#26a69a` / `#ef5350`** (`terminal.ts:2192`) | buy / sell | Needs a code change to follow tokens. Pill text auto-contrasts. |
| Position line | per line `color` | **hard-coded `#2e7d6b` / `#a14a52`** (`terminal.ts:2233`) | profit / loss | Needs a code change. |
| Alert lines | none | engine constants | | **Cannot be styled**: armed `#3b82f6` dashed, triggered `#22c55e`, disabled `#64748b`, expired `#d97706` dotted (`engine src/alerts/visuals.ts:7, 132`). |
| Price levels | per-kind `color`, `lineWidth`, `lineStyle`, `text` | defaults (day high / low use up / down, bid / ask use buy / sell, others the crosshair colour); options at `priceAxis.ts:331` | | |
| Session shading | `preColor`, `postColor`, `extendedColor` | engine defaults (accent tint, amber `#f59e0b` tint, grey tint) | | Options exist; the app passes none (`sessionHours.ts:237`). |
| Replay shade | `ReplayShade` `color`, `lineColor` | engine defaults `rgba(12,14,20,0.62)` and `#3b82f6` | | The options exist and the app passes none (`terminal.ts:6328`), so the shade is dark even in Live light. |
| "Replay" watermark | `TextWatermark` options | default (600 weight, system font) | | |
| Time navigator | derived from `background`, `axisText`, `axisLine` | theme | | No own keys. |
| Corner logo | follows background | engine | | Only on or off (`branding`). |
| Watermark | trader setting `watermark.color` (default `#9aa4b2`), opacity 0.08, size 64 | engine | | |
| Study plots and legend rows | per study colour inputs; legend uses theme text | trader | | Legend font is fixed; buttons are glyphs only. |
| Drawings | `style.color`, `lineWidth`, `lineStyle`, `fill`, `fillOpacity`; text `fontFamily`, `fontSize`, `color`; default colour is the accent (`lineColor`) | `DrawingStyleBar` palette (fixed hex in the app) | | Drawing text is the one canvas text that can take any font family. Handles, magnet ring and selection have no colour key. The linked crosshair alpha is fixed at 0.55. |
| Engine DOM (bottom bar, Data window, Go to, zone menu, engine tips) | `--oac-*` tokens. Surfaces: bg, panel, panel-2, elev, elev-2, elev-3. Borders: bd, bd-soft, bd-hover. Text: tx, tx-strong, mut, faint, up, down. Accent and state: acc, acc-2, on-bg, on-bd, ring, ring-soft, buy, sell, amber, danger. Also scrim, shadow, `font`, `mono`, `fs`, `radius`, `ctl-h` | derived from `ChartTheme` (accent from `lineColor`; `--oac-buy` / `--oac-sell` from `upColor` / `downColor`, not from `buy` / `sell`) | | Fonts **can** be Mona Sans and Geist Mono via `--oac-font` / `--oac-mono`. Bottom-bar sizes (22 px buttons, 11.5 px and 10.5 px text) are fixed in engine CSS. Overrides must be written after the engine writes its tokens. |

### Canvas fonts cannot be styled

Every canvas label uses a hard-coded system stack. There is no font-family key in `ChartTheme`.

| Canvas label | Font | Source |
| --- | --- | --- |
| Axis labels | 11 px system-ui | `engine src/render/axis.ts:41` |
| Axis tags | 500 11 px | `primitives/axis-tag.ts:63-66` |
| Price levels | 500 11 px | `primitives/price-levels.ts:446` |
| Position pill | 500 11 px | `trade/position.ts:89` |
| BUY / SELL | 10 to 13 px × scale | `primitives/buy-sell-buttons.ts:183-206` |
| Pane legend | ui-sans-serif | `primitives/pane-legend.ts:223` |
| "Indicators N" | 500 11 px | `primitives/indicator-legend-toggle.ts:35-47` |
| Watermarks | 600 weight, system-ui | `primitives/watermark.ts:262, 328`; `text-watermark.ts:38` |

So the canvas will not be in Mona Sans or Geist Mono, and several canvas texts sit below the spec's 12 px floor. Only the axis size is adjustable (10 to 14 px).

### Mapping the three looks onto the engine

- **Live dark and Live light.** All chrome colours map through `chartTheme.ts` tokens. Three exceptions need small code edits before candles and lines match the token sheet: order and position line colours, Analyzer volume, and replay shade and session shading if wanted. Buy blue and sell orange on the canvas need `buy` / `sell` mapped to the buy / sell tokens rather than up / down, plus the order-line hex. Alert lines will stay engine blue, green, slate and amber in every look.
- **Analyzer blueprint.**
  - **Ground and accent:** fully reachable (background, grid, axis, accent, crosshair tags).
  - **Dashed hairlines:** reachable for the grid (dashed or dotted) and the crosshair (dashed by default). Order lines are already dashed. Pane separators and axis lines stay solid.
  - **App DOM hairlines** (toolbar, rails, panels, dock, grid gaps) can all be dashed.
  - **Dot grid:** approximate it with `gridStyle: 'dotted'`. Draw dotted lines, not a dot field.
  - **Hollow candles:** not a theme property (see the candles row). Needs the owner's decision on changing the "Body" default per mode.

---

## 6. Wording: engine-defined labels that appear on /trading

### Engine-defined labels by surface

**Chart settings tabs** (engine schema, `engine src/model/chart-settings.ts:840-844`; the app renders the words as given): Price, Readout, Axes, Appearance, Trading.

**Price tab:**
- **Candles:** "Body", "Borders", "Wick" (each "Up" / "Down"); "Color from previous close".
- **Bars / Columns:** "Up" / "Down".
- **P&F:** "Boxes" with "X" / "O".
- **Kagi:** "Line" with "Thick" / "Thin".
- **Baseline:** "Line" and "Fill" with "Above" / "Below".
- **HLC area:** "Close line", "Band".
- **Line family:** "Line", "Thickness", "Line style" (Solid / Dashed / Dotted); Area adds "Fill" with "Top" / "Bottom".
- **Values:** "Precision" ("Default", 0 to 8), "Price line", "Last value label".

**Readout tab:**
- **Show:** "Logo", "Title", "Title shows" (Symbol / Description / Ticker), "Session state", "Open, high, low, close", "Bar change", "Volume", "Open interest", "Change since previous close", "Indicator values", "Collapse indicator legends".
- **Background:** "Background", "Color", "Opacity".

**Axes tab:**
- **Navigation:** "Enable panning", "Enable zooming", "Mouse drag" (Horizontal only / Time and price), "Default visible bars (0 = all)", "Default bar spacing (0 = use bar count)".
- **Price scale:** "Scale" (Linear / Logarithmic / Percent / Indexed to 100), "Auto-fit to the data", "Fit primary prices only", "Invert scale".
- **Time axis:** "Timezone".
- **Axis chrome:** "Corner clock", "Countdown to bar close".
- The app adds "Scale position" (Right / Left) and price-level rows "Off", "Line and tag", "Line only", "Tag only" (`priceAxis.ts:416-430`).

**Appearance tab:**
- **Watermark:** "Show watermark", "Text (blank uses symbol and interval)", "Color", "Opacity", "Text size".
- **Grid:** "Vert grid lines", "Vert color", "Vert style", "Horz grid lines", "Horz color", "Horz style", "Width", "Spacing".
- **Crosshair:** "Mode" (Cross / Magnet), "Snap to candle center", "Color", "Style", "Width".
- **Scale text:** "Text color", "Text size", "Lines color".
- **Plot margins:** "Top margin %", "Bottom margin %".

**Trading tab:**
- **Positions:** "Position" with "Long" / "Short".
- **Orders:** "Order"; "Bracket" with "Take profit" / "Stop loss".
- **Executions:** "Execution" with "Buy" / "Sell".

**Bottom bar** (engine DOM):
- Ranges: 1D, 5D, 1M, 3M, 6M, YTD, 1Y, 5Y, All. Tooltip "Range {range}".
- Go to: "Go to"; "Go to needs a time-based interval".
- Market status: "Market open", "Pre-open", "Post-close", "Extended hours", "Market closed", "Holiday"; details "closes {time}", "opens {time}", "until {time}".
- Clock and zone: "Timezone: {zone}", "The zone the time axis and the sessions are read in", "Find a zone", "All zones".
- Scale toggles: "Auto-fit to the data", "Logarithmic scale", "Percent scale"; "Nothing is plotted on the price scale yet".
- Range messages: "This chart takes no preset ranges", "No bars for {range}", "Could not load history: {error}".
- Group label: "Range, time and scale".

**Go to dialog:** "Go to", "Date", "Range", "From", "To", "Time", "From time", "To time", "Go", "Enter a valid date", "The end must not be before the start", "Loading history".

**Data window:** "Data window", "Price", "Open", "High", "Low", "Close", "Volume", "Open interest", "Unavailable".

**Painted on the canvas:**
- **BUY / SELL panel:** "BUY", "SELL".
- **Alert lines:** "Alert", "Triggered", "Disabled", "Expired", "Paused", " (lower)", " (upper)".
- **Order and position lines** (app text in an engine pill): "BUY" / "SELL", the order type, "LONG" / "SHORT".
- **Time navigator:** "Zoom out", "Zoom in", "Reset view", "Move left", "Move right".
- **Watermark:** "Replay" (app text drawn by the engine).
- **Axis chrome:** `UTC+5:30` / `UTC`, `--:--:--`; "Indicators N".
- **Branding:** "Chart by OpenAlgo", also echoed in the toolbar.

Canvas words are not translatable. The engine's `translate` hook only reaches engine DOM text. Any change to the canvas words above is an engine or app code change, not a skin.

### Glossary terms a trader meets

POC, value area (VAH / VAL), TPO letters (A to Z, then a to z), session volume profile, Renko bricks, Range bars, Line break, Point & Figure (X / O), Kagi (thick / thin), Heikin Ashi, crosshair Cross / Magnet, auto-fit, percent and indexed-to-100 scales, previous close, bid / ask, bar countdown, session clock.

### Market-specific wording and behaviour

**Session and status words come from the app's calendar.** `lib/trading/sessionHours.ts:95-126` gives:
- Indian exchanges: their hours, weekdays only, holidays, and pre-open.
- CRYPTO: `0000-0000` every day in UTC, no holidays (`sessionHours.ts:32, 101-124`).

So on NSE the status reads "Market open" plus "closes 15:30" (or "Pre-open", "Holiday"). For a 24/7 market the engine writes a detail only when a change is due within 14 days (`engine src/widget/bottombar-status.ts:23, 84-95`), so it should read plain "Market open". This is unverified on a live crypto account; it answers WORDS-BY-MARKET finding 6 provisionally.

**Clock zone.** The chart zone is `Asia/Kolkata` for Indian exchanges, otherwise the instrument's own zone (`lib/trading/chartProfiles.ts:85`). The clock therefore reads `UTC+5:30` on Indian symbols and `UTC` on crypto.

**Ranges are session-based.** "1D" is one trading session (375 one-minute bars on NSE, docs/widget.mdx:505-506), but 24 hours on crypto. The label stays "1D".

**Currency and digit grouping** (each is Indian-only today):
- The position line label hard-codes "₹" (`terminal.ts:2209`). Wrong for crypto.
- The Data window formats with locale `en-IN` (`DataWindowPanel.tsx:42`), and the bottom bar uses `LOCALE = 'en-IN'` (`bottomBar.ts:66`). Both group the Indian way for every market, which matches WORDS-BY-MARKET finding 3.

**Big numbers.** Legend V and OI use the engine's `compactVolume`, which gives K, M and B for **every** market (`terminal.ts:2171`; `engine src/core/chart-types.ts:441-447`). WORDS-BY-MARKET finding 2 wants L and Cr on Indian exchanges. Draw K / M / B (the source) unless the owner changes it.

**Lots.** The lot line "2 × 75 = 150 qty" and " ⚠ freeze N" (`legend.ts:155-157`) are Indian F&O ideas (lot size, freeze quantity). On crypto they appear only if the instrument carries `lots`. The "⚠" is an icon inside text, which breaks the spec's rule 4; draw the freeze warning as source wording and flag it. "quote-only (no trading)" covers index and GLOBAL_INDEX symbols.

**Products.** The toolbar product toggle cycles MIS → CNC → NRML for all brokers (`ChartPane.tsx:1255`). WORDS-BY-MARKET finding 4 (no product on crypto) concerns the order ticket; on the toolbar it is unverified.

**Open interest.** "Open interest is unavailable for this instrument." appears for instruments without OI (`terminal.ts:4897`). OI applies to Indian F&O and to crypto derivatives when the feed provides it.

**Tick charts.** The engine supports tick and volume bars, but they need trade ticks. `/trading` registers none (section 3). The interval menu's "Seconds" group appears only for brokers that list second intervals.

**Order types on lines.** LIMIT, SL, SL-M are OpenAlgo order-type codes, shown as data in mono. The engine's own words (STOP, STOP LIMIT, TP, SL) belong to the unwired trading layer and do not appear.
