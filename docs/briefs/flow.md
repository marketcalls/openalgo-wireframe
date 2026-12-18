# Flow: design brief

For the v3 redesign of the Flow pages: the workflow list, the keyboard shortcuts page and the node editor. Written 17 Dec 2026 from the app source (read only), the recon reports and the trader docs. It is a brief for drawing, not a build spec.

Routes covered:

| Route | Page file | What renders |
| --- | --- | --- |
| `/flow` | `pages/flow/FlowIndex.tsx` (806 lines) | Workflow list, Create, Import and Webhook Settings dialogs |
| `/flow/shortcuts` | `pages/flow/FlowKeyboardShortcuts.tsx` (137 lines) | Static reference of editor keys and tips |
| `/flow/editor/:id` | `pages/flow/FlowEditor.tsx` (1001 lines) with `components/flow/panels/NodePalette.tsx` (652), `components/flow/panels/ConfigPanel.tsx` (3476), `components/flow/panels/ExecutionLogPanel.tsx` (174), `components/flow/nodes/*.tsx` (62 node cards on `BaseNode.tsx`), `components/flow/edges/InsertableEdge.tsx` (198), and the shared field parts `OrderFields.tsx`, `OrderPriceFields.tsx`, `TemplatableField.tsx`, `IndicatorParamsFields.tsx`, `CustomLegsFields.tsx`, `MarginPositionsFields.tsx` | Full-screen node editor: header, toolbar, palette, canvas, node inspector, execution log |

Registration: `App.tsx:298-299` (`/flow` and `/flow/shortcuts` inside the standard `Layout`: navbar, centred `container mx-auto px-4 py-6 pb-24 md:pb-6`, footer, phone bottom nav) and `App.tsx:358` (`/flow/editor/:id` inside `FullWidthLayout`: `h-screen flex flex-col overflow-hidden`, no navbar, no footer, no phone bottom nav, `components/layout/FullWidthLayout.tsx:20-29`). Flask: `blueprints/react_app.py:891-910`. Nav entry: `config/navigation.ts:87` ("Flow Editor", profile menu); in v3 it sits in the rail's Automate group (spec section 5), rail key `flow`. State: TanStack Query (`api/flow.ts`, `flowQueryKeys`) and the zustand store `stores/flowWorkflowStore.ts`. Canvas: React Flow (`@xyflow/react`). Trader docs: `openalgo-docs/flow-editor/README.md` and siblings, `openalgo-docs/new-features/flow-visual-strategy-builder.md`. Recon: `recon/pages-terminals.md` sections 3 to 5, `recon/theme-and-modes.md`, `recon/shell-and-routes.md`, `recon/behaviour-contracts.md`.

All frontend paths below are relative to `openalgo/frontend/src/`.

---

## 0. Read this first

Hard rules (from `DESIGN-SPEC.md` section 0 and the memory notes): skin only, every control, field, tab, menu item and message below keeps its words; never run the app; "Live" and "Analyze" for the modes, "Sandbox" for the simulated environment; never "paper trading"; never "arm / armed"; no emoji, no icons inside text, no em or en dashes in copy. The source writes most labels in Title Case ("New Workflow", "Run Now", "Webhook Settings"); keep its words and case verbatim. Sentence case applies to anything new the boards need (board notes, the few proposals in section 4).

**Correction to the first assessment: crypto does apply, in a small way.** The pages never branch on `isCrypto` or `broker_type` (one comment at `FlowEditor.tsx:153` mentions crypto Leverage in the profile menu filter, which is the shared menu hook, not Flow). But `CRYPTO` is in the Flow exchange list (`lib/flow/constants.ts:22`), so it is offered by every Exchange picker in the inspector, by the Schedule Trigger's "Calendar" picker (whose hint names CRYPTO, `ConfigPanel.tsx:543-545`), by the Order Update Trigger's "Exchange (optional)" filter and by the Margin Calculator legs. The spec's rule (7.1) is to draw a crypto row where the source "lists CRYPTO for that feature", so: **one crypto row of three boards for the editor at 1440** (section 3.7), none for `/flow` and `/flow/shortcuts` (no market data there). Details in sections 1.4, 2.4 and 3.4.

What a designer must not miss:

1. **Run Now sends real orders in Live.** It executes the stored graph in the current Live or Analyze mode (`FlowEditor.tsx:328-367`; docs: "Run Now can place live orders when Live is selected; it is not a separate simulation mode"). Today it is hidden in the toolbar's kebab (`FlowEditor.tsx:891-896`). v3 brings it into the toolbar band beside Save and Activate, a short distance from the mode plate (decision E2). It must never look like the primary.
2. **Two facts say whether this automation is live:** the workflow's state ("Workflow active" / "Workflow inactive", today a pill floating at the canvas bottom, `FlowEditor.tsx:958-974`) and the app mode (Live / Analyze, today a badge in the header, `:663-673`). Group them in one glance on every size.
3. **Save first.** Run Now and Activate save dirty edits before acting, and refuse when the save cannot complete (`FlowEditor.tsx:273-300`, message "The canvas kept changing while it was being saved. Stop editing, save, then try again."). The "Unsaved" word (`:840`) is the only dirty cue; keep it next to the name and next to Save.
4. **React Flow draws part of the canvas.** The pannable canvas, the dotted Background (`gap 16`), edges, the selection box, Controls (zoom in, zoom out, fit view, interactivity lock) and the MiniMap are library DOM, restyled only through `.react-flow__*` CSS (`index.css:517-636`). Draw them in v3 tokens, but do not add buttons to Controls or panes to the MiniMap. Nodes, palette, inspector, log, toolbar and status pill are app DOM and free to restyle.
5. **No colour for node categories, money colours only for sides.** Today nodes carry amber, blue, purple, green and cyan category rules (`index.css:501-513, 666-711`) and the palette carries about 112 tint classes plus brand hexes for Telegram, WhatsApp, Slack and Discord (`NodePalette.tsx:496-518`). In v3 blue is buy, orange is sell, green and red are profit and loss, cyan is the Analyzer accent: every category hue collides with a money or mode colour. Categories go neutral (decision E5). BUY and SELL keep the side colours; CE and PE, Entry and Exit, True and False do not.
6. **Nothing below 12px.** Palette tabs are 8px (`NodePalette.tsx:573-590`), node text 8 to 10px (`BaseNode.tsx`, every node card), inspector hints 9 to 10px. All go to 12 at least. Nodes and the palette grow; plan widths for it (section 3.6).
7. **The inspector and the Execution Log share one slot today.** The log hides whenever a node is selected (`FlowEditor.tsx:980-989`). v3 proposal: the log becomes a bottom dock under the canvas (decision E4), so a trader can watch a run while editing a node.
8. **Destructive actions have no confirm, and must not get one in the skin:** Delete workflow (`FlowIndex.tsx:261-270`), Regenerate URL & Secret (`:532-547`, breaks every alert already pointing at the old URL), Delete node (`ConfigPanel.tsx:350-357`), Replace from JSON (has a dialog, no second confirm). Give them the destructive styling (loss) and list the question for the owner (section 5).
9. **Secrets are masked by default.** The webhook secret is a password field, the URL with secret shows `?secret=........`, the example JSON shows 16 dots (`FlowIndex.tsx:418-530`; inspector `ConfigPanel.tsx:699-733`). Draw masked as the default state, revealed only as a second state with the made-up value in section 1.7.
10. **Keys.** Delete or Backspace removes the selected node or edge, Ctrl or Cmd + S saves, Escape deselects, "?" opens the shortcuts page (`FlowEditor.tsx:370-410`). The handler ignores keys only inside `INPUT`, `TEXTAREA` and content-editable elements. Every text field you draw must stay a native input or textarea at implementation. A Backspace on a focused button or select trigger in the inspector already deletes the node (section 5); do not add more custom controls that take focus.
11. **No phone or tablet layout exists for the editor.** At 390 the 224 px palette and the 320 px inspector leave no canvas, and the header overflows. v3 proposes both (sections 3.6.3 and 3.6.4).
12. **The editor's account cluster is hand-rolled** (`FlowEditor.tsx:661-760`): no broker badge, mode switch without the shared toasts. v3 uses AccountControls (Ca1Y, toolbar variant), as /trading does (decision E1). Flag it; it is the one place this brief moves the editor onto a shared component.

---

## 1. `/flow`: workflow list

### 1.1 Who comes here and what they come to do

A trader who automates with Flow: someone wiring a TradingView or Chartink alert to an order, or running a scheduled options entry, without writing Python. They come to see which workflows are running and what each one last did, to switch one on or off, to copy a webhook URL into the alerting tool, and to start a new workflow or import one from JSON.

### 1.2 Priority

**Above the fold at 1440 x 900, 1024 x 768 and 390 x 844:**

1. Page title "Flow Editor" and the one primary action "New Workflow"; "Import" beside it.
2. Each workflow's name, its active state (the dot) and its last result ("Last: completed", "Last: failed", "No executions").
3. The row's actions menu (Edit, Webhook, Activate or Deactivate, Delete).

**Above the fold at 1440 and 1024, lower on the phone:**

- The description (two lines at most today).
- The updated date.
- At least six rows at 1440, five at 1024.

**Can sit lower, or behind a disclosure:**

- The whole Webhook Settings content (already a dialog).
- On the phone, the description goes to the row's second line, truncated to one line.

### 1.3 Inventory

Every string is quoted exactly as the source prints it. `{x}` is a value.

#### a. Header (`FlowIndex.tsx:649-664`)

| Item | Words | Control | Source |
| --- | --- | --- | --- |
| Title | "Flow Editor" | h1, 24 bold | `:651` |
| Sub line | "Create and manage your trading automations" | muted text | `:652` |
| Import | "Import" (Upload icon) | outline button, opens Import Workflow | `:655-658` |
| New | "New Workflow" (Plus icon) | primary button, opens Create New Workflow | `:659-662` |

#### b. Workflow card (one per workflow, `FlowIndex.tsx:182-293`)

The data per workflow (`api/flow.ts:27-35`): `id`, `name`, `description` (often null: Create sends only a name), `is_active`, `created_at`, `updated_at`, `last_execution_status` (`pending`, `running`, `completed`, `failed`, or null; `database/flow_db.py:115`).

| Part | Content | Source |
| --- | --- | --- |
| Whole card | `role="link"`, `aria-label="Open workflow {name}"`, opens `/flow/editor/{id}` on click, Enter or Space; active card has a green border tint | `:182-197` |
| State dot | 8 px, green when active, muted when not; no word | `:201-206` |
| Name | card title, 16 | `:207` |
| Actions | ghost icon button, `aria-label="Workflow actions"`, menu below | `:209-271` |
| Description | when present, clamped to two lines | `:273-275` |
| Last result | status icon plus "Last: {status}", or "No executions" when null. Icons: completed green check, failed red cross, running spinning loader, pending clock, anything else alert circle (`:66-79`) | `:278-285` |
| Updated | `new Date(updated_at).toLocaleDateString()`, browser locale, right aligned, 12 | `:287-289` |

Actions menu (`:222-270`), in order: "Edit" (opens the editor); "Webhook" (Webhook icon, opens Webhook Settings); "Deactivate" (Pause icon) when active, or "Activate" (Play icon) when not; separator; "Delete" (Trash icon, destructive). **Delete runs at once, no confirm** (`:261-270`). `recon/pages-terminals.md` says there is a delete confirm; the source has none.

#### c. Webhook Settings dialog (`FlowIndex.tsx:296-550`, max width 672, max height 90vh, scrolls)

- Title: Webhook icon + "Webhook Settings". Description: `Configure webhook for "{name}"`.
- Loading: a 24 px spinner centred (`:305-308`). Data missing after load: nothing renders (`:549`).

