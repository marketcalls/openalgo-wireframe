# /dashboard

- Route: `/dashboard`
- Page file: `frontend/src/pages/Dashboard.tsx`
- Layout: Layout (the app shell)
- Family: books-a. Brief: [books-a.md](../../docs/briefs/books-a.md), section 1.
- Boards: 28 (desktop 10, tablet 11, phone 7)

## Boards

### Desktop

**Live dark**

- `a10R` Trading Dashboard / desktop / Live dark ([picture](../../exports/boards/desktop/a10R.webp))
- `a3LS` Navigation style / Dashboard in top bar / desktop / Live dark ([picture](../../exports/boards/desktop/a3LS.webp))
- `a138` Trading Dashboard / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/a138.webp))
- `a13D` Trading Dashboard / desktop / Live dark / Session expired ([picture](../../exports/boards/desktop/a13D.webp))

**Live light**

- `a10T` Trading Dashboard / desktop / Live light ([picture](../../exports/boards/desktop/a10T.webp))
- `a3LV` Navigation style / Dashboard in top bar / desktop / Live light ([picture](../../exports/boards/desktop/a3LV.webp))
- `a13B` Trading Dashboard / desktop / Live light / Error ([picture](../../exports/boards/desktop/a13B.webp))

**Analyzer**

- `a10U` Trading Dashboard / desktop / Analyzer ([picture](../../exports/boards/desktop/a10U.webp))
- `a3LY` Navigation style / Dashboard in top bar / desktop / Analyzer ([picture](../../exports/boards/desktop/a3LY.webp))
- `a13C` Trading Dashboard / desktop / Analyzer / Broker session expired ([picture](../../exports/boards/desktop/a13C.webp))

### Tablet

**Live dark**

- `a3N2` Trading Dashboard / tablet / Live dark ([picture](../../exports/boards/tablet/a3N2.webp))
- `a3NJ` Navigation style / Dashboard in top bar / tablet / Live dark ([picture](../../exports/boards/tablet/a3NJ.webp))
- `a3NS` Navigation style / Dashboard in top bar / tablet 768 / Live dark / More open ([picture](../../exports/boards/tablet/a3NS.webp))
- `a3ON` Trading Dashboard / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a3ON.webp))
- `a3OT` Trading Dashboard / tablet / Live dark / Session expired ([picture](../../exports/boards/tablet/a3OT.webp))

**Live light**

- `a3NM` Navigation style / Dashboard in top bar / tablet / Live light ([picture](../../exports/boards/tablet/a3NM.webp))
- `a3OV` Trading Dashboard / tablet / Live light ([picture](../../exports/boards/tablet/a3OV.webp))
- `a3OP` Trading Dashboard / tablet / Live light / Error ([picture](../../exports/boards/tablet/a3OP.webp))

**Analyzer**

- `a3NP` Navigation style / Dashboard in top bar / tablet / Analyzer ([picture](../../exports/boards/tablet/a3NP.webp))
- `a3OX` Trading Dashboard / tablet / Analyzer ([picture](../../exports/boards/tablet/a3OX.webp))
- `a3OR` Trading Dashboard / tablet / Analyzer / Broker session expired ([picture](../../exports/boards/tablet/a3OR.webp))

### Phone

**Live dark**

- `a3N7` Trading Dashboard / phone / Live dark ([picture](../../exports/boards/phone/a3N7.webp))
- `a3RP` Trading Dashboard / phone / Live dark / Loading ([picture](../../exports/boards/phone/a3RP.webp))
- `a3RV` Trading Dashboard / phone / Live dark / Session expired ([picture](../../exports/boards/phone/a3RV.webp))

**Live light**

- `a3QF` Trading Dashboard / phone / Live light ([picture](../../exports/boards/phone/a3QF.webp))
- `a3RR` Trading Dashboard / phone / Live light / Error ([picture](../../exports/boards/phone/a3RR.webp))

**Analyzer**

- `a3QI` Trading Dashboard / phone / Analyzer ([picture](../../exports/boards/phone/a3QI.webp))
- `a3RT` Trading Dashboard / phone / Analyzer / Broker session expired ([picture](../../exports/boards/phone/a3RT.webp))

## Paper components

- Page: Ca6E PageDashboard
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6A BooksShell.
- Library parts named on the page components: Ca14 InlineAlert, Ca29 SectionPanel, Ca30 StatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 95. Crypto figures to check on a real Delta account: Trade Value is contracts × price, not the notional; Modify Order uses a price step of 0.05; the Dashboard funds labels.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: The Dashboard does not branch on the market. Same markup and the same L / Cr formatter for every broker (`:25-45`); no `isCrypto`, no `makeFormatCurrency`.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Holdings is hidden for crypto brokers (HoldingsRoute sends them to /dashboard).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the refresh on order events (useOrderEventRefresh)
- the refetch on a Live / Analyzer switch (onModeChange)
- stores: `themeStore`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
