# Recon: the shared component library

Scope: `frontend/src/components/ui/` (38 files: 35 components, 3 tests), `frontend/components.json`,
`frontend/package.json`, and the shared components outside `ui` (`components/trading`, `socket`,
`auth`, `chart`, `ErrorBoundary.tsx`). Repo root: `openalgo`. All paths
below are relative to `frontend/src/` unless they start with `frontend/` or `/`.

Read-only pass. Nothing in the repo was changed, the app was not run.

## 0. What was read and what was not

- Read in full: all 35 component files in `components/ui/`; `frontend/components.json`;
  `frontend/package.json`; `DESIGN.md` (538 lines); `components/ErrorBoundary.tsx`;
  `components/socket/SocketProvider.tsx`, `useKeepReconnecting.ts`;
  `components/auth/LogoutConfirmDialog.tsx`, `BrokerSwitchConfirm.tsx`;
  `components/chart/ChartGrid.tsx`, `ChartReplayBar.tsx`;
  `components/trading/index.ts`, `PlaceOrderDialog.tsx`, `QuoteHeader.tsx`, `MarketDepthPanel.tsx`,
  `dock/ModifyOrderDialog.tsx`, `dock/cells.tsx`, `dock/PnlStrip.tsx`, `panelShell.tsx`,
  `railStyles.tsx`, `toolbarStyles.tsx`, `TickBox.tsx`, `ConfirmStop.tsx`, `ChartStateOverlay.tsx`,
  `ChartSymbolLink.tsx`; `components/portfolio/SymbolSearchInput.tsx`; `app/providers.tsx`;
  `hooks/use-mobile.ts`; `components/layout/Layout.tsx`.
- Read in part (the render section or the class strings only): `trading/SymbolSearchDialog.tsx`
  (lines 1-120 and 400-619), `trading/Tip.tsx`, `trading/dock/DockShell.tsx`, `dock/OrdersTable.tsx`,
  `dock/PositionsTable.tsx`, `dock/TradesTable.tsx`, `trading/ExecuteBasketDialog.tsx`,
  `trading/QuickEntry.tsx`, `chart/OpenAlgoChart.tsx`, `chart/ChartContextMenu.tsx`,
  `auth/TwoFactorEnforcement.tsx` (render half), `auth/AuthSync.tsx`, `auth/BrokerAuthSignOut.tsx`,
  `utils/toast.ts`, `pages/OrderBook.tsx` (modify dialog only), and `index.css` (lines 1-40,
  108-175, 244-262, 440-500, 590-640, 700-1010 of 1493).
- Only the top comment and the import list were read for the rest of `components/trading`
  (ChartPane, WatchlistPanel, ScriptPanel, AgentPanel, StrategiesPanel, BacktestPanel, AlertsDialog,
  AlertsPanel, DrawingRail, DrawingStyleBar, IndicatorSettingsDialog, IndicatorPickerDialog,
  TimeframeMenu, GttTab, OptionChainPanel, WorkspaceMenu and the others listed in section 4.3).
  Their inner layout is not described here.
- Not read: every `*.test.tsx` except the assertion lines of the three ui tests;
  `chart/menuIcons.tsx`, `chart/useChartReplay.ts`; `components/layout/*` other than `Layout.tsx`
  and two class greps; `docs/design/current-design.md` and `docs/design/ui-audit.md` (they exist;
  DESIGN.md points to them).
- `frontend/node_modules` is not installed in this checkout. Versions come from `package.json`
  ranges and `frontend/package-lock.json`. Tailwind's default values for shadows and type sizes are
  quoted from Tailwind 4's defaults, not read from this checkout; `index.css` has no `--shadow-*`,
  `--text-*` or `--font-*` override in the parts read.
- Import counts are from grep on the import path (`@/components/ui/<name>`), tests excluded unless
  stated. Other counts are grep or a multi-line perl match and are marked approximate where the
  match can miss cases.

## 1. Stack and configuration

`frontend/components.json`: shadcn schema, style `new-york`, `rsc: false`, `tsx: true`, Tailwind
css file `src/index.css`, no Tailwind config file (`config: ""`), `baseColor: neutral`,
`cssVariables: true`, no prefix, icon library `lucide`. Aliases: `@/components`, `@/components/ui`,
`@/lib`, `@/lib/utils`, `@/hooks`. No registries.

Class merging: `cn()` in `lib/utils.ts` is `twMerge(clsx(...))`.

### 1.1 UI-relevant libraries (package.json range, package-lock resolved)

| Area | Package | Range | Locked |
| --- | --- | --- | --- |
| Framework | react, react-dom | ^19.2.8 | 19.2.8 |
| Router | react-router | ^8.5.1 | 8.5.3 |
| CSS | tailwindcss (+ @tailwindcss/vite, @tailwindcss/postcss) | ^4.3.0 | 4.3.0 |
| Animation utilities | tw-animate-css (dev) | ^1.4.0 | 1.4.0 |
| Variants | class-variance-authority | ^0.7.1 | 0.7.1 |
| Class merge | tailwind-merge / clsx | ^3.4.0 / ^2.1.1 | 3.4.0 / 2.1.1 |
| Icons | lucide-react | ^0.563.0 | 0.563.0 |
| Toasts | sonner | ^2.0.7 | 2.0.7 |
| Toast theme hook | next-themes | ^0.4.6 | 0.4.6 |
| Command palette | cmdk | ^1.1.1 | 1.1.1 |
| Radix | react-accordion 1.2.12, react-avatar 1.1.11, react-checkbox 1.3.3, react-collapsible 1.1.12, react-dialog 1.1.15, react-dropdown-menu 2.1.16, react-label 2.1.8, react-popover 1.1.15, react-scroll-area 1.2.10, react-select 2.2.6, react-separator 1.1.8, react-slot 1.2.4, react-switch 1.2.6, react-tabs 1.1.13, react-tooltip 1.2.8 | caret ranges | as listed |
| Resizable panels | react-resizable-panels | ^4.5.1 | 4.5.1 |
| Code editors | @uiw/react-codemirror, @uiw/codemirror-themes | ^4.25.4 | 4.25.12 |
| Editor languages | @codemirror/lang-json, @codemirror/lang-python | ^6.0.2, ^6.2.1 | 6.0.2, 6.2.1 |
| Trading chart engine | openalgo-charts | 2.7.5 (exact) | 2.7.5 |
| Script compiler | openalgo-script | 0.9.0 (exact) | 0.9.0 |
| Analytics charts | plotly.js-dist-min, react-plotly.js | ^3.3.1, ^2.6.0 | 3.3.1, 2.6.0 |
| Flow canvas | @xyflow/react | ^12.3.6 | 12.10.0 |
| Agent views | @openuidev/dashboard-library 1.1.1, @openuidev/react-components 0.0.6, @openuidev/intelligent-ui-library 0.0.6, @openuidev/react-lang 1.3.0 | | as listed |
| Markdown | react-markdown, remark-gfm | ^10.1.0, ^4.0.1 | 10.1.0, 4.0.1 |
| Code highlight | react-syntax-highlighter | ^16.1.0 | 16.1.1 |
| Screenshot | html2canvas-pro | ^1.6.6 | 1.6.6 |
| Server state | @tanstack/react-query (+ devtools) | ^5.90.20 | 5.90.20 |
| Client state | zustand | ^5.0.10 | 5.0.15 |
| Socket | socket.io-client | ^4.8.3 | 4.8.3 |
| HTTP | axios | ^1.20.0 | 1.20.0 |

Not in package.json at all: a table library (no @tanstack/react-table), a form library (no
react-hook-form, no zod), a date picker, a virtual list, `@radix-ui/react-alert-dialog`,
`@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-slider`,
`@radix-ui/react-toggle-group`.

Where the heavy libraries are used (non-test files that import them):

- `openalgo-charts`: 74 files (the `/trading` terminal, `components/chart`, Historify charts,
  strategy builder chart shell).
- `@xyflow/react`: 69 files (`components/flow`, Flow pages).
- Plotly: `lib/Plot2D.tsx`, `lib/Plot3D.tsx`, `lib/plotly-2d.ts`, `lib/plotly-3d.ts`,
  `components/strategy-builder/PayoffChart.tsx`, `components/agent/viz/PlotlyViz.tsx`, and the
  pages OITracker, StrikeProfile, OIProfile, VolSurface, GammaDensity, IVSmile, MaxPain,
  GEXDashboard, OIRange.
