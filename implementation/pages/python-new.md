# /python/new

- Route: `/python/new`
- Page file: `frontend/src/pages/python-strategy/NewPythonStrategy.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 2.
- Boards: 30 (desktop 10, tablet 10, phone 10)

## Boards

### Desktop

**Live dark**

- `c1NV` Add Python Strategy / desktop / Live dark ([picture](../../exports/boards/desktop/c1NV.webp))
- `c1NZ` Add Python Strategy / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1NZ.webp))
- `c1QX` Add Python Strategy / desktop / Live dark / Template open ([picture](../../exports/boards/desktop/c1QX.webp))

**Live light**

- `c1NX` Add Python Strategy / desktop / Live light ([picture](../../exports/boards/desktop/c1NX.webp))
- `c1O0` Add Python Strategy / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1O0.webp))
- `c1QY` Add Python Strategy / desktop / Live light / Crypto broker / Run 24/7 off ([picture](../../exports/boards/desktop/c1QY.webp))

**Analyzer**

- `c1NY` Add Python Strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/c1NY.webp))
- `c1O1` Add Python Strategy / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1O1.webp))
- `c1QZ` Add Python Strategy / desktop / Analyzer / Crypto broker / Same start and stop ([picture](../../exports/boards/desktop/c1QZ.webp))
- `c1QW` Add Python Strategy / desktop / Analyzer / Validation errors ([picture](../../exports/boards/desktop/c1QW.webp))

### Tablet

**Live dark**

- `c2Z7` Add Python Strategy / tablet / Live dark ([picture](../../exports/boards/tablet/c2Z7.webp))
- `c2ZJ` Add Python Strategy / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/c2ZJ.webp))
- `b4A4` Add Python Strategy / tablet / Live dark / Template open ([picture](../../exports/boards/tablet/b4A4.webp))

**Live light**

- `c2ZB` Add Python Strategy / tablet / Live light ([picture](../../exports/boards/tablet/c2ZB.webp))
- `c2ZL` Add Python Strategy / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/c2ZL.webp))
- `b4A6` Add Python Strategy / tablet / Live light / Crypto broker / Run 24/7 off ([picture](../../exports/boards/tablet/b4A6.webp))

**Analyzer**

- `c2ZD` Add Python Strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/c2ZD.webp))
- `c2ZN` Add Python Strategy / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/c2ZN.webp))
- `b4A8` Add Python Strategy / tablet / Analyzer / Crypto broker / Same start and stop ([picture](../../exports/boards/tablet/b4A8.webp))
- `a4A2` Add Python Strategy / tablet / Analyzer / Validation errors ([picture](../../exports/boards/tablet/a4A2.webp))

### Phone

**Live dark**

- `c2Z9` Add Python Strategy / phone / Live dark ([picture](../../exports/boards/phone/c2Z9.webp))
- `c2ZP` Add Python Strategy / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/c2ZP.webp))
- `b4BC` Add Python Strategy / phone / Live dark / Template open ([picture](../../exports/boards/phone/b4BC.webp))

**Live light**

- `c2ZF` Add Python Strategy / phone / Live light ([picture](../../exports/boards/phone/c2ZF.webp))
- `c2ZR` Add Python Strategy / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/c2ZR.webp))
- `b4BE` Add Python Strategy / phone / Live light / Crypto broker / Run 24/7 off ([picture](../../exports/boards/phone/b4BE.webp))

**Analyzer**

- `c2ZH` Add Python Strategy / phone / Analyzer ([picture](../../exports/boards/phone/c2ZH.webp))
- `c2ZT` Add Python Strategy / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/c2ZT.webp))
- `b4BG` Add Python Strategy / phone / Analyzer / Crypto broker / Same start and stop ([picture](../../exports/boards/phone/b4BG.webp))
- `b4BA` Add Python Strategy / phone / Analyzer / Validation errors ([picture](../../exports/boards/phone/b4BA.webp))

## Paper components

- Page: Cc80 PagePythonNew
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.
- Family parts: Ca7U PyDayChips.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Handles crypto today, and this corrects the first assessment (which named only Schedule):
- Crypto boards: 15 (desktop 5, tablet 5, phone 5).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/python-strategy`
- every request, route, query key, store field, toast category, accessible role and name, and test id
