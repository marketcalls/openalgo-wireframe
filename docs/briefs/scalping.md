# Scalping terminal: design brief

For the v3 redesign of the Scalping terminal. Written 17 Dec 2026 from the app source (read only), the recon reports and the trader docs. It is a brief for drawing, not a build spec.

Route covered:

| Route | Page file | What renders |
| --- | --- | --- |
| `/scalping` | `pages/Scalping.tsx` (1889 lines) | The whole terminal, with `components/scalping/ScalpChart.tsx` (charts, opt-in) and `components/scalping/SetSLDialog.tsx` (stop, target, trailing) |

Route registration: `App.tsx:243`, inside the standard `Layout` (`App.tsx:205`, `components/layout/Layout.tsx:35`: navbar, centred `container mx-auto px-4 py-6`). Nav entry: `config/navigation.ts:88` ("Scalping", profile menu), shown for every broker (`hooks/useProfileMenuItems.ts:24-28` gates only Leverage and Holdings). Server: `blueprints/scalping.py` (session APIs under `/scalping/api/*`). Live stops: `hooks/useTrailingSL.ts` (display) and the server-side risk monitor. Trader doc: `openalgo-docs/new-features/fast-scalper.md`. Recon: `recon/pages-terminals.md` section 1, `recon/behaviour-contracts.md` section 3.9.

All frontend paths below are relative to `openalgo/frontend/src/` unless they start with `blueprints/` or `/`.

---

## 0. Read this first

Hard rules (from `DESIGN-SPEC.md` section 0 and the memory notes): skin only, every control, field, column, tab and message below keeps its words; never run the app; sentence case; "Live" and "Analyze" for the modes, "Sandbox" for the simulated environment; never "arm / armed"; no emoji, no icons inside text, no em or en dashes in copy.

