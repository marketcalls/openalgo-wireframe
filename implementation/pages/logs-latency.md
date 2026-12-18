# /logs/latency

- Route: `/logs/latency`
- Page file: `frontend/src/pages/monitoring/LatencyDashboard.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 6.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `a2FL` Latency Monitor / desktop / Live dark ([picture](../../exports/boards/desktop/a2FL.webp))
- `a2HQ` Latency Monitor / desktop / Live dark / Empty Orders ([picture](../../exports/boards/desktop/a2HQ.webp))
- `a2HR` Latency Monitor / desktop / Live dark / First-load error ([picture](../../exports/boards/desktop/a2HR.webp))
- `a2HW` Latency Monitor / desktop / Live dark / Latency Breakdown, History call ([picture](../../exports/boards/desktop/a2HW.webp))
- `a2HT` Latency Monitor / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2HT.webp))
- `a2HN` Latency Monitor / desktop / Live dark / Market data ([picture](../../exports/boards/desktop/a2HN.webp))
- `a2IC` Latency Monitor / desktop / Live dark / Older server, no groups ([picture](../../exports/boards/desktop/a2IC.webp))
- `a2HV` Latency Monitor / desktop / Live dark / Order Latency Breakdown ([picture](../../exports/boards/desktop/a2HV.webp))
- `a2HP` Latency Monitor / desktop / Live dark / Switching group ([picture](../../exports/boards/desktop/a2HP.webp))

**Live light**

- `a2FN` Latency Monitor / desktop / Live light ([picture](../../exports/boards/desktop/a2FN.webp))

**Analyzer**

- `a2FO` Latency Monitor / desktop / Analyzer ([picture](../../exports/boards/desktop/a2FO.webp))

### Tablet

**Live dark**

- `a4QX` Latency Monitor / tablet / Live dark ([picture](../../exports/boards/tablet/a4QX.webp))
- `a4US` Latency Monitor / tablet / Live dark / Empty Orders ([picture](../../exports/boards/tablet/a4US.webp))
- `a4UU` Latency Monitor / tablet / Live dark / First-load error ([picture](../../exports/boards/tablet/a4UU.webp))
- `a4V0` Latency Monitor / tablet / Live dark / Latency Breakdown, History call ([picture](../../exports/boards/tablet/a4V0.webp))
- `a4UW` Latency Monitor / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4UW.webp))
- `a4UO` Latency Monitor / tablet / Live dark / Market data ([picture](../../exports/boards/tablet/a4UO.webp))
- `a4V2` Latency Monitor / tablet / Live dark / Older server, no groups ([picture](../../exports/boards/tablet/a4V2.webp))
- `a4UY` Latency Monitor / tablet / Live dark / Order Latency Breakdown ([picture](../../exports/boards/tablet/a4UY.webp))
- `a4UQ` Latency Monitor / tablet / Live dark / Switching group ([picture](../../exports/boards/tablet/a4UQ.webp))

**Live light**

- `a4SM` Latency Monitor / tablet / Live light ([picture](../../exports/boards/tablet/a4SM.webp))

**Analyzer**

- `a4SO` Latency Monitor / tablet / Analyzer ([picture](../../exports/boards/tablet/a4SO.webp))

### Phone

**Live dark**

- `a4R5` Latency Monitor / phone / Live dark ([picture](../../exports/boards/phone/a4R5.webp))
- `a4X4` Latency Monitor / phone / Live dark / Empty Orders ([picture](../../exports/boards/phone/a4X4.webp))
- `a4X6` Latency Monitor / phone / Live dark / First-load error ([picture](../../exports/boards/phone/a4X6.webp))
- `a4XC` Latency Monitor / phone / Live dark / Latency Breakdown sheet, History call ([picture](../../exports/boards/phone/a4XC.webp))
- `a4X8` Latency Monitor / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4X8.webp))
- `a4X0` Latency Monitor / phone / Live dark / Market data ([picture](../../exports/boards/phone/a4X0.webp))
- `a4XE` Latency Monitor / phone / Live dark / Older server, no groups ([picture](../../exports/boards/phone/a4XE.webp))
- `a4XA` Latency Monitor / phone / Live dark / Order Latency Breakdown sheet ([picture](../../exports/boards/phone/a4XA.webp))
- `a4X2` Latency Monitor / phone / Live dark / Switching group ([picture](../../exports/boards/phone/a4X2.webp))

**Live light**

- `a4SQ` Latency Monitor / phone / Live light ([picture](../../exports/boards/phone/a4SQ.webp))

**Analyzer**

- `a4SS` Latency Monitor / phone / Analyzer ([picture](../../exports/boards/phone/a4SS.webp))

## Paper components

- Page: CaBR PageLatency
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Library parts named on the page components: Ca18 ErrorState.
- Family parts: CaDA LogListRow, CaDB LogsPanel, CaDC LogsSheet, CaDD LogsTabStrip, CcAW LogsPageBand, CcAZ LogTable, CcB6 LogsStatStrip, CcB9 InfoDialog.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8). A Delta account fills the Broker columns with `deltaexchange` and the Symbol column with `BTCUSDFUT`; the bands and words do not change.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/latency`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/monitoring/LatencyDashboard.test.tsx`