| Field | Words | Control | Shown when | Source |
| --- | --- | --- | --- | --- |
| Enable | "Enable Webhook" (16 label), helper "Allow external systems to trigger this workflow" | Switch at the right; disabled while enabling or disabling | always | `:313-330` |
| Auth | "Authentication Method" | two choice cards side by side: "Secret in Payload" / "For TradingView, custom scripts"; "Secret in URL" / "For Chartink, fixed-format services". Selected card: primary border and 5% primary ground. Disabled while saving | always | `:333-370` |
| URL | "Webhook URL" | read-only mono input + outline icon button, `aria-label="Copy webhook URL"` | always | `:372-391` |
| URL with symbol | "Webhook URL (with symbol)" | read-only mono input + copy, `aria-label="Copy webhook URL with symbol"`; hint "Replace {symbol} with actual symbol like RELIANCE, INFY, etc." | always | `:393-416` |
| Secret | "Webhook Secret" | password input (mono) with an eye toggle inside, `aria-label` "Show webhook secret" / "Hide webhook secret"; copy button `aria-label="Copy webhook secret"`. Hint: `Append this secret to URL as ?secret=...` (URL mode) or `Include this secret in your webhook payload as "secret" field` (payload mode) | always | `:418-452` |
| URL with secret | "Webhook URL (with secret)" | read-only mono input showing `{url}?secret=........` until the secret is revealed; copy `aria-label="Copy webhook URL with secret"`; hint "Use this URL for Chartink and other services with fixed payloads" | URL mode only | `:455-487` |
| Example | "Example Usage" | muted block, 12 mono `pre`. URL mode: "For Chartink (secret in URL):" then `POST {url}?secret=........`, `Chartink payload (sent as-is):` and the JSON with `"stocks": "RELIANCE,INFY,TCS"`, `"trigger_prices": "2500.50,1800.25,3500.00"`, `"triggered_at": "9:30 am"`, `"scan_name": "My Scanner"`, `"alert_name": "Buy Alert"`. Payload mode: "For TradingView (secret in payload):" then `POST {url}` and the JSON with `"secret": "................"`, `"symbol": "RELIANCE"`, `"action": "BUY"`, `"quantity": 10`, `"price": 2500.50` | always | `:490-530` |
| Regenerate | "Regenerate URL & Secret" (RefreshCw icon; spinner while pending) | outline button, no confirm | always | `:532-547` |

No footer buttons; the dialog's close X is the only way out.

#### d. Create New Workflow dialog (`FlowIndex.tsx:705-737`, default width 512)

Title "Create New Workflow"; description "Give your workflow a name to get started". Field "Workflow Name", text input, placeholder "e.g., Morning Order Automation", Enter submits. Footer: outline "Cancel"; primary "Create" (disabled when the name is blank or while creating; spinner while creating). Success opens the new workflow in the editor (no toast).

#### e. Import Workflow dialog (`FlowIndex.tsx:739-803`, width 512)

Title "Import Workflow"; description "Import a workflow from a JSON file or paste the JSON data". Fields:

- "Upload File": native file input, accepts `.json`.
- Divider with the words "or paste JSON" (uppercase, 12).
- "Workflow JSON": textarea, 160 high, mono, placeholder `{"name": "My Workflow", "nodes": [...], "edges": [...]}`.
- Error line under it in the destructive colour: "Invalid workflow format. Must have name, nodes, and edges." (`:611`), "Invalid JSON format. Please check the workflow data." (`:616`), "Failed to read file" (`:630`).

Footer: outline "Cancel"; primary "Import" (disabled when empty or while importing). Success toasts `Workflow "{name}" imported` and opens the editor (`:595`).

#### f. Toasts (category `flow` unless noted; `utils/toast.ts`)

| Message | Kind | When | Source |
| --- | --- | --- | --- |
| "Workflow activated" / "Workflow deactivated" / "Workflow deleted" | success | row menu | `:91, 102, 113` |
| "Webhook enabled" / "Webhook disabled" | success | dialog switch | `:131, 142` |
| "Webhook URL and secret regenerated" | success | Regenerate | `:153` |
| "Authentication type updated" | success | auth cards | `:164` |
| `{label} copied to clipboard`, label "URL", "Secret" or "URL with secret" | success, category `clipboard` | copy buttons | `:173` |
| `Workflow "{name}" imported` | success | Import | `:595` |
| the server's message | error | any failed call above, and a failed create | `:94` and siblings, `:584, 599` |

#### g. States

| State | Words | Source |
| --- | --- | --- |
| Loading | 32 px spinner centred in `calc(100vh - 3.5rem)` | `:639-645` |
| Error | AlertTriangle icon, "Could not load workflows", the error message or "Something went wrong while loading your workflows.", button "Retry" | `:671-682` |
| Empty | dashed card: Plus icon, "No workflows yet", "Create your first workflow to automate your trading", button "Create Workflow" | `:690-702` |

#### h. What updates live

Nothing over sockets. The list is a query; it refetches after every mutation here and after a Run Now in the editor (`FlowEditor.tsx:362-365`). A "Last: running" row stays as it is until the list is fetched again.

### 1.4 Markets

No market data on this page: no prices, no exchange codes, no currency. Nothing changes per market. The Webhook example JSON names RELIANCE, INFY and TCS and Indian price formats; it is the source's teaching text, keep it verbatim on every board. The updated date follows the browser locale, not the market. No crypto row.

### 1.5 Today's layout and what is wrong with it for a trader

**Layout.** Standard shell (56 navbar, footer, phone bottom nav). Inside the centred `container` (`px-4 py-6`) the page adds its own `mx-auto max-w-6xl px-6 py-8` (`:647`). At 1440 the content is 1104 px wide, centred, with about 168 px blank on each side; the cards are a grid of 1 column, 2 from `sm` (640), 3 from `lg` (1024) (`:684`), so about 357 px each at 1440 and 299 px at 1024. At 390 the content is 310 px wide (two paddings stack: 16 + 24 each side), one card per row, under the phone bottom nav.

**What is wrong:**

1. **Cards for a list.** Six workflows take two rows of tall cards; the facts a trader scans (on or off, last result) sit in different corners of each card and do not line up between cards.
2. **Active is a dot and a faint green border.** Green is profit in v3; a state needs its own treatment.
3. **"Last: failed" is the same size and weight as "No executions".** A failed run should stand out in the list.
4. **The actions are behind a kebab only**, with Delete one click away and no confirm.
5. **Double padding** on the phone (310 px of content on a 390 screen).
6. **The page title says "Flow Editor" on a list.** Keep it (skin only), but the rail and top bar carry the place; the header need not repeat it at 24 bold with 32 px of padding.

### 1.6 Proposed v3 layout

#### 1.6.1 Decisions (flag each on the boards for the owner)

- **L1. A full-width list instead of a card grid.** One row per workflow, every fact in a fixed column, so active state and last result line up. No column headers: the source has none, and inventing them adds words. The row shows exactly the card's content.
- **L2. Active state as a neutral state dot plus the row's strong text.** Active: 8 px dot in `text`, name in 14/600 `text`. Inactive: 8 px hollow ring in `edge`, name in 14/500 `text2`. No green. (If the owner wants a word, "Workflow active" / "Workflow inactive" are the editor's own words; not drawn by default.)
- **L3. Last result as StatusPill (CaV)** with the source words: "Last: completed" tone done, "Last: failed" tone failed, "Last: running" tone working, "Last: pending" tone working, "No executions" tone off.
- **L4. The row menu stays a menu** (Menu, Ca1H) with the four items in source order, "Delete" as a destructive row. No confirm added.

#### 1.6.2 Desktop 1440 x 900

AppShell (Ca39) desktop, rail expanded, `current="flow"`, top bar title "Flow Editor", status strip. Body (1184 x 824 with the 240 rail) on the surface ground:

1. **PageHeader (Ca2S)**, default size, padding 16: title "Flow Editor", sub "Create and manage your trading automations", actions: Button outline 32 "Import" (upload icon), Button primary 32 "New Workflow" (plus icon). About 96 high.
2. **List panel**: SectionPanel (Ca29) with no title band (header hidden) or a 40 band with no words; body is the list. Each row 56 high (two lines), 1 px `grid` separators, hover `raised`, the whole row a link (focus ring on the row):
   - 24: state dot (L2), column 32.
   - Name 14 (L2) over description 12 `text2`, one line, ellipsis; flexible column, min 360.
   - Last result StatusPill (L3), column 200.
   - Updated date 12 mono `text3`, right aligned, column 120.
   - IconButton (Ca1D) 28, `aria-label="Workflow actions"`, opens Menu (Ca1H) 192 wide.
   Six rows take 336; the list ends well above the fold.
3. **Empty**: EmptyState (Ca17) in the list panel: icon `plus`, title "No workflows yet", helper "Create your first workflow to automate your trading", action "Create Workflow". (The header's "New Workflow" stays the primary; the empty state's button is secondary.)
4. **Error**: ErrorState (Ca18), message "Could not load workflows", detail the error or "Something went wrong while loading your workflows.", action "Retry".
5. **Loading**: four skeleton rows (Skeleton, Ca10) in the list panel, local rows at 56 (DataTable has no loading state; books-a did the same).

Dialogs on a scrim layer:

- **Webhook Settings**: Dialog (Ca15) width 672, title "Webhook Settings" with the webhook glyph before it, body:
  - Description line `Configure webhook for "TradingView signals to order"` in 14 `text2`.
  - Enable row: label 16/500 "Enable Webhook" and helper 14 `text2`, Switch (Ca1K) at the right. A 1 px `line` under it.
  - "Authentication Method": two choice tiles, local, 1 px `edge` outline, radius 6, 16 padding, each with title 14/500 and helper 12 `text2`. The selected tile: 2 px `accent` outline and `accentSoft` ground (the current thing). Radio (Ca1M) dot at the tile's left is optional; the source has none, so draw none.
  - Four Field (Ca1O) rows: read-only Input (Ca1E) mono 12 with an IconButton 32 (copy glyph) beside it. The secret field adds an eye IconButton 28 inside the input's right end. Hints under each in 12 `text2`.
  - "Example Usage": local code block, `raised` ground, radius 6, 12 padding, mono 12 / 16, horizontal scroll.
  - "Regenerate URL & Secret": Button danger-outline 32 with the refresh glyph, left aligned at the end (it invalidates every alert using the old URL; colour only, no confirm).
- **Create New Workflow**: Dialog width 512, Field "Workflow Name" with Input 36; footer Button secondary "Cancel", Button primary "Create".
- **Import Workflow**: Dialog width 512: Field "Upload File" (local file row: Button outline 32 "Choose file" look plus the file name in 14 `text2`; at implementation it stays the native input); divider with "or paste JSON" as a micro label between two hairlines; Field "Workflow JSON" with Textarea (Ca1F) mono, 160 high, the error as the Field error (loss 12). Footer "Cancel", primary "Import".

Toasts: Toast (Ca13), top right as the app's sonner Toaster (books-a item 11: top 64, right 64).

#### 1.6.3 Tablet 1024 x 768

AppShell tablet, rail collapsed to 56. PageHeader the same. List: the description column keeps a min of 280; Updated stays. Six rows fit (body 692 high). Webhook dialog 672 wide still fits; its body scrolls inside 90% of the height.

#### 1.6.4 Phone 390 x 844

AppShell phone: PhoneStatusBar, PhoneTopBar (Ca32) title "Flow Editor", body, PhoneBottomBar (Ca33) with `current="menu"` (Flow is not one of the four).

1. Action band, 12 padding: Button outline 44 "Import" and Button primary 44 "New Workflow", side by side, equal width. The sub line "Create and manage your trading automations" above them in 14 `text2`.
2. List: PhoneListRow (Ca52), one per workflow. Line 1: state dot and name (14/600, truncates) at left, updated date 12 mono `text3` at right. Line 2: StatusPill at left, IconButton 44 "Workflow actions" at right. Line 3 (only when a description exists): description 12 `text2`, one line.
3. Webhook Settings becomes a full-height sheet (radius 12 at the top), same order; the two choice tiles stack; copy buttons 44.
4. Create and Import become bottom sheets with 44 controls.

#### 1.6.5 Component map

