# /logs

- Route: `/logs`
- Page file: `frontend/src/pages/LogsIndex.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 1.
- Boards: 12 (desktop 4, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `c2AT` Logs & Monitoring / desktop / Live dark ([picture](../../exports/boards/desktop/c2AT.webp))
- `a2G8` Logs & Monitoring / desktop / Live dark / Focus on a tile ([picture](../../exports/boards/desktop/a2G8.webp))

**Live light**

- `c2CB` Logs & Monitoring / desktop / Live light ([picture](../../exports/boards/desktop/c2CB.webp))

**Analyzer**

- `c2CC` Logs & Monitoring / desktop / Analyzer ([picture](../../exports/boards/desktop/c2CC.webp))

### Tablet

**Live dark**

- `a4L6` Logs & Monitoring / tablet / Live dark ([picture](../../exports/boards/tablet/a4L6.webp))
- `a4T6` Logs & Monitoring / tablet / Live dark / Focus on a tile ([picture](../../exports/boards/tablet/a4T6.webp))

**Live light**

- `a4LI` Logs & Monitoring / tablet / Live light ([picture](../../exports/boards/tablet/a4LI.webp))

**Analyzer**

- `a4LK` Logs & Monitoring / tablet / Analyzer ([picture](../../exports/boards/tablet/a4LK.webp))

### Phone

**Live dark**

- `a4L8` Logs & Monitoring / phone / Live dark ([picture](../../exports/boards/phone/a4L8.webp))
- `a4VE` Logs & Monitoring / phone / Live dark / Focus on a tile ([picture](../../exports/boards/phone/a4VE.webp))

**Live light**

- `a4LM` Logs & Monitoring / phone / Live light ([picture](../../exports/boards/phone/a4LM.webp))

**Analyzer**

- `a4LO` Logs & Monitoring / phone / Analyzer ([picture](../../exports/boards/phone/a4LO.webp))

## Paper components

- Page: CcB2 PageLogsIndex
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Family parts: CcB1 HubTile.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch (0.8). Same board for every broker.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
