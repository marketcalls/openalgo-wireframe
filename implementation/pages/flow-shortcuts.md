# /flow/shortcuts

- Route: `/flow/shortcuts`
- Page file: `frontend/src/pages/flow/FlowKeyboardShortcuts.tsx`
- Layout: Layout (the app shell)
- Family: flow. Brief: [flow.md](../../docs/briefs/flow.md), section 2.
- Boards: 9 (desktop 3, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `c1SG` Keyboard Shortcuts / desktop / Live dark ([picture](../../exports/boards/desktop/c1SG.webp))

**Live light**

- `c1SH` Keyboard Shortcuts / desktop / Live light ([picture](../../exports/boards/desktop/c1SH.webp))

**Analyzer**

- `c1SI` Keyboard Shortcuts / desktop / Analyzer ([picture](../../exports/boards/desktop/c1SI.webp))

### Tablet

**Live dark**

- `b4CA` Keyboard Shortcuts / tablet / Live dark ([picture](../../exports/boards/tablet/b4CA.webp))

**Live light**

- `b4D6` Keyboard Shortcuts / tablet / Live light ([picture](../../exports/boards/tablet/b4D6.webp))

**Analyzer**

- `b4D8` Keyboard Shortcuts / tablet / Analyzer ([picture](../../exports/boards/tablet/b4D8.webp))

### Phone

**Live dark**

- `b4CI` Keyboard Shortcuts / phone / Live dark ([picture](../../exports/boards/phone/b4CI.webp))

**Live light**

- `a4FQ` Keyboard Shortcuts / phone / Live light ([picture](../../exports/boards/phone/a4FQ.webp))

**Analyzer**

- `a4FS` Keyboard Shortcuts / phone / Analyzer ([picture](../../exports/boards/phone/a4FS.webp))

## Paper components

- Page: Cc8I PageFlowShortcuts
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7V FlowShell.
- Library parts named on the page components: Ca1D IconButton, Ca29 SectionPanel, CaX Kbd.
- Shell parts named on the page components: Ca7V FlowShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: None. No crypto row.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
