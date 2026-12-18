# /master-contract

- Route: `/master-contract`
- Page file: `frontend/src/pages/MasterContract.tsx`
- Layout: Layout (the app shell)
- Family: data. Brief: [data.md](../../docs/briefs/data.md), section 5.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c28Q` Master Contract / desktop / Live dark ([picture](../../exports/boards/desktop/c28Q.webp))
- `c28U` Master Contract / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c28U.webp))
- `c2A9` Master Contract / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c2A9.webp))

**Live light**

- `c28S` Master Contract / desktop / Live light ([picture](../../exports/boards/desktop/c28S.webp))
- `c28V` Master Contract / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c28V.webp))
- `c2A7` Master Contract / desktop / Live light / Downloading ([picture](../../exports/boards/desktop/c2A7.webp))

**Analyzer**

- `c28T` Master Contract / desktop / Analyzer ([picture](../../exports/boards/desktop/c28T.webp))
- `c28W` Master Contract / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c28W.webp))
- `c2A8` Master Contract / desktop / Analyzer / Timed out ([picture](../../exports/boards/desktop/c2A8.webp))

### Tablet

**Live dark**

- `a4M8` Master Contract / tablet / Live dark ([picture](../../exports/boards/tablet/a4M8.webp))
- `a4NY` Master Contract / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a4NY.webp))
- `a4PM` Master Contract / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4PM.webp))

**Live light**

- `a4N2` Master Contract / tablet / Live light ([picture](../../exports/boards/tablet/a4N2.webp))
- `a4O0` Master Contract / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a4O0.webp))
- `a4PI` Master Contract / tablet / Live light / Downloading ([picture](../../exports/boards/tablet/a4PI.webp))

**Analyzer**

- `a4N4` Master Contract / tablet / Analyzer ([picture](../../exports/boards/tablet/a4N4.webp))
- `a4O2` Master Contract / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a4O2.webp))
- `a4PK` Master Contract / tablet / Analyzer / Timed out ([picture](../../exports/boards/tablet/a4PK.webp))

### Phone

**Live dark**

- `a4MB` Master Contract / phone / Live dark ([picture](../../exports/boards/phone/a4MB.webp))
- `a4R7` Master Contract / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4R7.webp))
- `a4SK` Master Contract / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4SK.webp))

**Live light**

- `a4QC` Master Contract / phone / Live light ([picture](../../exports/boards/phone/a4QC.webp))
- `a4RA` Master Contract / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4RA.webp))
- `a4SG` Master Contract / phone / Live light / Downloading ([picture](../../exports/boards/phone/a4SG.webp))

**Analyzer**

- `a4QE` Master Contract / phone / Analyzer ([picture](../../exports/boards/phone/a4QE.webp))
- `a4RC` Master Contract / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4RC.webp))
- `a4SI` Master Contract / phone / Analyzer / Timed out ([picture](../../exports/boards/phone/a4SI.webp))

## Paper components

- Page: CaDH MasterContractTouch, CcAU PageMasterContract
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9U DataShell.
- Library parts named on the page components: Ca11 Progress, Ca14 InlineAlert, Ca27 KeyValueList, Ca29 SectionPanel, Ca30 StatStrip, CaT Tag, CaV StatusPill.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Status strip: Paper's StatStrip takes text only, so the boards draw this strip locally. Build it from the source with the StatStrip styles; statuses print in sentence case.

## Markets

- From the brief: The page has no market branch, but the server's words differ:
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/MasterContract.test.tsx`
