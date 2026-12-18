# /admin/diagnostics

- Route: `/admin/diagnostics`
- Page file: `frontend/src/pages/admin/Diagnostics.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 5.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `a2G5` Diagnostics / desktop / Live dark ([picture](../../exports/boards/desktop/a2G5.webp))
- `a2KT` Diagnostics / desktop / Live dark / crypto broker probe failed ([picture](../../exports/boards/desktop/a2KT.webp))
- `a2KW` Diagnostics / desktop / Live dark / secret strength ([picture](../../exports/boards/desktop/a2KW.webp))

**Live light**

- `a2HM` Diagnostics / desktop / Live light ([picture](../../exports/boards/desktop/a2HM.webp))
- `a2KU` Diagnostics / desktop / Live light / grouped expanded ([picture](../../exports/boards/desktop/a2KU.webp))
- `a2KR` Diagnostics / desktop / Live light / web server note ([picture](../../exports/boards/desktop/a2KR.webp))

**Analyzer**

- `a2HO` Diagnostics / desktop / Analyzer ([picture](../../exports/boards/desktop/a2HO.webp))
- `a2KS` Diagnostics / desktop / Analyzer / probes not run ([picture](../../exports/boards/desktop/a2KS.webp))
- `a2KV` Diagnostics / desktop / Analyzer / recent expanded ([picture](../../exports/boards/desktop/a2KV.webp))

### Tablet

**Live dark**

- `a5E3` Diagnostics / tablet / Live dark ([picture](../../exports/boards/tablet/a5E3.webp))
- `a5EH` Diagnostics / tablet / Live dark / crypto broker probe failed ([picture](../../exports/boards/tablet/a5EH.webp))
- `a5EN` Diagnostics / tablet / Live dark / secret strength ([picture](../../exports/boards/tablet/a5EN.webp))

**Live light**

- `a5E9` Diagnostics / tablet / Live light ([picture](../../exports/boards/tablet/a5E9.webp))
- `a5EJ` Diagnostics / tablet / Live light / grouped expanded ([picture](../../exports/boards/tablet/a5EJ.webp))
- `a5ED` Diagnostics / tablet / Live light / web server note ([picture](../../exports/boards/tablet/a5ED.webp))

**Analyzer**

- `a5EB` Diagnostics / tablet / Analyzer ([picture](../../exports/boards/tablet/a5EB.webp))
- `a5EF` Diagnostics / tablet / Analyzer / probes not run ([picture](../../exports/boards/tablet/a5EF.webp))
- `a5EL` Diagnostics / tablet / Analyzer / recent expanded ([picture](../../exports/boards/tablet/a5EL.webp))

### Phone

**Live dark**

- `a5EP` Diagnostics / phone / Live dark ([picture](../../exports/boards/phone/a5EP.webp))
- `a5EZ` Diagnostics / phone / Live dark / crypto broker probe failed ([picture](../../exports/boards/phone/a5EZ.webp))
- `a5F5` Diagnostics / phone / Live dark / secret strength ([picture](../../exports/boards/phone/a5F5.webp))

**Live light**

- `a5ER` Diagnostics / phone / Live light ([picture](../../exports/boards/phone/a5ER.webp))
- `a5F1` Diagnostics / phone / Live light / grouped expanded ([picture](../../exports/boards/phone/a5F1.webp))
- `a5EV` Diagnostics / phone / Live light / web server note ([picture](../../exports/boards/phone/a5EV.webp))

**Analyzer**

- `a5ET` Diagnostics / phone / Analyzer ([picture](../../exports/boards/phone/a5ET.webp))
- `a5EX` Diagnostics / phone / Analyzer / probes not run ([picture](../../exports/boards/phone/a5EX.webp))
- `a5F3` Diagnostics / phone / Analyzer / recent expanded ([picture](../../exports/boards/phone/a5F3.webp))

## Paper components

- Page: CaBX PageDiagnostics
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Library parts named on the page components: Ca14 InlineAlert, Ca1D IconButton, Ca1I Segmented, Ca27 KeyValueList, Ca2Z DataTable, Ca31 FilterBar.
- Family parts: CaBH AdminTable, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Recent errors filters: the level select comes first, as Diagnostics.tsx orders them; the touch boards put search first because FilterBar has a fixed order.
- Touch panels: the title inset follows the body (12 on tablet and phone); the boards still inset the title 16.

## Markets

- From the brief: No branch on the broker's market. Two data effects:
- Crypto boards: 3 (desktop 1, tablet 1, phone 1).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/admin/Diagnostics.test.tsx`, `pages/admin/webServerSummary.test.ts`
