# /apikey

- Route: `/apikey`
- Page file: `frontend/src/pages/ApiKey.tsx`
- Layout: Layout (the app shell)
- Family: account. Brief: [account.md](../../docs/briefs/account.md), section 2.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c2BO` API Key / desktop / Live dark ([picture](../../exports/boards/desktop/c2BO.webp))
- `a2DH` API Key / desktop / Live dark / Semi-Auto mode ([picture](../../exports/boards/desktop/a2DH.webp))
- `a2DN` API Key / desktop / Live dark / Toasts ([picture](../../exports/boards/desktop/a2DN.webp))

**Live light**

- `c2BP` API Key / desktop / Live light ([picture](../../exports/boards/desktop/c2BP.webp))
- `a2DD` API Key / desktop / Live light / No API key yet ([picture](../../exports/boards/desktop/a2DD.webp))
- `a2DJ` API Key / desktop / Live light / Regenerate API Key? ([picture](../../exports/boards/desktop/a2DJ.webp))

**Analyzer**

- `c2BQ` API Key / desktop / Analyzer ([picture](../../exports/boards/desktop/c2BQ.webp))
- `a2DF` API Key / desktop / Analyzer / Key shown ([picture](../../exports/boards/desktop/a2DF.webp))
- `a2DL` API Key / desktop / Analyzer / Loading ([picture](../../exports/boards/desktop/a2DL.webp))

### Tablet

**Live dark**

- `a514` API Key / tablet / Live dark ([picture](../../exports/boards/tablet/a514.webp))
- `a51X` API Key / tablet / Live dark / Semi-Auto mode ([picture](../../exports/boards/tablet/a51X.webp))
- `a523` API Key / tablet / Live dark / Toasts ([picture](../../exports/boards/tablet/a523.webp))

**Live light**

- `a51P` API Key / tablet / Live light ([picture](../../exports/boards/tablet/a51P.webp))
- `a51T` API Key / tablet / Live light / No API key yet ([picture](../../exports/boards/tablet/a51T.webp))
- `a51Z` API Key / tablet / Live light / Regenerate API Key? ([picture](../../exports/boards/tablet/a51Z.webp))

**Analyzer**

- `a51R` API Key / tablet / Analyzer ([picture](../../exports/boards/tablet/a51R.webp))
- `a51V` API Key / tablet / Analyzer / Key shown ([picture](../../exports/boards/tablet/a51V.webp))
- `a521` API Key / tablet / Analyzer / Loading ([picture](../../exports/boards/tablet/a521.webp))

### Phone

**Live dark**

- `a54T` API Key / phone / Live dark ([picture](../../exports/boards/phone/a54T.webp))
- `a55J` API Key / phone / Live dark / Semi-Auto mode ([picture](../../exports/boards/phone/a55J.webp))
- `a55P` API Key / phone / Live dark / Toasts ([picture](../../exports/boards/phone/a55P.webp))

**Live light**

- `a55B` API Key / phone / Live light ([picture](../../exports/boards/phone/a55B.webp))
- `a55F` API Key / phone / Live light / No API key yet ([picture](../../exports/boards/phone/a55F.webp))
- `a55L` API Key / phone / Live light / Regenerate API Key? ([picture](../../exports/boards/phone/a55L.webp))

**Analyzer**

- `a55D` API Key / phone / Analyzer ([picture](../../exports/boards/phone/a55D.webp))
- `a55H` API Key / phone / Analyzer / Key shown ([picture](../../exports/boards/phone/a55H.webp))
- `a55N` API Key / phone / Analyzer / Loading ([picture](../../exports/boards/phone/a55N.webp))

## Paper components

- Page: CcB4 PageApiKey
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcA9 AccountShell.
- Library parts named on the page components: Ca1I Segmented, Ca29 SectionPanel.
- Family parts: CcAE KeyBar.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 31. Segmented Ca1I: on overlay grounds the selected segment is lighter than its track. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone dialog footers stack below 640, as the app's DialogFooter and AlertDialogFooter do (flex-col-reverse); the boards draw Cancel and the action side by side. Build them stacked.

## Markets

- From the brief: No branch. The key and the order mode apply to every broker.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Leverage is a crypto idea: the page and its rail entry show only for brokers with leverage_config.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`, `api/devices`
- every request, route, query key, store field, toast category, accessible role and name, and test id
- the tests that pin this page, which must pass unchanged: `pages/ApiKey.test.tsx`