**Correction to the first assessment.** The task (and the repo's `CLAUDE.md`, and the docstring at `blueprints/scalping.py:1-14`) describe this page as "index options only, NRML/MIS, never CNC". The code says otherwise, and the trader doc agrees with the code:

- Six exchanges: NSE, BSE, NFO, BFO, MCX, CDS (`Scalping.tsx:77-78`, server `blueprints/scalping.py:56-58`).
- Three segments: Equity (NSE, BSE), Options and Futures (NFO, BFO, MCX, CDS) (`Scalping.tsx:1104-1118`, type `types/scalping.ts:7`).
- Products: MIS and CNC on equity, MIS and NRML on derivatives (`Scalping.tsx:1481-1483`, `blueprints/scalping.py:60-61`). CNC is offered on equity.
- Options are any F&O underlying, indices first, then stocks (`blueprints/scalping.py:271-300`). The `/scalping/api/underlyings` list of seven index names (`blueprints/scalping.py:79-87, 137-149`) is not used by the page.

So the page has two shapes: **options mode** (a call leg, the underlying and a put leg, four order buttons) and **single mode** (one instrument, equity or futures, two order buttons). Draw both.

**Crypto: none, confirmed** (section 4). No crypto row of boards.

What a designer must not miss:

1. **Arrow keys send market orders** (`Scalping.tsx:957-1046`). Options mode: Up buys the call, Down sells the call, Right buys the put, Left sells the put. Single mode: Up or Right buys, Down or Left sells. F6 closes all scalping positions and F7 cancels all orders, even while typing in a field. Keys are ignored only when focus is in an `INPUT`, `TEXTAREA`, content-editable element or anything with `role="combobox"` (`Scalping.tsx:975-984`). Every field you draw must stay a native input or a Radix select or combobox at implementation: a custom `div` stepper, slider or listbox would let an arrow key fire an order while the trader edits it (`recon/behaviour-contracts.md:31, 234-241`). Draw the lots value as plain text between two buttons, as the source does, not as a new control.
2. **One-Click is persisted and can open ON** (`Scalping.tsx:128-135, 312, 336-342`, key `scalping.armed`). When it is off, the order buttons stay clickable but only toast an error. Its on state must be the loudest thing on screen after the mode plate.
3. **Two "Live" words.** The feed badge says "Live" (`Scalping.tsx:1048-1054`) and so does the mode plate. Draw the feed state as a StatusPill with a dot (CaV), never like the ModePlate (CaU). The dock designer met the same clash (`registry/terminal-dock.json` notes, item 11).
4. **F6 and F7 are on the buttons' labels** ("Close All Positions / F6", "Cancel All Orders / F7", `Scalping.tsx:1638, 1641`). macOS may swallow F6 and F7 (`Scalping.tsx:963-964`), so the buttons must always be on screen, at every width.
5. **Close All is scalping-only; Cancel All is the whole account.** Their tooltips say so: "Closes only the scalping strategy's positions (freeze-safe), not the whole account" and "Cancels all open orders" (`Scalping.tsx:1636, 1640`; server `blueprints/scalping.py:827-905`). Keep both tooltips. Neither has a confirm dialog today; do not add one.
6. **Nothing above the order buttons may move.** Today, turning Charts on pushes the order buttons down by 356 px, and the feed banner pushes everything down. A layout shift under a resting mouse turns a click into the wrong order. The v3 layout fixes the order deck in place (section 6).
7. **The positions book has 18 columns** (`Scalping.tsx:1666-1683`), with the P&L 12th and Close 13th. At 1440 they fit at 12px mono with the widths in section 6. Below that, Symbol stays pinned and the row actions must stay reachable.
8. **No product picker invention, no lot-size readout.** The page never shows the lot size or the resulting quantity, only "Qty (In Lot: 2)". Do not add "2 x 75 = 150"; that is the /trading legend's feature, not this page's.
9. **Wording that breaks the hard rules** is listed in section 8 with proposed replacements ("One-Click ARMED", "disarmed", and seven strings with em dashes). Draw the proposals and label them on the board as "Proposed wording, awaiting approval". Never change them silently.
10. **Charts are off by default** (`Scalping.tsx:69-72, 137-145`). The default board has no charts. Charts on is a second state, not the main one.

---

## 1. Who comes here and what they come to do

An intraday scalper, most often in index options (NIFTY, SENSEX, BANKNIFTY weeklies), sometimes in stock options, futures, commodity or currency derivatives, or cash equity, in Live or in Analyze (Sandbox). They pick a contract (or a call and put pair around the money), watch three live prices, and fire market orders with the arrow keys or one click, in lots up to 20, stamped with the `Scalping` strategy (`blueprints/scalping.py:41, 675-683`). They attach a stop, target and trailing step that a server-side monitor keeps enforcing after the browser closes (`fast-scalper.md`, "Stops And Targets"), watch their scalping P&L, and flatten with F6 or cancel with F7 when it turns.

---

## 2. Priority

The scalper's loop is: read price, press key, read P&L, protect or flatten. Everything in that loop goes above the fold at every size.

**Must be above the fold at 1440 x 900, 1024 x 768 and 390 x 844:**

1. Mode plate (Live or Analyze) and the One-Click state, side by side with the order controls.
2. Feed state ("Live", "Polling (REST)", "Connecting…", "Disconnected") and, when the feed is not authenticated, its banner.
3. The selected contract: Exchange, Segment, Underlying, Expiry, Call Strike and Put Strike (or Symbol, or futures Expiry).
4. Last price and signed change for each leg and the underlying.
5. One-Click switch, Qty stepper, Product Type.
6. The order buttons (four in options mode, two in single mode).
7. "Close All Positions / F6" and "Cancel All Orders / F7".
8. Net Qty and MTM.

**Above the fold at 1440 x 900 and 1024 x 768, lower on the phone:**

- The day range bar ("L:", ":H", Open marker, LTP marker) and "O {open}" per leg.
- Order Type (always "Market", disabled), the SL and Target pre-sets.
- Set Call SL, Set Put SL (or Set SL).
- The books tabs with at least three rows (desktop: six with charts on, eighteen with charts off).
- The keys hint line.

**Can sit lower, or behind a tab or disclosure:**

- Charts (opt-in, off by default). On the phone they sit below the books' start, stacked.
- Order Book and Trade Book (already behind tabs; Positions is the default tab).
- Buy Qty, Buy Price, Sell Price, Sell Qty, Avg Price columns (scroll horizontally on tablet; third line of a list row on the phone).
- "order {n}ms" latency (quiet text; scrolls away first in a narrow toolbar).
- The keys hint on the phone (end of the scroll; touch users have no arrow keys).

---

## 3. Inventory

Every string is quoted exactly as the source prints it. `{x}` is a value.

### 3.1 Page frame and header (`Scalping.tsx:1056-1069`)

- Page root `space-y-4 p-4` (`:1057`) inside the Layout container.
- Title: h1 "Scalping Terminal", 24px bold (`:1059`). The browser tab title is plain "OpenAlgo" (no entry in `usePageTitle`, `recon/shell-and-routes.md:571`).
- Header right, in this order (`:1060-1068`):
  - Latency: "order {n}ms", mono 12, muted, shown only after the first order of the session (`:1061-1063`; set at `:880, 889`).
  - One-Click badge: "One-Click ARMED" (destructive red) when on, "One-Click off" (grey) when off (`:1064-1066`). See section 8: the on word must change.
  - Feed badge (`:1048-1054`, `:1067`): "Polling (REST)" (secondary) when in REST fallback; "Live" (default) when authenticated; "Connecting…" (secondary) when connected but not authenticated; "Disconnected" (destructive) otherwise.
- The app navbar above carries the mode badge, mode switch, theme toggle and profile menu today (Layout). There is no Dashboard link on the page itself.

### 3.2 Feed banner (`Scalping.tsx:1071-1081`)

Shown whenever the feed is not authenticated. Rounded box, red border and tint, 14px red text, one of three messages:

- Fallback: "Live feed lost — using slower REST polling. Prices may lag; trade with caution."
- Connected, not authenticated: "Reconnecting to the live market-data feed… active legs will resubscribe automatically."
- Neither: "Market-data feed disconnected — prices are stale. Reconnecting…"

### 3.3 Contract selection (one card, `Scalping.tsx:1084-1282`)

Grid `grid-cols-1 md:grid-cols-6`, labels 14px muted above each control (`label` elements, not micro labels).

| Field | Label | Control | Options and format | Default | Placeholder | Shown when | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Exchange | "Exchange" | Select | NSE, BSE, NFO, BFO, MCX, CDS | NFO (`:292`) | none | always | `:1086-1100` |
| Segment | "Segment" | Select | "Equity" (NSE, BSE only); "Options", "Futures" (others) | Options; Equity on NSE and BSE (`:293, 364-377`) | none | always | `:1102-1119` |
| Symbol | "Symbol" | text input, spans 2 columns | free text; results list after 2 characters (`:388`), up to 25 rows, each "{symbol} · {name}" in mono, name muted (`:1135-1148`) | empty | "Search e.g. RELIANCE" | Equity | `:1122-1152` |
| Underlying | "Underlying" | text input that opens a list on focus | every F&O underlying of the exchange, indices first then A to Z, up to 200 rows, mono; current row on the muted ground (`:1168-1192`) | NFO NIFTY, BFO SENSEX, MCX CRUDEOIL, CDS USDINR (`:81-86`) | "Select or search e.g. NIFTY / CRUDEOIL" | Options and Futures | `:1155-1194` |
| Expiry (options) | "Expiry" | Select | DDMMMYY, e.g. "29DEC26" (`blueprints/scalping.py:132-134, 328`) | nearest expiry (`:419-421`) | "Select expiry" | Options | `:1199-1213` |
| Call Strike | "Call Strike" | Select | "{strike} ({label})", e.g. "26000 (ATM)", "25950 (ITM1)", "26050 (OTM1)"; 50 strikes each side of ATM (`:65`) | ATM, kept if still valid (`:459-465`) | "CE strike" | Options; disabled until the chain loads | `:1215-1229` |
| Put Strike | "Put Strike" | Select | same, put labels: "25950 (OTM1)", "26050 (ITM1)" (`services/option_chain_service.py:42-46`) | ATM | "PE strike" | Options; disabled until the chain loads | `:1231-1245` |
| Expiry (futures) | "Expiry" | Select | the master contract's expiry, e.g. "29-DEC-26" (`blueprints/scalping.py:545-552`) | nearest contract (`:448-454`) | "Select expiry" | Futures; disabled until contracts load | `:1250-1280` |

No helper or validation text on any of these. A failed lookup (expiry, chain, futures) shows nothing: selects stay empty or disabled. Do not invent an error line.

### 3.4 Tickers (`Scalping.tsx:183-283, 1285-1335`)

One card per instrument. Options mode: three, in this order: "Call (CE)", the underlying's name (e.g. "NIFTY"; "Underlying" when empty), "Put (PE)". Single mode: one, titled "Equity" or "Futures" (`:1288`).

Each card (`Ticker`, `:243-283`), top to bottom:

- Title, 14px muted (`:258`).
- Symbol, mono 12 muted; "—" when none (`:261`). For the underlying this is the index name, or the future itself on MCX and CDS (e.g. "CRUDEOIL19JAN27FUT", `Scalping.tsx:431-433`, `blueprints/scalping.py:332-348`).
- Day range bar (`RangeBar`, `:199-241`): labels "L: {low}" at left and "{high} :H" at right (mono 11); a 4px track; a hollow ring at the open (tooltip "Open {open}"); a "▲" marker at the last price (tooltip "LTP {ltp}"). With no data it is a single 1px line (`:213`).
- Last price, mono 24 semibold; "—" when none (`:264-266`).
- Change, mono 14, green or red: "+{change} ({pct}%)" when up, "{change} ({pct}%)" when down, e.g. "+42.10 (29.60%)" and "-38.75 (-21.53%)" (`:267-273`). The positive percent carries no sign today (fixed by section 6 number rules).
- "O {open}", mono 11 muted (`:275-279`).

Decimals: 2, or 4 for CDS and BCD (`lib/scalpingPrice.ts:9-12`). No digit grouping today ("26012.45").

### 3.5 Charts (`Scalping.tsx:1337-1410`, `components/scalping/ScalpChart.tsx`)

- Row: "Charts" switch with label (`:1341-1344`); when on, "Timeframe" (12 muted) and a segmented control "1m", "5m", "15m", the active one filled with the primary colour (`:1345-1365`). Both persist (`scalping.showCharts`, `scalping.chartTf`; `:72-73, 344-359`). Default off and "1m".
- When on: one chart (single mode) or three side by side from 768 (options: "Call (CE)", underlying, "Put (PE)"), each 340 px tall in a rounded bordered card (`:1368-1410`). While the chart code loads: a blank 340 px card (`:1369`).
- Inside a chart (`ScalpChart.tsx`): candles and a volume histogram on the bottom fifth, no volume for any `_INDEX` symbol (`:64, 158`); the engine's countdown under the last price (`:143`); the engine's corner mark (default branding, not switched off); no drawings, no indicators, no trade lines, no keyboard shortcuts (`:23-29, 137`), no time navigator (`:139`). Legend at top left, 12px (`:167-195`, built by `lib/trading/legend.ts:98-146`): "{symbol}", "· {interval} · {exchange}", "O {o} H {h} L {l} C {c}" in the bar's direction colour, "V {volume}" (K, M, B today: `compactVolume`), "+{change} (+{pct}%)".
- Chart states, centred 12px muted text over the card (`ScalpChart.tsx:242, 317, 329, 342, 429-435`):
  - "loading..."
  - "error: {message}" or "error: history failed"
  - "waiting for live ticks…" (no broker history, chart builds from ticks)
  - "history fetch failed"
  - No instrument: "{title} — not selected" (e.g. "Call (CE) — not selected"), or "No instrument".

### 3.6 Order entry (one card, `Scalping.tsx:1412-1651`)

Row 1 (`flex flex-wrap gap-6`, `:1415-1568`), left to right:

| Control | Words | Type and rules | Default | Source |
| --- | --- | --- | --- | --- |
| One-Click | "One-Click" | Switch with label | off, or the persisted state | `:1416-1419` |
| Qty | "Qty" (Equity) or "Qty (In Lot: {lots})" (derivatives) | Equity: "−" button, number input (80 wide, min 1, invalid reads as 1), "+" button. Derivatives: "−" button, the lot count as mono text, "+" button; 1 to 20 (`MAX_LOTS`, `:66`). The buttons never disable | 1 share; 1 lot | `:1421-1470` |
| Product Type | "Product Type" | Select, 112 wide: "MIS"; "NRML" (not Equity); "CNC" (Equity only). Codes on purpose (`:1479-1480`) | MIS on equity, NRML on derivatives (`:380-382`) | `:1472-1486` |
| Order Type | "Order Type" | Select, disabled, one item "Market" | Market | `:1488-1498` |
| SL pre-set | "SL" | Checkbox, number input (64 wide, placeholder "0", disabled until checked), unit Select "Pts" or "%"; tooltip "Auto stop-loss on every entry" | off, empty, Pts | `:1500-1525` |
| Target pre-set | "Target" | Same; tooltip "Auto target on every entry" | off, empty, Pts | `:1527-1552` |
| Totals | "Net Qty: {n}" and "MTM: {x}" (MTM green or red, 2 decimals, no sign) | right-aligned, mono; tooltip "Sum across the position-book rows below (open + today's closed trades)" | | `:1554-1567` |

No validation messages. A pre-set with an empty, zero or invalid value is simply not applied (`:802-809`).

Row 2, order buttons (`:1570-1614`):

- Single mode, two equal columns: "↑ Buy Stock" and "↓ Sell Stock" on Equity; "↑ Buy" and "↓ Sell" on Futures (the source leaves a trailing space). Solid green and solid red. Disabled until an instrument is chosen.
- Options mode, four columns from 768 (two on phones): "↑ Buy Call" (green), "↓ Sell Call" (red), "→ Buy Put" (green), "← Sell Put" (red). Never disabled.

Row 3, outline buttons (`:1616-1643`):

- Single mode: "Set SL", or "Edit SL" when a stop exists. Disabled with no instrument.
- Options mode: "Set Call SL" / "Edit Call SL", "Set Put SL" / "Edit Put SL". Disabled with no leg.
- "Close All Positions / F6" (tooltip above).
- "Cancel All Orders / F7" (tooltip above).

Row 4, keys hint, 12px muted (`:1645-1649`):

- Single mode: "Keys: ↑/→ Buy · ↓/← Sell · F6 close · F7 cancel"
- Options mode: "Keys: ↑ Buy Call · ↓ Sell Call · → Buy Put · ← Sell Put · F6 close · F7 cancel"

### 3.7 Books (`Scalping.tsx:1653-1865`)

Tabs, no counts: "Positions" (default), "Order Book", "Trade Book" (`:1655-1659`). Scoped to the instruments this terminal has traded (exchange, symbol, product) and to today (`:528-561`; `lib/scalpingRows.ts:84-86`). Positions sort open rows first, then A to Z (`lib/scalpingRows.ts:153-157`).

**Positions**, 18 columns, the only table with a horizontal scroll wrapper (`:1662-1791`):

| # | Header | Align | Content and format | Source |
| --- | --- | --- | --- | --- |
| 1 | Symbol | left | mono 14 | `:1692` |
| 2 | Product | left | MIS, NRML or CNC | `:1693` |
| 3 | Side | left | "BUY" green, "SELL" red, "-" muted (flat) | `:1694-1704` |
| 4 | Net Qty | right | integer, minus for short, no plus | `:1705-1707` |
| 5 | LTP | right | decimals per exchange; "—" when 0 | `:1708-1710` |
| 6 | SL | right | current stop (moves when trailing); "-" when none | `:1711-1713` |
| 7 | TP | right | target; "-" | `:1714-1716` |
| 8 | TSL | right | "±{step}" when trailing is on; "-" | `:1717-1719` |
| 9 | Risk | left | outline small button "Set", or "Edit" when SL or TP exists; "-" when flat | `:1720-1739` |
| 10 | R. P&L | right | 2 decimals, green or red, no sign | `:1740-1744` |
| 11 | UR. P&L | right | same | `:1745-1749` |
| 12 | P&L | right | same, semibold | `:1750-1754` |
| 13 | Action | left | outline small button "Close" (opposite side, live net qty); "-" when flat | `:1755-1763` |
| 14 | Avg Price | right | "—" when 0 | `:1764-1766` |
| 15 | Buy Qty | right | integer | `:1767-1769` |
| 16 | Buy Price | right | "—" when 0 | `:1770-1772` |
| 17 | Sell Price | right | "—" when 0 | `:1773-1775` |
| 18 | Sell Qty | right | integer | `:1776-1778` |

Empty: one muted centred row, "No positions or trades today" (`:1782-1787`). There is no loading text: the empty row shows while the first fetch runs.

**Order Book**, 6 columns (`:1794-1828`): Symbol (left, mono), Side (left, "BUY" green, anything else red), Qty (right), Type (left, the price type, e.g. "MARKET"), Status (left, the broker's word, e.g. "complete", "open"), Order ID (left, mono 12). Empty: "No orders".

**Trade Book**, 5 columns (`:1830-1864`): Symbol, Side, Qty (right), Avg Price (right, decimals per exchange), Order ID (mono 12). Empty: "No trades".

### 3.8 Set SL dialog (`components/scalping/SetSLDialog.tsx`)

Opened from Set/Edit (Call, Put) SL in the order card or from Set/Edit in a Risk cell (`Scalping.tsx:768-770, 1722-1734`).

- Title: "SL · Target · Trailing — {symbol}" (`:137`). Close icon (shadcn default).
- Info grid, two columns, label muted, value mono (`:141-158`): "Entry" (position average, else LTP; "—"), "LTP" ("—"), "Side" ("BUY" or "SELL", from the position's sign), "Qty" (absolute position quantity; 0 when flat).
- Warning when Qty is 0, 12px red (`:160-165`): "No quantity for this leg yet — open a position (or wait for chain data) before setting a stop-loss."
- "Stop-loss price": number input, placeholder "e.g. 270" (`:167-176`). Seeded with the stop's initial price when editing. Errors, 12px red, live as you type (`:78-84`): "Long (BUY): stop-loss must be below {ref}" or "Short (SELL): stop-loss must be above {ref}" ({ref} is LTP, else entry).
- Checkbox "Enable trailing stop-loss" (`:180-186`).
- When checked: "Trailing step", number input, placeholder "e.g. 2"; helper 12 muted "Trailing starts only once price is ≥1 in profit; the stop only moves in your favor."; error "Trailing step must be greater than 0" (`:98-102, 188-204`).
- "Target price (optional)", number input, placeholder "above entry" (BUY) or "below entry" (SELL) (`:206-215`). Errors: "Long (BUY): target must be above {ref}" or "Short (SELL): target must be below {ref}" (`:86-95`).
- Footer, right-aligned (`:220-243`): "Clear SL" (outline, only when a stop exists), "Cancel" (outline), "Save" (default primary). Save is disabled when Qty is 0, the stop is empty, or any error shows.

### 3.9 Toasts

Every toast goes through `showToast` with the "orders" category (`recon/behaviour-contracts.md`, item 3). Raised by this page:

| Message | When | Source |
| --- | --- | --- |
| "One-Click is disarmed — enable it to trade" | order key or button with One-Click off | `Scalping.tsx:839` |
| "No instrument selected" | no leg | `:843` |
| "Lot/contract size unavailable for this instrument" | lot size missing | `:847` |
| "Quantity must be positive" | | `:858` |
| the server's message, else "Order failed" | Live mode rejection, or a transport error in either mode | `:886, 891, 160-163` |
| the server's message, else "Close all failed" | F6 failed (Live) | `:909` |
| the server's message, else "Cancel all failed" | F7 failed (Live) | `:922` |
| the server's message, else "Close failed" | row Close failed (Live) | `:945` |
| "Failed to load active stop-losses — verify manually" | stop list could not load, once | `hooks/useTrailingSL.ts:167` |

Raised globally by the socket hook for every order this page sends (`hooks/useSocket.ts`), and the page relies on them for success:

- Live: "{ACTION} Order Placed for Symbol: {symbol}, Order ID: {id}", success style for BUY, error style for SELL (`:210-222`).
- Analyze: "{action} Order Placed for Symbol: {symbol}, Qty: {qty}, Order ID: {id}"; errors "{symbol} - Error: {message}"; cancel all "{message}" or "All Orders Cancelled" (`:265-330`).
- Close position event: "{message}" or "All Open Positions Squared Off" (`:204-207`).

Server messages a trader can meet in a toast (`blueprints/scalping.py`): "Invalid product for {exchange}: {product}" (`:647`), "lots must be between 1 and 20" (`:662`), "quantity exceeds the exchange freeze limit ({n})" (`:612`), "Could not fetch positions to close: {message}" (`:854`).

Toast position is the trader's setting, top right by default (`stores/alertStore.ts:66`).

### 3.10 Empty, loading and error states (summary)

| Where | State | Text |
| --- | --- | --- |
| Tickers | no data | "—" for symbol and price, 1px line instead of the range bar, no change, no "O" |
| Selects | loading or failed | placeholders "Select expiry", "CE strike", "PE strike"; disabled |
| Equity search | under 2 characters, or no results | no list at all |
| Charts | see 3.5 | "loading...", "error: …", "waiting for live ticks…", "history fetch failed", "{title} — not selected", "No instrument" |
| Feed | not authenticated | badge plus banner (3.2) |
| Books | empty (also while loading) | "No positions or trades today", "No orders", "No trades" |
| Dialog | flat leg | the red quantity warning, Save disabled |

### 3.11 What updates live

- Ticker prices, change, OHLC and range markers: every WebSocket tick in Quote mode (`Scalping.tsx:618-627`); when a tick is older than 5 s, a REST multi-quote every 30 s while the tab is visible (`:112-113, 633-663`), merged field by field (`lib/scalpingTick.ts`).
- Positions LTP, UR. P&L, P&L, Net Qty and MTM: every tick (`:719-725`).
- Books: refetched on the socket events `order_event`, `analyzer_update`, `close_position_event`, `cancel_order_event`, `modify_order_event` (throttled to one per 400 ms, `:104-118, 563-596`), on window focus, and when the mode changes (query keys carry the mode, `:510-533`).
- SL, TP, TSL columns and the Set/Edit words: when the server's risk monitor trails or clears a stop (`scalping_sl_update`) and on order events (`hooks/useTrailingSL.ts:151-181`).
- Feed badge and banner: connection state changes.
- "order {n}ms": after each order.
- Charts: the forming candle on each tick; completed bars reconciled every 20 to 30 s (`ScalpChart.tsx:304-310`); the countdown.

### 3.12 Server limits that shape the UI

Lots 1 to 20 per click; 100,000 units per request; derivative quantity must be whole lots; exits split into freeze-safe chunks (`blueprints/scalping.py:73-75, 581-616, 714-785`). Order cool-down 120 ms between two fires; held keys are ignored (`Scalping.tsx:67, 850-852, 961`).

---

## 4. Markets

**Crypto: none today. Confirmed from the source.**

- The exchange list is fixed to Indian codes: `EXCHANGES = ['NSE', 'BSE', 'NFO', 'BFO', 'MCX', 'CDS']` (`Scalping.tsx:77-78`), defaults NIFTY, SENSEX, CRUDEOIL, USDINR (`:81-86`).
- The server accepts only `{"NFO", "BFO", "MCX", "CDS"}` and `{"NSE", "BSE"}` (`blueprints/scalping.py:56-58`) and refuses anything else with "Invalid exchange: {exchange}".
- Chart history and live bars are bucketed in IST, hard-coded (`blueprints/scalping.py:48-50`, `ScalpChart.tsx:42-50`).
- No `isCrypto`, `broker_type` or `CRYPTO` anywhere in `Scalping.tsx`, `components/scalping/*`, `lib/scalping*.ts` or `hooks/useTrailingSL.ts`.
- Decimals know only CDS and BCD (`lib/scalpingPrice.ts:9-12`).

So no crypto row of boards, and no crypto words. The page shows no currency sign anywhere (MTM and P&L are plain figures), so nothing to make neutral there. Indian digit grouping is correct here, because every exchange the page serves is Indian.

One fact for the owner, not for the boards: the Scalping menu entry is shown for crypto brokers too (`useProfileMenuItems.ts:24-28`), where the page opens on NFO with empty lists. Hiding it is a capability-gating change, outside the skin.

Words from `WORDS-BY-MARKET.md` that apply (Indian column only):

- Product codes stay as codes (MIS, NRML, CNC). **Approved finding 4** adds the plain word beside each in the Product Type list: "MIS · Intraday", "NRML · Overnight", "CNC · Delivery". The value sent is still the code. Draw it, and note it as an approved change (the source comment at `:1479-1480` asks for raw codes, the approval supersedes it).
- Quantity: keep "Qty" and "Qty (In Lot: {n})"; "Lot" is the Indian derivatives word, "Buy Stock" the cash one. No change.
- Big numbers: **approved finding 2** puts L and Cr on Indian exchanges. The chart legend's volume prints K and M today (`compactVolume`). Draw "V 1.9L" and list it as an approved change on the board.
- MTM, Pts: Indian scalping words, unchanged.

---

## 5. Today's layout and what is wrong with it for a trader

**Layout.** The page sits in the standard app shell: 56 px navbar, then a centred Tailwind `container` (max 1280 at 1440 wide, 1024 at 1024) with `px-4 py-6`, then the page's own `p-4`. At 1440 the terminal is a 1216 px column with 112 px of blank on each side; at 1920 it is still 1216 px wide, 352 px of blank each side. Then one vertical stack: header, banner, selection card, tickers, charts toggle, charts, order card, books, all as rounded shadowed cards. Only `md` breakpoints are used: selection `grid-cols-1 md:grid-cols-6` (equity symbol `md:col-span-2`), tickers and charts `grid-cols-1 md:grid-cols-3`, option buttons `grid-cols-2 md:grid-cols-4`; the order controls row is `flex flex-wrap gap-6` with the totals pushed right by `ml-auto`. No `lg` classes. Below 768 the app's bottom bar overlays the page (`pb-24`).

**Where things land** (estimated from the classes, not measured):

- 1440 x 900, charts off: order buttons about y 657 to 693, Close All and Cancel All about y 709 to 745, books tabs about y 816. Not one position row is above the fold.
- 1440 x 900, charts on: the order card starts about y 912. The order buttons and Close All are below the fold.
- 1024 x 768: the order controls wrap to two rows; Close All and Cancel All land at the fold or below it.
- 390 x 844: one column. Six selection fields, three ticker cards and a wrapped controls row come first. The first order button is about 1,600 px down, two full screens of scrolling, under the app's bottom bar.

**What is wrong for a trader:**

1. **Narrow centred column.** A terminal that leaves 224 to 704 px unused while the 18-column book scrolls sideways.
2. **Actions below the fold and moving.** Toggling Charts or losing the feed pushes the order buttons and the flatten buttons down. A trader whose mouse rests over "↑ Buy Call" can click "↓ Sell Call" or a flatten button after a shift.
3. **State split across the screen.** Live or Analyze is in the navbar, One-Click state in the page header, the One-Click switch in the order card, feed state in the header, totals at the far right of a wrapping row. Nothing groups "is this real, is it hot, is the feed good" next to the buttons that act on it.
4. **Weak hierarchy.** The 24 px bold page title is the biggest text on screen; the last price is the same size. Close All and Cancel All look exactly like "Set SL". F6 and F7 are buried at the end of button labels.
5. **Wrong colours.** Buy and sell are solid green and red (outcome colours); in v3 buy is blue and sell is orange. Side columns use green and red too.
6. **Cards and padding.** Each ticker card spends about 210 px of height on one price; the selection card spends 132 px on one row of selects.
7. **The books are an afterthought.** Positions start below the fold on every desktop size; P&L is the 12th column and Close the 13th, so at 1216 px the row action is near the scroll edge.
8. **No phone layout at all.** Everything stacks; order entry is two screens down.
9. **Numbers are raw.** "26012.45", P&L unsigned, positive change percent unsigned, missing values as "—" in some columns and "-" in others.

---

## 6. Proposed v3 layout

### 6.1 Decisions (flag each one on the boards for the owner)

- **D1. Terminal frame, not the app shell.** Like /trading: no rail and no top bar; one 40 px toolbar band with the Dashboard link fixed at the left and AccountControls fixed at the right. It gives the page 76 px more height (no 48 top bar, no 28 status strip) and puts the mode plate beside the One-Click state. At implementation it moves the route from `Layout` to `FullWidthLayout` (`App.tsx:205, 336`), the same move /trading made. Fallback if the owner keeps the shell: AppShell (Ca39) with the rail collapsed to 56; every band below keeps its size and the flexible region shrinks by 76.
- **D2. The order deck is fixed in place.** Contract, quotes, order settings and order buttons sit at the top and never move. Charts (when on) and books sit below them and share the flexible height. The feed banner opens directly under the order deck, taking height from charts or books, so nothing above it shifts.
- **D3. Order buttons sit under their legs.** The call pair under the call quote, the put pair under the put quote; Close All and Cancel All in the centre between them. Left to right the four order buttons keep the source order (Buy Call, Sell Call, Buy Put, Sell Put).
- **D4. Net Qty and MTM move to the books header**, beside the tabs, where their tooltip ("Sum across the position-book rows below") already points, and where /trading's dock keeps its P&L strip. On the phone they sit on the sticky order dock.
- **D5. The keys hint moves to a 28 px key strip** at the bottom of the screen (desktop and tablet), the terminal's status line.
- **D6. One-Click off draws the order buttons on soft grounds** (buySoft and sellSoft with side-coloured text), on draws full fills, as /trading's QuickEntry (Ca23) and PhoneTradeBar (Ca50) do. The buttons stay enabled, as today.
- **D7. Proposed wording** for the strings that break the hard rules (section 8).
- **D8. Approved words**: Product Type list with plain words; volume in L and Cr (section 4).
- **D9. Number rules from the spec**: Indian grouping, signed P&L and changes ("+42.10 (+29.60%)"), "--" for every missing value (the source mixes "—" and "-"), figures mono and right-aligned.

### 6.2 Desktop 1440 x 900 (and 1920 x 1080)

Edge to edge, panels tiled on 1px hairlines, no cards, no radius on panels. Heights for Live; Analyzer adds the 4 px draft tape at the very top and takes it from the flexible region.

```
y    0 ┌ Toolbar band 40 ───────────────────────────────────────────────────────────┐
       │ ‹ Dashboard │ Scalping Terminal │ EXCHANGE NFO▾ SEGMENT Options▾ │ Charts ○ [TIMEFRAME 1m 5m 15m] ··· order 38ms  One-Click off  ● Live │ zerodha LIVE ⇄ ☼ T │
y   40 ├ Contract row 40 ─────────┬───────────────────────────┬─────────────────────────┤
       │ CALL STRIKE [26,000 (ATM)▾]│ UNDERLYING [NIFTY] EXPIRY [29DEC26▾] │ PUT STRIKE [26,000 (ATM)▾] │
y   80 ├ Quote 128 ───────────────┼───────────────────────────┼─────────────────────────┤
       │ CALL (CE) NIFTY29DEC26…CE │ NIFTY NIFTY               │ PUT (PE) NIFTY29DEC26…PE│
       │ L: 138.25 ──○──────▲ 191.80 :H                        │ ...                     │
       │ 184.35  +42.10 (+29.60%)  │ 26,012.45 +148.95 (+0.58%)│ 141.20 -38.75 (-21.53%) │
       │ O 146.00                  │ O 25,880.10               │ O 176.50                │
y  208 ├ Order settings 44 (full width) ──────────────────────────────────────────────────┤
       │ [One-Click ○] Qty (In Lot: 2) [−] 2 [+]  Product Type [NRML · Overnight▾]  Order Type [Market] (disabled)  ☐ SL [0][Pts▾]  ☐ Target [0][Pts▾] │
y  252 ├ Order deck 52 ───────────┬───────────────────────────┬─────────────────────────┤
       │ [↑ Buy Call][↓ Sell Call][Set Call SL] │ [Close All Positions / F6][Cancel All Orders / F7] │ [→ Buy Put][← Sell Put][Set Put SL] │
y  304 ├ (feed banner 32, only when the feed is not authenticated) ─────────────────────┤
       ├ Charts row (only when Charts is on): three panes, exact px ───────────────────┤
       ├ Books: header 36 (Positions | Order Book | Trade Book ······ Net Qty: 150   MTM: +2,272.50) │
       │ column header 28, rows 28                                                      │
y  872 ├ Key strip 28: Keys: ↑ Buy Call · ↓ Sell Call · → Buy Put · ← Sell Put · F6 close · F7 cancel │
y  900 └──────────────────────────────────────────────────────────────────────────────┘
```

Column widths at 1440: call 472, hairline, centre 494, hairline, put 472 (the centre column owns both hairlines). At 1920: 632, 654, 632.

Flexible region at 1440 (y 304 to 872, 568 px):

- Charts off (default board): books take all 568: header 36, column header 28, 18 rows of 28.
- Charts on: chart panes 336 high (332 in Analyzer), books 232 (header 36, column header 28, six rows).
- Feed banner shown: it takes 32 from the charts (charts on) or from the books (charts off).

At 1920 x 1080 the flexible region is 748: charts 516 and books 232, or books alone with 24 rows.

**Toolbar band** (40, canvas ground, bottom hairline, controls 28, groups split by 1 x 18 dividers). Left to right:

- Fixed left: chevron-left + "Dashboard" (as /trading).
- "Scalping Terminal", 14/600, text colour (the page's h1; its only appearance).
- "Exchange" micro label + SelectTrigger 28, mono, value "NFO" (68 wide). "Segment" micro label + SelectTrigger 28, value "Options" (96 wide).
- "Charts" Switch with label. When on: "Timeframe" micro label + Segmented 28, mono, "1m" "5m" "15m".
- Spacer.
- "order 38ms", mono 12, text3 (only after the first order).
- One-Click state Tag: "One-Click off" neutral; "One-Click ON" loss tone, soft ground (proposed word, section 8).
- Feed StatusPill (plate): "Live" (done dot), "Polling (REST)" (working), "Connecting…" (working), "Disconnected" (failed).
- Fixed right: AccountControls, toolbar variant (broker badge, ModePlate 20, mode switch, theme toggle disabled in Analyzer, avatar 28).

Width check at 1440: about 1,300 px with Timeframe showing; it fits with no wrap. Nothing may overflow.

**Contract row** (40, surface, bottom hairline). Inline micro label then control, 28 high. Call cell: "Call Strike" + SelectTrigger (mono, 200 wide). Centre: "Underlying" + Input (text, mono, 168, the list opens below it as a Menu with the current row checked) and "Expiry" + SelectTrigger (mono, 120). Put cell: "Put Strike" + SelectTrigger. Single mode: Equity puts "Symbol" + Input (search, 320) in the left cell; Futures puts "Underlying" + Input and "Expiry" + SelectTrigger there. Open lists are Menu (Ca1H), dense rows, mono.

**Quote block** (128, surface, local component "LegQuote", 16 padding):

- Line 1: ticker title as a micro label ("CALL (CE)", "NIFTY", "PUT (PE)"; "EQUITY", "FUTURES" in single mode), then the symbol, mono 12/500, text2. Never truncate the symbol.
- Line 2: the range bar (local "RangeBar"): "L: {low}" left and "{high} :H" right in mono 12 text3; 4 px raised track; hollow 10 px ring (edge colour) at the open; a small filled triangle in text colour at the last price. Markers only, no fill between them (the source has none). Data missing: a single 1px line.
- Line 3: last price, Data large 30/36 mono 500; signed change in Data 14, profit or loss (SignedValue Ca1W with percent).
- Line 4: "O {open}", mono 12 text3.
- Price ticks flash a soft profit or loss ground for 300 ms (spec 3.3, motion note only).
- Single mode: one quote block across the full width; the price can go to 30 with the range bar 480 wide; the rest of the row is quiet surface.

**Order settings band** (44, canvas, bottom hairline, controls 28, 24 gap, source order):

- One-Click control: Switch + "One-Click" in a 28 control. Off: plain. On: lossSoft ground, 1px loss outline and loss track, exactly as /trading's toolbar One-Click on state (TerminalToolbar Ca2N, `oneClick`).
- "Qty (In Lot: 2)" label, then IconButton 28 minus, the lot count in mono 14/500 as plain text (40 wide, centred), IconButton 28 plus. Equity: "Qty", minus, Input number 28 (80 wide, native input), plus.
- "Product Type" + SelectTrigger 28 showing the selected item ("NRML · Overnight", 136 wide).
- "Order Type" + SelectTrigger 28, disabled, "Market".
- Checkbox + "SL" + Input number 28 (64, placeholder "0", disabled until checked) + SelectTrigger 28 "Pts" (72).
- Checkbox + "Target" + the same pair.
- Hover tooltips as the source (Tooltip Ca12, title only).

**Order deck** (52, surface, bottom hairline, buttons 36, labels 14/500):

- Call cell: Button `buy` "↑ Buy Call" (160), Button `sell` "↓ Sell Call" (160), Button `outline` "Set Call SL" or "Edit Call SL" (112).
- Centre cell, centred: Button `danger-outline` "Close All Positions / F6", Button `danger-outline` "Cancel All Orders / F7", with their tooltips.
- Put cell: "→ Buy Put", "← Sell Put", "Set Put SL" / "Edit Put SL".
- Single mode: left cell "↑ Buy Stock" and "↓ Sell Stock" (or "↑ Buy", "↓ Sell") each 200, then "Set SL" / "Edit SL"; Close All and Cancel All stay in the same centre position as options mode (fixed places across modes); the right cell is empty surface.
- The arrow at the start of each label is part of the label (keep it), drawn in mono at text weight. The "/ F6" and "/ F7" stay in the label; style them text2 if you like, never as a separate cap that changes the button's text.
- One-Click off: buy and sell in soft grounds (D6); on: full fills. No ink primary anywhere on this screen: the side buttons are the action.

**Feed banner** (32 band, only when not authenticated): InlineAlert (Ca14) tone loss, full width, under the order deck, the source's three texts (with the section 8 dash replacements).

**Charts row** (only when Charts is on): three panes on the column grid (472, 494, 472 by the row height), one pane full width in single mode. Each pane: ChartCanvas (Ca1) with `averages={false}`, `position={false}`, `order={false}`, `alert={false}`, `study='none'`, `crosshair={false}`, `compact`, `volume` true except for the index (`false` for NSE_INDEX and BSE_INDEX), `countdown` for the 1m bar, `branding` true and quiet, `market='indian'`; PaneLegend (Ca22) overlaid at top left with no lot, `volume=''` on the index. Not ChartPane (Ca2P): it draws the EMA lines, study rows and QuickEntry this chart does not have. States: a bare canvas with the source's centred 12 text3 line ("loading...", "waiting for live ticks…" and the others in 3.5), drawn locally; not PaneStateOverlay (Ca2G), whose words and buttons are /trading's. Panes are separated by the column hairlines; no rounded cards.

**Books** (surface, top hairline):

- Header band 36: Tabs (Ca1J, size 36, no counts, the source has none): "Positions", "Order Book", "Trade Book". At the right, D4: "Net Qty:" label text2 with the figure mono 14/500, then "MTM:" with the signed figure mono 18/500 in profit or loss, with the source tooltip.
- Table: DataTable (Ca2Z), density 28, inset 16. Positions columns, source order, at 1440:

| Column | Width | Align | Kind | Notes |
| --- | --- | --- | --- | --- |
| Symbol | 160 | left | symbol | no exchange tag (the source has none) |
| Product | 56 | left | code | mono |
| Side | 52 | left | tag | BUY buy tone, SELL sell tone, "--" text3 when flat |
| Net Qty | 64 | right | signed | "+150", "-5", "0" |
| LTP | 76 | right | number | |
| SL | 72 | right | number | |
| TP | 72 | right | number | |
| TSL | 52 | right | code | "±2" |
| Risk | 56 | left | actions | Button 24 secondary "Set" / "Edit"; "--" when flat |
| R. P&L | 88 | right | signed | |
| UR. P&L | 88 | right | signed | |
| P&L | 96 | right | signed | weight 500 |
| Action | 64 | left | actions | Button 24 danger-outline "Close"; "--" when flat |
| Avg Price | 80 | right | number | |
| Buy Qty | 64 | right | number | |
| Buy Price | 80 | right | number | |
| Sell Price | 80 | right | number | |
| Sell Qty | 64 | right | number | |

  Total 1,404 + 32 inset = 1,436. Prices must fit 4 decimals (CDS "89.9175"). Empty: header plus the one text row "No positions or trades today".
- Order Book: Symbol (240), Side (72, tag), Qty (96, right), Type (96, code), Status (160, StatusPill: "complete" done, "open" and "trigger pending" working, "rejected" failed, "cancelled" off), Order ID (flexible, mono 12). Empty "No orders".
- Trade Book: Symbol (240), Side (72), Qty (96, right), Avg Price (112, right), Order ID (flexible). Empty "No trades".

**Key strip** (28, canvas, top hairline, 16 padding): the keys hint for the current mode, 12 text3 Mona Sans, the key characters (↑ ↓ → ← F6 F7) in Geist Mono text2. Same string, no caps added.

### 6.3 Tablet

**Landscape 1024 x 768.** Same bands and order.

- Toolbar 40: fixed left Dashboard; the middle scrolls sideways with no scrollbar (title, Exchange, Segment, Charts, Timeframe, latency); fixed right: One-Click state Tag, feed StatusPill, AccountControls (broker badge shown at 1024). The two state chips never scroll away.
- Columns 336, 350, 336.
- Contract row 56: micro label above a 28 control.
- Quote block 112: price 24/32.
- Order settings 80, two rows of 40: One-Click, Qty, Product Type, Order Type; then SL, Target.
- Order deck 88: call cell "↑ Buy Call" and "↓ Sell Call" (36, side by side) over "Set Call SL" (28, full cell width); centre "Close All Positions / F6" over "Cancel All Orders / F7" (36 each, full cell width); put cell as the call cell. Labels 12/500.
- Top total 376. Flexible 364 less the 28 key strip: charts off, books get 336 (about 10 rows); charts on, charts 188 and books 148 (three rows). Draw the charts-off board; note the charts-on numbers.
- Positions at 1024: tighter widths (Symbol 152, Product 48, Side 40, Net Qty 56, LTP 64, SL 64, TP 64, TSL 44, Risk 48, R. P&L 76, UR. P&L 76, P&L 80, Action 56: 868 + 16) so Close stays visible; Avg Price to Sell Qty scroll; Symbol pinned while scrolling.

**Portrait 768 x 1024.**

- Toolbar 44 with 36 controls, same fixed groups; broker badge hidden below 1024.
- Columns 255, 256, 255.
- Contract row 64 (micro label above a 36 control). Quote 112. Settings 88 (two rows of 44). Deck 112 (buttons 40, "Set Call SL" 36 under the pair; flatten buttons stacked). Top total 420.
- Flexible 576 less the 28 key strip: charts on, charts 300 and books 248 (six rows); charts off, books 548.
- Touch: every control 36 or more; nothing hover-only.

### 6.4 Phone 390 x 844 (new; nothing exists today)

No app bottom bar: the terminal frame's Dashboard chevron is the way out, as /trading's phone screen. A sticky order dock at the bottom keeps every order and flatten button under the thumb; the rest scrolls above it.

```
y   0 Status bar 62 (PhoneStatusBar Ca55)          (Analyzer: 4px tape under it)
y  62 Band 1, 48: ‹ (Dashboard, 44)  Scalping Terminal         ⇄  ☼  T   (AccountControls touch)
y 110 Band 2, 40, scrolls: [LIVE plate] │ One-Click off │ ● Live │ order 38ms │ Exchange NFO▾ │ Segment Options▾ │ Charts ○ │ Timeframe
y 150 ┌ scrolling body ───────────────────────────────────────────┐
      │ Leg row, Call (104)                                         │
      │  CALL (CE) NIFTY29DEC2626000CE                   O 146.00   │
      │  [Call Strike 26,000 (ATM) ▾ 44]            184.35          │
      │                                     +42.10 (+29.60%)        │
      │  L: 138.25 ───○──────────────────▲──── 191.80 :H            │
      │ Leg row, Underlying (104): [Underlying NIFTY][Expiry 29DEC26▾]  26,012.45 │
      │ Leg row, Put (104)                                           │
      │ Settings grid: [One-Click ○] [Qty (In Lot: 2) − 2 +]        │
      │                [Product Type NRML ▾] [Order Type Market]     │
y 594 │ ··· fold of the scroll area ···                              │
      │                ☐ SL [0][Pts]   (full row)                    │
      │                ☐ Target [0][Pts] (full row)                  │
      │ [Set Call SL] [Set Put SL]                                    │
      │ Charts (when on), stacked, 390 x 220 each                    │
      │ Books: tabs 44, two-line list rows                           │
      │ Keys hint, 12 text3                                          │
      └─────────────────────────────────────────────────────────────┘
y 594 Sticky order dock (canvas, top hairline), 216 + 34 safe area:
      Net Qty: 150                               MTM: +2,272.50
      [↑ Buy Call 48]          [↓ Sell Call 48]
      [→ Buy Put 48]           [← Sell Put 48]
      [Close All Positions / F6 44] [Cancel All Orders / F7 44]
y 844 home indicator
```

- Band 1 (48): IconButton 44 chevron-left with the accessible name "Dashboard" (label hidden below 768, as /trading), "Scalping Terminal" 16/600, then AccountControls touch (mode switch, theme toggle, avatar, each 44).
- Band 2 (40, horizontal scroll, chips 32 visual with 44 hit areas): ModePlate 24 first and fixed, divider, the One-Click Tag, the feed StatusPill, "order 38ms", then Exchange and Segment as select chips, the Charts switch, and Timeframe when on.
- Leg rows (104 each, 12 padding): line 1 micro title + symbol (mono 12 text3) left, "O {open}" right; line 2 SelectTrigger 44 (150 wide) left, last price 18/28 mono 500 over the signed change 12 right; line 3 the range bar full width with its "L:" and ":H" labels. The underlying row carries Underlying (Input 44, 148) and Expiry (SelectTrigger 44, 104) in line 2. Single mode: one row, price 30/36.
- Settings grid: two columns of 44 controls, micro label above each: One-Click | Qty stepper (IconButton 44, value, IconButton 44); Product Type | Order Type (disabled). SL and Target each take a full row (Checkbox with a 44 hit area, "SL", Input number 44, SelectTrigger 44 "Pts").
- Then "Set Call SL" and "Set Put SL" (Button outline 44, two columns), charts, books, keys hint.
- Books on the phone: Tabs 44 (Positions, Order Book, Trade Book), header line with the ModePlate 24 at left as /trading's phone tabs do. Positions use PhoneListRow (Ca52): line 1 symbol, Product tag, Side tag, P&L value; line 2 "Net Qty", "LTP", "Avg Price", "R. P&L", "UR. P&L" (label text3, figure mono); line 3 "SL", "TP", "TSL", "Buy Qty", "Buy Price", "Sell Price", "Sell Qty" and the actions "Set"/"Edit" (secondary 44) and "Close" (danger-outline 44). Order Book and Trade Book rows: symbol, Side tag, Qty, Type or Avg Price, Status pill, Order ID. Every column header word appears as a label; nothing is dropped.
- Sticky order dock: canvas, top hairline, 12 padding: Net Qty and MTM line (28, figures mono, MTM 18/500 signed); the four order buttons as 48 high buy and sell Buttons in a 2 x 2 grid (call row, then put row: the source's two-column order on phones); the two flatten buttons as 44 danger-outline, labels 12/500. Single mode: one row of "↑ Buy Stock" / "↓ Sell Stock", then the flatten row (dock 160 + 34).
- Scroll viewport 444 px: the three leg rows and the first two settings rows are above the fold; SL and Target pre-sets start just below.
- Set SL dialog on the phone: a bottom sheet with the same title, fields, order and buttons, 44 controls, ModePlate 20 in the header.

### 6.5 Component map

| Region | Library component (id) | Drawn locally | Why |
| --- | --- | --- | --- |
| Toolbar band | AccountControls (Ca1Y, toolbar / touch), SelectTrigger (Ca1G), Switch (Ca1K), Segmented (Ca1I), Tag (CaT), StatusPill (CaV), IconButton (Ca1D), Glyph (Ca6) chevron-left | the band itself | TerminalToolbar (Ca2N) is /trading's content (symbol button, intervals, drawing groups); reuse its height, ground, dividers and One-Click on-state styling |
| Contract row | SelectTrigger (Ca1G), Input (Ca1E), Menu (Ca1H), Field (Ca1O) on tablet and phone | the row | |
| Quote block | SignedValue (Ca1W) | LegQuote, RangeBar | No library part has a range bar; Stat (Ca26) has no symbol line or markers |
| Order settings | Switch, Checkbox (Ca1L), Input (Ca1E number), SelectTrigger, IconButton, Tooltip (Ca12) | One-Click wrapper (same look as Ca2N on), lot count text | The lot count is text, not an input, by contract (section 0, item 1) |
| Order deck | Button (CaS) buy, sell, outline, danger-outline at 36 / 44 / 48 | soft One-Click-off variant if CaS has none (buySoft, sellSoft grounds as QuickEntry Ca23) | |
| Feed banner | InlineAlert (Ca14) tone loss | | |
| Charts | ChartCanvas (Ca1), PaneLegend (Ca22) | state text overlay | ChartPane (Ca2P) and PaneStateOverlay (Ca2G) carry /trading-only parts and words |
| Books | Tabs (Ca1J), DataTable (Ca2Z), Button (CaS 24), Tag (CaT), StatusPill (CaV), SignedValue | header band with Net Qty / MTM | DockTabs (Ca1Z) and the Dock tables have /trading's tabs and columns |
| Key strip | | the strip | one line of text |
| Set SL dialog | Dialog (Ca15, 440 wide), KeyValueList (Ca27, 2 columns, mono), Field (Ca1O), Input (Ca1E number), Checkbox (Ca1L), Button (CaS) | | |
| Toasts | Toast (Ca13) | | |
| Phone | PhoneStatusBar (Ca55), AccountControls (touch), ModePlate (CaU), PhoneListRow (Ca52), Tabs (Ca1J), Button (CaS) | band 1, band 2, leg rows, sticky order dock | PhoneTerminalBand (Ca4W), PhoneChipRow (Ca4X) and PhoneTradeBar (Ca50) carry /trading's symbol button, chips and single-instrument trade bar |

Set SL dialog styling: Save is the dialog's one primary (ink); "Cancel" secondary; "Clear SL" outline (it removes protection; danger-outline is acceptable, flag if you use it). Errors as Field errors (loss, 12) under their inputs; the flat-leg warning as a 12 loss line above the fields, as the source. Helper under Trailing step in text2 12.

### 6.6 Boards to draw

Desktop 1440 x 900, each in Live dark, Live light and Analyzer:

1. Options, default: charts off, One-Click off, Positions tab with the sample rows, feed "Live", no latency yet.
2. Options, hot: One-Click ON (toolbar Tag in loss, settings control in loss), charts on at 1m, "order 38ms", Positions tab, a success toast "BUY Order Placed for Symbol: NIFTY29DEC2626000CE, Order ID: 26121700031542" at top right (Analyzer look: the Analyze message with "Qty: 150").
3. Options, Edit Call SL dialog open over board 1 (scrim), with the trailing step showing; second state of the dialog with "Long (BUY): stop-loss must be below 184.35" and Save disabled.
4. Equity (NSE, RELIANCE), Order Book tab, Underlying replaced by Symbol, single-mode deck; the equity search list open under the Symbol field in a second state.
5. Futures (NFO, NIFTY29DEC26FUT), books empty ("No positions or trades today"), feed in fallback: StatusPill "Polling (REST)" and the banner.
6. Selection states as overlays on board 1: the Underlying list open; the Call Strike list open (strikes 25,800 to 26,200 around ATM); the Product Type list open with plain words.

1920 x 1080: board 2 only. Tablet: landscape board 1; portrait board 2. Phone: options default (scroll at top), options scrolled to the books, single mode (equity), Set SL as a sheet. Each in three looks. No crypto row.

---

## 7. Sample data

Consistent with spec sections 7 and 7.1. Session 17 Dec 2026, 14:35 IST, a Thursday. Broker badge `zerodha`. Username "trader", avatar initial **T** (the spec's section 7 says R; the books-a boards use T for "trader"; use T). No real names, emails, keys, IPs or account numbers; the order ids below are made up.

### 7.1 Options board (NFO, Options)

Selection: Exchange NFO, Segment Options, Underlying NIFTY, Expiry 29DEC26 (picked by the trader; the nearest, 22DEC26, is the default after a fresh load), Call Strike "26,000 (ATM)", Put Strike "26,000 (ATM)". Lot size 75, lots 2 ("Qty (In Lot: 2)"). Product Type NRML ("NRML · Overnight"). Order Type Market. SL off, empty, Pts. Target off, empty, Pts.

Expiry list: 22DEC26, 29DEC26, 05JAN27, 12JAN27, 19JAN27, 26JAN27, 23FEB27, 30MAR27.

Strike list (both legs, around ATM): call "25,800 (ITM4)", "25,850 (ITM3)", "25,900 (ITM2)", "25,950 (ITM1)", "26,000 (ATM)", "26,050 (OTM1)", "26,100 (OTM2)", "26,150 (OTM3)", "26,200 (OTM4)"; put the same strikes with ITM and OTM swapped ("25,950 (OTM1)", "26,050 (ITM1)").

Underlying list (NFO, indices first): BANKNIFTY, FINNIFTY, MIDCPNIFTY, NIFTY (current), NIFTYNXT50, then AARTIIND, ABB, ADANIENT, ADANIPORTS, APOLLOHOSP, AXISBANK, BAJFINANCE, ...

| Quote | Title | Symbol | Last | Change | O | H | L | Open marker | LTP marker |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Call | Call (CE) | NIFTY29DEC2626000CE | 184.35 | +42.10 (+29.60%) | 146.00 | 191.80 | 138.25 | 14.5% | 86.1% |
| Underlying | NIFTY | NIFTY | 26,012.45 | +148.95 (+0.58%) | 25,880.10 | 26,048.70 | 25,851.35 | 14.6% | 81.6% |
| Put | Put (PE) | NIFTY29DEC2626000PE | 141.20 | -38.75 (-21.53%) | 176.50 | 182.10 | 133.60 | 88.5% | 15.7% |

(Marker percentages are along the L to H track.)

Positions tab (scalping-tracked rows only; CE open, PE closed today):

| Symbol | Product | Side | Net Qty | LTP | SL | TP | TSL | Risk | R. P&L | UR. P&L | P&L | Action | Avg Price | Buy Qty | Buy Price | Sell Price | Sell Qty |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NIFTY29DEC2626000CE | NRML | BUY | +150 | 184.35 | 172.00 | 210.00 | ±2 | Edit | 0.00 | +2,947.50 | +2,947.50 | Close | 164.70 | 150 | 164.70 | -- | 0 |
| NIFTY29DEC2626000PE | NRML | -- | 0 | 141.20 | -- | -- | -- | -- | -675.00 | 0.00 | -675.00 | -- | -- | 150 | 152.40 | 147.90 | 150 |

Books header: Net Qty: 150, MTM: +2,272.50.

Order Book (the book shows every order today on a tracked instrument and product, newest first, so the CE limit order from spec section 7 appears too):

| Symbol | Side | Qty | Type | Status | Order ID |
| --- | --- | --- | --- | --- | --- |
| NIFTY29DEC2626000PE | SELL | 150 | MARKET | complete | 26121700052614 |
| NIFTY29DEC2626000PE | BUY | 150 | MARKET | complete | 26121700051188 |
| NIFTY29DEC2626000CE | BUY | 150 | LIMIT | complete | 26121700031542 |

Trade Book:

| Symbol | Side | Qty | Avg Price | Order ID |
| --- | --- | --- | --- | --- |
| NIFTY29DEC2626000PE | SELL | 150 | 147.90 | 26121700052614 |
| NIFTY29DEC2626000PE | BUY | 150 | 152.40 | 26121700051188 |
| NIFTY29DEC2626000CE | BUY | 150 | 164.70 | 26121700031542 |

Charts (1m, board 2), PaneLegend values for the forming bar:

| Pane | Legend | Volume | Change vs previous bar | ChartCanvas |
| --- | --- | --- | --- | --- |
| Call | NIFTY29DEC2626000CE · 1m · NFO, O 183.10 H 184.90 L 182.75 C 184.35 | V 1.9L (source prints 186.45K) | +1.25 (+0.68%) | last 184.35, volume on, up bar |
| Underlying | NIFTY · 1m · NSE_INDEX, O 26,008.20 H 26,014.90 L 26,006.35 C 26,012.45 | none | +4.25 (+0.02%) | last 26012.45, volume off |
| Put | NIFTY29DEC2626000PE · 1m · NFO, O 141.85 H 142.10 L 140.95 C 141.20 | V 1.4L (source prints 142.30K) | -0.65 (-0.46%) | last 141.20, volume on, down bar |

Countdown "00:00:42" on each. Latency "order 38ms" (board 2 only).

Set SL dialog (board 3, "Edit Call SL"): title per section 8, Entry 164.70, LTP 184.35, Side BUY, Qty 150; Stop-loss price 150.00 (the initial stop; the book's SL column shows the trailed 172.00); Enable trailing stop-loss checked; Trailing step 2; Target price 210.00. Footer: Clear SL, Cancel, Save. Error state: Stop-loss price 190 shows "Long (BUY): stop-loss must be below 184.35", Save disabled.

### 7.2 Equity board (NSE, Equity)

Symbol RELIANCE (search list state: query "RELI", results "RELIANCE · RELIANCE INDUSTRIES LTD", "RELIGARE · RELIGARE ENTERPRISES LTD", "RELINFRA · RELIANCE INFRASTRUCTURE LTD"). Ticker title "Equity": RELIANCE, 1,543.25, +16.85 (+1.10%), O 1,528.00, H 1,548.90, L 1,524.40 (open marker 14.7%, LTP marker 76.9%). Qty 250, Product Type MIS ("MIS · Intraday"). Buttons "↑ Buy Stock", "↓ Sell Stock", "Set SL".

Positions: RELIANCE, MIS, BUY, +250, 1,543.25, --, --, --, Set, 0.00, +2,962.50, +2,962.50, Close, 1,531.40, 250, 1,531.40, --, 0. Net Qty: 250, MTM: +2,962.50.

Order Book (Order Book tab on this board): RELIANCE, SELL, 250, LIMIT, open, 26121700058831; RELIANCE, BUY, 250, MARKET, complete, 26121700043920 (both from spec section 7). Trade Book: RELIANCE, BUY, 250, 1,531.40, 26121700043920.

### 7.3 Futures board (NFO, Futures)

Underlying NIFTY, Expiry "29-DEC-26" (list: 29-DEC-26, 26-JAN-27, 23-FEB-27). Ticker title "Futures": NIFTY29DEC26FUT, 26,081.00, +152.30 (+0.59%), O 25,941.20, H 26,112.40, L 25,920.05. Lots 1 ("Qty (In Lot: 1)"), NRML. Buttons "↑ Buy", "↓ Sell", "Set SL". Books empty: "No positions or trades today", Net Qty: 0, MTM: 0.00. Feed: "Polling (REST)" with the fallback banner.

### 7.4 Other markets on this page (for decimals only)

CDS shows 4 decimals: USDINR29DEC26FUT 89.9175, -0.0425 (-0.05%). MCX options use the future as the underlying quote: title "CRUDEOIL", symbol "CRUDEOIL19JAN27FUT". No boards are required for these; make sure price columns fit "89.9175".

---

## 8. Wording conflicts and proposals

The source breaks two hard rules in these strings (never "arm / armed"; no em dashes in copy). Draw the proposal, mark it on the board "Proposed wording, awaiting approval", and keep the source text in the board note.

| Where | Source | Proposed | Reason |
| --- | --- | --- | --- |
| One-Click badge, on (`Scalping.tsx:1065`) | "One-Click ARMED" | "One-Click ON" | never "armed"; /trading already says ON (`pages/Trading.tsx:1700, 1713`) |
| Toast (`:839`) | "One-Click is disarmed — enable it to trade" | "One-Click is off. Turn it on to trade." | "disarmed", em dash |
| Feed banner (`:1076`) | "Live feed lost — using slower REST polling. Prices may lag; trade with caution." | "Live feed lost, using slower REST polling. Prices may lag; trade with caution." | em dash |
| Feed banner (`:1079`) | "Market-data feed disconnected — prices are stale. Reconnecting…" | "Market-data feed disconnected: prices are stale. Reconnecting…" | em dash |
| Toast (`useTrailingSL.ts:167`) | "Failed to load active stop-losses — verify manually" | "Failed to load active stop-losses. Verify them manually." | em dash |
| Dialog title (`SetSLDialog.tsx:137`) | "SL · Target · Trailing — {symbol}" | "SL · Target · Trailing: {symbol}" | em dash |
| Dialog warning (`SetSLDialog.tsx:162-163`) | "No quantity for this leg yet — open a position (or wait for chain data) before setting a stop-loss." | "No quantity for this leg yet. Open a position (or wait for chain data) before setting a stop-loss." | em dash |
| Chart not selected (`ScalpChart.tsx:432`) | "{title} — not selected" | "{title}: not selected" | em dash |

Unchanged on purpose: "Connecting…" and "Reconnecting…" (ellipsis, not a dash); the arrows and middle dots in labels and the keys hint; "favor" (US spelling in the source); "Polling (REST)" (a protocol word on a trader's screen, but it is the source's badge; note it, do not change it).

Approved word changes to draw (not proposals): Product Type items "MIS · Intraday", "NRML · Overnight", "CNC · Delivery"; chart volume in L and Cr.

---

## 9. Found while reading (for the owner; do not draw)

1. **Equity stops are never saved.** The page offers "Set SL" and the SL and Target pre-sets on NSE and BSE, but the server accepts stops only for NFO, BFO, MCX and CDS (`blueprints/scalping.py:948, 1005`). The save fails silently (`hooks/useTrailingSL.ts`, `persist` ends in `.catch(() => {})`), the SL shows in the book until the next reload, and nothing enforces it. A trader can believe an equity position is protected when it is not.
2. **Stale description of the page.** `CLAUDE.md` ("index options only, NRML/MIS, never CNC") and the blueprint docstring (`blueprints/scalping.py:1-14`) describe an earlier version; the code and `fast-scalper.md` cover equity, futures, MCX and CDS, and CNC on equity. The unused `/scalping/api/underlyings` list (seven indices) is part of the old version.
3. **Cancel All is account-wide** (`blueprints/scalping.py:891-905`, no strategy filter) while Close All is scalping-only. The tooltip is honest; the trader doc says "eligible open orders".
4. **Scalping is offered to crypto brokers** in the menu, where it cannot work (section 4).
5. **Silent failures.** A failed expiry, chain or futures lookup shows no message; the books show "No positions or trades today" while still loading.
6. **SELL order toasts use the error style** in Live (`hooks/useSocket.ts:216-221`). Global behaviour, not this page's; flagged because a scalper sees many of them.
