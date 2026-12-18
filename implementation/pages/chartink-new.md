# /chartink/new

- Route: `/chartink/new`
- Page file: `frontend/src/pages/chartink/NewChartinkStrategy.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 5.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `c21V` Create Chartink Strategy / desktop / Live dark ([picture](../../exports/boards/desktop/c21V.webp))
- `c22P` Create Chartink Strategy / desktop / Live dark / Creating ([picture](../../exports/boards/desktop/c22P.webp))

**Live light**

- `c21W` Create Chartink Strategy / desktop / Live light ([picture](../../exports/boards/desktop/c21W.webp))
- `c22N` Create Chartink Strategy / desktop / Live light / Errors ([picture](../../exports/boards/desktop/c22N.webp))

**Analyzer**

- `c21X` Create Chartink Strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/c21X.webp))
- `c22O` Create Chartink Strategy / desktop / Analyzer / Positional ([picture](../../exports/boards/desktop/c22O.webp))

### Tablet

**Live dark**

- `a4EY` Create Chartink Strategy / tablet / Live dark ([picture](../../exports/boards/tablet/a4EY.webp))
- `a4HS` Create Chartink Strategy / tablet / Live dark / Creating ([picture](../../exports/boards/tablet/a4HS.webp))

**Live light**

- `a4F0` Create Chartink Strategy / tablet / Live light ([picture](../../exports/boards/tablet/a4F0.webp))
- `a4HO` Create Chartink Strategy / tablet / Live light / Errors ([picture](../../exports/boards/tablet/a4HO.webp))

**Analyzer**

- `a4F2` Create Chartink Strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/a4F2.webp))
- `a4HQ` Create Chartink Strategy / tablet / Analyzer / Positional ([picture](../../exports/boards/tablet/a4HQ.webp))

### Phone

**Live dark**

- `a4JC` Create Chartink Strategy / phone / Live dark ([picture](../../exports/boards/phone/a4JC.webp))
- `a4KI` Create Chartink Strategy / phone / Live dark / Creating ([picture](../../exports/boards/phone/a4KI.webp))

**Live light**

- `a4JE` Create Chartink Strategy / phone / Live light ([picture](../../exports/boards/phone/a4JE.webp))
- `a4KE` Create Chartink Strategy / phone / Live light / Errors ([picture](../../exports/boards/phone/a4KE.webp))

**Analyzer**

- `a4JG` Create Chartink Strategy / phone / Analyzer ([picture](../../exports/boards/phone/a4JG.webp))
- `a4KG` Create Chartink Strategy / phone / Analyzer / Positional ([picture](../../exports/boards/phone/a4KG.webp))

## Paper components

- Page: Cc9Q PageChartinkNew
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Library parts named on the page components: Ca13 Toast.
- Family parts: CbD7 PlatformsPanel, Cc9C PlatformsPageBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch. Indian only (NSE/BSE, IST session defaults).
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/chartink`
- every request, route, query key, store field, toast category, accessible role and name, and test id
