# /chartink/:strategyId/configure

- Route: `/chartink/:strategyId/configure`
- Page file: `frontend/src/pages/chartink/ConfigureChartinkSymbols.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 7.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c227` Configure Symbols / desktop / Live dark ([picture](../../exports/boards/desktop/c227.webp))
- `c22Y` Configure Symbols / desktop / Live dark / Bulk imported ([picture](../../exports/boards/desktop/c22Y.webp))
- `c22V` Configure Symbols / desktop / Live dark / Remove Symbol dialog ([picture](../../exports/boards/desktop/c22V.webp))

**Live light**

- `c228` Configure Symbols / desktop / Live light ([picture](../../exports/boards/desktop/c228.webp))
- `c22T` Configure Symbols / desktop / Live light / Bulk Import ([picture](../../exports/boards/desktop/c22T.webp))
- `c22W` Configure Symbols / desktop / Live light / Empty ([picture](../../exports/boards/desktop/c22W.webp))

**Analyzer**

- `c229` Configure Symbols / desktop / Analyzer ([picture](../../exports/boards/desktop/c229.webp))
- `c22X` Configure Symbols / desktop / Analyzer / Failed load ([picture](../../exports/boards/desktop/c22X.webp))
- `c22U` Configure Symbols / desktop / Analyzer / Search popover ([picture](../../exports/boards/desktop/c22U.webp))

### Tablet

**Live dark**

- `a4GY` Configure Symbols / tablet / Live dark ([picture](../../exports/boards/tablet/a4GY.webp))
- `a4IA` Configure Symbols / tablet / Live dark / Bulk imported ([picture](../../exports/boards/tablet/a4IA.webp))
- `a4I4` Configure Symbols / tablet / Live dark / Remove Symbol dialog ([picture](../../exports/boards/tablet/a4I4.webp))

**Live light**

- `a4H0` Configure Symbols / tablet / Live light ([picture](../../exports/boards/tablet/a4H0.webp))
- `a4I0` Configure Symbols / tablet / Live light / Bulk Import ([picture](../../exports/boards/tablet/a4I0.webp))
- `a4I6` Configure Symbols / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a4I6.webp))

**Analyzer**

- `a4H2` Configure Symbols / tablet / Analyzer ([picture](../../exports/boards/tablet/a4H2.webp))
- `a4I8` Configure Symbols / tablet / Analyzer / Failed load ([picture](../../exports/boards/tablet/a4I8.webp))
- `a4I2` Configure Symbols / tablet / Analyzer / Search popover ([picture](../../exports/boards/tablet/a4I2.webp))

### Phone

**Live dark**

- `a4JO` Configure Symbols / phone / Live dark ([picture](../../exports/boards/phone/a4JO.webp))
- `a4L0` Configure Symbols / phone / Live dark / Bulk imported ([picture](../../exports/boards/phone/a4L0.webp))
- `a4KU` Configure Symbols / phone / Live dark / Remove Symbol dialog ([picture](../../exports/boards/phone/a4KU.webp))

**Live light**

- `a4JQ` Configure Symbols / phone / Live light ([picture](../../exports/boards/phone/a4JQ.webp))
- `a4KQ` Configure Symbols / phone / Live light / Bulk Import ([picture](../../exports/boards/phone/a4KQ.webp))
- `a4KW` Configure Symbols / phone / Live light / Empty ([picture](../../exports/boards/phone/a4KW.webp))

**Analyzer**

- `a4JS` Configure Symbols / phone / Analyzer ([picture](../../exports/boards/phone/a4JS.webp))
- `a4KY` Configure Symbols / phone / Analyzer / Failed load ([picture](../../exports/boards/phone/a4KY.webp))
- `a4KS` Configure Symbols / phone / Analyzer / Search popover ([picture](../../exports/boards/phone/a4KS.webp))

## Paper components

- Page: Cc9S PageChartinkConfigure
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Library parts named on the page components: Ca1J Tabs.
- Family parts: CbD7 PlatformsPanel, CbD8 MappingRows, Cc9C PlatformsPageBand, Cc9J SymbolResults.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone tabs: two equal columns (TabsList grid-cols-2), as the source; the board shows them at their natural width.

## Markets

- From the brief: No branch; NSE and BSE, MIS and CNC only. Quantity is units, not lots (docs).
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/chartink`
- every request, route, query key, store field, toast category, accessible role and name, and test id