- CodeMirror: only the three ui editors (`json-editor`, `log-viewer`, `python-editor`).
- react-syntax-highlighter: `components/agent/CodeArtifact.tsx` only.
- react-markdown: `components/agent/Message.tsx`, `AnswerTable.tsx`, `lib/agent/answerTable.ts`.
- html2canvas-pro: `lib/agent/cardImage.ts`, `pages/PnLTracker.tsx`, `pages/SectorRotation.tsx`.
- react-resizable-panels: `components/ui/resizable.tsx` only, and that file has no importer.

### 1.2 Resolved metrics the classes below stand for

- Radius. `index.css` sets `--radius: 0.5rem` inside `@layer base` (line 28) and again
  `--radius: 0.625rem` in an unlayered `:root` (line 172). The unlayered rule wins, so the live
  value is 10px. `@theme inline` (lines 125-132) derives: `rounded-sm` = 6px, `rounded-md` = 8px,
  `rounded-lg` = 10px, `rounded-xl` = 14px, `rounded-2xl` = 18px. `rounded-xs` (Tailwind default,
  2px) and bare `rounded` (4px) are not overridden. DESIGN.md states `--radius` is 8px with a
  4/6/8/12 scale; the stylesheet as read does not match that.
- Shadows (Tailwind 4 defaults, no override found): `shadow-xs` 0 1px 2px at 5% black;
  `shadow-sm` 0 1px 3px and 0 1px 2px -1px at 10%; `shadow-md` 0 4px 6px -1px and 0 2px 4px -2px
  at 10%; `shadow-lg` 0 10px 15px -3px and 0 4px 6px -4px at 10%.
- Type (Tailwind 4 defaults): `text-xs` 12/16, `text-sm` 14/20, `text-base` 16/24, `text-lg`
  18/28, `text-xl` 20/28, `text-2xl` 24/32. Sans family: no override found, so Tailwind's default
  system sans stack. `frontend/index.html` loads no web font. Mono: `font-mono` default stack, and
  the editors hard-code `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`.
- Focus ring, new-york style: `focus-visible:ring-[3px] ring-ring/50` plus `border-ring` (Button,
  Badge, Input, Select trigger, Tabs trigger, ScrollArea viewport, CodeBoxes). Older style:
  `ring-2 ring-ring ring-offset-2` (Checkbox, Switch, Textarea, Dialog and Sheet close buttons).
  Both styles are live in the same library.
- Dark variant: `@custom-variant dark (&:is(.dark *, .analyzer *))`, so every `dark:` class in the
  components also applies in analyzer mode.
- Breakpoints the ui components use: `sm` 640px (dialog header and footer, sheet width cap, code
  boxes), `md` 768px (input and textarea text size, sidebar). `hooks/use-mobile.ts` defines mobile
  as below 768px.
- Layers: every overlay (dialog overlay and content, sheet, popover, dropdown, select, tooltip) is
  `z-50`. The app navbar is also `sticky top-0 z-50` and the mobile bottom bar `fixed bottom-0 z-50`
  (`components/layout/Navbar.tsx:82`, `MobileBottomNav.tsx:9`). The terminal's hover label `Tip`
  is `z-[100]`; `ChartStateOverlay` is `z-[15]`.
- Trading colour tokens. `--profit`, `--loss`, `--buy`, `--sell` exist only as HSL channel triplets
  in `@layer base` (lines 31-38, 63-66). The `@theme inline` block has no `--color-profit`,
  `--color-loss`, `--color-buy`, `--color-sell`, `--color-success`, `--color-warning`,
  `--color-info` or `--color-destructive-foreground` (grep for those names in `index.css` returns
  nothing). `text-profit` and `text-loss` are used in 0 files. `bg-buy`, `text-buy`, `bg-sell`,
  `text-sell` appear in about 12 to 16 files, all under `components/flow/nodes`; with no mapping in
  `@theme` those utilities have nothing to resolve to. `text-destructive-foreground` is used in 4
  files (for example `auth/LogoutConfirmDialog.tsx:45`) with the same gap.

## 2. The ui components, one by one

Usage = number of non-test files outside `components/ui` that import the file, split into pages
and other components. 495 non-test `.tsx` files exist in `src`, 109 of them under `pages/`.

### 2.1 Summary table

| Component | File | Built on | Variants | Sizes | Usage (pages + components) |
| --- | --- | --- | --- | --- | --- |
| Accordion | accordion.tsx | Radix accordion | none | none | 2 (2 + 0) |
| AlertDialog | alert-dialog.tsx | Radix dialog (not Radix alert-dialog) | none | none | 38 (17 + 21) |
| Alert | alert.tsx | hand-written div + cva | default, destructive, warning | none | 55 (37 + 18) |
| Avatar | avatar.tsx | Radix avatar | none | 32px fixed | 0 |
| Badge | badge.tsx | span or Slot + cva | default, secondary, destructive, outline | none | 79 (60 + 19) |
| Button | button.tsx | button or Slot + cva | default, destructive, outline, secondary, ghost, link | default, sm, lg, icon, icon-sm, icon-lg | 223 (102 + 121), plus alert-dialog and sidebar inside ui |
| Card | card.tsx | hand-written divs | none | none | 93 (91 + 2) |
| Checkbox | checkbox.tsx | Radix checkbox | none | 16px fixed | 24 (14 + 10) |
| CodeBoxes | code-boxes.tsx | hand-written | none | none | 1 (pages/DeviceApprove.tsx) |
| Collapsible | collapsible.tsx | Radix collapsible re-export | none | none | 8 (5 + 3) |
| Command | command.tsx | cmdk | none | dialog form is larger | 17 (14 + 3) |
| Dialog | dialog.tsx | Radix dialog | none | none (width by className) | 49 (22 + 27), plus command inside ui |
| DropdownMenu | dropdown-menu.tsx | Radix dropdown-menu | item: default, destructive; inset | none | 35 (7 + 28) |
| EmptyState | empty-state.tsx | hand-written | none | none | 6 (3 + 3) |
| Input | input.tsx | native input | none | one (36px) | 93 (47 + 46), plus sidebar |
| JsonEditor | json-editor.tsx | CodeMirror + lang-json | light, dark (from theme store) | fills parent | 6 (5 + 1) |
| Label | label.tsx | Radix label | none | none | 75 (42 + 33) |
| LogViewer | log-viewer.tsx | CodeMirror + custom log mode | light, dark | height prop, default 500px | 1 (pages/python-strategy/PythonStrategyLogs.tsx) |
| PageLoader | page-loader.tsx | hand-written | none | full screen | 1 (App.tsx, the Suspense fallback) |
| Popover | popover.tsx | Radix popover | none | 288px default width | 24 (15 + 9) |
| Progress | progress.tsx | hand-written div | colour by value | 16px tall | 7 (6 + 1) |
| PythonEditor | python-editor.tsx | CodeMirror + lang-python | light, dark | height prop, default 100% | 2 (1 + 1) |
| Resizable | resizable.tsx | react-resizable-panels | withHandle | none | 0 |
| ScrollArea | scroll-area.tsx | Radix scroll-area | vertical, horizontal bar | 10px bar | 8 (3 + 5) |
| Select | select.tsx | Radix select | none | trigger: default, sm | 62 (35 + 27) |
| Separator | separator.tsx | Radix separator | horizontal, vertical | 1px | 6 (3 + 3), plus sidebar |
| Sheet | sheet.tsx | Radix dialog | side: right, left, top, bottom | none | 6 (2 + 4), plus sidebar |
| Sidebar | sidebar.tsx | shadcn sidebar block | sidebar, floating, inset; collapsible offcanvas, icon, none | menu button default, sm, lg | 0 |
| Skeleton | skeleton.tsx | div | none | by className | 30 (8 + 22), plus sidebar |
| Toaster | sonner.tsx | sonner | sonner types | none | 1 (app/providers.tsx) |
| Switch | switch.tsx | Radix switch | none | 44 x 24 fixed | 35 (15 + 20) |
| Table | table.tsx | native table | none | none | 35 (30 + 5) |
| Tabs | tabs.tsx | Radix tabs | none | none | 24 (19 + 5) |
| Textarea | textarea.tsx | native textarea | none | min 80px | 15 (7 + 8) |
| Tooltip | tooltip.tsx | Radix tooltip | none | none | 4 (2 + 2), plus sidebar |

Tests in the folder: `button.test.tsx` (asserts `data-variant` and `data-size` attributes, not
classes), `code-boxes.test.tsx` (reads `[data-slot="code-box"]` and `data-active`),
`page-loader.test.tsx` (asserts the wrapper has `min-h-screen flex items-center justify-center`,
that an `.animate-spin` element exists and that the text `Loading...` is present).

Unused today (zero importers): `avatar.tsx`, `resizable.tsx`, `sidebar.tsx`. The app shell is a top
navbar plus a mobile bottom bar (`components/layout/Layout.tsx`), not the sidebar component.

