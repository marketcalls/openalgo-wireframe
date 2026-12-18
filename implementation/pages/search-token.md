# /search/token

- Route: `/search/token`
- Page file: `frontend/src/pages/Token.tsx`
- Layout: Layout (the app shell)
- Family: data. Brief: [data.md](../../docs/briefs/data.md), section 3.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `c27B` Symbol Search / desktop / Live dark ([picture](../../exports/boards/desktop/c27B.webp))
- `c27F` Symbol Search / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c27F.webp))
- `c2A0` Symbol Search / desktop / Live dark / Crypto broker / Suggestions ([picture](../../exports/boards/desktop/c2A0.webp))
- `c29U` Symbol Search / desktop / Live dark / Exchange picker ([picture](../../exports/boards/desktop/c29U.webp))

**Live light**

- `c27D` Symbol Search / desktop / Live light ([picture](../../exports/boards/desktop/c27D.webp))
- `c27G` Symbol Search / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c27G.webp))
- `c29V` Symbol Search / desktop / Live light / Two exchanges ([picture](../../exports/boards/desktop/c29V.webp))

**Analyzer**

- `c27E` Symbol Search / desktop / Analyzer ([picture](../../exports/boards/desktop/c27E.webp))
- `c27H` Symbol Search / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c27H.webp))
- `c29W` Symbol Search / desktop / Analyzer / No exchange error ([picture](../../exports/boards/desktop/c29W.webp))
- `c29M` Symbol Search / desktop / Analyzer / Suggestions ([picture](../../exports/boards/desktop/c29M.webp))

### Tablet

**Live dark**

- `a4LE` Symbol Search / tablet / Live dark ([picture](../../exports/boards/tablet/a4LE.webp))
- `a4NM` Symbol Search / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a4NM.webp))
- `a4PA` Symbol Search / tablet / Live dark / Crypto broker / Suggestions ([picture](../../exports/boards/tablet/a4PA.webp))
- `a4P4` Symbol Search / tablet / Live dark / Exchange picker ([picture](../../exports/boards/tablet/a4P4.webp))

**Live light**

- `a4MU` Symbol Search / tablet / Live light ([picture](../../exports/boards/tablet/a4MU.webp))
- `a4NO` Symbol Search / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a4NO.webp))
- `a4P6` Symbol Search / tablet / Live light / Two exchanges ([picture](../../exports/boards/tablet/a4P6.webp))

**Analyzer**

- `a4MW` Symbol Search / tablet / Analyzer ([picture](../../exports/boards/tablet/a4MW.webp))
- `a4NQ` Symbol Search / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a4NQ.webp))
- `a4P8` Symbol Search / tablet / Analyzer / No exchange error ([picture](../../exports/boards/tablet/a4P8.webp))
- `a4P2` Symbol Search / tablet / Analyzer / Suggestions ([picture](../../exports/boards/tablet/a4P2.webp))

### Phone

**Live dark**

- `a4LG` Symbol Search / phone / Live dark ([picture](../../exports/boards/phone/a4LG.webp))
- `a4QS` Symbol Search / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a4QS.webp))
- `a4S8` Symbol Search / phone / Live dark / Crypto broker / Suggestions ([picture](../../exports/boards/phone/a4S8.webp))
- `a4S2` Symbol Search / phone / Live dark / Exchange picker ([picture](../../exports/boards/phone/a4S2.webp))

**Live light**

- `a4Q4` Symbol Search / phone / Live light ([picture](../../exports/boards/phone/a4Q4.webp))
- `a4QU` Symbol Search / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a4QU.webp))
- `a4S4` Symbol Search / phone / Live light / Two exchanges ([picture](../../exports/boards/phone/a4S4.webp))

**Analyzer**

- `a4Q6` Symbol Search / phone / Analyzer ([picture](../../exports/boards/phone/a4Q6.webp))
- `a4QW` Symbol Search / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a4QW.webp))
- `a4S6` Symbol Search / phone / Analyzer / No exchange error ([picture](../../exports/boards/phone/a4S6.webp))
- `a4S0` Symbol Search / phone / Analyzer / Suggestions ([picture](../../exports/boards/phone/a4S0.webp))

## Paper components

- Page: CaDF SymbolSearchTouch, CcAQ PageSymbolSearch
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9U DataShell.
- Library parts named on the page components: Ca16 Popover, Ca27 KeyValueList.
- Family parts: CcC9 FlowSheet.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- The phone exchange sheet is built on the app's Sheet; its list keeps the source markup.

## Markets

- From the brief: This page branches on `isCrypto` (0.4).
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
