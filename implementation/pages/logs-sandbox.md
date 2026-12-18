# /logs/sandbox

- Route: `/logs/sandbox`
- Page file: `frontend/src/pages/Analyzer.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 3.
- Boards: 22 (desktop 7, tablet 7, phone 8)

## Boards

### Desktop

**Live dark**

- `c2BV` Sandbox Request Monitor / desktop / Live dark ([picture](../../exports/boards/desktop/c2BV.webp))
- `a2GQ` Sandbox Request Monitor / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/a2GQ.webp))
- `a2GP` Sandbox Request Monitor / desktop / Live dark / Filtered, one day ([picture](../../exports/boards/desktop/a2GP.webp))
- `a2GR` Sandbox Request Monitor / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2GR.webp))
- `a2GG` Sandbox Request Monitor / desktop / Live dark / Request Details dialog ([picture](../../exports/boards/desktop/a2GG.webp))

**Live light**

- `c2CF` Sandbox Request Monitor / desktop / Live light ([picture](../../exports/boards/desktop/c2CF.webp))

**Analyzer**

- `c2CG` Sandbox Request Monitor / desktop / Analyzer ([picture](../../exports/boards/desktop/c2CG.webp))

### Tablet

**Live dark**

- `a4M6` Sandbox Request Monitor / tablet / Live dark ([picture](../../exports/boards/tablet/a4M6.webp))
- `a4TO` Sandbox Request Monitor / tablet / Live dark / Empty ([picture](../../exports/boards/tablet/a4TO.webp))
- `a4TM` Sandbox Request Monitor / tablet / Live dark / Filtered, one day ([picture](../../exports/boards/tablet/a4TM.webp))
- `a4TQ` Sandbox Request Monitor / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4TQ.webp))
- `a4TK` Sandbox Request Monitor / tablet / Live dark / Request Details dialog ([picture](../../exports/boards/tablet/a4TK.webp))

**Live light**

- `a4ME` Sandbox Request Monitor / tablet / Live light ([picture](../../exports/boards/tablet/a4ME.webp))

**Analyzer**

- `a4MG` Sandbox Request Monitor / tablet / Analyzer ([picture](../../exports/boards/tablet/a4MG.webp))

### Phone

**Live dark**

- `a4MA` Sandbox Request Monitor / phone / Live dark ([picture](../../exports/boards/phone/a4MA.webp))
- `a4VY` Sandbox Request Monitor / phone / Live dark / Empty ([picture](../../exports/boards/phone/a4VY.webp))
- `a4VW` Sandbox Request Monitor / phone / Live dark / Filtered, one day ([picture](../../exports/boards/phone/a4VW.webp))
- `a4W2` Sandbox Request Monitor / phone / Live dark / Filters sheet ([picture](../../exports/boards/phone/a4W2.webp))
- `a4W0` Sandbox Request Monitor / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4W0.webp))
- `a4VU` Sandbox Request Monitor / phone / Live dark / Request Details sheet ([picture](../../exports/boards/phone/a4VU.webp))

**Live light**

- `a4MI` Sandbox Request Monitor / phone / Live light ([picture](../../exports/boards/phone/a4MI.webp))

**Analyzer**

- `a4MK` Sandbox Request Monitor / phone / Analyzer ([picture](../../exports/boards/phone/a4MK.webp))

## Paper components

- Page: CcB8 PageSandboxLogs
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Family parts: CaDA LogListRow, CaDB LogsPanel, CaDC LogsSheet, CcAW LogsPageBand, CcAX DateField, CcAY LogsFilterBand, CcAZ LogTable, CcB0 JsonPair, CcB6 LogsStatStrip, CcB9 InfoDialog.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8). `CRYPTO` has no entry in the exchange colour map today; in v3 every exchange is the same neutral tag, so it reads like the others.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
