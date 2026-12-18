# /flow

- Route: `/flow`
- Page file: `frontend/src/pages/flow/FlowIndex.tsx`
- Layout: Layout (the app shell)
- Family: flow. Brief: [flow.md](../../docs/briefs/flow.md), section 1.
- Boards: 33 (desktop 11, tablet 11, phone 11)

## Boards

### Desktop

**Live dark**

- `a1NF` Flow Editor / desktop / Live dark ([picture](../../exports/boards/desktop/a1NF.webp))
- `c1TG` Flow Editor / desktop / Live dark / Create ([picture](../../exports/boards/desktop/c1TG.webp))
- `c1TO` Flow Editor / desktop / Live dark / Error ([picture](../../exports/boards/desktop/c1TO.webp))
- `c1TC` Flow Editor / desktop / Live dark / Row menu ([picture](../../exports/boards/desktop/c1TC.webp))

**Live light**

- `a1NH` Flow Editor / desktop / Live light ([picture](../../exports/boards/desktop/a1NH.webp))
- `c1TK` Flow Editor / desktop / Live light / Import error ([picture](../../exports/boards/desktop/c1TK.webp))
- `c1TP` Flow Editor / desktop / Live light / Loading ([picture](../../exports/boards/desktop/c1TP.webp))
- `c1TD` Flow Editor / desktop / Live light / Webhook ([picture](../../exports/boards/desktop/c1TD.webp))

**Analyzer**

- `a1NI` Flow Editor / desktop / Analyzer ([picture](../../exports/boards/desktop/a1NI.webp))
- `c1TM` Flow Editor / desktop / Analyzer / Empty ([picture](../../exports/boards/desktop/c1TM.webp))
- `c1TE` Flow Editor / desktop / Analyzer / Webhook URL ([picture](../../exports/boards/desktop/c1TE.webp))

### Tablet

**Live dark**

- `c31D` Flow Editor / tablet / Live dark ([picture](../../exports/boards/tablet/c31D.webp))
- `b4CW` Flow Editor / tablet / Live dark / Create ([picture](../../exports/boards/tablet/b4CW.webp))
- `b4D2` Flow Editor / tablet / Live dark / Error ([picture](../../exports/boards/tablet/b4D2.webp))
- `b4CQ` Flow Editor / tablet / Live dark / Row menu ([picture](../../exports/boards/tablet/b4CQ.webp))

**Live light**

- `b4CM` Flow Editor / tablet / Live light ([picture](../../exports/boards/tablet/b4CM.webp))
- `b4CY` Flow Editor / tablet / Live light / Import error ([picture](../../exports/boards/tablet/b4CY.webp))
- `b4D4` Flow Editor / tablet / Live light / Loading ([picture](../../exports/boards/tablet/b4D4.webp))
- `b4CS` Flow Editor / tablet / Live light / Webhook ([picture](../../exports/boards/tablet/b4CS.webp))

**Analyzer**

- `b4CO` Flow Editor / tablet / Analyzer ([picture](../../exports/boards/tablet/b4CO.webp))
- `b4D0` Flow Editor / tablet / Analyzer / Empty ([picture](../../exports/boards/tablet/b4D0.webp))
- `b4CU` Flow Editor / tablet / Analyzer / Webhook URL ([picture](../../exports/boards/tablet/b4CU.webp))

### Phone

**Live dark**

- `b4CG` Flow Editor / phone / Live dark ([picture](../../exports/boards/phone/b4CG.webp))
- `a4FG` Flow Editor / phone / Live dark / Create ([picture](../../exports/boards/phone/a4FG.webp))
- `a4FM` Flow Editor / phone / Live dark / Error ([picture](../../exports/boards/phone/a4FM.webp))
- `a4FA` Flow Editor / phone / Live dark / Row menu ([picture](../../exports/boards/phone/a4FA.webp))

**Live light**

- `a4F6` Flow Editor / phone / Live light ([picture](../../exports/boards/phone/a4F6.webp))
- `a4FI` Flow Editor / phone / Live light / Import error ([picture](../../exports/boards/phone/a4FI.webp))
- `a4FO` Flow Editor / phone / Live light / Loading ([picture](../../exports/boards/phone/a4FO.webp))
- `a4FC` Flow Editor / phone / Live light / Webhook ([picture](../../exports/boards/phone/a4FC.webp))

**Analyzer**

- `a4F8` Flow Editor / phone / Analyzer ([picture](../../exports/boards/phone/a4F8.webp))
- `a4FK` Flow Editor / phone / Analyzer / Empty ([picture](../../exports/boards/phone/a4FK.webp))
- `a4FE` Flow Editor / phone / Analyzer / Webhook URL ([picture](../../exports/boards/phone/a4FE.webp))

## Paper components

- Page: Ca7Z PageFlowIndex
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Ca7V FlowShell.
- Shell parts named on the page components: Ca7V FlowShell.
- Family parts: Ca7W FlowWorkflowRow, Ca7X FlowWebhookDialog, CcC9 FlowSheet, CcCA FlowTouchMenu.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 13. Toast position: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. Lands: No change.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- FlowSheet CcC9 and FlowTouchMenu CcCA are family copies: build touch dialogs on the app's Dialog and touch menus on the app's dropdown menu, with the v3 tokens.
- Lists inside phone bottom sheets keep the source's list markup.

## Markets

- From the brief: No market data on this page: no prices, no exchange codes, no currency. Nothing changes per market.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- TanStack Query keys
- API modules: `api/flow`
- every request, route, query key, store field, toast category, accessible role and name, and test id
