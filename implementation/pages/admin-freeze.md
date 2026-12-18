# /admin/freeze

- Route: `/admin/freeze`
- Page file: `frontend/src/pages/admin/FreezeQty.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 2.
- Boards: 28 (desktop 9, tablet 10, phone 9)

## Boards

### Desktop

**Live dark**

- `a2F1` Freeze Quantities / desktop / Live dark ([picture](../../exports/boards/desktop/a2F1.webp))
- `a2JQ` Freeze Quantities / desktop / Live dark / add dialog ([picture](../../exports/boards/desktop/a2JQ.webp))
- `a2JV` Freeze Quantities / desktop / Live dark / empty ([picture](../../exports/boards/desktop/a2JV.webp))

**Live light**

- `a2F2` Freeze Quantities / desktop / Live light ([picture](../../exports/boards/desktop/a2F2.webp))
- `a2JW` Freeze Quantities / desktop / Live light / loading ([picture](../../exports/boards/desktop/a2JW.webp))
- `a2JT` Freeze Quantities / desktop / Live light / upload dialog ([picture](../../exports/boards/desktop/a2JT.webp))

**Analyzer**

- `a2F3` Freeze Quantities / desktop / Analyzer ([picture](../../exports/boards/desktop/a2F3.webp))
- `a2JU` Freeze Quantities / desktop / Analyzer / delete dialog ([picture](../../exports/boards/desktop/a2JU.webp))
- `a2JP` Freeze Quantities / desktop / Analyzer / search and edit ([picture](../../exports/boards/desktop/a2JP.webp))

### Tablet

**Live dark**

- `a5BF` Freeze Quantities / tablet / Live dark ([picture](../../exports/boards/tablet/a5BF.webp))
- `a5BZ` Freeze Quantities / tablet / Live dark / Portrait 768 x 1024 ([picture](../../exports/boards/tablet/a5BZ.webp))
- `a5BP` Freeze Quantities / tablet / Live dark / add dialog ([picture](../../exports/boards/tablet/a5BP.webp))
- `a5BV` Freeze Quantities / tablet / Live dark / empty ([picture](../../exports/boards/tablet/a5BV.webp))

**Live light**

- `a5BJ` Freeze Quantities / tablet / Live light ([picture](../../exports/boards/tablet/a5BJ.webp))
- `a5BX` Freeze Quantities / tablet / Live light / loading ([picture](../../exports/boards/tablet/a5BX.webp))
- `a5BR` Freeze Quantities / tablet / Live light / upload dialog ([picture](../../exports/boards/tablet/a5BR.webp))

**Analyzer**

- `a5BL` Freeze Quantities / tablet / Analyzer ([picture](../../exports/boards/tablet/a5BL.webp))
- `a5BT` Freeze Quantities / tablet / Analyzer / delete dialog ([picture](../../exports/boards/tablet/a5BT.webp))
- `a5BN` Freeze Quantities / tablet / Analyzer / search and edit ([picture](../../exports/boards/tablet/a5BN.webp))

### Phone

**Live dark**

- `a5BH` Freeze Quantities / phone / Live dark ([picture](../../exports/boards/phone/a5BH.webp))
- `a5C7` Freeze Quantities / phone / Live dark / add dialog ([picture](../../exports/boards/phone/a5C7.webp))
- `a5CD` Freeze Quantities / phone / Live dark / empty ([picture](../../exports/boards/phone/a5CD.webp))

**Live light**

- `a5C1` Freeze Quantities / phone / Live light ([picture](../../exports/boards/phone/a5C1.webp))
- `a5CF` Freeze Quantities / phone / Live light / loading ([picture](../../exports/boards/phone/a5CF.webp))
- `a5C9` Freeze Quantities / phone / Live light / upload dialog ([picture](../../exports/boards/phone/a5C9.webp))

**Analyzer**

- `a5C3` Freeze Quantities / phone / Analyzer ([picture](../../exports/boards/phone/a5C3.webp))
- `a5CB` Freeze Quantities / phone / Analyzer / delete dialog ([picture](../../exports/boards/phone/a5CB.webp))
- `a5C5` Freeze Quantities / phone / Analyzer / search and edit ([picture](../../exports/boards/phone/a5C5.webp))

## Paper components

- Page: CaBO PageFreezeQty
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

- From the brief: Freeze quantities are an Indian F&O concept. The exchange list is fixed to NFO, BFO, CDS and MCX (`:45`); CRYPTO is not offered.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