### 2.2 Details

Each entry lists the parts top to bottom and the classes exactly as the file states them.

**Accordion** (`accordion.tsx`)
- Item: `border-b` (a hairline under each item).
- Trigger: full-width row, label left, 16px chevron right; `py-4` (16px top and bottom),
  `font-medium`, underline on hover; chevron rotates 180 degrees when open, 200ms.
- Content: `text-sm`, `pb-4 pt-0`, opens and closes with `animate-accordion-down` and
  `animate-accordion-up` (keyframes expected from tw-animate-css; not verified).
- Used by `pages/Faq.tsx` and `pages/python-strategy/PythonStrategyGuide.tsx`.

**AlertDialog** (`alert-dialog.tsx`)
- Built on `@radix-ui/react-dialog`, the file says so in a comment. Consequence a designer should
  know: it behaves like a normal dialog (closes on outside click and Escape), it has no close X,
  and it carries the alert role only where a caller adds `role="alertdialog"` (8 callers do).
- Overlay: `fixed inset-0 z-50 bg-black/50`, fade in and out.
- Content: centred (`top-[50%] left-[50%]` with translate), `grid gap-4`, `w-full
  max-w-[calc(100%-2rem)]`, `sm:max-w-lg` (512px), `rounded-lg`, `border`, `p-6`, `shadow-lg`,
  `bg-background`, zoom 95 to 100 with fade, `duration-200`.
- Header: column, `gap-2`, `text-center` below 640px, left-aligned from 640px.
- Title `text-lg font-semibold`. Description `text-muted-foreground text-sm`.
- Footer: below 640px a reversed column (`flex-col-reverse gap-2`, so the action sits above
  Cancel); from 640px a right-aligned row.
- Action: the default Button style (`buttonVariants()`), filled primary, 36px. Cancel: the outline
  Button style. A destructive action is only red where the caller adds classes (for example
  `auth/LogoutConfirmDialog.tsx` adds `bg-destructive text-destructive-foreground`).
- 45 `<AlertDialogContent>` instances across pages and components.

**Alert** (`alert.tsx`)
- Box: `relative w-full rounded-lg border p-4`. A leading svg is absolutely placed at `left-4
  top-4` and the text beside it gets `pl-7`.
- Variants: `default` (`bg-background text-foreground`); `destructive` (`border-destructive/50
  text-destructive`, icon in destructive, full `border-destructive` in dark); `warning` (amber
  palette classes: `border-amber-500 bg-amber-50 text-amber-900`, dark `border-amber-600
  bg-amber-950/50 text-amber-200`, icon `amber-600` or `amber-500`).
- Title: `h5`, `mb-1 font-medium leading-none tracking-tight`. Description: `text-sm`, relaxed
  leading on paragraphs.
- Analyzer mode recolours the warning variant through `!important` selectors on those palette
  classes (`index.css` lines 381-395).
- Variant use (single-line grep): destructive 52, warning 15, default 3.

**Avatar** (`avatar.tsx`): 32px circle (`size-8 rounded-full`), fallback `bg-muted` centred. No
importer.

**Badge** (`badge.tsx`)
- Pill: `inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs
  font-medium w-fit whitespace-nowrap gap-1`, icons 12px (`[&>svg]:size-3`). About 22px tall
  (16px line, 2px padding each side, 1px border each side).
- Variants: `default` (`bg-primary text-primary-foreground`, transparent border), `secondary`
  (`bg-secondary`), `destructive` (`bg-destructive text-white`, dark `bg-destructive/60`),
  `outline` (border only, `text-foreground`). Hover styles apply only when rendered as a link.
- `asChild` supported. No size prop.
- Variant use (single-line grep): outline 109, secondary 95, default 11, destructive 10. Pages
  recolour it by className with palette classes in at least 18 files (emerald, amber, green, red,
  purple and so on).

**Button** (`button.tsx`)
- Base: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm
  font-medium transition-all`, icons 16px unless sized, disabled `opacity-50` and no pointer
  events, focus `ring-[3px] ring-ring/50` with `border-ring`, `aria-invalid` shows a destructive
  ring and border.
- Variants: `default` (`bg-primary text-primary-foreground hover:bg-primary/90`); `destructive`
  (`bg-destructive text-white hover:bg-destructive/90`, dark `bg-destructive/60`); `outline`
  (`border bg-background shadow-xs hover:bg-accent`, dark `bg-input/30 border-input`); `secondary`
  (`bg-secondary hover:bg-secondary/80`); `ghost` (`hover:bg-accent`, dark `hover:bg-accent/50`);
  `link` (`text-primary underline-offset-4 hover:underline`).
- Sizes: `default` 36px high, `px-4 py-2` (12px side padding when it holds an icon); `sm` 32px,
  `px-3`, `gap-1.5`; `lg` 40px, `px-6`; `icon` 36 x 36; `icon-sm` 32 x 32; `icon-lg` 40 x 40.
- Emits `data-slot="button"`, `data-variant`, `data-size`. `asChild` supported.
- No `buy` or `sell` variant and no loading state.
- Use, 987 `<Button` tags (perl match, approximate because an arrow function before the prop cuts
  the match): outline about 400, ghost about 270, no variant about 200, destructive about 32,
  secondary about 10, link about 9. Sizes: sm about 457, no size about 346, icon about 125,
  icon-sm 33, lg 3. Heights overridden by className on many buttons: `h-7` about 70, `h-8` about
  62, `h-6` about 29, `h-9` 16. So 28px and 24px buttons are common in practice although the
  component has no such size.

**Card** (`card.tsx`)
- Card: `bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm`.
- Header: grid, `gap-2`, `px-6`; becomes two columns (text, action) when a CardAction is present;
  `pb-6` when the caller adds `border-b`.
- Title: `leading-none font-semibold` with no font size (inherits). Description:
  `text-muted-foreground text-sm`. Action: top right of the header, spans both rows.
- Content: `px-6`. Footer: `flex items-center px-6`, `pt-6` when the caller adds `border-t`.
- Pages override the title size constantly: `CardTitle className="text-base"` 42 times,
  `"text-sm"` 19, `"text-lg"` 17, `"text-2xl"` 8.

**Checkbox** (`checkbox.tsx`): 16 x 16 box, `rounded-sm`, `border border-primary`; checked fills
`bg-primary` with a 16px Check icon in `primary-foreground`; focus `ring-2 ring-ring
ring-offset-2`; disabled `opacity-50`.

**CodeBoxes** (`code-boxes.tsx`)
- A one-time-code field: a centred row of boxes, one character each, with one transparent real
  input laid over the whole row.
- Box: `h-11` (44px), `max-w-10` (40px wide at most), `flex-1`, `rounded-md`, `border
  border-input`, `bg-transparent` (dark `bg-input/30`), `font-mono text-lg font-semibold`,
  `shadow-xs`; the active box shows `border-ring` and a 3px ring. From 640px: `h-12` (48px) and
  `text-xl`.
- Gap between boxes 4px, 8px from 640px. A muted dash sits between groups when `groupSize` is set.
- Used only by `pages/DeviceApprove.tsx`.

**Collapsible** (`collapsible.tsx`): Radix re-export, no styling. Used by
`trading/MarketDepthPanel.tsx`, `agent/Message.tsx`, `agent/CompactionNote.tsx`, and the pages
NewPythonStrategy, admin/DeviceSignIn, Logs, monitoring/SecurityDashboard, ActionCenter.

**Command** (`command.tsx`)
- Root: `bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden
  rounded-md`.
- Input row: 36px high, `border-b`, `px-3`, 16px search icon at 50% opacity, input `text-sm`.
- List: `max-h-[300px]`, scrolls. Empty: `py-6 text-center text-sm`.
- Group: `p-1`; heading `px-2 py-1.5 text-xs font-medium`, muted. Separator: 1px.
- Item: `px-2 py-1.5 text-sm rounded-sm gap-2` (32px row), selected `bg-accent`. Shortcut: right
  aligned `text-xs tracking-widest`, muted.
- CommandDialog: a Dialog with `p-0`; input row 48px, items `py-3`, icons 20px.
- Used as the searchable dropdown inside a Popover on 13 option-tool pages (OITracker,
  StraddleChart, StrikeProfile, OptionChain, CustomStraddle, IVChart, OIProfile, VolSurface,
  GammaDensity, IVSmile, MaxPain, GEXDashboard, OIRange), on
  `pages/chartink/ConfigureChartinkSymbols.tsx`, and in `strategy-builder/SymbolHeader.tsx`,
  `historify/HistorifyChartPane.tsx`, `trading/OptionChainPanel.tsx`.

**Dialog** (`dialog.tsx`)
- Overlay and content exactly as AlertDialog, plus `outline-none`.
- Close button: top right (`top-4 right-4`), 16px X, `rounded-xs`, 70% opacity, full on hover,
  `ring-2` on focus. `showCloseButton` (default true) hides it.
- `container` prop portals the dialog into a given element (used by the fullscreen chart).
- Header and footer as AlertDialog. Title `text-lg leading-none font-semibold`. Description
  `text-muted-foreground text-sm`.
- Phone: width is the viewport minus 32px, header text centred, footer buttons stacked with the
  primary on top.
- Width as used (61 `<DialogContent>` instances): default 512px on 12; `sm:max-w-md` or `max-w-md`
  14; `sm:max-w-xl` or `max-w-xl` 7; `sm:max-w-sm` 6; `max-w-2xl` or `sm:max-w-2xl` 9; explicit
  `sm:max-w-lg` or `max-w-lg` 5; one-off pixel widths 380, 420, 550, 600 and three viewport-based.

**DropdownMenu** (`dropdown-menu.tsx`)
- Content: `bg-popover text-popover-foreground`, `min-w-[8rem]`, `rounded-md border p-1
  shadow-md`, 4px from the trigger, `z-50`, fade, zoom and a slide from the trigger side;
  `container` prop as on Dialog.
- Item: `px-2 py-1.5 text-sm rounded-sm gap-2` (32px row), focus `bg-accent`; `variant
  destructive` turns text and icon destructive with a 10% (dark 20%) destructive fill on focus;
  `inset` indents to 32px; icons 16px, muted.
- Checkbox and radio items: `pl-8 pr-2`, a check (16px) or a filled dot (8px) at the left.
- Label `px-2 py-1.5 text-sm font-medium`. Separator `-mx-1 my-1 h-px`. Shortcut `text-xs
  tracking-widest`, muted, right aligned. Sub trigger has a chevron; sub content uses `shadow-lg`.

**EmptyState** (`empty-state.tsx`): centred column, `py-12`; 48px icon in
`text-muted-foreground/50` with 16px under it; title `text-lg font-medium`; description `text-sm
text-muted-foreground mt-1`; optional action node. The icon prop is required. Used by
`pages/Positions.tsx`, `Holdings.tsx`, `OrderBook.tsx` and three agent components.

**Input** (`input.tsx`): 36px high, `w-full rounded-md border border-input bg-transparent px-3
py-1 shadow-xs`, dark `bg-input/30`; text 16px below 768px and 14px from 768px; placeholder muted;
focus `border-ring` plus 3px `ring-ring/50`; `aria-invalid` destructive border and ring; disabled
50%. One size. Callers shrink it by className (`h-8` in `dock/ModifyOrderDialog.tsx` and
`ExecuteBasketDialog.tsx`).

**JsonEditor** (`json-editor.tsx`)
- CodeMirror with line numbers, wrapping on by default, read-only option, placeholder.
- 12px mono, 20px line height, content padding 12px top and bottom, 12px left and right per line,
  gutter at least 40px wide with a 1px right border, transparent background (the caller supplies
  the frame, usually `rounded-lg border bg-card/50` or `bg-background`).
- Colours are hex literals in the file: keys `#38bdf8`, strings `#34d399`, numbers `#fb923c`,
  booleans `#c084fc`, null `#f87171`, punctuation `#a3a3a3` dark or `#525252` light, text `#e5e5e5`
  dark or `#171717` light, caret `#38bdf8` or `#0284c7`.
