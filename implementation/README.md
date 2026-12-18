# Implementation guide: OpenAlgo v3 reskin

This folder tells a builder how to turn the Paper design into code in `openalgo/frontend/src`. It is a reskin: every page gets a new look and layout, and nothing a page does changes.

What is here:

| File | What it holds |
| --- | --- |
| [component-map.md](component-map.md) and [component-map.json](component-map.json) | Every Paper component (503, deduplicated by id) with its kind and the app file it reskins, plus which Paper component covers each of the 38 files in `components/ui` |
| [pages/README.md](pages/README.md) | One row per route in `App.tsx` (120), with its family and board counts per device |
| `pages/<route>.md` | One card per route: boards by device and look, Paper components, approved departures, where to build the source, market notes, and what must not change |

The links assume this folder sits at the root of the openalgo-wireframe repository, beside `docs/`, `exports/` and `design-system/`. Board pictures are linked as `exports/boards/<device>/<artboard id>.webp`; they appear there as the export runs.

## The rule: skin only

A reskin may change colours, token values, type, spacing, radius, the Tailwind classes on an element, the arrangement of regions on a page, which wrapper a page sits in, and the look of toasts, dialogs, tables and cards.

A reskin leaves these exactly as they are. [docs/recon/behaviour-contracts.md](../docs/recon/behaviour-contracts.md) has the detail and the file for each.

