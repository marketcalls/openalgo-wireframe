# /chartink/:strategyId

- Route: `/chartink/:strategyId`
- Page file: `frontend/src/pages/chartink/ViewChartinkStrategy.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 6.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `c221` View Chartink Strategy / desktop / Live dark ([picture](../../exports/boards/desktop/c221.webp))
- `c22S` View Chartink Strategy / desktop / Live dark / Empty mappings ([picture](../../exports/boards/desktop/c22S.webp))

**Live light**

- `c222` View Chartink Strategy / desktop / Live light ([picture](../../exports/boards/desktop/c222.webp))
- `c22Q` View Chartink Strategy / desktop / Live light / Inactive ([picture](../../exports/boards/desktop/c22Q.webp))

**Analyzer**

- `c223` View Chartink Strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/c223.webp))
- `c22R` View Chartink Strategy / desktop / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/desktop/c22R.webp))

### Tablet

**Live dark**

- `a4F4` View Chartink Strategy / tablet / Live dark ([picture](../../exports/boards/tablet/a4F4.webp))
- `a4HY` View Chartink Strategy / tablet / Live dark / Empty mappings ([picture](../../exports/boards/tablet/a4HY.webp))

**Live light**

- `a4GU` View Chartink Strategy / tablet / Live light ([picture](../../exports/boards/tablet/a4GU.webp))
- `a4HU` View Chartink Strategy / tablet / Live light / Inactive ([picture](../../exports/boards/tablet/a4HU.webp))

**Analyzer**

- `a4GW` View Chartink Strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/a4GW.webp))
- `a4HW` View Chartink Strategy / tablet / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/tablet/a4HW.webp))

### Phone

**Live dark**

- `a4JI` View Chartink Strategy / phone / Live dark ([picture](../../exports/boards/phone/a4JI.webp))
- `a4KO` View Chartink Strategy / phone / Live dark / Empty mappings ([picture](../../exports/boards/phone/a4KO.webp))

**Live light**

- `a4JK` View Chartink Strategy / phone / Live light ([picture](../../exports/boards/phone/a4JK.webp))
- `a4KK` View Chartink Strategy / phone / Live light / Inactive ([picture](../../exports/boards/phone/a4KK.webp))

**Analyzer**

- `a4JM` View Chartink Strategy / phone / Analyzer ([picture](../../exports/boards/phone/a4JM.webp))
- `a4KM` View Chartink Strategy / phone / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/phone/a4KM.webp))

## Paper components

- Page: Cc9R PageChartinkView
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Family parts: CbD7 PlatformsPanel, CbD8 MappingRows, Cc9C PlatformsPageBand, Cc9D PlatformsNotice, Cc9E CodeField.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch; Indian only. No crypto row.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/chartink`
- every request, route, query key, store field, toast category, accessible role and name, and test id
