# OpenAlgo v3 design spec

Shared brief for everyone drawing the OpenAlgo v3 redesign in Paper. Read it fully before touching the canvas.

## Paper safety (read before any Paper call)

The Paper file is large (about 70,000 nodes on the Components page alone), and one heavy request stalls Paper for every designer at once. On 17 Dec 2026, get_basic_info on page Pa2 froze Paper until it was restarted, and find_nodes across the whole file stalled it for two minutes.

- Never call get_basic_info, get_tree_summary or get_children on page Pa2 (Components), or on a whole page of boards. Find component ids in the registry files and read one component with get_jsx_component.
- find_nodes: always pass nodeId (one artboard or node you own). Never call it without nodeId: it then searches every page in the file. Never pass pageId Pa2.
- Keep your own list of the artboard and node ids you create instead of searching for them.
- One Paper call at a time: never send several Paper calls in parallel in the same turn (for example five create_artboard calls at once). Bursts of parallel calls froze Paper on 17 Dec 2026. Wait for each answer before the next call.
- Screenshots: one artboard, or a region of one, at a time; scale 2 only for regions under 1000 x 1000.
- If a Paper call times out, wait 2 minutes and retry; keep trying for up to 30 minutes. Never launch, quit or restart any app.

## 0. What this job is, and its hard limits

OpenAlgo is an open source algo trading platform for Indian brokers (Flask backend, React frontend). The owner wants a completely new skin with a more modern, organized, full-width layout, drawn in Paper first, approved, and only then implemented.

Hard limits. Breaking any of these makes the work unusable:

1. **Skin only.** Every control, field, column, tab, menu item and message that exists in the app today exists in the redesign, with the same words. Nothing is invented: no new data columns, no new features, no made-up settings. Layout, grouping, density, colour, type and shape are all free. Before drawing a piece of UI, **read the source component it reskins** (paths are given per task) and copy its labels, fields and options exactly.
2. **Paper only.** You draw in the Paper file. You never edit anything under `openalgo/` (read only). Never run the app, never open `http://127.0.0.1:5000` (a live broker account is connected).
3. **Three looks, always.** Everything is shown in Live dark, Live light and Analyzer. You author once with a `theme` prop and place three instances.
4. **Wording rules.** Sentence case. The modes are "Live" and "Analyze" on the badge and switch (existing copy: "Live", "Analyze", "Switch to Analyze mode", "Switch to Live mode"); the word "Sandbox" for the simulated environment; never "paper trading"; never "arm / armed". No emoji. No icons inside text. No em dashes or en dashes in copy (use commas, colons, full stops). Inside `/trading` no brand or product names at all (no "OpenAlgo" there either).
5. **Numbers.** Indian digit grouping (1,24,812.35). Rupee sign `₹` only where the app shows currency. P&L and changes always signed (`+2,962.50`, `-1,100.00`). Missing value is `--`, never 0. Large volumes use L and Cr (48.21L, 3.2Cr). All figures in the mono family, right-aligned in tables.
6. Stay in your lane on the canvas: only touch artboards and components you created. Never change tokens, never change the shared components `ChartCanvas` (Ca1) and `Board` (Ca2).

## 1. Concept

**Print proof.** Live is the final plate: ink on paper (light) or light on instrument black (dark), achromatic chrome, colour spent only on money. Analyzer is the pencil draft that never goes to press: a blueprint.

Human-first principles (these decide every layout question):

- **Mode certainty.** "Is this real money?" must be answerable from peripheral vision, by colour-blind eyes, with no memory of the other mode. Live and Analyzer differ in ground hue, in line style, in candle style, in an edge tape and in a labelled plate.
- **Four mental states, four densities.** Scanning (watchlists, chains: most rows), deciding (charts, payoff: most canvas), acting (order entry: biggest targets, fewest choices), settling (books, settings: calm, readable).
- **Fixed places.** Mode, broker, connection, account controls never move.
- **Two voices.** The app speaks in Mona Sans. The market speaks in Geist Mono: symbols, prices, quantities, P&L, times, IDs, key chords.
- **Colour is money.** In data areas the only colours are profit, loss, buy, sell, warning. Chrome is ink. One accent marks the current thing (where you are, what is selected, what is on) and nothing else.
- **Edge to edge.** Panels tile on 1px hairlines. No floating cards, no shadows inside the page, no centred max-width container. Every pixel of width is used. Maximum content above the fold.

Finish bar: the best charting terminals and the calmest pro tools. Crisp 1px lines on whole pixels, one icon weight, quiet states, generous alignment, zero decoration.

## 2. Paper file

- File: "OpenAlgo v3 design system", fileId `01M9ZQK67DPVAG0T5M81QT0ZKG`. Use the `mcp__paper__*` tools (load schemas with ToolSearch `select:mcp__paper__...`). Ignore the duplicate `mcp__Paper__*` server.
- Pages: Foundations `Pa1`, Components `Pa2`, Desktop `Pa3`, Tablet `Pa4`, Mobile `Pa5`. Always pass `pageId`.
- First calls of your session: `get_guide({topic:"paper-mcp-instructions"})`, `get_guide({topic:"components/creating"})`, `get_guide({topic:"components/using"})`, then `get_font_family_info` for "Mona Sans" and "Geist Mono", then `get_basic_info({fileId, pageId})`.
- This spec is the design brief the Paper guide asks for. Do not invent another palette or type system.
- Shared components (import by id, never edit):
  - `ChartCanvas` = `paper:components/Ca1`. A full candlestick chart drawn from tokens. Props: `theme`, `width`, `height` (px numbers, it does not stretch, give it the exact box), `kind` ('candles' | 'line' | 'area'), `bars` (default 92), `seed`, `last` (last price, default 1543.25), `range`, `volume`, `averages`, `study` ('none' | 'rsi'), `crosshair`, `position`, `positionPrice`, `positionQty`, `positionPnl`, `order`, `orderPrice`, `orderLabel`, `alert`, `alertPrice`, `compact` (narrow price scale, fewer labels, for small panes and phones). It already draws grid, candles (hollow in Analyzer), volume, two moving averages, price scale, time scale, last price tag with countdown, crosshair with accent tags, position line, order line. Its top 64px is left clear for the pane legend you overlay.
  - `Board` = `paper:components/Ca2`. The frame for every Foundations and Components board. Props: `theme`, `kicker` (e.g. "Components / Controls"), `title`, `note`, `width` (default 1440), slot `children`.