- **The socket.** One Socket.IO connection (`hooks/useSocket.ts`), mounted by `SocketProvider` with `AgentEvents` inside it, once per page, in `Layout.tsx` and `FullWidthLayout.tsx`. A new shell mounts the same pair once.
- **Popup alerts.** Every toast goes through `showToast` in `utils/toast.ts` with its category, which `alertStore` switches on or off. The sonner `Toaster` keeps its props in `app/providers.tsx` (the trader's position setting, offset 64). The alert sound stays `/sounds/alert.mp3`. The browser confirm boxes stay (decision 52).
- **The event system.** Pages refresh on Socket.IO events (`useOrderEventRefresh`) and on a Live or Analyze switch (`onModeChange`), and the agent's queries follow the server through `lib/agent/pageEvents.ts`.
- **Live data.** `MarketDataManager`, `MarketDataContext` and the hooks `useMarketData`, `useLivePrice`, `useLiveQuote`, `useMarketStatus`, `useOptionChainLive`, `useOptionChainPolling` and `useWebSocketTester`.
- **Page insights.** Nothing in the code carries that name. The closest is the page visibility handling (`hooks/usePageVisibility.ts`), then the client error reporter (`utils/errorReporter.ts`); the guard below covers both.
- **APIs and stores.** Every module in `api/` and `stores/`, every request, query key and store field, and `AuthSync`.
- **Markup that code reads.** Accessible roles and names, visible copy, test ids, `data-*` attributes, real `table`, `tr` and `td` in the books, native inputs where keyboard shortcuts check for them (`/scalping` above all), and the `/trading` contracts on its card.
- **Navigation.** The same destinations and labels from `config/navigation.ts`, regrouped. The capability filter in `useProfileMenuItems.ts` (Holdings hidden for crypto brokers, Leverage only with `leverage_config`) stays the one place that decides.

Three more rules hold on every page:

- **The three looks come from the theme, never from new behaviour.** Live light is `:root`, Live dark is `.dark` and Analyzer is `.analyzer`, all set on `<html>` by `stores/themeStore.ts` as today. The accent is `data-theme`. A component never reads the mode to choose a colour: it uses tokens, and the Analyzer cues (dashed hairlines, the draft tape, the dotted chart grid) are CSS keyed on `.analyzer` and the chart theme. Keep the exact line `@custom-variant dark (&:is(.dark *, .analyzer *));`.
- **Where the boards and the app differ, the app wins** in the places [recon/followup-results.md](../docs/recon/followup-results.md) names. Each card lists them under "Build the source".
- **Nothing in "Not in the reskin" is built** (decision 52 and decisions 89 to 102). Each needs a behaviour, data or navigation change and waits for the owner. The Jump to field and its command palette are one of these (decision 89): the top bar is built without it.

## Decisions that apply to every route

These come from [recon/owner-decisions.md](../docs/recon/owner-decisions.md). The cards leave them out and list only the decisions that touch their route.

| Decision | What to build |
| --- | --- |
| 1. Self-hosted fonts | Mona Sans and Geist Mono ship inside the app as woff2 files (step 1). |
| 2. Side rail | The rail replaces the top navbar as the default shell, with the same items and routes (step 3). |
| 3. Navigation style | Profile > Theme offers Side rail (default) or Top bar (classic), saved in the browser with the theme (step 3). |
| 4. Accent set | Magenta (default), Violet and Ink. Saved accents map across: violet to Violet; zinc, slate, gray and neutral to Ink; green, blue and orange to Magenta (step 1). |
| 7. Icon fill | Outline icons only, one weight, no fills. |
| 9. Full width | Every page uses the full width; the centred containers go. |
| 12. Missing values | A missing value reads `--` where the source prints 0.00, `---`, `...` or a dash. This is for a value the server did not send; a failed read stays an error, never a zero. |
| 14. Portrait and optional states | Tablet portrait (768) and the optional states have no boards. Portrait follows the same components' breakpoints, and optional states use the source's states with the same parts. |

Two habits come from the follow-up results and apply wherever they fit:

- **Phone dialog footers stack.** Below 640 the app's `DialogFooter` and `AlertDialogFooter` stack the buttons (`flex-col-reverse`). Some boards draw them side by side; build them stacked.
- **Lists inside sheets keep the source markup.** Where a board draws a list inside a phone sheet or a family copy of a dialog, build it on the app's `Dialog`, `Sheet` or dropdown menu, and keep the list's own markup.

Decisions marked "Lands: Paper: library fix pass" or "Lands: Paper: page fix" changed the Paper components or boards after review: build what the fixed board shows. "Lands: Code only" is work for this build that no board shows. "Lands: No change" confirms the board or the source as it is.

## Build order

Five steps, in this order. Each step is one commit (a family may take several, one per route group), and each leaves main working.

### Step 1. Tokens and fonts

Files: `index.css`, `lib/trading/chartTheme.ts`, `lib/trading/comparisonColors.ts`, a new fonts folder, and `stores/themeStore.ts` for the accent set (see the exception under the guard).

1. **Fonts.** Add the Mona Sans variable woff2 (it needs the width axis: the spec uses font-stretch 90% and 112.5%) and Geist Mono woff2 to the frontend, with `@font-face` rules in `index.css` and `font-display: swap`, and the SIL Open Font License text beside the files. The content security policy allows fonts from the app only (`font-src 'self'`, `CSP_FONT_SRC` in `csp.py`), so a font CDN or a Google Fonts link fails silently. Map Tailwind's sans to Mona Sans and mono to Geist Mono.
2. **Tokens.** Take the values from [design-system/palette.json](../design-system/palette.json) and the role names from [design-system/theme-map.js.txt](../design-system/theme-map.js.txt). Write them into the existing top-level `:root {` (Live light), `.dark {` (Live dark) and `.analyzer {` (Analyzer) blocks as `oklch(` values, under the names the app already uses (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--muted`, `--accent`, `--border`, `--input`, `--ring`, `--destructive`, `--radius`, the trading colours and the series): canvas charts and the agent dashboard read those names at runtime, and `dashboardTheme.test.ts` checks them. Add the v3 roles the app lacks (canvas, surface, raised, pressed, overlay, line, line-strong, edge, grid, text-2, text-3, ink, on-ink, accent-soft, warning, info, the soft tones) beside them and expose them through `@theme inline`. Never write `hsl(var(--x))`: the tokens are oklch, and `tokens.test.ts` fails on it. Leave the agent animation rules and the `[data-agent-ui]` icon rule in `index.css` as they are (`agentLook.test.tsx` reads them).
3. **Accents.** The accent swatches become Magenta, Violet and Ink as `data-theme` values; Analyzer keeps its own cyan accent. Violet has no token yet: the Theme tab boards use `#B58CFF` on dark and `#7A3FE0` on light as placeholders.
4. **Chart theme.** `chartTheme.ts` reads the new tokens: engine figures in Geist Mono and words in Mona Sans at the engine's default size 11 (decision 6), the Analyzer dotted grid in the grid token (decision 5), and the comparison series from the series tokens (decision 44).

Check: every page still renders in all three looks, `npm run test:run` passes, and the only files changed are the ones above. Boards: Foundations 02 Colour (`a85`, `a86`, `a87`), 03 Type and numbers (`a88`, `a89`, `a8A`), 04 Space, shape and density (`a8B`, `a8C`, `a8D`), 04 Icons, breakpoints and frame (`a8E`, `a8F`, `a8G`) and 05 Mode identity (`a2H`), pictures under `exports/boards/foundations/`.

### Step 2. The components/ui primitives

Restyle the 38 files in `components/ui` in place to DESIGN-SPEC section 4: variants, sizes (24, 28, 32, 36, and 44 on touch), radius, states. Keep every export, prop, variant name, `data-slot`, `data-variant` and `data-size` attribute and Radix role. [component-map.md](component-map.md) lists the Paper component that covers each file.

- New primitives, only where the map says so: Segmented (Ca1I), with the roles the pages use today. New layout wrappers: PageHeader (Ca2S), KeyValueList (Ca27), FilterBar (Ca31), and SignInFrame (Ca5B) in step 3.
- `collapsible.tsx`, `scroll-area.tsx` and `separator.tsx` have no Paper component: they take the new tokens and nothing else. `resizable.tsx` and `sidebar.tsx` are not used by any page: leave them.
- Toasts are restyled through CSS on sonner's own attributes in `index.css`, so `app/providers.tsx` stays untouched.
- Touch hit areas reach 44 on phone and 36 on tablet with invisible padding where a band keeps a smaller drawn height (decision 15).
- Destructive actions on a page use danger-outline; solid danger is only the final button inside a confirm dialog (decision 18).

Check: `components/ui/button.test.tsx`, `code-boxes.test.tsx` and `page-loader.test.tsx` pass unchanged.

### Step 3. The shell

Files: `components/layout/Layout.tsx`, `Navbar.tsx` (kept as the Top bar style), `Footer.tsx`, `MobileBottomNav.tsx`, `AccountControls.tsx`, `UpdateBadge.tsx`, `config/navigation.ts`, and the Profile Theme tab. DESIGN-SPEC section 5 has the anatomy.

- **Rail.** 56 collapsed (icons with tooltips), 240 expanded (icon and label under group labels), canvas ground, the current item on pressed with a 2 px accent rule at its left edge. Groups: Home, Books, Terminals, Tools, Automate, Data, System, with the existing items and labels. On tablet (768 to 1279) it starts collapsed. It takes the broker's market and capabilities, so crypto hides Holdings and Leverage shows only with `leverage_config` (decision 27), through the same `useProfileMenuItems` filter.
- **Top bar.** 48 high: the page title (the page's h1, else its nav label; decision 17) and breadcrumb at the left; at the right the update badge and the one shared `AccountControls` (broker badge, mode plate, mode switch, theme toggle, profile menu). No Jump to field (decision 89).
- **Status strip.** 28 high at the bottom, mono 12: connection, broker, session count, version and copyright. It replaces `Footer.tsx` and keeps its `contentinfo` landmark and the texts `Footer.test.tsx` reads.
- **Phone, below 768.** A 48 top bar (menu, title, mode plate, avatar) and a 56 bottom bar plus the safe area with Dashboard, Orderbook, Positions, Trading and Menu; Tradebook moves behind Menu (decision 57). Menu opens the full-height sheet with the grouped navigation. Every target is 44.
- **Navigation style.** Profile > Theme > Navigation offers Side rail (default) or Top bar (classic). Store it as `nav: 'rail' | 'top'` in the `openalgo-theme` store and its persisted fields, so it is saved per browser like the mode and accent (decision 3). Unlike the colour controls it stays available in Analyze mode. Phones keep the bottom bar in both styles. The Top bar style is the classic navbar restyled at full width (TopNavBar CaCY): a 48 bar and a 40 title row over the same page body.
- **Page body.** Full width on the surface ground (decision 9), panels on hairlines, 16 padding inside panels on desktop and 12 on tablet and phone.
- **Full-screen pages.** `FullWidthLayout` keeps its frame and guards. `/agent*` and `/historify*` render the rail, top bar and status strip themselves, the way they render the navbar today. `/trading`, `/playground` and `/flow/editor/:id` keep no rail. `/scalping` stays in `Layout` with the rail (decision 11). Sign-in and public pages get SignInFrame or the public header and footer (step 4).

Tests that change in this step, each with its decision as the reason in the commit: `Navbar.test.tsx` pins the centred `container mx-auto` row, which decision 9 removes; `navigation.test.ts` pins four bottom items, which decision 57 makes five; `MobileBottomNav.test.tsx` pins `text-primary` on the current item. Their role, name and `href` assertions stay as they are.

Boards: Foundations 06 Layout and navigation (map `aIS`, `aL7`, `aL8`; frame desktop `aJR`, `aLB`, `aLC`; frame collapsed, tablet and phone `aJS`, `aLD`, `aLE`; templates `aKW`, `aLF`, `aLG` and `aKX`, `aLH`, `aLI`) and the Navigation style boards on the [/dashboard](pages/dashboard.md), [/orderbook](pages/orderbook.md), [/optionchain](pages/optionchain.md) and [/profile](pages/profile.md) cards.

### Step 4. The families

One family at a time, each its own commit or pull request. Start with the pages that carry no live data (public-site, sign-in, account, admin, alerts, logs), then the books (books-a, books-b), data, the tools (options-a, options-b, portfolio-tools, strategy-builder, sandbox), the automation families (python, strategy-module, chartink-platforms, flow, developer, agent), and scalping.

For each route:

1. Open its card in [pages/](pages/README.md) and the family brief it links.
2. Build the layout the boards show, in all three looks and on all three devices, from the primitives and the shell.
3. Apply the approved departures on the card, and build the source where the card says so.
4. Use the market words on the card and in [docs/WORDS-BY-MARKET.md](../docs/WORDS-BY-MARKET.md). A page renders the market it is sent; it keeps no market list of its own.
5. Run the tests the card names. They must pass unchanged, except a test that pins a class the reskin replaces, which changes in the same commit with the reason. Approved copy changes (decisions 83 and 84) update the tests that pin those words in the same commit.

### Step 5. /trading last

The terminal is the showpiece and has the most contracts; build it once everything it shares is done. Its card lists them. In short: no app navbar, one toolbar band with the Dashboard link at the left and the shared `AccountControls` at the right; Dashboard, the mode switch, the theme toggle and the profile menu stay visible at every width outside the scrolling part, and the row fits at 1366; every glyph comes from the chart engine through the generated `chromeIcons.ts` and `drawingToolMetadata.ts` (never edit or format those two files); keep `data-toolbar-pane`, `data-trading-dialog-open` and the keyboard guards; no brand or product names. The three looks come through `chartTheme.ts` and the tokens. The `legendClear` margin of 120 exists only in Paper: the engine keeps its default unless an engine option is added (decision 29).

## One commit per step

- One concern per commit and per pull request, as the repository guide asks: tokens and fonts, primitives, shell, then one family at a time, then `/trading`. Aim for under about 400 changed lines per pull request, not counting tests and generated files; split a large family by route.
- Conventional Commits with a `ui` scope, for example `feat(ui): v3 tokens and self-hosted fonts`. No icons or emoji in messages or descriptions.
- Before each commit, in `frontend/`: `npm run lint`, `npm run test:run`, `npm run build`, the `react-audit` skill (`npm run doctor`), and the skin-only guard below.
- Each pull request shows screenshots of the pages it touches in Live dark, Live light and Analyzer, on desktop, tablet and phone.

## The skin-only guard

Add this script to the frontend (for example `frontend/scripts/check-skin-only.sh`) and run it before each commit and in CI. It fails when the branch changes a file that carries behaviour.

```sh
#!/bin/sh
# Fails when a reskin branch changes a file that carries behaviour.
# Usage: check-skin-only.sh [base]   (default base: origin/main)
# SKIN_ONLY_ALLOW: space-separated paths a reviewed commit may change.
set -eu
base="${1:-origin/main}"
allow="${SKIN_ONLY_ALLOW:-}"

guarded='^frontend/src/(api/|stores/|components/socket/|components/auth/AuthSync\.tsx$|components/agent/AgentEvents\.tsx$|lib/agent/pageEvents\.ts$|lib/MarketDataManager\.ts$|contexts/MarketDataContext\.tsx$|hooks/(useSocket|useOrderEventRefresh|useMarketData|useLivePrice|useLiveQuote|useMarketStatus|useOptionChainLive|useOptionChainPolling|useWebSocketTester|usePageVisibility)\.ts$|utils/(toast|errorReporter)\.ts$|app/providers\.tsx$|lib/trading/(terminal|alertDelivery|alertNotify|chromeIcons|drawingToolMetadata)\.ts$|components/trading/dock/useBlotter\.ts$)'

status=0
for file in $(git diff --name-only "$base"...HEAD); do
  if printf '%s\n' "$file" | grep -Eq "$guarded"; then
    case " $allow " in
      *" $file "*) echo "allowed by review: $file" ;;
      *) echo "skin-only guard: $file carries behaviour and must not change in the reskin"; status=1 ;;
    esac
  fi
done
exit $status
```

Every file in a guarded folder matches, tests included, on purpose: a reskin has no reason to touch them.

**The one exception.** Decisions 3 and 4 need `stores/themeStore.ts`: the `nav` field for the navigation style, the new accent names, and a persisted-state migration that maps the saved accents. That change goes in its own commit, reviewed on its own, run with `SKIN_ONLY_ALLOW=frontend/src/stores/themeStore.ts`. It adds the field and the mapping and nothing else: `setMode` and `setColor` keep working only in Live, the mode toggle and its server calls stay as they are, and the store key stays `openalgo-theme`.

## How to read a card

Each card in [pages/](pages/README.md) has the same sections:

- **Header.** The route, the page file, the layout it renders in, its family and brief section, and its board count per device.
- **Boards.** Grouped by device, then look (Live dark, Live light, Analyzer), each with its artboard id, name and picture. A name reads `<screen> / <device> / <look> / <state>`; boards with a state show that state, and crypto boards say so in the state.
- **Paper components.** The page component, the shell and the library, terminal and family parts the page uses. [component-map.md](component-map.md) gives the app file for each.
- **Approved departures.** The decisions that touch the route, one line each with where it lands, then any "Not in the reskin" items for that route, which are not built.
- **Build the source.** Where the app already does it right and a board does not.
- **Markets.** The family brief's market sentence, the crypto boards, and the words that apply.
- **Do not change.** The live data, socket, alert, store and API code the page uses, found by reading its imports, and the tests that pin it.

A redirect gets a one-line card. Routes with no boards are listed at the end of [pages/README.md](pages/README.md).