- Dark when the theme store's `mode` is dark or `appMode` is analyzer.
- Used by `pages/GoCharting.tsx`, `TradingView.tsx`, `Analyzer.tsx`, `Logs.tsx`, `Playground.tsx`
  and `components/playground/MessageComposer.tsx`.

**Label** (`label.tsx`): `flex items-center gap-2 text-sm leading-none font-medium select-none`,
50% when its peer or group is disabled.

**LogViewer** (`log-viewer.tsx`)
- Read-only CodeMirror in a `rounded-lg overflow-hidden` wrapper, default height 500px, line
  numbers, wrapping, active line highlight, search keymap on.
- Own background: `#f8fafc` light, `#111827` dark. 12px mono, 20px lines, gutter at least 48px.
- Token colours: error words red and bold, warnings amber, success green, info blue, debug grey,
  timestamps cyan (hex pairs per theme in the file).
- Options: `followTail` (stick to bottom), `reverseOrder` (newest first).
- Used only by `pages/python-strategy/PythonStrategyLogs.tsx`.

**PageLoader** (`page-loader.tsx`): full-screen (`min-h-screen`), centred column with 16px gap: a
32px spinning Loader2 icon in `text-primary`, then "Loading..." in `text-sm text-muted-foreground`.
A hidden status region announces it after 100ms. It is the Suspense fallback for every lazy route
(`App.tsx:181`).

**Popover** (`popover.tsx`): `bg-popover text-popover-foreground`, `w-72` (288px), `rounded-md
border p-4 shadow-md`, 4px from the trigger, centred on it, same enter and exit motion as the
dropdown, `container` prop.

**Progress** (`progress.tsx`): track 16px high, full width, `rounded-full bg-secondary`; the fill
is `bg-primary` at 0, `bg-red-500` below 50%, `bg-yellow-500` from 50% to under 80%,
`bg-green-500` from 80%; width animates over 300ms. The colour rule is built in, so every use is a
red, yellow, green meter. Used by MasterContract, ResetPassword, Setup, Profile, Historify,
monitoring/LatencyDashboard and `agent/config/WebSearchPanel.tsx`.

**PythonEditor** (`python-editor.tsx`): CodeMirror, 13px mono, 22px lines, gutter at least 36px,
fold gutter on, tab size 4, 2px caret, transparent background. Syntax colours are hex literals
(keywords `#c084fc`, functions `#38bdf8`, classes `#facc15`, strings `#34d399`, numbers `#fb923c`,
decorators `#f472b6`, built-ins `#22d3ee`, comments grey italic). Used by
`pages/python-strategy/EditPythonStrategy.tsx` (in a `rounded-lg border overflow-hidden` frame) and
`components/agent/automations/KindFields.tsx` (240px high, `rounded-md border border-input`).

**Resizable** (`resizable.tsx`): group, panel and a 1px `bg-border` handle with an optional 12 x
16px grip. No importer.

**ScrollArea** (`scroll-area.tsx`): viewport fills the root; scrollbar 10px wide (or high), 1px
padding, thumb `bg-border rounded-full`. Note `index.css` also styles every native scrollbar
globally (10px, slate thumb at 38% opacity, thin in Firefox).

**Select** (`select.tsx`)
- Trigger: 36px (`default`) or 32px (`sm`), `w-full`, `rounded-md border border-input
  bg-transparent px-3 py-2 text-sm shadow-xs`, dark `bg-input/30` with `bg-input/50` on hover,
  value clamps to one line, a 16px chevron at 50% opacity on the right, placeholder muted, focus
  and invalid as Input.
- Content: `bg-popover`, `min-w-[8rem]`, `rounded-md border shadow-md`, viewport `p-1`, default
  position `item-aligned`; with `position="popper"` it matches the trigger width and sits 4px away.
- Item: `py-1.5 pl-2 pr-8 text-sm rounded-sm` (32px row), focus `bg-accent`, a 16px check at the
  right. Label `px-2 py-1.5 text-xs`, muted. Separator 1px. Scroll buttons: a chevron, `py-1`.

**Separator** (`separator.tsx`): 1px `bg-border` line, horizontal or vertical.

**Sheet** (`sheet.tsx`)
- Overlay `bg-black/50`. Panel: `bg-background`, column with `gap-4`, `shadow-lg`, slides in over
  500ms and out over 300ms.
- `right` and `left`: full height, width 75% of the viewport, capped at 384px from 640px, with a
  border on the inner edge. `top` and `bottom`: full width, height by content, border on the inner
  edge. No corner radius.
- Close X top right as on Dialog (always present).
- Header `p-4`, `gap-1.5`. Footer pinned to the bottom, `p-4`, `gap-2`. Title `font-semibold`
  (no size). Description `text-sm`, muted.
- Used by `layout/Navbar.tsx` (the mobile menu), `pages/Home.tsx`, `pages/Faq.tsx`, and the agent's
  Inbox, MemoryPanel and AutomationsPage. Sides in use: left 4, right 1, default right 1. Widths
  set by callers: `w-80`, `w-72`, or `w-full sm:max-w-md` with `p-0`.

