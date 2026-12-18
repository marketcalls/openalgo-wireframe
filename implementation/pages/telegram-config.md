# /telegram/config

- Route: `/telegram/config`
- Page file: `frontend/src/pages/telegram/TelegramConfig.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 4.
- Boards: 18 (desktop 6, tablet 6, phone 6)

## Boards

### Desktop

**Live dark**

- `c23T` Bot Configuration / desktop / Live dark ([picture](../../exports/boards/desktop/c23T.webp))
- `c26B` Bot Configuration / desktop / Live dark / Fresh ([picture](../../exports/boards/desktop/c26B.webp))

**Live light**

- `c24P` Bot Configuration / desktop / Live light ([picture](../../exports/boards/desktop/c24P.webp))
- `c26C` Bot Configuration / desktop / Live light / Typing ([picture](../../exports/boards/desktop/c26C.webp))

**Analyzer**

- `c24Q` Bot Configuration / desktop / Analyzer ([picture](../../exports/boards/desktop/c24Q.webp))
- `c26D` Bot Configuration / desktop / Analyzer / Saved ([picture](../../exports/boards/desktop/c26D.webp))

### Tablet

**Live dark**

- `a5OQ` Bot Configuration / tablet / Live dark ([picture](../../exports/boards/tablet/a5OQ.webp))
- `a5RB` Bot Configuration / tablet / Live dark / Fresh ([picture](../../exports/boards/tablet/a5RB.webp))

**Live light**

- `a5PK` Bot Configuration / tablet / Live light ([picture](../../exports/boards/tablet/a5PK.webp))
- `a5RD` Bot Configuration / tablet / Live light / Typing ([picture](../../exports/boards/tablet/a5RD.webp))

**Analyzer**

- `a5PM` Bot Configuration / tablet / Analyzer ([picture](../../exports/boards/tablet/a5PM.webp))
- `a5RF` Bot Configuration / tablet / Analyzer / Saved ([picture](../../exports/boards/tablet/a5RF.webp))

### Phone

**Live dark**

- `a5T7` Bot Configuration / phone / Live dark ([picture](../../exports/boards/phone/a5T7.webp))
- `a5V3` Bot Configuration / phone / Live dark / Fresh ([picture](../../exports/boards/phone/a5V3.webp))

**Live light**

- `a5T9` Bot Configuration / phone / Live light ([picture](../../exports/boards/phone/a5T9.webp))
- `a5V5` Bot Configuration / phone / Live light / Typing ([picture](../../exports/boards/phone/a5V5.webp))

**Analyzer**

- `a5TB` Bot Configuration / phone / Analyzer ([picture](../../exports/boards/phone/a5TB.webp))
- `a5V7` Bot Configuration / phone / Analyzer / Saved ([picture](../../exports/boards/phone/a5V7.webp))

## Paper components

- Page: CcA5 PageTelegramConfig
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca14 InlineAlert, Ca1D IconButton, Ca29 SectionPanel.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand, CcA0 AlertsStepList.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 38. InlineAlert Ca14: add a children slot, so a sentence can carry a link. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 90. Telegram tab band: a band moving between the Telegram sub-pages is new navigation.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch. The commands block is Indian-market text for every broker (section 0.4); draw it verbatim.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
