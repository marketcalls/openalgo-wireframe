# /tools

- Route: `/tools`
- Page file: `frontend/src/pages/Tools.tsx`
- Layout: Layout (the app shell)
- Family: options-a. Brief: [options-a.md](../../docs/briefs/options-a.md), section 1.
- Boards: 9 (desktop 3, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `a1KA` Tools / desktop / Live dark ([picture](../../exports/boards/desktop/a1KA.webp))

**Live light**

- `a1KC` Tools / desktop / Live light ([picture](../../exports/boards/desktop/a1KC.webp))

**Analyzer**

- `a1KD` Tools / desktop / Analyzer ([picture](../../exports/boards/desktop/a1KD.webp))

### Tablet

**Live dark**

- `c30D` Tools / tablet / Live dark ([picture](../../exports/boards/tablet/c30D.webp))

**Live light**

- `c30F` Tools / tablet / Live light ([picture](../../exports/boards/tablet/c30F.webp))

**Analyzer**

- `c30H` Tools / tablet / Analyzer ([picture](../../exports/boards/tablet/c30H.webp))

### Phone

**Live dark**

- `c30J` Tools / phone / Live dark ([picture](../../exports/boards/phone/c30J.webp))

**Live light**

- `c312` Tools / phone / Live light ([picture](../../exports/boards/phone/c312.webp))

**Analyzer**

- `c315` Tools / phone / Analyzer ([picture](../../exports/boards/phone/c315.webp))

## Paper components

- Page: Ca7L PageTools
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: Ca7K ToolTile.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 17. Page title shown twice: keep it. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: `Tools.tsx` and `lib/tools.ts` do not branch on the market: the same 20 cards show for every broker. No crypto row.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Order words: CNC · Delivery, MIS · Intraday, NRML · Overnight on Indian symbols and no Product picker on crypto; quantity in Lots or Units on Indian derivatives and Shares on cash, Contracts on Delta and the coin on CoinDCX.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
