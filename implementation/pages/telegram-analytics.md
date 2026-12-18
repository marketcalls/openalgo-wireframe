# /telegram/analytics

- Route: `/telegram/analytics`
- Page file: `frontend/src/pages/telegram/TelegramAnalytics.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 6.
- Boards: 15 (desktop 5, tablet 5, phone 5)

## Boards

### Desktop

**Live dark**

- `c241` Bot Analytics / desktop / Live dark ([picture](../../exports/boards/desktop/c241.webp))

**Live light**

- `c24T` Bot Analytics / desktop / Live light ([picture](../../exports/boards/desktop/c24T.webp))
- `c26Q` Bot Analytics / desktop / Live light / Empty ([picture](../../exports/boards/desktop/c26Q.webp))

**Analyzer**

- `c24U` Bot Analytics / desktop / Analyzer ([picture](../../exports/boards/desktop/c24U.webp))
- `c26R` Bot Analytics / desktop / Analyzer / Failed ([picture](../../exports/boards/desktop/c26R.webp))

### Tablet

**Live dark**

- `a5OY` Bot Analytics / tablet / Live dark ([picture](../../exports/boards/tablet/a5OY.webp))

**Live light**

- `a5PT` Bot Analytics / tablet / Live light ([picture](../../exports/boards/tablet/a5PT.webp))
- `a5RP` Bot Analytics / tablet / Live light / Empty ([picture](../../exports/boards/tablet/a5RP.webp))

**Analyzer**

- `a5PV` Bot Analytics / tablet / Analyzer ([picture](../../exports/boards/tablet/a5PV.webp))
- `a5RR` Bot Analytics / tablet / Analyzer / Failed ([picture](../../exports/boards/tablet/a5RR.webp))

### Phone

**Live dark**

- `a5P0` Bot Analytics / phone / Live dark ([picture](../../exports/boards/phone/a5P0.webp))

**Live light**

- `a5TH` Bot Analytics / phone / Live light ([picture](../../exports/boards/phone/a5TH.webp))
- `a5VH` Bot Analytics / phone / Live light / Empty ([picture](../../exports/boards/phone/a5VH.webp))

**Analyzer**

- `a5TJ` Bot Analytics / phone / Analyzer ([picture](../../exports/boards/phone/a5TJ.webp))
- `a5VJ` Bot Analytics / phone / Analyzer / Failed ([picture](../../exports/boards/phone/a5VJ.webp))

## Paper components

- Page: CcA8 PageTelegramAnalytics
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca1D IconButton, Ca30 StatStrip.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand, CcA2 TelegramCommandBars, CcA6 TelegramUserTable.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 90. Telegram tab band: a band moving between the Telegram sub-pages is new navigation.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
