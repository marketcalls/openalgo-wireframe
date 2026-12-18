# /historify

- Route: `/historify`
- Page file: `frontend/src/pages/Historify.tsx`
- Layout: FullWidthLayout (full screen)
- Family: data. Brief: [data.md](../../docs/briefs/data.md), section 1.
- Boards: 39 (desktop 13, tablet 13, phone 13)

## Boards

### Desktop

**Live dark**

- `c23P` Historify / desktop / Live dark ([picture](../../exports/boards/desktop/c23P.webp))
- `c243` Historify / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c243.webp))
- `c29E` Historify / desktop / Live dark / Remove confirm ([picture](../../exports/boards/desktop/c29E.webp))
- `c298` Historify / desktop / Live dark / Scheduler ([picture](../../exports/boards/desktop/c298.webp))
- `c292` Historify / desktop / Live dark / Selected ([picture](../../exports/boards/desktop/c292.webp))

**Live light**

- `c23X` Historify / desktop / Live light ([picture](../../exports/boards/desktop/c23X.webp))
- `c244` Historify / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c244.webp))
- `c293` Historify / desktop / Live light / Empty watchlist ([picture](../../exports/boards/desktop/c293.webp))
- `c299` Historify / desktop / Live light / Export-Import ([picture](../../exports/boards/desktop/c299.webp))

**Analyzer**

- `c23Y` Historify / desktop / Analyzer ([picture](../../exports/boards/desktop/c23Y.webp))
- `c29A` Historify / desktop / Analyzer / Create Schedule dialog ([picture](../../exports/boards/desktop/c29A.webp))
- `c245` Historify / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c245.webp))
- `c294` Historify / desktop / Analyzer / Download Jobs ([picture](../../exports/boards/desktop/c294.webp))

### Tablet

**Live dark**

- `a4L2` Historify / tablet / Live dark ([picture](../../exports/boards/tablet/a4L2.webp))
- `a4N8` Historify / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a4N8.webp))
- `a4OO` Historify / tablet / Live dark / Remove confirm ([picture](../../exports/boards/tablet/a4OO.webp))
- `a4OI` Historify / tablet / Live dark / Scheduler ([picture](../../exports/boards/tablet/a4OI.webp))
- `a4OC` Historify / tablet / Live dark / Selected ([picture](../../exports/boards/tablet/a4OC.webp))

**Live light**

- `a4MM` Historify / tablet / Live light ([picture](../../exports/boards/tablet/a4MM.webp))
- `a4NA` Historify / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a4NA.webp))
- `a4OE` Historify / tablet / Live light / Empty watchlist ([picture](../../exports/boards/tablet/a4OE.webp))
- `a4OK` Historify / tablet / Live light / Export-Import ([picture](../../exports/boards/tablet/a4OK.webp))

**Analyzer**

- `a4MO` Historify / tablet / Analyzer ([picture](../../exports/boards/tablet/a4MO.webp))
- `a4OM` Historify / tablet / Analyzer / Create Schedule dialog ([picture](../../exports/boards/tablet/a4OM.webp))
- `a4NC` Historify / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a4NC.webp))
- `a4OG` Historify / tablet / Analyzer / Download Jobs ([picture](../../exports/boards/tablet/a4OG.webp))

### Phone

**Live dark**

- `a4L4` Historify / phone / Live dark ([picture](../../exports/boards/phone/a4L4.webp))
- `a4QG` Historify / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4QG.webp))
- `a4RQ` Historify / phone / Live dark / Remove confirm ([picture](../../exports/boards/phone/a4RQ.webp))
- `a4RK` Historify / phone / Live dark / Scheduler ([picture](../../exports/boards/phone/a4RK.webp))
- `a4RE` Historify / phone / Live dark / Selected ([picture](../../exports/boards/phone/a4RE.webp))

**Live light**

- `a4PW` Historify / phone / Live light ([picture](../../exports/boards/phone/a4PW.webp))
- `a4QI` Historify / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4QI.webp))
- `a4RG` Historify / phone / Live light / Empty watchlist ([picture](../../exports/boards/phone/a4RG.webp))
- `a4RM` Historify / phone / Live light / Export-Import ([picture](../../exports/boards/phone/a4RM.webp))

**Analyzer**

- `a4PY` Historify / phone / Analyzer ([picture](../../exports/boards/phone/a4PY.webp))
- `a4RO` Historify / phone / Analyzer / Create Schedule dialog ([picture](../../exports/boards/phone/a4RO.webp))
- `a4QK` Historify / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4QK.webp))
- `a4RI` Historify / phone / Analyzer / Download Jobs ([picture](../../exports/boards/phone/a4RI.webp))

## Paper components

- Page: CaD9 HistorifyTouch, CcA3 PageHistorify
- Shell: Stays in FullWidthLayout. The boards draw it in the app shell (DataShell), so the page renders the rail, top bar and status strip itself, the way HistorifyCharts already renders the navbar. The forked account cluster in the Historify header gives way to the shared AccountControls.
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9U DataShell.
- Library parts named on the page components: Ca1I Segmented, Ca1J Tabs, Ca2Z DataTable, Ca31 FilterBar.
- Family parts: Cc9Y DataGrid, CcC9 FlowSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Touch dialogs and sheets (drawn with FlowSheet CcC9) are built on the app's Dialog and Sheet; lists inside them keep the source markup.
- Download Jobs tab: the source icon is DownloadCloud; the boards show download because the Paper icon set has no cloud-download.
- Phone lists get no Sort header: the source tables do not sort.

## Markets

- From the brief: The source lists CRYPTO for this feature (0.4): it appears in the exchange selects of the add row, the quick add, Import, Bulk Add (as text) and the Export/Import filter.
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the socket provider (components/socket)
- toasts through showToast, with their categories
- stores: `authStore`, `themeStore`
- API modules: `api/auth`, `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/HistorifyCharts.test.ts`