**Sidebar** (`sidebar.tsx`): the stock shadcn sidebar (provider, rail, trigger, inset, header,
footer, groups, menu, sub menu, skeleton). 256px wide, 288px as a mobile sheet, 48px collapsed to
icons; cookie `sidebar_state`; Ctrl or Cmd + B toggles. Menu button 32px (`sm` 28px, `lg` 48px),
`rounded-md p-2 text-sm`, active `bg-sidebar-accent font-medium`. Nothing imports it.

**Skeleton** (`skeleton.tsx`): `bg-accent animate-pulse rounded-md`; size from the caller.

**Toaster** (`sonner.tsx` and `app/providers.tsx`)
- sonner with `className="toaster group"`, `offset="64px"`, lucide icons at 16px for success
  (CircleCheck), info (Info), warning (TriangleAlert), error (OctagonX) and loading (a spinning
  Loader2).
- Normal toast colours come from tokens: background `--popover`, text `--popover-foreground`,
  border `--border`, radius `--radius`.
- Mounted once in `app/providers.tsx` with `richColors`, `closeButton`, and position, visible
  count and duration from `stores/alertStore.ts` (defaults: top-right, 3 toasts, 3000ms; the user
  can change all three). `richColors` means success, error, warning and info toasts use sonner's
  own coloured palettes, not the tokens.
