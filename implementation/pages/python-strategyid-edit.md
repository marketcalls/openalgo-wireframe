# /python/:strategyId/edit

- Route: `/python/:strategyId/edit`
- Page file: `frontend/src/pages/python-strategy/EditPythonStrategy.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 3.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c1O7` Edit Strategy / desktop / Live dark ([picture](../../exports/boards/desktop/c1O7.webp))
- `c1PZ` View Strategy / desktop / Live dark ([picture](../../exports/boards/desktop/c1PZ.webp))
- `c1R0` Edit Strategy / desktop / Live dark / Export menu ([picture](../../exports/boards/desktop/c1R0.webp))

**Live light**

- `c1O9` Edit Strategy / desktop / Live light ([picture](../../exports/boards/desktop/c1O9.webp))
- `c1Q1` View Strategy / desktop / Live light ([picture](../../exports/boards/desktop/c1Q1.webp))
- `c1R1` Edit Strategy / desktop / Live light / Fullscreen ([picture](../../exports/boards/desktop/c1R1.webp))

**Analyzer**

- `c1OA` Edit Strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/c1OA.webp))
- `c1Q3` View Strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/c1Q3.webp))
- `c1R2` Edit Strategy / desktop / Analyzer / Start refused toast ([picture](../../exports/boards/desktop/c1R2.webp))

### Tablet

**Live dark**

- `a490` View Strategy / tablet / Live dark ([picture](../../exports/boards/tablet/a490.webp))
- `c301` Edit Strategy / tablet / Live dark ([picture](../../exports/boards/tablet/c301.webp))
- `b4AA` Edit Strategy / tablet / Live dark / Export menu ([picture](../../exports/boards/tablet/b4AA.webp))

**Live light**

- `a492` View Strategy / tablet / Live light ([picture](../../exports/boards/tablet/a492.webp))
- `c305` Edit Strategy / tablet / Live light ([picture](../../exports/boards/tablet/c305.webp))
- `b4AC` Edit Strategy / tablet / Live light / Fullscreen ([picture](../../exports/boards/tablet/b4AC.webp))

**Analyzer**

- `a494` View Strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/a494.webp))
- `c307` Edit Strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/c307.webp))
- `b4AE` Edit Strategy / tablet / Analyzer / Start refused toast ([picture](../../exports/boards/tablet/b4AE.webp))

### Phone

**Live dark**

- `a49A` View Strategy / phone / Live dark ([picture](../../exports/boards/phone/a49A.webp))
- `c303` Edit Strategy / phone / Live dark ([picture](../../exports/boards/phone/c303.webp))
- `b4BI` Edit Strategy / phone / Live dark / Export menu ([picture](../../exports/boards/phone/b4BI.webp))

**Live light**

- `a49C` View Strategy / phone / Live light ([picture](../../exports/boards/phone/a49C.webp))
- `c309` Edit Strategy / phone / Live light ([picture](../../exports/boards/phone/c309.webp))
- `b4BK` Edit Strategy / phone / Live light / Fullscreen ([picture](../../exports/boards/phone/b4BK.webp))

**Analyzer**

- `a49E` View Strategy / phone / Analyzer ([picture](../../exports/boards/phone/a49E.webp))
- `c30B` Edit Strategy / phone / Analyzer ([picture](../../exports/boards/phone/c30B.webp))
- `b4BM` Edit Strategy / phone / Analyzer / Start refused toast ([picture](../../exports/boards/phone/b4BM.webp))

## Paper components

- Page: Cc84 PagePythonEdit
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.
- Library parts named on the page components: CaX Kbd.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 74. Second row of action buttons on tablet: keep it; 36 targets do not fit in one row at 1024. Lands: No change.

## Build the source

Where the boards and the app differ here, build what the app does:

- The phone Export sheet keeps the source list markup.

## Markets

- From the brief: No market branching on this page. The code is the trader's; no crypto row.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/python-strategy`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/python-strategy/EditPythonStrategy.test.tsx`
