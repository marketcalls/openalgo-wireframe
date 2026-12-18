# /strategy/:strategyId/edit

- Route: `/strategy/:strategyId/edit`
- Page file: `frontend/src/pages/strategy/Edit.tsx`
- Layout: Layout (the app shell)
- Family: strategy-module. Brief: [strategy-module.md](../../docs/briefs/strategy-module.md), section 4.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `a34A` Edit strategy / desktop / Live dark ([picture](../../exports/boards/desktop/a34A.webp))
- `a3L9` Edit strategy / desktop / Live dark / Loading strategy ([picture](../../exports/boards/desktop/a3L9.webp))

**Live light**

- `a34D` Edit strategy / desktop / Live light ([picture](../../exports/boards/desktop/a34D.webp))
- `a3L7` Edit strategy / desktop / Live light / Running, editing refused ([picture](../../exports/boards/desktop/a3L7.webp))

**Analyzer**

- `a34H` Edit strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/a34H.webp))
- `a3L8` Edit strategy / desktop / Analyzer / Failed to load strategy ([picture](../../exports/boards/desktop/a3L8.webp))

### Tablet

**Live dark**

- `a3EQ` Edit strategy / tablet / Live dark ([picture](../../exports/boards/tablet/a3EQ.webp))
- `a64D` Edit strategy / tablet / Live dark / Loading strategy ([picture](../../exports/boards/tablet/a64D.webp))

**Live light**

- `a3ET` Edit strategy / tablet / Live light ([picture](../../exports/boards/tablet/a3ET.webp))
- `a649` Edit strategy / tablet / Live light / Running, editing refused ([picture](../../exports/boards/tablet/a649.webp))

**Analyzer**

- `a3EW` Edit strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/a3EW.webp))
- `a64B` Edit strategy / tablet / Analyzer / Failed to load strategy ([picture](../../exports/boards/tablet/a64B.webp))

### Phone

**Live dark**

- `a66J` Edit strategy / phone / Live dark ([picture](../../exports/boards/phone/a66J.webp))
- `a675` Edit strategy / phone / Live dark / Loading strategy ([picture](../../exports/boards/phone/a675.webp))

**Live light**

- `a66L` Edit strategy / phone / Live light ([picture](../../exports/boards/phone/a66L.webp))
- `a671` Edit strategy / phone / Live light / Running, editing refused ([picture](../../exports/boards/phone/a671.webp))

**Analyzer**

- `a66N` Edit strategy / phone / Analyzer ([picture](../../exports/boards/phone/a66N.webp))
- `a673` Edit strategy / phone / Analyzer / Failed to load strategy ([picture](../../exports/boards/phone/a673.webp))

## Paper components

- Page: CaCJ PageStrategyWizard, CaDS StrategyWizardSmall
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca39 AppShell (desktop), CaDO StratFrame (tablet and phone).
- Family parts: CaDP StratPanel.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 84. Strategy page wording (Sandbox and Live words, dashes, "Price type"): "Sandbox mode places no broker orders."; "Sandbox trades only: no real money."; "Sandbox trades used no real money; live trades did." Lands: Paper: page fix.
- 85. Tone for "LIVE enabled": warning soft, as drawn. Lands: No change.
- 86. Phone layout: list rows rather than sideways tables, as drawn, with the KILL SWITCH row pinned. Lands: No change.
- 87. Header actions: keep Back and Delete where the source has them. Lands: No change.

Not in the reskin (do not build these; they wait for the owner):

- 97. Strategy wizard validation under the field: today validation shows as toasts only; showing the message under the field changes behaviour.
- 98. Hiding the Strategies module for crypto brokers: this needs a capability filter.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: As 2.4. No crypto row.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- toasts through showToast, with their categories
- API modules: `api/strategy_module`
- every request, route, query key, store field, toast category, accessible role and name, and test id
