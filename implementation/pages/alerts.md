# /alerts

- Route: `/alerts`
- Page file: `frontend/src/pages/alerts/AlertsIndex.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 1.
- Boards: 30 (desktop 10, tablet 10, phone 10)

## Boards

### Desktop

**Live dark**

- `c23L` Alerts / desktop / Live dark ([picture](../../exports/boards/desktop/c23L.webp))
- `c25D` Alerts / desktop / Live dark / Loading ([picture](../../exports/boards/desktop/c25D.webp))
- `c25G` Alerts / desktop / Live dark / Not ready ([picture](../../exports/boards/desktop/c25G.webp))
- `c25J` Alerts / desktop / Live dark / Save failed ([picture](../../exports/boards/desktop/c25J.webp))

**Live light**

- `c24D` Alerts / desktop / Live light ([picture](../../exports/boards/desktop/c24D.webp))
- `c25E` Alerts / desktop / Live light / Error ([picture](../../exports/boards/desktop/c25E.webp))
- `c25H` Alerts / desktop / Live light / Saving ([picture](../../exports/boards/desktop/c25H.webp))

**Analyzer**

- `c24E` Alerts / desktop / Analyzer ([picture](../../exports/boards/desktop/c24E.webp))
- `c25F` Alerts / desktop / Analyzer / Fresh install ([picture](../../exports/boards/desktop/c25F.webp))
- `c25I` Alerts / desktop / Analyzer / Test sent ([picture](../../exports/boards/desktop/c25I.webp))

### Tablet

**Live dark**

- `a5NO` Alerts / tablet / Live dark ([picture](../../exports/boards/tablet/a5NO.webp))
- `a5QB` Alerts / tablet / Live dark / Loading ([picture](../../exports/boards/tablet/a5QB.webp))
- `a5QH` Alerts / tablet / Live dark / Not ready ([picture](../../exports/boards/tablet/a5QH.webp))
- `a5QN` Alerts / tablet / Live dark / Save failed ([picture](../../exports/boards/tablet/a5QN.webp))

**Live light**

- `a5P8` Alerts / tablet / Live light ([picture](../../exports/boards/tablet/a5P8.webp))
- `a5QD` Alerts / tablet / Live light / Error ([picture](../../exports/boards/tablet/a5QD.webp))
- `a5QJ` Alerts / tablet / Live light / Saving ([picture](../../exports/boards/tablet/a5QJ.webp))

**Analyzer**

- `a5PA` Alerts / tablet / Analyzer ([picture](../../exports/boards/tablet/a5PA.webp))
- `a5QF` Alerts / tablet / Analyzer / Fresh install ([picture](../../exports/boards/tablet/a5QF.webp))
- `a5QL` Alerts / tablet / Analyzer / Test sent ([picture](../../exports/boards/tablet/a5QL.webp))

### Phone

**Live dark**

- `a5NW` Alerts / phone / Live dark ([picture](../../exports/boards/phone/a5NW.webp))
- `a5U3` Alerts / phone / Live dark / Loading ([picture](../../exports/boards/phone/a5U3.webp))
- `a5U9` Alerts / phone / Live dark / Not ready ([picture](../../exports/boards/phone/a5U9.webp))
- `a5UF` Alerts / phone / Live dark / Save failed ([picture](../../exports/boards/phone/a5UF.webp))

**Live light**

- `a5ST` Alerts / phone / Live light ([picture](../../exports/boards/phone/a5ST.webp))
- `a5U5` Alerts / phone / Live light / Error ([picture](../../exports/boards/phone/a5U5.webp))
- `a5UB` Alerts / phone / Live light / Saving ([picture](../../exports/boards/phone/a5UB.webp))

**Analyzer**

- `a5SV` Alerts / phone / Analyzer ([picture](../../exports/boards/phone/a5SV.webp))
- `a5U7` Alerts / phone / Analyzer / Fresh install ([picture](../../exports/boards/phone/a5U7.webp))
- `a5UD` Alerts / phone / Analyzer / Test sent ([picture](../../exports/boards/phone/a5UD.webp))

## Paper components

- Page: Cc9Z PageAlerts
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca29 SectionPanel.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand, Cc9W AlertChannelCell, Cc9X AlertRoutingGrid.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch (section 0.4). One set of boards.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/alerts`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/alerts/AlertsIndex.test.tsx`
