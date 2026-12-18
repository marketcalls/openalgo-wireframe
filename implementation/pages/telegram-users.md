# /telegram/users

- Route: `/telegram/users`
- Page file: `frontend/src/pages/telegram/TelegramUsers.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 5.
- Boards: 21 (desktop 7, tablet 7, phone 7)

## Boards

### Desktop

**Live dark**

- `c23V` Telegram Users / desktop / Live dark ([picture](../../exports/boards/desktop/c23V.webp))
- `c26P` Telegram Users / desktop / Live dark / No users ([picture](../../exports/boards/desktop/c26P.webp))
- `c26E` Telegram Users / desktop / Live dark / Send dialog ([picture](../../exports/boards/desktop/c26E.webp))

**Live light**

- `c24R` Telegram Users / desktop / Live light ([picture](../../exports/boards/desktop/c24R.webp))
- `c26F` Telegram Users / desktop / Live light / Unlink ([picture](../../exports/boards/desktop/c26F.webp))

**Analyzer**

- `c24S` Telegram Users / desktop / Analyzer ([picture](../../exports/boards/desktop/c24S.webp))
- `c26G` Telegram Users / desktop / Analyzer / No matches ([picture](../../exports/boards/desktop/c26G.webp))

### Tablet

**Live dark**

- `a5OU` Telegram Users / tablet / Live dark ([picture](../../exports/boards/tablet/a5OU.webp))
- `a5RN` Telegram Users / tablet / Live dark / No users ([picture](../../exports/boards/tablet/a5RN.webp))
- `a5RH` Telegram Users / tablet / Live dark / Send dialog ([picture](../../exports/boards/tablet/a5RH.webp))

**Live light**

- `a5PP` Telegram Users / tablet / Live light ([picture](../../exports/boards/tablet/a5PP.webp))
- `a5RJ` Telegram Users / tablet / Live light / Unlink ([picture](../../exports/boards/tablet/a5RJ.webp))

**Analyzer**

- `a5PR` Telegram Users / tablet / Analyzer ([picture](../../exports/boards/tablet/a5PR.webp))
- `a5RL` Telegram Users / tablet / Analyzer / No matches ([picture](../../exports/boards/tablet/a5RL.webp))

### Phone

**Live dark**

- `a5OW` Telegram Users / phone / Live dark ([picture](../../exports/boards/phone/a5OW.webp))
- `a5VF` Telegram Users / phone / Live dark / No users ([picture](../../exports/boards/phone/a5VF.webp))
- `a5V9` Telegram Users / phone / Live dark / Send dialog ([picture](../../exports/boards/phone/a5V9.webp))

**Live light**

- `a5TD` Telegram Users / phone / Live light ([picture](../../exports/boards/phone/a5TD.webp))
- `a5VB` Telegram Users / phone / Live light / Unlink ([picture](../../exports/boards/phone/a5VB.webp))

**Analyzer**

- `a5TF` Telegram Users / phone / Analyzer ([picture](../../exports/boards/phone/a5TF.webp))
- `a5VD` Telegram Users / phone / Analyzer / No matches ([picture](../../exports/boards/phone/a5VD.webp))

## Paper components

- Page: CcA7 PageTelegramUsers
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9T AlertsShell.
- Library parts named on the page components: Ca15 Dialog, Ca1D IconButton, Ca1E Input, Ca1F Textarea, Ca1O Field, Ca29 SectionPanel, Ca30 StatStrip.
- Family parts: CaDL AlertsPanel, Cc9V AlertsPageBand, CcA6 TelegramUserTable.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.
- 37. Dialog Ca15: the title takes an icon, a tone (loss) and mono runs; add a stretched-footer option and the scrim layer; the close button is 32 on desktop and 44 on phone. Lands: Paper: library fix pass.

Not in the reskin (do not build these; they wait for the owner):

- 90. Telegram tab band: a band moving between the Telegram sub-pages is new navigation.
- 91. Telegram "Last Active" always reads `--`: the server sends `last_command_at`, while the pages read `last_active`.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No market branch. Dates follow the browser's locale (en-IN on the boards, as the sample session is Indian; no zone label).
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
