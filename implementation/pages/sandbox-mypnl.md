# /sandbox/mypnl

- Route: `/sandbox/mypnl`
- Page file: `frontend/src/pages/SandboxPnL.tsx`
- Layout: Layout (the app shell)
- Family: sandbox. Brief: [sandbox.md](../../docs/briefs/sandbox.md), section 2.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `a2FB` My P&L History / desktop / Live dark ([picture](../../exports/boards/desktop/a2FB.webp))
- `a2M2` My P&L History / desktop / Live dark / Trades ([picture](../../exports/boards/desktop/a2M2.webp))

**Live light**

- `a2FC` My P&L History / desktop / Live light ([picture](../../exports/boards/desktop/a2FC.webp))
- `a2M4` My P&L History / desktop / Live light / Empty ([picture](../../exports/boards/desktop/a2M4.webp))
- `a2LY` My P&L History / desktop / Live light / Positions ([picture](../../exports/boards/desktop/a2LY.webp))

**Analyzer**

- `a2FD` My P&L History / desktop / Analyzer ([picture](../../exports/boards/desktop/a2FD.webp))
- `a2M0` My P&L History / desktop / Analyzer / Holdings ([picture](../../exports/boards/desktop/a2M0.webp))
- `a2M5` My P&L History / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/a2M5.webp))

### Tablet

**Live dark**

- `a4YQ` My P&L History / tablet / Live dark ([picture](../../exports/boards/tablet/a4YQ.webp))
- `a4YY` My P&L History / tablet / Live dark / Trades ([picture](../../exports/boards/tablet/a4YY.webp))

**Live light**

- `a4YU` My P&L History / tablet / Live light ([picture](../../exports/boards/tablet/a4YU.webp))
- `a4Z4` My P&L History / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a4Z4.webp))
- `a4Z0` My P&L History / tablet / Live light / Positions ([picture](../../exports/boards/tablet/a4Z0.webp))

**Analyzer**

- `a4YW` My P&L History / tablet / Analyzer ([picture](../../exports/boards/tablet/a4YW.webp))
- `a4Z2` My P&L History / tablet / Analyzer / Holdings ([picture](../../exports/boards/tablet/a4Z2.webp))
- `a4Z6` My P&L History / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a4Z6.webp))

### Phone

**Live dark**

- `a4YS` My P&L History / phone / Live dark ([picture](../../exports/boards/phone/a4YS.webp))
- `a4ZC` My P&L History / phone / Live dark / Trades ([picture](../../exports/boards/phone/a4ZC.webp))

**Live light**

- `a4Z8` My P&L History / phone / Live light ([picture](../../exports/boards/phone/a4Z8.webp))
- `a4ZI` My P&L History / phone / Live light / Empty ([picture](../../exports/boards/phone/a4ZI.webp))
- `a4ZE` My P&L History / phone / Live light / Positions ([picture](../../exports/boards/phone/a4ZE.webp))

**Analyzer**

- `a4ZA` My P&L History / phone / Analyzer ([picture](../../exports/boards/phone/a4ZA.webp))
- `a4ZG` My P&L History / phone / Analyzer / Holdings ([picture](../../exports/boards/phone/a4ZG.webp))
- `a4ZK` My P&L History / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a4ZK.webp))

## Paper components

- Page: CaBP PageSandboxPnl
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CaBF SandboxFrame.
- Library parts named on the page components: Ca2Z DataTable.
- Family parts: CaBD SandboxSectionNav, CaBG SandboxPageBand, CaDI SandboxPanel, CaDJ SandboxTable, CaDK SandboxListRow.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 47. Smaller library gaps: Icon CaB: add snowflake, monitor-smartphone and ban; Switch: 36 and 44 hit areas; Progress: an indeterminate mode. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: Only the currency formatter branches (`:107`, `lib/utils.ts:25-45`): USD and en-US grouping on `deltaexchange`. Everything else is Indian on every broker: the Product column and its MIS and CNC badges; the Holdings tab and "CNC positions settle to holdings after T+1."; "Snapshots are captured at 23:59 IST daily."
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Charges words: Brokerage Calculator, brokerage plan and Total tax and charges on Indian brokers; Fee Calculator, venue fee and Total charges on crypto. One market per broker, never both on one page.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- stores: `authStore`
- every request, route, query key, store field, toast category, accessible role and name, and test id
