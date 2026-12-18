# /sector-rotation

- Route: `/sector-rotation`
- Page file: `frontend/src/pages/SectorRotation.tsx`
- Layout: Layout (the app shell)
- Family: portfolio-tools. Brief: [portfolio-tools.md](../../docs/briefs/portfolio-tools.md), section 6.
- Boards: 24 (desktop 14, tablet 5, phone 5)

## Boards

### Desktop

**Live dark**

- `a3B8` Sector Rotation / desktop / Live dark ([picture](../../exports/boards/desktop/a3B8.webp))
- `a3CA` Sector Rotation / desktop / Live dark / Customised, Not on the map ([picture](../../exports/boards/desktop/a3CA.webp))
- `a3C4` Sector Rotation / desktop / Live dark / Focused trail ([picture](../../exports/boards/desktop/a3C4.webp))
- `a3CG` Sector Rotation / desktop / Live dark / No API key ([picture](../../exports/boards/desktop/a3CG.webp))
- `a3CM` Sector Rotation / desktop / Live dark / Toast saved ([picture](../../exports/boards/desktop/a3CM.webp))

**Live light**

- `a3C0` Sector Rotation / desktop / Live light ([picture](../../exports/boards/desktop/a3C0.webp))
- `a3CI` Sector Rotation / desktop / Live light / Error ([picture](../../exports/boards/desktop/a3CI.webp))
- `a3C6` Sector Rotation / desktop / Live light / Hidden rows ([picture](../../exports/boards/desktop/a3C6.webp))
- `a3CC` Sector Rotation / desktop / Live light / Loading ([picture](../../exports/boards/desktop/a3CC.webp))
- `a3CO` Sector Rotation / desktop / Live light / Toast save failed ([picture](../../exports/boards/desktop/a3CO.webp))

**Analyzer**

- `a3C2` Sector Rotation / desktop / Analyzer ([picture](../../exports/boards/desktop/a3C2.webp))
- `a3CE` Sector Rotation / desktop / Analyzer / Empty map ([picture](../../exports/boards/desktop/a3CE.webp))
- `a3CK` Sector Rotation / desktop / Analyzer / Methodology dialog ([picture](../../exports/boards/desktop/a3CK.webp))
- `a3C8` Sector Rotation / desktop / Analyzer / Weekly ([picture](../../exports/boards/desktop/a3C8.webp))

### Tablet

**Live dark**

- `a5X8` Sector Rotation / tablet / Live dark ([picture](../../exports/boards/tablet/a5X8.webp))
- `a5Y4` Sector Rotation / tablet / Live dark / Focus ([picture](../../exports/boards/tablet/a5Y4.webp))

**Live light**

- `a5XW` Sector Rotation / tablet / Live light ([picture](../../exports/boards/tablet/a5XW.webp))

**Analyzer**

- `a5XY` Sector Rotation / tablet / Analyzer ([picture](../../exports/boards/tablet/a5XY.webp))
- `a5Y6` Sector Rotation / tablet / Analyzer / Methodology ([picture](../../exports/boards/tablet/a5Y6.webp))

### Phone

**Live dark**

- `a5XA` Sector Rotation / phone / Live dark ([picture](../../exports/boards/phone/a5XA.webp))
- `a5Y8` Sector Rotation / phone / Live dark / Tapped trail ([picture](../../exports/boards/phone/a5Y8.webp))

**Live light**

- `a5Y0` Sector Rotation / phone / Live light ([picture](../../exports/boards/phone/a5Y0.webp))
- `a5YA` Sector Rotation / phone / Live light / Methodology ([picture](../../exports/boards/phone/a5YA.webp))

**Analyzer**

- `a5Y2` Sector Rotation / phone / Analyzer ([picture](../../exports/boards/phone/a5Y2.webp))

## Paper components

- Page: CaCR PageSectorRotation
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca1D IconButton, Ca1I Segmented, Ca1N Slider, CaT Tag.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Cc8N PortfolioToolHeader.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 19. In Analyzer, info and accent are the same cyan: the StatusPill working tone and the Active alert dots use text2 in every look. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- The Methodology dialog is drawn locally on the boards; build it on the app's Dialog (36 close on tablet). The phone sheet keeps the source list markup.

## Markets

- From the brief: Indian indices and stocks only (NSE, BSE, NSE_INDEX, BSE_INDEX, MCX_INDEX, GLOBAL_INDEX in the search). No crypto variant.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- stores: `authStore`, `sectorRotationStore`
- API modules: `api/sector-rotation`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/SectorRotation.test.tsx`
