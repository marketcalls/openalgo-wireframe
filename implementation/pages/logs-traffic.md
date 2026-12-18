# /logs/traffic

- Route: `/logs/traffic`
- Page file: `frontend/src/pages/monitoring/TrafficDashboard.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 5.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `a2EZ` Traffic Dashboard / desktop / Live dark ([picture](../../exports/boards/desktop/a2EZ.webp))
- `a2HA` Traffic Dashboard / desktop / Live dark / API Traffic, Errors Only ([picture](../../exports/boards/desktop/a2HA.webp))
- `a2HB` Traffic Dashboard / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/a2HB.webp))
- `a2HC` Traffic Dashboard / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2HC.webp))
- `a2HL` Traffic Dashboard / desktop / Live dark / Toast, data refreshed ([picture](../../exports/boards/desktop/a2HL.webp))
- `a2JC` Traffic Dashboard / desktop / Live dark / Toast, failed to load ([picture](../../exports/boards/desktop/a2JC.webp))

**Live light**

- `a2F4` Traffic Dashboard / desktop / Live light ([picture](../../exports/boards/desktop/a2F4.webp))

**Analyzer**

- `a2F5` Traffic Dashboard / desktop / Analyzer ([picture](../../exports/boards/desktop/a2F5.webp))

### Tablet

**Live dark**

- `a4OQ` Traffic Dashboard / tablet / Live dark ([picture](../../exports/boards/tablet/a4OQ.webp))
- `a4UE` Traffic Dashboard / tablet / Live dark / API Traffic, Errors Only ([picture](../../exports/boards/tablet/a4UE.webp))
- `a4UG` Traffic Dashboard / tablet / Live dark / Empty ([picture](../../exports/boards/tablet/a4UG.webp))
- `a4UI` Traffic Dashboard / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4UI.webp))
- `a4UK` Traffic Dashboard / tablet / Live dark / Toast, data refreshed ([picture](../../exports/boards/tablet/a4UK.webp))
- `a4UM` Traffic Dashboard / tablet / Live dark / Toast, failed to load ([picture](../../exports/boards/tablet/a4UM.webp))

**Live light**

- `a4PN` Traffic Dashboard / tablet / Live light ([picture](../../exports/boards/tablet/a4PN.webp))

**Analyzer**

- `a4PP` Traffic Dashboard / tablet / Analyzer ([picture](../../exports/boards/tablet/a4PP.webp))

### Phone

**Live dark**

- `a4OS` Traffic Dashboard / phone / Live dark ([picture](../../exports/boards/phone/a4OS.webp))
- `a4WQ` Traffic Dashboard / phone / Live dark / API Traffic, Errors Only ([picture](../../exports/boards/phone/a4WQ.webp))
- `a4WS` Traffic Dashboard / phone / Live dark / Empty ([picture](../../exports/boards/phone/a4WS.webp))
- `a4WU` Traffic Dashboard / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4WU.webp))
- `a4WW` Traffic Dashboard / phone / Live dark / Toast, data refreshed ([picture](../../exports/boards/phone/a4WW.webp))
- `a4WY` Traffic Dashboard / phone / Live dark / Toast, failed to load ([picture](../../exports/boards/phone/a4WY.webp))

**Live light**

- `a4PR` Traffic Dashboard / phone / Live light ([picture](../../exports/boards/phone/a4PR.webp))

**Analyzer**

- `a4PT` Traffic Dashboard / phone / Analyzer ([picture](../../exports/boards/phone/a4PT.webp))

## Paper components

- Page: CaBN PageTraffic
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Family parts: CaDA LogListRow, CaDB LogsPanel, CaDD LogsTabStrip, CcAW LogsPageBand, CcAZ LogTable, CcB6 LogsStatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8).
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
