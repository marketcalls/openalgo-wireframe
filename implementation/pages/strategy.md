# /strategy

- Route: `/strategy`
- Page file: `frontend/src/pages/strategy/List.tsx`
- Layout: Layout (the app shell)
- Family: strategy-module. Brief: [strategy-module.md](../../docs/briefs/strategy-module.md), section 1.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `a32M` Strategies / desktop / Live dark ([picture](../../exports/boards/desktop/a32M.webp))
- `a35C` Strategies / desktop / Live dark / Delete this strategy dialog ([picture](../../exports/boards/desktop/a35C.webp))
- `a356` Strategies / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a356.webp))

**Live light**

- `a32O` Strategies / desktop / Live light ([picture](../../exports/boards/desktop/a32O.webp))
- `a3L3` Strategies / desktop / Live light / Delete disabled while running ([picture](../../exports/boards/desktop/a3L3.webp))
- `a358` Strategies / desktop / Live light / Error ([picture](../../exports/boards/desktop/a358.webp))

**Analyzer**

- `a32Q` Strategies / desktop / Analyzer ([picture](../../exports/boards/desktop/a32Q.webp))
- `a35A` Strategies / desktop / Analyzer / Empty ([picture](../../exports/boards/desktop/a35A.webp))

### Tablet

**Live dark**

- `a3AM` Strategies / tablet / Live dark ([picture](../../exports/boards/tablet/a3AM.webp))
- `a3FD` Strategies / tablet / Live dark / Delete this strategy dialog ([picture](../../exports/boards/tablet/a3FD.webp))
- `a3F1` Strategies / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a3F1.webp))

**Live light**

- `a3AQ` Strategies / tablet / Live light ([picture](../../exports/boards/tablet/a3AQ.webp))
- `a641` Strategies / tablet / Live light / Delete disabled while running ([picture](../../exports/boards/tablet/a641.webp))
- `a3F4` Strategies / tablet / Live light / Error ([picture](../../exports/boards/tablet/a3F4.webp))

**Analyzer**

- `a3AV` Strategies / tablet / Analyzer ([picture](../../exports/boards/tablet/a3AV.webp))
- `a3F9` Strategies / tablet / Analyzer / Empty ([picture](../../exports/boards/tablet/a3F9.webp))

### Phone

**Live dark**

- `a3B0` Strategies / phone / Live dark ([picture](../../exports/boards/phone/a3B0.webp))
- `a67D` Strategies / phone / Live dark / Delete this strategy dialog ([picture](../../exports/boards/phone/a67D.webp))
- `a677` Strategies / phone / Live dark / Loading ([picture](../../exports/boards/phone/a677.webp))

**Live light**

- `a3B2` Strategies / phone / Live light ([picture](../../exports/boards/phone/a3B2.webp))
- `a67F` Strategies / phone / Live light / Delete disabled while running ([picture](../../exports/boards/phone/a67F.webp))
- `a679` Strategies / phone / Live light / Error ([picture](../../exports/boards/phone/a679.webp))

**Analyzer**

- `a3B5` Strategies / phone / Analyzer ([picture](../../exports/boards/phone/a3B5.webp))
- `a67B` Strategies / phone / Analyzer / Empty ([picture](../../exports/boards/phone/a67B.webp))

## Paper components

- Page: CaCI PageStrategyList, CaDR StrategyListSmall
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca39 AppShell (desktop), CaDO StratFrame (tablet and phone).
- Library parts named on the page components: Ca12 Tooltip, Ca29 SectionPanel.
- Family parts: CaDP StratPanel, CaDQ StratTable.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 84. Strategy page wording (Sandbox and Live words, dashes, "Price type"): "Sandbox mode places no broker orders."; "Sandbox trades only: no real money."; "Sandbox trades used no real money; live trades did." Lands: Paper: page fix.
- 85. Tone for "LIVE enabled": warning soft, as drawn. Lands: No change.
- 86. Phone layout: list rows rather than sideways tables, as drawn, with the KILL SWITCH row pinned. Lands: No change.

Not in the reskin (do not build these; they wait for the owner):

- 98. Hiding the Strategies module for crypto brokers: this needs a capability filter.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Same for every broker; Indian only (section 0.4). No crypto row.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/strategy_module`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/strategy/List.test.tsx`
