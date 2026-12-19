# /download

- Route: `/download`
- Page file: `frontend/src/pages/Download.tsx`
- Layout: none (public route)
- Family: public-site. Brief: [public-site.md](../../docs/briefs/public-site.md), section 3.
- Boards: 14 (desktop 5, tablet 5, phone 4)

## Boards

### Desktop

**Live dark**

- `aUY` Download / desktop / Live dark ([picture](../../exports/boards/desktop/aUY.webp))

**Live light**

- `aVQ` Download / desktop / Live light ([picture](../../exports/boards/desktop/aVQ.webp))
- `aWD` Download / desktop / Live light / macOS tab ([picture](../../exports/boards/desktop/aWD.webp))

**Analyzer**

- `aVR` Download / desktop / Analyzer ([picture](../../exports/boards/desktop/aVR.webp))
- `aWE` Download / desktop / Analyzer / Linux tab ([picture](../../exports/boards/desktop/aWE.webp))

### Tablet

**Live dark**

- `a18B` Download / tablet / Live dark ([picture](../../exports/boards/tablet/a18B.webp))

**Live light**

- `a18C` Download / tablet / Live light ([picture](../../exports/boards/tablet/a18C.webp))
- `a19H` Download / tablet / Live light / Linux tab ([picture](../../exports/boards/tablet/a19H.webp))

**Analyzer**

- `a18D` Download / tablet / Analyzer ([picture](../../exports/boards/tablet/a18D.webp))
- `a19I` Download / tablet / Analyzer / Windows tab ([picture](../../exports/boards/tablet/a19I.webp))

### Phone

**Live dark**

- `a190` Download / phone / Live dark ([picture](../../exports/boards/phone/a190.webp))

**Live light**

- `a191` Download / phone / Live light ([picture](../../exports/boards/phone/a191.webp))

**Analyzer**

- `a192` Download / phone / Analyzer ([picture](../../exports/boards/phone/a192.webp))
- `a199` Download / phone / Analyzer / Windows tab ([picture](../../exports/boards/phone/a199.webp))

## Paper components

- Page: Ca5T PageDownload
- Shell: No app shell. The page opens with the public header Home and FAQ use, Download current (decision 110), and ends with PublicFooter Ca5A (decision 109).
- Library parts named on the page components: Ca1J Tabs.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 8. Nano Banana placeholder images: they stay in Paper as placeholders, and the build ships no generated images. Lands: Code only.
- 41. Tabs Ca1J: add size 44, an icon slot and toned counts. Lands: Paper: library fix pass.
- 68. Download page with no header or footer: keep it as the source has it. Changed by decision 109: no header, but the footer. Changed again by decision 110: the header too. Lands: Paper: page fix.
- 73. Broker counts and plugin version in the copy: FAQ: CoinDCX decision 5 already approved adding CoinDCX and the right count; Download: its broker count and the Chrome Plugin version follow the docs; Text only. Lands: Code only.
- 107. Download page: main's layout, one card per app in a centred 896 column, with the latest release of each app (OpenAlgo Desktop 1.0.13 with the Windows 11 on ARM installer, FastScalper 0.1.1, Chrome Plugin 2.0.1, Excel Add-in 1.0.7). Lands: Paper: page fix.
- 109. One footer on every page outside the app frame: the page ends with the footer the home page ends with, version included. Lands: Paper: page fix.
- 110. Download page header: the public header, Download current; the jump links land below it. Lands: Paper: page fix.

## Build the source

Where the boards and the app differ here, build what the app does:

- The macOS tab uses the apple icon, as the source does; the board does not show it yet.

## Markets

- From the brief: Does not handle crypto (0.2). The Chrome Plugin's settings line lists Indian exchanges and products as fixed copy; keep verbatim.
- Crypto boards: none.
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
