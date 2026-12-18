# /strikeprofile

- Route: `/strikeprofile`
- Page file: `frontend/src/pages/StrikeProfile.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 5.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `b31L` Strike Profile / desktop / Live dark ([picture](../../exports/boards/desktop/b31L.webp))
- `a339` Strike Profile / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a339.webp))
- `a38A` Strike Profile / desktop / Live dark / Crypto broker / Expiries popover ([picture](../../exports/boards/desktop/a38A.webp))
- `a38Q` Strike Profile / desktop / Live dark / No strikes in range ([picture](../../exports/boards/desktop/a38Q.webp))

**Live light**

- `b31P` Strike Profile / desktop / Live light ([picture](../../exports/boards/desktop/b31P.webp))
- `a38G` Strike Profile / desktop / Live light / Chart view ([picture](../../exports/boards/desktop/a38G.webp))
- `a33C` Strike Profile / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a33C.webp))
- `a38V` Strike Profile / desktop / Live light / Table copied ([picture](../../exports/boards/desktop/a38V.webp))

**Analyzer**

- `b31R` Strike Profile / desktop / Analyzer ([picture](../../exports/boards/desktop/b31R.webp))
- `a38L` Strike Profile / desktop / Analyzer / Cell title ([picture](../../exports/boards/desktop/a38L.webp))
- `a33F` Strike Profile / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a33F.webp))

### Tablet

**Live dark**

- `a39U` Strike Profile / tablet / Live dark ([picture](../../exports/boards/tablet/a39U.webp))
- `a3ZT` Strike Profile / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a3ZT.webp))
- `a45M` Strike Profile / tablet / Live dark / Crypto broker / Expiries popover ([picture](../../exports/boards/tablet/a45M.webp))
- `a45V` Strike Profile / tablet / Live dark / No strikes in range ([picture](../../exports/boards/tablet/a45V.webp))

**Live light**

- `a3A8` Strike Profile / tablet / Live light ([picture](../../exports/boards/tablet/a3A8.webp))
- `a45P` Strike Profile / tablet / Live light / Chart view ([picture](../../exports/boards/tablet/a45P.webp))
- `a3ZW` Strike Profile / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a3ZW.webp))
- `a45Y` Strike Profile / tablet / Live light / Table copied ([picture](../../exports/boards/tablet/a45Y.webp))

**Analyzer**

- `a3AC` Strike Profile / tablet / Analyzer ([picture](../../exports/boards/tablet/a3AC.webp))
- `a45S` Strike Profile / tablet / Analyzer / Cell title ([picture](../../exports/boards/tablet/a45S.webp))
- `a3ZZ` Strike Profile / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a3ZZ.webp))

### Phone

**Live dark**

- `a3ZO` Strike Profile / phone / Live dark ([picture](../../exports/boards/phone/a3ZO.webp))
- `a40E` Strike Profile / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a40E.webp))
- `a47A` Strike Profile / phone / Live dark / Crypto broker / Expiries popover ([picture](../../exports/boards/phone/a47A.webp))
- `a47J` Strike Profile / phone / Live dark / No strikes in range ([picture](../../exports/boards/phone/a47J.webp))

**Live light**

- `a403` Strike Profile / phone / Live light ([picture](../../exports/boards/phone/a403.webp))
- `a47D` Strike Profile / phone / Live light / Chart view ([picture](../../exports/boards/phone/a47D.webp))
- `a40K` Strike Profile / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a40K.webp))
- `a47M` Strike Profile / phone / Live light / Table copied ([picture](../../exports/boards/phone/a47M.webp))

**Analyzer**

- `a407` Strike Profile / phone / Analyzer ([picture](../../exports/boards/phone/a407.webp))
- `a47G` Strike Profile / phone / Analyzer / Cell title ([picture](../../exports/boards/phone/a47G.webp))
- `a40N` Strike Profile / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a40N.webp))

## Paper components

- Page: CbCC PageStrikeProfile
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca16 Popover, Ca1G SelectTrigger, Ca1I Segmented.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaD6 ToolSheet, CbCB StrikeProfilePane, Cc86 ToolControlBand, Cc8J ToolAutoToggle.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO through the hook; chains through `get_option_chain`. F1 is the big one: every figure says crore.
- Crypto boards: 12 (desktop 4, tablet 4, phone 4).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/strike-profile`
- its refresh timers (setInterval)
- every request, route, query key, store field, toast category, accessible role and name, and test id
