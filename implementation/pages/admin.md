# /admin

- Route: `/admin`
- Page file: `frontend/src/pages/admin/AdminIndex.tsx`
- Layout: Layout (the app shell)
- Family: admin. Brief: [admin.md](../../docs/briefs/admin.md), section 1.
- Boards: 15 (desktop 5, tablet 5, phone 5)

## Boards

### Desktop

**Live dark**

- `a2EJ` Admin Dashboard / desktop / Live dark ([picture](../../exports/boards/desktop/a2EJ.webp))
- `a2JM` Admin Dashboard / desktop / Live dark / hover ([picture](../../exports/boards/desktop/a2JM.webp))

**Live light**

- `a2EV` Admin Dashboard / desktop / Live light ([picture](../../exports/boards/desktop/a2EV.webp))
- `a2JO` Admin Dashboard / desktop / Live light / loading ([picture](../../exports/boards/desktop/a2JO.webp))

**Analyzer**

- `a2EW` Admin Dashboard / desktop / Analyzer ([picture](../../exports/boards/desktop/a2EW.webp))

### Tablet

**Live dark**

- `a5B3` Admin Dashboard / tablet / Live dark ([picture](../../exports/boards/tablet/a5B3.webp))
- `a5IS` Admin Dashboard / tablet / Live dark / hover ([picture](../../exports/boards/tablet/a5IS.webp))

**Live light**

- `a5B5` Admin Dashboard / tablet / Live light ([picture](../../exports/boards/tablet/a5B5.webp))
- `a5IU` Admin Dashboard / tablet / Live light / loading ([picture](../../exports/boards/tablet/a5IU.webp))

**Analyzer**

- `a5B7` Admin Dashboard / tablet / Analyzer ([picture](../../exports/boards/tablet/a5B7.webp))

### Phone

**Live dark**

- `a5B9` Admin Dashboard / phone / Live dark ([picture](../../exports/boards/phone/a5B9.webp))
- `a5IW` Admin Dashboard / phone / Live dark / hover ([picture](../../exports/boards/phone/a5IW.webp))

**Live light**

- `a5BB` Admin Dashboard / phone / Live light ([picture](../../exports/boards/phone/a5BB.webp))
- `a5IY` Admin Dashboard / phone / Live light / loading ([picture](../../exports/boards/phone/a5IY.webp))

**Analyzer**

- `a5BD` Admin Dashboard / phone / Analyzer ([picture](../../exports/boards/phone/a5BD.webp))

## Paper components

- Page: CaBL PageAdmin
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcBB AdminShell.
- Library parts named on the page components: Ca29 SectionPanel.
- Family parts: CaBK AdminTile, CcBC AdminBand.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 36. SectionPanel Ca29: the header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone; add a `divide='top'` option; do not truncate the meta line. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch. The hub's words are market-neutral except the Indian specifics in copy: "F&O" (tile 1 and About), the seven Indian codes in About bullet 2 and "Muhurat trading" in bullet 3.
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- API modules: `api/admin`
- every request, route, query key, store field, toast category, accessible role and name, and test id