- Read existing components with `get_basic_info` (lists all) and `get_jsx_component` before using them.

### Paper rules learned the hard way

- A component is a pure function of props. No hooks, no handlers, no `window`. Only default imports from `paper:components/<id>`. No named imports, so **every component pastes its own copy of the theme map** (trim it to the keys you use, keep the key names).
- `var(--token)` must appear as one complete string literal, e.g. `'var(--color-dark-surface)'`. Never build the name with a template (`'var(--color-' + theme + '-surface)'` is rejected). That is why the theme map exists. Composing a full var string into a bigger value is fine: `'1px solid ' + c.line`.
- A `<span>` inside a plain block becomes an inline text run and ignores absolute positioning and box styles. Use `<div>` for anything that is a box. Spans only for inline formatting inside text.
- No `margin`, no `display: inline`, no `display: grid`, no `<table>`. Flex, gap and padding only. Tables are flex rows with fixed column widths. Assume border-box.
- SVG works: `stroke={c.line}` with token strings is fine; use `shapeRendering="crispEdges"` and half-pixel coordinates for 1px lines; put opacity on a `<g opacity="0.3">`, not `fillOpacity` on shapes.
- Mona Sans width axis: `fontStretch: '112.5%'` (wide) and `fontStretch: '90%'` (condensed) both work.
- `fontFamily: 'var(--font-sans)'` (Mona Sans) and `fontFamily: 'var(--font-mono)'` (Geist Mono).
- Images inside components must be `https:` URLs. No `paper-gen://` image generation.
- Every component must look right with no props (meaningful defaults). Name layers with `layer-name` in sentence case.
- Size props that a designer will not drag are fine as numbers. Prefer `width: '100%'` / `flex: 1` so parents control layout, except `ChartCanvas` which needs numbers.
- Screens and specimen sheets are themselves components with a `theme` prop, placed three times. That is how three-look parity is guaranteed.
- Artboards: `create_artboard` drops the board in a free spot; immediately move it to your lane with `update_styles` (`left`, `top`). When a board's content is taller than the board, set `height: "fit-content"`.
- Screenshot after each meaningful step (`get_screenshot`, scale 1; scale 2 or a `region` for small text). Fix what you see: clipping, overlap, misalignment, low contrast, text wrapping, uneven spacing.
- When done: `finish_working_on_nodes` with your artboard ids.

### The theme map (canonical, paste and trim)

The full text is in `theme-map.js.txt`. Keys:

