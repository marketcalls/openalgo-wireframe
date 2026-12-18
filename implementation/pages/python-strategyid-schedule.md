# /python/:strategyId/schedule

- Route: `/python/:strategyId/schedule`
- Page file: `frontend/src/pages/python-strategy/SchedulePythonStrategy.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 5.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c1OY` Edit Schedule / desktop / Live dark ([picture](../../exports/boards/desktop/c1OY.webp))
- `c1P2` Edit Schedule / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1P2.webp))
- `c1SQ` Edit Schedule / desktop / Live dark / Running blocked ([picture](../../exports/boards/desktop/c1SQ.webp))

**Live light**

- `c1P0` Edit Schedule / desktop / Live light ([picture](../../exports/boards/desktop/c1P0.webp))
- `c1P3` Edit Schedule / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1P3.webp))
- `c1SS` Edit Schedule / desktop / Live light / Loading ([picture](../../exports/boards/desktop/c1SS.webp))

**Analyzer**

- `c1P1` Edit Schedule / desktop / Analyzer ([picture](../../exports/boards/desktop/c1P1.webp))
- `c1P4` Edit Schedule / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1P4.webp))
- `c1SU` Edit Schedule / desktop / Analyzer / Crypto broker / Run 24/7 off ([picture](../../exports/boards/desktop/c1SU.webp))

### Tablet

**Live dark**

- `c30X` Edit Schedule / tablet / Live dark ([picture](../../exports/boards/tablet/c30X.webp))
- `c31E` Edit Schedule / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/c31E.webp))
- `b4AM` Edit Schedule / tablet / Live dark / Running blocked ([picture](../../exports/boards/tablet/b4AM.webp))

**Live light**

- `c311` Edit Schedule / tablet / Live light ([picture](../../exports/boards/tablet/c311.webp))
- `c31H` Edit Schedule / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/c31H.webp))
- `b4AO` Edit Schedule / tablet / Live light / Loading ([picture](../../exports/boards/tablet/b4AO.webp))

**Analyzer**

- `c316` Edit Schedule / tablet / Analyzer ([picture](../../exports/boards/tablet/c316.webp))
- `c31J` Edit Schedule / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/c31J.webp))
- `b4AQ` Edit Schedule / tablet / Analyzer / Crypto broker / Run 24/7 off ([picture](../../exports/boards/tablet/b4AQ.webp))

### Phone

**Live dark**

- `c30Z` Edit Schedule / phone / Live dark ([picture](../../exports/boards/phone/c30Z.webp))
- `a49G` Edit Schedule / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a49G.webp))
- `b4BU` Edit Schedule / phone / Live dark / Running blocked ([picture](../../exports/boards/phone/b4BU.webp))

**Live light**

- `c319` Edit Schedule / phone / Live light ([picture](../../exports/boards/phone/c319.webp))
- `a49I` Edit Schedule / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a49I.webp))
- `b4BW` Edit Schedule / phone / Live light / Loading ([picture](../../exports/boards/phone/b4BW.webp))

**Analyzer**

- `c31B` Edit Schedule / phone / Analyzer ([picture](../../exports/boards/phone/c31B.webp))
- `a49K` Edit Schedule / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a49K.webp))
- `b4BY` Edit Schedule / phone / Analyzer / Crypto broker / Run 24/7 off ([picture](../../exports/boards/phone/b4BY.webp))

## Paper components

- Page: Cc8E PagePythonSchedule
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.
- Family parts: Ca7U PyDayChips.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Handles crypto today:
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/python-strategy`
- every request, route, query key, store field, toast category, accessible role and name, and test id
