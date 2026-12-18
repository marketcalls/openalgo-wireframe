# OpenAlgo frontend recon: colour tokens, themes, Live and Analyze modes

Scope: what the code in `openalgo/frontend/src` does today for colour, themes and the two app modes. Read-only reconnaissance on 17 Dec 2026. Nothing in the repository was changed and the app was not run. Every statement below comes from reading source, or from the built stylesheet in `frontend/dist/assets/` (built 16 Dec) where that is said. Paths are relative to `frontend/src` unless they start with `/` or name another folder.

Files read in full: `index.css` (1,493 lines), `stores/themeStore.ts`, `components/layout/AccountControls.tsx`, `lib/trading/chartTheme.ts`, `lib/trading/returnTone.ts`, `components/auth/AuthSync.tsx`, `hooks/useIsDarkTheme.ts`, `components/ui/sonner.tsx`, `app/providers.tsx`, `lib/agent/dashboardTheme.ts`, `main.tsx`, `index.html`, and all of `DESIGN.md`. Everything else was read at the lines quoted. Section 12 lists what was not read.

## 1. At a glance

- One stylesheet, `index.css`, holds every token. Tailwind 4 reads it directly; there is no `tailwind.config`.
- Three palettes exist: light (`:root`), dark (`.dark`) and Analyze (`.analyzer`, a dark violet). A fourth, `.sandbox` (amber, light), is defined and never applied.
- The palette is chosen by a class on `<html>`. The accent is chosen by a `data-theme` attribute on `<html>`. Both are written by one Zustand store, `stores/themeStore.ts`, and saved in `localStorage` under `openalgo-theme`.
- Analyze mode is a server setting. The browser enters it when the server says `analyze_mode: true`, and on reload from the saved copy.
- In Analyze the `dark` class is removed and `analyzer` is added. Tailwind's `dark:` variant is redefined to match both, so every `dark:` class also fires in Analyze.
- The stylesheet carries two incompatible token systems (an older HSL-triplet block inside `@layer base`, and a newer `oklch()` block outside any layer). The newer one wins. Anything written as `hsl(var(--token))` for a shared token is silently dropped by the browser.
- About 72 percent of colour utilities in component code are token utilities (about 5,850) and 28 percent are hard-coded Tailwind palette classes (2,301). On top of that sit 490 hex literals and 156 `rgb()`/`hsl()` literals, most of them handed to charts and code editors.
- There are no `profit`, `loss`, `buy`, `sell`, `success`, `warning` or `info` utilities today. `DESIGN.md` describes them as the standard; the code has not got there. Up and down, buy and sell, warning and status are all painted with palette classes or hex.

## 2. Colour tokens

### 2.1 How a token resolves

`index.css` defines the core tokens twice:

1. Lines 7 to 113, inside `@layer base`: `:root`, `.dark`, `.analyzer`, `.sandbox`. The `:root` and `.dark` values here are bare HSL channel triplets such as `240 10% 3.9%`, meant to be wrapped as `hsl(var(--x))`.
2. Lines 171 to 248 and 340 to 378, outside any layer: `:root`, `.dark`, `.analyzer` again, as complete `oklch()` colours.

Unlayered rules beat layered ones, so block 2 is what the page uses. The built stylesheet contains both sets (`--background:0 0% 100%` and `--background:oklch(100% 0 0)`), confirming both ship. What survives from block 1 is only what block 2 does not redefine:

- `--profit`, `--loss`, `--buy`, `--sell` and their `-foreground` tokens (HSL triplets, light and dark only).
- `--destructive-foreground` in light and dark (`0 0% 98%`, a triplet, not a colour on its own).
- The whole `.sandbox` palette.

`@theme inline` (lines 125 to 169) maps tokens to Tailwind utilities. A token that is not mapped there has no utility.

The file's own comments say the same (lines 784 to 797), as do `components/trading/TickBox.tsx` and the guard test `components/trading/tokens.test.ts`.

### 2.2 Core tokens

Hex values in brackets are my own conversion of the `oklch()` value to sRGB, for drawing only; the source holds the `oklch()` form.