`canvas surface raised pressed overlay line lineStrong edge grid text text2 text3 ink onInk accent onAccent accentSoft profit loss buy sell warning info onFill profitSoft lossSoft buySoft sellSoft warningSoft seriesAmber seriesLime seriesCyan seriesViolet seriesPink` plus three non-token values per theme: `rule` ('solid' in Live, 'dashed' in Analyzer), `shadow` (for overlays only), `scrim` (rgba(0, 0, 0, 0.6) dark, rgba(15, 15, 15, 0.5) light, rgba(0, 12, 18, 0.62) Analyzer; the light value was raised from 0.4 to the source's `bg-black/50` on 18 Dec 2026, owner decision 21).

Usage: `const c = T[theme]; const draft = theme === 'analyzer';`

## 3. Foundations

### 3.1 Colour roles

| Key | Use | Live dark | Live light | Analyzer |
| --- | --- | --- | --- | --- |
| canvas | App frame: rails, toolbar bands, status strip, gutters | #040404 | #F5F5F5 | #001C28 |
| surface | Panels: chart, tables, side panels, dock, page body | #0A0A0A | #FFFFFF | #002532 |
| raised | Inputs, segmented track, hover row, chips, table header | #131313 | #F6F6F6 | #00313F |
| pressed | Selected row, pressed control, active toolbar toggle | #242424 | #EBEBEB | #063E4E |
| overlay | Menus, popovers, dialogs, toasts | #171717 | #FFFFFF | #003442 |
| line | Hairline between panels and bands | #1E1E1E | #E3E3E3 | #1B5361 |
| lineStrong | Stronger divider, scrollbar thumb, grip | #3D3D3D | #CACACA | #286472 |
| edge | Outline of inputs, checkboxes, outline buttons (3:1) | #636363 | #808080 | #448C9B |
| grid | Row separators in dense tables, chart grid (dotted in Analyzer) | #141414 | #F0F0F0 | #164A58 |
| text / text2 / text3 | Primary / secondary / tertiary text (all pass 4.5:1) | #F3F3F3 / #ABABAB / #828282 | #0F0F0F / #525252 / #6E6E6E | #E6F7FA / #A2D1D9 / #6CA3AE |
| ink / onInk | Fill and text of the one primary action per section | #F3F3F3 / #0A0A0A | #0F0F0F / #FCFCFC | #E6F7FA / #001C28 |
| accent / onAccent / accentSoft | The current thing: active nav item, selected tab underline, focused chart pane frame, focus ring, crosshair tags, switch on, checkbox checked, slider fill, progress | #F94AD3 / #0A0A0A / #401035 | #C003A0 / #FFFFFF / #FFE6F7 | #6CE6F1 / #001C28 / #003E44 |
| profit / loss | Money made / lost, up / down candle, positive / negative change | #3DDF7D / #FF5E5E | #007A34 / #CD1622 | #57E88B / #FF7C7C |
| buy / sell | Buy side and bid / sell side and ask | #5EA1FF / #FE973B | #1957D2 / #C14900 | #94B4FF / #FFA351 |
| warning / info | Needs attention / neutral notice | #F9C635 / #6EC3EB | #976200 / #006C9D | #FACF4E / #4DB0F7 |
| onFill | Text on a profit, loss, buy, sell or warning fill | #0A0A0A | #FFFFFF | #001C28 |
| *Soft | Quiet tinted ground behind the matching strong text | see tokens | see tokens | see tokens |
| seriesAmber / seriesLime / seriesCyan / seriesViolet / seriesPink | Chart comparison lines and their legend rows, handed out in this order (`lib/trading/comparisonColors.ts`). Tokens `--color-series-*`, one value in every look | #F5A623 / #A3E635 / #22D3EE / #A78BFA / #F472B6 | same | same |

Rules:

- On `canvas`, controls fill with `surface`. On `surface`, controls fill with `raised`. Hover is one step up, pressed or selected is `pressed`.
- Accent never colours a primary button (primary is ink) and never colours data.
- Analyzer info (#4DB0F7) is its own sky blue, never the accent (#6CE6F1): an info mark must not read as "the current thing". Working-status dots and Active alert dots use text2 in every look (owner decision 19, 18 Dec 2026).
- The Analyzer grid token (#164A58) was raised from #0B3542 so the dotted chart grid shows on the petrol ground (owner decision 5, 18 Dec 2026). It stays under `line`, so table row separators still read quieter than panel hairlines.
- Buy is blue, sell is orange. They are sides, not outcomes. Profit green and loss red are outcomes. Never use green or red for a buy or sell button.
- Exchange tags, product tags and order types are neutral (no hue). Today each exchange has its own colour; that is removed.
- Destructive actions (Cancel all, Close all, Logout, Delete) use `loss`.
- No gradients. No shadows inside the page. `shadow` only on overlays that float (menu, popover, dialog, toast, flyout).

### 3.2 Type

Two families. Sizes are only 12, 14, 16, 18, 24, 30 (48 on boards and public pages). Weights only 400, 500, 600. Nothing below 12px, ever.

| Role | Family | Size / line | Weight | Extras |
| --- | --- | --- | --- | --- |
| Display | Mona Sans | 48 / 52 | 600 | fontStretch 112.5%, tracking -0.02em |
| Title large | Mona Sans | 30 / 36 | 600 | fontStretch 112.5%, tracking -0.02em |
| Title | Mona Sans | 24 / 32 | 600 | fontStretch 112.5%, tracking -0.02em |
| Heading | Mona Sans | 18 / 28 | 600 | |
| Body large | Mona Sans | 16 / 24 | 400 | |
| Body | Mona Sans | 14 / 20 | 400 (500 for emphasis and control labels) | |
| Caption | Mona Sans | 12 / 16 | 400 (500 strong) | |
| Micro label | Mona Sans | 12 / 16 | 500 | uppercase, tracking 0.06em, fontStretch 90%, colour text3. Column headers, section labels, field labels in dense forms |
| Data large | Geist Mono | 24 / 32 or 30 / 36 | 500 | headline figures |
| Data medium | Geist Mono | 18 / 28 | 500 | KPI values |
| Data | Geist Mono | 14 / 20 | 400 (500 emphasis) | |
| Data small | Geist Mono | 12 / 16 | 400 (500 emphasis) | dense tables, chart, toolbars |

Symbols (RELIANCE, NIFTY29DEC2626000CE) are data: mono, medium. Uppercase is used only for micro labels and for words that are already codes (BUY, SELL, MIS, NSE, LIMIT).

### 3.3 Space, shape, density

- Spacing scale: 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Nothing else.
- Radius: panels and bands 0. Chips, tags, checkboxes, table action buttons 4. Buttons, inputs, tabs, menu items, segmented 6. Menus, popovers, toasts, flyouts 8. Dialogs and sheets 12. Pills and avatars full.
- Control heights: 24 (in-row actions), 28 (terminal toolbar and dense forms), 32 (default), 36 (forms on calm pages), 44 (any touch target below 768px).
- Row heights: 28 (terminal: dock, watchlist, option chain), 32 (compact tables), 36 (default tables), 44 (touch lists).
- Hairlines: 1px `line`, style `c.rule` (solid in Live, dashed in Analyzer) for every boundary between panels, bands and rails. Row separators inside tables are 1px solid `grid` in every look (dashing every row would be noise). Control outlines are always solid, `edge` colour.
- Focus ring: 2px `accent`, 2px offset. Always show one focused control on specimen sheets.
- Icons: one weight, about 1.3 CSS px stroke, round caps and joins, no fills. 16px default, 20px on touch and in the drawing rail.
- Disabled: 50% opacity. Loading: 16px spinner in place of the icon.
- Motion (for notes only): 120ms hover and press, 160ms panels, 200ms dialogs, ease-out. Price ticks flash a soft profit or loss ground for 300ms. Reduced motion removes all of it.

### 3.4 Mode identity (Live against Analyzer)

Analyzer mode routes orders to the Sandbox with simulated funds. It must never be mistaken for Live. Seven cues, all at once:

1. Ground: petrol blueprint blue instead of neutral black or white.
2. Hairlines between panels are dashed.
3. The chart grid is dotted lines (the engine's `gridStyle: 'dotted'`, 1px on, 3px off) in the blueprint grid colour. Candles stay the trader's own style, solid by default: hollow candles mean something to traders, and the engine has no theme key for them. (Changed 17 Dec 2026 after the chart engine check, `recon/charts-capabilities.md` section 5; earlier boards drew hollow candles on a dot field.)
4. A 4px "draft tape" (diagonal accent hatch) runs along the very top edge of the viewport on every page.
5. Accent is non-photo cyan instead of magenta.
6. The mode plate reads "Analyze", dashed accent outline on accentSoft, instead of the solid ink "Live" plate.
7. The light and dark toggle is disabled (existing behaviour), drawn at 50% opacity.

Live light and Live dark share everything except the ground.

### 3.5 Accent choices (for the Theme tab)

The app lets the user pick an accent in Profile, Theme tab (today 8 swatches: zinc, slate, gray, neutral, green, blue, violet, orange) and a light or dark mode; both controls are locked in Analyzer. Proposal for v3: accents are limited to hues that cannot be confused with money colours: **Magenta (default), Violet, Ink (no hue)**. Green, blue and orange are retired as accents because they now mean profit, buy and sell. This is a proposal the owner decides on; draw it as such.

## 4. Component anatomy

Every component takes `theme`. Sizes in px.

**Button**: heights 24 / 28 / 32 / 36 / 44; padding-x 8 / 10 / 12 / 16 / 16; radius 6 (4 at 24); label Mona Sans 500, 12px at 24 and 28, 14px above; icon 16 with 6 gap. Variants: `primary` (ink fill, onInk text; one per section), `secondary` (raised fill, 1px line border, text), `outline` (transparent, 1px edge border), `ghost` (transparent, text2; hover raised), `danger` (loss fill, onFill text), `danger-outline` (transparent, 1px loss border, loss text), `buy` (buy fill, onFill), `sell` (sell fill, onFill), `link` (text, underline on hover). States: default, hover, pressed, focus, disabled, loading.

**Icon button**: square 24 / 28 / 32 / 36 / 44, radius 6, ghost by default; `on` state: accentSoft ground, accent glyph; `active` (pressed toggle in toolbars): pressed ground, text glyph.

**Input**: heights 28 / 32 / 36 / 44; fill raised (surface when on canvas); 1px edge outline; radius 6; text 14 (12 at 28); placeholder text3; numeric inputs are mono and right-aligned, optional stepper, optional prefix or suffix unit in text3. Focus: accent outline plus 2px ring. Error: loss outline, 12px loss message below. Field label above: micro label, or 14 / 500 on calm forms.

**Select trigger**: input with a 16px chevron-down. **Menu**: overlay ground, 1px line, radius 8, shadow, 4 padding; items 32 high (28 dense), radius 4, 8 padding-x, icon 16, label 14, shortcut in mono 12 text3 at right; hover raised; selected shows a check at right; destructive item in loss; section label is a micro label; separators 1px line.

**Segmented**: track raised, radius 6, 2 padding; segment label 12 / 500 (mono when the options are codes like MIS, CNC, NRML); selected segment surface ground, 1px line, text; others text2.

**Tabs**: underline tabs 36 or 40 high, label 14 / 500 text2; current tab text colour plus a 2px accent underline sitting on the band's hairline; optional count pill. In 28px bands use 12 / 500.

**Switch**: 28 x 16 track, 12 knob; off: raised track with edge outline, text3 knob; on: accent track, onAccent knob. **Checkbox** 16, radius 4, edge outline; checked: accent fill, onAccent check. **Radio** 16 circle, same logic. **Slider**: 4px track raised, accent fill, 14 knob surface with edge outline.

**Tag**: 20 high, 6 padding-x, radius 4, 12 / 500. Tones: neutral (raised ground, text2; on a canvas ground such as a toolbar band, `ground='canvas'`: surface fill with a 1px line, owner decision 20), outline (1px line), accent, profit, loss, buy, sell, warning, info (soft ground + strong text). Codes are mono.
- Exchange tag: neutral, mono (NSE, BSE, NFO, BFO, MCX, CDS, BCD, NSE_INDEX).
- Side tag: BUY in buy tone, SELL in sell tone, mono.
- Status pill: 6px dot plus label in text; dot tone: working (text2 in every look, owner decision 19), done (profit), failed (loss), off (text3).
- Mode plate: 24 high (20 in terminal toolbars), radius 4, mono 12 / 500 uppercase. Live: ink fill, onInk text. Analyze: accentSoft ground, 1px dashed accent outline, accent text.
- Count pill: 18 high, min-width 18, radius full, raised ground, text2, mono 12.

**Kbd**: 20 high, min-width 20, radius 4, raised ground, 1px line, mono 12 text2.

**Tooltip**: ink ground, onInk text, radius 6, padding 6 x 8, 12 / 16; optional key chord and a second line at 80% opacity; max width 260.

**Toast** (the app's popup alerts; keep their content, restyle only): overlay ground, 1px line, radius 8, shadow, 356 wide, 12 padding; 16 tone icon (success profit, info, warning, error loss, loading spinner), title 14 / 500, description 12 text2, close button. Use the app's real messages, for example "Switched to Analyze mode", "Analyzer (Sandbox) mode is for testing purposes only", "Logged out successfully", "Failed to toggle mode".

**Dialog**: overlay ground, 1px line, radius 12, shadow, scrim behind; header 20 padding with title 16 / 600 and a close icon button; body 20 padding; footer with buttons right-aligned, exactly one primary (or one danger). Confirm dialogs are 400 wide.

**Inline alert**: soft tone ground, 1px tone outline at 40%, radius 6, 12 padding, 16 icon, 14 text.

**Table**: header row 28 or 32, micro labels in text3, bottom hairline; body cells 12 (terminal) or 14; text left, numbers mono right; row hover raised; current row pressed with a 2px accent rule at its left edge; separators 1px grid; row actions are 24px buttons that stay visible (never hover-only). Sort caret 12.

**Stat**: micro label, then value in Data medium or large, then optional signed delta in Data small (profit or loss).

**Depth ladder**: rows 24; columns bid orders, bid qty, bid price | ask price, ask qty, ask orders; quantity bars grow outward from the centre in buySoft and sellSoft; prices in buy and sell; totals row.

**States**: empty (24 glyph text3, title 14 / 500, helper 12 text2, one secondary button), loading (skeleton blocks in raised, radius 4), error (loss glyph, message, "Retry" or "Try again" as the source says).

**Scrollbar**: 8px, thumb lineStrong, radius full, no track.

## 5. Shell and navigation (all pages except the full-screen terminals)

Today: a 56px top navbar with 10 text tabs, a 16-entry profile menu that hides half the app, a centred max-width container, a footer, and a 4-item phone bottom bar. v3 replaces it with a full-bleed frame:

- **Left rail**: 56 wide collapsed (icons with tooltips), 240 expanded (icon + label, grouped under micro labels). Canvas ground, right hairline. Current item: pressed ground, text colour, 2px accent rule at the left edge. Logo mark at top (the OpenAlgo mark is a black geometric interlaced diamond; draw a simple placeholder square mark, do not attempt the logo). Collapse toggle at the foot.
- **Top bar**: 48 high, canvas ground, bottom hairline. Left: page title (Heading) with breadcrumb in text3 for sub-pages. Middle-left: "Jump to" search field (opens a command palette listing pages; keyboard hint Kbd). Right: update badge (when present), broker badge (outline tag, mono, e.g. `zerodha`), mode plate, mode switch, theme toggle, profile avatar (28, ink fill, onInk initial).
- **Status strip**: 28 high at the bottom, canvas ground, top hairline, mono 12 text3: connection dot + "Connected", broker, session count ("3 sessions"), version, "Copyright 2026". This absorbs the old footer.
- **Page body**: full width, surface ground, panels tiled on hairlines, 16 padding inside panels (12 on tablet and phone).
- **Tablet** (768 to 1279): rail collapsed to 56; top bar unchanged.
- **Phone** (below 768): top bar 48 with menu button, page title, mode plate, avatar; bottom bar 56 + safe area with 5 items (Dashboard, Orders, Positions, Trading, Menu); the Menu item opens a full-height sheet holding the grouped navigation. All targets 44.

Navigation groups (every existing destination, regrouped; labels unchanged):

| Group | Items |
| --- | --- |
| Home | Dashboard |
| Books | Positions, Orderbook, Tradebook, Holdings, PnL Tracker, Action Center |
| Terminals | Trading, Scalping, Agent |
| Tools | Tools (hub of 20: Strategy Builder, Strategy Portfolio, Portfolio Backtester, SIP Backtester, Portfolio Analyzer, Sector Rotation, Option Chain, Option Greeks, OI Tracker, OI Range, Max Pain, Straddle Chart, Straddle PnL, Vol Surface, GEX Dashboard, Strike Profile, Gamma Density, IV Smile, OI Profile, Arbitrage) |
| Automate | Strategies, Python Strategies, Flow Editor, Platforms, Alerts |
| Data | Historify, Search, Master Contract |
| System | Logs, Sandbox, API Key, Connected devices, Leverage, Admin, Profile, Docs |

Profile avatar menu keeps: Profile, API Key, Connected devices, Docs, Logout (destructive, opens the existing "Confirm Logout" dialog).

## 6. /trading, the chart terminal (the showpiece)

Source to read: `frontend/src/pages/Trading.tsx`, `frontend/src/components/trading/*` (ChartToolbar, toolbarStyles, DrawingRail, RightRail, panelShell, ChartPane, QuickEntry, QuoteHeader, ChartBottomBar, WatchlistPanel, OptionChainPanel, ObjectsPanel, AlertsPanel, DataWindowPanel, ScriptPanel, BacktestPanel, StrategiesPanel, AgentPanel, MarketDepthPanel, PlaceOrderDialog, SymbolSearchDialog, IndicatorPickerDialog, TimeframeMenu, WorkspaceMenu, GttTab, Tip), `frontend/src/components/trading/dock/*`, `frontend/src/components/layout/AccountControls.tsx`, `frontend/src/lib/trading/drawTools.tsx`. A full written inventory is in `recon/pages-terminals.md` section 2 (read it first, it lists every band, panel, column and dialog).

Rules that hold in the redesign:

- Full-screen terminal, no app rail, no top bar. One toolbar band: Dashboard link fixed at the left, account controls fixed at the right (broker badge, mode plate, mode switch, theme toggle, profile avatar). Dashboard link, mode switch, theme toggle and avatar stay visible at every width, phone included.
- No brand names. Every glyph is a chart engine glyph: 16-unit grid, stroke 1.3 (`icons/chrome-icons.json`), drawing tools 24-unit grid, stroke 1.6, drawn at 20px (`icons/tool-icons.json`). Where the engine has no glyph (option chain, objects, scripts, backtest, agent, mode switch) use the lucide icon at the same visual weight.
- The chart canvas itself is drawn by the chart library and themed by tokens. In Paper it is `ChartCanvas`.

Engine limits (from `recon/charts-capabilities.md`, 17 Dec 2026). Draw what the engine can really do:

- /trading uses the bare engine (`createChart`), so all chrome around the canvas is the app's own; only the bottom bar, the Data window body, the Go to dialog, the timezone menu and the fallback alert editor are engine DOM. Engine DOM takes `--oac-*` tokens, so it can use Mona Sans and Geist Mono, but bottom-bar sizes are fixed (28px bar, 22px buttons).
- Canvas text cannot take our fonts: axis labels, tags, price levels, the position pill, BUY / SELL, the pane legend and watermarks are the system sans at 11px (axis text can be 10 to 14px: use 12). Draw canvas text in the system sans at those sizes. This is the one place the 12px floor and the two families do not hold.
- Pane separators and axis lines are solid 1px in every look. The grid and the crosshair can be dashed or dotted.
- Alert lines keep the engine's fixed colours in every look: armed blue `#3b82f6` dashed, triggered green `#22c55e`, disabled slate `#64748b`, expired amber `#d97706` dotted. Their badges read Alert, Triggered, Disabled, Expired, Paused.
- Working order lines (dashed, 1px) and the position line (solid, 2px) are hard-coded today; at implementation they take the buy / sell and profit / loss tokens, and the position pill's currency follows the market (it prints a rupee sign today). Draw them in the tokens.
- The on-canvas BUY / SELL panel takes the buy and sell tokens (blue, orange), muted while One-Click is off; size follows the engine scale (about 44px tall on touch). Phone: keep it as the engine draws it.
- The toolbar product control is a single toggle ("Product MIS, click for CNC"), not a segmented control. There is none on crypto symbols.
- "Chart by OpenAlgo" in the toolbar and the corner logo on the canvas are engine branding that is on today. Keep both, quiet (text3, no accent); removing them would change behaviour.
- Touch: double tap maximises a pane, one finger pans, pinch zooms time. No control may be reachable only by hover on tablet and phone.

### Desktop anatomy (1440 x 900 and 1920 x 1080)

Top to bottom, edge to edge, no gaps, no rounded panes:

1. Analyzer only: draft tape, 4px.
2. **Toolbar band**, 40 high, canvas ground, bottom hairline. Controls 28 high, 12 / 500, 6 radius, 4 gap; groups separated by 1 x 18 dividers. Left fixed: chevron-left + "Dashboard". Middle: symbol button (search glyph in a 24 square on surface with a 1px line, symbol in mono 14 / 500, exchange tag on `ground='canvas'`; owner decision 20); favourite intervals (1m 5m 15m 1h D, mono 12, current one on pressed ground) + interval menu caret; chart type; product toggle on the pressed ground (owner decision 30; none on crypto) with the quantity micro label (Qty; Lots on Indian derivatives; Contracts on Delta and the coin on CoinDCX, never Lots on crypto, owner decision 23) and a 64px numeric input; Indicators (count pill), Alerts, Compare, Replay; layout picker, chart sync, Workspaces, Templates; One-Click switch (when on: lossSoft ground, loss outline, because it sends orders without a confirm); Undo, Redo; spacer; feed status dot (8px profit); Full screen; Snapshot. Right fixed: broker badge, mode plate ("Live Mode" / "Analyze Mode" from 1800 wide, as AccountControls.tsx; short below), mode switch, theme toggle, avatar (28). At 1440 the action buttons are icon-only with tooltips; at 1920 they carry labels. Nothing may wrap. Where the middle runs out of room it scrolls sideways (overflow-x auto, as the app), and below 1600 it ends in a 32 fade into the canvas at its right edge, opaque over the last 16, so no glyph shows cut in half (owner decision 30; the same fade the tablet toolbar has).
3. **Main row**:
   - **Drawing rail**, 42 wide, canvas ground, right hairline; buttons 32 x 30, 6 radius, tool glyphs 20px. Top: Cursor; separator; 11 groups (Lines, Channels, Fibonacci & Gann, Shapes, Cycles, Patterns, Geometric studies, Forecasting, Volume studies, Measurers, Arrows & notes) each with a tiny corner caret. Foot block: Magnet, Keep tool selected, separator, Remove drawings, separator, Undo, Redo, separator, Hide drawing tools. Held tool: accentSoft ground, accent glyph.
   - **Chart grid**: panes tile on hairlines. A pane = legend overlay (top left) + canvas. Focused pane in a multi-pane layout: 1px accent frame inside the pane. Pane legend: row 1 symbol mono 14 / 500, interval and exchange in text3, then O H L C labels in text3 with values in the bar's direction colour, then signed change. The change is the bar's close against the bar before and the volume is that bar's own (legend.ts), never session or day figures (owner decision 29). Row 2: the quick entry (Sell button with bid price, quantity, Buy button with ask price; sell and buy fills). In a narrow cell (compact legend, plot under 660) Sell, quantity and Buy sit inside the plot instead, as the engine panel at 0.72 scale at (14, 44), and the study rows start at 80. Rows 3+: study legend lines (name in text2, value in the study's colour) with eye, settings, remove icon buttons on the hovered row.
   - Under the grid: **chart bottom bar**, 28 high, canvas ground, top hairline: range buttons (1D 5D 1M 3M 6M YTD 1Y 5Y All), Go to, then at the right the clock with timezone and the scale toggles (%, log, auto). Mono 12.
   - **Side panel** (one at a time): surface ground, left hairline, 40 header band. Default widths: Watchlist 392 (320 at 1440), Option chain 340, Objects 360, Alerts 340, Data window 280, Scripts 480, Backtest 400, Strategies 400, Agent 400.
   - **Right rail**, 42 wide, canvas ground, left hairline, 9 buttons: Watchlist, Option chain, Objects, Alerts, Data window, Scripts, Backtest, Strategies, Agent. Open panel's button: accentSoft ground, accent glyph.
4. **Dock**: collapsed = 28 strip (tabs Orders, Positions, Trades, GTT with count pills, expand chevron). Open = resizable, default about 232: 36 header (tabs; at right the P&L strip: "Open (3)" signed figure, "Realised" signed figure, "Live" tag, "Cancel all" and "Close all" 24px danger-outline buttons, collapse chevron), then a 28-row table.

### Tablet

- Landscape 1024 x 768: same anatomy; toolbar icon-only and horizontally scrollable in its middle section; side panel closed by default and opening as an overlay drawer from the right; dock collapsed by default.
- Portrait 768 x 1024: toolbar 44 high with 36 controls; drawing rail folded to its tab at the chart's lower left; chart takes about 58% of the height; the dock is open below it as a full-width tabbed panel; right rail stays.

### Phone (390 x 844), new, nothing exists today

- Status bar (use `get_guide({topic:"mobile-status-bar"})` markup).
- Band 1, 48 high: chevron-left (Dashboard, 44 target), symbol button (symbol mono 14 / 500 + exchange tag, with last price and signed change beneath or beside it), then mode switch, theme toggle, avatar (each a 44 target with a 28 visual).
- Band 2, 40 high, horizontally scrolling chips: mode plate first, then interval, chart type, Indicators, Alerts, Compare, Replay, layout, more.
- Chart: full width, `ChartCanvas compact`, compact one-line legend.
- Chart bottom bar 28 (ranges scroll).
- Trade bar 60: Sell button with bid, quantity stepper, Buy button with ask; 44 targets.
- Bottom tab bar 56 + 34 safe area: Chart, Watchlist, Orders, Positions, More (More holds Option chain, Alerts, Objects, Data window, Scripts, Backtest, Strategies, Agent, Trades, GTT). Current tab: accent glyph and label.
- Secondary screens: Watchlist tab, Positions tab (two-line rows with a Close action), order ticket as a bottom sheet (the Place order dialog's exact fields, quote header, market depth, 44 targets).

## 7. Sample data (use these exact values everywhere so boards agree)

Session: 17 Dec 2026, 14:35 IST. Broker badge `zerodha`. User initial `R`.

Focus instrument: **RELIANCE**, NSE, 5 minute. Last 1,543.25, change +16.85 (+1.10%). Day O 1,528.00 H 1,548.90 L 1,524.40, previous close 1,526.40. Volume 48.21L. Bid 1,543.20 x 1,250, ask 1,543.30 x 980. Current bar O 1,540.90 H 1,543.70 L 1,540.35 C 1,543.25. EMA 20 1,539.84, EMA 50 1,534.12, RSI 14 61.42.

Watchlist "Core":

| Symbol | Exch | Last | Chg | Chg% |
| --- | --- | --- | --- | --- |
| NIFTY | NSE_INDEX | 26,012.45 | +148.95 | +0.58% |
| BANKNIFTY | NSE_INDEX | 58,286.90 | -212.40 | -0.36% |
| RELIANCE | NSE | 1,543.25 | +16.85 | +1.10% |
| HDFCBANK | NSE | 987.60 | -5.15 | -0.52% |
| INFY | NSE | 1,612.30 | +14.70 | +0.92% |
| TCS | NSE | 3,198.45 | +22.10 | +0.70% |
| SBIN | NSE | 872.85 | +9.30 | +1.08% |
| ICICIBANK | NSE | 1,384.20 | -3.55 | -0.26% |
| ITC | NSE | 408.15 | -1.20 | -0.29% |
| TATAMOTORS | NSE | 742.60 | +11.85 | +1.62% |
| NIFTY29DEC26FUT | NFO | 26,081.00 | +152.30 | +0.59% |
| NIFTY29DEC2626000CE | NFO | 184.35 | +42.10 | +29.60% |
| NIFTY29DEC2626000PE | NFO | 141.20 | -38.75 | -21.53% |
| GOLDM05JAN27FUT | MCX | 1,28,412.00 | +188.00 | +0.15% |
| USDINR29DEC26FUT | CDS | 89.9175 | -0.0425 | -0.05% |

Positions (Open (3) total **+4,810.00**, Realised **+1,250.00**):

| Symbol | Exch | Product | Net qty | Avg | LTP | P&L |
| --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | MIS | +250 | 1,531.40 | 1,543.25 | +2,962.50 |
| NIFTY29DEC2626000CE | NFO | NRML | +150 | 164.70 | 184.35 | +2,947.50 |
| SBIN | NSE | MIS | -400 | 870.10 | 872.85 | -1,100.00 |

Orders today:

| Time | Symbol | Exch | Side | Type | Product | Qty | Price | Trigger | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14:32:08 | RELIANCE | NSE | SELL | LIMIT | MIS | 250 | 1,552.00 | -- | open |
| 14:05:41 | SBIN | NSE | BUY | SL | MIS | 400 | 878.00 | 877.50 | trigger pending |
| 13:48:12 | RELIANCE | NSE | BUY | MARKET | MIS | 250 | 1,531.40 | -- | complete |
| 11:20:33 | NIFTY29DEC2626000CE | NFO | BUY | LIMIT | NRML | 150 | 164.70 | -- | complete |
| 10:02:17 | INFY | NSE | BUY | LIMIT | CNC | 50 | 1,598.00 | -- | rejected |
| 09:31:05 | SBIN | NSE | SELL | MARKET | MIS | 400 | 870.10 | -- | complete |

Trades: the four complete orders above with their values (qty x price). GTT: empty ("No GTT orders").

Option chain (NIFTY, expiry 29-DEC-26, spot 26,012.45, ATM 26,000, PCR 0.94), strikes 25,800 to 26,200 step 50: invent plausible OI in lakhs and LTPs, calls falling and puts rising with strike, ATM row marked with the accent.

Second and third chart panes (multi-pane boards): NIFTY 15 minute, last 26,012.45; BANKNIFTY 15 minute, last 58,286.90 (`ChartCanvas` with a different `seed`, `last`, `position={false}`, `order={false}`).

### 7.1 Markets: Indian today, crypto today, global next

Product facts live in the docs at `openalgo-docs` (GitBook source; traders first). Read `crypto/exchanges/delta-exchange.md`, `symbol-format.md`, `api-documentation/v1/order-constants.md`, and the `new-features/` page for any feature you draw. The code wins when the two disagree; note the disagreement in your registry file.

OpenAlgo connects one broker at a time, and the broker's market decides what some pages show. Today that is Indian brokers (NSE, BSE, NFO, BFO, CDS, BCD, MCX, NCDEX and the index codes) and crypto brokers (exchange code `CRYPTO`; `broker_type: 'crypto'` in the broker plugin). More global exchanges are coming soon. The design must be market-neutral: no component may assume Indian rupees, Indian digit grouping, IST, a 09:15 to 15:30 session, the CNC / MIS / NRML products or NSE-style codes. Design the slots so a new market only changes data, never layout.

What changes by market (read the source for the exact wording on each page):

| Concern | Indian broker | Crypto broker | Rule for the design |
| --- | --- | --- | --- |
| Currency | INR, `en-IN` | USD, `en-US` (`makeFormatCurrency` in `lib/utils.ts`) | Figures carry no currency glyph by default. Where money is labelled (funds, P&L totals, charges), the currency comes from the broker: show it as a quiet code or symbol slot, never a drawn-in rupee sign. |
| Digit grouping | 1,28,412.00 | 128,412.00 | Approved 17 Dec 2026: international grouping outside Indian exchanges, the /trading terminal included (today `groupFixed` in `lib/trading/format.ts` groups the Indian way for every exchange; change it at implementation). |
| Price decimals | the exchange tick, 2 (4 for currency pairs) | as many as the price is quoted in, 2 to 8 (XRPUSD 2.1234; a coin under 1 keeps four significant digits) | Price columns are mono, right aligned, and must fit 8 decimals without wrapping. |
| Exchange tag | NSE, NFO, NSE_INDEX, MCX, CDS | CRYPTO | Neutral tag, auto width, fits a code of up to 10 characters (later NASDAQ, NYSE, HKEX and the like). |
| Session | 09:15 to 15:30 IST (by exchange), holidays and weekends closed | open 24/7, no holidays, no weekends (`sessionHours.ts`, `useMarketStatus.ts`) | Market status has no closing time for a 24/7 market. The clock's zone label is a slot (UTC+5:30 today); the chart uses the instrument's own zone outside India (`chartProfiles.ts`). |
| Products | CNC, MIS, NRML | none: Delta has no product types, ignores the one sent and reports positions as NRML (docs). The order ticket still offers NRML and MIS today. | Positions, Orders and Trades drop the Product column for a crypto broker (9 to 8, 13 to 12, 9 to 8 columns). |
| Quantity | shares (cash), lots or units (derivatives) | whole contracts for perpetuals, futures and options; fractional coin amounts for spot (0.0001 BTC) | Quantity fields and columns fit fractional amounts in mono. Words per `WORDS-BY-MARKET.md`. |
| Pages | Holdings shown; Leverage hidden | Holdings hidden; Leverage (/leverage, "Leverage Configuration") shown for brokers with leverage config | The rail and the profile menu hide and show these the same way. |
| Wording | Brokerage Calculator, Brokerage Plan, Total tax and charges | Fee Calculator, Venue Fee, Total charges | Use the source's market variant verbatim. |
| Strategies | Start Time and Stop Time | a "Run 24/7" switch row instead (Python strategy schedule) | Draw the switch row on the crypto variant. |
| Symbol search | category chips Index, Cash, F&O, Currency, Commodity | adds Crypto; futures and options reuse the Indian forms (`BTC26DEC2698000CE`, perpetual `BTCUSDFUT`) | Chips scroll or wrap; never truncate a symbol. |

What is real today: the global architecture in the repo's design docs is a plan, not integrated, and crypto is not integrated in every feature yet (owner, 17 Dec 2026). Draw a crypto row only where the app source handles crypto today (it branches on `isCrypto` / `broker_type`, or lists `CRYPTO` for that feature); confirm it in the source before drawing. Never draw a feature from the global design as if it exists. CoinDCX (in the code since main 596b22fa, 18 Dec 2026) reads `broker_type: crypto`, so it gets the crypto screens drawn with Delta Exchange as the sample; it has no boards of its own beyond its card on Select Broker, and the neutral slots (venue name, currency, quantity word) carry it. Its differences are in WORDS-BY-MARKET.md, CoinDCX check.

Global readiness: the owner plans the move to the global architecture in about three months (about March 2027). Components therefore render from capabilities, not from a market name: a control appears when the broker declares it, a figure takes its currency and zone from a slot, and quantity, product and order-type controls are lists the broker supplies. The controls that will arrive with it (time in force, Post only, Reduce only, margin mode, leverage on the ticket, funding, liquidation price) are drawn once, on a board labelled "Global architecture, not in the app yet", with the words in `WORDS-BY-MARKET.md`; they are not part of the reskin build.

Which pages get a crypto variant: any page whose source branches on the market today. Lay the crypto variant as one extra row of three boards (Live dark, Live light, Analyzer) under the Indian row, labelled "Crypto broker". Likely, each to be confirmed in the source first: /trading (desktop and phone), Positions, Order book, Trade book, Sandbox charges, Fee calculator, Leverage (crypto only), Python strategy schedule, Option chain, Strategy builder, Symbol search. Dashboard funds only if its source differs for crypto. Global exchanges are not designed yet: the market-neutral slots above are what will carry them.

Crypto sample data (use these exact values on crypto boards):

Broker badge `deltaexchange`. Focus instrument **BTCUSDFUT**, CRYPTO, 5 minute, perpetual. Last 98,412.50, change +1,236.00 (+1.27%). Day O 97,180.00 H 98,690.00 L 96,905.50. Bid 98,412.00, ask 98,413.00. Session: open 24/7.

| Symbol | Exch | Last | Chg | Chg% |
| --- | --- | --- | --- | --- |
| BTCUSDFUT | CRYPTO | 98,412.50 | +1,236.00 | +1.27% |
| ETHUSDFUT | CRYPTO | 3,642.35 | -28.40 | -0.77% |
| SOLUSDFUT | CRYPTO | 214.62 | +6.18 | +2.96% |
| BNBUSDFUT | CRYPTO | 712.40 | +3.15 | +0.44% |
| XRPUSDFUT | CRYPTO | 2.1234 | -0.0412 | -1.90% |
| BTC26DEC2698000CE | CRYPTO | 1,184.00 | +212.50 | +21.87% |

Positions (Open (2) total **+412.35**, Realised **+96.10**, in USD): BTCUSDFUT, NRML, net qty +2, avg 98,105.00, LTP 98,412.50, P&L +615.00; ETHUSDFUT, NRML, net qty -5, avg 3,601.82, LTP 3,642.35, P&L -202.65. No Product column on books for this broker.

### 7.2 Words by market

Words are chosen per market, as carefully as colours. `WORDS-BY-MARKET.md` in this folder is the glossary: which word each market uses for each idea (quantity, charges, products, market hours, big numbers, currency), which words are the source's and which are proposals. Rules: each market uses its own words; shared parts use neutral words; codes (NRML, CE, CRYPTO) are shown as data in mono tags; one idea gets one word per market on every page. Draw the source's word, except where the glossary marks a word Approved (the owner approved findings 1 to 5 on 17 Dec 2026): draw the approved word. Approved: order ticket quantity words (Shares for cash, Lots / Units for Indian derivatives, Contracts for crypto derivatives, the coin for crypto spot); L and Cr only on Indian exchanges, K / M / B elsewhere; international digit grouping outside Indian exchanges, terminal included; no Product picker on crypto symbols and plain words beside Indian product codes ("MIS · Intraday", "NRML · Overnight", "CNC · Delivery"); "Perpetual" where a perpetual's expiry would be.

## 8. Boards and lanes

- Foundations and Components boards use `Board` (Ca2), width 1440 unless told otherwise, artboard `height: "fit-content"`, artboard padding 0 so the Board fills it.
- A specimen sheet is a component `(theme) => content` placed inside three `Board` instances on three artboards: Live dark, Live light, Analyzer, left to right, 120px apart.
- Artboard names: "Area / Subject / Look", for example "Components / Controls / Live dark".
- Inside a board: sections stacked with 48 gap; each section starts with a micro label and, where useful, a one-line caption in text2; specimens sit on a `surface` panel with a 1px `line` hairline (style `c.rule`), 24 padding; label every variant and state with a 12px text3 caption. Show real content from section 7, never lorem ipsum.
- Your lane (page, top, and left of the first board) is given in your task. Place board `b` (0-based) in look `t` (0 dark, 1 light, 2 analyzer) at `left = lane.left + (b * 3 + t) * (boardWidth + 120)`, `top = lane.top`.
- Device screens (Desktop, Tablet, Phone pages): the artboard is exactly the device size, padding 0, and holds one instance of the screen component. Three looks side by side, 120px apart.

## 9. Self-review before you finish

Screenshot every board at scale 1 and check, then fix:

1. Nothing clipped, overlapping or wrapping unexpectedly. No horizontal overflow in bands.
2. All three looks render and differ only by tokens (plus the Analyzer cues).
3. Every text is 12px or larger, on the type scale, in the right family (figures and codes mono, words sans).
4. Spacing only from the scale. Edges align. Columns of numbers align right.
5. Colour only where it carries money meaning; accent only on the current thing; no stray hex values (every colour comes from the theme map).
6. Hairlines 1px and crisp; dashed between panels in Analyzer.
7. Labels and options match the source component exactly; nothing invented, nothing missing.
8. One primary button per section.
9. Market-neutral (section 7.1): nothing hard-codes rupees, Indian grouping, IST, the Indian session or the Indian products; exchange tags and price columns fit the crypto values; pages that branch on the market have the crypto row; every word matches `WORDS-BY-MARKET.md` for that market.

Then call `finish_working_on_nodes` and write your registry file.

## 10. Registry

Write `registry/<your-key>.json` with: `{"components":[{"id","name","purpose","props":"short signature"}],"artboards":[{"id","name","page"}],"notes":"anything the next designer must know, including anything you could not do"}`. Return the same object as your result. Later agents rely on it to find your components.
