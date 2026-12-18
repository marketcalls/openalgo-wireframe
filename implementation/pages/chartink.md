# /chartink

- Route: `/chartink`
- Page file: `frontend/src/pages/chartink/ChartinkIndex.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 4.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c21C` Chartink Strategies / desktop / Live dark ([picture](../../exports/boards/desktop/c21C.webp))
- `c22J` Chartink Strategies / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c22J.webp))
- `c22M` Chartink Strategies / desktop / Live dark / Webhook copied ([picture](../../exports/boards/desktop/c22M.webp))

**Live light**

- `c21E` Chartink Strategies / desktop / Live light ([picture](../../exports/boards/desktop/c21E.webp))
- `c22K` Chartink Strategies / desktop / Live light / Empty ([picture](../../exports/boards/desktop/c22K.webp))

**Analyzer**

- `c21F` Chartink Strategies / desktop / Analyzer ([picture](../../exports/boards/desktop/c21F.webp))
- `c22L` Chartink Strategies / desktop / Analyzer / Localhost warning ([picture](../../exports/boards/desktop/c22L.webp))

### Tablet

**Live dark**

- `b4ES` Chartink Strategies / tablet / Live dark ([picture](../../exports/boards/tablet/b4ES.webp))
- `a4HG` Chartink Strategies / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4HG.webp))
- `a4HM` Chartink Strategies / tablet / Live dark / Webhook copied ([picture](../../exports/boards/tablet/a4HM.webp))

**Live light**

- `a4EU` Chartink Strategies / tablet / Live light ([picture](../../exports/boards/tablet/a4EU.webp))
- `a4HI` Chartink Strategies / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a4HI.webp))

**Analyzer**

- `a4EW` Chartink Strategies / tablet / Analyzer ([picture](../../exports/boards/tablet/a4EW.webp))
- `a4HK` Chartink Strategies / tablet / Analyzer / Localhost warning ([picture](../../exports/boards/tablet/a4HK.webp))

### Phone

**Live dark**

- `a4J6` Chartink Strategies / phone / Live dark ([picture](../../exports/boards/phone/a4J6.webp))
- `a4K6` Chartink Strategies / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4K6.webp))
- `a4KC` Chartink Strategies / phone / Live dark / Webhook copied ([picture](../../exports/boards/phone/a4KC.webp))

**Live light**

- `a4J8` Chartink Strategies / phone / Live light ([picture](../../exports/boards/phone/a4J8.webp))
- `a4K8` Chartink Strategies / phone / Live light / Empty ([picture](../../exports/boards/phone/a4K8.webp))

**Analyzer**

- `a4JA` Chartink Strategies / phone / Analyzer ([picture](../../exports/boards/phone/a4JA.webp))
- `a4KA` Chartink Strategies / phone / Analyzer / Localhost warning ([picture](../../exports/boards/phone/a4KA.webp))

## Paper components

- Page: Cc9P PageChartinkIndex
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Library parts named on the page components: Ca17 EmptyState, CaS Button.
- Family parts: CbD7 PlatformsPanel, Cc9C PlatformsPageBand, Cc9D PlatformsNotice, Cc9F CopyChip, Cc9N StrategyTable, Cc9O KeywordReference.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 39. Button CaS: add a trailing-icon slot (for the external-link icon), and give the link variant a resting underline, because touch screens have no hover. Lands: Paper: library fix pass.
- 40. EmptyState Ca17: a wider helper line, any Icon, and an action at 32 or 36 that can carry an icon. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch. Chartink is cash-market only by design: NSE and BSE, MIS and CNC (`types/chartink.ts:51-57`, server `openalgo/blueprints/chartink.py:84` `VALID_EXCHANGES = ["NSE", "BSE"]`; docs "Chartink strategies are cash-market only").
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/chartink`
- every request, route, query key, store field, toast category, accessible role and name, and test id
