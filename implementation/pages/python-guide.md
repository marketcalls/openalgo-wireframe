# /python/guide

- Route: `/python/guide`
- Page file: `frontend/src/pages/python-strategy/PythonStrategyGuide.tsx`
- Layout: Layout (the app shell)
- Family: python. Brief: [python.md](../../docs/briefs/python.md), section 6.
- Boards: 12 (desktop 4, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `c1PE` Python Strategy Guide / desktop / Live dark ([picture](../../exports/boards/desktop/c1PE.webp))
- `c1SW` Python Strategy Guide / desktop / Live dark / Crypto broker / FAQ open ([picture](../../exports/boards/desktop/c1SW.webp))

**Live light**

- `c1PW` Python Strategy Guide / desktop / Live light ([picture](../../exports/boards/desktop/c1PW.webp))

**Analyzer**

- `c1PX` Python Strategy Guide / desktop / Analyzer ([picture](../../exports/boards/desktop/c1PX.webp))

### Tablet

**Live dark**

- `a48S` Python Strategy Guide / tablet / Live dark ([picture](../../exports/boards/tablet/a48S.webp))
- `b4AS` Python Strategy Guide / tablet / Live dark / Crypto broker / FAQ open ([picture](../../exports/boards/tablet/b4AS.webp))

**Live light**

- `a48W` Python Strategy Guide / tablet / Live light ([picture](../../exports/boards/tablet/a48W.webp))

**Analyzer**

- `a48Y` Python Strategy Guide / tablet / Analyzer ([picture](../../exports/boards/tablet/a48Y.webp))

### Phone

**Live dark**

- `a48U` Python Strategy Guide / phone / Live dark ([picture](../../exports/boards/phone/a48U.webp))
- `b4C0` Python Strategy Guide / phone / Live dark / Crypto broker / FAQ open ([picture](../../exports/boards/phone/b4C0.webp))

**Live light**

- `a496` Python Strategy Guide / phone / Live light ([picture](../../exports/boards/phone/a496.webp))

**Analyzer**

- `a498` Python Strategy Guide / phone / Analyzer ([picture](../../exports/boards/phone/a498.webp))

## Paper components

- Page: Cc8G PagePythonGuide
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7Q PythonShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Only the Supported Exchanges tiles change, as data: a crypto broker lists one tile, "CRYPTO (24/7) (no holidays)" (`:637-644`). The rest is static copy that names NSE, MCX and CRYPTO.
- Crypto boards: 3 (desktop 1, tablet 1, phone 1).
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Strategy timing: Start time and Stop time on Indian brokers; the Run 24/7 switch on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- every request, route, query key, store field, toast category, accessible role and name, and test id
