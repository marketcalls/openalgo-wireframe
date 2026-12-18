# /discord

- Route: `/discord` (renders with `channel="discord"`)
- Page file: `frontend/src/pages/alerts/WebhookChannelSetup.tsx`
- Layout: Layout (the app shell)
- Family: alerts. Brief: [alerts.md](../../docs/briefs/alerts.md), section 2.
- Boards: 0 (desktop 0, tablet 0, phone 0)

## Boards

No board.

Build it from the [/slack](slack.md) boards: the same page (WebhookChannelSetup.tsx) with `channel="discord"`, so only the channel name and its own words change.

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
