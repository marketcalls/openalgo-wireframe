# /logs/security

- Route: `/logs/security`
- Page file: `frontend/src/pages/monitoring/SecurityDashboard.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 4.
- Boards: 42 (desktop 14, tablet 14, phone 14)

## Boards

### Desktop

**Live dark**

- `a2E8` Security Dashboard / desktop / Live dark ([picture](../../exports/boards/desktop/a2E8.webp))
- `a2H7` Security Dashboard / desktop / Live dark / Active Sessions ([picture](../../exports/boards/desktop/a2H7.webp))
- `a2GS` Security Dashboard / desktop / Live dark / Auto-ban on ([picture](../../exports/boards/desktop/a2GS.webp))
- `a2GV` Security Dashboard / desktop / Live dark / Clear 404 Tracker ([picture](../../exports/boards/desktop/a2GV.webp))
- `a2GU` Security Dashboard / desktop / Live dark / Confirm Unban ([picture](../../exports/boards/desktop/a2GU.webp))
- `a2GW` Security Dashboard / desktop / Live dark / Empty Threats ([picture](../../exports/boards/desktop/a2GW.webp))
- `a2GT` Security Dashboard / desktop / Live dark / Keys open ([picture](../../exports/boards/desktop/a2GT.webp))
- `a2H8` Security Dashboard / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2H8.webp))
- `a2JB` Security Dashboard / desktop / Live dark / Login Activity ([picture](../../exports/boards/desktop/a2JB.webp))
- `a2H5` Security Dashboard / desktop / Live dark / Login Activity, Failed filter ([picture](../../exports/boards/desktop/a2H5.webp))
- `a2H6` Security Dashboard / desktop / Live dark / Login Activity, empty ([picture](../../exports/boards/desktop/a2H6.webp))
- `a2H9` Security Dashboard / desktop / Live dark / Toast, IP unbanned ([picture](../../exports/boards/desktop/a2H9.webp))

**Live light**

- `a2EP` Security Dashboard / desktop / Live light ([picture](../../exports/boards/desktop/a2EP.webp))

**Analyzer**

- `a2ER` Security Dashboard / desktop / Analyzer ([picture](../../exports/boards/desktop/a2ER.webp))

### Tablet

**Live dark**

- `a4N6` Security Dashboard / tablet / Live dark ([picture](../../exports/boards/tablet/a4N6.webp))
- `a4U8` Security Dashboard / tablet / Live dark / Active Sessions ([picture](../../exports/boards/tablet/a4U8.webp))
- `a4TS` Security Dashboard / tablet / Live dark / Auto-ban on ([picture](../../exports/boards/tablet/a4TS.webp))
- `a4TY` Security Dashboard / tablet / Live dark / Clear 404 Tracker ([picture](../../exports/boards/tablet/a4TY.webp))
- `a4TW` Security Dashboard / tablet / Live dark / Confirm Unban ([picture](../../exports/boards/tablet/a4TW.webp))
- `a4U0` Security Dashboard / tablet / Live dark / Empty Threats ([picture](../../exports/boards/tablet/a4U0.webp))
- `a4TU` Security Dashboard / tablet / Live dark / Keys open ([picture](../../exports/boards/tablet/a4TU.webp))
- `a4UA` Security Dashboard / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4UA.webp))
- `a4U2` Security Dashboard / tablet / Live dark / Login Activity ([picture](../../exports/boards/tablet/a4U2.webp))
- `a4U4` Security Dashboard / tablet / Live dark / Login Activity, Failed filter ([picture](../../exports/boards/tablet/a4U4.webp))
- `a4U6` Security Dashboard / tablet / Live dark / Login Activity, empty ([picture](../../exports/boards/tablet/a4U6.webp))
- `a4UC` Security Dashboard / tablet / Live dark / Toast, IP unbanned ([picture](../../exports/boards/tablet/a4UC.webp))

**Live light**

- `a4O3` Security Dashboard / tablet / Live light ([picture](../../exports/boards/tablet/a4O3.webp))

**Analyzer**

- `a4O5` Security Dashboard / tablet / Analyzer ([picture](../../exports/boards/tablet/a4O5.webp))

### Phone

**Live dark**

- `a4ND` Security Dashboard / phone / Live dark ([picture](../../exports/boards/phone/a4ND.webp))
- `a4WK` Security Dashboard / phone / Live dark / Active Sessions ([picture](../../exports/boards/phone/a4WK.webp))
- `a4W4` Security Dashboard / phone / Live dark / Auto-ban on ([picture](../../exports/boards/phone/a4W4.webp))
- `a4WA` Security Dashboard / phone / Live dark / Clear 404 Tracker ([picture](../../exports/boards/phone/a4WA.webp))
- `a4W8` Security Dashboard / phone / Live dark / Confirm Unban ([picture](../../exports/boards/phone/a4W8.webp))
- `a4WC` Security Dashboard / phone / Live dark / Empty Threats ([picture](../../exports/boards/phone/a4WC.webp))
- `a4W6` Security Dashboard / phone / Live dark / Keys open ([picture](../../exports/boards/phone/a4W6.webp))
- `a4WM` Security Dashboard / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4WM.webp))
- `a4WE` Security Dashboard / phone / Live dark / Login Activity ([picture](../../exports/boards/phone/a4WE.webp))
- `a4WG` Security Dashboard / phone / Live dark / Login Activity, Failed filter ([picture](../../exports/boards/phone/a4WG.webp))
- `a4WI` Security Dashboard / phone / Live dark / Login Activity, empty ([picture](../../exports/boards/phone/a4WI.webp))
- `a4WO` Security Dashboard / phone / Live dark / Toast, IP unbanned ([picture](../../exports/boards/phone/a4WO.webp))

**Live light**

- `a4O7` Security Dashboard / phone / Live light ([picture](../../exports/boards/phone/a4O7.webp))

**Analyzer**

- `a4O9` Security Dashboard / phone / Analyzer ([picture](../../exports/boards/phone/a4O9.webp))

## Paper components

- Page: CaBE PageSecurity
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Library parts named on the page components: Ca15 Dialog, Ca1J Tabs, CaDY ListSortHeader.
- Family parts: CaDA LogListRow, CaDB LogsPanel, CaDD LogsTabStrip, CcAW LogsPageBand, CcAZ LogTable, CcB6 LogsStatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 18. Destructive buttons: destructive actions on a page use danger-outline; solid danger is kept only for the final button inside a confirm dialog, so Order Book's "Cancel All" confirm stays danger. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8). The Broker columns carry `zerodha` or `deltaexchange` as data.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
