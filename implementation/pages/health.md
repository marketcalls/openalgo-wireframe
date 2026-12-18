# /health

- Route: `/health`
- Page file: `frontend/src/pages/HealthMonitor.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 7.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `a2FZ` System Health Monitor / desktop / Live dark ([picture](../../exports/boards/desktop/a2FZ.webp))
- `a2IE` System Health Monitor / desktop / Live dark / Auto OFF ([picture](../../exports/boards/desktop/a2IE.webp))
- `a2IG` System Health Monitor / desktop / Live dark / First-load failure ([picture](../../exports/boards/desktop/a2IG.webp))
- `a2IH` System Health Monitor / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2IH.webp))
- `a2II` System Health Monitor / desktop / Live dark / Process Handles ([picture](../../exports/boards/desktop/a2II.webp))
- `a2ID` System Health Monitor / desktop / Live dark / WARN with alert ([picture](../../exports/boards/desktop/a2ID.webp))

**Live light**

- `a2G1` System Health Monitor / desktop / Live light ([picture](../../exports/boards/desktop/a2G1.webp))

**Analyzer**

- `a2G2` System Health Monitor / desktop / Analyzer ([picture](../../exports/boards/desktop/a2G2.webp))

### Tablet

**Live dark**

- `a4SU` System Health Monitor / tablet / Live dark ([picture](../../exports/boards/tablet/a4SU.webp))
- `a4V6` System Health Monitor / tablet / Live dark / Auto OFF ([picture](../../exports/boards/tablet/a4V6.webp))
- `a4V8` System Health Monitor / tablet / Live dark / First-load failure ([picture](../../exports/boards/tablet/a4V8.webp))
- `a4VA` System Health Monitor / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4VA.webp))
- `a4VC` System Health Monitor / tablet / Live dark / Process Handles ([picture](../../exports/boards/tablet/a4VC.webp))
- `a4V4` System Health Monitor / tablet / Live dark / WARN with alert ([picture](../../exports/boards/tablet/a4V4.webp))

**Live light**

- `a4SY` System Health Monitor / tablet / Live light ([picture](../../exports/boards/tablet/a4SY.webp))

**Analyzer**

- `a4T0` System Health Monitor / tablet / Analyzer ([picture](../../exports/boards/tablet/a4T0.webp))

### Phone

**Live dark**

- `a4SW` System Health Monitor / phone / Live dark ([picture](../../exports/boards/phone/a4SW.webp))
- `a4XI` System Health Monitor / phone / Live dark / Auto OFF ([picture](../../exports/boards/phone/a4XI.webp))
- `a4XK` System Health Monitor / phone / Live dark / First-load failure ([picture](../../exports/boards/phone/a4XK.webp))
- `a4XM` System Health Monitor / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4XM.webp))
- `a4XO` System Health Monitor / phone / Live dark / Process Handles ([picture](../../exports/boards/phone/a4XO.webp))
- `a4XG` System Health Monitor / phone / Live dark / WARN with alert ([picture](../../exports/boards/phone/a4XG.webp))

**Live light**

- `a4T2` System Health Monitor / phone / Live light ([picture](../../exports/boards/phone/a4T2.webp))

**Analyzer**

- `a4T4` System Health Monitor / phone / Analyzer ([picture](../../exports/boards/phone/a4T4.webp))

## Paper components

- Page: CaBU PageHealth
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Family parts: CaBT MetricLineChart, CaDB LogsPanel, CcAW LogsPageBand, CcB6 LogsStatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8). The banner's "(IST)" is the server's zone for every broker.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/health`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/HealthMonitor.test.tsx`
