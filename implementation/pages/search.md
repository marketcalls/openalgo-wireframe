# /search

- Route: `/search`
- Page file: `frontend/src/pages/Search.tsx`
- Layout: Layout (the app shell)
- Family: data. Brief: [data.md](../../docs/briefs/data.md), section 4.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c27N` Search Results / desktop / Live dark ([picture](../../exports/boards/desktop/c27N.webp))
- `c27Q` Search Results / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c27Q.webp))
- `c2A6` Search Results / desktop / Live dark / Session expired ([picture](../../exports/boards/desktop/c2A6.webp))

**Live light**

- `c27O` Search Results / desktop / Live light ([picture](../../exports/boards/desktop/c27O.webp))
- `c27R` Search Results / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c27R.webp))
- `c2A1` Search Results / desktop / Live light / Paginated ([picture](../../exports/boards/desktop/c2A1.webp))

**Analyzer**

- `c27P` Search Results / desktop / Analyzer ([picture](../../exports/boards/desktop/c27P.webp))
- `c27S` Search Results / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c27S.webp))
- `c2A2` Search Results / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/c2A2.webp))

### Tablet

**Live dark**

- `a4M2` Search Results / tablet / Live dark ([picture](../../exports/boards/tablet/a4M2.webp))
- `a4NS` Search Results / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a4NS.webp))
- `a4PG` Search Results / tablet / Live dark / Session expired ([picture](../../exports/boards/tablet/a4PG.webp))

**Live light**

- `a4MY` Search Results / tablet / Live light ([picture](../../exports/boards/tablet/a4MY.webp))
- `a4NU` Search Results / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a4NU.webp))
- `a4PC` Search Results / tablet / Live light / Paginated ([picture](../../exports/boards/tablet/a4PC.webp))

**Analyzer**

- `a4N0` Search Results / tablet / Analyzer ([picture](../../exports/boards/tablet/a4N0.webp))
- `a4NW` Search Results / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a4NW.webp))
- `a4PE` Search Results / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a4PE.webp))

### Phone

**Live dark**

- `a4M4` Search Results / phone / Live dark ([picture](../../exports/boards/phone/a4M4.webp))
- `a4R0` Search Results / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4R0.webp))
- `a4SE` Search Results / phone / Live dark / Session expired ([picture](../../exports/boards/phone/a4SE.webp))

**Live light**

- `a4Q8` Search Results / phone / Live light ([picture](../../exports/boards/phone/a4Q8.webp))
- `a4R2` Search Results / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4R2.webp))
- `a4SA` Search Results / phone / Live light / Paginated ([picture](../../exports/boards/phone/a4SA.webp))

**Analyzer**

- `a4QA` Search Results / phone / Analyzer ([picture](../../exports/boards/phone/a4QA.webp))
- `a4R4` Search Results / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4R4.webp))
- `a4SC` Search Results / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a4SC.webp))

## Paper components

- Page: CaDG SearchResultsTouch, CcAT PageSearchResults
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9U DataShell.
- Library parts named on the page components: Ca13 Toast, Ca28 Pagination, CaDY ListSortHeader, CaZ Spinner.
- Family parts: Cc9Y DataGrid.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- ListSortHeader: line the Sort label up with the row figures; the board sits it 4 px inside them.

## Markets

- From the brief: No branch, but the data reads differently on crypto (0.4):
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- every request, route, query key, store field, toast category, accessible role and name, and test id
