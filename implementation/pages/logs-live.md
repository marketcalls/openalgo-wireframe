# /logs/live

- Route: `/logs/live`
- Page file: `frontend/src/pages/Logs.tsx`
- Layout: Layout (the app shell)
- Family: logs. Brief: [logs.md](../../docs/briefs/logs.md), section 2.
- Boards: 28 (desktop 9, tablet 9, phone 10)

## Boards

### Desktop

**Live dark**

- `c2BM` Live Trading Logs / desktop / Live dark ([picture](../../exports/boards/desktop/c2BM.webp))
- `a2GC` Live Trading Logs / desktop / Live dark / Empty ([picture](../../exports/boards/desktop/a2GC.webp))
- `a2GD` Live Trading Logs / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a2GD.webp))
- `a2GB` Live Trading Logs / desktop / Live dark / Page 6 of 11 ([picture](../../exports/boards/desktop/a2GB.webp))
- `a2G9` Live Trading Logs / desktop / Live dark / Row open ([picture](../../exports/boards/desktop/a2G9.webp))
- `a2GF` Live Trading Logs / desktop / Live dark / Toast, failed to load ([picture](../../exports/boards/desktop/a2GF.webp))
- `a2GE` Live Trading Logs / desktop / Live dark / Toast, logs refreshed ([picture](../../exports/boards/desktop/a2GE.webp))

**Live light**

- `c2CD` Live Trading Logs / desktop / Live light ([picture](../../exports/boards/desktop/c2CD.webp))

**Analyzer**

- `c2CE` Live Trading Logs / desktop / Analyzer ([picture](../../exports/boards/desktop/c2CE.webp))

### Tablet

**Live dark**

- `a4LQ` Live Trading Logs / tablet / Live dark ([picture](../../exports/boards/tablet/a4LQ.webp))
- `a4TC` Live Trading Logs / tablet / Live dark / Empty ([picture](../../exports/boards/tablet/a4TC.webp))
- `a4TE` Live Trading Logs / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a4TE.webp))
- `a4TA` Live Trading Logs / tablet / Live dark / Page 6 of 11 ([picture](../../exports/boards/tablet/a4TA.webp))
- `a4T8` Live Trading Logs / tablet / Live dark / Row open ([picture](../../exports/boards/tablet/a4T8.webp))
- `a4TI` Live Trading Logs / tablet / Live dark / Toast, failed to load ([picture](../../exports/boards/tablet/a4TI.webp))
- `a4TG` Live Trading Logs / tablet / Live dark / Toast, logs refreshed ([picture](../../exports/boards/tablet/a4TG.webp))

**Live light**

- `a4LU` Live Trading Logs / tablet / Live light ([picture](../../exports/boards/tablet/a4LU.webp))

**Analyzer**

- `a4LW` Live Trading Logs / tablet / Analyzer ([picture](../../exports/boards/tablet/a4LW.webp))

### Phone

**Live dark**

- `a4LS` Live Trading Logs / phone / Live dark ([picture](../../exports/boards/phone/a4LS.webp))
- `a4VK` Live Trading Logs / phone / Live dark / Empty ([picture](../../exports/boards/phone/a4VK.webp))
- `a4VS` Live Trading Logs / phone / Live dark / Filters sheet ([picture](../../exports/boards/phone/a4VS.webp))
- `a4VM` Live Trading Logs / phone / Live dark / Loading ([picture](../../exports/boards/phone/a4VM.webp))
- `a4VI` Live Trading Logs / phone / Live dark / Page 6 of 11 ([picture](../../exports/boards/phone/a4VI.webp))
- `a4VG` Live Trading Logs / phone / Live dark / Row open ([picture](../../exports/boards/phone/a4VG.webp))
- `a4VQ` Live Trading Logs / phone / Live dark / Toast, failed to load ([picture](../../exports/boards/phone/a4VQ.webp))
- `a4VO` Live Trading Logs / phone / Live dark / Toast, logs refreshed ([picture](../../exports/boards/phone/a4VO.webp))

**Live light**

- `a4LY` Live Trading Logs / phone / Live light ([picture](../../exports/boards/phone/a4LY.webp))

**Analyzer**

- `a4M0` Live Trading Logs / phone / Analyzer ([picture](../../exports/boards/phone/a4M0.webp))

## Paper components

- Page: CcB3 PageLiveLogs
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcAV LogsShell.
- Library parts named on the page components: Ca27 KeyValueList, Ca28 Pagination.
- Family parts: CaDA LogListRow, CaDB LogsPanel, CaDC LogsSheet, CcAW LogsPageBand, CcAX DateField, CcAY LogsFilterBand, CcAZ LogTable, CcB0 JsonPair.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch (0.8). Request values print as sent, so a crypto call shows `CRYPTO`, `BTCUSDFUT`, `NRML` and a price like `98412.5` in the same columns.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