- Theme: the file reads `useTheme()` from next-themes, and no next-themes provider is mounted
  anywhere in `src` (the only `ThemeProvider` in the tree is the agent dashboard library's). With
  no provider the hook yields nothing and the file falls back to `'system'`, so the toast theme
  follows the operating system, not the app's light, dark or analyzer mode.
- Toasts are fired through `utils/toast.ts` (`showToast.success | error | warning | info`, with an
  optional category that the user can mute). 101 files import it; 3 files import `sonner`
  directly.

**Switch** (`switch.tsx`): track 44 x 24 (`h-6 w-11`), `rounded-full`, 2px transparent border,
`bg-primary` on and `bg-input` off; thumb 20px circle `bg-background shadow-lg`, slides 20px; focus
`ring-2` with offset.

**Table** (`table.tsx`)
- Wrapper: `relative w-full overflow-x-auto` (a wide table scrolls sideways inside it).
- Table: `w-full caption-bottom text-sm`.
- Header: every row gets a bottom border. Head cell: 40px high, `px-2`, left aligned,
  `font-medium`, `text-foreground`, no wrap.
- Body row: bottom border (none on the last), `hover:bg-muted/50`, selected `bg-muted`. Cell:
  `p-2`, no wrap, so a single-line row is 36px plus the border.
- Footer: `bg-muted/50 border-t font-medium`. Caption: `mt-4 text-sm`, muted.
- No compact variant, no numeric-cell helper, no sticky header, no sort affordance. Nothing
  changes on a phone except the sideways scroll.

**Tabs** (`tabs.tsx`)
- Root: column, `gap-2`. List: `bg-muted text-muted-foreground inline-flex h-9 w-fit rounded-lg
  p-[3px]` (36px high, hugs its triggers).
- Trigger: fills the list height less 1px (about 29px), `flex-1`, `rounded-md`, transparent 1px
  border, `px-2 py-1 text-sm font-medium`, `gap-1.5`, icons 16px; active: `bg-background` with
  `shadow-sm` in light, `bg-input/30` with a `border-input` edge in dark.
- Content: `flex-1`. No size or orientation variants, no underline style.

**Textarea** (`textarea.tsx`): at least 80px high, `w-full rounded-md border border-input
bg-background px-3 py-2`, text 16px below 768px and 14px from 768px, focus `ring-2 ring-ring
ring-offset-2`. It differs from Input: solid background, no `shadow-xs`, the older focus ring, no
`aria-invalid` styling.

**Tooltip** (`tooltip.tsx`): inverted colours (`bg-foreground text-background`), `rounded-md px-3
py-1.5 text-xs text-balance`, a 10px rotated-square arrow, no delay (`delayDuration = 0`), 0px
offset, fade and zoom in. Imported by only 4 files outside ui (two agent config panels,
`pages/python-strategy/PythonStrategyIndex.tsx`, `pages/SectorRotation.tsx`). 79 files use the
browser's native `title=` attribute instead, and the trading terminal has its own hover label
(`trading/Tip.tsx`, section 4.3).

## 3. What changes on a phone, in one place

- Dialog and AlertDialog: 16px margin each side, centred header text, stacked footer with the
  primary on top (below 640px).
- Sheet: 75% of the viewport wide; from 640px capped at 384px.
- Input and Textarea: 16px text below 768px, 14px from 768px.
- CodeBoxes: 44px boxes with 4px gaps; 48px and 8px from 640px.
- Table: sideways scroll inside its wrapper; no stacked or card form exists.
- Tabs, Select, Popover, DropdownMenu, Badge, Button, Card: no responsive rule of their own.
- Toaster: same position as desktop (user setting, default top-right), 64px offset.
- App shell (outside this scope, noted for context): `components/layout/Layout.tsx` renders the
  navbar, a `container mx-auto px-4 py-6` main with `pb-24` on phones, the footer from 768px only,
  and `MobileBottomNav` (64px bar, fixed to the bottom) below 768px.

## 4. Shared components outside `components/ui` that a redesign must restyle

### 4.1 Order placement and modify dialogs

**PlaceOrderDialog** `components/trading/PlaceOrderDialog.tsx` (657 lines). Used by
`pages/OptionChain.tsx`, `pages/Holdings.tsx` (both through the `components/trading` barrel),
`components/trading/OptionChainPanel.tsx` and `components/trading/ChartPane.tsx`. A Dialog at
`sm:max-w-[420px]`. Top to bottom:

1. Title row: "Place Order -", then BUY or SELL in `text-green-500` or `text-red-500`, then the
   symbol in small muted text, truncated.
2. QuoteHeader (4.2).
3. MarketDepthPanel, collapsed by default (4.2).
4. Action: label "Action" (12px), then two equal-width buttons BUY and SELL side by side. The
   selected one is the default Button recoloured by className (`bg-green-600 hover:bg-green-700`
   or `bg-red-600 hover:bg-red-700`); the other is outline.
5. Quantity: label left; on derivative segments a two-button Lots / Shares toggle right, built
   from raw buttons (`px-2 py-0.5 text-[10px] rounded`, selected `bg-primary`). Number Input.
   Under it, on derivatives, "Lot size: N" left and "Total qty: N" right in 10px muted text.
6. Exchange: a Select with NSE and BSE, shown for cash equity only.
7. Two columns: Price Type Select (Market, Limit, SL-M, SL-L) and Product Select (NRML and MIS, or
   CNC and MIS).
8. Price (Limit and SL-L only): a small outline minus button, a centred number Input, a small
   outline plus button, then "Tick size: N" in 10px muted text.
9. Trigger Price (SL-M and SL-L only): the same minus, input, plus row.
10. Footer: Cancel (outline) and "Place BUY Order" or "Place SELL Order" (green or red by
    className; "Placing..." while sending).

Sections are spaced `space-y-4`, label to control `space-y-2`. Nothing in it changes on a phone
beyond the Dialog's own rules.

**ModifyOrderDialog (terminal dock)** `components/trading/dock/ModifyOrderDialog.tsx` (161 lines).
Used by `components/trading/dock/TradingDock.tsx` only. A Dialog at `sm:max-w-[380px]`: title
"Modify order" with a BUY (default Badge) or SELL (destructive Badge) badge; description line
"SYMBOL on EXCHANGE, TYPE PRODUCT, id ..." with the id in mono; a form of rows laid out as a 96px
label column and a field column (Quantity, then Price and or Trigger depending on order type),
inputs 32px high, right aligned, tabular; footer "Keep as is" (outline) and "Modify".

**Modify Order dialog (order book page)** is hand-built inside `pages/OrderBook.tsx` (line 852
on), not shared: Dialog at `sm:max-w-[550px]`; title with a BUY or SELL Badge (BUY forced to
`bg-green-500`); a bordered info box (symbol and exchange left, Order ID right, then Type, Product
and Qty chips); a "Market Data" box on `bg-muted/50` with a 4-column grid of LTP, Bid, Ask, Prev
Close, Open, High, Low, Volume; then label-left form rows in a 4-column grid. Two modify dialogs
with different layouts exist for the same job.

**ExecuteBasketDialog** `components/trading/ExecuteBasketDialog.tsx` (528 lines; class strings
read only). Used by `pages/StrategyBuilder.tsx`. Dialog at `max-w-2xl`: title with a Send icon;
a description row of Strategy and Exchange chips (bordered mono chips); a bordered panel with two
labelled 36px segmented controls; a bordered table with a header row and a 4-column grid (Use
checkbox 32px, leg, Lots 72px, Price 104px), each leg row holding side and type chips, the symbol
in mono, a result line with a check or cross icon, and two 32px right-aligned inputs; the list
scrolls at 40% of viewport height; footer with a summary left and Cancel plus an Execute button
right.

**GttTab** `components/trading/GttTab.tsx` (674 lines; not read beyond imports). Used by
`pages/OrderBook.tsx`. Imports Card, Table, Dialog, AlertDialog, Badge, Button, Input, Label.

**Confirm dialogs.** `components/auth/LogoutConfirmDialog.tsx` (AlertDialog titled "Confirm
Logout", a bulleted list, Cancel and a red "Yes, Logout"; used by `layout/AccountControls.tsx`,
`auth/BrokerAuthSignOut.tsx`, `pages/Playground.tsx`, `pages/Historify.tsx`,
`pages/flow/FlowEditor.tsx`). `components/auth/BrokerSwitchConfirm.tsx` (AlertDialog with a yellow
warning triangle in the title, two paragraphs, Cancel and a default-style confirm; used by
`pages/BrokerSelect.tsx`, `pages/BrokerConfig.tsx`). `components/trading/dock/PnlStrip.tsx` holds
"Cancel all open orders?" and "Close all positions?" AlertDialogs. `components/trading/
ConfirmStop.tsx` is an inline, hand-built alert box (not the ui AlertDialog): destructive-tinted
bordered box, 11px text, a mono list of positions, three 28px raw buttons (Close and stop, Pause
instead, Cancel).

### 4.2 Quote and depth panels

**QuoteHeader** `components/trading/QuoteHeader.tsx` (120 lines). Used only inside
PlaceOrderDialog. A `p-3 bg-muted/30 rounded-lg` box with two rows:

1. Exchange badge left (a Badge shrunk to 10px text and recoloured per exchange with palette
   classes: NFO purple, BFO amber, NSE blue, BSE pink, MCX orange, CDS cyan, BCD rose, other
   grey); right, the LTP in `text-xl font-bold` and the signed change with percent in green or
   red `text-sm font-medium`.
2. Under a hairline: "Bid:" price in emerald mono with "xSIZE" in muted 12px on the left, a bar
   character in the middle, "Ask:" price in rose mono with size on the right.

Loading state: the same box pulsing with two grey bars.

**MarketDepthPanel** `components/trading/MarketDepthPanel.tsx` (162 lines). Used only inside
PlaceOrderDialog. A Collapsible:

- Trigger: full-width row on `bg-muted/20`, "Show Market Depth" or "Hide Market Depth" left, the
  text `[+]` or `[-]` right.
- Open: a bordered, rounded table of two equal columns. Header row "Bids" (emerald) and "Asks"
  (rose) on `bg-muted/30`. Up to 5 rows per side; each row is price (mono 12px, emerald or rose)
  left and quantity (mono 12px muted) right, over a horizontal gradient bar whose width is the
  level's share of the largest quantity (bids grow from the left, asks from the right). Footer row
  with "Total" and the summed quantity per side. Empty: "No depth data available".

Other depth and quote displays exist and were not read: `components/agent/viz/snapshot/
DepthCard.tsx`, `components/agent/viz/LiveQuotesCard.tsx`, `InstrumentCard.tsx`, and the depth
section of `pages/WebSocketTest.tsx`.

### 4.3 The charting terminal's own kit (`components/trading`, about 60 component files)

These are imported almost only by `pages/Trading.tsx` and each other. They do not use the ui
Button, Tabs, Table or Tooltip for their chrome; they have a parallel vocabulary:

- `toolbarStyles.tsx`: class strings for the toolbar row. `TB_BTN`: 28px high, `rounded-md px-1.5
  text-[13px] font-medium`, text at 80% foreground, `hover:bg-accent`, focus `ring-2`, disabled
  35%. `TB_ICON`: 28px square. `TB_ON`: `bg-primary/15 text-primary`. Labels hide below 1536px
  (`TB_LABEL_2XL`) or below 1800px (`TB_LABEL_WIDE`). `TB_COUNT`: a 10px count chip on
  `bg-primary/15`. `ToolbarDivider`: an 18px hairline. `MenuChevron`: a 10px caret.
- `railStyles.tsx` plus `.oa-rail` in `index.css` (lines 909 on): both edge rails. Rail 42px wide
  on the band colour; buttons 32 x 30, 6px radius, transparent border, muted glyph; hover a 6%
  (dark 9%) foreground wash; selected `--oa-rail-on-bg` (primary at 10%, dark 13%, analyzer 20%
  plus a 45% primary border) with the glyph in primary; focus a 2px primary outline; glyph box
  20px (right rail glyphs 16px); a 5px dot at the top right for a held tool.
- `.oa-terminal-band` (`index.css` line 903): the header band colour, the background mixed 2.5%
  (dark 4.5%) toward the foreground.
- `panelShell.tsx`: the frame of every right-hand panel. An `aside` with a left border, default
  340px wide, draggable between 260 and 520px from a 4px handle on its inner edge (primary tint on
  hover and drag), width saved per panel. `PANEL_HEADER`: 40px band, bottom hairline, `px-2`,
  `gap-1.5`.
- `Tip.tsx`: the terminal's hover label, portalled, `z-[100]`, `max-w-[260px] rounded-md border
  bg-popover px-2 py-1 text-[12px] shadow-md`; title in medium weight, shortcut in mono 11px
  muted, an optional 11px muted second line; appears after 350ms, at once when moving along a row.
- `TickBox.tsx`: the terminal's checkbox, a native input drawn as a 16px box with `rounded-[4px]
  border border-border bg-background`, checked `bg-primary` with an inline svg tick. A second
  checkbox beside the ui Checkbox.
- `dock/DockShell.tsx`: the band under the charts. Collapsed it is a 28px strip of tabs; open it
  is a panel (default 240px, 120px minimum, 60% of the viewport at most) with a 36px header row:
  tabs left (24px buttons, 12px medium text, a count pill; selected `bg-accent` with a 2px primary
  underline drawn as an inset shadow), the P&L strip right, a collapse button far right, and a
  4px resize handle on the top edge.
- `dock/cells.tsx`: shared table metrics for the dock. Header cell 28px high, sticky, 11px
  uppercase medium muted; cell `px-2 py-1 text-[12px]`; numeric cells right aligned and tabular;
  row hover `bg-accent/50`; the charted row `bg-accent` with a 2px primary rule on the left;
  signed figures emerald or rose (palette classes); `StatusBadge` (pill, 10px text, tones working
  in primary, done in emerald, failed in rose, off in muted).
- Dock tables (headers read): Orders has 11 columns (Time, Symbol, Exch, Side, Type, Product, Qty,
  Price, Trigger, Status, actions with Modify and Cancel 24px ghost buttons); Positions has 8
  (Symbol, Exch, Product, Net qty, Avg, LTP, P&L, actions); Trades has 8 (Time, Symbol, Exch,
  Side, Product, Qty, Avg price, Value).
- `dock/PnlStrip.tsx`: "Open (n)" and "Realised" figures in 12px, a tiny "Live" secondary Badge
  (16px high, 9px text), and two 24px outline buttons, "Cancel all" and "Close all" (rose text).
- `ChartStateOverlay.tsx`: a small centred card over a chart (`rounded-lg border bg-popover/95
  shadow-lg backdrop-blur`), three bouncing dots while loading, or a title, a line and two small
  bordered buttons (Try again, Dismiss).
- `QuickEntry.tsx`: a 240px floating box (`rounded-lg border bg-popover p-3 shadow-xl`) with a
  12px label and a 32px input.
- `SymbolSearchDialog.tsx` (4.4), and the settings dialogs, menus and panels whose bodies were not
  read: AlertsDialog, AlertsPanel, AgentPanel, BacktestPanel, BacktestResultTabs, BacktestChart,
  BoxChartSettingsDialog, ChartDataDialog, ChartPane (2337 lines), ChartSettingsDialog,
  ChartBottomBar, ChartToolbar, ComparisonMenu, DataWindowPanel, DrawingLevelsEditor, DrawingRail,
  DrawingStyleBar, DrawingTextDialog, GridDividers, IndicatorPickerDialog, IndicatorSettingsDialog,
  IndicatorTemplates, InstrumentPicker, ObjectsPanel, OptionChainPanel, PlotStyleRow,
  PriceScaleMenu, RightRail, ScriptPanel, StrategiesPanel, StrategyBooks, StrategyInputs,
  TimeframeMenu, WatchlistPanel, WorkspaceGrid, WorkspaceMenu, WorkspaceReplayBar, and
  `dock/TradingDock.tsx`.

Hand-built `role="dialog"` or `role="alertdialog"` surfaces (plain elements, not the ui Dialog)
exist in 8 files, all in `components/trading`: ConfirmStop, ScriptPanel, IndicatorTemplates,
BoxChartSettingsDialog, WorkspaceMenu, ChartDataDialog, QuickEntry and ChartPane (two). Separately,
8 callers of the ui AlertDialog pass `role="alertdialog"` themselves, because the component is
built on the plain Dialog primitive: `pages/ApiKey.tsx`, `pages/StrategyBuilder.tsx`,
`pages/ConnectedDevices.tsx` (two) and five agent components. The other AlertDialog callers do not.

Trading components used outside the terminal: `ChartSymbolLink.tsx` (a symbol link with a 14px
candlestick icon; used by `pages/Positions.tsx`, `TradeBook.tsx`, `OrderBook.tsx`),
`IndicatorPickerDialog.tsx` and `TimeframeMenu.tsx` (used by
`components/historify/HistorifyChartPane.tsx`; the picker also by
`components/strategy-builder/StrategyChartShell.tsx`), `PlaceOrderDialog`, `ExecuteBasketDialog`
and `GttTab` as listed above.

### 4.4 Symbol search (five separate implementations)

1. `components/trading/SymbolSearchDialog.tsx` (619 lines), used by ChartPane, WatchlistPanel and
   ComparisonMenu. A Dialog at `sm:max-w-2xl`, at most 80% of viewport height, no padding. Top to
   bottom: a 20px title; a search row between two hairlines (16px search icon, a borderless 16px
   input, and in symbol mode six 24px operator keys: divide, subtract, add, multiply, power,
   reciprocal); a wrapping row of segment chips (ALL, Index, Cash, F&O, Currency, Commodity,
   Crypto, limited to what the broker supports; pills `px-3 py-1 text-xs`, selected `bg-primary`);
   a 3-column header in 10px uppercase (Symbol, Description, Exchange right aligned); a scrolling
   result list of 3-column rows (symbol in medium 14px, description muted with the match
   highlighted, then a 10px uppercase type tag and the exchange), the selected row on `bg-accent`;
   a centred 12px hint footer above a hairline. Empty states: "Type to search symbols",
   "Searching...", "No matching symbols".
2. `components/portfolio/SymbolSearchInput.tsx` (121 lines): a ui Input with a hand-built dropdown
   under it (`rounded-md border bg-popover shadow-lg`, 256px max height), rows of symbol, name and
   a 10px exchange tag.
3. `components/sector-rotation/InstrumentSearch.tsx` (178 lines; class strings only): an exchange
   Select (144px) beside a search input with a spinner, and a hand-built dropdown of two-line rows
   with a filled exchange chip and a plus icon or "On map".
4. `components/strategy-builder/SymbolHeader.tsx` (288 lines; not read beyond imports): uses the
   Command component.
5. Popover plus Command built inline on 13 option-tool pages (listed under Command, 2.2), and
   `pages/Search.tsx` as a page of its own. Not read in this pass.

### 4.5 Socket status indicators

`components/socket/SocketProvider.tsx` and `useKeepReconnecting.ts` draw nothing: the provider
exposes the one Socket.IO connection and an alert sound; the hook restarts reconnection for
`pages/ActionCenter.tsx`. Behaviour only, nothing to restyle. `SocketProvider` is mounted by
`components/layout/Layout.tsx` and `FullWidthLayout.tsx`.

There is no shared connection-status component. Each page draws its own:

- `pages/Positions.tsx` (line 646) and `pages/Holdings.tsx` (line 239): an outline Badge
  recoloured emerald with a pulsing 12px Radio icon and "Live", or amber with a Pause icon and
  "Paused".
- `pages/OptionChain.tsx` (line 1063): a 16px Wifi (green) or WifiOff (muted) icon beside a Badge
  reading "Streaming N symbols" (default), "Polling" (secondary), "Paused" or "Disconnected"
  (destructive).
- `pages/StrategyPortfolio.tsx` (line 455) and `components/strategy-builder/PnLTab.tsx` (line
  205): hand-built pills in 10px bold uppercase, "Live" with a pinging emerald dot, "Paused"
  amber, "Polling" sky, "Connecting" muted.
- `pages/Scalping.tsx` (line 1048): a Badge reading Live, Connecting, Disconnected or "Polling
  (REST)", plus a full-width red-tinted banner while the feed is down.
- `pages/WebSocketTest.tsx`, `pages/Arbitrage.tsx`, `components/playground/ConnectionPanel.tsx`:
  their own badges and icons (not read in detail).
- `components/trading/dock/PnlStrip.tsx`: the tiny "Live" Badge.

### 4.6 Page loader, error boundary, auth pieces

- `components/ui/page-loader.tsx`: section 2.2.
- `components/auth/AuthSync.tsx` (126 lines): while the session syncs it shows a full-screen
  centred 32px CSS spinner (`animate-spin rounded-full h-8 w-8 border-b-2 border-primary`), a
  different spinner from PageLoader's icon. Mounted in `App.tsx`; also referenced by
  `layout/Layout.tsx`, `pages/SamcoAuth.tsx`, `pages/BrokerTOTP.tsx`.
- `components/ErrorBoundary.tsx` (99 lines): mounted in `main.tsx` around the app and again in
  `pages/agent/AgentConfig.tsx`. Fallback is a full-screen centred block, 448px wide at most:
  "Something went wrong" (`text-xl font-semibold`), the error message (14px muted), a 12px line
  with a link to `/admin/diagnostics`, and a "Reload" button written as a raw button with the
  default Button's classes copied in. A second state, "Loading new version..." with a 12px line,
  shows while it reloads after a stale build.
- `components/auth/TwoFactorEnforcement.tsx` (253 lines): a Card on `pages/Profile.tsx`. Title with
  a 20px shield icon; a bordered row with a label, help text and a Switch; a bordered group of
  per-purpose rows each with a Switch and a "Select all" text link; when changed, an amber-tinted
  box with a centred mono 6-digit Input and Save and Cancel buttons; a last-verified line.
- `components/auth/BrokerAuthSignOut.tsx` (78 lines): a small muted text link with a 12px LogOut
  icon, on `pages/BrokerSelect.tsx` and `pages/BrokerTOTP.tsx`.

### 4.7 Code boxes, log viewer, editors

All live in `components/ui` and are described in 2.2: `code-boxes.tsx` (DeviceApprove),
`log-viewer.tsx` (PythonStrategyLogs), `json-editor.tsx` (GoCharting, TradingView, Analyzer, Logs,
Playground, playground MessageComposer), `python-editor.tsx` (EditPythonStrategy, agent
automations). The three editors carry their own hex palettes inside the files and pick dark when
the theme store says dark or analyzer; a new theme has to be written into each file, the tokens do
not reach them. `components/agent/CodeArtifact.tsx` is a fourth code surface on
react-syntax-highlighter (not read).

### 4.8 Chart wrappers (`components/chart`)

- `OpenAlgoChart.tsx` (516 lines; header and class lines read): the read-only chart, a `relative
  min-h-0 flex-1 overflow-hidden` box holding the engine's canvas; colours come from
  `lib/trading/chartTheme.ts`. Used by `pages/HistorifyCharts.tsx`,
  `components/historify/HistorifyChartPane.tsx`, `components/strategy-builder/
  StrategyChartShell.tsx`.
- `ChartGrid.tsx` (99 lines): a CSS grid of panes with 4px gaps and 4px padding, and
  `ChartLayoutPicker`, a 36px ghost icon button opening a 224px dropdown of square preview tiles,
  4 per row, the current one outlined in primary. Used by `pages/HistorifyCharts.tsx`.
- `ChartReplayBar.tsx` (119 lines): a 36px strip under a chart on `bg-card/80` with a top
  hairline: previous, play or pause, next (28px ghost icon buttons), a native range slider, an
  "n / total" counter, a native speed select (28px), an exit button. A "Pick a starting bar"
  variant shows a primary label, a muted hint and Cancel. Used by HistorifyChartPane.
- `ChartContextMenu.tsx` (224 lines; class lines only): a hand-built `fixed z-50 w-56 rounded-md
  border bg-popover p-1 shadow-lg` menu of raw button rows with a hand-built submenu. Used by
  HistorifyChartPane and StrategyChartShell.
- `menuIcons.tsx`, `useChartReplay.ts`: not read.

## 5. Icons

- Library: `lucide-react` 0.563.0, imported by 289 non-test files; about 227 distinct icon names.
- No shared icon wrapper. Stroke width is lucide's default except where a file sets it; overrides
  seen: 1.5 (24 times), 2 (10), 1.8 (7), 1, 1.6, 3, 1.75 (2), 1.25, 2.5, 5.
- Sizes as written on icons (top counts): `h-4 w-4` 583, `h-3.5 w-3.5` 186, `h-3 w-3` 179, `h-5
  w-5` 105, `h-8 w-8` 87, `h-6 w-6` 55, `size-4` 33, `h-7 w-7` 26, `h-12 w-12` 10. So 12, 14, 16,
  20, 24, 28, 32 and 48px are all in use.
- The trading terminal uses the chart engine's own glyph set through `ChromeIcon`
  (`lib/trading/glyphs`), 13 files; lucide remains there for a few glyphs the engine lacks.
- 25 files draw inline `<svg>` by hand.

## 6. Against DESIGN.md, Components section

### 6.1 Named "to build" (none exists in `components/ui` today)

| DESIGN.md name | What it should be | What pages do today |
| --- | --- | --- |
| ErrorState | cause, next action, Retry | no component named ErrorState anywhere; errors are toasts or ad hoc Alert blocks |
| PageHeader | h1 at 24px, one-line description, actions right | 95 files write their own `h1`; the class string varies (`text-2xl font-bold tracking-tight` 20 times, `text-2xl font-bold flex items-center gap-2` 20, `text-2xl font-bold` 19, `text-3xl font-bold` 7, `text-3xl font-bold tracking-tight` 6, others). The only thing named PageHeader is local to `components/agent/bot-panel` |
| StatTile | 12px label, 24px tabular figure, signed change | `text-2xl font-bold` appears 126 times in 67 files; local `StatCard` in WebSocketTest, GammaDensity, WebSocketOrder and `MetricCard` in HealthMonitor |
| Money, Price, Pnl | one formatter for every figure | no such components; `toFixed(` or `toLocaleString(` in 94 files; local `Pnl` helpers in strategy-builder/PnLTab, agent AccountCards, dock/PnlStrip, StrategyPortfolio |

### 6.2 Variants and specs DESIGN.md states that the code does not have

| Component | DESIGN.md | Code today |
| --- | --- | --- |
| Button | variants `buy`, `sell`; a loading state with a 16px spinner | neither exists; buy and sell buttons are the default variant recoloured by className (`bg-green-600 hover:bg-green-700` in 9 files, red in 2) |
| Button focus | ring at full opacity | 3px ring at 50% (`ring-ring/50`) |
| Badge | adds `profit`, `loss`, `buy`, `sell`, `warning`, `success` | only default, secondary, destructive, outline; coloured states are palette classes on an outline Badge |
| Card | `rounded-lg`, no shadow, title `text-lg` 600 | `rounded-xl`, `shadow-sm`, title has no size |
| Table | `default` 36px and `compact` 32px rows; numeric cells right aligned and tabular; header 12px 500 muted; sticky header | one style; head 40px, 14px, `text-foreground`; no numeric or sticky support. The dock has its own compact table kit in `trading/dock/cells.tsx` |
| Input, Textarea, Select | 36px with a 32px `sm`; same edge, ring and invalid state | Select trigger has `sm`; Input has one size; Textarea uses a different focus ring, a solid background, no shadow and no invalid state |
| Checkbox | `input` edge | `border-primary` edge; a second checkbox (`trading/TickBox.tsx`) uses `border-border` |
| Tabs | trigger 32px | list 36px, trigger about 29px |
| Dialog | `rounded-xl` | `rounded-lg` |
| AlertDialog | destructive action on the right, cancel focused first | built on the plain Dialog primitive; action is the default filled button unless the caller recolours it |
| Popover, DropdownMenu, Select content | `rounded-lg` | `rounded-md` (dropdown sub content uses `shadow-lg`, not `shadow-md`) |
| Tooltip | `popover` colours | inverted `bg-foreground text-background` with an arrow |
| Alert | `default`, `destructive`, `warning`, `info`, `success`, from tokens | default, destructive, warning; warning is amber palette classes |
| Skeleton | `muted` | `bg-accent` |
| EmptyState | icon optional, 24px icons in empty states | icon required, 48px |
| Icons | one stroke of 1.75 set once on an icon component; sizes 16, 20, 24 | no icon component; see section 5 |
| Radius scale | `--radius` 8px giving 4, 6, 8, 12 | live `--radius` 10px giving 6, 8, 10, 14 |
| Overlay layer | overlays at z 40, dialogs at 50 | overlays and content both `z-50`, as are the navbar and bottom bar |
| Trading tokens | `text-profit`, `bg-buy` and so on generated from tokens | not mapped in `@theme` (section 1.2) |
| component.raw | no hand-styled `<button>` outside ui | 378 raw `<button` tags in 109 non-ui files (25 of them pages) |

### 6.3 Pieces pages and panels hand-roll repeatedly, with no ui component

- Page header (title, description, right-aligned actions): 95 files.
- Stat or KPI tile: 67 files.
- Spinner: three kinds in use. A CSS ring (`border-b-2 ... animate-spin`) in 28 files, the Loader2
  icon in 50 files, a spinning RefreshCw in 24 files.
- Connection or live status pill: at least 9 places (4.5).
- Buy and sell buttons, side badges, exchange badges, order status badges: palette classes on
  Button or Badge (18 files recolour Badge on one line; `QuoteHeader` and `dock/cells` each carry
  their own colour map; `index.css` also has `.badge-buy` and `.badge-sell`).
- Profit and loss text colour: `text-green-*`, `text-red-*`, `text-emerald-*` or `text-rose-*` in
  115 files; coloured backgrounds from the palette in 122 files.
- Segmented control or toggle group: the Lots / Shares toggle in PlaceOrderDialog, the two 36px
  segmented controls in ExecuteBasketDialog, segment chips in SymbolSearchDialog, the dock tabs,
  the toolbar toggles.
- Number stepper (minus, input, plus): PlaceOrderDialog, twice.
- Searchable symbol picker or combobox: five implementations (4.4).
- Date and time pickers: native `type="date"` in 11 files, `type="time"` in 9, `datetime-local`
  in 1, styled by `.date-input-styled` in `index.css`.
- Slider: native `type="range"` in 7 files. Radio group: native `type="radio"` in 8 files.
- Pagination: local to `pages/Search.tsx` and `pages/Logs.tsx`.
- Copy button: `components/agent/config/CopyButton.tsx`, used inside the agent only.
- Hover label: native `title=` in 79 files, `trading/Tip.tsx` in the terminal, the ui Tooltip in 4.
- Tables without the ui Table: raw `<table>` in 25 files (14 pages), including all dock tables.
- Raw form controls: `<input>` in 44 files, `<select>` in 22, `<textarea>` in 4.
- Dialogs and confirm boxes without the ui Dialog: 8 files, all in the terminal (4.3).
- Context menu: `chart/ChartContextMenu.tsx` and the terminal's own menus are hand-built; there is
  no ui ContextMenu.
- Quote grid (label over figure, 4 columns): the Market Data block in `pages/OrderBook.tsx`.
- Inline feed or warning banner: `pages/Scalping.tsx` and others use raw tinted divs.
- Off-scale text sizes written by hand: `text-[10px]` in 134 files, `text-[11px]` in 98,
  `text-[9px]` in 82.
- Page wrapper spacing: `space-y-6` 40 times, `py-6 space-y-6` 23, `container mx-auto py-6
  space-y-6` 12, and about nine other combinations.

## 7. Things a designer should not miss

1. Three ui files are dead (`sidebar`, `avatar`, `resizable`). The shell is a navbar and a mobile
   bottom bar.
2. Two focus-ring styles, two checkboxes, two modify-order dialogs, three spinners, three hover
   labels and five symbol pickers are live at once.
3. The terminal (`/trading`) has a complete second kit (toolbar buttons at 28px, rail buttons at
   32 x 30, 40px panel bands, 28px dock headers, 12px table text) driven by class-string constants
   and `.oa-rail` CSS. A new skin needs both kits drawn, or one plan to merge them.
4. The live corner radius is 10px, not the 8px DESIGN.md states.
5. Toast colours for success, error, warning and info come from sonner's `richColors`, and the
   toast theme follows the operating system because no next-themes provider is mounted.
6. The editors and the log viewer ignore the tokens and carry hex palettes.
7. Buy, sell, profit and loss have no working utilities; every such colour on screen today is a
   Tailwind palette class, recoloured for analyzer mode by `!important` rules in `index.css`.
8. Component tests pin behaviour and `data-` attributes, not looks, except `page-loader.test.tsx`
   which asserts four layout classes and an `.animate-spin` element.