| Region | Library (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Frame | AppShell (Ca39), Rail (Ca25), TopBar (Ca2I), StatusStrip (Ca2K); phone PhoneTopBar (Ca32), PhoneBottomBar (Ca33), PhoneStatusBar (Ca55) | | standard page |
| Header | PageHeader (Ca2S), Button (CaS) | phone action band | PageHeader has no phone stacking |
| List | SectionPanel (Ca29), StatusPill (CaV), IconButton (Ca1D), Menu (Ca1H), EmptyState (Ca17), ErrorState (Ca18), Skeleton (Ca10); phone PhoneListRow (Ca52) | the 56 high two-line row, state dot | DataTable (Ca2Z) draws a header row the source does not have and has no two-line cell |
| Webhook dialog | Dialog (Ca15), Switch (Ca1K), Field (Ca1O), Input (Ca1E), IconButton (Ca1D), Button (CaS) | choice tiles, code block | no library choice tile or code block |
| Create, Import | Dialog (Ca15), Field (Ca1O), Input (Ca1E), Textarea (Ca1F), Button (CaS) | file row, "or paste JSON" divider | no file input in the library |
| Toasts | Toast (Ca13) | placement wrapper | |

#### 1.6.6 Boards to draw

Desktop 1440 x 900, each in Live dark, Live light, Analyzer: (1) the list with six rows; (2) Webhook Settings open over the list, payload mode, secret hidden; (3) Webhook Settings in URL mode with the secret revealed (second state); (4) Import Workflow with the "Invalid JSON format. Please check the workflow data." error; (5) empty state; (6) error state with the row menu open on a row in a second state of board 1. Tablet: board 1. Phone: list, row menu open, Webhook sheet. No crypto row.

### 1.7 Sample data

Session 17 Dec 2026, 14:35 IST. Broker badge `zerodha`. Username "trader", avatar initial **T** (books-a boards use T). Dates in the browser's `en-IN` short form.

| id | Name | Description | Active | Last result | Updated |
| --- | --- | --- | --- | --- | --- |
| 12 | NIFTY ATM straddle | Sells the NIFTY ATM straddle at 09:20 on weekdays when funds allow. | yes | Last: completed | 17/12/2026 |
| 11 | TradingView signals to order | Places the order a TradingView alert sends, then posts a Telegram alert. | yes | Last: completed | 17/12/2026 |
| 9 | Order fill alert | Sends a Telegram alert when an order in the account fills. | yes | Last: running | 16/12/2026 |
| 8 | RSI dip buy RELIANCE | (none) | no | Last: failed | 15/12/2026 |
| 6 | Chartink breakout scan | (none) | no | No executions | 10/12/2026 |
| 4 | Previous day high breakout SBIN | Buys SBIN when the price crosses the previous day high after 09:30. | no | Last: completed | 02/12/2026 |

Webhook Settings for id 11 (all values made up; `example.com` is a reserved domain):

- Webhook URL: `https://algo.example.com/flow/webhook/q7Vd2KpX9mLw4RtZ8sHc1NbY6fJg3TeA0uQx5WkPo2E`
- With symbol: `https://algo.example.com/flow/webhook/q7Vd2KpX9mLw4RtZ8sHc1NbY6fJg3TeA0uQx5WkPo2E/{symbol}`
- Secret (revealed state only): `4b1e9c07d2a8f53e6c19b70a2d4f8e31c5a96b0d7e2f4183a6c9d05b8e7f1a24`; hidden state shows the password dots.
- Enabled on; Secret in Payload selected (board 2); Secret in URL selected (board 3).

Toast on board 1, second state: "Workflow activated".

---

## 2. `/flow/shortcuts`: keyboard shortcuts

### 2.1 Who comes here and what they come to do

A Flow user at a keyboard who wants to edit faster, or who pressed "?" in the editor. They scan for one key, then go back to the editor.

### 2.2 Priority

**Above the fold at all three sizes:** the back link to the workflow list, the title, and the first section (General) with its three keys.

**Above the fold at 1440 and 1024:** all six sections. The Tips box can sit below the fold at 1024.

**Lower:** Tips on the phone (end of the scroll). Phones have no keyboard; the page stays reachable but is not tuned for it.

### 2.3 Inventory (`FlowKeyboardShortcuts.tsx`)

Header (`:81-93`): ghost icon button (ArrowLeft), `aria-label="Back to flows list"`, links to `/flow`; h1 "Keyboard Shortcuts"; sub "Quick reference for all available keyboard shortcuts".

Sections (`:18-68`), each an h2 (18/600) over a bordered list; each row is the description at left and the keys at right, keys as `kbd` caps 24 high, mono 12, joined by a muted "+" (`KeyBadge`, `:70-76`):

| Section | Keys | Description |
| --- | --- | --- |
| General | Ctrl + S | Save workflow |
| | Escape | Deselect node/edge |
| | ? | Open keyboard shortcuts |
| Canvas Navigation | Scroll | Zoom in/out |
| | Drag | Pan canvas |
| | Ctrl + Scroll | Zoom in/out (precise) |
| Node Operations | Click | Select node |
| | Delete | Delete selected node |
| | Backspace | Delete selected node |
| | Drag from palette | Add new node |
| Edge Operations | Click edge | Select edge |
| | Delete | Delete selected edge |
| | Backspace | Delete selected edge |
| | Drag from handle | Create connection |
| Selection | Click node | Select single node |
| | Click edge | Select single edge |
| | Click canvas | Clear selection |
| Workflow Controls | Ctrl + S | Save changes |
| | Run Now | Execute workflow immediately |

Tips box (`:125-134`), muted ground, title "Tips", bullet list: "On Mac, use Cmd instead of Ctrl for keyboard shortcuts"; "Click the + button on edges to insert a new node between existing nodes"; "Drag nodes to reposition them on the canvas"; "Use the minimap in the bottom-right corner for quick navigation"; "Right-click nodes for context menu options".

No dialogs, toasts, loading, empty or error states. Nothing updates live.

### 2.4 Markets

None. No crypto row.

### 2.5 Today's layout and what is wrong with it

Standard shell; the page column is `mx-auto max-w-3xl px-6 py-8` (`:80`), so 720 px of content centred in a 1248 px container at 1440 (about 360 px blank each side), and six sections stacked with 32 px gaps. At 1440 x 900 only General, Canvas Navigation and part of Node Operations are above the fold; the page is about 1,500 px tall for 19 rows. No `md` or `lg` classes.

What is wrong: one narrow column for a reference sheet that should be read at a glance; gestures ("Scroll", "Drag", "Click edge", "Drag from palette") and a button name ("Run Now") are drawn as key caps, so they read as keys; the Tips sentence about right-click describes a feature the editor does not have (section 5).

### 2.6 Proposed v3 layout

**Decision K1.** Real keys (Ctrl, S, Escape, ?, Delete, Backspace) as Kbd (CaX) caps; gestures and the button name ("Scroll", "Drag", "Ctrl + Scroll" keeps Ctrl as a cap with "Scroll" as a word, "Click", "Drag from palette", "Click edge", "Drag from handle", "Click node", "Click canvas", "Run Now") as 12/500 `text2` words with no cap. Same words, clearer kind. Flag on the board.

**Desktop 1440 x 900.** AppShell desktop, `current="flow"`, top bar title "Keyboard Shortcuts" with breadcrumb "Flow Editor". Body:

1. PageHeader (Ca2S) compact: a local IconButton 32 (chevron-left glyph, `aria-label="Back to flows list"`) before the title "Keyboard Shortcuts", sub "Quick reference for all available keyboard shortcuts". About 72 high.
2. A grid of six SectionPanel (Ca29) tiles on hairlines, three columns by two rows, full width (each about 395 wide with the 240 rail). Each tile: header band 40 with the section title, body rows 36: description 14 at left, keys at right (K1). Tallest tile (four rows) 184; two rows of tiles 368.
3. Tips: a full-width SectionPanel under the grid, header "Tips", body a list of the five sentences in 14 `text2`, 8 px between items, 16 padding. About 180.

Everything fits above the fold at 1440 x 900 (72 + 368 + 180 = 620 of 824).

**Tablet 1024 x 768.** Rail 56; two columns of tiles (three rows, about 552), Tips below, partly below the fold.

**Phone 390 x 844.** AppShell phone with PhoneTopBar title "Keyboard Shortcuts"; the back IconButton 44 at the left of a compact header band; one column of tiles, rows 44; Tips last.

**Component map.** AppShell (Ca39), PageHeader (Ca2S), SectionPanel (Ca29), Kbd (CaX), IconButton (Ca1D). Drawn locally: the row (description plus keys), because KeyValueList (Ca27) puts a mono value at the right and cannot hold caps.

**Boards.** Desktop, tablet, phone, each in three looks. No crypto row.

**Sample data.** None beyond the source text. On Mac boards the caps stay "Ctrl" (the tip explains Cmd).

---

## 3. `/flow/editor/:id`: the node editor

### 3.1 Who comes here and what they come to do

The same trader, building or changing one automation: a trigger (schedule, price alert, webhook, order fill), market data and indicators, conditions, and order nodes, wired on a canvas and configured node by node. They save, test it in Analyze with Run Now, read the execution log, then Activate it so its trigger stays registered; later they come back to tweak a quantity, copy the webhook URL, export the JSON or replace the graph from JSON.

### 3.2 Priority

**Above the fold at 1440 x 900, 1024 x 768 and 390 x 844:**

1. Workflow name and "Unsaved" when dirty.
2. "Workflow active" / "Workflow inactive" and the Live or Analyze plate, side by side or one step apart.
3. Save, Run Now, Activate (or Deactivate); the rest of the actions menu one tap away.
4. The canvas with the whole graph fitted (fit view, max zoom 1).
5. When a node is selected: its inspector header (title, "Configure node", Delete node, close) and its first fields.

**Above the fold at 1440 and 1024, behind a sheet on the phone:**

- The node palette with its six tabs and the first items of the open tab.
- The Execution Log (when shown) with its status pill and the latest lines.
- Canvas Controls and the MiniMap (MiniMap hidden on the phone; see 3.6.4).

**Can sit lower, or behind a disclosure:**

- The inspector's long hints and the "Node ID" block (end of the inspector scroll).
- Export Workflow, Replace from JSON, Keyboard Shortcuts (actions menu).
- The account menu items (profile menu).

### 3.3 Inventory

#### a. Frame and header (`FlowEditor.tsx:647-761`, `h-12`, `bg-card/50`, bottom border)

| Part | Words | Control | Source |
| --- | --- | --- | --- |
| Logo | image + "openalgo" (14/600) | static | `:649-652` |
| Centre label | "Flow Editor" (14/500 muted) | static | `:655-657` |
| Mode badge | "Live Mode" / "Analyze Mode" from `sm` (640) up; "Live" / "Analyze" below. Analyzer: purple fill | badge | `:663-673` |
| Mode switch | Zap icon (Live) or BarChart3 icon (Analyze); `title` and `aria-label` "Switch to Analyze mode" / "Switch to Live mode"; spinner while switching. No toast on switch (unlike AccountControls) | ghost icon button | `:675-695` |
| Theme toggle | Sun or Moon; "Switch to dark mode" / "Switch to light mode"; disabled outside Live | ghost icon button | `:697-704` |
| Dashboard | Home icon + "Dashboard" | ghost small link to `/dashboard` | `:706-712` |
| Avatar | user initial on primary, 32 round, `aria-label="Open profile menu"` | menu trigger | `:714-760` |
| Profile menu | the shared `profileMenuItems` (icons + labels), "Docs" (external link, BookOpen icon), separator, "Logout" (destructive) | menu, 224 wide | `:728-758` |
| Logout | opens the shared "Confirm Logout" dialog (`components/auth/LogoutConfirmDialog.tsx:23, 42`, "Cancel" and the confirm action); failure toasts "Logout failed" (category `system`) | dialog | `:162` |

No broker badge (`recon/shell-and-routes.md`).

#### b. Toolbar (`FlowEditor.tsx:825-918`, `px-4 py-2`, about 49 high)

| Part | Words | Control | Source |
| --- | --- | --- | --- |
| Back | ArrowLeft, `aria-label="Back to flows list"` | ghost icon button to `/flow` (no unsaved guard) | `:828-834` |
| Name | the workflow name | borderless input, 32 high, 256 wide, outline on hover and focus | `:835-839` |
| Dirty | "Unsaved" (12 muted) | text, shown when modified | `:840` |
| Save | "Save" (Save icon; spinner while saving) | outline small; disabled when not modified or saving | `:843-855` |
| Activate | "Activate" (Play icon) | primary small, when inactive; disabled while activating or saving | `:870-882` |
| Deactivate | "Deactivate" (Pause icon) | outline small, when active | `:856-869` |
| Actions | MoreVertical, `aria-label="Workflow actions"` | ghost icon button, menu below | `:884-916` |

Actions menu (`:890-915`), in order: "Run Now" (no icon; disabled while running or saving); "Show Logs" / "Hide Logs" (Terminal icon); "Export Workflow" (Download icon); "Replace from JSON" (FileJson icon); "Keyboard Shortcuts" (Keyboard icon, link to `/flow/shortcuts`).

#### c. Node palette (`components/flow/panels/NodePalette.tsx`, left column `w-56` = 224, `FlowEditor.tsx:923-925`)

Header: "Nodes" (14/600) over "Drag nodes to the canvas" (10 muted) (`:567-568`). Tabs (`:570-590`), 8 px labels, default Trigger: "Trigger", "Action", "Data", "Stream", "Logic", "Util". Each item (`:60-100`) is a button, draggable to the canvas and click-to-add (adds at the canvas centre and selects it, `FlowEditor.tsx:461-474`), `aria-label="Add {label} node"`: a 28 px tinted icon tile, label 12, description 10. No search.

| Tab | Items (label: description) | Source |
| --- | --- | --- |
| Trigger (4) | Schedule: Start on schedule; Price Alert: Trigger on price; Webhook: External trigger; Order Update: Trigger on fill/reject | `:105-135` |
| Action (10) | Place Order: Basic order; Smart Order: Position-aware; Options Order: ATM/ITM/OTM; Multi-Leg: Options strategies; Basket Order: Multiple orders; Split Order: Large order split; Modify Order: Edit order; Cancel Order: Cancel by ID; Cancel All: Cancel orders; Close Positions: Square off all | `:136-208` |
| Data (23) | Get Quote: Real-time quote; Get Depth: Bid/ask depth; Order Status: Check order; History: OHLCV data; Indicator: Any technical indicator; Strategy P&L: Per-strategy realized/unrealized; Prior Period OHLC: Prev hour/day/week/month; Bar Offset: OHLCV N bars back; Open Position: Get position; Expiry Dates: F&O expiry; Intervals: Broker timeframes; Calendar: New day / week / month; Multi Quotes: Multiple symbols; Symbol Info: Get symbol details; Option Symbol: Resolve options; Order Book: All orders; Trade Book: Executed trades; Position Book: All positions; Synthetic Future: Calc future price; Option Chain: Full chain data; Holdings: Portfolio holdings; Funds: Account balance; Margin Calc: Margin required | `:275-438` |
| Stream (4) | Subscribe LTP: Live price stream; Subscribe Quote: Live OHLC stream; Subscribe Depth: Live order book; Unsubscribe: Stop streaming | `:439-469` |
| Logic (9) | Time Condition: Entry/Exit time; Position Check: Check position; Fund Check: Check funds; Price Check: Check price; Time Window: Market hours; AND Gate: All must be true; OR Gate: Any can be true; NOT Gate: Invert condition; Var Condition: Compare any two values | `:209-274` |
| Util (13) | Variable: Store values; Math: Calculate expression; Log: Debug message; Telegram: Send alert; WhatsApp: Send alert; Slack: Send alert; Discord: Send alert; Delay: Wait duration; Wait Until: Wait until time; Group: Group nodes; HTTP Request: API call; Holidays: Market holidays; Timings: Market hours | `:470-560` |

Brand hexes on the four alert tiles: Telegram `#0088cc`, WhatsApp `#25D366`, Slack `#E01E5A`, Discord `#5865F2` (`:496-518`).

#### d. Canvas (`FlowEditor.tsx:927-975`)

- ReactFlow settings: `fitView` with `maxZoom: 1`, snap grid 16 x 16, `deleteKeyCode={null}` (the page's own key handler deletes), animated insertable edges by default, connection line in the primary colour 2 px, `connectionRadius` 30, `connectOnClick` (`:940-953`).
- Background: dots, gap 16, size 1 (`:955`). Controls: React Flow defaults, zoom in, zoom out, fit view, interactivity lock (`:956`). MiniMap: pannable, zoomable, node stroke 3 (`:957`).
- Status pill, bottom centre (`:958-974`): 8 px dot and "Workflow active" (green tint) or "Workflow inactive".
- Today's CSS (`index.css:517-711`): canvas ground is the background colour; handles 12 px, foreground fill, background ring, neon magenta `#e879f9` glow on hover and while connecting, cyan `#22d3ee` when a target is valid; edges `#888888` 2 px, white on hover and select; Controls and MiniMap on card ground, radius 8, 1 px border; nodes glow magenta on hover and cyan when selected.

**Nodes** (`components/flow/nodes/*.tsx`, on `BaseNode.tsx`): a card (radius 8, 1 px border, min width 100 to 140) with a 2 px category rule on the left, a 20 px icon chip, title 12/500, subtitle 9 muted, then data rows (10 px label and mono value on a muted ground, "-" when missing; `NodeDataRow`), side badges at 9 px (`NodeBadge` buy, sell, default), info rows at 9 px. Input handle top centre; output bottom centre; condition nodes have two outputs at 25% and 75% labelled at 8 px.

| Category (rule colour today) | Node cards (title, subtitle, rows) |
| --- | --- |
| Trigger (amber) | Start (schedule label "One-time", "Daily", "Weekly", "Interval"; "Time:" 09:15 or "Every:" 5m; "Days:" as letters, e.g. MTWTF); Price Alert (exchange; Symbol; "LTP Above" etc. with the price; optional LTP; "LTP > {price}"; outputs Yes / No); Webhook ("External Trigger", label); Order Update (status as subtitle, the watch target). Triggers have no input handle |
| Action (blue) | Place Order (exchange; Symbol; side badge; "Qty:"; price type and product; optional LTP); Smart Order (adds "Target Pos"); Options (underlying; Strike, Expiry, side, "Qty:", product and price type, LTP); Multi-Leg (Strategy, Legs, Expiry, side and product); Basket Order ("Multi-order"; Orders count; basket name or "Batch execution"); Split Order (exchange; Symbol; side; quantity and split size); Modify Order ("Edit order"; Order ID; New Price; New Qty); Cancel Order ("By Order ID"); Cancel All ("Orders"; "Cancels all open orders" in the sell colour); Close Positions ("Close" or "Close All"; "Positions"; optional Symbol, Exchange, Product; "Squares off all positions") |
| Condition (purple) | Price ("Condition"; Symbol; Check); Time ("Entry" / "Exit" / "Condition"; Time 09:30; label; outputs Yes / No); Time ("Window"; Start; End; "Outside window"); Position ("Check"; Symbol; Check; "Threshold:"); Fund ("Check"; "Min" with the amount, `toLocaleString()`); Var ("Condition"; left, operator, right); AND ("All conditions must be true", 2 to 5 inputs); OR ("Any condition can be true"); NOT ("Inverts condition"; outputs Yes / No). Outputs True / False unless noted |
| Data (primary, amber, purple-400, green-500, red-500 rules) | Get Quote, Depth ("5-level bid/ask"), Order Status, History, Indicator (indicator name upper case; interval or "Nested"; Symbol or source; output variable), Prior Period OHLC ("Prev Day" etc.), Bar Offset, Position, Expiry, Intervals ("Time frames", "Fetch available intervals"), Calendar ("new day / week / month"), Multi Quotes, Symbol Info, Option Symbol, Order Book, Trade Book, Position Book, Synthetic Future, Option Chain, Holdings ("Portfolio"), Funds ("Account Balance"), Margin Calc ("Risk Check"), Strategy P&L ("realized + unrealized"), Holidays, Timings ("Market hours"); Subscribe LTP ("Real-time"), Subscribe Quote ("Real-time OHLC"), Subscribe Depth ("Order Book"), Unsubscribe ("Stop Stream", red rule) |
| Utility (cyan or muted rule) | Variable (operation, e.g. "Set Value"; Name), Math (purple card; expression; "{output} = ..."; "Configure expression"), Log (level "INFO" etc.), Telegram ("No user" or the message), WhatsApp (recipient or "Self"; message), Slack and Discord ("Saved webhook"), Delay ("Wait Duration"; "Delay"), Wait Until ("Pause execution"; Time 09:30), HTTP Request ("API Call"; method and URL), Group (dashed resizable box, label "Group", six colours) |

Live values on nodes: Price Alert, Place Order and Options show an "LTP" row only when `data.ltp` is set (`PriceAlertNode.tsx:59-64`, `PlaceOrderNode.tsx:50-56`, `OptionsOrderNode.tsx:73-79`). Nothing in the editor sets it today (no socket subscription in `pages/flow`, `components/flow` or the store), so draw it absent.

**Edges** (`components/flow/edges/InsertableEdge.tsx`): smooth-step path, 2 px (3 on hover or selected), `#888888` or `#3b82f6`, dashed "5 5" and animated. A 20 px round "+" button at the midpoint, invisible until the edge is hovered or selected (`:166-176`), opens a 192 wide menu with four submenus (`:21-46`): Actions (Place Order, Smart Order, Options Order, Multi-Leg Options, Close Positions, Cancel All), Logic (Time Condition, Position Check, Fund Check, Price Check, Time Window), Data (Get Quote, Get Depth, Open Position), Utility (Wait Until, Delay, Telegram Alert, Log, Variable).

#### e. Inspector, shell (`ConfigPanel.tsx:237-372, 3464-3472`, right column `w-80` = 320, shown only when a node is selected)

- Header: the node title from `NODE_TITLES` (`:131-195`, e.g. "Schedule Trigger", "Multi-Leg Options", "History Data", "Margin Calculator", "Math Expression"), sub "Configure node" (12 muted), icon button Trash (`aria-label="Delete node"`, destructive, no confirm), icon button X (`aria-label="Close configuration panel"`).
- No-node state (unreachable while the panel only renders with a selection): header "Properties", body "Select a node to configure" (`:308-320`).
- Body: scroll area, 16 padding, 16 between fields; controls 32 high, labels 12, hints 10 (some 9).
- End of body: "Node ID" (12 muted label) over the id in a mono code block.
- Copy toast: `{label} copied` (`:303`).

#### f. Inspector, per node (labels exactly; "templatable" means the field has the payload toggle, see g)

| Panel title | Fields (label: control, options, default, placeholder) and notes | Lines |
| --- | --- | --- |
| Schedule Trigger | "Schedule Type": select Once, Daily, Weekly, Interval (default Daily). "Time": time input 09:15 (not for Interval). Interval: "Repeat Every" number min 1 (default 1) and unit select Seconds, Minutes, Hours (default Minutes). Daily or Weekly: "Run On Days" with ghost quick buttons "Weekdays", "Weekends", "All" and seven 32 px day toggles Mon to Sun (selected filled; default Mon to Fri). Once: "Date". Separator, then switch row "Only during market hours" (default on). When on: "Start" 09:15, "End" 15:15 (time inputs), and "Calendar" (exchange select, default NSE) with hint "The window narrows the exchange's own session; it never reopens a holiday or a weekend. Leave the calendar on the exchange you trade, so MCX and CRYPTO inherit their real hours." | `:374-550` |
| Price Alert | "Symbol" (placeholder RELIANCE); "Exchange" (NSE); "Condition": Greater Than, Less Than, Crosses Above, Crosses Below; "Target Price" (number, step 0.05); "Trigger": Only Once, Every Time; "Expiration": No Expiration, 1 Hour, 4 Hours, 1 Day, 1 Week; bordered switch row "Play Sound" (on); "Alert Message" (placeholder "Custom message") | `:553-651` |
| Webhook Trigger | "Label" (placeholder "TradingView Alert"); separator; spinner while loading; "Webhook URL" read-only 10 mono + copy (`aria-label="Copy webhook URL"`, copies with `/{symbol}` when a symbol is set); "Webhook Secret" with eye toggle and copy; status box "Webhook enabled" (green) or "Webhook disabled" (yellow); with no data: "Save workflow first" (yellow) | `:654-752` |
| Order Update Trigger | "Order ID (optional)" (placeholder 240221025997024) with hint "A literal broker order id. {{variable}} references are not supported here - a trigger has no upstream node to resolve them from. To react to an order this workflow placed, filter by Symbol instead."; "Symbol (optional)" (placeholder NIFTY28OCT2525950CE); note "Set at least one of Order ID / Symbol - an unfiltered watch would fire on every order in the account."; "Exchange (optional)": "Any exchange" plus the exchange list; "Status": Any status change, Open, Trigger Pending, Complete (filled) (default), Rejected, Cancelled; "Trigger": "Once, then stop watching" (default), "Every matching update" | `:754-837` |
| Place Order | "Symbol" (RELIANCE); Exchange; Action; "Quantity" (1); Product; Price Type; price fields; "Output Variable" (placeholder orderResult) with hint "Use {{orderResult.orderid}}" | `:840-891` |
| Smart Order | as Place Order, Quantity min 0, plus "Position Size" (number, 0) with hint "Target position (positive=long, negative=short, 0=use quantity)"; Output (smartResult) | `:894-958` |
| Options Order | "Underlying": "{label} ({exchange})", e.g. "NIFTY (NFO)" (default NIFTY); Expiry (default Current Week; MCX underlyings get month options only); templatable "Strike Offset": ATM, ITM1 to ITM50, OTM1 to OTM50, hint "Must resolve to ATM, ITM1-ITM50 or OTM1-OTM50."; templatable "Option Type": buttons "Call (CE)" (green when selected) and "Put (PE)" (red), hint "Must resolve to CE or PE."; Action; "Quantity (Lots)" with the line "{n} lot(s) x {lot} = {units} units"; Product (default NRML); Price Type; price fields; Output (optionOrder) | `:961-1094` |
| Multi-Leg Options | "Strategy": Iron Condor, Straddle (default), Strangle, Bull Call Spread, Bear Put Spread, Custom; Underlying; Expiry; "Action": BUY / SELL buttons with sub words "Long strategy" / "Short strategy"; "Quantity (Lots)"; Product; Price Type; price fields; Custom note "Custom legs inherit these common product and price fields when omitted. A leg's explicit product, price type, price, or trigger price overrides the common value."; LIMIT note "Applied to every generated leg. A LIMIT order without a positive price is rejected rather than sent at market."; "Strategy Legs:" box in 10 mono (Straddle: "ATM CE {action}", "ATM PE {action}"; Strangle: OTM2 CE, OTM2 PE; Iron Condor: OTM2 CE SELL, OTM4 CE BUY, OTM2 PE SELL, OTM4 PE BUY; Bull Call Spread: ATM CE BUY, OTM2 CE SELL; Bear Put Spread: ATM PE BUY, OTM2 PE SELL; Custom: "Built below, leg by leg." and the legs editor, see h); Output (multiLegOrder) | `:1097-1336` |
| Basket Order | "Basket Name" (placeholder "Morning Portfolio"); "Orders (SYMBOL,EXCHANGE,ACTION,QTY)" mono textarea, placeholder rows `RELIANCE,NSE,BUY,10`, `INFY,NSE,BUY,5`, `SBIN,NSE,SELL,20`; imported list note "This imported per-order list is preserved read-only, including product and price overrides. Converting to CSV keeps only symbol, exchange, action, and quantity so the rows can be edited here." with button "Convert imported orders to CSV"; hint "Supported exchanges: NSE, BSE, NFO, BFO, CDS, BCD, MCX, NCO"; "Product": "By row exchange", MIS, CNC, NRML; Price Type; price fields; Output (basketResult) "Use {{basketResult.results}} in other nodes" | `:1339-1430` |
| Split Order | Symbol; Exchange; Action; "Total Quantity" (100); "Split Size" (50); Product; Price Type; price fields; Output (splitResult) "Use {{splitResult.results}} in other nodes"; "Splits into {n} orders" | `:1433-1511` |
| Cancel Order | "Order ID" (placeholder {{orderResult.orderid}}), hint "Use variable from Place Order" | `:1514-1530` |
| Cancel All Orders | box "Cancels all open orders. No configuration needed." | `:1532` |
| Close Positions | box "Leave Symbol blank to square off every open position. Set it to close only that position; Exchange and Product narrow it further."; "Symbol" (placeholder "Blank = close all positions"); Exchange and Product appear when Symbol is set | `:1535-1565` |
| Modify Order | "Order ID"; box "Symbol, exchange, side and product are read from the live order, so anything left blank here stays as it is."; "New Price" (step 0.05) and "New Quantity", both placeholder "Leave empty to keep" | `:1568-1608` |
| Get Quote, Get Depth, Order Status, Open Position | Symbol (RELIANCE or SBIN), Exchange, Product (Open Position), "Order ID" with "Use variable from Place Order node" (Order Status); Output (quote, depth, orderStatus, position) with hints "Use {{quote.data.ltp}}", "Use {{depth.data.bids[0].price}}", "Use {{orderStatus.data.order_status}}", "Use {{position.quantity}}" | `:1611-1728` |
| History Data | Symbol (SBIN); Exchange; "Interval": 1 Min, 5 Min, 15 Min, 1 Hour, Daily (default Daily); "Days" 1 to 365 (30); Output (ohlcv) | `:1731-1785` |
| Indicator | "Indicator": "{label} ({category})" from 116 entries (default RSI); "Nest on another indicator (optional)" (placeholder {{rsi1.series}}) with hint "Set to compute this indicator over another Indicator node's output (e.g. SMA of RSI) instead of fetching fresh history. Accepts a raw History array too - {{h.data}} uses each row's close. Only single-series indicators (SMA, EMA, RSI, WMA, stdev, highest/lowest, ...) can be nested."; nesting: "Source Field (optional)" (placeholder "blank = auto (value, out0, close)") with "Which field to read from each row, e.g. high, low, out1."; not nesting: Symbol, Exchange, "Interval" text (placeholder "D, 5m, 1h, or a custom Historify interval", default D) with "Any interval your connected broker supports (check the Intervals node) - not a fixed list.", "Source": "Broker API" or "Historify DB (custom intervals: 2m, 4m, W, M, Q)", "Lookback Bars" (min 5, 100); parameters (see h); "Value N Bars Back" (0 to 200, 0) with "0 = latest closed bar. Read it via {{name.at_offset.value}} (or {{name.at_offset.out0}} for multi-output indicators). Prefer this over indexing {{name.series[N]}}, whose offsets shift with Tail Bars."; "Tail Bars" (1 to 200, 5) with "Length of {{ind.series}} - a fixed-length recent-history array so {{ind.series[N]}} can address a specific historical bar."; Output (rsi1) with "Access with {{name.latest.value}}, {{name.previous.value}}, or {{name.series[N]}}. Multi-output indicators (MACD, BBands, ADX, ...) expose out0, out1, ..." | `:1787-1963` |
| Strategy P&L | "Strategy" (placeholder "blank = this workflow's name") with "Order nodes tag their orders with the workflow name, so leaving this blank reports this workflow's own P&L."; Output (spnl) with "Exposes {{spnl.realized}}, {{spnl.unrealized}}, {{spnl.total}}, {{spnl.today_realized}}, {{spnl.open_quantity}}." | `:1965-1990` |
| Prior Period OHLC | Symbol (NIFTY); Exchange; "Period": Previous Hour, Previous Day (default), Previous Week, Previous Month; Source; Output (pdhpdl) with "Exposes {{name.pdh}}, {{name.pdl}}, {{name.pdc}} (also {{name.high}}/low/close/open)." | `:1996-2053` |
| Bar Offset | Symbol; Exchange; Interval; Source; "Bars Back" with "0 = last CLOSED bar, 1 = one bar before that, ..."; Output (bar1) | `:2059-2120` |
| Get Expiry | Symbol (NIFTY); Exchange (NFO); "Instrument Type": Options, Futures, with "Futures and options have different expiry calendars"; Output (expiries) "Use {{expiries.data[0]}}" | `:2125-2169` |
| Multi Quotes, Symbol Info | "Symbols (comma separated)" (RELIANCE,INFY,TCS) or "Symbol" (NIFTY30DEC25FUT); Exchange; Output (quotes "Use {{quotes.results[0].data.ltp}}", symbolInfo "Use {{symbolInfo.data.lotsize}}") | `:2172-2228` |
| Option Symbol | Underlying (NIFTY); Exchange (NSE_INDEX); "Expiry Date" (30DEC25); Strike Offset; "Option Type" buttons "Call" / "Put"; Output (optionSym) | `:2233-2310` |
| Calendar, Intervals, Order Book, Trade Book, Position Book, Holdings, Funds | "Date" with "Leave blank for the current trading session date." (Calendar, with the `{{cal.is_new_week}}` list); Output only for the rest, each with its "Use {{...}}" hint ("Timeframes this broker supports. Use {{intervals.data.minutes}}") | `:2316-2562` |
| Synthetic Future, Option Chain | Underlying (NIFTY); Exchange; "Expiry Date" (25NOV25 / 30DEC25); "Strike Count" (placeholder "10 (empty=full)"); Output (synthFuture, chain "Use {{chain.atm_strike}}") | `:2396-2483` |
| Holidays, Market Timings | "Year" ("Empty = current year"); "Date" ("Empty = today"); Output | `:2486-2531` |
| Margin Calculator | positions editor (see h); Output (marginResult) | `:2565-2580` |
| Subscribe LTP, Quote, Depth | Symbol (RELIANCE); Exchange; Output (ltp "Real-time: {{ltp}}", quote "Use {{quote.ltp}}, {{quote.open}}", depth "Use {{depth.bids[0].price}}") | `:2585-2668` |
| Unsubscribe | "Stream Type": LTP Only, Quote Only, Depth Only, All Streams; Symbol ("Empty = all symbols"); Exchange | `:2673-2705` |
| Delay, Wait Until | "Wait Duration" number plus Seconds, Minutes, Hours; "Target Time" (09:30) with "Workflow pauses until this time", "Label" ("Wait for Entry") | `:2708-2760` |
| Log | "Log Level": Info, Warning, Error; "Message" textarea ("Log message with {{variables}}") | `:2765-2795` |
| Telegram, WhatsApp, Slack, Discord Alert | "Message" textarea ("Order placed for {{orderResult.symbol}}"); Telegram box "Telegram delivery uses the account linked to the workflow owner's API key."; WhatsApp "To (optional)" (placeholder "919876543210 - blank sends to yourself"), "Variables:" box ({{orderResult.orderid}}, {{quote.ltp}}, {{timestamp}}), "Requires the WhatsApp bot to be paired from the /whatsapp page first."; Slack "Posts to the webhook saved on the Slack page. Slack must be turned on from the Alerts page. Messages over 4000 characters are shortened."; Discord the same with Discord and 2000 | `:2797-2870` |
| Variable | "Variable Name" (myLTP) with "Use: {{myLTP}}"; "Operation": Set Value, Get Value, Add, Subtract, Multiply, Divide, Increment, Decrement, Parse JSON, Stringify, Append; then Value ("Value or {{variable}}"), "JSON String", "Source Variable" (quoteData) or "JSON Path" (data.ltp) by operation | `:2873-2953` |
| Math Expression | "Expression" textarea ("({{ltp}} * {{lotSize}}) + {{brokerage}}") with "Supports: +, -, *, /, %, ** (power)"; Output (result) | `:2955-2976` |
| HTTP Request | "Method": five buttons GET, POST, PUT, DEL, PATCH; "URL" (https://api.example.com); "Headers (JSON)"; "Body (JSON)" for POST, PUT, PATCH; "Timeout (ms)" 1000 to 60000 (30000); Output (apiResponse) | `:2980-3055` |
| Time Window | "Start Time" 09:15; "End Time" 15:30; switch row "Invert Condition" / "Trigger outside window" | `:3058-3090` |
| Time Condition | "Condition Type": three buttons Entry (green), Exit (red), Custom (primary); "Operator": "Equals (=)", "At or After (>=)" (default), "At or Before (<=)", "After (>)", "Before (<)"; "Target Time" 09:30; "Label" ("Market Open Entry") | `:3091-3155` |
| Price Condition | Symbol; Exchange; "Field": LTP, Open, High, Low, Prev Close, Change %; "Operator": >, <, =, >=, <=, !=; "Value" (step 0.05) | `:3156-3222` |
| Var Condition | "Left Value" ({{rsi1.latest.value}}); Operator; "Right Value" ("30 or {{pdhpdl.pdh}}"); hint "Compares any two values after {{...}} interpolation - an indicator output, a prior-period level, a workflow variable, or a literal number." | `:3223-3264` |
| Position Check | Symbol; Exchange; Product; "Condition": Has Position, No Position, Qty Above, Qty Below, P&L Above, P&L Below; "Threshold" | `:3268-3322` |
| Fund Check | "Minimum Available Funds" (placeholder 10000) with "Checks if margin is above this" | `:3323-3340` |
| AND Gate, OR Gate, NOT Gate | "Number of Inputs" (2 to 5 inputs); info box "AND Gate" / "Yes only if ALL conditions true" or "OR Gate" / "Yes if ANY condition true"; NOT: box "Inverts the condition. True becomes False, False becomes True." | `:3341-3402` |
| Group | "Group Name" ("Entry Logic"); "Color": Default, Blue, Green, Red, Purple, Orange | `:3403-3445` |
| Any other | info box and "Node Label" ("Enter label...") | `:3447-3462` |

#### g. Shared order fields (`OrderFields.tsx`, `OrderPriceFields.tsx`, `TemplatableField.tsx`)

- **Payload toggle** (every templatable field): a 12 px Braces icon button at the right of the label; `aria-label` "Take {label} from the payload" / "Use a fixed {label}", `title` "Take this value from the payload" / "Pick a fixed value instead". When on, the control becomes a mono text input (placeholder such as `{{webhook.exchange}}`, `{{webhook.offset}}`, `{{webhook.optionType}}`) and the field's hint shows.
- "Exchange": select of NSE, BSE, NFO, BFO, CDS, BCD, MCX, NCDEX, NCO, NSE_INDEX, BSE_INDEX, MCX_INDEX, GLOBAL_INDEX, CRYPTO (`lib/flow/constants.ts:8-23`).
- "Action": BUY / SELL buttons, green or red when selected; hint "Must resolve to BUY or SELL."
- "Quantity": number; hint "A field holding one whole token keeps its type, so this arrives as a number."
- "Product": select MIS, CNC, NRML (codes only; fallback MIS).
- "Price Type": Market, Limit, Stop Loss Limit, Stop Loss Market; hint "Must resolve to MARKET, LIMIT, SL or SL-M."
- "Price" (LIMIT and SL) and "Trigger Price" (SL and SL-M), step 0.05, templatable.
- "Expiry": Current Week, Next Week, Current Month, Next Month; hint "A relative type, an exact date such as 28OCT25, or a reference."

#### h. Editors inside the inspector

- **Indicator parameters** (`IndicatorParamsFields.tsx`): header "Parameters" with ghost "Edit as JSON" / "Use fields"; fields by type (switch row, select, text, number; e.g. RSI "period" 14, MACD 12, 26, 9); JSON mode input (placeholder `{"period": 14}`), errors "Params must be a JSON object, e.g. {"period": 14}" and "Invalid JSON", helper "Raw kwargs passed to the indicator. Use this for {{variable}} references, which are interpolated before the JSON is parsed - the fields view cannot represent them."; empty "This indicator takes no parameters."
- **Custom legs** (`CustomLegsFields.tsx`, Multi-Leg Custom): "Legs" with "{n}/10"; select "Start from a readymade strategy" (Straddle, Strangle, Iron Condor, Bull Call Spread, Bear Put Spread) with hint "Loads that strategy's legs here so you can change strikes, expiries and sides. Replaces the legs below."; empty dashed box "No legs yet. Add one, or load a readymade strategy above and edit it."; each leg a row: chevron, index, mono summary "{action} {qty}x {offset or strike} {expiry} {CE or PE}" (green or red), Duplicate and Remove icon buttons. Expanded: BUY / SELL and CE / PE toggles; "Strike" with modes Offset ("Re-resolved against the underlying on every run") or Strike ("One named contract, used exactly as entered"), a listed-strike select ("Pick a listed strike", ATM marked in amber) or typed input (24500), link "Type a strike or {{variable}}" / "Pick a listed strike"; "Expiry" select ("Pick an expiry") or typed (28OCT25), note "Follows the node, so it rolls to the next expiry.", link "Type a date or {{variable}}" / "Pick a listed expiry"; "Quantity (Lots)", Product, "Price Type", Price, "Trigger Price", "Split Size" ("0 (no split)"). Contract hint: "Loading listed contracts...", "Listed contracts unavailable, so strike and expiry are typed here. They are checked when the workflow is saved.", or "{underlying} {ltp} - ATM {atm}". Outline "Add Leg". Footer "Every leg is placed against the node's underlying. A leg that names its own expiry is how a calendar or diagonal spread is built; leave it on Same as node otherwise." Errors (`lib/flow/customLegs.ts`): "{label} must be a number", "{label} must be at least {min}", "Strike must be greater than 0", "Offset is required", "Use ATM, ITM1-ITM50 or OTM1-OTM50", "Expiry is required", "Use DDMMMYY, e.g. 28OCT25", "{type} needs a price above 0", "{type} needs a trigger price above 0", "Add at least one leg", "At most 10 legs", "Leg {n} is incomplete".
- **Margin positions** (`MarginPositionsFields.tsx`): "Positions" with "Edit as JSON" / "Use fields" (disabled titles "A basket using {{variable}} references can only be edited as JSON", "Fix the JSON before switching to fields"); JSON textarea (`aria-label="Positions JSON"`) with the two helpers in the source; empty "No positions yet. Margin is estimated for the basket as a whole."; "Leg {n}" cards with remove: Symbol (NIFTY25DEC25FUT), Exchange, "Quantity (Lots)" or "Quantity", BUY / SELL, Product, Price Type, Price, Trigger Price; lot lines "Looking up lot size...", "Lot-size lookup failed. Quantity is in units." with Retry, "No lot size is available for this contract; quantity is in units.", "{n} lots x {lot} = {units} units", "{units} units is not a multiple of the {lot}-unit lot." with "Round to {n} lot(s)"; "Add Position"; footer "Up to 50 legs. Margin is estimated for the basket as a whole, so offsetting legs get the hedged requirement."; errors "Symbol is required", "Unsupported exchange", "Action must be BUY or SELL", "Unsupported product", "Unsupported price type", "Quantity must be a positive whole number", "{pt} needs a price above 0", "{pt} needs a trigger price above 0", "Add at least one position", "A basket can hold at most 50 positions", "1 position needs attention" / "{n} positions need attention".

#### i. Execution Log (`ExecutionLogPanel.tsx`, right column `w-80`, shown when Show Logs is on and no node is selected)

- Header (`:86-113`): status icon, "Execution Log", status pill, close (`aria-label="Close execution log"`). Pill words (`:46-57`): "Ready" (idle, muted), "Executing..." (running, amber), "Running in background" (started, amber), "Completed" (green), "Failed" (red).
- Empty (`:118-126`): Terminal icon, "No logs yet", `Click "Run Now" to execute the workflow`.
- Entries: level icon, time `en-US` 24 hour HH:MM:SS mono 12 (`:60-70`), message; error rows red tint, warning rows amber tint.
- Footer (`:165-169`): "{n} log entries" and "{n} errors".

#### j. Dialogs

**Replace from JSON** (`FlowEditor.tsx:763-816`, width 672): title "Replace from JSON"; description "Replaces this workflow's nodes and edges in place. The workflow id, webhook URL and active state are kept, so nothing pointing at this workflow breaks. Export first if you want a copy of the current version."; native file input (read error "That file could not be read. Choose the file again."); textarea 256 high mono, placeholder `{ "name": "...", "nodes": [...], "edges": [...] }`; helper (10) "Validated the same way as Import: a graph that could not run is rejected with the reason, rather than saved to fail later."; error line ("That is not valid JSON.", "Workflow JSON needs a nodes array.", the server's reason, or "Replace failed"); footer outline "Cancel", primary "Replace" ("Replacing..." while busy).

**Confirm Logout**: the shared dialog (as on every page).

#### k. Toasts (category `flow`)

| Message | Kind | When | Source |
| --- | --- | --- | --- |
| "Workflow saved" | success | Save, Ctrl or Cmd + S | `:265` |
| "Saved, but the new trigger could not be registered, so the workflow was deactivated. Activate it again once the trigger is valid." | warning | save of an active workflow whose trigger failed | `:260-262` |
| "Workflow activated" / "Workflow deactivated" | success | toolbar | `:306, 321` |
| the server's message, or "Workflow started" | info | Run Now accepted for background running | `:344` |
| the server's message, or "Execution completed" / "Execution failed" | success / error | Run Now finished | `:352, 354` |
| "Workflow replaced.{ N legacy field(s) upgraded.}" | success | Replace | `:535` |
| "Workflow replaced.{notes} The trigger changed - deactivate and reactivate it." | warning | Replace changed the trigger | `:530-533` |
| "Workflow exported" / "Export failed" | success / error | Export | `:561, 563` |
| "{label} copied" | success | inspector copy buttons | `ConfigPanel.tsx:303` |
| the server's message | error | any failed save, activate, deactivate, run | `:269, 309, 324, 360` |

#### l. States (`FlowEditor.tsx:568-642`)

- **Invalid id**: header with the logo and "openalgo" only; body "Invalid workflow ID" and primary "Back to Workflows" (ArrowLeft).
- **Load error**: same header; "Could not load this workflow" (18/600); the error or "The workflow could not be loaded."; "Editing is disabled so the stored workflow is not overwritten."; small primary "Retry" and small outline "Back to workflows".
- **Loading**: same header; 32 px spinner centred.

#### m. What updates live

No socket subscription anywhere in the editor. The log fills from the Run Now response (all at once on completion; one "info" line when the run was accepted for background running). The status pill changes on Activate and Deactivate. "Unsaved" appears on any canvas or field change. The app mode and theme come from the shared stores.

### 3.4 Markets

**Crypto today: partly.** Facts from the source:

- `CRYPTO` is listed in `EXCHANGES` (`lib/flow/constants.ts:22`) and so in every Exchange select, the Schedule Trigger's "Calendar", the Order Update Trigger's "Exchange (optional)" filter and the Margin Calculator legs. The list is the same for every broker: an Indian broker sees CRYPTO, a crypto broker sees the 13 Indian codes.
- The Calendar hint names CRYPTO (`ConfigPanel.tsx:543-545`). The docs say the calendar knows "CRYPTO never closes" (`flow-editor/node-reference.md:56`), but the "Start" and "End" times (09:15, 15:15) still narrow the window, so a crypto workflow on the defaults runs only in those hours (`flow-editor/market-data.md:340-346`). Times are IST (`new-features/flow-visual-strategy-builder.md`, trigger table).
- Product pickers offer MIS, CNC and NRML whatever the exchange; `defaultProductForExchange('CRYPTO')` returns MIS because `DERIVATIVE_EXCHANGES` leaves CRYPTO out.
- Every default and placeholder is Indian: NSE, NIFTY, RELIANCE, SBIN, 09:15, 15:15, 15:30, NFO underlyings, DDMMMYY dates; the Basket hint lists Indian exchanges only; the option nodes take Indian index underlyings only (`INDEX_SYMBOLS`: NFO, BFO, MCX).
- No currency is shown. The Fund Check card prints `toLocaleString()` (browser locale grouping).
- No `isCrypto` or `broker_type` branch in `pages/flow`, `components/flow` or `lib/flow`.

**What changes per `WORDS-BY-MARKET.md`:**

| Idea | Indian (boards) | Crypto (the crypto row) | Status |
| --- | --- | --- | --- |
| Exchange | codes as mono tags inside selects and on node subtitles | `CRYPTO`, mono tag | Source |
| Product | the code plus a plain word in every Product list: "MIS · Intraday", "CNC · Delivery", "NRML · Overnight" (the code stays the value) | no Product picker on a node whose Exchange is CRYPTO | Approved (finding 4). For Flow this is a **Check**: the node stores MIS for CRYPTO today where the ticket sends NRML, so hiding the picker needs the owner to say which value the node keeps |
| Quantity | "Quantity", "Quantity (Lots)" (option nodes, Indian only) | "Quantity" (whole contracts) | Source; "Quantity" is the neutral word |
| Market hours | "Only during market hours", Calendar NSE, 09:15 to 15:15 | the same controls; the specimen shows Calendar CRYPTO with the switch off (runs 24/7) | Source; no 24/7 word exists in Flow, do not add one |
| Digit grouping | Fund Check "2,00,000" | international on a crypto board ("25,000") | Approved (finding 3) for figures; the card uses the browser locale today |
| Perpetual | not applicable: no Flow surface shows a symbol's expiry | | |

Draw the crypto row (3.7.2) with these values. Nothing from the planned global architecture.

### 3.5 Today's layout and what is wrong with it for a trader

**Layout.** `FullWidthLayout`: the page takes the viewport (`h-screen`, no navbar). A 48 high header (logo, centred "Flow Editor", mode badge, mode switch, theme, Dashboard, avatar), then a toolbar of about 49 (back, name, Unsaved; Save, Activate, kebab), then a row: palette 224, canvas flexible, inspector or log 320. At 1440 x 900 the canvas is 1216 x 803 with nothing selected and 896 x 803 with a node selected. At 1024 x 768 it is 480 x 671 with a node selected. The only responsive class is the badge wording below `sm` (640). At 390 the header overflows, the palette and inspector together are 544 wide, and the canvas collapses to nothing when a node is selected.

**What is wrong:**

1. **Run Now, the one action that can place orders now, is hidden** in a kebab with Export and Keyboard Shortcuts, and has no icon.
2. **State is scattered.** The mode is a badge at the top right; whether the workflow is active is a pill at the canvas bottom, 750 px away; "Unsaved" is a 12 px grey word.
3. **Two bands (97 px) where one would do**, and the centred "Flow Editor" label repeats what the page is.
4. **Text below the floor**: 8 px tabs, 8 to 10 px node text, 9 to 10 px hints. At 1440 the palette tabs are barely legible; at fit-view zoom below 1 the node rows are unreadable.
5. **Colour noise**: five category hues, four brand colours, neon magenta and cyan glows on hover and select, green and red on BUY / SELL, CE / PE, Entry / Exit. None of it maps to the v3 colour roles, and green / red would read as profit / loss.
6. **The log disappears when a node is selected**, so a trader cannot compare the run's output with the node that produced it.
7. **The edge "+" exists only on hover** (a 20 px target), invisible on touch until the edge is tapped.
8. **No phone or tablet layout.**
9. **No broker badge** on a page whose Run Now hits that broker.

### 3.6 Proposed v3 layout

#### 3.6.1 Decisions (flag each on the boards for the owner)

- **E1. Terminal frame with one 40 toolbar band**, like /trading (CLAUDE.md "/trading is a full-screen terminal") and the scalping brief's D1: no rail, no top bar, no status strip; the band holds the Dashboard link at the left and AccountControls (Ca1Y, toolbar variant: broker badge, mode plate, mode switch, theme toggle, avatar) at the right. At implementation the hand-rolled cluster (`FlowEditor.tsx:661-760`) becomes the shared `AccountControls`, which adds the broker badge and the shared mode-switch toasts, and the plate reads "Live" / "Analyze" (the words the editor already uses below 640) instead of "Live Mode" / "Analyze Mode". The logo and "openalgo" stay at the far left; the centred "Flow Editor" becomes a quiet label before the name.
- **E2. Run Now comes out of the kebab** into the band: Button outline 28 "Run Now" with a play-outline glyph, between Save and Activate. Same words, same action, same disabled rules. The kebab keeps Show Logs / Hide Logs, Export Workflow, Replace from JSON and Keyboard Shortcuts; Run Now appears once, in the band.
- **E3. Active state in the band.** StatusPill (CaV) plate, "Workflow active" (tone done) or "Workflow inactive" (tone off), right after the name and "Unsaved". The canvas bottom-centre pill moves there; nothing else floats at the canvas bottom.
- **E4. The Execution Log becomes a bottom dock** under the canvas, between the palette and the inspector, 200 high at 1440 x 900 (160 on tablet), opened and closed by Show Logs / Hide Logs and its close button. The inspector and the log can then be open together. Today's rule (log hidden while a node is selected) is a consequence of the shared slot; this changes when the log is visible, so it needs the owner's yes. Fallback if refused: inspector and log share the right column as today, the log taking the column when no node is selected.
- **E5. Neutral nodes.** No category hues. Every node: `surface` ground, 1 px `line` outline, radius 6, 12 padding. Category shown by the glyph tile (20, `raised` ground, `text2` glyph) and by structure (triggers have no input handle; conditions have two labelled outputs; order nodes show a side Tag). Hover: outline `lineStrong`. Selected: 2 px `accent` outline (the current thing). No glows. Brand tiles (Telegram, WhatsApp, Slack, Discord) use the same neutral tile.
- **E6. Sides keep side colours, nothing else does.** BUY / SELL toggles and side badges: buy and sell (Button buy / sell when selected, outline when not; Tag tone buy / sell soft on nodes). CE / PE, "Call (CE)" / "Put (PE)", "Call" / "Put", Entry / Exit / Custom, GET / POST / PUT / DEL / PATCH: Segmented (Ca1I), neutral. The legs summary text in the custom legs editor: `text`, with the side word as a buy or sell Tag.
- **E7. Condition outputs without hue.** True / Yes handle: filled disc in `text`; False / No handle: hollow ring in `edge`; labels "True" / "False" or "Yes" / "No" (the node's own words) at 12 `text2` under each handle. Today's `text-buy` / `text-sell` classes emit no colour (`recon/theme-and-modes.md`), so this keeps today's look while making it legible.
- **E8. 12 px floor.** Node title 14/500, subtitle 12 `text3`, data rows 12 (label `text2`, value mono `text`), node width 200 (min 176, max 260; Group keeps its resizable box). Missing values show "--" instead of "-", and an unset Price Alert price shows "--" instead of 0 (spec section 0, rule 5). Inspector labels as Field (Ca1O) micro labels; hints 12 `text2`.
- **E9. Palette tabs on two rows.** Six labels at 12 need about 264 px; the palette is 240. Two rows of three tabs (28 high, 12 labels, underline on the current one), drawn locally in the Tabs look.
- **E10. Approved product words** in every Product list (section 3.4).
- **E11. The edge "+" stays hover-only on desktop** (24 button, as source behaviour), and on touch shows whenever its edge is selected (source behaviour already) with a 44 hit area.

#### 3.6.2 Desktop 1440 x 900

Analyzer adds the 4 px draft tape along the top edge (spec 3.4); hairlines between panels dashed in Analyzer.

**Band (40, `canvas` ground, bottom hairline).** Left, fixed: logo mark 20 and "openalgo" (14/600); 16 gap; Button ghost 28 "Dashboard" (home glyph); divider; IconButton 28 back (chevron-left, `aria-label="Back to flows list"`); "Flow Editor" 12 `text3` and a "/" ; name Input 28, 240 wide, borderless until hover or focus, 14/500; "Unsaved" 12/500 `warning` text when dirty (`text3` is too quiet for unsaved work; colour only, same word); StatusPill plate "Workflow active" (E3). Right, fixed: Button outline 28 "Save" (save glyph; disabled when clean); Button outline 28 "Run Now" (E2); Button primary 28 "Activate" (play glyph) or Button outline 28 "Deactivate" (pause glyph); IconButton 28 kebab `aria-label="Workflow actions"`; divider; AccountControls (Ca1Y) toolbar variant with `broker="zerodha"`, initial "T". Measured budget at 1440: left about 640, right about 560.

**Row under the band (860 high):**

1. **Palette, 240 wide**, `surface`, right hairline. Header band 40: "Nodes" 14/600 and "Drag nodes to the canvas" 12 `text3` (two lines, 48 band). Tabs (E9), 2 x 28. Item list, scrolls: rows 44, 12 padding: glyph tile 24 (neutral), label 14/500 over description 12 `text2`; hover `raised`; focus ring. About 16 rows visible; the Data tab (23) scrolls.
2. **Canvas**, flexible (1440 - 240 - 320 = 880 wide with the inspector open, 1200 with it closed). Ground `surface`; Background dots in `grid` colour, gap 16, 1 px (Analyzer: the blueprint grid colour). Edges 2 px `text3`, dashed animated as today (reduced motion: solid); hover `text2`; selected `accent`; connection line `accent` 2 px. Handles 10 px discs on a 20 px hit area, `text` fill with a `surface` ring; while connecting the valid target gets a 2 px `accent` ring (no glow). Controls: bottom-left, a vertical stack of four IconButton 28 on `surface` with a 1 px `line` frame, radius 8, no shadow. MiniMap: bottom-right, 200 x 140, `surface` ground, 1 px `line`, radius 8, nodes `lineStrong`, the selected node `accent`, the viewport mask `canvas` at 60%.
3. **Inspector, 320 wide**, PanelShell (Ca2L) with a custom header band 48: node title 14/600 over "Configure node" 12 `text3`; actions IconButton 28 delete (trash glyph, loss tone) and IconButton 28 close. Body scrolls, 16 padding, 16 between fields, controls 28 (dense form): Field micro labels, Select (SelectTrigger Ca1G + Menu Ca1H), Input (Ca1E), Textarea (Ca1F, mono where the source is mono), Switch rows, Segmented (E6), side toggle (E6). The payload toggle is an IconButton 24 in Field's `aside` slot (state `on` when taking from the payload). Info boxes ("Strategy Legs:", "Cancels all open orders. No configuration needed.", the WhatsApp "Variables:" box) as `raised` blocks, radius 6, 12 padding, 12 text. Status boxes in the Webhook Trigger ("Webhook enabled" / "Webhook disabled" / "Save workflow first") as InlineAlert (Ca14): tone info for enabled (a state, not money, so not profit), tone warning for disabled and for "Save workflow first". At the end: "Node ID" micro label over a mono 12 block on `raised`.
4. **Log dock (E4)**, under the canvas only, 200 high, `surface`, top hairline. Header band 36: "Execution Log" 14/600, StatusPill plate ("Ready" off, "Executing..." working, "Running in background" working, "Completed" done, "Failed" failed), spacer, "{n} log entries" and "{n} errors" 12 mono `text3` (errors in loss when above 0), IconButton 28 close. Body: rows 28, time mono 12 `text3` (column 72), level glyph 16 (info `text3`, warning `warning`, error `loss`), message 12/14 `text`; warning rows on `warningSoft`, error rows on `lossSoft`. Empty: EmptyState (Ca17) small: icon terminal, "No logs yet", helper `Click "Run Now" to execute the workflow`.

**Menus and dialogs.** Kebab menu: Menu (Ca1H) with "Show Logs" (terminal glyph), "Export Workflow" (download), "Replace from JSON" (file-json), separator, "Keyboard Shortcuts" (keyboard) with the Kbd "?" as its shortcut. Edge insert menu: Menu 192 with four submenus (labels "Actions", "Logic", "Data", "Utility") and the items listed in 3.3 d. Replace from JSON: Dialog (Ca15) 672, body description 14 `text2`, file row (local, as on /flow), Textarea mono 256 high, helper 12 `text2`, error as Field error; footer Button secondary "Cancel", Button danger "Replace" (it overwrites the graph; colour only). Toasts: Toast (Ca13), top right.

**States.** Invalid id, load error and loading keep only the band's left end (logo and "openalgo") and AccountControls is absent, as today. Body: Invalid: "Invalid workflow ID" 14 `text2` and Button primary 32 "Back to Workflows". Load error: ErrorState (Ca18) with message "Could not load this workflow", detail the error, plus a 14 `text2` line "Editing is disabled so the stored workflow is not overwritten." and two Buttons 28 "Retry" (primary) and "Back to workflows" (outline), local row (ErrorState has one action). Loading: Spinner (CaZ) 24 centred.

#### 3.6.3 Tablet

**Landscape 1024 x 768.** Band 40 tightens: "openalgo" wordmark hidden (logo mark only), "Dashboard" icon-only with Tooltip (Ca12), "Flow Editor" label hidden, name 192, the rest unchanged (about 980 used). Palette 240 docked. Canvas flexible (464 wide with the inspector open). Inspector 320 docked when a node is selected. Log dock 160. MiniMap 160 x 112.

**Portrait 768 x 1024.** Band as landscape plus "Save" and "Run Now" icon-only with tooltips. Palette becomes a 280 drawer from the left, opened by an IconButton 28 with the palette glyph in the band's left part, `aria-label` "Nodes" (the palette's own title), closing after an item is added. Inspector becomes a 320 drawer over the canvas from the right (radius 0, left hairline, no scrim, so the graph stays visible). Log dock 240 (more height to spare).

#### 3.6.4 Phone 390 x 844 (new; nothing exists today)

PhoneStatusBar (Ca55) 62 at the top.

1. **Band 1 (48, `canvas`)**: IconButton 44 back ("Back to flows list"), IconButton 44 home ("Dashboard"), spacer, AccountControls (Ca1Y) touch variant without the broker badge text (mode plate, mode switch, theme toggle, avatar; the broker badge moves into the profile menu header on this width; flag it).
2. **Band 2 (48, `canvas`, bottom hairline)**: name Input 36 (flexible), "Unsaved" 12 `warning`, StatusPill plate "Workflow active".
3. **Canvas** (about 506 high): fit view; Controls as two IconButton 44 (zoom in, zoom out) and one fit view, bottom-left; MiniMap hidden (it would cover a third of the canvas; it returns from 768 up). Nodes as desktop (200 wide, so a fitted graph zooms out; touch to zoom in).
4. **Action bar (56 + 34 safe area, `canvas`, top hairline)**: Button outline 44 "Nodes" (opens the palette sheet), Button outline 44 "Save", Button outline 44 "Run Now", Button primary 44 "Activate" (or outline "Deactivate"), IconButton 44 kebab. Five items across 390: labels 14, icon-only for "Save" if the row overflows (it fits at 12 px gaps with "Nodes", "Run Now", "Activate" as words).
5. **Sheets** (radius 12 at the top, drag handle, `overlay` ground):
   - Palette sheet, 70% height: "Nodes" header, the six tabs on one horizontally scrolling row (44 targets, 12 labels), item rows 52. Tapping an item adds it at the canvas centre and selects it (source behaviour), which opens the inspector sheet.
   - Inspector sheet, 75% height, over the canvas: the same header (title, "Configure node", delete, close) and fields at 44.
   - Log sheet, 50% height, opened by "Show Logs" in the kebab.
   - Kebab: a bottom menu sheet with the four items.
   - Replace from JSON: full-height sheet.

#### 3.6.5 Component map

| Region | Library component (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Band | AccountControls (Ca1Y, toolbar and touch), Button (CaS), IconButton (Ca1D), Input (Ca1E), StatusPill (CaV, plate), Tooltip (Ca12) | the band, logo mark, "Flow Editor /" label | TerminalToolbar (Ca2N) carries /trading's content; reuse its height, ground and dividers |
| Palette | Tabs look (Ca1J) | header, 3 x 2 tab grid, item rows, neutral glyph tiles | Tabs is one row; no library palette row |
| Canvas furniture | IconButton (Ca1D) for Controls | dotted background, edges, handles, MiniMap, insert "+" | React Flow parts, restyled by CSS only |
| Nodes | Tag (CaT) for sides and codes | the node card (header, rows, handles, outputs) | no library node |
| Insert menu, kebab | Menu (Ca1H) | | |
| Inspector | PanelShell (Ca2L), Field (Ca1O), Input (Ca1E), Textarea (Ca1F), SelectTrigger (Ca1G), Menu (Ca1H), Segmented (Ca1I), Switch (Ca1K), Checkbox (Ca1L), Button (CaS), IconButton (Ca1D), InlineAlert (Ca14) | info boxes, side toggle pair, day toggles, legs rows, Node ID block | |
| Log dock | StatusPill (CaV), IconButton (Ca1D), EmptyState (Ca17) | dock band and rows | DockTabs (Ca1Z) and the Dock tables are /trading's |
| Dialogs | Dialog (Ca15), Textarea (Ca1F), Field (Ca1O), Button (CaS) | file row | |
| States | ErrorState (Ca18), Spinner (CaZ), Button (CaS) | two-button row under ErrorState | ErrorState has one action |
| Toasts | Toast (Ca13) | placement | |
| Phone | PhoneStatusBar (Ca55), AccountControls (touch), Button (CaS 44) | bands 1 and 2, action bar, sheets | PhoneTerminalBand (Ca4W) and PhoneTradeBar (Ca50) carry /trading's symbol and order parts |

#### 3.6.6 Boards to draw

Desktop 1440 x 900, each in Live dark, Live light and Analyzer:

1. **Default**: the sample graph (3.7.1), Multi-Leg Options node selected, inspector open, log closed, workflow active, clean.
2. **Run in Analyze**: same graph, dirty ("Unsaved"), inspector on the Schedule Trigger, log dock open with the success log and "Completed"; toast "Execution completed" (or the sample server message). Live look draws the same state; the Analyzer look is the one this board is for.
3. **Insert and palette**: nothing selected, an edge selected with its "+" menu open on the Logic submenu; palette on the Logic tab.
4. **Webhook Trigger and payload fields**: the TradingView workflow (id 11): Webhook Trigger inspector with URL, masked secret and "Webhook enabled"; second state: Place Order inspector with Exchange, Action and Quantity taken from the payload (`{{webhook.exchange}}`, `{{webhook.action}}`, `{{webhook.quantity}}`) and their hints shown.
5. **Custom legs**: Multi-Leg Options with Strategy Custom, two legs, one expanded, the listed-strike select open.
6. **Replace from JSON** dialog with the error "Workflow JSON needs a nodes array.".
7. **Failure**: log dock with "Failed", an error row, toast "Execution failed"; and the load-error state as a second board.

Crypto row (one row of three looks, labelled "Crypto broker"): board 8, the crypto graph (3.7.2) at 1440, broker `deltaexchange`, Place Order selected.

Tablet: landscape board 1; portrait board 2 with the palette drawer open. Phone: canvas default; inspector sheet open on Multi-Leg Options; palette sheet; log sheet. Each in three looks.

### 3.7 Sample data

Session 17 Dec 2026, 14:35 IST, Thursday. Broker badge `zerodha`. Username "trader", initial **T**. No real names, emails, keys, IPs or account numbers; order ids are made up.

#### 3.7.1 "NIFTY ATM straddle" (id 12, active)

Nodes (positions on a 16 grid, top to bottom):

1. **Start** (Schedule Trigger): Daily, "Time:" 09:20, "Days:" MTWTF; inspector: Schedule Type Daily, Time 09:20, Run On Days Mon to Fri, Only during market hours on, Start 09:15, End 15:15, Calendar NSE.
2. **Fund** (Fund Check): "Min" 2,00,000; inspector "Minimum Available Funds" 200000. Outputs True / False.
3. True: **Multi-Leg** (Multi-Leg Options): Strategy Straddle, Underlying "NIFTY (NFO)", Expiry Current Week, Action SELL ("Short strategy"), Quantity (Lots) 1, Product "NRML · Overnight", Price Type Market, Strategy Legs "ATM CE SELL", "ATM PE SELL", Output Variable multiLegOrder. Card rows: Strategy Straddle, Legs 2, Expiry Current Week, side Tag SELL, NRML.
4. After Multi-Leg: **Telegram** (Telegram Alert): Message "NIFTY straddle sold at {{timestamp}}".
5. False: **Log** (Log): Level Warning, Message "Funds below 2,00,000, straddle skipped".

Edges: Start to Fund; Fund True to Multi-Leg; Multi-Leg to Telegram; Fund False to Log.

Log for board 2 (made up, Analyze):

| Time | Level | Message |
| --- | --- | --- |
| 14:35:02 | info | Workflow started |
| 14:35:02 | info | Fund check passed: available 9,84,215.40 |
| 14:35:03 | info | Multi-leg order placed: NIFTY 29DEC26 26000 straddle, 2 legs |
| 14:35:03 | info | Order ID 26121700041871 (NIFTY29DEC2626000CE SELL 75) |
| 14:35:03 | info | Order ID 26121700041872 (NIFTY29DEC2626000PE SELL 75) |
| 14:35:04 | info | Telegram alert sent |
| 14:35:04 | info | Workflow completed |

Footer: "7 log entries", "0 errors". Log line wording is the executor's and is not in the frontend; these lines are sample text, mark them so on the board. Failure board: last line "Order rejected: insufficient margin" at level error, "1 errors" (source pluralisation), pill "Failed".

#### 3.7.2 Crypto: "BTC perpetual breakout" (crypto row, broker `deltaexchange`)

1. **Start**: Interval, "Every:" 5m; inspector Repeat Every 5 Minutes; Only during market hours **off** (so the Start, End and Calendar fields are hidden, as the source does when off).
2. **Get Quote**: Symbol BTCUSDFUT, Exchange CRYPTO, Output quote.
3. **Price** (Price Condition): Symbol BTCUSDFUT, Exchange CRYPTO, Field LTP, Operator >, Value 98500.
4. True: **Place Order**: Symbol BTCUSDFUT, Exchange CRYPTO, Action BUY, Quantity 1, Price Type Market, no Product picker (Approved finding 4; Check for Flow, section 3.4), Output orderResult. Card: subtitle CRYPTO, Symbol BTCUSDFUT, side Tag BUY, "Qty:" 1, MARKET.
5. **Telegram**: "BTCUSDFUT long at {{quote.data.ltp}}".

A second state on the crypto board: the Schedule Trigger with the switch on and Calendar CRYPTO (Start 09:15, End 15:15 still shown, because they still narrow the window).

---

## 4. Wording conflicts and proposals

No em or en dashes, "arm" or "paper trading" in the Flow copy. The source uses a spaced hyphen as a dash in these strings. Draw the source text; if the owner wants the dash rule applied to hyphens too, these are the proposals (mark "Proposed wording, awaiting approval"):

| Where | Source | Proposed |
| --- | --- | --- |
| Toast (`FlowEditor.tsx:531`) | "Workflow replaced.{notes} The trigger changed - deactivate and reactivate it." | "Workflow replaced.{notes} The trigger changed: deactivate and reactivate it." |
| Hint (`ConfigPanel.tsx:765-767`) | "...references are not supported here - a trigger has no upstream node..." | "...references are not supported here: a trigger has no upstream node..." |
| Note (`ConfigPanel.tsx:780`) | "Set at least one of Order ID / Symbol - an unfiltered watch would fire on every order in the account." | "Set at least one of Order ID / Symbol: an unfiltered watch would fire on every order in the account." |
| Hint (`ConfigPanel.tsx:1825`) | "Accepts a raw History array too - {{h.data}} uses each row's close." | "Accepts a raw History array too: {{h.data}} uses each row's close." |
| Hint (`ConfigPanel.tsx:1869`) | "...(check the Intervals node) - not a fixed list." | "...(check the Intervals node), not a fixed list." |
| Hint (`ConfigPanel.tsx:1943`) | "Length of {{ind.series}} - a fixed-length recent-history array so..." | "Length of {{ind.series}}: a fixed-length recent-history array so..." |
| Hint (`ConfigPanel.tsx:3261`) | "...after {{...}} interpolation - an indicator output, ..." | "...after {{...}} interpolation: an indicator output, ..." |
| Helper (`IndicatorParamsFields.tsx:196`) | "...before the JSON is parsed - the fields view cannot represent them." | "...before the JSON is parsed; the fields view cannot represent them." |
| Placeholder (`ConfigPanel.tsx:2822`) | "919876543210 - blank sends to yourself" | "919876543210, blank sends to yourself" |
| Contract hint (`CustomLegsFields.tsx`) | "{underlying} {ltp} - ATM {atm}" | "{underlying} {ltp}, ATM {atm}" |

Approved word changes to draw (not proposals): the Product lists read "MIS · Intraday", "CNC · Delivery", "NRML · Overnight" (the code stays the value); international digit grouping on the crypto row.

Proposed by this brief (visual, same words): E2 Run Now in the band, E3 active state in the band, E4 log dock, K1 gestures without key caps, L2 the neutral active dot, "Unsaved" in the warning colour.

---

## 5. Found while reading (for the owner; do not draw)

1. **Delete workflow has no confirm** (`FlowIndex.tsx:261-270`), and `recon/pages-terminals.md` says it does. An active workflow with a registered webhook is deleted in one click from the list.
2. **Regenerate URL & Secret has no confirm** (`FlowIndex.tsx:532-547`). Every TradingView or Chartink alert using the old URL stops working at once.
3. **No unsaved-changes guard.** Back, the "?" key, the "Keyboard Shortcuts" item and the Dashboard link leave the editor without asking; no `beforeunload` or route blocker exists in `pages/flow`, `components/flow` or the store. "?" in particular is one keystroke away from losing edits when focus is on the canvas.
4. **Backspace on a focused control deletes the node.** The key handler skips only `INPUT`, `TEXTAREA` and content-editable targets (`FlowEditor.tsx:373-386`). With focus on a select trigger, a BUY / SELL button or a day toggle in the inspector, Backspace or Delete removes the node being configured (no confirm). Escape on an open select also deselects the node and closes the inspector.
5. **The shortcuts page promises a right-click menu** ("Right-click nodes for context menu options", `FlowKeyboardShortcuts.tsx:132`); no context menu exists in the editor (no `onNodeContextMenu` or ContextMenu in `pages/flow` or `components/flow`).
6. **Run Now places orders from a menu item with no icon**, and the editor's mode switch has no toast (unlike AccountControls). Both are covered by E1 and E2 if approved.
7. **The Calendar hint can mislead crypto and MCX traders.** "Leave the calendar on the exchange you trade, so MCX and CRYPTO inherit their real hours" (`ConfigPanel.tsx:543-545`), but the Start and End defaults (09:15, 15:15) still narrow the window, so a CRYPTO calendar on the defaults runs only in Indian equity hours (docs `market-data.md:340-346`).
8. **The exchange list ignores the broker.** An Indian broker is offered CRYPTO and a crypto broker 13 Indian codes, in every Exchange select (`lib/flow/constants.ts:8-23`). Filtering is a capability change, outside the skin.
9. **CRYPTO defaults to MIS** (`defaultProductForExchange`), while the order ticket sends NRML for crypto; Delta ignores the product (docs). Relevant to the Product Check in section 3.4.
10. **The node "LTP" rows never show.** Price Alert, Place Order and Options cards render an LTP row only when `data.ltp` is set, and nothing sets it (no subscription in the editor).
11. **The execution log is not live.** A run accepted for background running ("Running in background") never updates the panel; the outcome lands in execution history, which the editor does not show (docs README, "Save, Run and Activate").
12. **Node text sits below 12 px at zoom 1 and smaller at fit view.** E8 raises it; wider nodes make fitted graphs zoom out further on small screens.
13. **Two copy messages for one action.** The list's copy toasts say "{label} copied to clipboard" (category `clipboard`); the inspector's say "{label} copied" (no category). Words unchanged in the skin; noted for consistency.
14. **The WhatsApp placeholder is a phone-number-shaped string** ("919876543210 - blank sends to yourself"). It is the source's placeholder; draw it only if a board shows the WhatsApp node (none of the boards above do).
