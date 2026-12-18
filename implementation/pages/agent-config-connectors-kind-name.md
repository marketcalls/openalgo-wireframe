# /agent/config/connectors/:kind/:name

- Route: `/agent/config/connectors/:kind/:name`
- Page file: `frontend/src/pages/agent/AgentConfig.tsx`
- Layout: FullWidthLayout (full screen)
- Family: agent. Brief: [agent.md](../../docs/briefs/agent.md).
- Boards: 9 (desktop 3, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `a3J6` Agent settings, Connector page / desktop / Live dark ([picture](../../exports/boards/desktop/a3J6.webp))

**Live light**

- `a3J8` Agent settings, Connector page / desktop / Live light ([picture](../../exports/boards/desktop/a3J8.webp))

**Analyzer**

- `a3JA` Agent settings, Connector page / desktop / Analyzer ([picture](../../exports/boards/desktop/a3JA.webp))

### Tablet

**Live dark**

- `a5LM` Agent settings, Connector page / tablet / Live dark ([picture](../../exports/boards/tablet/a5LM.webp))

**Live light**

- `a5LO` Agent settings, Connector page / tablet / Live light ([picture](../../exports/boards/tablet/a5LO.webp))

**Analyzer**

- `a5LQ` Agent settings, Connector page / tablet / Analyzer ([picture](../../exports/boards/tablet/a5LQ.webp))

### Phone

**Live dark**

- `a5O4` Agent settings, Connector page / phone / Live dark ([picture](../../exports/boards/phone/a5O4.webp))

**Live light**

- `a5O6` Agent settings, Connector page / phone / Live light ([picture](../../exports/boards/phone/a5O6.webp))

**Analyzer**

- `a5O8` Agent settings, Connector page / phone / Analyzer ([picture](../../exports/boards/phone/a5O8.webp))

## Paper components

- Page: Ca7G PageAgentConfig
- Shell: Stays in FullWidthLayout. The boards draw it in the app shell (AgentShell, rail collapsed to 56 on the chat), so the page renders the rail, top bar and status strip itself.
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6X AgentShell.
- Family parts: Ca7D AgentConfigNav, Ca7E AgentModels, Ca7F AgentSettingsGroups, CaCS AgentEngines, CaCT AgentSettingsMore, CaCV AgentConnectorPage.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 48. Settings menu on tablet at 1024: use the column with hints, as the source does at lg (1024) and the brief asks. Lands: Paper: page fix.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- The brief has no market section for this route.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- API modules: `api/agent`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/agent/AgentConfig.test.tsx`
