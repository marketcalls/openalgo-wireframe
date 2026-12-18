# OpenAlgo Wireframe

The design for OpenAlgo v3: a complete redesign of the [OpenAlgo](https://github.com/marketcalls/openalgo) web interface, drawn in [Paper](https://paper.design).

> **Status: work in progress.** The design is still being drawn and reviewed. Nothing here is final until the OpenAlgo team says so, and nothing in OpenAlgo itself has changed yet.

## What the redesign is

- **A new skin only.** Every page gets a new look and layout. The behaviour stays exactly as it is today: Socket.IO events, toasts and pop-up alerts, the event system and the APIs.
- **Three looks for every screen:** Live dark, Live light and Analyzer. Analyzer (OpenAlgo's sandbox mode) is visibly different, so nobody mistakes it for live trading.
- **Three devices:** desktop (1440), tablet (1024) and phone (390), drawn as separate groups.
- **Full width everywhere**, with as much as possible above the fold. The `/trading` chart terminal is the centrepiece.
- **Markets:** Indian brokers and crypto exchanges, with the words chosen for each venue (see [docs/WORDS-BY-MARKET.md](docs/WORDS-BY-MARKET.md)). Pages are kept market-neutral, ready for global exchanges.
- **Type:** Mona Sans for words, Geist Mono for figures.
- **Navigation:** a new side rail by default, with the classic top bar available as a choice in Profile > Theme.

## What is in this repository

| Folder | Contents |
| --- | --- |
| [docs/DESIGN-SPEC.md](docs/DESIGN-SPEC.md) | The design specification: principles, colour, type, spacing, modes, layout, navigation, charts, and the rules the designs follow |
| [docs/WORDS-BY-MARKET.md](docs/WORDS-BY-MARKET.md) | Which words each market and venue uses (Indian brokers, crypto exchanges) |
| [docs/briefs/](docs/briefs) | One brief per family of pages: the routes, what each page shows, and what to draw |
| [docs/recon/](docs/recon) | Notes on the current OpenAlgo frontend: pages, components, behaviour that must not change, theme and modes, and the frontend changes merged during the design |
| [paper/](paper) | The Paper files, split into Desktop, Tablet and Phone, with their memory measured |
| [paper/registry/](paper/registry) | The Paper components and boards each family produced, with their props and states |
| [design-system/](design-system) | Palette, theme map, icon sets and placeholder imagery |
| [exports/boards/](exports/boards) | A picture of every board: 3,455 WebP files across desktop, tablet and phone, in all three looks |
| [exports/code/](exports/code) | The code of 420 Paper components, as a reference for sizes, spacing, colours and states |
| [exports/tokens/](exports/tokens) | The design tokens for the three looks as CSS, a Tailwind 4 theme and JSON |
| [implementation/](implementation) | The build guide: which app file each component reskins, one card per route, and the build order |

## Licence

- **Code** (component code, theme map, registries and other code-like files) is licensed under the [GNU AGPL v3.0](LICENSE), the same licence as OpenAlgo.
- **Design documents and pictures** (everything in `docs/`, board pictures and the design-system assets) are licensed under [Creative Commons Attribution 4.0 International](LICENSE-CC-BY-4.0.txt). You may reuse them with credit to OpenAlgo.

Third-party material keeps its own licence:

- Icons from [Lucide](https://lucide.dev), under the ISC licence ([design-system/icons/LICENSE-lucide.txt](design-system/icons/LICENSE-lucide.txt)).
- Fonts: [Mona Sans](https://github.com/github/mona-sans) and [Geist Mono](https://github.com/vercel/geist-font), both under the SIL Open Font License. The fonts are referenced, not included.
- The placeholder images in `design-system/imagery/placeholders` were generated with an AI image model (Nano Banana, via fal) and stand in for visuals not yet drawn.

## Related

- OpenAlgo: https://github.com/marketcalls/openalgo
- Documentation: https://docs.openalgo.in
