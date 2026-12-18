# /historify/charts/:symbol

- Route: `/historify/charts/:symbol`
- Page file: `frontend/src/pages/HistorifyCharts.tsx`
- Layout: FullWidthLayout (full screen)
- Family: data. Brief: [data.md](../../docs/briefs/data.md), section 2.
- Boards: 30 (desktop 10, tablet 10, phone 10)

## Boards

### Desktop

**Live dark**

- `c259` Historify Charts / desktop / Live dark ([picture](../../exports/boards/desktop/c259.webp))
- `c273` Historify Charts / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c273.webp))
- `c29K` Historify Charts / desktop / Live dark / Not stored ([picture](../../exports/boards/desktop/c29K.webp))

**Live light**

- `c271` Historify Charts / desktop / Live light ([picture](../../exports/boards/desktop/c271.webp))
- `c29F` Historify Charts / desktop / Live light / 2 x 2 ([picture](../../exports/boards/desktop/c29F.webp))
- `c274` Historify Charts / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c274.webp))
- `c29L` Historify Charts / desktop / Live light / Loading ([picture](../../exports/boards/desktop/c29L.webp))

**Analyzer**

- `c272` Historify Charts / desktop / Analyzer ([picture](../../exports/boards/desktop/c272.webp))
- `c275` Historify Charts / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c275.webp))
- `c29G` Historify Charts / desktop / Analyzer / Symbol picker ([picture](../../exports/boards/desktop/c29G.webp))

### Tablet

**Live dark**

- `a4LA` Historify Charts / tablet / Live dark ([picture](../../exports/boards/tablet/a4LA.webp))
- `a4NG` Historify Charts / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a4NG.webp))
- `a4OY` Historify Charts / tablet / Live dark / Not stored ([picture](../../exports/boards/tablet/a4OY.webp))

**Live light**

- `a4MQ` Historify Charts / tablet / Live light ([picture](../../exports/boards/tablet/a4MQ.webp))
- `a4OU` Historify Charts / tablet / Live light / 2 x 2 ([picture](../../exports/boards/tablet/a4OU.webp))
- `a4NI` Historify Charts / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a4NI.webp))
- `a4P0` Historify Charts / tablet / Live light / Loading ([picture](../../exports/boards/tablet/a4P0.webp))

**Analyzer**

- `a4MS` Historify Charts / tablet / Analyzer ([picture](../../exports/boards/tablet/a4MS.webp))
- `a4NK` Historify Charts / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a4NK.webp))
- `a4OW` Historify Charts / tablet / Analyzer / Symbol picker ([picture](../../exports/boards/tablet/a4OW.webp))

### Phone

**Live dark**

- `a4LC` Historify Charts / phone / Live dark ([picture](../../exports/boards/phone/a4LC.webp))
- `a4QM` Historify Charts / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4QM.webp))
- `a4RW` Historify Charts / phone / Live dark / Not stored ([picture](../../exports/boards/phone/a4RW.webp))

**Live light**

- `a4Q0` Historify Charts / phone / Live light ([picture](../../exports/boards/phone/a4Q0.webp))
- `a4RS` Historify Charts / phone / Live light / 2 x 2 ([picture](../../exports/boards/phone/a4RS.webp))
- `a4QO` Historify Charts / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4QO.webp))
- `a4RY` Historify Charts / phone / Live light / Loading ([picture](../../exports/boards/phone/a4RY.webp))

**Analyzer**

- `a4Q2` Historify Charts / phone / Analyzer ([picture](../../exports/boards/phone/a4Q2.webp))
- `a4QQ` Historify Charts / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4QQ.webp))
- `a4RU` Historify Charts / phone / Analyzer / Symbol picker ([picture](../../exports/boards/phone/a4RU.webp))

## Paper components

- Page: CaDE HistorifyChartsTouch, CcAG PageHistorifyCharts
- Shell: Stays in FullWidthLayout and keeps rendering its own shell, now the rail (collapsed to 56), top bar and status strip in place of `<Navbar fluid />`.
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9U DataShell.
- Library parts named on the page components: Ca13 Toast, Ca16 Popover.
- Terminal parts: Ca1 ChartCanvas, Ca22 PaneLegend, Ca3V DrawingRail, Ca42 ChartBottomBar, Ca4Z PhoneChartBottomBar.
- Shell parts named on the page components: Cc9U DataShell.
- Family parts: CcC9 FlowSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 6. Chart canvas fonts and sizes: engine figures (price scale, tags, legend values) in Geist Mono; engine words in Mona Sans; the engine's text size stays at 11 by default: it is the trader's own setting in Chart settings > Appearance. Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 29. ChartPane Ca2P, PaneLegend Ca22, ChartGrid Ca35: the legend defaults to the bar's own change and volume, as `legend.ts` prints them; pass `legendClear`, `alerts`, `countdown`, `market`, `currency` and the crosshair through to ChartCanvas. Lands: Paper: library fix pass.
- 32. ChartCanvas Ca1 (the Paper drawing of the engine): the compact price scale is wide enough for 5-digit prices; the Analyzer dot grid uses the grid token; add a prop for the last bar's direction. Lands: Paper: library fix pass.
- 44. Chart comparison colours: add chart-series tokens matching `comparisonColors.ts` (amber, lime, cyan, violet, pink); LegendRow Ca24 uses them. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 101. Chart engine behaviours (openalgo-charts): order and position pills are not clamped inside narrow plots; price tags have no collision avoidance; the light time-navigator tooltip has low contrast.

## Build the source

Where the boards and the app differ here, build what the app does:

- Touch dialogs and sheets (drawn with FlowSheet CcC9) are built on the app's Dialog and Sheet; lists inside them keep the source markup.

## Markets

- From the brief: CRYPTO data charts on the 24/7 calendar (`sessionHours.ts:32`), so W, M and computed minute intervals include weekends. The price scale and status line are engine DOM.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/historify`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/HistorifyCharts.test.ts`
