# /python

- Route: `/python`
- Page file: `frontend/src/pages/python-strategy/PythonStrategyIndex.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 1.
- Boards: 42 (desktop 14, tablet 14, phone 14)

## Boards

### Desktop

**Live dark**

- `a1ND` Python Strategies / desktop / Live dark ([picture](../../exports/boards/desktop/a1ND.webp))
- `c1NP` Python Strategies / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c1NP.webp))
- `c1QG` Python Strategies / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c1QG.webp))
- `c1QJ` Python Strategies / desktop / Live dark / Row menu ([picture](../../exports/boards/desktop/c1QJ.webp))
- `c1QM` Python Strategies / desktop / Live dark / Started toast ([picture](../../exports/boards/desktop/c1QM.webp))

**Live light**

- `c1NL` Python Strategies / desktop / Live light ([picture](../../exports/boards/desktop/c1NL.webp))
- `c1NQ` Python Strategies / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c1NQ.webp))
- `c1QH` Python Strategies / desktop / Live light / Empty ([picture](../../exports/boards/desktop/c1QH.webp))
- `c1QN` Python Strategies / desktop / Live light / Load failed ([picture](../../exports/boards/desktop/c1QN.webp))
- `c1QK` Python Strategies / desktop / Live light / Row menu, running ([picture](../../exports/boards/desktop/c1QK.webp))

**Analyzer**

- `c1NN` Python Strategies / desktop / Analyzer ([picture](../../exports/boards/desktop/c1NN.webp))
- `c1NR` Python Strategies / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c1NR.webp))
- `c1QI` Python Strategies / desktop / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/desktop/c1QI.webp))
- `c1QL` Python Strategies / desktop / Analyzer / Master Contract Not Ready ([picture](../../exports/boards/desktop/c1QL.webp))

### Tablet

**Live dark**

- `c2YJ` Python Strategies / tablet / Live dark ([picture](../../exports/boards/tablet/c2YJ.webp))
- `c2YV` Python Strategies / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/c2YV.webp))
- `a49M` Python Strategies / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a49M.webp))
- `a49S` Python Strategies / tablet / Live dark / Row menu ([picture](../../exports/boards/tablet/a49S.webp))
- `a49Y` Python Strategies / tablet / Live dark / Started toast ([picture](../../exports/boards/tablet/a49Y.webp))

**Live light**

- `c2YN` Python Strategies / tablet / Live light ([picture](../../exports/boards/tablet/c2YN.webp))
- `c2YX` Python Strategies / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/c2YX.webp))
- `a49O` Python Strategies / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a49O.webp))
- `a4A0` Python Strategies / tablet / Live light / Load failed ([picture](../../exports/boards/tablet/a4A0.webp))
- `a49U` Python Strategies / tablet / Live light / Row menu, running ([picture](../../exports/boards/tablet/a49U.webp))

**Analyzer**

- `c2YP` Python Strategies / tablet / Analyzer ([picture](../../exports/boards/tablet/c2YP.webp))
- `c2YZ` Python Strategies / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/c2YZ.webp))
- `a49Q` Python Strategies / tablet / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/tablet/a49Q.webp))
- `a49W` Python Strategies / tablet / Analyzer / Master Contract Not Ready ([picture](../../exports/boards/tablet/a49W.webp))

### Phone

**Live dark**

- `c2YL` Python Strategies / phone / Live dark ([picture](../../exports/boards/phone/c2YL.webp))
- `c2Z1` Python Strategies / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/c2Z1.webp))
- `b4AU` Python Strategies / phone / Live dark / Loading ([picture](../../exports/boards/phone/b4AU.webp))
- `b4B0` Python Strategies / phone / Live dark / Row menu ([picture](../../exports/boards/phone/b4B0.webp))
- `b4B6` Python Strategies / phone / Live dark / Started toast ([picture](../../exports/boards/phone/b4B6.webp))

**Live light**

- `c2YR` Python Strategies / phone / Live light ([picture](../../exports/boards/phone/c2YR.webp))
- `c2Z3` Python Strategies / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/c2Z3.webp))
- `b4AW` Python Strategies / phone / Live light / Empty ([picture](../../exports/boards/phone/b4AW.webp))
- `b4B8` Python Strategies / phone / Live light / Load failed ([picture](../../exports/boards/phone/b4B8.webp))
- `b4B2` Python Strategies / phone / Live light / Row menu, running ([picture](../../exports/boards/phone/b4B2.webp))

**Analyzer**

- `c2YT` Python Strategies / phone / Analyzer ([picture](../../exports/boards/phone/c2YT.webp))
- `c2Z5` Python Strategies / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/c2Z5.webp))
- `b4AY` Python Strategies / phone / Analyzer / Delete Strategy dialog ([picture](../../exports/boards/phone/b4AY.webp))
- `b4B4` Python Strategies / phone / Analyzer / Master Contract Not Ready ([picture](../../exports/boards/phone/b4B4.webp))

## Paper components

- Page: Ca7Y PagePythonStrategies
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.
- Family parts: Ca7R PyStatusPill.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- PyStatusPill Ca7R is retired: statuses use StatusPill CaV with the words printed as sent.
- The phone row action sheet keeps the source list markup.

## Markets

- From the brief: The page handles crypto through the strategy's own exchange, not the broker type:
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/python-strategy`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
