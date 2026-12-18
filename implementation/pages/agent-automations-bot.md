# /agent/automations/:bot?

- Route: `/agent/automations/:bot?`
- Page file: `frontend/src/pages/agent/AgentAutomations.tsx`
- Layout: FullWidthLayout (full screen)
- Family: agent. Brief: [agent.md](../../docs/briefs/agent.md), section 3.
- Boards: 40 (desktop 13, tablet 13, phone 14)

## Boards

### Desktop

**Live dark**

- `a1JS` Automations / desktop / Live dark ([picture](../../exports/boards/desktop/a1JS.webp))
- `a3IC` Automations / desktop / Live dark / All bots ([picture](../../exports/boards/desktop/a3IC.webp))
- `a3IA` Automations / desktop / Live dark / calendar ([picture](../../exports/boards/desktop/a3IA.webp))
- `a1KJ` Automations / desktop / Live dark / delete ([picture](../../exports/boards/desktop/a1KJ.webp))
- `a1KG` Automations / desktop / Live dark / editor ([picture](../../exports/boards/desktop/a1KG.webp))
- `a1KH` Automations / desktop / Live dark / empty ([picture](../../exports/boards/desktop/a1KH.webp))
- `a1KI` Automations / desktop / Live dark / loading ([picture](../../exports/boards/desktop/a1KI.webp))

**Live light**

- `a1JT` Automations / desktop / Live light ([picture](../../exports/boards/desktop/a1JT.webp))
- `a3J2` Automations / desktop / Live light / All bots ([picture](../../exports/boards/desktop/a3J2.webp))
- `a3IY` Automations / desktop / Live light / calendar ([picture](../../exports/boards/desktop/a3IY.webp))

**Analyzer**

- `a1JU` Automations / desktop / Analyzer ([picture](../../exports/boards/desktop/a1JU.webp))
- `a3J4` Automations / desktop / Analyzer / All bots ([picture](../../exports/boards/desktop/a3J4.webp))
- `a3J0` Automations / desktop / Analyzer / calendar ([picture](../../exports/boards/desktop/a3J0.webp))

### Tablet

**Live dark**

- `c2OP` Automations / tablet / Live dark ([picture](../../exports/boards/tablet/c2OP.webp))
- `a5M0` Automations / tablet / Live dark / All bots ([picture](../../exports/boards/tablet/a5M0.webp))
- `a5LS` Automations / tablet / Live dark / calendar ([picture](../../exports/boards/tablet/a5LS.webp))
- `c2P4` Automations / tablet / Live dark / delete ([picture](../../exports/boards/tablet/c2P4.webp))
- `c2P1` Automations / tablet / Live dark / editor ([picture](../../exports/boards/tablet/c2P1.webp))
- `c2P2` Automations / tablet / Live dark / empty ([picture](../../exports/boards/tablet/c2P2.webp))
- `c2P3` Automations / tablet / Live dark / loading ([picture](../../exports/boards/tablet/c2P3.webp))

**Live light**

- `c2OR` Automations / tablet / Live light ([picture](../../exports/boards/tablet/c2OR.webp))
- `a5M2` Automations / tablet / Live light / All bots ([picture](../../exports/boards/tablet/a5M2.webp))
- `a5LV` Automations / tablet / Live light / calendar ([picture](../../exports/boards/tablet/a5LV.webp))

**Analyzer**

- `c2OT` Automations / tablet / Analyzer ([picture](../../exports/boards/tablet/c2OT.webp))
- `a5M4` Automations / tablet / Analyzer / All bots ([picture](../../exports/boards/tablet/a5M4.webp))
- `a5LX` Automations / tablet / Analyzer / calendar ([picture](../../exports/boards/tablet/a5LX.webp))

### Phone

**Live dark**

- `c2Q6` Automations / phone / Live dark ([picture](../../exports/boards/phone/c2Q6.webp))
- `a5OG` Automations / phone / Live dark / All bots ([picture](../../exports/boards/phone/a5OG.webp))
- `a5OA` Automations / phone / Live dark / calendar ([picture](../../exports/boards/phone/a5OA.webp))
- `c2QY` Automations / phone / Live dark / card ([picture](../../exports/boards/phone/c2QY.webp))
- `c2R2` Automations / phone / Live dark / delete ([picture](../../exports/boards/phone/c2R2.webp))
- `c2QZ` Automations / phone / Live dark / editor ([picture](../../exports/boards/phone/c2QZ.webp))
- `c2R0` Automations / phone / Live dark / empty ([picture](../../exports/boards/phone/c2R0.webp))
- `c2R1` Automations / phone / Live dark / loading ([picture](../../exports/boards/phone/c2R1.webp))

**Live light**

- `c2Q7` Automations / phone / Live light ([picture](../../exports/boards/phone/c2Q7.webp))
- `a5OM` Automations / phone / Live light / All bots ([picture](../../exports/boards/phone/a5OM.webp))
- `a5OC` Automations / phone / Live light / calendar ([picture](../../exports/boards/phone/a5OC.webp))

**Analyzer**

- `c2Q9` Automations / phone / Analyzer ([picture](../../exports/boards/phone/c2Q9.webp))
- `a5OO` Automations / phone / Analyzer / All bots ([picture](../../exports/boards/phone/a5OO.webp))
- `a5OE` Automations / phone / Analyzer / calendar ([picture](../../exports/boards/phone/a5OE.webp))

## Paper components

- Page: Ca7I PageAgentAutomations
- Shell: Stays in FullWidthLayout. The boards draw it in the app shell (AgentShell, rail collapsed to 56 on the chat), so the page renders the rail, top bar and status strip itself.
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca6X AgentShell.
- Family parts: Ca7H AgentAutomations, CaCU AgentAutomationsMore.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 50. "Run now" secondary: keep it secondary: New automation stays the one primary. Lands: No change.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: **Crypto: none.** No market branch in `components/agent/automations` or `lib/agent/automations.ts`, `routines.ts`.
- Crypto boards: none.
- Figures follow the glossary rows for Currency, Digit grouping and Big numbers: Indian ₹, 1,28,412.00 and L / Cr; crypto $ and USD, 128,412.00 and K / M / B. On CoinDCX a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ (CoinDCX decision 2 in WORDS-BY-MARKET.md).
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- TanStack Query keys
- API modules: `api/agent`
- every request, route, query key, store field, toast category, accessible role and name, and test id