| Token | Light (`:root`) | Dark (`.dark`) | Analyze (`.analyzer`) | Role in the code |
| --- | --- | --- | --- | --- |
| `--background` | `oklch(1 0 0)` (#ffffff) | `oklch(0.145 0 0)` (#0a0a0a) | `oklch(0.16 0.02 280)` (#0b0c16) | page ground; `body` gets it |
| `--foreground` | `oklch(0.145 0 0)` (#0a0a0a) | `oklch(0.985 0 0)` (#fafafa) | `oklch(0.95 0.02 280)` (#ebedfc) | body text |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` (#171717) | `oklch(0.2 0.025 280)` (#141521) | cards, panels |
| `--card-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | text on cards |
| `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | `oklch(0.2 0.025 280)` | menus, popovers, untyped toasts |
| `--popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | text in those |
| `--primary` | `oklch(0.205 0 0)` (#171717) | `oklch(0.922 0 0)` (#e5e5e5) | `oklch(0.7 0.2 280)` (#8a8aff) | filled button, active nav item, current-tab underline, avatar, chart accent line |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | `oklch(0.98 0 0)` | text on primary |
| `--secondary` | `oklch(0.97 0 0)` (#f5f5f5) | `oklch(0.269 0 0)` (#262626) | `oklch(0.28 0.03 280)` | secondary button and badge |
| `--secondary-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | text on secondary |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | `oklch(0.28 0.025 280)` (#262835) | quiet fills, hover rows, skeletons |
| `--muted-foreground` | `oklch(0.556 0 0)` (#737373) | `oklch(0.708 0 0)` (#a1a1a1) | `oklch(0.7 0.03 280)` (#9a9db1) | secondary text. The most used colour utility in the app (2,721 uses of `text-muted-foreground`) |
| `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | `oklch(0.28 0.03 280)` | hover fill of ghost and outline controls, highlighted menu item |
| `--accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | text on accent |
| `--destructive` | `oklch(0.577 0.245 27.325)` (#e7000b) | `oklch(0.704 0.191 22.216)` (#ff6467) | `oklch(0.65 0.2 25)` (#f14d4c) | destructive button, error text, logout item |
| `--destructive-foreground` | `0 0% 98%` (triplet, from the layered block) | `0 0% 98%` (triplet) | `oklch(0.98 0 0)` | not mapped in `@theme`; see 2.6 |
| `--border` | `oklch(0.922 0 0)` (#e5e5e5) | `oklch(1 0 0 / 10%)` | `oklch(0.35 0.04 280)` (#36384f) | every border by default (`* { border-border }`) |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | `oklch(0.35 0.04 280)` | input edge; `dark:bg-input/30` fill on inputs, selects, outline buttons |
| `--ring` | `oklch(0.708 0 0)` (#a1a1a1) | `oklch(0.556 0 0)` (#737373) | `oklch(0.7 0.2 280)` | focus ring, and default outline colour at 50 percent |
| `--chart-1` | `oklch(0.646 0.222 41.116)` (#f54900) | `oklch(0.488 0.243 264.376)` (#1447e6) | `oklch(0.7 0.2 280)` (#8a8aff) | used in one file only: `components/agent/automations/AutomationsCalendar.tsx` |
| `--chart-2` | `oklch(0.6 0.118 184.704)` (#009689) | `oklch(0.696 0.17 162.48)` (#00bc7d) | `oklch(0.65 0.18 320)` (#be64d2) | same |
| `--chart-3` | `oklch(0.398 0.07 227.392)` (#104e64) | `oklch(0.769 0.188 70.08)` (#fe9a00) | `oklch(0.6 0.15 260)` (#477ed8) | same |
| `--chart-4` | `oklch(0.828 0.189 84.429)` (#ffb900) | `oklch(0.627 0.265 303.9)` (#ad46ff) | `oklch(0.75 0.15 300)` (#bd96fe) | same |
| `--chart-5` | `oklch(0.769 0.188 70.08)` (#fe9a00) | `oklch(0.645 0.246 16.439)` (#ff2056) | `oklch(0.55 0.2 240)` (#0079d8) | same |
| `--series-1` | `oklch(0.5917 0.171 254.79)` (#257de0) | `oklch(0.6362 0.1677 253.62)` (#338ced) | same as dark | used in one file only: `lib/agent/dashboardTheme.ts` (agent dashboard charts) |
| `--series-2` | `oklch(0.6976 0.1771 44.34)` (#f47230) | `oklch(0.6609 0.1765 43.68)` (#e76624) | same as dark | same |
| `--series-3` | `oklch(0.6972 0.1351 172.08)` (#00b894) | `oklch(0.652 0.1255 172.72)` (#00a888) | same as dark | same |
| `--series-4` | `oklch(0.7794 0.1637 75.94)` (#f2a600) | `oklch(0.6977 0.1464 74.78)` (#d28e05) | same as dark | same |
| `--series-5` | `oklch(0.7324 0.1444 355.58)` (#ee7fac) | `oklch(0.6408 0.1919 358.41)` (#e24d8b) | same as dark | same |
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | `oklch(0.18 0.02 280)` | only `components/ui/sidebar.tsx`, which no production file imports |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | same |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` | `oklch(0.7 0.2 280)` | same |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` | `oklch(0.98 0 0)` | same |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | `oklch(0.28 0.03 280)` | same |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | `oklch(0.95 0.02 280)` | same |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | `oklch(0.35 0.04 280)` | same |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | `oklch(0.7 0.2 280)` | same |

### 2.3 Trading tokens (defined, not usable)

From the layered block, lines 30 to 38 and 62 to 66. HSL triplets, not mapped in `@theme`, and no source file reads them (`--profit` and `--loss` appear only at their own definitions).

| Token | Light | Dark | Analyze | Note |
| --- | --- | --- | --- | --- |
| `--profit` | `142 76% 36%` (#16a249) | `142 69% 58%` (#4ade80) | not set, so the light value | unused |
| `--loss` | `0 84% 60%` (#ef4343) | `0 91% 71%` (#f87272) | light value | unused |
| `--buy` | `217 91% 60%` (#3c83f6) | `217 91% 65%` (#5593f7) | light value | unused; see below |
| `--sell` | `25 95% 53%` (#f97415) | `25 95% 63%` (#fa9247) | light value | unused; see below |
| `--profit-foreground`, `--loss-foreground`, `--buy-foreground`, `--sell-foreground` | `0 0% 100%` | not redefined | not set | unused |

`text-buy`, `text-sell`, `bg-buy` and `bg-sell` are written in 15 Flow node files (for example `components/flow/nodes/BaseNode.tsx` lines 122, 129, 174, 175 and `AndGateNode.tsx` lines 48 to 65). Because `--color-buy` and `--color-sell` are not in `@theme`, Tailwind emits nothing for them: the built stylesheet has zero occurrences of `text-buy`, `bg-buy`, `text-sell`, `bg-sell` and `text-profit`. Those True and False labels and connection handles are not coloured by these classes today.

### 2.4 Feature tokens

| Token | Light | Dark | Analyze | Role |
| --- | --- | --- | --- | --- |
| `--node-trigger` | `38 92% 50%` (#f59f0a) | `38 92% 55%` | not set, light value | Flow node left edge and icon tint, trigger and start nodes; running status dot |
| `--node-action` | `217 91% 60%` (#3c83f6) | `217 91% 65%` | light value | Flow action nodes |
| `--node-condition` | `270 60% 60%` (#995cd6) | `270 60% 65%` | light value | Flow condition nodes |
| `--node-data` | `142 76% 36%` (#16a249) | `142 76% 46%` | light value | Flow active status dot |
| `--node-utility` | `200 70% 50%` (#269dd9) | `200 70% 55%` | light value | defined; nothing in `src` reads it |
| `--oa-band` | `color-mix(in oklab, var(--background) 97.5%, var(--foreground))` | 95.5% | 95.5% | charting terminal toolbar band and rails |
| `--oa-rail-mut` | `var(--muted-foreground)` | same | same | rail icon at rest |
| `--oa-rail-tx` | `var(--foreground)` | same | same | rail icon on hover |
| `--oa-rail-faint` | `color-mix(in oklab, var(--muted-foreground) 50%, var(--background))` | 55% | 55% | disabled rail icon |
| `--oa-rail-elev` | `color-mix(in oklab, var(--foreground) 6%, transparent)` | 9% | 9% | rail button hover fill |
| `--oa-rail-elev-2` | 10% of foreground | 14% | 14% | rail caret hover fill |
| `--oa-rail-on-bg` | `color-mix(in oklab, var(--primary) 10%, transparent)` | 13% | 20% | selected tool fill |
| `--oa-rail-on-bd` | `transparent` | `transparent` | `color-mix(in oklab, var(--primary) 45%, transparent)` | selected tool edge, Analyze only |
| `--oa-rail-acc` | `var(--primary)` | same | same | selected tool glyph, held-tool dot, focus outline |
| `--oa-rail-bd-soft` | `var(--border)` | same | same | rail separators |
| `--oa-rail-danger` | `var(--destructive)` | same | same | delete hover |
| `--oscript-comment` | `oklch(0.55 0.02 260)` | `oklch(0.62 0.02 260)` | not set, light value | OpenScript editor syntax |
| `--oscript-string` | `oklch(0.52 0.11 155)` | `oklch(0.78 0.13 155)` | light value | same |
| `--oscript-number` | `oklch(0.55 0.11 65)` | `oklch(0.8 0.12 75)` | light value | same |
| `--oscript-color` | `oklch(0.52 0.12 20)` | `oklch(0.78 0.12 25)` | light value | same |
| `--oscript-keyword` | `oklch(0.5 0.13 285)` | `oklch(0.76 0.12 290)` | light value | same |
| `--oscript-call` | `oklch(0.5 0.12 235)` | `oklch(0.78 0.11 235)` | light value | same |
| `--oscript-builtin` | `oklch(0.48 0.09 200)` | `oklch(0.8 0.09 200)` | light value | same |
| `--oscript-punctuation` | `oklch(0.55 0.02 260)` | `oklch(0.62 0.02 260)` | light value | same |

Literal colours used as if they were tokens, inside `index.css`: scrollbar thumb `rgb(113 122 143 / 0.38)` to `0.62`; Flow neon glow `#e879f9` (pink) and `#22d3ee` (cyan); Flow edge `#888888`, selected `#ffffff`; `.badge-buy` `hsl(142 76% 36%)` family; `.badge-sell` `hsl(0 84% 60%)` family.

### 2.5 Accent themes

Applied by `data-theme` on `<html>`, lines 259 to 337. Each rule is written `[data-theme="x"]:not(.analyzer)`, so no accent applies in Analyze. An accent changes three tokens only: `--primary`, `--primary-foreground` and `--ring` (ring equals primary). The dark rule changes `--primary` and `--ring` only, so the light rule's `--primary-foreground` stays in force in dark.

| Accent | Light primary | Dark primary | Primary foreground (both) | Contrast of foreground on primary, light / dark (my calculation) |
| --- | --- | --- | --- | --- |
| zinc (default, no rule) | `oklch(0.205 0 0)` near black | `oklch(0.922 0 0)` near white | base tokens: near white / near black | 17.2 / 14.2 |
| green | `oklch(0.55 0.2 145)` (#008d00) | `oklch(0.65 0.2 145)` (#11ad32) | `oklch(0.98 0 0)` | 4.1 / 2.8 |
| blue | `oklch(0.55 0.2 250)` (#0071df) | `oklch(0.65 0.2 250)` (#0091ff) | `oklch(0.98 0 0)` | 4.5 / 3.1 |
| violet | `oklch(0.55 0.2 290)` (#7552db) | `oklch(0.65 0.2 290)` (#9172fe) | `oklch(0.98 0 0)` | 5.0 / 3.3 |
| orange | `oklch(0.65 0.2 45)` (#ec5a00) | `oklch(0.7 0.2 45)` (#fe6a00) | `oklch(0.15 0 0)` | 5.6 / 6.8 |
| slate | `oklch(0.4 0.03 250)` (#3c4958) | `oklch(0.7 0.03 250)` (#91a0b1) | `oklch(0.98 0 0)` | 8.7 / 2.5 |
| gray | `oklch(0.4 0 0)` (#484848) | `oklch(0.7 0 0)` (#9e9e9e) | `oklch(0.98 0 0)` | 8.7 / 2.5 |
| neutral | `oklch(0.4 0.01 80)` (#4b4742) | `oklch(0.7 0.01 80)` (#a29e98) | `oklch(0.98 0 0)` | 8.7 / 2.5 |

- The store type `ThemeColor` (`stores/themeStore.ts` lines 6 to 18) lists twelve names: zinc, slate, stone, gray, neutral, red, rose, orange, green, blue, yellow, violet. The stylesheet has rules for seven (plus zinc as the default). The picker in `pages/Profile.tsx` (lines 83 to 92) offers eight: zinc, slate, gray, neutral, green, blue, violet, orange. Stone, red, rose and yellow are in the type only.
- The picker swatches are Tailwind palette classes (`bg-zinc-500`, `bg-green-500` and so on), not the accent's real colour.
- Because the charting terminal uses `--primary` as its accent, an accent theme also recolours the chart's line, crosshair pills and selected rail tool. The chart effects that rebuild the theme depend on `mode` and `appMode` only, not on `color`, so a chart that is already open keeps the old accent until it is rebuilt.

### 2.6 Which tokens have a Tailwind utility

Mapped in `@theme inline`: background, foreground, card, card-foreground, popover, popover-foreground, primary, primary-foreground, secondary, secondary-foreground, muted, muted-foreground, accent, accent-foreground, destructive, border, input, ring, chart-1 to chart-5, series-1 to series-5, and the eight sidebar tokens.

Not mapped, so no utility: destructive-foreground, profit, loss, buy, sell and their foregrounds, the node tokens, the `--oa-*` tokens, the `--oscript-*` tokens.

`text-destructive-foreground` is written in four files (`components/auth/LogoutConfirmDialog.tsx`, `components/trading/ChartPane.tsx`, `pages/Historify.tsx`, `pages/admin/RemoteMcp.tsx`) and produces no CSS; the built stylesheet has no such class. The shared Button and Badge avoid it by using `text-white` on destructive.

### 2.7 The `.sandbox` palette

Lines 92 to 112, amber on cream (`--background: oklch(0.97 0.03 85)`, `--primary: oklch(0.7 0.18 70)`). The store removes the class `sandbox` (`themeStore.ts` lines 82 and 190) and nothing ever adds it. Dead CSS.

## 3. How modes and themes are applied, persisted and toggled

### 3.1 State

`stores/themeStore.ts` is a Zustand store with `persist`:

- `mode`: `'light' | 'dark'`, default `'light'`.
- `color`: the accent, default `'zinc'`.
- `appMode`: `'live' | 'analyzer'`, default `'live'`.
- `isTogglingMode`: true while the toggle request is in flight; not saved.

### 3.2 What is written to the DOM

Everything goes on `document.documentElement` (`<html>`):

| State | Class on `<html>` | `data-theme` |
| --- | --- | --- |
| Live, light | none | the accent name |
| Live, dark | `dark` | the accent name |
| Analyze | `analyzer` (and `dark` is removed) | still set, but every accent rule excludes `.analyzer` |

`index.css` line 4 redefines Tailwind's dark variant: `@custom-variant dark (&:is(.dark *, .analyzer *))`. So a `dark:` utility applies to any element inside `.dark` or inside `.analyzer`. Analyze is therefore "dark mode classes plus the violet tokens".

`color-scheme` is `light` on `:root` and `.sandbox`, `dark` on `.dark` and `.analyzer` (lines 798 to 810), so native controls and scrollbars follow.

### 3.3 Persistence

- `localStorage` key `openalgo-theme`, holding `mode`, `color` and `appMode`.
- When the store module is first loaded, `onRehydrateStorage` clears `analyzer`, `sandbox` and `dark`, adds `analyzer` if the saved `appMode` is `analyzer`, otherwise toggles `dark` from the saved `mode`, and sets `data-theme`.
- `appMode` is saved on purpose "for visual continuity across logout" (store comment). A browser that was last in Analyze shows the violet palette on the public and login pages until the server says otherwise.
- `index.html` has no inline script and no class on `<html>`; `<meta name="theme-color" content="#3b82f6">` is a fixed blue and does not follow the theme.
- There is no `prefers-color-scheme` detection. A first-time visitor gets light.

### 3.4 Changing light or dark, and the accent

- `toggleMode()` and `setMode()` flip `mode` and toggle the `dark` class. `setColor()` sets `color` and `data-theme`. All three return immediately when `appMode` is not `live`.
- Callers: `AccountControls` (navbar and charting terminal), the headers of `pages/Playground.tsx`, `pages/Historify.tsx` and `pages/flow/FlowEditor.tsx`, the public headers of `pages/Home.tsx` and `pages/Faq.tsx`, and the Theme tab of `pages/Profile.tsx` (`setMode`, `setColor`, and a Reset that sets light and zinc).

### 3.5 What makes the app enter or leave Analyze mode

Analyze mode is a platform-wide server setting, not a browser preference. Three paths set `appMode` in the browser:

1. Reload: the saved `appMode` is applied from `localStorage` as in 3.3.
2. Sync from the server: `syncAppMode()` calls `GET /auth/analyzer-mode` and applies `analyze_mode`. It runs from `components/auth/AuthSync.tsx` once when the app mounts, only when the session has a broker login, and again from `syncBrokerSession()` after an in-app broker login (the TOTP and Samco pages). If the request fails, the saved value stays.
3. The user's switch: `toggleAppMode()` fetches a CSRF token from `/auth/csrf-token`, then `POST /auth/analyzer-toggle`. On success it applies the returned `analyze_mode`. The server (`blueprints/auth.py` lines 1460 to 1494) refuses with 401 when there is no broker login and with 409 and a message when another switch is in progress. `AccountControls`, Playground and Historify show that message as an error toast; the Flow editor shows nothing.

`setAppMode()` removes `analyzer`, `sandbox` and `dark`, then either restores `dark` from the saved `mode` (Live) or adds `analyzer`. It then calls every `onModeChange` listener.

Not present: no Socket.IO event, no polling and no `storage` listener changes `appMode`. If the mode is switched in another tab, on another device or through the API, this tab keeps its palette until the next full page load.

Messages on switch (unchanged behaviour to preserve): a success toast "Switched to Live mode" or "Switched to Analyze mode"; then, from `AccountControls` and Playground only, two seconds after entering Analyze, a warning toast "Analyzer (Sandbox) mode is for testing purposes only" that stays ten seconds. Historify shows only the success toast. The Flow editor shows none.

### 3.6 Why the theme toggle is disabled in Analyze

- Analyze is one fixed palette applied instead of `.dark`, not on top of it. There is no light Analyze palette to switch to.
- The store enforces it: `setMode`, `setColor` and `toggleMode` do nothing unless `appMode === 'live'`.
- The accent rules are all `:not(.analyzer)`.
- The buttons reflect it: `disabled={appMode !== 'live'}` on the theme button in `AccountControls`, Playground, Historify and the Flow editor. Profile dims its Theme mode and Accent color cards to 60 percent, disables the tiles, and shows a destructive alert titled "Theme Changes Disabled".
- `CLAUDE.md` states it as a rule for the charting terminal: the theme toggle stays disabled in Analyze, as in the navbar.
- The saved `mode` is kept, so leaving Analyze returns to the light or dark the user had.
- Exception in the UI only: the theme buttons on the public Home and Faq headers are not disabled; in Analyze they do nothing.

### 3.7 Where the controls are drawn

`components/layout/AccountControls.tsx` is one component used in two places: the right end of the navbar (`components/layout/Navbar.tsx` line 287) and the right end of the charting terminal's toolbar (`pages/Trading.tsx` line 1785, `variant="toolbar"`). Left to right:

1. Broker badge: outline pill with the broker name. Hidden below 1024px.
2. Mode badge: filled pill. Text "Live Mode" or "Analyze Mode" from 1536px in the navbar (from 1800px in the terminal toolbar), "Live" or "Analyze" below that. In Live it is the default badge (primary fill). In Analyze it is hard-coded `bg-purple-500 hover:bg-purple-600 text-white`, not a token.
3. Mode switch: ghost icon button, 32px in the navbar and 28px in the toolbar. A lightning glyph in Live, a bar-chart glyph in Analyze, a spinning ring while the request runs. Tooltip "Switch to Analyze mode" or "Switch to Live mode".
4. Theme switch: ghost icon button. Sun glyph when the mode is light, moon when dark (it shows the current state). Disabled in Analyze.
5. Profile: a round button filled with primary, showing the first letter of the username, opening a 224px menu of profile links, Docs, a separator and a red Logout.

The same badge, mode switch and theme switch are rebuilt by hand, with the same purple classes, in three page headers that do not use `AccountControls`: `pages/Playground.tsx` (lines 705 to 750), `pages/Historify.tsx` (lines 1580 to 1632; here the badge itself is also clickable and carries the glyph) and `pages/flow/FlowEditor.tsx` (lines 661 to 705).

`pages/Profile.tsx`, Theme tab (lines 1708 to 1855), top to bottom: the alert when in Analyze; a "Current Theme" card with the mode and accent in words, four 24px swatches (primary, secondary, accent, muted) and a Reset button; a "Theme Mode" card with two option tiles, Light and Dark, two columns (one column on a phone); an "Accent Color" card with eight round swatches, eight columns (four on a phone); an "About Themes" card of three paragraphs.

Public pages: `pages/Home.tsx` and `pages/Faq.tsx` each have a theme button in their own header, with the glyphs reversed from the navbar (moon when light, sun when dark).

There is no banner, frame or page-level indicator for Analyze other than the palette change and the badge.

### 3.8 The mode is behaviour as well as skin

- `onModeChange` listeners refetch data in `pages/Dashboard.tsx`, `pages/Positions.tsx`, `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `pages/Holdings.tsx` and `components/trading/GttTab.tsx`.
- `appMode` also changes wording and error handling in the trading dock (`components/trading/dock/chartOrderRows.ts`, `orderActions.ts`, `TradingDock.tsx`), `pages/Scalping.tsx` and `components/agent/EngineRequestCard.tsx`.
- The Socket.IO `analyzer_update` event (`hooks/useSocket.ts` lines 264 to 332) raises toasts and a sound in the `analyzer` alert category. It does not change the palette.

A redesign must keep the store's API, the two classes, the `data-theme` attribute and the `openalgo-theme` storage key, or change them everywhere they are read (section 3.9).

### 3.9 What reads the mode or theme in script

`useThemeStore`, `appMode` or the mode endpoints are referenced in 61 non-test files. The ones that pick colours:

- `hooks/useIsDarkTheme.ts`: dark when `mode === 'dark'` or `appMode === 'analyzer'`.
- `lib/trading/chartTheme.ts` and every chart that calls it (section 5).
- The Plotly pages, which branch on `isAnalyzer` (section 5.2).
- `components/ui/json-editor.tsx`, `python-editor.tsx`, `log-viewer.tsx`: `isDark` for the editor theme.
- `lib/agent/mcpApps/hostContext.ts`: reads the classes on `<html>` (`dark` or `analyzer` means dark) and resolves tokens with `getComputedStyle` to hand to embedded agent apps; `components/agent/mcpApps/McpAppCard.tsx` watches `class` and `data-theme` with a `MutationObserver` and resends them.

## 4. The non-token patches in the `.analyzer` block

### 4.1 In `index.css`

| Lines | Selector | What it sets | What it papers over |
| --- | --- | --- | --- |
| 381 to 386 | `.analyzer [data-slot="alert"].border-amber-500`, `.border-amber-600` | border `oklch(0.7 0.15 70)`, background `oklch(0.25 0.04 70)` | The Alert `warning` variant (`components/ui/alert.tsx` line 15) is built from amber palette classes, whose dark values look wrong on violet. `border-amber-600` and `text-amber-200` as bare classes have no uses in source (they exist only with a `dark:` prefix), so those two selectors match nothing. |
| 387 to 390 | `.analyzer [data-slot="alert"].text-amber-900`, `.text-amber-200` | text `oklch(0.85 0.1 70)` | same |
| 391 to 394 | `.analyzer [data-slot="alert"] .text-amber-600`, `.text-amber-500` | icon `oklch(0.75 0.15 70)` | same |
| 397 to 444 | `.analyzer .bg-green-50`, `.bg-red-50`, `.border-green-200`, `.border-red-200`, `.bg-green-100`, `.bg-red-100`, `.bg-yellow-100`, `.bg-red-200`, `.text-red-700`, `.text-red-600`, `.text-yellow-700`, and the escaped `dark:` twins of each | dark tinted greens, reds and ambers, every one with `!important` | Commented as "permission status items (Profile page)": the file-permission check list in `pages/Profile.tsx` lines 1560 to 1647 is built from palette classes. The selectors are not scoped to that page. They rewrite those class names anywhere in the app while in Analyze. |
| 487 to 493 | `.analyzer .date-input-styled::-webkit-calendar-picker-indicator` | `filter: invert(1) sepia(1) saturate(5) hue-rotate(240deg)`; hover background `rgba(128, 90, 213, 0.2)` | Tints the native date-picker glyph violet with a filter. Used on four inputs. |
| 807 to 810 | `.dark, .analyzer` | `color-scheme: dark` | Analyze does not carry the `dark` class, so it must declare dark itself. |
| 889 to 902 | `.dark, .analyzer` and `.analyzer` | the `--oa-*` rail tokens | Token-level; the right way to do it. |
| 261 to 335 | `[data-theme]:not(.analyzer)` | keeps accents out of Analyze | Token-level. |

Reach of the global patch (bare class uses in non-test source): `text-red-600` 67 uses in 21 files, `dark:text-red-400` 17 uses in 10 files, `text-red-700` 7 uses in 7 files, `text-amber-900` 15 uses in 10 files, `border-amber-500` 7 uses in 6 files; the rest have one or two uses each, almost all in `pages/Profile.tsx`. So in Analyze, every loss figure written as `text-red-600` is repainted by this rule, while the same loss written as `text-rose-500` or `text-red-500` (more common) is not.

### 4.2 Analyze special cases written into components

- Mode badge `bg-purple-500 hover:bg-purple-600 text-white` in four files (3.7).
- Plotly pages: grid `rgba(180,160,255,0.1)`, hover box `#2d2545` with border `#7c3aed`, in `pages/OITracker.tsx`, `GEXDashboard.tsx`, `GammaDensity.tsx`, `IVSmile.tsx`, `MaxPain.tsx`, `OIProfile.tsx`, `OIRange.tsx`, `VolSurface.tsx` and `components/agent/viz/PlotlyViz.tsx`. `MaxPain` also swaps its bar colours (`#8b5cf6`, `#c084fc`); `VolSurface` and `PlotlyViz` use the `Plasma` colour scale in Analyze, `Viridis` in dark, `YlOrRd` in light.
- `components/strategy-builder/PayoffChart.tsx`: paper `#1a1530`, plot `#221a3a`.
- `components/strategy-builder/StrategyChartShell.tsx` `tooltipPalette()`: background `rgba(30, 15, 60, 0.92)`, border `rgba(139, 92, 246, 0.3)`, text `#d4bfff`, muted `#a78bfa`.
- `lib/trading/chartTheme.ts` `volumeColor()`: `#332f55` in Analyze, `#34343c` in dark, `#d9d9de` in light.
- `pages/StraddleChart.tsx`: the straddle line takes the accent in Analyze, green otherwise.

Each of these hard-codes the present violet. A new Analyze palette will not reach them through tokens.

### 4.3 What Analyze does not define

`.analyzer` sets no `--node-*`, `--oscript-*`, `--profit`, `--loss`, `--buy` or `--sell`. Since the `dark` class is absent in Analyze, these fall back to the light `:root` values on a dark ground. For the OpenScript syntax colours that gives, by my calculation, between 2.9 and 4.0 to 1 against the Analyze card and background, below the 4.5 the file's own comment claims for light and dark. I did not check which surface the OpenScript editor paints on.

## 5. How charts get their colours

Four drawing technologies are in use. None of them can read a Tailwind class, so each receives colours from script. There is no `lightweight-charts`, `recharts`, `chart.js` or `echarts` import anywhere in `src`.

### 5.1 The canvas engine, `openalgo-charts` (pinned 2.7.5)

One bridge module, `lib/trading/chartTheme.ts`:

- `rasterize()` resolves any CSS colour to a plain `rgb()` or `rgba()` string. It assigns the value to a hidden `<span>`, reads `getComputedStyle(span).color`, paints that on a 1 by 1 canvas over black and over white, and derives colour and alpha from the two pixels. This is needed because the tokens are `oklch()` and the canvas parser in the engine reads only hex and `rgb()`.
- `buildChartTheme(mode, appMode)` starts from the engine's `lightTheme` or `darkTheme` (light only in Live light; Analyze uses the dark base) and overrides:

| Chart part | Source |
| --- | --- |
| background | `--background` |
| grid | background moved 5.5 percent (light) or 6 percent (dark) toward `--foreground` |
| axis text, crosshair line | `--muted-foreground` |
| axis line, pane separator | `--border` |
| crosshair value pill | `--primary` if it gives 4.5 to 1 against the tag text, else `--foreground` |
| line series, area gradient | `--primary` (area top at 22 percent light, 30 percent dark) |
| candles up and down, wicks, baseline, last-price tag, buy and sell, profit and loss | the fixed pair in `lib/trading/returnTone.ts` |
| last-price tag text | `#ffffff` in light, the background colour otherwise |

- The up and down pair is not a token: `RETURN_COLORS` in `lib/trading/returnTone.ts` is `{ dark: { up: '#14b887', down: '#f0525f' }, light: { up: '#00855d', down: '#d42f34' } }`. Analyze shares the dark pair.
- `volumeColor()`: three hex values, one per look (4.2). `quietVolumeStyle()` mixes the candle pair half way to the background. `mutedTradeColors()` mixes buy and sell 55 percent toward the background for the Buy and Sell panel while one-click is off.
- `CHART_DIALOG_METRICS`: the engine's own dialogs are given `--oac-ctl-h: 32px`, `--oac-fs: 13px`, `--oac-radius: 8px` as inline properties.

Callers of `buildChartTheme`: `components/chart/OpenAlgoChart.tsx`, `lib/trading/terminal.ts`, `components/trading/ChartBottomBar.tsx`, `DataWindowPanel.tsx`, `BacktestChart.tsx`, `components/scalping/ScalpChart.tsx`, `components/portfolio/PortfolioLineChart.tsx`, `components/agent/viz/CandleViz.tsx`, and the pages `ChartTest`, `StraddleChart`, `CustomStraddle`, `IVChart`, `PnLTracker`, `HealthMonitor`. Each applies it when the chart is created and again when `mode` or `appMode` changes, by `setTheme` or by rebuilding the chart in an effect keyed on those two values. The bottom bar and the data window pass the result through the engine's `widgetTokens` to style the engine's DOM widgets.

So a token change reaches the chart chrome everywhere. These literals sit beside it and will not move with tokens:

| File | Literals | For |
| --- | --- | --- |
| `lib/trading/returnTone.ts` | `#14b887`, `#f0525f`, `#00855d`, `#d42f34` | the up and down pair for every chart, agent card and sparkline |
| `lib/trading/chartTheme.ts` | `#d9d9de`, `#34343c`, `#332f55`, `#ffffff` | volume bars, tag text |
| `lib/trading/comparisonColors.ts` | `#f5a623`, `#a3e635`, `#22d3ee`, `#a78bfa`, `#f472b6` | comparison lines, in hand-out order |
| `lib/trading/legend.ts`, `chartContract.ts`, `terminalComparisons.ts`, `backtestMarkers.ts` | `#26a69a`, `#ef5350`, `#787b86`, `#e0b020` | legend up, down, neutral; trade markers |
| `lib/trading/terminal.ts` | `#26a69a`/`#ef5350` order lines, `#2e7d6b`/`#a14a52` position line, `#4f8cff` default drawing, `#10131a`, `#434651` | lines drawn on the chart |
| `lib/trading/profileSettings.ts` (26), `volumeSettings.ts` (1) | `#8892a6`, `#2962ff`, `#e6b53c` and others | default colours of volume profile and volume average, user-editable |
| `components/trading/PlotStyleRow.tsx` (21), `DrawingStyleBar.tsx` (8) | swatch grids such as `#f23645`, `#ff9800`, `#ffd700` | the colour pickers for indicators and drawings; these are choices offered to the user, not chrome |
| `pages/StraddleChart.tsx`, `CustomStraddle.tsx` | `#16a34a`/`#4ade80`, `#2563eb`/`#60a5fa` | straddle and synthetic-future lines |
| `pages/HealthMonitor.tsx` | `#3b82f6`, `#10b981` | the two metric lines |
| `pages/PnLTracker.tsx` | `#eab308` | drawdown line |
| `components/strategy-builder/StrategyChartTab.tsx`, `MultiStrikeOITab.tsx` (12), `StrategyChartShell.tsx` | `#fbbf24`/`#d97706`, `#a78bfa`/`#7c3aed`, a leg palette starting `#a855f7`, `#3b82f6`, `#ec4899`, the tooltip palette | underlying, combined and per-leg lines, hover readout |
| `pages/PortfolioBacktesterResults.tsx`, `SipBacktesterResults.tsx`, `components/portfolio/AllocationChart.tsx` (10), `EoyChart.tsx` | `#3b82f6`, `#22c55e`, `#10b981`, `#94a3b8`, `#6366f1`, and a ten-colour palette | equity, benchmark, invested and allocation series |

### 5.2 Plotly (`plotly.js-dist-min`, through `lib/Plot2D.tsx` and `lib/Plot3D.tsx`)

There is no shared theme module. Each page builds its own colour object from `isDark` and `isAnalyzer` with literals, then writes them into the layout (`paper_bgcolor`, `plot_bgcolor`, `font.color`, `gridcolor`, `hoverlabel`, legend and axis fonts). The pattern, repeated with small differences across the nine tool pages:

- backgrounds `rgba(0,0,0,0)` (transparent, so the card shows through);
- text `#e0e0e0` in dark and Analyze, `#333333` in light;
- grid `rgba(255,255,255,0.1)` dark, `rgba(180,160,255,0.1)` Analyze, `rgba(0,0,0,0.08)` light;
- hover box `#1e293b` / `#2d2545` / `#ffffff`, border `#475569` / `#7c3aed` / `#e2e8f0`;
- series: calls `#22c55e`, puts `#ef4444`, positive GEX `#3b82f6`, negative GEX `#f97316`, ATM marker `#eab308` or a 60 percent white or 50 percent black dashed line, max pain bars `#7c3aed` and `#a78bfa`, gamma density `#f59e0b`, convexity `#22c55e`, spot `#60a5fa`/`#2563eb`;
- font family `system-ui, sans-serif`.

Files: `pages/OITracker.tsx`, `GEXDashboard.tsx`, `GammaDensity.tsx`, `IVSmile.tsx`, `MaxPain.tsx`, `OIProfile.tsx`, `OIRange.tsx`, `StrikeProfile.tsx`, `VolSurface.tsx`, `components/strategy-builder/PayoffChart.tsx` (its own slate set: paper `#0f172a` or `#ffffff`, plot `#1e293b` or `#f8fafc`, profit and loss fills from `rgba(34,197,94,..)` and `rgba(239,68,68,..)`, lines `#fb923c`, `#60a5fa`, `#f472b6`) and `components/agent/viz/PlotlyViz.tsx`.

No token change reaches a Plotly chart. `DESIGN.md` says one module hands every chart the same palette; that is the target, not the code.

### 5.3 SVG and HTML charts with their own literals

- `pages/SectorRotation.tsx`: an SVG map with an 18-colour `SERIES_COLORS` list of hex values; reads `getComputedStyle` for label measurement and for the export background.
- `components/portfolio/MonthlyReturnsHeatmap.tsx`, `WeeklyReturnsHeatmap.tsx`, `pages/PortfolioBacktesterResults.tsx`, `pages/PortfolioAnalyzer.tsx`: heatmap cells as `rgba(34,197,94,a)` and `rgba(239,68,68,a)` (and `rgba(59,130,246,a)`), through inline `style`.
- `pages/OptionChain.tsx`: OI bars as palette classes (`bg-green-500/30`, `bg-red-500/30`, gradient stops).

### 5.4 Agent views

- `lib/agent/dashboardTheme.ts`: maps the dashboard library's theme onto tokens as `var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--series-1)` to `var(--series-5)`, with good and bad from `returnColors()`. This one does follow tokens.
- `lib/agent/viewTokens.ts`: the second agent UI library's tokens with its own `oklch()` fallbacks and six chart colours (`#0285ff`, `#00a67d`, `#8b5cf6`, `#f4a340`, `#e46d91`, `#4b9ca6`). `MARKET_SCOPE_STYLE` re-points the app's tokens and several palette shades (`--color-emerald-400` and so on) to that library's values inside a view.
- `components/agent/viz/cards.tsx`, `InstrumentCard.tsx`, `BacktestCard.tsx`, `CandleViz.tsx`: the `RETURN_COLORS` pair, repeated as arbitrary classes and inline styles.
- `lib/agent/mascot/palette.ts` (20 hex), `components/agent/bot-panel/AvatarEditor.tsx` (10 hex), `lib/agent/userBubble.ts`: bot avatar colours, user-chosen data rather than chrome.
- `lib/agent/mcpApps/hostContext.ts`: 25 colour variables for embedded apps, each built from a token (for example `--color-background-primary` from `--card`), resolved with `getComputedStyle`.

### 5.5 Code editors and the Flow canvas

- CodeMirror in `components/ui/json-editor.tsx` (24 literals), `python-editor.tsx` (45) and `log-viewer.tsx` (36): each builds a theme from `isDark` with hex and `rgba()`: foreground `#e5e5e5` or `#171717`, caret `#38bdf8` or `#0284c7`, keys and functions `#38bdf8`, strings `#34d399`, numbers `#fb923c`, booleans and keywords `#c084fc`, null `#f87171`, class names `#facc15`. The log viewer paints its own background, `#111827` or `#f8fafc`. Analyze gets the dark set.
- `components/agent/CodeArtifact.tsx`: `react-syntax-highlighter` with the stock `one-dark` and `one-light` themes.
- Flow (`@xyflow/react`): styled in `index.css` lines 495 to 773. Of the 33 `hsl(var(--token))` wrappers in the file, 12 wrap a `--node-*` triplet and work; 19 wrap an `oklch()` token (the canvas background, connection handles, controls, minimap, the data and utility node edges, two status dots, the thin scrollbar thumb) and are dropped by the browser, so those parts fall back to the library's defaults; 2 are in comments. Edges are `#888888`, `#ffffff` when selected in CSS and `#3b82f6` when hovered in `components/flow/edges/InsertableEdge.tsx`. Hover and selection use a pink and cyan glow (`#e879f9`, `#22d3ee`). `components/flow/panels/NodePalette.tsx` colours each node type with palette classes (112 of them) and brand hex (`#0088cc`, `#25D366`, `#E01E5A`, `#5865F2`).

### 5.6 Toasts

`components/ui/sonner.tsx` passes `--normal-bg: var(--popover)`, `--normal-text: var(--popover-foreground)`, `--normal-border: var(--border)`, `--border-radius: var(--radius)` to Sonner. Two things limit that:

- `app/providers.tsx` sets `richColors`, and `utils/toast.ts` only ever raises success, error, warning and info toasts, which with `richColors` use Sonner's own green, red, amber and blue sets rather than the `--normal-*` values.
- The light or dark choice comes from `useTheme()` of `next-themes`, and no `next-themes` provider is mounted anywhere in `src`, so the value falls back to `'system'`. Read from code, not observed: toasts follow the operating system's light or dark setting, not the app's `dark` or `analyzer` class.

### 5.7 Image export

`lib/agent/cardImage.ts`, `pages/PnLTracker.tsx` and `pages/SectorRotation.tsx` render with `html2canvas-pro` and read `getComputedStyle(document.body).backgroundColor` for the image ground, with hex fallbacks.

## 6. Section map of `index.css`

| Lines | Section | Purpose |
| --- | --- | --- |
| 1 to 2 | imports | `tailwindcss`, `tw-animate-css` |
| 4 | `@custom-variant dark` | `dark:` matches inside `.dark` and inside `.analyzer` |
| 6 to 113 | `@layer base`, first token system | `:root` (9 to 39) and `.dark` (41 to 67) as HSL triplets, including the trading tokens; `.analyzer` (70 to 90) and `.sandbox` (93 to 112) as `oklch()`. Mostly shadowed by the later block |
| 115 to 123 | `@layer base` | `* { border-border }`, `body` background and text, ligature settings |
| 125 to 169 | `@theme inline` | the radius scale from `--radius`, and the token-to-utility colour map |
| 171 to 209 | `:root`, second token system | the live light palette in `oklch()`, `--radius: 0.625rem`, chart, series and sidebar tokens |
| 211 to 248 | `.dark` | the live dark palette |
| 250 to 257 | `@layer base` | `* { border-border; outline-ring/50 }`, `body` again |
| 259 to 337 | accent themes | seven `[data-theme]` pairs, each excluded from `.analyzer` |
| 339 to 378 | `.analyzer` | the full Analyze palette, placed last |
| 380 to 394 | Analyze alert patch | amber warning alerts |
| 396 to 444 | Analyze palette-class patch | green, red and yellow classes with `!important` |
| 446 to 467 | utilities | `.safe-area-*` insets for notched phones, `.touch-manipulation` |
| 469 to 493 | date input | the native calendar glyph in light, dark and Analyze |
| 495 to 773 | Flow editor | node tokens (500 to 514), React Flow base, handles, edges, controls, minimap (516 to 637), `.workflow-node` (640 to 663), node type edges and icons (665 to 720), status dots (722 to 753), `.mono-data` (756 to 759), `.badge-buy` and `.badge-sell` (762 to 768), `.bg-surface-2` (771 to 773) |
| 775 to 862 | scrollbars | `color-scheme` per palette (798 to 810), global thin scrollbars in a literal slate (812 to 849), `.no-scrollbar` (853 to 862) |
| 864 to 905 | charting terminal tokens | `--oa-band` and the `--oa-rail-*` set per palette, `.oa-terminal-band` |
| 907 to 1132 | `@layer components` | the drawing rail: `.oa-rail` (42px wide column), `.oa-rail__btn` (32 by 30px, 6px radius), held and magnet dots, the group caret, separators, the pinned foot controls, the fold tab, reduced motion |
| 1134 to 1167 | `.scrollbar-thin` | 6px variant; its thumb colour is one of the dropped `hsl(var())` wrappers |
| 1169 to 1241 | OpenScript syntax | eight `--oscript-*` tokens for light and dark, and their classes |
| 1243 to 1493 | agent UI motion | mascot entrance, icon swap, chevron turn, check pop, menu entrance, the side panel (320px, rises from the bottom below 768px, slides beside from 768px), working dots, the status sheen, and the reduced-motion block |

## 7. Fonts, radius, shadow and spacing

### Fonts

- No web font is loaded: no `@font-face`, no font link in `index.html`, no font override in `@theme`. The built stylesheet shows Tailwind's defaults: sans `ui-sans-serif, system-ui, sans-serif` plus emoji fallbacks, mono `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`.
- `body` sets `font-feature-settings: "rlig" 1, "calt" 1`.
- `.mono-data` (76 uses) is `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace` with tight tracking and tabular figures. `font-mono` is written 512 times in component code.
- The code editors set the same mono stack at 12px with 20px lines. Plotly charts ask for `system-ui, sans-serif`.
- Type sizes are Tailwind's defaults (12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72px). I did not count size usage; that belongs to the component recon.

### Radius

`--radius` is `0.625rem` (10px); the layered block's `0.5rem` is shadowed. The scale: `rounded-sm` 6px, `rounded-md` 8px, `rounded-lg` 10px, `rounded-xl` 14px, `rounded-2xl` 18px, `rounded-3xl` 22px, `rounded-4xl` 26px. Bare `rounded` is Tailwind's 4px and `rounded-xs` 2px, neither tied to `--radius`. Usage in component code: bare `rounded` 515, `rounded-lg` 339, `rounded-md` 308, `rounded-full` 219, `rounded-xl` 47, `rounded-sm` 45. `DESIGN.md` states 8px as the standard base; the code is at 10px. Fixed radii outside the scale: 6px rail buttons, `0.5rem` React Flow controls and minimap, 999px scrollbar thumbs, 8px in chart dialogs.

### Shadow

No shadow tokens are defined; Tailwind's defaults apply (black at 5 to 25 percent). Usage: `shadow` 43, `shadow-lg` 42, `shadow-sm` 35, `shadow-md` 13, `shadow-xs` 8, `shadow-2xl` 8, `shadow-xl` 7. Custom shadows: the Flow glow (pink and cyan, `index.css` 540 to 566 and 645 to 663) and `0 1px 3px 0 rgb(0 0 0 / 0.1)` on React Flow controls.

### Spacing and breakpoints

Tailwind's default 4px unit (`--spacing: .25rem` in the build) and default breakpoints (640, 768, 1024, 1280, 1536px); `index.css` overrides neither. `AccountControls` uses one arbitrary breakpoint, 1800px, for the terminal toolbar label. Fixed sizes in CSS: 42px rail, 32 by 30px rail button, 10px scrollbars (6px thin), 320px side panel, 12px Flow handles.

## 8. Hard-coded colour

### Method and limits

A script (kept outside the repository) read every `.ts`, `.tsx` and `.css` file under `frontend/src` and counted:

- Palette classes: a colour utility prefix (`text`, `bg`, `border` and its sides, `ring`, `ring-offset`, `fill`, `stroke`, `from`, `to`, `via`, `divide`, `outline`, `decoration`, `shadow`, `accent`, `caret`, `placeholder`) followed by a Tailwind hue and shade, with any variants and optional opacity. White and black utilities counted separately.
- Hex literals of 3, 4, 6 or 8 digits; all-digit 3 and 4 digit matches are kept only where they look like a colour, so issue numbers in comments are not counted.
- `rgb()`, `rgba()`, `hsl()`, `hsla()`, `oklch()` with numeric arguments.
- Arbitrary-value colour utilities such as `bg-[#1e1e1e]` or `text-[hsl(...)]`.
- `dark:` variants on a colour utility (palette or token).
- JSX `style={{ }}` blocks that set a colour property.

Tests are files with `.test.` in the name or under `test/`, `evals/` or a `fixtures/` folder. The two generated glyph files in `lib/trading/` are left out. Class names assembled at runtime and colours inside third-party packages are not seen. A plain `grep` of palette classes agreed with the script on the four files I spot-checked.

### Totals

| Measure | All 1,311 files | Non-test component and library code (837 files) | `index.css` |
| --- | --- | --- | --- |
| Palette classes with a hue | 2,265 | 2,219 in 175 files | 31 (selectors of the Analyze patches) |
| White or black utilities | 88 | 82 | 0 |
| Hex literals | 744 | 490 | 14 |
| `rgb` / `hsl` / `oklch` literals | 448 | 156 | 239 (mostly the token definitions) |
| Arbitrary-value colour utilities | 64 | 43 | 12 |
| `dark:` colour variants | 330 | 324 in 86 files | 0 |
| of which on a palette class | 288 | 288 | 0 |
| Inline `style` blocks setting a colour | 63 | 62 in 28 files (206 `style` blocks in all) | 0 |
| of which a literal written in the block | 5 | 1 by a strict reading, 4 by a loose one | 0 |

- 237 of the 837 non-test files hold at least one palette class, hex or colour-function literal. 97 hold ten or more. The 30 worst hold 1,363 of the 2,947 total; the 60 worst hold 1,989.
- 73 of the 116 non-test files under `pages/` carry palette classes.
- For scale, the same code has about 5,850 token colour utilities in 437 files: `text-muted-foreground` 2,721, `bg-muted` 565, `border-border` 391, `text-foreground` 347, `text-destructive` 299, `bg-background` 166, `bg-accent` 162, `bg-primary` 154, `text-primary` 145, `bg-card` 112.
- Almost all inline style colours take their value from script: a chart series colour, a user-chosen drawing colour, a heatmap intensity.

Palette classes by property: text 1,111, background 744, border 272, gradient stops 74, other 18.

Palette classes by hue: amber 397, emerald 318, green 305, red 297, rose 219, blue 124, cyan 101, purple 94, yellow 82, orange 64, pink 56, violet 50, sky 46, gray 25, teal 11, slate 11, indigo 10, others 9. Two parallel pairs carry the same up and down meaning: green with red (602) and emerald with rose (537).

By area (non-test, palette classes with a hue):

| Area | Palette classes | Files with any |
| --- | --- | --- |
| `pages/` | 1,211 | 75 |
| `components/flow/` | 267 | 22 |
| `components/strategy-builder/` | 248 | 11 |
| `components/agent/` | 180 | 34 |
| `components/trading/` | 171 | 27 |
| `components/portfolio/` | 44 | 3 |
| `components/playground/` | 39 | 4 |
| `lib/` | 22 | 2 |
| `components/ui/` | 11 | 7 |
| `components/option-chain/`, `types/`, `components/auth/`, `components/scalping/` | 24 together | 6 |
| `components/layout/` | 2 | 1 |

The shared layer is nearly clean. `components/layout/` has only the purple mode badge. In `components/ui/` the hard-coded colour is: `alert.tsx` (the amber `warning` variant, 8 classes), `progress.tsx` (`bg-green-500`, `bg-yellow-500`, `bg-red-500` by percentage), the three code editors, `text-white` on the destructive Button and Badge, and `bg-black/50` overlays behind Dialog, Sheet and AlertDialog. The shared components also carry 26 `dark:` variants: 22 on tokens (`dark:bg-input/30`, `dark:hover:bg-accent/50`, `dark:bg-destructive/60`) and 4 on the amber classes of the Alert warning variant.

### The 30 files with the most hard-coded colour

Total is palette classes (hue, white or black) plus hex plus colour-function literals. `index.css` is left out of the ranking: it is the token file (31 palette selectors, 14 hex, 239 function literals). Examples give the line number.

| # | File | Total | Palette | Hex | rgb/hsl | `dark:` | Two examples |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `components/flow/panels/NodePalette.tsx` | 120 | 112 | 8 | 0 | 0 | `text-orange-500` (110); `#0088cc` (496) |
| 2 | `pages/Positions.tsx` | 88 | 88 | 0 | 0 | 1 | `bg-cyan-500/20` (145); `text-cyan-600` (145) |
| 3 | `pages/WebSocketTest.tsx` | 87 | 87 | 0 | 0 | 0 | `bg-emerald-400` (144); `bg-amber-400` (145) |
| 4 | `pages/Profile.tsx` | 67 | 67 | 0 | 0 | 18 | `bg-zinc-500` (84); `bg-slate-500` (85) |
| 5 | `pages/StrategyPortfolio.tsx` | 63 | 63 | 0 | 0 | 20 | `bg-emerald-500/20` (161); `text-emerald-700` (161) |
| 6 | `pages/Dashboard.tsx` | 61 | 61 | 0 | 0 | 8 | `text-green-600` (50); `dark:text-green-400` (50) |
| 7 | `pages/PortfolioBacktesterResults.tsx` | 53 | 41 | 10 | 2 | 0 | `text-emerald-500` (51); `#3b82f6` (325) |
| 8 | `components/flow/panels/ConfigPanel.tsx` | 52 | 52 | 0 | 0 | 0 | `text-blue-400` (103); `text-yellow-400` (104) |
| 9 | `components/strategy-builder/PositionsPanel.tsx` | 47 | 47 | 0 | 0 | 11 | `text-emerald-600` (82); `dark:text-emerald-400` (82) |
| 10 | `pages/WebSocketOrder.tsx` | 47 | 47 | 0 | 0 | 0 | `bg-emerald-400` (73); `bg-amber-400` (74) |
| 11 | `components/ui/python-editor.tsx` | 45 | 0 | 28 | 17 | 0 | `#e5e5e5` (27); `rgba(56, 189, 248, 0.2)` (29) |
| 12 | `pages/OptionChain.tsx` | 41 | 41 | 0 | 0 | 0 | `bg-green-500/30` (209); `bg-red-500/30` (210) |
| 13 | `components/strategy-builder/TemplateGrid.tsx` | 40 | 40 | 0 | 0 | 7 | `bg-emerald-500` (22); `border-emerald-500/50` (23) |
| 14 | `pages/Analyzer.tsx` | 40 | 40 | 0 | 0 | 0 | `bg-cyan-500/10` (63); `text-cyan-600` (63) |
| 15 | `pages/SectorRotation.tsx` | 40 | 12 | 28 | 0 | 4 | `bg-emerald-500/15` (94); `#6366f1` (66) |
| 16 | `pages/Playground.tsx` | 39 | 39 | 0 | 0 | 3 | `text-sky-400` (121); `text-emerald-400` (123) |
| 17 | `components/ui/log-viewer.tsx` | 36 | 0 | 20 | 16 | 0 | `#111827` (54); `rgba(56, 189, 248, 0.2)` (57) |
| 18 | `components/strategy-builder/PnLTab.tsx` | 35 | 35 | 0 | 0 | 10 | `bg-emerald-500/20` (63); `text-emerald-700` (63) |
| 19 | `pages/GEXDashboard.tsx` | 35 | 14 | 14 | 7 | 0 | `text-red-500` (686); `#e0e0e0` (193) |
| 20 | `components/strategy-builder/ManualLegBuilder.tsx` | 32 | 32 | 0 | 0 | 11 | `from-emerald-500/15` (325); `to-blue-500/15` (325) |
| 21 | `components/strategy-builder/PayoffChart.tsx` | 32 | 0 | 18 | 14 | 0 | `#1a1530` (77); `rgba(148,163,184,0.18)` (81) |
| 22 | `pages/Scalping.tsx` | 32 | 32 | 0 | 0 | 1 | `text-green-600` (268); `text-red-600` (268) |
| 23 | `components/portfolio/MetricGuide.tsx` | 31 | 31 | 0 | 0 | 0 | `bg-emerald-500/15` (41); `text-emerald-400` (41) |
| 24 | `pages/SipBacktesterResults.tsx` | 31 | 28 | 3 | 0 | 12 | `text-emerald-600` (60); `#10b981` (82) |
| 25 | `pages/HealthMonitor.tsx` | 29 | 27 | 2 | 0 | 4 | `text-green-500` (94); `#3b82f6` (159) |
| 26 | `pages/Holdings.tsx` | 29 | 29 | 0 | 0 | 1 | `bg-amber-500/10` (218); `border-amber-500/30` (218) |
| 27 | `pages/Home.tsx` | 29 | 29 | 0 | 0 | 7 | `hover:border-emerald-500/40` (262); `bg-emerald-400` (264) |
| 28 | `components/trading/QuoteHeader.tsx` | 28 | 28 | 0 | 0 | 0 | `bg-purple-500/20` (24); `text-purple-400` (24) |
| 29 | `pages/strategy/Detail.tsx` | 28 | 28 | 0 | 0 | 5 | `text-red-600` (121); `text-amber-600` (122) |
| 30 | `lib/trading/profileSettings.ts` | 26 | 0 | 26 | 0 | 0 | `#8892a6` (62); `#2962ff` (131) |

Next in line: `pages/GammaDensity.tsx` (26), `pages/OrderBook.tsx` (26), `components/strategy-builder/Simulators.tsx` (25), `pages/IVSmile.tsx` (25).

What the palette classes are doing, from the lines read: profit and loss figures (`text-green-600 dark:text-green-400`, `text-emerald-600`, `text-red-600`, `text-rose-500`); buy and sell badges and buttons (`bg-green-500`, `bg-red-500`); status dots and connection states (`bg-emerald-400`, `bg-amber-400`, `bg-red-500`); warning banners (`bg-amber-500/10 border-amber-500/30`); exchange and product tags in rainbow tints (`pages/Analyzer.tsx` lines 62 to 75, `pages/Positions.tsx`, `components/trading/QuoteHeader.tsx`); category icons in the Flow node palette and admin index tiles; the mode badge.

## 9. How much of a new palette lands through tokens alone

### Lands by editing token values in `index.css`

Replacing the values in the unlayered `:root`, `.dark` and `.analyzer` blocks (lines 171 to 248 and 340 to 378) changes, with no component edit:

- Page ground, cards, popovers, menus, dialogs, sheets, tooltips, inputs, selects, tabs, tables, borders, focus rings: the 35 shared components in `components/ui/` except the items listed below, and the layout shell (`Navbar`, `Layout`, `MobileBottomNav`, `Footer`).
- Roughly 5,850 token utilities in 437 files: all neutral text, muted labels, quiet fills, primary and destructive buttons.
- The charting terminal's chrome (toolbar band, drawing rail, bottom bar, data window) through `--oa-*`, and every `openalgo-charts` canvas's background, grid, axes, crosshair, line and area accent through `buildChartTheme`.
- Agent dashboard charts (`--series-*`) and embedded agent apps (`hostContext.ts`).
- Radius everywhere `rounded-sm` to `rounded-4xl` is used, by changing `--radius`. Not the 515 bare `rounded`.
- Native controls and scrollbars, through `color-scheme` (the scrollbar thumb itself is a literal slate).
- A new Analyze palette for all of the above, by rewriting `.analyzer`.

Neutral surfaces and the primary accent are therefore almost entirely token-driven. A designer can change the whole grey scale, the accent and the Analyze hue and see it across the shell and the shared components at once.

### Needs stylesheet work beyond values

- New tokens for meaning: profit, loss, buy, sell, success, warning, info, each with a foreground, defined for all three palettes and mapped in `@theme`. Without the mapping the utilities do not exist, which is the state today.
- Font, shadow and breakpoint tokens, if the new design sets any; none exist now.
- Remove the layered first token system and the `.sandbox` block, and fix or drop the 19 dead `hsl(var(--token))` rules (Flow canvas, handles, controls, minimap, node edges, status dots, thin scrollbar).
- Delete the two Analyze patch blocks (lines 380 to 444) once the classes they target are gone; until then they keep repainting `text-red-600` and the amber alert in the old violet-tuned values.
- Define `--node-*` and `--oscript-*` for Analyze.

### Needs component or page edits

- Everything coloured for meaning: 2,219 palette classes in 175 files and 82 white or black utilities. Profit and loss, buy and sell, status, warnings and tags will stay Tailwind green, emerald, red, rose and amber until each is replaced. 73 of 116 page files are affected; the 30 files in section 8 are 46 percent of it.
- 324 `dark:` colour variants in 86 files, 288 of them on palette classes. These also fire in Analyze.
- Shared components with literals: Alert `warning` variant, Progress, the destructive Button and Badge (`text-white`), overlay `bg-black/50`, and the three CodeMirror editors.
- The mode badge's purple in four files; better solved by using `AccountControls` in the three hand-built headers or by a badge variant.
- The four files using `text-destructive-foreground`, and the 15 Flow node files using `text-buy`, `bg-buy`, `text-sell`, `bg-sell`: these start working by themselves once the tokens are mapped, so check them when that happens.
- All eleven Plotly files: each carries its own palette and its own Analyze branch (section 5.2). One shared Plotly theme module reading tokens would replace eleven copies.
- The fixed chart colours: `lib/trading/returnTone.ts` (the up and down pair), `volumeColor()`, `comparisonColors.ts`, the legend and marker constants, and the series colours in the straddle, health, P&L, strategy, portfolio and sector pages (section 5.1 table).
- The Flow editor: `NodePalette.tsx`, `ConfigPanel.tsx`, edge colours, the glow.
- Sonner: `richColors` and the missing theme provider (5.6).
- The accent picker in Profile (palette swatches, eight of twelve typed names) if accents change.
- `index.html` `theme-color`.

Put plainly: a new neutral scale, accent, radius and Analyze hue land through tokens alone. Every colour that means something to a trader (gain, loss, side, status, warning) and every chart series does not, because the app has no working tokens for them today.

## 10. `DESIGN.md` against the code

`DESIGN.md` is the standard the app is being moved toward. Its Tokens and Theme parity sections describe several things the code does not yet do:

| `DESIGN.md` says | Code today |
| --- | --- |
| Tokens `profit`, `loss`, `buy`, `sell`, `success`, `warning`, `info` exist with utilities | `profit`, `loss`, `buy`, `sell` are unmapped HSL triplets nobody reads; `success`, `warning`, `info` are not defined |
| Every token is one complete `oklch()` colour and is mapped in `@theme` | two systems coexist; trading and `destructive-foreground` tokens are triplets and unmapped |
| `--radius` is 8px | `0.625rem`, 10px |
| `muted-foreground` light `oklch(0.52 0 0)`; `input` `oklch(0.62 0 0)` / `oklch(0.55 0 0)`; `ring` `oklch(0.55 0 0)` / `oklch(0.708 0 0)`; `destructive` light `oklch(0.55 0.22 27)` | `0.556`; `0.922` and white at 15 percent; `0.708` and `0.556`; `oklch(0.577 0.245 27.325)` |
| Analyze `primary-foreground` is `oklch(0.16 0.02 280)` on the violet (6.6 to 1) | `oklch(0.98 0 0)`, which I calculate at 2.8 to 1 |
| Analyze is repainted through tokens alone, no `!important` on a palette class | lines 396 to 444 are exactly that |
| No palette class or hex literal in component code | 2,219 and 490 |
| One module hands every chart its palette | true for `openalgo-charts` chrome only; Plotly and series colours are per page |
| Components need no `dark:` colour variants | 324 |
| The store offers no accent the stylesheet does not define | the type lists stone, red, rose, yellow with no rule; the picker does not offer them |
| Badge variants `profit`, `loss`, `buy`, `sell`, `warning`, `success`; Button `buy`, `sell`; Alert `info`, `success` | Badge has default, secondary, destructive, outline; Button has default, destructive, outline, secondary, ghost, link; Alert has default, destructive, warning |

## 11. Risks for the redesign

1. Meaning colours have no token. Any mock-up that defines profit, loss, buy, sell, warning and success will need those tokens created and about 2,300 class edits before it is true on screen.
2. Analyze inherits every `dark:` class. A design for Analyze that is not simply "dark with a different hue" (for example a light Analyze palette) breaks on the 324 `dark:` variants and on every `isDark` branch that treats Analyze as dark (`useIsDarkTheme`, the editors, Plotly pages, `chartTheme`, `hostContext`).
3. The Analyze patches are global and `!important`. Until removed they override palette classes app-wide in Analyze and will fight a new palette.
4. Contrast today, by my calculation: the Analyze primary button (near-white on `#8a8aff`) is about 2.8 to 1; the green, blue, violet, slate, gray and neutral accents in dark are 2.5 to 3.3 to 1 for button text; light `muted-foreground` is 4.7 on white and 4.3 on `muted`. New values should be checked the same way.
5. `hsl(var(--token))` silently fails. Any new CSS or arbitrary class written that way against an `oklch()` token paints nothing. A guard test exists (`components/trading/tokens.test.ts`) with three known offenders.
6. Utilities that are written but emit nothing (`text-buy`, `bg-sell`, `text-destructive-foreground`) will switch on the moment their tokens are mapped, changing Flow nodes and four other places without a code change there.
7. Toast colours follow the operating system, not the app theme (read from code, not observed).
8. The charting terminal treats `--primary` as its accent. A louder primary recolours the chart line, the crosshair pills, the selected rail tool and the focused pane frame together. `buildChartTheme` falls back to `--foreground` for the pill when primary fails 4.5 to 1.
9. `--border` in dark is white at 10 percent. Code that needs an opaque colour (the chart) goes through `rasterize()`, which preserves alpha; a new opaque or translucent border changes how axis lines and the chart's dialog borders read.
10. Analyze leaves `--node-*` and `--oscript-*` at their light values, and the saved `appMode` paints public and login pages violet after an Analyze session.
11. Mode does not sync across tabs or devices; the badge can be stale until reload. If the redesign makes the mode indicator more prominent, that staleness becomes more visible. This is existing behaviour and out of scope to change.
12. Constraints from `CLAUDE.md` that the skin must respect: no icons or emoji in text; the words Sandbox, Live and analyzer mode, never "paper trading" or "arm"; on the charting terminal the Dashboard link, mode switch, theme toggle and profile menu stay visible at every width and the row fits at 1366px; three looks from one token source with the theme toggle disabled in Analyze; no brand names in the terminal.

## 12. Not read, and limits

- Not run: the app, a dev server, tests or a browser. Statements about what the browser does with invalid declarations, cascade layers and Sonner's theme come from the code and the CSS rules, and from the built stylesheet where stated.
- Read only at the quoted lines: the Plotly pages, `pages/Profile.tsx`, `pages/Playground.tsx`, `pages/Historify.tsx`, `pages/flow/FlowEditor.tsx`, `components/layout/Navbar.tsx`, `lib/trading/terminal.ts`, the strategy-builder charts, the portfolio charts, the agent view modules.
- Not read: `lib/trading/bottomBar.ts` beyond its `setTheme` lines, `components/trading/railStyles.tsx` beyond one line, the internals of `openalgo-charts`, Plotly, Sonner, `next-themes` and the two agent UI libraries, `docs/design/current-design.md`, `docs/design/ui-audit.md`, and the design eval suite.
- Contrast ratios and bracketed hex values are my own conversions from `oklch()`; they are not in the source.
- The colour counts come from pattern matching and are exact for the patterns described, not a parse of the code. The split between "strict" and "loose" literal inline styles is noted where it matters.
- An earlier report at this path was replaced. Its totals for palette classes, hex, colour functions and `dark:` variants matched this run's to within one.
