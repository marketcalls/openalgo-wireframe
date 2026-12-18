# /whatsapp

- Route: `/whatsapp`
- Page file: `frontend/src/pages/whatsapp/WhatsAppIndex.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 7.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c249` WhatsApp Bot / desktop / Live dark ([picture](../../exports/boards/desktop/c249.webp))
- `c26S` WhatsApp Bot / desktop / Live dark / Logged out ([picture](../../exports/boards/desktop/c26S.webp))
- `c24A` WhatsApp Bot / desktop / Live dark / Pairing ([picture](../../exports/boards/desktop/c24A.webp))

**Live light**

- `c251` WhatsApp Bot / desktop / Live light ([picture](../../exports/boards/desktop/c251.webp))
- `c26T` WhatsApp Bot / desktop / Live light / Pair failed ([picture](../../exports/boards/desktop/c26T.webp))
- `c253` WhatsApp Bot / desktop / Live light / Pairing ([picture](../../exports/boards/desktop/c253.webp))

**Analyzer**

- `c252` WhatsApp Bot / desktop / Analyzer ([picture](../../exports/boards/desktop/c252.webp))
- `c26U` WhatsApp Bot / desktop / Analyzer / Idle ([picture](../../exports/boards/desktop/c26U.webp))
- `c254` WhatsApp Bot / desktop / Analyzer / Pairing ([picture](../../exports/boards/desktop/c254.webp))

### Tablet

**Live dark**

- `a5PY` WhatsApp Bot / tablet / Live dark ([picture](../../exports/boards/tablet/a5PY.webp))
- `a5RT` WhatsApp Bot / tablet / Live dark / Logged out ([picture](../../exports/boards/tablet/a5RT.webp))
- `a5P2` WhatsApp Bot / tablet / Live dark / Pairing ([picture](../../exports/boards/tablet/a5P2.webp))

**Live light**

- `a5Q0` WhatsApp Bot / tablet / Live light ([picture](../../exports/boards/tablet/a5Q0.webp))
- `a5RV` WhatsApp Bot / tablet / Live light / Pair failed ([picture](../../exports/boards/tablet/a5RV.webp))
- `a5Q5` WhatsApp Bot / tablet / Live light / Pairing ([picture](../../exports/boards/tablet/a5Q5.webp))

**Analyzer**

- `a5Q2` WhatsApp Bot / tablet / Analyzer ([picture](../../exports/boards/tablet/a5Q2.webp))
- `a5RX` WhatsApp Bot / tablet / Analyzer / Idle ([picture](../../exports/boards/tablet/a5RX.webp))
- `a5Q7` WhatsApp Bot / tablet / Analyzer / Pairing ([picture](../../exports/boards/tablet/a5Q7.webp))

### Phone

**Live dark**

- `a5TL` WhatsApp Bot / phone / Live dark ([picture](../../exports/boards/phone/a5TL.webp))
- `a5VL` WhatsApp Bot / phone / Live dark / Logged out ([picture](../../exports/boards/phone/a5VL.webp))
- `a5P4` WhatsApp Bot / phone / Live dark / Pairing ([picture](../../exports/boards/phone/a5P4.webp))

**Live light**

- `a5TN` WhatsApp Bot / phone / Live light ([picture](../../exports/boards/phone/a5TN.webp))
- `a5VN` WhatsApp Bot / phone / Live light / Pair failed ([picture](../../exports/boards/phone/a5VN.webp))
- `a5TR` WhatsApp Bot / phone / Live light / Pairing ([picture](../../exports/boards/phone/a5TR.webp))

**Analyzer**

- `a5TP` WhatsApp Bot / phone / Analyzer ([picture](../../exports/boards/phone/a5TP.webp))
- `a5VP` WhatsApp Bot / phone / Analyzer / Idle ([picture](../../exports/boards/phone/a5VP.webp))
- `a5TT` WhatsApp Bot / phone / Analyzer / Pairing ([picture](../../exports/boards/phone/a5TT.webp))

## Paper components

- Page: CcAA PageWhatsApp
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca14 InlineAlert, Ca1E Input, Ca1F Textarea, CaT Tag.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 52. WhatsApp Disconnect: keep the browser's confirm box. Lands: No change.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch (section 0.4).
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- the socket provider (components/socket)
- toasts through showToast, with their categories
- API modules: `api/whatsapp`
- the browser confirm box (a popup the skin-only rule keeps)
- the browser confirm box on Disconnect (decision 52)
- every request, route, query key, store field, toast category, accessible role and name, and test id
