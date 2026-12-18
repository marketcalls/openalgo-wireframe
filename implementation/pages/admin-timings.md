# /admin/timings

- Route: `/admin/timings`
- Page file: `frontend/src/pages/admin/MarketTimings.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 4.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `a2FT` Market Timings / desktop / Live dark ([picture](../../exports/boards/desktop/a2FT.webp))
- `a2KI` Market Timings / desktop / Live dark / closed ([picture](../../exports/boards/desktop/a2KI.webp))

**Live light**

- `a2FU` Market Timings / desktop / Live light ([picture](../../exports/boards/desktop/a2FU.webp))
- `a2KG` Market Timings / desktop / Live light / edit ([picture](../../exports/boards/desktop/a2KG.webp))

**Analyzer**

- `a2FV` Market Timings / desktop / Analyzer ([picture](../../exports/boards/desktop/a2FV.webp))
- `a2KH` Market Timings / desktop / Analyzer / weekend ([picture](../../exports/boards/desktop/a2KH.webp))

### Tablet

**Live dark**

- `a5DF` Market Timings / tablet / Live dark ([picture](../../exports/boards/tablet/a5DF.webp))
- `a5DP` Market Timings / tablet / Live dark / closed ([picture](../../exports/boards/tablet/a5DP.webp))

**Live light**

- `a5DH` Market Timings / tablet / Live light ([picture](../../exports/boards/tablet/a5DH.webp))
- `a5DL` Market Timings / tablet / Live light / edit ([picture](../../exports/boards/tablet/a5DL.webp))

**Analyzer**

- `a5DJ` Market Timings / tablet / Analyzer ([picture](../../exports/boards/tablet/a5DJ.webp))
- `a5DN` Market Timings / tablet / Analyzer / weekend ([picture](../../exports/boards/tablet/a5DN.webp))

### Phone

**Live dark**

- `a5DR` Market Timings / phone / Live dark ([picture](../../exports/boards/phone/a5DR.webp))
- `a5E1` Market Timings / phone / Live dark / closed ([picture](../../exports/boards/phone/a5E1.webp))

**Live light**

- `a5DT` Market Timings / phone / Live light ([picture](../../exports/boards/phone/a5DT.webp))
- `a5DX` Market Timings / phone / Live light / edit ([picture](../../exports/boards/phone/a5DX.webp))

**Analyzer**

- `a5DV` Market Timings / phone / Analyzer ([picture](../../exports/boards/phone/a5DV.webp))
- `a5DZ` Market Timings / phone / Analyzer / weekend ([picture](../../exports/boards/phone/a5DZ.webp))

## Paper components

- Page: CaBS PageMarketTimings
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Family parts: CaBH AdminTable, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Touch panels: the title inset follows the body (12 on tablet and phone); the boards still inset the title 16.

## Markets

- From the brief: No branch on the broker; CRYPTO is data on every board:
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
