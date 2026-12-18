# /slack

- Route: `/slack` (renders with `channel="slack"`)
- Page file: `frontend/src/pages/alerts/WebhookChannelSetup.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 2.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c23N` Slack alerts / desktop / Live dark ([picture](../../exports/boards/desktop/c23N.webp))
- `c25X` Slack alerts / desktop / Live dark / Error ([picture](../../exports/boards/desktop/c25X.webp))
- `c25U` Slack alerts / desktop / Live dark / Remove dialog ([picture](../../exports/boards/desktop/c25U.webp))

**Live light**

- `c24H` Slack alerts / desktop / Live light ([picture](../../exports/boards/desktop/c24H.webp))
- `c25V` Slack alerts / desktop / Live light / Invalid URL ([picture](../../exports/boards/desktop/c25V.webp))
- `c25K` Slack alerts / desktop / Live light / Not saved ([picture](../../exports/boards/desktop/c25K.webp))

**Analyzer**

- `c24I` Slack alerts / desktop / Analyzer ([picture](../../exports/boards/desktop/c24I.webp))
- `c25W` Slack alerts / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/c25W.webp))
- `c25T` Slack alerts / desktop / Analyzer / Typing ([picture](../../exports/boards/desktop/c25T.webp))

### Tablet

**Live dark**

- `a5O2` Slack alerts / tablet / Live dark ([picture](../../exports/boards/tablet/a5O2.webp))
- `a5QZ` Slack alerts / tablet / Live dark / Error ([picture](../../exports/boards/tablet/a5QZ.webp))
- `a5QT` Slack alerts / tablet / Live dark / Remove dialog ([picture](../../exports/boards/tablet/a5QT.webp))

**Live light**

- `a5PC` Slack alerts / tablet / Live light ([picture](../../exports/boards/tablet/a5PC.webp))
- `a5QV` Slack alerts / tablet / Live light / Invalid URL ([picture](../../exports/boards/tablet/a5QV.webp))
- `a5QP` Slack alerts / tablet / Live light / Not saved ([picture](../../exports/boards/tablet/a5QP.webp))

**Analyzer**

- `a5PE` Slack alerts / tablet / Analyzer ([picture](../../exports/boards/tablet/a5PE.webp))
- `a5QX` Slack alerts / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a5QX.webp))
- `a5QR` Slack alerts / tablet / Analyzer / Typing ([picture](../../exports/boards/tablet/a5QR.webp))

### Phone

**Live dark**

- `a5SX` Slack alerts / phone / Live dark ([picture](../../exports/boards/phone/a5SX.webp))
- `a5UR` Slack alerts / phone / Live dark / Error ([picture](../../exports/boards/phone/a5UR.webp))
- `a5UL` Slack alerts / phone / Live dark / Remove dialog ([picture](../../exports/boards/phone/a5UL.webp))

**Live light**

- `a5SZ` Slack alerts / phone / Live light ([picture](../../exports/boards/phone/a5SZ.webp))
- `a5UN` Slack alerts / phone / Live light / Invalid URL ([picture](../../exports/boards/phone/a5UN.webp))
- `a5UH` Slack alerts / phone / Live light / Not saved ([picture](../../exports/boards/phone/a5UH.webp))

**Analyzer**

- `a5T1` Slack alerts / phone / Analyzer ([picture](../../exports/boards/phone/a5T1.webp))
- `a5UP` Slack alerts / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a5UP.webp))
- `a5UJ` Slack alerts / phone / Analyzer / Typing ([picture](../../exports/boards/phone/a5UJ.webp))

## Paper components

- Page: CcA1 PageWebhookChannel
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca15 Dialog, CaT Tag.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand, CcA0 AlertsStepList.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch (section 0.4).
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/alerts`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/alerts/WebhookChannelSetup.test.tsx`
