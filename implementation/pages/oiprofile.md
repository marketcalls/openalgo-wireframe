# /oiprofile

- Route: `/oiprofile`
- Page file: `frontend/src/pages/OIProfile.tsx`
- Layout: Layout (the app shell)
- Family: options-b. Brief: [options-b.md](../../docs/briefs/options-b.md), section 7.
- Boards: 24 (desktop 8, tablet 8, phone 8)

## Boards

### Desktop

**Live dark**

- `b323` OI Profile / desktop / Live dark ([picture](../../exports/boards/desktop/b323.webp))
- `a36H` OI Profile / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/a36H.webp))
- `a39F` OI Profile / desktop / Live dark / Hover ([picture](../../exports/boards/desktop/a39F.webp))

**Live light**

- `b325` OI Profile / desktop / Live light ([picture](../../exports/boards/desktop/b325.webp))
- `a36K` OI Profile / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/a36K.webp))

**Analyzer**

- `b327` OI Profile / desktop / Analyzer ([picture](../../exports/boards/desktop/b327.webp))
- `a36N` OI Profile / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/a36N.webp))
- `a39J` OI Profile / desktop / Analyzer / Partial OI change ([picture](../../exports/boards/desktop/a39J.webp))

### Tablet

**Live dark**

- `a3AK` OI Profile / tablet / Live dark ([picture](../../exports/boards/tablet/a3AK.webp))
- `a44G` OI Profile / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a44G.webp))
- `a467` OI Profile / tablet / Live dark / Hover ([picture](../../exports/boards/tablet/a467.webp))

**Live light**

- `a3AO` OI Profile / tablet / Live light ([picture](../../exports/boards/tablet/a3AO.webp))
- `a44J` OI Profile / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a44J.webp))

**Analyzer**

- `a3AR` OI Profile / tablet / Analyzer ([picture](../../exports/boards/tablet/a3AR.webp))
- `a44M` OI Profile / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a44M.webp))
- `a46A` OI Profile / tablet / Analyzer / Partial OI change ([picture](../../exports/boards/tablet/a46A.webp))

### Phone

**Live dark**

- `a43K` OI Profile / phone / Live dark ([picture](../../exports/boards/phone/a43K.webp))
- `a44V` OI Profile / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a44V.webp))
- `a47V` OI Profile / phone / Live dark / Hover ([picture](../../exports/boards/phone/a47V.webp))

**Live light**

- `a44P` OI Profile / phone / Live light ([picture](../../exports/boards/phone/a44P.webp))
- `a44Y` OI Profile / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a44Y.webp))

**Analyzer**

- `a44S` OI Profile / phone / Analyzer ([picture](../../exports/boards/phone/a44S.webp))
- `a451` OI Profile / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a451.webp))
- `a47Y` OI Profile / phone / Analyzer / Partial OI change ([picture](../../exports/boards/phone/a47Y.webp))

## Paper components

- Page: CbCF PageOiProfile
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7J ToolsShell.
- Library parts named on the page components: Ca29 SectionPanel.
- Shell parts named on the page components: Ca7J ToolsShell.
- Family parts: CaCP OiProfileFigure, Cc86 ToolControlBand, Cc96 ToolStatStrip.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 5. Analyzer chart: keep both, and make the grid visible. Lands: Paper: library fix pass.
- 24. Big numbers on chart axes: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). Lands: Code only.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: CRYPTO through the hook. The service uses the perpetual as the futures series (services/oi_profile_service.py:91-94), so "Futures: BTCUSDFUT" and "Lot Size: 1".
- Crypto boards: 9 (desktop 3, tablet 3, phone 3).
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- stores: `themeStore`
- API modules: `api/oi-profile`
- every request, route, query key, store field, toast category, accessible role and name, and test id
