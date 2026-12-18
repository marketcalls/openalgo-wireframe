# /admin/holidays

- Route: `/admin/holidays`
- Page file: `frontend/src/pages/admin/Holidays.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 3.
- Boards: 25 (desktop 8, tablet 9, phone 8)

## Boards

### Desktop

**Live dark**

- `a2FE` Market Holidays / desktop / Live dark ([picture](../../exports/boards/desktop/a2FE.webp))
- `a2KC` Market Holidays / desktop / Live dark / add special session ([picture](../../exports/boards/desktop/a2KC.webp))
- `a2KF` Market Holidays / desktop / Live dark / loading ([picture](../../exports/boards/desktop/a2KF.webp))

**Live light**

- `a2FF` Market Holidays / desktop / Live light ([picture](../../exports/boards/desktop/a2FF.webp))
- `a2KD` Market Holidays / desktop / Live light / delete dialog ([picture](../../exports/boards/desktop/a2KD.webp))

**Analyzer**

- `a2FG` Market Holidays / desktop / Analyzer ([picture](../../exports/boards/desktop/a2FG.webp))
- `a2KE` Market Holidays / desktop / Analyzer / 2027 empty ([picture](../../exports/boards/desktop/a2KE.webp))
- `a2KB` Market Holidays / desktop / Analyzer / add trading holiday ([picture](../../exports/boards/desktop/a2KB.webp))

### Tablet

**Live dark**

- `a5CH` Market Holidays / tablet / Live dark ([picture](../../exports/boards/tablet/a5CH.webp))
- `a5CX` Market Holidays / tablet / Live dark / Portrait 768 x 1024 ([picture](../../exports/boards/tablet/a5CX.webp))
- `a5CP` Market Holidays / tablet / Live dark / add special session ([picture](../../exports/boards/tablet/a5CP.webp))
- `a5CV` Market Holidays / tablet / Live dark / loading ([picture](../../exports/boards/tablet/a5CV.webp))

**Live light**

- `a5CJ` Market Holidays / tablet / Live light ([picture](../../exports/boards/tablet/a5CJ.webp))
- `a5CR` Market Holidays / tablet / Live light / delete dialog ([picture](../../exports/boards/tablet/a5CR.webp))

**Analyzer**

- `a5CL` Market Holidays / tablet / Analyzer ([picture](../../exports/boards/tablet/a5CL.webp))
- `a5CT` Market Holidays / tablet / Analyzer / 2027 empty ([picture](../../exports/boards/tablet/a5CT.webp))
- `a5CN` Market Holidays / tablet / Analyzer / add trading holiday ([picture](../../exports/boards/tablet/a5CN.webp))

### Phone

**Live dark**

- `a5CZ` Market Holidays / phone / Live dark ([picture](../../exports/boards/phone/a5CZ.webp))
- `a5D7` Market Holidays / phone / Live dark / add special session ([picture](../../exports/boards/phone/a5D7.webp))
- `a5DD` Market Holidays / phone / Live dark / loading ([picture](../../exports/boards/phone/a5DD.webp))

**Live light**

- `a5D1` Market Holidays / phone / Live light ([picture](../../exports/boards/phone/a5D1.webp))
- `a5D9` Market Holidays / phone / Live light / delete dialog ([picture](../../exports/boards/phone/a5D9.webp))

**Analyzer**

- `a5D3` Market Holidays / phone / Analyzer ([picture](../../exports/boards/phone/a5D3.webp))
- `a5DB` Market Holidays / phone / Analyzer / 2027 empty ([picture](../../exports/boards/phone/a5DB.webp))
- `a5D5` Market Holidays / phone / Analyzer / add trading holiday ([picture](../../exports/boards/phone/a5D5.webp))

## Paper components

- Page: CaBQ PageHolidays
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Library parts named on the page components: Ca15 Dialog.
- Family parts: CaBH AdminTable, CaBJ AdminSummaryStrip, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch on the broker. CRYPTO is the ninth Closed Exchanges checkbox (third row, alone) and is offered in the special-session exchange select, for every broker.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
