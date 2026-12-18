# The Paper files

The design was drawn in one Paper file, "OpenAlgo v3 design system". On 19 Dec 2026 it was split by device into three files, kept in the OpenAlgo Paper workspace in a folder named `openalgo-wireframe`. The Paper files are not public; the board pictures and component code exported into this repository are the public copy.

| File | Holds | Boards on its device pages |
| --- | --- | --- |
| OpenAlgo v3 · Desktop | Foundations, Components, the 7 desktop pages | 1,141 |
| OpenAlgo v3 · Tablet | Foundations, Components, the 7 tablet pages | 1,039 |
| OpenAlgo v3 · Phone | Foundations, Components, the 7 phone pages | 1,055 |

Each file keeps the whole component library, because a Paper component lives in the file that defines it. The pages of the other two devices are left empty and renamed, for example "Tablet · Tools (in the Tablet file)", since pages themselves cannot be removed through Paper's tools. The original single file is kept whole.

Pages in every file: Foundations (40 boards), Components, then Public and sign-in, Home and Books, Terminals, Tools, Automate, Data and System for the file's device. Every screen is drawn in three looks: Live dark, Live light and Analyzer.

## Memory, measured 19 Dec 2026

Paper Desktop holds an open file in one renderer process. Peak and settled memory after the file finished loading:

| File | Peak | Settled |
| --- | --- | --- |
| Original single file | 3.1 to 3.8 GB at load, growing past 4 GB with use | |
| Desktop | 2.3 GB | 2.1 GB |
| Tablet | 2.3 GB | 2.0 GB |
| Phone | 2.2 GB | 2.0 GB |

The three split files cost about the same, so most of the memory is the shared component library rather than the boards. Opening one device file instead of the original saves roughly a third. A file left in a background tab shrinks to a few hundred MB after a while, but not always.

## Registries

[registry/](registry) lists, for each family of pages and each library lane, the Paper components with their props and states and the boards drawn, by artboard id. Artboard ids are the same in the original file and in the split files.
