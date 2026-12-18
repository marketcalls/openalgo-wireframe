# /strategy/new

- Route: `/strategy/new`
- Page file: `frontend/src/pages/strategy/Wizard.tsx`
- Layout: Layout (the app shell)
- Family: strategy-module. Brief: [strategy-module.md](../../docs/briefs/strategy-module.md), section 2.
- Boards: 36 (desktop 12, tablet 12, phone 12)

## Boards

### Desktop

**Live dark**

- `a32S` New strategy / desktop / Live dark ([picture](../../exports/boards/desktop/a32S.webp))
- `a32Y` New strategy / desktop / Live dark / Signal ([picture](../../exports/boards/desktop/a32Y.webp))
- `a3L4` New strategy / desktop / Live dark / Signal leg part-lot warning ([picture](../../exports/boards/desktop/a3L4.webp))
- `a35G` New strategy / desktop / Live dark / Token dialog ([picture](../../exports/boards/desktop/a35G.webp))

**Live light**

- `a32U` New strategy / desktop / Live light ([picture](../../exports/boards/desktop/a32U.webp))
- `a3L5` New strategy / desktop / Live light / Expiry could not resolve ([picture](../../exports/boards/desktop/a3L5.webp))
- `a330` New strategy / desktop / Live light / Signal ([picture](../../exports/boards/desktop/a330.webp))
- `a35I` New strategy / desktop / Live light / Validation toast ([picture](../../exports/boards/desktop/a35I.webp))

**Analyzer**

- `a32W` New strategy / desktop / Analyzer ([picture](../../exports/boards/desktop/a32W.webp))
- `a3L6` New strategy / desktop / Analyzer / No underlying matches ([picture](../../exports/boards/desktop/a3L6.webp))
- `a333` New strategy / desktop / Analyzer / Signal ([picture](../../exports/boards/desktop/a333.webp))
- `a35E` New strategy / desktop / Analyzer / Strike picker ([picture](../../exports/boards/desktop/a35E.webp))

### Tablet

**Live dark**

- `a3BA` New strategy / tablet / Live dark ([picture](../../exports/boards/tablet/a3BA.webp))
- `a3BM` New strategy / tablet / Live dark / Signal ([picture](../../exports/boards/tablet/a3BM.webp))
- `a643` New strategy / tablet / Live dark / Signal leg part-lot warning ([picture](../../exports/boards/tablet/a643.webp))
- `a3FJ` New strategy / tablet / Live dark / Token dialog ([picture](../../exports/boards/tablet/a3FJ.webp))

**Live light**

- `a3BC` New strategy / tablet / Live light ([picture](../../exports/boards/tablet/a3BC.webp))
- `a645` New strategy / tablet / Live light / Expiry could not resolve ([picture](../../exports/boards/tablet/a645.webp))
- `a3BO` New strategy / tablet / Live light / Signal ([picture](../../exports/boards/tablet/a3BO.webp))
- `a3FL` New strategy / tablet / Live light / Validation toast ([picture](../../exports/boards/tablet/a3FL.webp))

**Analyzer**

- `a3BE` New strategy / tablet / Analyzer ([picture](../../exports/boards/tablet/a3BE.webp))
- `a647` New strategy / tablet / Analyzer / No underlying matches ([picture](../../exports/boards/tablet/a647.webp))
- `a3BQ` New strategy / tablet / Analyzer / Signal ([picture](../../exports/boards/tablet/a3BQ.webp))
- `a3FF` New strategy / tablet / Analyzer / Strike picker ([picture](../../exports/boards/tablet/a3FF.webp))

### Phone

**Live dark**

- `a3BG` New strategy / phone / Live dark ([picture](../../exports/boards/phone/a3BG.webp))
- `a3BS` New strategy / phone / Live dark / Signal ([picture](../../exports/boards/phone/a3BS.webp))
- `a66V` New strategy / phone / Live dark / Signal leg part-lot warning ([picture](../../exports/boards/phone/a66V.webp))
- `a66R` New strategy / phone / Live dark / Token dialog ([picture](../../exports/boards/phone/a66R.webp))

**Live light**

- `a3BI` New strategy / phone / Live light ([picture](../../exports/boards/phone/a3BI.webp))
- `a66X` New strategy / phone / Live light / Expiry could not resolve ([picture](../../exports/boards/phone/a66X.webp))
- `a3BU` New strategy / phone / Live light / Signal ([picture](../../exports/boards/phone/a3BU.webp))
- `a66T` New strategy / phone / Live light / Validation toast ([picture](../../exports/boards/phone/a66T.webp))

**Analyzer**

- `a3BK` New strategy / phone / Analyzer ([picture](../../exports/boards/phone/a3BK.webp))
- `a66Z` New strategy / phone / Analyzer / No underlying matches ([picture](../../exports/boards/phone/a66Z.webp))
- `a3BW` New strategy / phone / Analyzer / Signal ([picture](../../exports/boards/phone/a3BW.webp))
- `a66P` New strategy / phone / Analyzer / Strike picker ([picture](../../exports/boards/phone/a66P.webp))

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

Not in the reskin (do not build these; they wait for the owner):

- 97. Strategy wizard validation under the field: today validation shows as toasts only; showing the message under the field changes behaviour.
- 98. Hiding the Strategies module for crypto brokers: this needs a capability filter.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Indian only (section 0.4): The four universe tiles, the exchange lists, ₹ in five labels, and IST in five labels. No crypto row.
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
