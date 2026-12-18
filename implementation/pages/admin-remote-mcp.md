# /admin/remote-mcp

- Route: `/admin/remote-mcp`
- Page file: `frontend/src/pages/admin/RemoteMcp.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 6.
- Boards: 28 (desktop 9, tablet 10, phone 9)

## Boards

### Desktop

**Live dark**

- `a2J3` Remote MCP / desktop / Live dark ([picture](../../exports/boards/desktop/a2J3.webp))
- `a2L8` Remote MCP / desktop / Live dark / empty pending ([picture](../../exports/boards/desktop/a2L8.webp))
- `a2L5` Remote MCP / desktop / Live dark / revoke dialog ([picture](../../exports/boards/desktop/a2L5.webp))

**Live light**

- `a2J6` Remote MCP / desktop / Live light ([picture](../../exports/boards/desktop/a2J6.webp))
- `a2L3` Remote MCP / desktop / Live light / disabled ([picture](../../exports/boards/desktop/a2L3.webp))
- `a2L6` Remote MCP / desktop / Live light / kill switch dialog ([picture](../../exports/boards/desktop/a2L6.webp))

**Analyzer**

- `a2J8` Remote MCP / desktop / Analyzer ([picture](../../exports/boards/desktop/a2J8.webp))
- `a2L7` Remote MCP / desktop / Analyzer / audit expanded ([picture](../../exports/boards/desktop/a2L7.webp))
- `a2L4` Remote MCP / desktop / Analyzer / restart required ([picture](../../exports/boards/desktop/a2L4.webp))

### Tablet

**Live dark**

- `a5FK` Remote MCP / tablet / Live dark ([picture](../../exports/boards/tablet/a5FK.webp))
- `a5G4` Remote MCP / tablet / Live dark / Portrait 768 x 1024 ([picture](../../exports/boards/tablet/a5G4.webp))
- `a5G2` Remote MCP / tablet / Live dark / empty pending ([picture](../../exports/boards/tablet/a5G2.webp))
- `a5FW` Remote MCP / tablet / Live dark / revoke dialog ([picture](../../exports/boards/tablet/a5FW.webp))

**Live light**

- `a5FO` Remote MCP / tablet / Live light ([picture](../../exports/boards/tablet/a5FO.webp))
- `a5FS` Remote MCP / tablet / Live light / disabled ([picture](../../exports/boards/tablet/a5FS.webp))
- `a5FY` Remote MCP / tablet / Live light / kill switch dialog ([picture](../../exports/boards/tablet/a5FY.webp))

**Analyzer**

- `a5FQ` Remote MCP / tablet / Analyzer ([picture](../../exports/boards/tablet/a5FQ.webp))
- `a5G0` Remote MCP / tablet / Analyzer / audit expanded ([picture](../../exports/boards/tablet/a5G0.webp))
- `a5FU` Remote MCP / tablet / Analyzer / restart required ([picture](../../exports/boards/tablet/a5FU.webp))

### Phone

**Live dark**

- `a5FM` Remote MCP / phone / Live dark ([picture](../../exports/boards/phone/a5FM.webp))
- `a5GO` Remote MCP / phone / Live dark / empty pending ([picture](../../exports/boards/phone/a5GO.webp))
- `a5GI` Remote MCP / phone / Live dark / revoke dialog ([picture](../../exports/boards/phone/a5GI.webp))

**Live light**

- `a5GA` Remote MCP / phone / Live light ([picture](../../exports/boards/phone/a5GA.webp))
- `a5GE` Remote MCP / phone / Live light / disabled ([picture](../../exports/boards/phone/a5GE.webp))
- `a5GK` Remote MCP / phone / Live light / kill switch dialog ([picture](../../exports/boards/phone/a5GK.webp))

**Analyzer**

- `a5GC` Remote MCP / phone / Analyzer ([picture](../../exports/boards/phone/a5GC.webp))
- `a5GM` Remote MCP / phone / Analyzer / audit expanded ([picture](../../exports/boards/phone/a5GM.webp))
- `a5GG` Remote MCP / phone / Analyzer / restart required ([picture](../../exports/boards/phone/a5GG.webp))

## Paper components

- Page: CaC1 PageRemoteMcp
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Library parts named on the page components: Ca15 Dialog, Ca31 FilterBar, CaV StatusPill.
- Family parts: CaBH AdminTable, CaBZ AdminSettingRow, CaC0 AdminMcpClient, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 26. StatusPill CaV: add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase; add a warning tone; the working tone uses text2 (item 19). Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Revoke and Kill switch confirms: a red Ban on Revoke and a red triangle on Kill switch, titles not coloured, as RemoteMcp.tsx draws them.

## Markets

- From the brief: No branch. Tool names, scopes and copy are market-neutral ("quotes, holdings, positions and funds").
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/admin/RemoteMcp.test.tsx`
