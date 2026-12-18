# /chart/test

- Route: `/chart/test`
- Page file: `frontend/src/pages/ChartTest.tsx`
- Layout: Layout (the app shell)
- Family: developer. Brief: [developer.md](../../docs/briefs/developer.md), section D.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `a334` Chart Test / desktop / Live dark ([picture](../../exports/boards/desktop/a334.webp))
- `a37O` Chart Test / desktop / Live dark / Already added toast ([picture](../../exports/boards/desktop/a37O.webp))
- `a37I` Chart Test / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/a37I.webp))
- `a37M` Chart Test / desktop / Live dark / Pane history error ([picture](../../exports/boards/desktop/a37M.webp))
- `a37K` Chart Test / desktop / Live dark / Search open ([picture](../../exports/boards/desktop/a37K.webp))

**Live light**

- `a33I` Chart Test / desktop / Live light ([picture](../../exports/boards/desktop/a33I.webp))

**Analyzer**

- `a33K` Chart Test / desktop / Analyzer ([picture](../../exports/boards/desktop/a33K.webp))

### Tablet

**Live dark**

- `a3G4` Chart Test / tablet / Live dark ([picture](../../exports/boards/tablet/a3G4.webp))
- `a5HO` Chart Test / tablet / Live dark / Already added toast ([picture](../../exports/boards/tablet/a5HO.webp))
- `a5HI` Chart Test / tablet / Live dark / Empty ([picture](../../exports/boards/tablet/a5HI.webp))
- `a5HM` Chart Test / tablet / Live dark / Pane history error ([picture](../../exports/boards/tablet/a5HM.webp))
- `a5HK` Chart Test / tablet / Live dark / Search open ([picture](../../exports/boards/tablet/a5HK.webp))

**Live light**

- `a3GU` Chart Test / tablet / Live light ([picture](../../exports/boards/tablet/a3GU.webp))

**Analyzer**

- `a3GW` Chart Test / tablet / Analyzer ([picture](../../exports/boards/tablet/a3GW.webp))

### Phone

**Live dark**

- `a5J4` Chart Test / phone / Live dark ([picture](../../exports/boards/phone/a5J4.webp))
- `a5K4` Chart Test / phone / Live dark / Already added toast ([picture](../../exports/boards/phone/a5K4.webp))
- `a5JY` Chart Test / phone / Live dark / Empty ([picture](../../exports/boards/phone/a5JY.webp))
- `a5K2` Chart Test / phone / Live dark / Pane history error ([picture](../../exports/boards/phone/a5K2.webp))
- `a5K0` Chart Test / phone / Live dark / Search open ([picture](../../exports/boards/phone/a5K0.webp))

**Live light**

- `a5J6` Chart Test / phone / Live light ([picture](../../exports/boards/phone/a5J6.webp))

**Analyzer**

- `a5J8` Chart Test / phone / Analyzer ([picture](../../exports/boards/phone/a5J8.webp))

## Paper components

- Page: CaCK PageChartTest
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca1G SelectTrigger, Ca1I Segmented.
- Terminal parts: Ca1 ChartCanvas.
- Shell parts named on the page components: Ca6A BooksShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 6. Chart canvas fonts and sizes: engine figures (price scale, tags, legend values) in Geist Mono; engine words in Mona Sans; the engine's text size stays at 11 by default: it is the trader's own setting in Chart settings > Appearance. Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.
- 32. ChartCanvas Ca1 (the Paper drawing of the engine): the compact price scale is wide enough for 5-digit prices; the Analyzer dot grid uses the grid token; add a prop for the last bar's direction. Lands: Paper: library fix pass.
- 44. Chart comparison colours: add chart-series tokens matching `comparisonColors.ts` (amber, lime, cyan, violet, pink); LegendRow Ca24 uses them. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 101. Chart engine behaviours (openalgo-charts): order and position pills are not clamped inside narrow plots; price tags have no collision avoidance; the light time-navigator tooltip has low contrast.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only, confirmed (0.2). The exchange list is hard-coded, the IST offset is fixed on both sides, and the price is `en-IN`.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- live market data (useMarketData)
- toasts through showToast, with their categories
- stores: `themeStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/ChartTest.test.tsx`
