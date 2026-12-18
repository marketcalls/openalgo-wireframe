# /leverage

- Route: `/leverage`
- Page file: `frontend/src/pages/Leverage.tsx`
- Guard: `LeverageRoute` in App.tsx stays as it is.
- Layout: Layout (the app shell)
- Family: account. Brief: [account.md](../../docs/briefs/account.md), section 4.
- Boards: 27 (desktop 9, tablet 9, phone 9)

## Boards

### Desktop

**Live dark**

- `c2C4` Leverage / desktop / Live dark / Crypto broker ([picture](../../exports/boards/desktop/c2C4.webp))
- `a2E5` Leverage / desktop / Live dark / Crypto broker / Changed, not set ([picture](../../exports/boards/desktop/a2E5.webp))
- `a2ED` Leverage / desktop / Live dark / Crypto broker / Saved ([picture](../../exports/boards/desktop/a2ED.webp))

**Live light**

- `c2C5` Leverage / desktop / Live light / Crypto broker ([picture](../../exports/boards/desktop/c2C5.webp))
- `a2E7` Leverage / desktop / Live light / Crypto broker / Menu open ([picture](../../exports/boards/desktop/a2E7.webp))
- `a2EF` Leverage / desktop / Live light / Crypto broker / Read failed ([picture](../../exports/boards/desktop/a2EF.webp))

**Analyzer**

- `c2C6` Leverage / desktop / Analyzer / Crypto broker ([picture](../../exports/boards/desktop/c2C6.webp))
- `a2EH` Leverage / desktop / Analyzer / Crypto broker / Loading ([picture](../../exports/boards/desktop/a2EH.webp))
- `a2EA` Leverage / desktop / Analyzer / Crypto broker / Saving ([picture](../../exports/boards/desktop/a2EA.webp))

### Tablet

**Live dark**

- `a51I` Leverage / tablet / Live dark / Crypto broker ([picture](../../exports/boards/tablet/a51I.webp))
- `a52T` Leverage / tablet / Live dark / Crypto broker / Changed, not set ([picture](../../exports/boards/tablet/a52T.webp))
- `a52Z` Leverage / tablet / Live dark / Crypto broker / Saved ([picture](../../exports/boards/tablet/a52Z.webp))

**Live light**

- `a52P` Leverage / tablet / Live light / Crypto broker ([picture](../../exports/boards/tablet/a52P.webp))
- `a52V` Leverage / tablet / Live light / Crypto broker / Menu open ([picture](../../exports/boards/tablet/a52V.webp))
- `a531` Leverage / tablet / Live light / Crypto broker / Read failed ([picture](../../exports/boards/tablet/a531.webp))

**Analyzer**

- `a52R` Leverage / tablet / Analyzer / Crypto broker ([picture](../../exports/boards/tablet/a52R.webp))
- `a533` Leverage / tablet / Analyzer / Crypto broker / Loading ([picture](../../exports/boards/tablet/a533.webp))
- `a52X` Leverage / tablet / Analyzer / Crypto broker / Saving ([picture](../../exports/boards/tablet/a52X.webp))

### Phone

**Live dark**

- `a553` Leverage / phone / Live dark / Crypto broker ([picture](../../exports/boards/phone/a553.webp))
- `a56F` Leverage / phone / Live dark / Crypto broker / Changed, not set ([picture](../../exports/boards/phone/a56F.webp))
- `a56L` Leverage / phone / Live dark / Crypto broker / Saved ([picture](../../exports/boards/phone/a56L.webp))

**Live light**

- `a56B` Leverage / phone / Live light / Crypto broker ([picture](../../exports/boards/phone/a56B.webp))
- `a56H` Leverage / phone / Live light / Crypto broker / Menu open ([picture](../../exports/boards/phone/a56H.webp))
- `a56N` Leverage / phone / Live light / Crypto broker / Read failed ([picture](../../exports/boards/phone/a56N.webp))

**Analyzer**

- `a56D` Leverage / phone / Analyzer / Crypto broker ([picture](../../exports/boards/phone/a56D.webp))
- `a56P` Leverage / phone / Analyzer / Crypto broker / Loading ([picture](../../exports/boards/phone/a56P.webp))
- `a56J` Leverage / phone / Analyzer / Crypto broker / Saving ([picture](../../exports/boards/phone/a56J.webp))

## Paper components

- Page: CcBA PageLeverage
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through CcA9 AccountShell.
- Library parts named on the page components: Ca1G SelectTrigger, Ca1H Menu.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 22. Avatar letter: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Lands: Paper: library fix pass.
- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.
- 42. Menu Ca1H: add 36 and 44 rows, and a reason line under a disabled item. Lands: Paper: library fix pass.
- 46. A sort control for phone lists: the phone list header gets a "Sort" menu (Menu Ca1H) listing the source's sortable columns, wherever the desktop table sorts. Lands: Paper: library fix pass.

## Build the source

Where the boards and the app differ here, build what the app does:

- Phone dialog footers stack below 640, as the app's DialogFooter and AlertDialogFooter do (flex-col-reverse); the boards draw Cancel and the action side by side. Build them stacked.

## Markets

- From the brief: Crypto only, so the boards are one row labelled "Crypto broker": broker badge `deltaexchange`, Rail current `leverage`. Words per `WORDS-BY-MARKET.md`: "Leverage", "Default Leverage" (Source); values are codes, so "1x" to "50x" are mono, "Default (Broker Setting)" is words in sans.
- Crypto boards: 27 (desktop 9, tablet 9, phone 9).
- Shared words only (glossary rule 2): Qty, Charges, Product, Exchange, Market open.
- Leverage is a crypto idea: the page and its rail entry show only for brokers with leverage_config.
- The two sentences that say "Delta Exchange" (Leverage.tsx:95 and :143) name the logged-in broker, so CoinDCX users read CoinDCX (CoinDCX decision 1 in WORDS-BY-MARKET.md). The boards keep the deltaexchange sample.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- toasts through showToast, with their categories
- API modules: `api/client`
- every request, route, query key, store field, toast category, accessible role and name, and test id
