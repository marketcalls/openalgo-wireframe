# /platforms

- Route: `/platforms`
- Page file: `frontend/src/pages/Platforms.tsx`
- Layout: Layout (the app shell)
- Family: chartink-platforms. Brief: [chartink-platforms.md](../../docs/briefs/chartink-platforms.md), section 1.
- Boards: 9 (desktop 3, tablet 3, phone 3)

## Boards

### Desktop

**Live dark**

- `c1ZN` Trading Platforms / desktop / Live dark ([picture](../../exports/boards/desktop/c1ZN.webp))

**Live light**

- `c1ZP` Trading Platforms / desktop / Live light ([picture](../../exports/boards/desktop/c1ZP.webp))

**Analyzer**

- `c1ZQ` Trading Platforms / desktop / Analyzer ([picture](../../exports/boards/desktop/c1ZQ.webp))

### Tablet

**Live dark**

- `b4C8` Trading Platforms / tablet / Live dark ([picture](../../exports/boards/tablet/b4C8.webp))

**Live light**

- `b4CC` Trading Platforms / tablet / Live light ([picture](../../exports/boards/tablet/b4CC.webp))

**Analyzer**

- `b4CE` Trading Platforms / tablet / Analyzer ([picture](../../exports/boards/tablet/b4CE.webp))

### Phone

**Live dark**

- `a4IC` Trading Platforms / phone / Live dark ([picture](../../exports/boards/phone/a4IC.webp))

**Live light**

- `a4IE` Trading Platforms / phone / Live light ([picture](../../exports/boards/phone/a4IE.webp))

**Analyzer**

- `a4IG` Trading Platforms / phone / Analyzer ([picture](../../exports/boards/phone/a4IG.webp))

## Paper components

- Page: Cc9I PagePlatforms
- Shell parts: AppShell Ca39 (Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, UpdateBadge Ca2C; phone: PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34; Top bar style: TopNavBar CaCY). Paper draws it through Cc9B PlatformsShell.
- Family parts: Cc9C PlatformsPageBand, Cc9H PlatformTile.

## Approved departures

Decisions 1 to 4, 9, 12 and 14 apply to every route; see [the README](../README.md).

- 27. Rail Ca25: add a market and capabilities prop. Lands: Paper: library fix pass.

## Build the source

No open follow-up names this route. The general rules in [the README](../README.md) still apply.

## Markets

- From the brief: No branch on the market: the same three tiles for every broker. Under a crypto broker the Chartink tile still shows, and the GoCharting description still says "optimized for Indian markets" (it describes GoCharting; keep it).
- Crypto boards: none.
- Exchange codes are data: show them as sent, in mono tags. The day boundary is IST on Indian brokers and UTC on crypto.
- Glossary: [WORDS-BY-MARKET.md](../../docs/WORDS-BY-MARKET.md).

## Do not change

Look and layout only. Keep these exactly as they are:

- every request, route, query key, store field, toast category, accessible role and name, and test id
