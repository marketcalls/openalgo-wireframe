# /python/:strategyId/logs

- Route: `/python/:strategyId/logs`
- Page file: `frontend/src/pages/python-strategy/PythonStrategyLogs.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 4.
- Boards: 19 (desktop 6, tablet 6, phone 7)

## Boards

### Desktop

**Live dark**

- `c1OS` Strategy Logs / desktop / Live dark ([picture](../../exports/boards/desktop/c1OS.webp))
- `c1SM` Strategy Logs / desktop / Live dark / No log files ([picture](../../exports/boards/desktop/c1SM.webp))

**Live light**

- `c1OU` Strategy Logs / desktop / Live light ([picture](../../exports/boards/desktop/c1OU.webp))
- `c1SN` Strategy Logs / desktop / Live light / Clear All Logs dialog ([picture](../../exports/boards/desktop/c1SN.webp))

**Analyzer**

- `c1OV` Strategy Logs / desktop / Analyzer ([picture](../../exports/boards/desktop/c1OV.webp))
- `c1SO` Strategy Logs / desktop / Analyzer / Copied toast ([picture](../../exports/boards/desktop/c1SO.webp))

### Tablet

**Live dark**

- `c30L` Strategy Logs / tablet / Live dark ([picture](../../exports/boards/tablet/c30L.webp))
- `b4AG` Strategy Logs / tablet / Live dark / No log files ([picture](../../exports/boards/tablet/b4AG.webp))

**Live light**

- `c30P` Strategy Logs / tablet / Live light ([picture](../../exports/boards/tablet/c30P.webp))
- `b4AI` Strategy Logs / tablet / Live light / Clear All Logs dialog ([picture](../../exports/boards/tablet/b4AI.webp))

**Analyzer**

- `c30R` Strategy Logs / tablet / Analyzer ([picture](../../exports/boards/tablet/c30R.webp))
- `b4AK` Strategy Logs / tablet / Analyzer / Copied toast ([picture](../../exports/boards/tablet/b4AK.webp))

### Phone

**Live dark**

- `c30N` Strategy Logs / phone / Live dark ([picture](../../exports/boards/phone/c30N.webp))
- `b4BO` Strategy Logs / phone / Live dark / No log files ([picture](../../exports/boards/phone/b4BO.webp))

**Live light**

- `c30T` Strategy Logs / phone / Live light ([picture](../../exports/boards/phone/c30T.webp))
- `b4BQ` Strategy Logs / phone / Live light / Clear All Logs dialog ([picture](../../exports/boards/phone/b4BQ.webp))
- `b4C2` Strategy Logs / phone / Live light / Log Files sheet ([picture](../../exports/boards/phone/b4C2.webp))

**Analyzer**

- `c30V` Strategy Logs / phone / Analyzer ([picture](../../exports/boards/phone/c30V.webp))
- `b4BS` Strategy Logs / phone / Analyzer / Copied toast ([picture](../../exports/boards/phone/b4BS.webp))

## Paper components

- Page: Cc8D PagePythonLogs
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 74. Second row of action buttons on tablet: keep it; 36 targets do not fit in one row at 1024. Lands: No change.

## Build the source

Where the boards and the app differ here, build what the app does:

- The Live tail tag is drawn locally because StatusPill has no live tone: build the source's tag with the v3 tokens (hairline border, profit dot). The phone Log Files sheet keeps the source list markup.

## Markets

- From the brief: No market branching. Log text is whatever the script prints.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/python-strategy`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
