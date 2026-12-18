# /agent/inbox

- Route: `/agent/inbox`
- Page file: `frontend/src/pages/agent/AgentIndex.tsx`
- Layout: FullWidthLayout (full screen)
- Family: agent. Brief: [agent.md](../../docs/briefs/agent.md), section 1.
- Boards: 12 (desktop 4, tablet 4, phone 4)

## Boards

### Desktop

**Live dark**

- `a1GR` Agent, Inbox / desktop / Live dark ([picture](../../exports/boards/desktop/a1GR.webp))
- `a1K0` Agent / desktop / Live dark / inbox-item ([picture](../../exports/boards/desktop/a1K0.webp))

**Live light**

- `a1GT` Agent, Inbox / desktop / Live light ([picture](../../exports/boards/desktop/a1GT.webp))

**Analyzer**

- `a1GV` Agent, Inbox / desktop / Analyzer ([picture](../../exports/boards/desktop/a1GV.webp))

### Tablet

**Live dark**

- `c2OD` Agent, Inbox / tablet / Live dark ([picture](../../exports/boards/tablet/c2OD.webp))
- `c2OX` Agent / tablet / Live dark / inbox-item ([picture](../../exports/boards/tablet/c2OX.webp))

**Live light**

- `c2OF` Agent, Inbox / tablet / Live light ([picture](../../exports/boards/tablet/c2OF.webp))

**Analyzer**

- `c2OH` Agent, Inbox / tablet / Analyzer ([picture](../../exports/boards/tablet/c2OH.webp))

### Phone

**Live dark**

- `c2Q0` Agent, Inbox / phone / Live dark ([picture](../../exports/boards/phone/c2Q0.webp))
- `c2QU` Agent / phone / Live dark / inbox-item ([picture](../../exports/boards/phone/c2QU.webp))

**Live light**

- `c2Q1` Agent, Inbox / phone / Live light ([picture](../../exports/boards/phone/c2Q1.webp))

**Analyzer**

- `c2Q2` Agent, Inbox / phone / Analyzer ([picture](../../exports/boards/phone/c2Q2.webp))

## Paper components

- Page: Ca7B PageAgent
- Shell: Stays in FullWidthLayout. The boards draw it in the app shell (AgentShell, rail collapsed to 56 on the chat), so the page renders the rail, top bar and status strip itself.
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6X AgentShell.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 49. A bottom bar on phone chat: no bottom bar on chat, so the approval headline stays above the fold (the brief's own check). Lands: No change.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: **Crypto at page level: none.** No `isCrypto`, `broker_type` or `CRYPTO` branch in `pages/agent`, `components/agent` or `lib/agent`. The first assessment holds for the page frame, the sidebar, the composer, the approval blocks and the Inbox.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- API modules: `api/agent`
- the browser confirm box (a popup the skin-only rule keeps)
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/agent/AgentChat.bots.test.tsx`, `pages/agent/AgentChat.engines.test.tsx`, `pages/agent/AgentChat.lastPick.test.tsx`, `pages/agent/AgentChat.questions.test.tsx`, `pages/agent/AgentChat.retry.test.tsx`, `pages/agent/AgentIndex.test.tsx`
