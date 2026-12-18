# Brief: Sandbox (Sandbox Configuration, My P&L, Sandbox Charges, Calculator)

Design brief for the four Sandbox pages, at every device size: desktop 1440 x 900, tablet 1024 x 768 and 768 x 1024, phone 390 x 844. This family has no boards yet (there is no `registry/pages-sandbox*.json`), so the designer draws every board from this brief. It was written from the source; nothing was run.

Read for this brief:
- `DESIGN-SPEC.md` (sections 0 to 9, 7, 7.1, 7.2) and `WORDS-BY-MARKET.md`.
- The registry: `controls.json`, `data.json`, `feedback.json`, `shell.json`, `screen-phone.json`, `pages-books-a.json` and `icons/lucide-curated.json`.
- `recon/pages-trading-books.md` sections 7 to 10 and its shared patterns, and `recon/behaviour-contracts.md` (the sandbox tests).
- `briefs/books-a.md` and `briefs/python.md`, for the frame decisions this family reuses.
- Docs: `openalgo-docs/new-features/api-analyzer.md`, `new-features/pnl-tracker.md`, `api-documentation/v1/accounts-api/charges.md` and `developers/design-documentation/configuration.md`.
- The source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | What it depends on |
| --- | --- | --- |
| /sandbox | `pages/Sandbox.tsx` (524 lines) | `openalgo/blueprints/sandbox.py`: `api_get_configs` :104-218, `update_config` :220-312, reset :315-391, `validate_config` :924-1015. Field descriptions are seeded in `openalgo/database/sandbox_db.py` :610-725. |
| /sandbox/mypnl | `pages/SandboxPnL.tsx` (653 lines) | `openalgo/blueprints/sandbox.py`: `api_my_pnl_data` :560-740 and the four CSV exports. Daily snapshot: `openalgo/sandbox/squareoff_thread.py` :170-290 and `openalgo/sandbox/catch_up_processor.py` :272-291. |
| /sandbox/commissions | `pages/SandboxCommissions.tsx` (909 lines) | Words in `lib/sandboxCharges.ts`; API in `api/sandbox-charges.ts`. Server: `openalgo/blueprints/sandbox.py` :1335-1512, `openalgo/sandbox/charge_manager.py`, `openalgo/sandbox/charges.py`. |
| /sandbox/calculator | `pages/SandboxCalculator.tsx` (422 lines) | The same as /sandbox/commissions. |

Tests:
- `pages/SandboxCommissions.test.tsx` and `pages/SandboxCalculator.test.tsx` pin names, roles and test ids (section 0.5).
- `Sandbox.tsx` and `SandboxPnL.tsx` have no tests.

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- **Container.** All four routes sit in `Layout`, and each wraps itself in a second `container mx-auto py-6 px-4` (`Sandbox.tsx:410`, `SandboxPnL.tsx:160`, `SandboxCommissions.tsx:214`, `SandboxCalculator.tsx:108`). Content is therefore about 1216 wide and centred at 1440, 16 further in than the other pages.
- **How the pages are reached.** Only /sandbox is in a menu: the profile menu item "Sandbox" (`config/navigation.ts:93`, flask icon). The other three are reached through header buttons that cross-link the four pages. The recon calls these "navigation dressed as actions" (`recon/pages-trading-books.md`, shared pattern 2).
- **Browser tab titles.**
  - /sandbox: "Sandbox | OpenAlgo"
  - /sandbox/mypnl: "Sandbox P&L | OpenAlgo"
  - /sandbox/commissions and /sandbox/calculator: plain "OpenAlgo" (`hooks/usePageTitle.ts:25-26`, fallback `:93-105`).
- **Mode.** All four pages show sandbox data in Live and in Analyze. No markup changes by mode.
- **Toasts.** Every toast on these pages goes through `showToast` with category `analyzer`, which the trader can switch off (`stores/alertStore.ts`).

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

- **Padding and targets.** Panels get 16 padding on desktop and 12 on tablet and phone. Touch targets are 44 below 768. On tablets, page actions are 36 and in-row controls 32.
- **Shell.** Use `BooksShell` (Ca6A) for desktop and tablet, as `briefs/python.md` does. It is the only shell that takes `broker` and `initial`, and the crypto boards need `deltaexchange`.
  - Props: `current: 'sandbox'` (the Rail Ca25 key exists, in the System group), `title` (table below), `broker: 'zerodha'` or `'deltaexchange'`, `initial: 'T'`, `fold: 900`, and `overlay` for dialogs and toasts.
  - It has two known gaps, shared with the books and Python families. It draws tablet at 768 only, so extend it with a 1024 width. It has no `breadcrumb`, so extend it with one; until then show the title alone.
- **Phone.** Use `AppShell` (Ca39, device phone) with `PhoneTopBar` (Ca32) and `PhoneBottomBar` (Ca33) at `current: 'menu'`, since none of the four pages is among the bottom bar's five.

The top bar title is the page's own h1, verbatim:

| Route | Top bar title | Breadcrumb |
| --- | --- | --- |
| /sandbox | Sandbox Configuration | none |
| /sandbox/mypnl | My P&L History | Sandbox |
| /sandbox/commissions | Sandbox Charges | Sandbox |
| /sandbox/calculator | Brokerage Calculator; on crypto, Fee Calculator | Sandbox |

Test pin: on /sandbox/calculator, `getByRole('heading', { name: 'Brokerage Calculator' })` and `{ name: 'Fee Calculator' }` must both still pass (`SandboxCalculator.test.tsx:193`, `:212`). Whatever element carries the title must be a heading with exactly that text.

Why the breadcrumb: in Live mode, "My P&L History" and "Sandbox Charges" sit next to Live figures elsewhere in the app. "Sandbox" in the breadcrumb, and in the section nav below, says plainly that every figure here is sandbox money.

### 0.3 The Sandbox section nav (new; a departure the owner should see)

Today the four pages cross-link through header buttons, and a different set on each page:

| Page | Header buttons today |
| --- | --- |
| /sandbox | My P&L, Charges, Calculator, plus Reset to Defaults |
| My P&L | Transaction Costs, Sandbox Config |
| Charges | the calculator link, Sandbox Config, My P&L |
| Calculator | the plan link, Sandbox Config, My P&L |

In v3, one **section nav band** replaces the cross-links. It is the same on all four pages and sits directly under the top bar:

- **Items, in order:** "Sandbox Config" (/sandbox), "My P&L" (/sandbox/mypnl), "Charges" (/sandbox/commissions), "Calculator" (/sandbox/calculator).
  - Every label is a source word. "Charges" and "Calculator" are the /sandbox header's own labels (`Sandbox.tsx:430`, `:436`).
  - "Sandbox Config" and "My P&L" are the labels the other three pages use (`SandboxPnL.tsx:179`, `SandboxCommissions.tsx:231`, `:237`).
  - The words are neutral, so they are true for both markets (`WORDS-BY-MARKET.md` rule 2: shared parts use neutral words).
- **Look.** `Tabs` (Ca1J) at size 40 with `stretch: false` and the hairline on; the current page is the current item. Phone: the same look at 44 high. Tabs has no 44 size (gap), so draw that band locally, copying the Tabs label, rule and current-item treatment.
- **Semantics (for the build).** A `nav` of links with `aria-current="page"` on the current one, **never** `role="tab"`. These tests count tabs:
  - `getAllByRole('tab')` must equal exactly the three Indian calculator tabs (`SandboxCalculator.test.tsx:194-198`).
  - `queryByRole('tab')` must find nothing on the crypto calculator (`:218`).
- **Links the tests still need.** `getByRole('link')` throws when two links match, so each of these names may appear on its page only once:
  - **Sandbox Charges:** links matching /Sandbox Config/ (to /sandbox), /My P&L/ (to /sandbox/mypnl), and /Brokerage Calculator/ or /Fee Calculator/ (to /sandbox/calculator). Source: `SandboxCommissions.test.tsx:96`, `:247-252`.
    - The nav provides the first two.
    - The calculator link stays as a page action in the page band, with the market word: "Brokerage Calculator" or "Fee Calculator". The nav item "Calculator" does not match that pattern.
  - **Calculator:** a link matching /Brokerage Plan/ or /Venue Fee/ to /sandbox/commissions (`SandboxCalculator.test.tsx:86`, `:213`). This stays as the page action in the page band. The nav item "Charges" does not match.
- **What stays as a page action:**
  - "Reset to Defaults" on /sandbox.
  - "Transaction Costs" on My P&L, a deep link to `/sandbox/commissions?tab=report` that the nav cannot express.
  - The two market-worded cross-links above.

Why: four pages that a trader moves between in one sitting, such as setting the plan, pricing a trade, then checking the P&L, read as one section. A fixed nav in one place beats four different button rows, and it frees the page band for each page's real action.

### 0.4 Rules that hold on all four pages

1. **Behaviour stays.** That covers:
   - every request, toast, wording and enable or disable rule;
   - the 300 ms pricing delay on the calculator;
   - the `?tab=report` deep link;
   - the 1 s refetch after a reset;
   - the CSV downloads.

   Nothing on these pages is live: there is no socket and no polling (each route's x.3 says what refetches).
2. **Words.** Copy every label from the inventories verbatim. The market words on Charges and Calculator come from the source per market (`lib/sandboxCharges.ts` `CHARGE_WORDS`). A crypto screen never says "Brokerage"; an Indian screen never says "venue fee" or "crypto" (tests pin both, section 0.5).
3. **Numbers.**
   - Figures are mono and right aligned. P&L is always signed. Charges are unsigned and in ink.
   - No currency glyph on figures. Show one quiet currency code (`INR` or `USD`, mono 12, text3) per money group, placed as each route says.
   - Indian grouping and L / Cr on Indian brokers. International grouping and K / M / B on crypto (spec 7.1, approved findings 2 and 3).
   - Today `makeFormatCurrency` (`lib/utils.ts:25-45`) prints "₹" or "$" and "-₹" on every figure. v3 drops the glyph and keeps the sign.
4. **Colour.**
   - Profit and loss only on P&L figures. Charges, turnover, counts, quantities and prices are ink.
   - BUY and SELL are side tones.
   - Product and exchange codes are neutral mono tags.
   - Destructive actions are loss.
   - The accent marks only the current nav item and the selected segment.
5. **One primary per section.**
   - /sandbox: none in the band. A field's "Set" button turns primary while that field is edited (source behaviour).
   - My P&L: none.
   - Charges: "Save charges" on the Brokerage Plan view, "Show" on the Transaction Costs view.
   - Calculator: the plan link ("Brokerage Plan" or "Venue Fee"), as today.
6. **One DOM path at a time.** Where a phone layout replaces a desktop table with a list, render one or the other, never both hidden by CSS. The tests use `getByText` and `getByRole`, which throw on two matches:
   - "Statutory charges", "Total charges" and "0.1% on buy and sell" must each be unique on their view.
   - Tests run in jsdom at 1024 wide, so the desktop path must be the default when the width is unknown.
7. **Nothing hover-only.** Every action is a visible button or link, and tooltips only repeat a visible label.
8. **Icons.** Drop the decorative icons before page titles and card titles: Settings before "Sandbox Configuration" and before every category title, ReceiptText before "Sandbox Charges", Calculator before the calculator title. Buttons keep their icon (`Icon` CaB): save, download, calculator, settings, chart-column, calendar, briefcase, package, activity, circle-alert, loader-circle, receipt. Two source icons are not in the curated set (`icons/lucide-curated.json`, 239 names):
   - `rotate-ccw`: use `undo-2` (gap noted).
   - `receipt-text`: use `receipt` (gap noted).

### 0.5 Test pins the design must keep

| Test | What it pins |
| --- | --- |
| `SandboxCommissions.test.tsx` | Test ids `plan-<segment>`. Switch named "Charge sandbox trades". Tabs matching /Brokerage Plan/, /Venue Fee/ and /Transaction Costs/ (real tabs, keep them). Buttons /Save charges/, /Reset to defaults/, "Reset charges", "Show", /Export CSV/. Spin buttons named "{label} amount per executed order" and "{label} percentage of trade value". "Not saved" inside the parent of `plan-<segment>` (`:123-125`). `getByText('Total charges').parentElement` contains the value, and the same for "Statutory charges" and "Total fees" (`:273-277`, `:321`): label and value share a parent. Column headers by name: exactly three "Fee" on the crypto report, none of "STT / CTT", "Exchange", "SEBI", "Stamp duty", "GST", "Brokerage" (`:323-326`). `closest('tr')` on a trade row. No /crypto/i text on the Indian page. No /Brokerage/ text on the crypto page. |
| `SandboxCalculator.test.tsx` | Test ids `calc-<segment>`, `-total`, `-net`, `-brokerage`. `getByText(label).nextSibling` is the value for "Turnover", "STT total", "Exchange txn charge", "GST", "SEBI charges", "Stamp duty", "Points to breakeven" (`:62-68`): label and value stay adjacent siblings. The net figure has class `text-green-500` or `text-red-500` (`:70`; at the v3 build either keep the class or change the test with the token). Inside an Indian equity or F&O card the only buttons are the exchange buttons, in order [main, other], with `aria-pressed` (`:177-179`): add no other button inside a card. Inputs labelled "Buy", "Sell", "Quantity". The heading and tab pins above. |

---

## 1. /sandbox (`pages/Sandbox.tsx`)

### 1.1 Who comes here and what for

A trader who tests orders and strategies in Analyze mode comes here to make the sandbox account behave like their Live account:
- starting capital;
- leverage per product;
- square-off time per exchange;
- how often pending orders and MTM are checked;
- how expired F&O settles;
- an optional weekly fund reset.

They come rarely: at setup, before a new test, and to wipe the sandbox clean with "Reset to Defaults". The docs tell them to "Verify square-off and reset configuration instead of assuming defaults" (`openalgo-docs/new-features/api-analyzer.md`).

### 1.2 Priority

- **1440 x 900:** title, the section nav, the description, "Reset to Defaults", and all five categories with all 16 fields, each with its Set button and helper. A trader should see the whole configuration at once and compare it with the Live account without scrolling.
- **1024 x 768:** Capital Settings and Leverage Settings in full, plus Square-Off Times (IST) and Update Intervals (seconds). F&O Expiry Settlement may start below the fold.
- **390 x 844:** the section nav and Capital Settings (Starting Capital, Reset Day, Reset Time). Everything else scrolls. On phone, "Reset to Defaults" moves to the end of the page: it is rare and destructive, and it should not sit by the thumb at the top.
- **Lower or behind a disclosure:** nothing is hidden behind a disclosure; every setting is one tap away. The reset dialog is the only overlay.

### 1.3 Inventory

**Header (`:411-443`, `flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4`).**
- h1 "Sandbox Configuration", text-3xl bold, with a Settings icon before it (`:413-417`).
- Sub "Configure sandbox environment settings" (`:418`).
- Buttons in `flex flex-wrap gap-3` (`:419-442`):
  - "My P&L": primary, `BarChart3` icon, link to /sandbox/mypnl.
  - "Charges": outline, `ReceiptText`, link to /sandbox/commissions.
  - "Calculator": outline, `Calculator`, link to /sandbox/calculator.
  - "Reset to Defaults": destructive, `RotateCcw`, opens the dialog.

**Categories.** The server sends them in this order (`openalgo/blueprints/sandbox.py:104-218`). The page renders one Card per category in `space-y-6` (`:447`).
- CardTitle is the category title with a Settings icon in the primary colour (`:451-455`).
- Fields sit in `grid grid-cols-1 md:grid-cols-2 gap-6` (`:457`).
- Each field (`:459-465`) has:
  - a Label (font-semibold) built by `formatConfigLabel` (`:60-73`). It title-cases each word and upper-cases only NSE, BSE, CDS, BCD, MCX, NCDEX, NCO, MIS, CNC and NRML, so `mtm_update_interval` renders "Mtm Update Interval";
  - the control, a `flex gap-2` with the control at `flex-1` and a "Set" button (`size sm`, Save icon);
  - the description as helper, `text-xs text-muted-foreground`.

The "Set" button is `variant default` (primary) while the field is modified, else `secondary` (`:204-236` and every branch).

| Category title (server) | Label as shown | Control (source lines) | Options, limits | Default | Helper (seeded description, verbatim) |
| --- | --- | --- | --- | --- | --- |
| Capital Settings | Starting Capital | Select (`:327-353`); value shown is `parseFloat(value).toFixed(0)` | "1,00,000 (1 Lakh)", "5,00,000 (5 Lakhs)", "10,00,000 (10 Lakhs)", "25,00,000 (25 Lakhs)", "50,00,000 (50 Lakhs)", "1,00,00,000 (1 Crore)" (`:51-58`) | 1,00,00,000 (1 Crore) | "Starting sandbox capital in INR (₹1 Crore) - Min: ₹1000" |
| | Reset Day | Select (`:208-236`) | Never, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday (`:40-49`) | Never | "Day of week for automatic fund reset (Never = disabled)" |
| | Reset Time | `input type="time"` (`:280-299`) | | 00:00 | "Time for automatic fund reset (IST)" |
| Leverage Settings | Equity MIS Leverage | `input type="number"` min 1, max 50, step 0.1 (`:302-324`) | | 5 | "Leverage multiplier for equity MIS (NSE/BSE) - Range: 1-50x" |
| | Equity CNC Leverage | same | | 1 | "Leverage multiplier for equity CNC (NSE/BSE) - Range: 1-50x" |
| | Futures Leverage | same | | 10 | "Leverage multiplier for all futures (NFO/BFO/CDS/BCD/MCX/NCDEX) - Range: 1-50x" |
| | Option Buy Leverage | same | | 1 | "Leverage for buying options (full premium) - Range: 1-50x" |
| | Option Sell Leverage | same | | 1 | "Leverage for selling options (same as buying - full premium) - Range: 1-50x" |
| Square-Off Times (IST) | NSE BSE Square Off Time | time input | | 15:15 | "Square-off time for NSE/BSE MIS positions (IST)" |
| | CDS BCD Square Off Time | time input | | 16:45 | "Square-off time for CDS/BCD MIS positions (IST)" |
| | MCX Square Off Time | time input | | 23:30 | "Square-off time for MCX MIS positions (IST)" |
| | NCDEX Square Off Time | time input | | 17:00 | "Square-off time for NCDEX MIS positions (IST)" |
| Update Intervals (seconds) | Order Check Interval | `input type="number"` min 1, max 30, step 1 (`:356-378`) | | 5 | "Interval in seconds to check pending orders - Range: 1-30 seconds" |
| | Mtm Update Interval | number, min 0, max 60, step 1 | | 5 | "Interval in seconds to update MTM - Range: 0-60 seconds (0 = manual only)" |
| F&O Expiry Settlement | Expiry Settlement Timing | Select (`:239-277`) | "On expiry day at market close", "Next day after expiry (legacy)" (`:243-244`) | On expiry day at market close | "When expired F&O settles: 'expiry_day_close' (at exchange close on expiry day) or 'next_day' (from midnight after expiry)" |
| | Option Expiry Settlement | Select | "Last traded price (keeps ITM value)", "Zero - all options expire worthless" (`:247-248`) | Last traded price (keeps ITM value) | "Expired option settlement price: 'ltp' (last traded price, keeps ITM value) or 'zero' (all options expire worthless)" |

- **Fallbacks.** Any other key renders a text input (`:381-398`). No field has a placeholder.
- **Defaults** are seeded in `openalgo/database/sandbox_db.py:610-725`.
- **Helper text** comes from the database. The blueprint's fallback descriptions are different and apply only when the database has none.
- **No client-side validation.** The browser limits the number spinners. Everything else is checked by the server and comes back as a toast.

**Toasts.** All use category `analyzer`.

| When | Kind | Text |
| --- | --- | --- |
| Load throws | error | "Failed to load configuration" (`:100`) |
| Set succeeds | success | the server message: "Configuration {config_key} updated successfully" (raw key, e.g. "Configuration starting_capital updated successfully"; `sandbox.py:303`) |
| Set refused | error | the server message. One of: "Starting capital must be one of: ₹1L, ₹5L, ₹10L, ₹25L, ₹50L, or ₹1Cr", "Leverage must be at least 1x", "Leverage cannot exceed 50x", "Order check interval must be between 1-30 seconds", "MTM update interval must be between 0-60 seconds (0 = manual only)", "Time must be in HH:MM format", "Invalid time format", "Reset day must be one of: Never, Monday, ...", "Expiry settlement timing must be 'expiry_day_close' or 'next_day'", "Option expiry settlement must be 'ltp' or 'zero'", "{config_key} must be a positive number", "{config_key} must be a valid number", "Missing config_key or config_value", "Failed to update configuration", "Error updating configuration: ..." (`sandbox.py:232-311`, `:924-1015`) |
| Set throws | error | "Failed to save configuration" (`:167`) |
| Reset succeeds | success | "Configuration and data reset to defaults successfully. All orders, trades, positions, holdings, and P&L history have been cleared." (`sandbox.py:383`) |
| Reset refused | error | the server message, e.g. "Another mode change is still in progress. Try again in a moment." or "Error resetting configuration: ..." |
| Reset throws | error | "Failed to reset configuration" (`:198`) |

**Dialog "Reset ALL Sandbox Data"** (`:474-521`). This is a `Dialog`, so it shows the X close button and closes on Esc or an outside click.
- Title "Reset ALL Sandbox Data", in the destructive colour, with a RotateCcw icon (`:477-480`).
- Body:
  1. A destructive Alert: "This action cannot be undone!"
  2. "This action will:" (semibold), then a bulleted list:
     - "Delete all orders, trades, positions, and holdings"
     - "Reset funds to starting capital (1.00 Crore)"
     - "Reset all configuration values to defaults, including the brokerage plan"
     - "Clear all historical data"
  3. A muted line: "Are you absolutely sure you want to reset everything?"
- Footer:
  - "Cancel": ghost.
  - "Yes, Reset Everything": destructive. While running it shows a spinner and "Resetting..." and is disabled (`:510-516`).
- On success: toast, close the dialog, refetch the configuration 1 s later. On failure: toast, and the dialog stays open.

**States.**
- **Loading:** an 8 x 8 primary spinner, centred, in `container mx-auto py-8 px-4` (`:401-406`). No text.
- **Error:**
  - A non-OK response is silent and the page shows the header with no categories (`:93-97`).
  - A thrown error toasts "Failed to load configuration" and leaves the same empty page.
- **Empty:** none.

**Live updates:** none. One GET on mount; a refetch only after a reset.

### 1.4 Markets

There is no market branch. `Sandbox.tsx` never reads the broker or the market, and `api_get_configs` sends the same five categories to every broker. A trader on a crypto broker sees today:
- Lakh and Crore capital options with Indian grouping;
- "Starting sandbox capital in INR (₹1 Crore)";
- "Square-Off Times (IST)" with rows for NSE, BSE, CDS, BCD, MCX and NCDEX;
- leverage helpers that name Indian exchanges;
- "F&O Expiry Settlement";
- the dialog's "(1.00 Crore)" and "including the brokerage plan" ("Venue fee" on that market).

The engine still uses some of these for crypto: CRYPTO futures take `futures_leverage` and options take the option leverages (`openalgo/sandbox/fund_manager.py:935-958`). The square-off times do not apply to a 24/7 venue.

Per spec 7.1, draw no crypto row for this page. The mismatch is a finding (section 7) and an open question (section 8).

### 1.5 Today's layout and what is wrong for a trader

**Breakpoints.** The header stacks below md (768) and sits on one row above it. The field grid is one column below md and two from md up, inside each category card.

What is wrong:
- **Height.** At 1440 the page is roughly 1,650 high: five cards, each with a 72 header and two-column fields of about 90 each, inside a 1216 container. Only Capital Settings and part of Leverage Settings show above the 900 fold (an estimate from the classes). A trader comparing square-off times with the Live account has to scroll past capital and leverage every time.
- **Wasted width.** The double container shrinks content to 1216 and centres it. Each field's control stretches to half a card (about 560) for values like "5" or "15:15".
- **Header buttons.** Four buttons, three of which are navigation. The one primary is "My P&L" (a link), so the page's actual primary task, setting a value, reads as secondary. "Reset to Defaults" is a filled red button right next to them.
- **Unclear state.** Saving is per field and silent until the toast. Nothing but the Set button's colour says which fields hold unsaved edits.
- **Raw key in the toast.** The success toast prints the raw key ("starting_capital").
- **Icons.** A primary-coloured Settings icon repeats before every card title.

### 1.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824):

1. **Section nav 40** (0.3), current "Sandbox Config".
2. **Page band 56.** Local; surface, bottom hairline, 16 padding. At the left, the description "Configure sandbox environment settings" (14, text2). At the right, "Reset to Defaults": `Button` (CaS) `danger-outline` 32, icon `undo-2`.
3. **Body 728:** two columns, 600 and 600, on a 1px vertical hairline. Every category is a `SectionPanel` (Ca29) with header 36, padding 0 and divide bottom. The title is the server's category title, verbatim.
   - **Left column:** Capital Settings (3 rows), Leverage Settings (5 rows): about 600 high.
   - **Right column:** Square-Off Times (IST) (4 rows), Update Intervals (seconds) (2 rows), F&O Expiry Settlement (2 rows): about 690 high.
   - Both fit, so all 16 fields are above the fold.
4. **Setting row** (local, the one repeated part; draw it once as a local component with variants `inline` and `stacked`).
   - Padding 12 16, bottom hairline.
   - **Left block, 288 wide:** the label (14/500, text) and the helper under it (12/16, text2; wraps to 1 or 2 lines).
   - **Right control group, right-aligned and 264 wide:**
     - the control at 192: `SelectTrigger` (Ca1G) 32 for the selects, `Input` (Ca1E) 32 with `mono` for times and numbers;
     - an 8 gap;
     - "Set": `Button` (CaS) size 32, `secondary`, icon `save`. It becomes `primary` while its field is edited (source behaviour). That edited state is also the only unsaved signal, so draw one edited row on a state board.
   - Row heights: 52 with a one-line helper, 68 with two.
   - **Stacked variant** (the two expiry rows only): label and helper span the full 568, then a control row with the select at 320 and Set. Height about 120. The option "Zero - all options expire worthless" needs about 290 and must never be truncated.
   - Values are drawn as the control shows them: "1,00,00,000 (1 Crore)", "Never", "00:00", "5", "15:15".
5. **Dialog "Reset ALL Sandbox Data"** on the overlay layer: `Dialog` (Ca15) width 448, `closable: true` (the source shows the X).
   - Title in the loss tone; drop the icon.
   - Body:
     - `InlineAlert` (Ca14) tone `loss`, text "This action cannot be undone!";
     - "This action will:" (14/600);
     - the four bullets (14, text);
     - "Are you absolutely sure you want to reset everything?" (14, text2).
   - Footer: "Cancel" (`ghost` 32) and "Yes, Reset Everything" (`danger` 32). The running state shows `Spinner` (CaZ) 16 and "Resetting...".
6. **Toasts:** `Toast` (Ca13) success or error, placed as the app's toaster places them.

Why:
- A configuration page is read as a whole and compared with the broker. Two columns get the full set above the fold.
- The label and helper sit by the control so each row reads as one sentence.
- The Set button stays at each row's end because saving is per field.
- Reset moves from a filled red button among links to a danger-outline at the band's edge, so it reads as the one destructive act.

**Tablet 1024 x 768** (body 968 x 692, padding 12):
- Section nav 40, then page band 48: description at left, "Reset to Defaults" `danger-outline` 36 at right.
- Two columns of 484. In the row, the left block is 220 and the control group 240 (control 176, Set 56). Helpers wrap to 2 or 3 lines; rows are 68 to 84.
- Above the fold: Capital Settings, Leverage Settings, Square-Off Times (IST), Update Intervals (seconds). F&O Expiry Settlement (stacked rows) follows below.

**Tablet 768 x 1024** (body 712 x 948):
- One column, full width.
- Rows are inline, with the left block 408 and the control group 264. The expiry rows stay inline, with the select at 320 and the left block 288.
- Targets 36, rows 52 to 84.
- Above the fold: Capital, Leverage, Square-Off. The rest scrolls.

**Phone 390 x 844** (body 390 x 644):
1. Section nav 44 (local, Tabs look). It holds four items that hug their labels (about 360 in all). It scrolls sideways if a longer label ever arrives.
2. Page band 44: the description, one line, 14 text2.
3. Categories as `SectionPanel` with header 40. Every setting row is stacked: label (14/500), helper (12, wraps), then a control row 44 high, with the control flexible and "Set" (`Button` 44, secondary, label "Set", about 72 wide). Rows run 114 to 146.
4. At the very end, a panel with "Reset to Defaults" (`danger-outline` 44, full width, icon `undo-2`), 12 padding.
5. The dialog is a centred `Dialog` 358 wide. "Cancel" and "Yes, Reset Everything" are 44 high, side by side.

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Tabs Ca1J, SectionPanel Ca29, SelectTrigger Ca1G (with Menu Ca1H for the open state), Input Ca1E, Button CaS, Dialog Ca15, InlineAlert Ca14, Spinner CaZ, Skeleton Ca10, Toast Ca13, Icon CaB.

**Drawn locally:**
- the page band;
- the setting row (inline and stacked);
- the phone section nav at 44;
- the loading layout: the band plus two columns of `Skeleton` rows (label 120 x 14, helper 240 x 12, control 192 x 32), in place of today's lone spinner. The source has no text, so draw none.

### 1.7 Sample data

- Broker `zerodha`, user "trader", initial T, 17 Dec 2026, 14:35 IST.
- Show the defaults, with one edited row for the state board: Equity MIS Leverage typed as "4", its Set button primary.
- Toast board, success: "Configuration equity_mis_leverage updated successfully".
- Toast board, error: "Leverage cannot exceed 50x" (Futures Leverage typed as "60").

---

## 2. /sandbox/mypnl (`pages/SandboxPnL.tsx`)

### 2.1 Who comes here and what for

After running orders or strategies in the sandbox, a trader checks how the sandbox account did:
- today's realized P&L and open MTM;
- today's charges and the net;
- realized P&L net of charges over the account's life;
- then the day-by-day history, each position, settled holdings and the last 50 fills.

It is the sandbox's own P&L view, separate from the Live PnL Tracker (`openalgo-docs/new-features/pnl-tracker.md:74`). The page is read-only and exports CSV.

### 2.2 Priority

- **1440 x 900:** every summary figure: the Today group (Realized P&L, Positions MTM, Holdings MTM, Total MTM, Charges, Net of Charges) and the Lifetime group (All-Time P&L, Charges, Realized Net of Charges). Then the view switch, Export, and about 12 rows of the Date-wise table.
- **1024 x 768:** both summary groups, the view switch, and the first 6 table rows.
- **390 x 844:** Net of Charges as the hero, then the rest of the Today and Lifetime figures, the "Transaction Costs" link, and the view switch. The list rows start at the fold.
- **Lower or behind a switch:** the four views (Date-wise P&L, Positions, Holdings, Recent Trades) stay behind one switch, as today. Export belongs to the current view.

### 2.3 Inventory

**Header (`:162-183`).**
- h1 "My P&L History" (`:164`), sub "Track your daily and historical profit & loss" (`:166`).
- Outline buttons:
  - "Transaction Costs": ReceiptText icon, link `/sandbox/commissions?tab=report` (`:170-175`).
  - "Sandbox Config": Settings icon, link /sandbox (`:176-181`).

**Summary row A (`:186`, `grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4`).** Each card has a label (sm muted), a value (2xl bold) and a badge.

| Label | Value | Colour | Badge |
| --- | --- | --- | --- |
| "Realized P&L" (`:190`) | `today_realized_pnl` | P&L colour | "Today", `default` when >= 0, else `destructive` |
| "Positions MTM" | `positions_unrealized_pnl` | P&L colour | "Unrealized" (`secondary`) |
| "Holdings MTM" | `holdings_unrealized_pnl` | P&L colour | "Unrealized" (`outline`) |
| "Total MTM" (`:234`), card `border-2 border-primary` | `today_total_mtm` | P&L colour | "Today" |
| "All-Time P&L" (`:245`) | `all_time_realized_pnl` | P&L colour | "Lifetime", `default` or `destructive` |

**Summary row B (`:260`, `md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8`).**

| Label | Value | Colour | Badge |
| --- | --- | --- | --- |
| "Charges" | `today_charges` | not coloured | "Today" (`secondary`) |
| "Net of Charges" (`:272`), card `border-2 border-primary` | `today_net_mtm` | P&L colour | "Today" |
| "Charges" | `total_charges` | not coloured | "Lifetime" (`outline`) |
| "Realized Net of Charges" (`:290`) | `all_time_net_realized_pnl` | P&L colour | "Lifetime" (`outline`) |

- **Figures.** `formatCurrency` from `makeFormatCurrency(user?.broker)` (`:107`): INR en-IN, or USD en-US on `deltaexchange`. It prints at least 2 decimals, no plus sign, and "-₹" for a loss.
- **P&L colour.** `getPnLColor` (`:99-103`) returns `text-green-500` above 0, `text-red-500` below, and nothing at 0.

**Tabs (`:304-322`).** Triggers have icons:
- "Date-wise P&L" (Calendar)
- "Positions" (Briefcase)
- "Holdings" (Package)
- "Recent Trades" (Activity)

The default is Date-wise. Each tab is a Card with a title. Its Export button (outline sm, Download icon) shows only when that tab has rows and downloads `/sandbox/mypnl/export/{daily|positions|holdings|trades}`.

**Date-wise P&L.** Card "Date-wise P&L Report" (`:328`); button "Export CSV".

| Column | Align | Format |
| --- | --- | --- |
| Date | left | `YYYY-MM-DD`, semibold |
| Realized P&L | right | money, P&L colour |
| Positions MTM | right | money, P&L colour |
| Holdings MTM | right | money, P&L colour |
| Total Unrealized | right | money, P&L colour |
| Total MTM | right | money, bold, P&L colour |
| Charges | right | money |
| Net MTM | right | money, bold, P&L colour |
| Portfolio Value | right | money, primary colour |

- Rows come newest first, up to 30. One row per trading day, written at 23:59 IST. An Indian account skips weekends and holidays; a 24/7 crypto account gets every day (`catch_up_processor.py:272-291`).
- Portfolio Value = available balance + used margin (`squareoff_thread.py:236-239`).
- Empty state (`:401-405`): Calendar icon, "No daily P&L data yet. Snapshots are captured at 23:59 IST daily." and "Start trading to see your date-wise P&L history."

**Positions.** Card "Position-wise P&L" (`:415`); button "Export CSV".

| Column | Align | Format |
| --- | --- | --- |
| Symbol | left | semibold |
| Exchange | left | outline badge |
| Product | left | badge: MIS `secondary`, CNC `default`, others `outline` (`:452`) |
| Qty | right | raw integer, signed for shorts ("-400") |
| Avg Price | right | money |
| LTP | right | money |
| Today's P&L | right | money, P&L colour; the position's realized P&L today |
| All-Time P&L | right | money, P&L colour; accumulated realized P&L |
| Status | left | badge "Open" (`default`) or "Closed" (`secondary`) |
| Last Updated | left | `YYYY-MM-DD HH:MM:SS`, xs muted |

- Rows are open and closed positions, most recently updated first.
- Empty state: "No positions found. Start trading to see your P&L history." (`:493`).

**Holdings.** Card "Holdings P&L (T+1 Settled)" (`:504`); button "Export CSV".

| Column | Align | Format |
| --- | --- | --- |
| Symbol | left | semibold |
| Exchange | left | outline badge |
| Qty | right | raw |
| Avg Price | right | money |
| LTP | right | money |
| Unrealized P&L | right | money, P&L colour |
| P&L % | right | **`formatCurrency(pnl_percent)%` (`:549`), so it prints "₹0.84%" (bug)** |
| Settlement Date | left | `YYYY-MM-DD` |

Empty state: "No holdings found. CNC positions settle to holdings after T+1." (`:562`).

**Recent Trades.** Card "Recent Trades (Last 50)" (`:573`); button "Export All CSV".

| Column | Align | Format |
| --- | --- | --- |
| Trade ID | left | **`tradeid.slice(0, 12)` + "..." (`:602`)**, mono xs. Sandbox ids are `TRADE-YYYYMMDD-HHMMSS-xxxxxxxx` (`openalgo/sandbox/execution_engine.py:1245-1250`), so every row reads "TRADE-202612..." |
| Symbol | left | semibold |
| Exchange | left | outline badge |
| Action | left | badge: BUY `default`, SELL `destructive` |
| Qty | right | raw |
| Price | right | money |
| Charges | right | money |
| Product | left | badge, as in Positions |
| Timestamp | left | `YYYY-MM-DD HH:MM:SS` |

Empty state: "No trades found. Start trading to see your trade history." (`:644`).

**Other behaviour.**
- **Exports:** a 404 JSON reply when there is nothing to export, e.g. "No daily P&L data to export". The button only shows when rows exist, so a trader rarely meets it.
- **States:**
  - Loading: the same 8 x 8 spinner, no text (`:139-145`).
  - Error: a non-OK reply or a throw is silent (`:117-132`). The page then renders every summary as 0.00 and every tab empty, which reads as "no trading", not "could not load". This is a finding.
- **Live updates:** none. One GET on mount; no refresh button, no socket. No dialogs, no sorting, no toasts.

### 2.4 Markets

Only the currency formatter branches (`:107`, `lib/utils.ts:25-45`): USD and en-US grouping on `deltaexchange`. Everything else is Indian on every broker:
- the Product column and its MIS and CNC badges;
- the Holdings tab and "CNC positions settle to holdings after T+1.";
- "Snapshots are captured at 23:59 IST daily."

Delta has no holdings and no product types (spec 7.1). So, as for the PnL Tracker in `briefs/books-a.md`, draw no crypto row. Flag the Indian words (section 7).

### 2.5 Today's layout and what is wrong for a trader

**Breakpoints.** Row A is 1, 2 and then 5 columns; row B is 1, 2 and then 4. Each card is about 230 wide at 1440. Tables scroll sideways inside their cards.

What is wrong:
- **Mixed scopes.** The nine figures mix "Today" and "Lifetime" across two rows: All-Time P&L sits among the today figures, and today's Charges and Net sit with the lifetime ones. The two cards that matter most are marked by a primary border rather than by size or place.
- **Badge colour.** The badge on Realized P&L and All-Time P&L turns red for a loss, which repeats the figure's own colour on a label.
- **No signs.** Figures carry no sign, so a red "₹1,100.00" and a green one differ by colour alone.
- **Position-wise.** It shows only realized P&L, so an open position reads 0.00 in both P&L columns while its MTM is in the summary. The API sends `unrealized_pnl` per position, but the page does not show it.
- **Two bugs.** The holdings percentage prints a rupee sign, and the trade id cut shows the same 12 characters on every row.
- **Failed load.** A failed load looks like an empty, flat account.

### 2.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824):

1. **Section nav 40**, current "My P&L".
2. **Page band 56.** At the left, the description "Track your daily and historical profit & loss" (14, text2). At the right, "Transaction Costs" (`Button` outline 32, icon `receipt`), linking to `/sandbox/commissions?tab=report`.
3. **Today strip, 112:** a local strip of `Stat` (Ca26) cells on 1px hairlines.
   - A header row 28 holds the micro label "Today" at the left (text2) and the quiet currency code "INR" at the right.
   - Cells left to right, read as a sum:

     | Cell | Width | Stat size | Caption |
     | --- | --- | --- | --- |
     | Realized P&L | 170 | `md` | none |
     | Positions MTM | 170 | `md` | "Unrealized" |
     | Holdings MTM | 170 | `md` | "Unrealized" |
     | Total MTM | 260 | `xl` | none |
     | Charges | 170 | `md`, tone `text` | none |
     | Net of Charges | 260 | `xl` | none |

   - P&L cells use tone `auto` with signed values. The badge word "Today" moves into the header row once.
4. **Lifetime strip, 104:** a header row 28 with the micro label "Lifetime", then three cells of 400 at Stat `lg`: All-Time P&L (auto), Charges (text), Realized Net of Charges (auto).
5. **View band 40** (local, surface, bottom hairline, 16 padding).
   - At the left, `Segmented` (Ca1I) size 28, `mono: false`, with options "Date-wise P&L", "Positions", "Holdings", "Recent Trades" (no icons).
   - Then the current card title, 14/500 text2: "Date-wise P&L Report", "Position-wise P&L", "Holdings P&L (T+1 Settled)" or "Recent Trades (Last 50)".
   - At the right, "Export CSV" (or "Export All CSV" on Recent Trades): `Button` outline 28, icon `download`, shown only when the view has rows (source rule).
6. **Table:** `DataTable` (Ca2Z) density 36, inset 16. Rows above the fold: (824 - 40 - 56 - 112 - 104 - 40 - 36) / 36 = 12.
   - **Date-wise:**

     | Column | Width | Kind and format |
     | --- | --- | --- |
     | Date | 136 | code, mono |
     | Realized P&L | 128 | signed |
     | Positions MTM | 128 | signed |
     | Holdings MTM | 128 | signed |
     | Total Unrealized | 136 | signed |
     | Total MTM | 136 | signed, strong |
     | Charges | 112 | number, ink |
     | Net MTM | 136 | signed, strong |
     | Portfolio Value | flexible, about 128 | number, ink; not the accent (the accent marks only the current thing) |

   - **Positions:**

     | Column | Width | Kind and format |
     | --- | --- | --- |
     | Symbol | flexible, about 216 | symbol, exchange tag hidden |
     | Exchange | 80 | tag |
     | Product | 72 | tag |
     | Qty | 72 | number, signed for a short |
     | Avg Price | 112 | number |
     | LTP | 112 | number |
     | Today's P&L | 128 | signed |
     | All-Time P&L | 128 | signed |
     | Status | 88 | `StatusPill` (CaV): "Open" tone `working`, "Closed" tone `off` |
     | Last Updated | 160 | mono 12, text2 |

     A closed row's Qty is "0" in text2.
   - **Holdings:**

     | Column | Width | Kind and format |
     | --- | --- | --- |
     | Symbol | flexible | symbol |
     | Exchange | 80 | tag |
     | Qty | 80 | number |
     | Avg Price | 128 | number |
     | LTP | 128 | number |
     | Unrealized P&L | 144 | signed |
     | P&L % | 96 | signed with "%", no currency (the bug fixed in the drawing; see section 7) |
     | Settlement Date | 136 | mono |

   - **Recent Trades:**

     | Column | Width | Kind and format |
     | --- | --- | --- |
     | Trade ID | 136 | mono 12, text2, as the source cuts it |
     | Symbol | flexible | symbol |
     | Exchange | 80 | tag |
     | Action | 72 | `Tag` (CaT) tone `buy` or `sell`, solid |
     | Qty | 72 | number |
     | Price | 112 | number |
     | Charges | 104 | number |
     | Product | 80 | tag |
     | Timestamp | 168 | mono 12, text2 |

7. **Empty views:** `EmptyState` (Ca17) inside the table area. Icons `calendar`, `briefcase`, `package` and `activity`. Title and helper are the source lines: the date-wise view has both; the others have the title only.

Why:
- **Order.** Grouping by time scope answers the trader's two questions in order: how did today go after costs, and how has the account done overall. The today strip reads as a sum, ending in the net.
- **Size.** The two figures the source marks with a border are larger instead, so their weight comes from size and place, not a coloured frame.
- **View switch.** It sits on the table it controls, with that view's Export.

**Tablet 1024 x 768** (body 968 x 692):
- Section nav 40, band 48.
- **Today group:** two rows of three cells, 322 each, under a 28 header row.
  - Row 1: Realized P&L, Positions MTM, Holdings MTM at `lg`.
  - Row 2: Total MTM (`xl`), Charges (`lg`), Net of Charges (`xl`).
- **Lifetime:** one row of three cells.
- Then the view band 40. Segmented at 28, with the title hidden when it does not fit; the title is not needed for meaning.
- **Tables** at density 36 with the same columns, narrowed:
  - Date-wise: Date 112 and money columns 104 to 112; all 9 fit in 944.
  - Positions: Last Updated wraps to two lines (date over time) at 96.
  - Recent Trades: Trade ID 112, Timestamp two lines at 96.
- About 6 rows above the fold.

**Tablet 768 x 1024** (body 712 x 948):
- The same stacking, with summary cells of 237, all at `lg`; Total MTM and Net of Charges at weight 500.
- View band: the Segmented at 36 (touch) on its own line, Export at the right.
- Tables keep a frozen first column (Date or Symbol, 120) with a 1px right hairline and scroll sideways, with the scrollbar visible.

**Phone 390 x 844** (body 390 x 644):
1. Section nav 44, current "My P&L".
2. Band 44: the description, one line.
3. **Hero:** "Net of Charges" as `Stat` `xl` with caption "Today", and the quiet "INR" at the right. Height 88.
4. **Today list:** `KeyValueList` (Ca27) density 36 under a micro header "Today": Realized P&L, Positions MTM ("Unrealized" as a quiet suffix on the label), Holdings MTM (same), Total MTM, Charges. Values are signed P&L, and Charges is ink.
5. **Lifetime list:** micro header "Lifetime", then All-Time P&L, Charges, Realized Net of Charges.
6. **"Transaction Costs"** as a 44 row (`Button` ghost, full width, icon `receipt`, chevron at the right).
7. **View row 56:** a `SelectTrigger` (Ca1G) 44, flexible, showing the current view ("Date-wise P&L"), with the four views in a `Menu` (Ca1H). Beside it, `IconButton` (Ca1D) 44 `download`, aria "Export CSV" (or "Export All CSV"). A four-way Segmented does not fit 366 with these labels at 14.
8. **List:** `PhoneListRow` (Ca52), book rows (`compact: false`):

   | View | Line 1 | Line 2 | Line 3 |
   | --- | --- | --- | --- |
   | Date-wise | date as the mono lead; right: Net MTM signed | "Realized P&L", "Total MTM"; right: "Charges" | "Portfolio Value" |
   | Positions | symbol + exchange and product tags; right: All-Time P&L signed | "Qty", "Avg Price", "LTP"; right: StatusPill | "Today's P&L" and the Last Updated stamp |
   | Holdings | symbol + exchange; right: Unrealized P&L | "Qty", "Avg Price", "LTP"; right: P&L % signed | "Settlement Date" |
   | Recent Trades | symbol + exchange, product; right: Price | Action tag, "Qty"; right: "Charges" | Trade ID and the timestamp stamp |

   Labels are the column headers verbatim.

Above the fold on phone: 44 + 44 + 88 + 208 + 136 + 44 + 56 = 620 of 644.

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Tabs Ca1J, Stat Ca26, SignedValue Ca1W (inside Stat and DataTable), Segmented Ca1I, SelectTrigger Ca1G, Menu Ca1H, Button CaS, IconButton Ca1D, DataTable Ca2Z, SymbolCell Ca1X, Tag CaT, StatusPill CaV, KeyValueList Ca27, EmptyState Ca17, ErrorState Ca18, Skeleton Ca10, PhoneListRow Ca52, Icon CaB.

**Drawn locally:**
- the page band;
- the two summary strips with their header rows (mixed widths and sizes; `StatStrip` Ca30 takes one size for all items);
- the view band;
- the loading layout: strips of `Skeleton` cells plus 8 skeleton rows; `DataTable` has no loading state.

**Proposed error state** (no source text, so this is an open question):
- **Rule:** fail closed, never show zeros (repository rule 6).
- **Look:** `ErrorState` (Ca18) in place of the strips and table, with `action: ''`.
- **Wording:** the owner must approve it before any board shows it.

### 2.7 Sample data

- Broker `zerodha`, user "trader", initial T, 17 Dec 2026, 14:35 IST. Starting capital 1,00,00,000.00.
- The sample set: ten trades, 11 to 17 Dec, shared with the Charges report (section 3.7), plus the spec's three open positions and HDFCBANK, bought on 15 Dec and settled to holdings on 16 Dec.
- 12 and 13 Dec are a weekend, so there are no snapshot rows for those days.

**Today:**

| Figure | Value |
| --- | --- |
| Realized P&L | +1,250.00 (TATAMOTORS, bought 500 at 735.10 and sold at 737.60) |
| Positions MTM | +4,810.00 (spec section 7) |
| Holdings MTM | +410.00 |
| Total MTM | +6,470.00 |
| Charges | 385.26 |
| Net of Charges | +6,084.74 |

**Lifetime:** All-Time P&L +3,150.00 (+2,650.00 - 2,220.00 + 1,470.00 + 1,250.00); Charges 956.81; Realized Net of Charges +2,193.19.

**Date-wise P&L** (newest first; today has no row until 23:59):

| Date | Realized P&L | Positions MTM | Holdings MTM | Total Unrealized | Total MTM | Charges | Net MTM | Portfolio Value |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-16 | +1,470.00 | 0.00 | +667.50 | +667.50 | +2,137.50 | 104.14 | +2,033.36 | 99,52,358.45 |
| 2026-12-15 | 0.00 | +235.00 | 0.00 | +235.00 | +235.00 | 81.43 | +153.57 | 99,99,962.59 |
| 2026-12-14 | -2,220.00 | 0.00 | 0.00 | 0.00 | -2,220.00 | 193.01 | -2,413.01 | 1,00,00,044.02 |
| 2026-12-11 | +2,650.00 | 0.00 | 0.00 | 0.00 | +2,650.00 | 192.97 | +2,457.03 | 1,00,02,457.03 |

How these figures arise:
- **Holdings MTM on 16 Dec:** HDFCBANK closed at 992.75.
- **Positions MTM on 15 Dec:** HDFCBANK was still a CNC position, closing at 984.10.
- **Portfolio Value on 16 Dec** drops by 48,970.00 against 15 Dec. T+1 settlement moves the holding's cost out of used margin without crediting the balance (`openalgo/sandbox/holdings_manager.py`, `stage_transfer_margin_to_holdings`), so Portfolio Value leaves out settled holdings. This is what the app shows; it is in the findings.

**Positions** (most recently updated first):

| Symbol | Exchange | Product | Qty | Avg Price | LTP | Today's P&L | All-Time P&L | Status | Last Updated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE | MIS | 250 | 1,531.40 | 1,543.25 | 0.00 | 0.00 | Open | 2026-12-17 14:35:00 |
| NIFTY29DEC2626000CE | NFO | NRML | 150 | 164.70 | 184.35 | 0.00 | 0.00 | Open | 2026-12-17 14:35:00 |
| SBIN | NSE | MIS | -400 | 870.10 | 872.85 | 0.00 | 0.00 | Open | 2026-12-17 14:35:00 |
| TATAMOTORS | NSE | MIS | 0 | 735.10 | 742.60 | +1,250.00 | +1,250.00 | Closed | 2026-12-17 10:42:51 |
| INFY | NSE | MIS | 0 | 1,589.50 | 1,612.30 | 0.00 | +1,470.00 | Closed | 2026-12-16 14:52:10 |
| ICICIBANK | NSE | MIS | 0 | 1,376.80 | 1,384.20 | 0.00 | -2,220.00 | Closed | 2026-12-14 13:10:37 |
| ITC | NSE | MIS | 0 | 410.25 | 408.15 | 0.00 | +2,650.00 | Closed | 2026-12-11 14:41:08 |

HDFCBANK is not listed: a settled CNC position is deleted when it moves to holdings.

**Holdings:**

| Symbol | Exchange | Qty | Avg Price | LTP | Unrealized P&L | P&L % | Settlement Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HDFCBANK | NSE | 50 | 979.40 | 987.60 | +410.00 | +0.84% | 2026-12-16 |

**Recent Trades:** the twelve fills in section 3.7, newest first. Each row has Trade ID "TRADE-202612...", Exchange, Action, Qty, Price, Charges (that fill's total), Product and Timestamp. For example: "RELIANCE, NSE, BUY, 250, 1,531.40, 48.91, MIS, 2026-12-17 13:48:12".

---

## 3. /sandbox/commissions (`pages/SandboxCommissions.tsx`)

### 3.1 Who comes here and what for

A trader enters their own broker's brokerage plan per segment, or on a crypto venue their venue fee, so that sandbox results carry realistic costs. They switch charging on or off. Later they read the transaction cost report for a date range: totals, by segment, by day and per trade (`openalgo-docs/api-documentation/v1/accounts-api/charges.md`).

Visits are once at setup, then after a test run to see what costs did to the results. My P&L's "Transaction Costs" button lands directly on the report (`?tab=report`).

### 3.2 Priority

**1440 x 900, Brokerage Plan view:** above the fold come:
- the section nav;
- the view switch;
- the calculator link;
- the "Charge sandbox trades" switch with its sentence;
- the plan table (all 8 Indian segments, or both crypto ones), with inputs and the "Charged as" sentence;
- the footer with the status line and "Save charges".

Statutory charges and "What the sandbox does not charge" are reference matter below.

**1440 x 900, Transaction Costs view:** the range bar with "Show" and "Export CSV", the summary figures, By segment and By day. Trades are below.

**1024 x 768:**
- Plan view: the switch and the first five or six segment rows. The footer is pinned to the bottom of the body, so "Save charges" never scrolls away.
- Report view: the range bar, the summary and By segment.

**390 x 844:**
- Plan view: the switch and the first two segments. The footer is pinned above the bottom bar.
- Report view: the range, Total charges and the other four figures.

**Lower:**
- the Statutory charges table;
- "What the sandbox does not charge";
- the "Nothing is added to the fee" card (crypto);
- on the report, the Trades table.

### 3.3 Inventory

**Page header (`:214-246`).**
- h1 "Sandbox Charges" with a ReceiptText icon.
- Sub:
  - crypto: "The venue fee on every sandbox trade, and what it has cost so far";
  - Indian: "Brokerage and statutory charges on every sandbox trade, and what they have cost so far".
- Buttons:
  - primary `words.calculator` ("Brokerage Calculator" or "Fee Calculator", Calculator icon, link /sandbox/calculator);
  - outline "Sandbox Config" (Settings, /sandbox);
  - outline "My P&L" (BarChart3, /sandbox/mypnl).

**Tabs (`:248-261`)**, chosen by `?tab=`:
- `words.plan` ("Brokerage Plan" or "Venue Fee", Settings icon);
- "Transaction Costs" (ReceiptText icon).

Selecting the plan tab writes no query; selecting the report writes `?tab=report`.

**Page states.**
- Settings loading (`:177-184`): "Loading sandbox charges" with a spinner, centred, `py-24`. It replaces the whole page, header included.
- Settings error (`:186-197`): a destructive Alert in `container max-w-5xl`, showing the server message or "The sandbox charges could not be loaded."

**Toasts** (category `analyzer`, `:153-176`):
- **Save succeeds:** the server message, "Charges saved. They apply from the next trade."; or "There was nothing to save."
- **Reset succeeds:** "Charges are back to the defaults. They apply from the next trade."
- **Save fails:** the server message or "The charges could not be saved." Server messages:
  - "{label}: enter a number for the amount per order."
  - "{label}: enter a number for the percentage."
  - "{label}: brokerage cannot be negative."
  - "{label}: the amount per order cannot be more than 1000."
  - "{label}: the percentage cannot be more than 5. Enter 0.03 for 0.03%, not 3."
  - "Nothing was saved: the settings could not be read."
  - "Charges can only be switched on or off."
  - "Nothing was saved: the brokerage plan could not be read."
  - "The settings could not be saved. Please try again."
- **Reset fails:** the server message or "The defaults could not be restored." Server: "The defaults could not be restored. Please try again."

**Brokerage Plan view (`PlanTab`, `:307-547`).**

1. **Switch card (`:342-357`).**
   - Label "Charge sandbox trades" (base, semibold, `htmlFor charges-enabled`), a sentence (sm muted), and a Switch at the right.
   - The sentence:
     - off: "Sandbox trades cost nothing. Results will look better than the same trades would in a live account."
     - on, crypto: "Every sandbox trade pays the venue fee entered below. It is taken from the available balance when the order fills."
     - on, Indian: "Every sandbox trade pays brokerage and statutory charges. They are taken from the available balance when the order fills."
   - The switch is part of the form: it marks the page unsaved and takes effect only on "Save charges".
2. **Plan card (`:359-483`),** at `opacity-60` while charges are off (the inputs stay editable).
   - Title: "Venue fee" (crypto) or "Brokerage plan".
   - Description:
     - crypto: "Enter the fee your venue charges on each order. When both an amount and a percentage are set, the lower of the two is charged on each executed order. Set either to 0 to leave it out. Until a fee is entered, trades cost nothing here."
     - Indian: "Enter what your broker charges in each segment. When both an amount and a percentage are set, the lower of the two is charged on each executed order. Set either to 0 to leave it out."
   - Table columns: "Segment", "Per executed order" (w-36), "% of trade value" (w-36), "Charged as" (`:375-378`). All left aligned.
   - Group rows (`:384`): `bg-muted/40`, uppercase xs, spanning 4 columns. Indian: "Equity", "Equity F&O", "Currency", "Commodity"; crypto: "Crypto".
   - Segment cell: the label (semibold) over `applies_to` (xs muted, `:405`).
   - Inputs (`:408-433`): `type number`, min 0, step any, max 1000 (amount) or 5 (percent). Aria labels "{label} amount per executed order" and "{label} percentage of trade value". `aria-invalid` when the value is not a number of 0 or more. No placeholder.
   - "Charged as": the `describePlan` sentence (`lib/sandboxCharges.ts:74-89`), test id `plan-{key}`, plus a `secondary` Badge "Not saved" when the row differs from the saved plan (`:444`). The sentence forms:
     - "{amount} per executed order or {n}% of the trade value, whichever is lower"
     - "{amount} per executed order"
     - "{n}% of the trade value"
     - "No brokerage" or "No fee"
     - when invalid: "Enter a number, 0 or above"
   - **Footer (`:457-481`, `flex-col-reverse sm:flex-row`):**
     - "Reset to defaults": outline, RotateCcw icon, opens the dialog; disabled while saving or resetting.
     - The status line (sm muted): "You have changes that are not saved." or "Saved. Applies to the next trade."
     - "Save charges": primary, Save icon, or a spinner while saving. Disabled unless the page is unsaved, every value is valid, and nothing is running.
3. **Crypto only (`:485-494`):** card "Nothing is added to the fee", description "A crypto trade is charged the fee above and nothing else. If your venue adds a tax or a levy to its fee, include it in the fee you enter." At 60% opacity while off.
4. **Indian only: "Statutory charges" (`StatutoryCard`, `:565-611`),** at 60% opacity while off.
   - Description: "Added to every trade on top of brokerage. The exchanges and the government set these and they are the same at every broker, so they cannot be changed here. Rates as of 2026-11-23." (the date is `statutory_as_of`).
   - Table columns: Segment (semibold), "STT / CTT", "Exchange transaction charges", "SEBI charges", "Stamp duty", "GST". All left aligned, values as text.
   - Footnote: "GST is charged on brokerage, exchange transaction charges and SEBI charges. STT, CTT and stamp duty are a percentage of the trade value; on options that is the premium. STT and stamp duty are rounded to the nearest rupee, as on a contract note."
5. **"What the sandbox does not charge" (`:499-513`).**
   - Description: crypto "A live account can cost more than the sandbox in these cases."; Indian "A live account will cost a little more than the sandbox in these cases."
   - Bullets (sm muted), Indian (`:550-557`):
     - "Depository (DP) charges when delivery shares are sold."
     - "STT on an option that is held to expiry and exercised. A position settled at expiry is closed without an order and pays no charges."
     - "A delivery buy and sell on the same day pays delivery rates on both. A broker bills that pair at intraday rates."
     - "Agricultural commodities and NCDEX contracts use the MCX rates for other commodities."
     - "STT and stamp duty are rounded to the nearest rupee on each trade. A contract note rounds them once on the day's total, so a day of many small trades can differ from it by a rupee or two."
   - Bullets, crypto (`:559-563`):
     - "Anything at all, until you enter your venue's fee above. That fee is charged as entered, with nothing added to it."
     - "A different fee for an order that adds to the book and one that takes from it. One fee applies to every executed order."
     - "Any tax or levy your venue adds to its fee, unless you include it in the fee you enter."
6. **Dialog "Reset charges to the defaults?" (`:516-545`).** A `Dialog` with the X close.
   - Body:
     - crypto: "The fee goes back to the default, which is no fee, and charges are switched on. Your trades, positions, funds and the charges already paid are not changed."
     - Indian: "The brokerage plan goes back to the default for every segment and charges are switched on. Your trades, positions, funds and the charges already paid are not changed."
   - Footer: "Cancel" (ghost); "Reset charges" (primary, not destructive; spinner while running). The dialog closes when the reset finishes, success or not.

**Transaction Costs view (`ReportTab`, `:617-820`).**
1. **Range card (`:636-674`, `flex-col md:flex-row md:items-end`):**
   - "From" (`type date`, max = To) and "To" (min = From).
   - "Show": primary; disabled when a date is empty. It applies the typed range.
   - "Export CSV" at `md:ml-auto`: outline, Download icon. Disabled without data or with 0 trades. It downloads `sandbox_transaction_costs_{from}_to_{to}.csv`.
   - The default range is the last 30 days in the browser's date: 2026-11-18 to 2026-12-17 on the sample day.
2. **States:**
   - Loading (`:676-681`): spinner and "Loading transaction costs", `py-16`.
   - Error (`:684-692`): a destructive Alert with the server message or "The report could not be loaded." Server messages:
     - "Dates must look like 2026-11-23 (year, month, day)."
     - "The start date is after the end date."
     - "The report could not be loaded. Please try again."
   - Empty (`:694-704`): ReceiptText icon, "No sandbox trades between these dates." and "Charges are recorded on each trade as it fills, from the release that introduced them."
   - Export with no trades (404): "There are no trades between those dates."
3. **Summary grid (`:708-721`):** `grid-cols-2`, then `lg:grid-cols-3` (crypto) or `lg:grid-cols-5` (Indian). A `SummaryCard` is a label (sm muted), a value (2xl bold) and a note (xs muted); `strong` adds `border-2 border-primary`. Cards:
   - "Total fees" (crypto) or "Total charges": strong, with the note "{x.xxx}% of turnover" or "No turnover";
   - Indian only: "Brokerage", and "Statutory charges" (= total - brokerage);
   - "Turnover";
   - "Trades" (a count).
4. **"By segment" and "By day"** (`CostTable`, `:840-909`).
   - Columns: first column ("Segment" or "Date"; semibold, nowrap), "Trades", "Turnover", then the line columns, then "Total" (semibold). Everything right aligned except the first column.
   - Line columns, Indian: "Brokerage", "STT / CTT", "Exchange", "SEBI", "Stamp duty", "GST". Crypto: "Fee".
   - A closing "Total" row on `bg-muted/40`, semibold.
   - Order: segments in rate-card order; days newest first.
5. **"Trades" card (`:751-806`).**
   - Description: "The latest {listed} of {total} trades. The totals above cover all of them, and the CSV lists every one." when more than 200, else "All {total} trades in this range, latest first."
   - Columns:
     - "Time": xs muted, nowrap, `YYYY-MM-DD HH:MM:SS`;
     - "Symbol": semibold, over xs muted "{exchange} {product}, {segment_label}";
     - "Action": badge, BUY `default`, SELL `destructive`;
     - "Qty", "Price", "Turnover": right;
     - the line columns: right;
     - "Total": right, semibold.

**Live updates:** none. Settings come from one query. Save and reset replace it with the server's answer (`:149-156`). The report refetches only when "Show" applies a new range.

### 3.4 Markets

This page branches on the market today. The server decides it from the logged-in broker's `broker_type` (`openalgo/blueprints/sandbox.py` `_charge_market`) and sends only that market's segments. The page reads `settings.market` (`:200-202`), and its words come from `CHARGE_WORDS` (`lib/sandboxCharges.ts`). Draw a "Crypto broker" row for both views.

| Element | Indian broker | Crypto broker |
| --- | --- | --- |
| Title | Sandbox Charges | Sandbox Charges (unchanged) |
| Description | "Brokerage and statutory charges on every sandbox trade, and what they have cost so far" | "The venue fee on every sandbox trade, and what it has cost so far" |
| Calculator link | Brokerage Calculator | Fee Calculator |
| Plan view switch label | Brokerage Plan | Venue Fee |
| Switch sentence (on) | "...pays brokerage and statutory charges..." | "...pays the venue fee entered below..." |
| Plan card title | Brokerage plan | Venue fee |
| Plan rows | 8 segments in 4 groups | 2 segments in group "Crypto": "Crypto Futures and Spot" ("Perpetuals, dated futures and spot on CRYPTO"), "Crypto Options" ("Options on CRYPTO, charged on the premium") |
| Default plan | 20 per order and a percentage per segment | 0 and 0, so "No fee" |
| Below the plan | "Statutory charges" table | "Nothing is added to the fee" card |
| Not charged | 5 bullets | 3 bullets |
| Reset dialog body | "The brokerage plan goes back..." | "The fee goes back to the default, which is no fee..." |
| Report summary | 5 cards: Total charges, Brokerage, Statutory charges, Turnover, Trades | 3 cards: Total fees, Turnover, Trades |
| Cost tables | 10 columns | 5 columns (first, Trades, Turnover, Fee, Total) |
| Trades table | 13 columns | 8 columns (Time, Symbol, Action, Qty, Price, Turnover, Fee, Total) |
| Currency | INR, Indian grouping | USD (`makeFormatCurrency` on `user.broker`, `:125`), international grouping |

- **Words** (`WORDS-BY-MARKET.md`, cost of trading): "Venue Fee" (switch and calculator link), "Venue fee" (card title), "Fee" (column), "Total fees" (report card). "Brokerage" never appears on the crypto page (test pin).
- **Not branched:** the Trades card's "{exchange} {product}" line shows NRML on crypto rows, because the sandbox records the product sent (Delta has none). Draw it as the source prints it, and note it.

### 3.5 Today's layout and what is wrong for a trader

**Breakpoints.**
- The header stacks below md.
- The plan footer stacks below sm, in reverse order: Save above Reset.
- The range card stacks below md.
- The report summary grid is 2, then 3 or 5 columns.
- Tables scroll sideways inside cards.

What is wrong:
- **The cards stack in one column of about 1216**, so the plan table runs wide and short: the "Charged as" sentence has 600 to itself while the inputs have 144.
- **Save scrolls away.** The footer sits under the plan table, below the fold on any tablet or phone. A trader who edits a row near the top has to scroll to save.
- **Two primaries.** The header's primary button is a link to the calculator, so the page shows two primaries ("Brokerage Calculator" and "Save charges"), and the link wins the eye.
- **Hidden scope.** The plan and the report are two different tasks, but the tab strip sits under a header of three links, so it is easy to miss that the page has a second view.
- **The report spreads at equal weight.** "Total charges" is marked by a primary border; By segment, By day and Trades are three full-width cards.

### 3.6 Proposed v3 layout

**Desktop 1440 x 900**, Brokerage Plan view (body 1200 x 824):

1. **Section nav 40**, current "Charges".
2. **Page band 56:**
   - At the left, `Segmented` (Ca1I) size 32, `mono: false`, options "Brokerage Plan" and "Transaction Costs" (crypto: "Venue Fee", "Transaction Costs"). Real tabs at the build (test pin).
   - Then the description, 14 text2, 16 after it.
   - At the right, "Brokerage Calculator" (crypto "Fee Calculator"): `Button` outline 32, icon `calculator`. Not primary: "Save charges" is this view's one primary.
3. **Switch row 64** (local, surface, bottom hairline): "Charge sandbox trades" (14/600) over the sentence (14, text2) at the left; `Switch` (Ca1K) at the right.
4. **Plan panel:** `SectionPanel` (Ca29) header 40, title "Brokerage plan" (crypto "Venue fee"). The whole panel is at 60% opacity while charges are off, as in the source.
   - **Description,** 14 text2, padding 0 16 12, two lines.
   - **Table** (`DataTable` Ca2Z look, density 44, inset 16; drawn locally because its cells hold inputs):

     | Column | Width | Content |
     | --- | --- | --- |
     | Segment | 360 | label 14/500 over applies_to 12 text2 |
     | Per executed order | 168 | `Input` (Ca1E) 32, `kind: number`, mono, suffix "INR" |
     | % of trade value | 168 | `Input` 32, number, mono, suffix "%" |
     | Charged as | flexible | the sentence (14, text) and, when changed, `Tag` (CaT) tone `warning`, soft, "Not saved", beside it in the same cell |

     - Group rows 28: micro uppercase on the raised ground (Equity, Equity F&O, Currency, Commodity).
     - Invalid input: `Input` state `error`, and the sentence "Enter a number, 0 or above" in the loss tone.
   - **Footer 56,** pinned to the bottom of the body (sticky): "Reset to defaults" (`outline` 32, `undo-2`) at the left; at the right, the status line (14, text2) and "Save charges" (`primary` 32, `save`; `Spinner` while saving; disabled per the source rule).
   - Height check: 40 + 56 + 64 + 40 + 40 + 32 + 4 x 28 + 8 x 44 + 56 = 792, so all 8 segments and Save fit above the fold.
5. **Below the fold:** "Statutory charges" as `SectionPanel` header 40.
   - Description 14 text2, then a `DataTable` density 36 with the six columns:

     | Column | Width |
     | --- | --- |
     | Segment | 200 |
     | STT / CTT | 160 |
     | Exchange transaction charges | 344 |
     | SEBI charges | 120 |
     | Stamp duty | 160 |
     | GST | flexible |

   - Text cells, left aligned. Rates in mono; words such as "on buy" in sans.
   - Then the footnote, 12 text2.
6. **Below:** "What the sandbox does not charge": `SectionPanel`, description, and the bullets (14, text2, 8 apart). Crypto shows "Nothing is added to the fee" (`SectionPanel` with the description only) between the plan and this panel.
7. **Dialog "Reset charges to the defaults?":** `Dialog` (Ca15) width 400, `closable: true`. Body 14 text2. Footer "Cancel" (`ghost`) and "Reset charges" (`primary`, with a `Spinner` while running), as the source has it. It is not destructive: trades and funds are untouched.

**Desktop 1440 x 900, Transaction Costs view:**

1. Section nav 40; page band 56, with the Segmented on "Transaction Costs".
2. **Range bar 56** (local):
   - "From" and "To", each a `Field` (Ca1O) with `labelStyle: 'calm'` beside an `Input` (Ca1E) 32, mono, 144 wide, value "2026-11-18" / "2026-12-17", icon slot `calendar`.
   - "Show" (`primary` 32).
   - Spacer, then "Export CSV" (`outline` 32, `download`) at the right.
3. **Summary strip 104** (local strip of `Stat` Ca26 cells on hairlines, 1200 / 5 = 240 each; quiet "INR" at the strip's top right):

   | Cell | Stat size and tone | Caption |
   | --- | --- | --- |
   | Total charges | `xl`, tone `text` | "0.027% of turnover" |
   | Brokerage | `lg` | none |
   | Statutory charges | `lg` | none |
   | Turnover | `lg` | none |
   | Trades | `lg` | none |

   Build note: label and value must share a parent (test pin).
4. **By segment:** `SectionPanel` header 40 and `DataTable` density 36.

   | Column | Width |
   | --- | --- |
   | Segment | flexible, about 200 |
   | Trades | 72 |
   | Turnover | 136 |
   | Brokerage | 104 |
   | STT / CTT | 96 |
   | Exchange | 96 |
   | SEBI | 80 |
   | Stamp duty | 104 |
   | GST | 88 |
   | Total | 112 (strong) |

   The "Total" row is the table's `footer` (raised ground, 500 weight).
5. **By day:** the same table with "Date" first.
6. **Trades:** `SectionPanel` header 40, with the description as `meta` (12 text2).
   - `DataTable` density 36 with 13 columns:

     | Column | Width | Kind |
     | --- | --- | --- |
     | Time | 136 | mono 12, text2 |
     | Symbol | flexible, about 172 | symbol (14/500) over "NSE MIS, Equity Intraday" (12 text2) |
     | Action | 64 | Tag, side tone |
     | Qty | 64 | number |
     | Price | 92 | number |
     | Turnover | 108 | number |
     | Brokerage | 80 | number |
     | STT / CTT | 76 | number |
     | Exchange | 72 | number |
     | SEBI | 60 | number |
     | Stamp duty | 80 | number |
     | GST | 60 | number |
     | Total | 88 | strong |

   - Above the fold: the range, the summary, By segment and By day.
7. **Crypto layout:**
   - The summary has 3 cells of 400.
   - By segment and By day sit side by side (600 each, on a vertical hairline), since each has only 5 columns.
   - Trades has 8 columns.

**Tablet 1024 x 768:**
- **Plan view.**
  - Page band 2 lines (88): line 1 Segmented and the calculator link; line 2 the description.
  - Plan table: Segment 280, inputs 140 each, Charged as flexible (2 lines). Rows 52.
  - The footer is pinned at 56, with targets 36.
  - Statutory table: Exchange transaction charges wraps to 2 lines.
- **Report view.**
  - The range bar fits on one line at 36.
  - Summary: 3 + 2 cells (322 each).
  - Cost tables: 10 columns fit 944 (Segment 160, Trades 64, Turnover 120, lines 64 to 88, Total 96).
  - Trades: frozen Time and Symbol columns with sideways scroll.

**Tablet 768 x 1024:**
- The same stacks.
- Plan table: Segment 200, inputs 120, Charged as about 248 (3 lines).
- Statutory table and cost tables: frozen first column and sideways scroll.

**Phone 390 x 844:**
1. Section nav 44.
2. **Band:**
   - The description (2 lines, 14 text2).
   - Then `Segmented` 44, stretch, the two views.
   - The calculator link is not repeated on phone; the nav's "Calculator" covers it. The desktop markup, which the tests read, keeps it.
3. **Switch row:** label and sentence at the left, `Switch` at the right (44 target).
4. **Plan as blocks, one per segment** (second markup path; see 0.4 rule 6):
   - Label 14/500, applies_to 12 text2.
   - A row of two `Field` (Ca1O, micro labels "Per executed order" and "% of trade value") with `Input` 44.
   - Then the "Charged as" sentence (12 text) and the "Not saved" tag, in one parent element (test pin).
   - Group headings as 28 micro rows.
5. **Pinned footer 68**, above the bottom bar: the status line (12, two lines max) at the left and "Save charges" (`primary` 44) at the right. "Reset to defaults" moves to the end of the plan list as `outline` 44, full width.
6. **Statutory charges** as blocks: the segment name, then a `KeyValueList` (Ca27) density 32 with the five rates. Then the footnote. "What the sandbox does not charge" follows as a bulleted list.
7. **Report:**
   - The range as two `Input` 44 side by side ("From", "To"), then "Show" (`primary` 44) and an `IconButton` 44 `download` (aria "Export CSV").
   - Summary: "Total charges" full width (`xl`), then 2 x 2 (Brokerage, Statutory charges, Turnover, Trades).
   - By segment and By day: `DataTable` density 32 with a frozen first column (112) and sideways scroll. It is a reference table, and a list would hide the line columns.
   - Trades as `PhoneListRow` (Ca52):
     - line 1: symbol and the Action tag; right: Total;
     - line 2: time stamp, "Qty", "Price"; right: "Turnover";
     - line 3 note: the per-line charges as labelled figures (Brokerage, STT / CTT, Exchange, SEBI, Stamp duty, GST; crypto: Fee), wrapping to two lines.

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Tabs Ca1J, Segmented Ca1I, Switch Ca1K, Input Ca1E, Field Ca1O, Button CaS, IconButton Ca1D, Tag CaT, SectionPanel Ca29, DataTable Ca2Z, SymbolCell Ca1X, Stat Ca26, KeyValueList Ca27, Dialog Ca15, InlineAlert Ca14, EmptyState Ca17, ErrorState Ca18, Spinner CaZ, Skeleton Ca10, Toast Ca13, PhoneListRow Ca52, Icon CaB.

**Drawn locally:**
- the page band;
- the switch row;
- the plan table (inputs in cells);
- the sticky footer;
- the range bar;
- the summary strip;
- the phone plan blocks;
- the loading layouts: page-level "Loading sandbox charges" as `Spinner` 16 and the text (14, text2) centred in the body; report-level "Loading transaction costs" the same in the report area.

The two error states are `ErrorState` (Ca18) with the source message and `action: ''`, since the source offers no retry. The report empty state is `EmptyState` (Ca17) with icon `receipt`, the source title, and the helper.

### 3.7 Sample data

Broker `zerodha`, default plan, charges on, 17 Dec 2026. Range 2026-11-18 to 2026-12-17. Every figure was computed with the source's own `openalgo/sandbox/charges.py` on the published rates as of 2026-11-23.

**Plan view, "Charged as":**

| Segment | Per executed order | % of trade value | Charged as |
| --- | --- | --- | --- |
| Equity Delivery | 20 | 2.5 | "20.00 per executed order or 2.5% of the trade value, whichever is lower" |
| Equity Intraday | 20 | 0.1 | "20.00 per executed order or 0.1% of the trade value, whichever is lower" |
| F&O Futures | 20 | 0.03 | "20.00 per executed order or 0.03% of the trade value, whichever is lower" |
| F&O Options | 20 | 0 | "20.00 per executed order" |
| Currency Futures | 20 | 0.03 | as F&O Futures |
| Currency Options | 20 | 0 | "20.00 per executed order" |
| Commodity Futures | 20 | 0.03 | as F&O Futures |
| Commodity Options | 20 | 0 | "20.00 per executed order" |

Applies-to lines:
- Equity Delivery: "CNC orders on NSE and BSE"
- Equity Intraday: "MIS orders on NSE and BSE"
- F&O Futures: "Futures on NFO and BFO"
- F&O Options: "Options on NFO and BFO, charged on the premium"
- Currency Futures: "Futures on CDS and BCD"
- Currency Options: "Options on CDS and BCD, charged on the premium"
- Commodity Futures: "Futures on MCX, NCDEX and NCO"
- Commodity Options: "Options on MCX, NCDEX and NCO, charged on the premium"

Unsaved state board: Equity Intraday % typed as "0.05", so its sentence reads "20.00 per executed order or 0.05% of the trade value, whichever is lower", with "Not saved", the status "You have changes that are not saved.", and "Save charges" enabled.

Invalid state board: Equity Delivery amount cleared, so the input shows the error and the sentence reads "Enter a number, 0 or above". Save is disabled.

**Statutory charges** (SEBI charges "0.0001%" and GST "18%" on every row):

| Segment | STT / CTT | Exchange transaction charges | Stamp duty |
| --- | --- | --- | --- |
| Equity Delivery | 0.1% on buy and sell | NSE 0.00307%, BSE 0.00375% | 0.015% on buy |
| Equity Intraday | 0.025% on sell | NSE 0.00307%, BSE 0.00375% | 0.003% on buy |
| F&O Futures | 0.05% on sell | NFO 0.00183%, BFO 0% | 0.002% on buy |
| F&O Options | 0.15% on sell | NFO 0.03553%, BFO 0.0325% | 0.003% on buy |
| Currency Futures | None | CDS 0.0004%, BCD 0.00045% | 0.0001% on buy |
| Currency Options | None | CDS 0.0331%, BCD 0.001% | 0.0001% on buy |
| Commodity Futures | 0.01% on sell | MCX 0.0021%, NCDEX 0.0021%, NCO 0.0001% | 0.002% on buy |
| Commodity Options | 0.05% on sell | MCX 0.0418%, NCDEX 0.0418%, NCO 0.001% | 0.003% on buy |

**Report summary:**
- Total charges 956.81, "0.027% of turnover"
- Brokerage 240.00
- Statutory charges 716.81
- Turnover 35,07,295.00
- Trades 12

**By segment:**

| Segment | Trades | Turnover | Brokerage | STT / CTT | Exchange | SEBI | Stamp duty | GST | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Equity Delivery | 1 | 48,970.00 | 20.00 | 49.00 | 1.50 | 0.05 | 7.00 | 3.88 | 81.43 |
| Equity Intraday | 10 | 34,33,620.00 | 200.00 | 425.00 | 105.40 | 3.43 | 51.00 | 55.58 | 840.41 |
| F&O Options | 1 | 24,705.00 | 20.00 | 0.00 | 8.77 | 0.02 | 1.00 | 5.18 | 34.97 |
| Total | 12 | 35,07,295.00 | 240.00 | 474.00 | 115.67 | 3.50 | 59.00 | 64.64 | 956.81 |

**By day:**

| Date | Trades | Turnover | Brokerage | STT / CTT | Exchange | SEBI | Stamp duty | GST | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 | 5 | 14,91,945.00 | 100.00 | 179.00 | 53.82 | 1.49 | 23.00 | 27.95 | 385.26 |
| 2026-12-16 | 2 | 3,19,370.00 | 40.00 | 40.00 | 9.80 | 0.32 | 5.00 | 9.02 | 104.14 |
| 2026-12-15 | 1 | 48,970.00 | 20.00 | 49.00 | 1.50 | 0.05 | 7.00 | 3.88 | 81.43 |
| 2026-12-14 | 2 | 8,23,860.00 | 40.00 | 103.00 | 25.29 | 0.82 | 12.00 | 11.90 | 193.01 |
| 2026-12-11 | 2 | 8,23,150.00 | 40.00 | 103.00 | 25.26 | 0.82 | 12.00 | 11.89 | 192.97 |
| Total | 12 | 35,07,295.00 | 240.00 | 474.00 | 115.67 | 3.50 | 59.00 | 64.64 | 956.81 |

**Trades** ("All 12 trades in this range, latest first."):

| Time | Symbol (second line) | Action | Qty | Price | Turnover | Brokerage | STT / CTT | Exchange | SEBI | Stamp duty | GST | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-17 13:48:12 | RELIANCE (NSE MIS, Equity Intraday) | BUY | 250 | 1,531.40 | 3,82,850.00 | 20.00 | 0.00 | 11.75 | 0.38 | 11.00 | 5.78 | 48.91 |
| 2026-12-17 11:20:33 | NIFTY29DEC2626000CE (NFO NRML, F&O Options) | BUY | 150 | 164.70 | 24,705.00 | 20.00 | 0.00 | 8.77 | 0.02 | 1.00 | 5.18 | 34.97 |
| 2026-12-17 10:42:51 | TATAMOTORS (NSE MIS, Equity Intraday) | SELL | 500 | 737.60 | 3,68,800.00 | 20.00 | 92.00 | 11.32 | 0.37 | 0.00 | 5.70 | 129.39 |
| 2026-12-17 09:31:05 | SBIN (NSE MIS, Equity Intraday) | SELL | 400 | 870.10 | 3,48,040.00 | 20.00 | 87.00 | 10.69 | 0.35 | 0.00 | 5.59 | 123.63 |
| 2026-12-17 09:20:14 | TATAMOTORS (NSE MIS, Equity Intraday) | BUY | 500 | 735.10 | 3,67,550.00 | 20.00 | 0.00 | 11.29 | 0.37 | 11.00 | 5.70 | 48.36 |
| 2026-12-16 14:52:10 | INFY (NSE MIS, Equity Intraday) | SELL | 100 | 1,604.20 | 1,60,420.00 | 20.00 | 40.00 | 4.92 | 0.16 | 0.00 | 4.51 | 69.59 |
| 2026-12-16 10:15:44 | INFY (NSE MIS, Equity Intraday) | BUY | 100 | 1,589.50 | 1,58,950.00 | 20.00 | 0.00 | 4.88 | 0.16 | 5.00 | 4.51 | 34.55 |
| 2026-12-15 11:05:27 | HDFCBANK (NSE CNC, Equity Delivery) | BUY | 50 | 979.40 | 48,970.00 | 20.00 | 49.00 | 1.50 | 0.05 | 7.00 | 3.88 | 81.43 |
| 2026-12-14 13:10:37 | ICICIBANK (NSE MIS, Equity Intraday) | SELL | 300 | 1,369.40 | 4,10,820.00 | 20.00 | 103.00 | 12.61 | 0.41 | 0.00 | 5.94 | 141.96 |
| 2026-12-14 09:45:12 | ICICIBANK (NSE MIS, Equity Intraday) | BUY | 300 | 1,376.80 | 4,13,040.00 | 20.00 | 0.00 | 12.68 | 0.41 | 12.00 | 5.96 | 51.05 |
| 2026-12-11 14:41:08 | ITC (NSE MIS, Equity Intraday) | SELL | 1000 | 412.90 | 4,12,900.00 | 20.00 | 103.00 | 12.67 | 0.41 | 0.00 | 5.95 | 142.03 |
| 2026-12-11 10:02:55 | ITC (NSE MIS, Equity Intraday) | BUY | 1000 | 410.25 | 4,10,250.00 | 20.00 | 0.00 | 12.59 | 0.41 | 12.00 | 5.94 | 50.94 |

Toast boards: success "Charges saved. They apply from the next trade."; error "Equity Intraday: the percentage cannot be more than 5. Enter 0.03 for 0.03%, not 3." (percent typed as "10").

**Crypto row** (broker `deltaexchange`, USD, international grouping):
- **Plan view:**
  - Crypto Futures and Spot: 0 and 0.05, so "0.05% of the trade value".
  - Crypto Options: 0 and 0.03, so "0.03% of the trade value".
  - State board, default plan: both rows read "No fee".
- **Report view:** two fills on 2026-12-17.
  - 11:02:40, BTCUSDFUT ("CRYPTO NRML, Crypto Futures and Spot"), BUY 2 at 98,105.00: turnover 196,210.00, Fee 0.10, Total 0.10.
  - 10:14:05, ETHUSDFUT, SELL 5 at 3,601.82: turnover 18,009.10, Fee 0.09, Total 0.09.
  - Summary: Total fees 0.19 with "0.000% of turnover", Turnover 214,219.10, Trades 2.
  - By segment: "Crypto Futures and Spot", 2, 214,219.10, 0.19, 0.19. By day: 2026-12-17, the same.
  - These are the figures the app prints today. The fee is charged on price x quantity x contract value (0.001 BTC, 0.01 ETH), while the report's turnover leaves the contract value out; see section 7.

---

## 4. /sandbox/calculator (`pages/SandboxCalculator.tsx`)

### 4.1 Who comes here and what for

Before placing a trade, or while sizing a strategy, a trader prices a round trip: what a buy and a sell at given prices and quantity cost under the saved plan, what is left after costs, and how far the price must move to break even. Every segment card comes prefilled with an example, and the figures refresh as the trader types.

### 4.2 Priority

- **1440 x 900:**
  - The market switch ("Equities and F&O", "Currency", "Commodities").
  - All cards of the current switch side by side, with inputs, exchange choice and every result line down to Net P&L. That is four cards on "Equities and F&O", two on the others and on crypto.
  - The plan link.
  - The "Charges are switched off" alert when it applies.
- **1024 x 768:** the switch and the first two cards in full.
- **390 x 844:** the switch and the first card's inputs, Turnover, Brokerage and the plan sentence. Net P&L follows a short scroll below.
- **Lower:** the closing note paragraph (Indian or crypto).

### 4.3 Inventory

**Header (`:109-142`).**
- h1 `words.calculator` ("Brokerage Calculator" or "Fee Calculator"), Calculator icon.
- Sub:
  - crypto: "What a buy and a sell cost under the venue fee you have entered, before you place them";
  - Indian: "What a buy and a sell cost under your brokerage plan, before you place them".
- Buttons:
  - primary `words.plan` ("Brokerage Plan" or "Venue Fee", ReceiptText, link /sandbox/commissions);
  - outline "Sandbox Config";
  - outline "My P&L".

**Page states.**
- Loading: "Loading the calculator" with a spinner (`:84-89`).
- Error: a destructive Alert with the server message or "The calculator could not be loaded." (`:91-100`).

**Off alert (`:145-153`).** When charges are off, a default Alert with a circle-alert icon reads: "Charges are switched off, so sandbox trades are not charged right now. These figures are what the same trades cost with charges on, and what they cost in a live account." It is the same text on both markets.

**Tabs, Indian only (`:157-178`; `INDIAN_TABS` `:36-40`):**
- "Equities and F&O" (groups Equity and Equity F&O, 4 cards)
- "Currency" (2)
- "Commodities" (2)

Crypto has no tabs and two cards.

**Grid (`:196-200`).** `grid-cols-1 md:grid-cols-2`, plus `xl:grid-cols-4` when there are more than two cards. The note goes underneath (`mt-6 text-sm muted`):
- Indian (`INDIAN_NOTE`): "Quantity is in units, as on an order: one lot of 65 is 65. For options, the prices are the premium. A buy and a sell are priced together, as one contract note: STT and stamp duty to the nearest rupee, the other lines to the paisa. Each order is charged on its own when it fills, so the two fills can come to a paisa more or less than the figure here."
- Crypto (`CRYPTO_NOTE`): "A crypto trade is charged only the venue fee you enter on the Venue Fee page, with nothing added to it. Until you enter one, trades cost nothing here."

**Segment card** (`SegmentCard`, `:218-363`; test id `calc-{key}`):
1. Title: the segment label (text-lg); `applies_to` (xs muted).
2. Inputs (`grid grid-cols-3 gap-2`): "Buy", "Sell", "Quantity". Labels are xs uppercase muted. `type number`, `inputMode decimal`, min 0, step any, no placeholder. `aria-invalid` unless the value is a number above 0. They are prefilled from `EXAMPLES`.
3. Exchange chooser, shown only when the segment trades on more than one exchange. A `fieldset` (legend "Exchange", screen-reader only) of `sm` buttons: the selected one `default` and `aria-pressed`, the others outline. The main exchange is first and selected.
   - Equity: NSE, BSE
   - F&O: NFO, BFO
   - Currency: CDS, BCD
   - Commodity: MCX, NCDEX, NCO
   - Crypto: none
4. Per-card error (`:288-295`): a destructive Alert with the server message or "These charges could not be worked out." Server messages:
   - "Enter the trade to estimate."
   - "Choose a segment."
   - "{label} is not traded with the broker you are logged in to."
   - "{label} trades on {X} or {Y}. Choose one of them."
   - "Enter a buy price and a sell price above zero."
   - "Enter a quantity above zero."
5. Results (`:296-358`). Each row is a label (muted) on the left and the value on the right. Every value is "-" until the first answer, and the block is at `opacity-70` while a request runs. In order:
   - "Turnover"
   - Heading bar (centred, xs muted, `bg-muted/50`): "Venue fee" (crypto) or "Brokerage"
   - Row "Fee" or "Brokerage" (test id `-brokerage`), then the `describePlan` sentence (xs muted) for the saved plan
   - Indian only: heading "Statutory charges", then rows "{STT or CTT} total", "Exchange txn charge", "GST", "SEBI charges", "Stamp duty"
   - Row, strong: "Total charges" (crypto) or "Total tax and charges" (test id `-total`)
   - Row "Points to breakeven", printed with `String(number)`: "0.5", "2.45", "0"
   - A divider, then "Net P&L" (semibold) with the value in text-xl bold, coloured by `pnlColor` (test id `-net`)

**Behaviour.**
- Pricing waits 300 ms after typing settles, and a request is sent only when buy, sell and quantity are all above 0. While a value is incomplete, the total and net show "-".
- Each request uses the saved plan; the page sends no plan of its own.
- Toasts: none. Dialogs: none.
- **Live updates:** each card re-prices as the trader types; nothing else is live.

**Examples** (`EXAMPLES`, as buy, sell, quantity):

| Segment | Buy | Sell | Quantity |
| --- | --- | --- | --- |
| Equity Delivery | 1000 | 1100 | 400 |
| Equity Intraday | 1000 | 1100 | 400 |
| F&O Futures | 1000 | 1100 | 400 |
| F&O Options | 100 | 110 | 400 |
| Currency Futures | 88.33 | 88.3525 | 1000 |
| Currency Options | 0.25 | 0.3 | 1000 |
| Commodity Futures | 250 | 252 | 1000 |
| Commodity Options | 100 | 110 | 2500 |
| Crypto Futures and Spot | 60000 | 60500 | 1 |
| Crypto Options | 500 | 550 | 1 |

### 4.4 Markets

This page branches on the market today (`plan.market`, `:104-106`). Draw a "Crypto broker" row.

| Element | Indian broker | Crypto broker |
| --- | --- | --- |
| Title | Brokerage Calculator | Fee Calculator |
| Description | "...under your brokerage plan..." | "...under the venue fee you have entered..." |
| Plan link | Brokerage Plan | Venue Fee |
| Tabs | Equities and F&O, Currency, Commodities | none |
| Cards | 4, 2 or 2 per tab | 2: Crypto Futures and Spot, Crypto Options |
| Exchange chooser | yes | no (one venue) |
| Charge heading and row | "Brokerage", "Brokerage" | "Venue fee", "Fee" |
| Statutory block | yes | no |
| Total row | Total tax and charges | Total charges |
| Note | `INDIAN_NOTE` | `CRYPTO_NOTE` |
| Default plan sentence | "20.00 per executed order..." | "No fee" |
| Currency | INR, Indian grouping | USD, international grouping |

- **Quantity** is "Quantity" on both. A crypto quantity is contracts, and fractional spot amounts are allowed (step any).
- **Contract value.** The calculator prices price x quantity without the contract value, so a crypto futures example of 60,000 x 1 shows a turnover of 120,500.00 and a fee on that. A fill is charged on price x quantity x contract value (section 7).

### 4.5 Today's layout and what is wrong for a trader

**Breakpoints.**
- Cards are 1 column below md and 2 from md.
- Four columns appear only from xl (1280), so at 1024 the four equity and F&O cards stack 2 x 2.
- Each card is about 290 wide at 1440.

What is wrong:
- **Hard to scan.** Each card is tall (about 640), and the inputs sit at the top while the answer, Net P&L, sits at the bottom. Results use 14 muted labels with plain values, so Turnover and the total read at the same weight.
- **Exchange buttons.** They look like page actions (primary and outline buttons) rather than a choice.
- **Hidden tab strip.** It sits under the header buttons, so the Currency and Commodities cards are easy to miss.
- **Inconsistent decimals.** "Points to breakeven" prints "0.5" beside "200.62".

### 4.6 Proposed v3 layout

**Desktop 1440 x 900** (body 1200 x 824):

1. **Section nav 40**, current "Calculator".
2. **Page band 56:**
   - At the left, `Segmented` (Ca1I) size 32, `mono: false`, with "Equities and F&O", "Currency", "Commodities" (real tabs at the build). Absent on crypto.
   - Then the description (14 text2).
   - At the right, the plan link "Brokerage Plan" (crypto "Venue Fee"): `Button` `primary` 32, icon `receipt`. This is the page's one primary, as today: the next step after a surprising figure is to change the plan.
3. **Off alert** (conditional): `InlineAlert` (Ca14) tone `info`, the source text, as a 48 band under the page band.
4. **Cards:** four `SectionPanel` (Ca29) panels side by side (299 each on 1px hairlines; two at 600 on the other switches and on crypto).
   - Header 40: title = the segment label; `meta` = the quiet "INR".
   - Body, padding 16:
     1. `applies_to` (12 text2).
     2. Inputs: three `Field` (Ca1O, micro labels "Buy", "Sell", "Quantity") with `Input` (Ca1E) 32, number, mono; about 84 each on desktop.
     3. Exchange chooser: `Segmented` (Ca1I) size 28, mono, options such as [NSE, BSE]. Build note: keep `button` with `aria-pressed`, the only buttons in the card.
     4. Results: `KeyValueList` (Ca27) density 28, mono values. Labels and values stay adjacent siblings (test pin). Rows in source order:
        - "Turnover"
        - a local heading row 24 (micro, raised ground) "Brokerage"
        - "Brokerage", then the plan sentence (12 text2, wraps)
        - the heading "Statutory charges", then "STT total", "Exchange txn charge", "GST", "SEBI charges", "Stamp duty"
        - "Total tax and charges" (strong, 500)
        - "Points to breakeven"
     5. A 1px hairline, then the "Net P&L" row: label 14/600 at the left, `SignedValue` (Ca1W) size 24 weight 500 at the right.
   - While pricing, the results block dims to 70% (source).
   - Card error: `InlineAlert` tone `loss` in place of the results.
   - Height check: 40 + 16 + 16 + 56 (field) + 12 + 28 + 12 + 28 + 24 + 28 + 32 (sentence) + 24 + 5 x 28 + 28 + 28 + 13 + 40 + 16, which is about 610. The cards fit in 728.
5. **Note:** 14 text2 under the cards, with 16 padding (`INDIAN_NOTE` or `CRYPTO_NOTE`).

Why:
- Four segments side by side let a trader compare, for example, the delivery and intraday costs of the same trade.
- Net P&L as a signed figure at the card's foot is the answer the card exists for.
- The exchange choice is a choice, so it uses a segmented control.

**Tablet 1024 x 768:**
- Two columns of 484, so the equity and F&O cards stack 2 x 2. The first two are above the fold.
- Inputs 36 high.
- Page band on one line: Segmented, then the link; the description drops to a second line (band 88).

**Tablet 768 x 1024:**
- Two columns of 356. Inputs 36, the three fields at about 104 each.
- About 1.5 rows of cards above the fold.

**Phone 390 x 844:**
1. Section nav 44.
2. Band: the description (2 lines).
3. `Segmented` 44, hugging its labels (about 304).
4. One card per row, full width. Inputs `Input` 44, three across at about 114. The exchange `Segmented` is 44. Results use `KeyValueList` density 32. Net P&L is `SignedValue` 24.
5. The plan link is not repeated (the nav's "Charges" covers it); the desktop markup keeps it.

**Library components:** BooksShell Ca6A, AppShell Ca39, PhoneTopBar Ca32, PhoneBottomBar Ca33, Tabs Ca1J, Segmented Ca1I, Field Ca1O, Input Ca1E, Button CaS, SectionPanel Ca29, KeyValueList Ca27, SignedValue Ca1W, InlineAlert Ca14, ErrorState Ca18, Spinner CaZ, Skeleton Ca10, Icon CaB.

**Drawn locally:**
- the page band;
- the heading rows inside the results;
- the Net P&L row (label plus SignedValue);
- the loading layout: "Loading the calculator" as `Spinner` 16 and the text, centred.

Page error: `ErrorState` with the source message and `action: ''`.

### 4.7 Sample data

The default examples on the saved default plan, main exchange. These are the figures the source computes; the intraday line matches `SandboxCalculator.test.tsx:49-69`.

| Card | Turnover | Brokerage | STT / CTT total | Exchange txn charge | GST | SEBI charges | Stamp duty | Total tax and charges | Points to breakeven | Net P&L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Equity Delivery (NSE) | 8,40,000.00 | 40.00 | 840.00 | 25.79 | 11.99 | 0.84 | 60.00 | 978.62 | 2.45 | +39,021.38 |
| Equity Intraday (NSE) | 8,40,000.00 | 40.00 | 110.00 | 25.79 | 11.99 | 0.84 | 12.00 | 200.62 | 0.5 | +39,799.38 |
| F&O Futures (NFO) | 8,40,000.00 | 40.00 | 220.00 | 15.37 | 10.12 | 0.84 | 8.00 | 294.33 | 0.74 | +39,705.67 |
| F&O Options (NFO) | 84,000.00 | 40.00 | 66.00 | 29.85 | 12.59 | 0.08 | 1.00 | 149.52 | 0.37 | +3,850.48 |
| Currency Futures (CDS) | 1,76,682.50 | 40.00 | 0.00 | 0.71 | 7.36 | 0.18 | 0.00 | 48.25 | 0.05 | -25.75 |
| Currency Options (CDS) | 550.00 | 40.00 | 0.00 | 0.18 | 7.23 | 0.00 | 0.00 | 47.41 | 0.05 | +2.59 |
| Commodity Futures (MCX, "CTT total") | 5,02,000.00 | 40.00 | 25.20 | 10.54 | 9.19 | 0.50 | 5.00 | 90.43 | 0.09 | +1,909.57 |
| Commodity Options (MCX, "CTT total") | 5,25,000.00 | 40.00 | 137.50 | 219.45 | 46.80 | 0.53 | 8.00 | 452.28 | 0.18 | +24,547.72 |

Each card's plan sentence:
- Equity Delivery: "20.00 per executed order or 2.5% of the trade value, whichever is lower"
- Equity Intraday: "20.00 per executed order or 0.1% of the trade value, whichever is lower"
- the futures cards: "20.00 per executed order or 0.03% of the trade value, whichever is lower"
- the options cards: "20.00 per executed order"

Currency Futures is the loss example: use it on the Currency switch board so a negative Net P&L is drawn.

State boards:
- **Invalid:** Equity Delivery Sell cleared. Sell is in the error state, every value reads "-", and Net P&L is "-".
- **Card error:** "Enter a buy price and a sell price above zero." on one card.
- **Commodities:** the switch with MCX, NCDEX, NCO in the chooser.

**Crypto row** (`deltaexchange`, the plan from 3.7: futures 0.05%, options 0.03%):

| Card | Turnover | Fee | Plan sentence | Total charges | Points to breakeven | Net P&L |
| --- | --- | --- | --- | --- | --- | --- |
| Crypto Futures and Spot | 120,500.00 | 60.25 | "0.05% of the trade value" | 60.25 | 60.25 | +439.75 |
| Crypto Options | 1,050.00 | 0.32 | "0.03% of the trade value" | 0.32 | 0.32 | +49.68 |

The crypto state board shows the default "No fee": Fee 0.00, sentence "No fee", Total charges 0.00, Points to breakeven "0", Net P&L +500.00 and +50.00, and the crypto note visible.

---

## 5. Board plan

There are three looks for every board (Live dark, Live light, Analyzer), 120 apart. Each device board is exactly the device size, padding 0, one shell instance, with the fold line on.

| Group | Rows (three looks each, at 1440 x 900, 1024 x 768, 768 x 1024 and 390 x 844) |
| --- | --- |
| Sandbox Configuration | Indian |
| My P&L History | Indian (Date-wise view) |
| Sandbox Charges, Brokerage Plan | Indian; Crypto broker (Venue Fee) |
| Sandbox Charges, Transaction Costs | Indian; Crypto broker |
| Brokerage Calculator | Indian (Equities and F&O); Crypto broker (Fee Calculator) |

**States** (one look each, rotating looks; desktop unless marked):

- **/sandbox:**
  - loading;
  - an edited row (Set primary);
  - Set success toast and Set error toast;
  - the "Reset ALL Sandbox Data" dialog, and its "Resetting..." state (desktop and phone);
  - the phone end-of-page Reset.
- **My P&L:**
  - loading;
  - the Positions, Holdings and Recent Trades views;
  - the four empty views;
  - the proposed error state, labelled "proposed, owner to confirm";
  - phone, the Recent Trades list.
- **Charges, plan:**
  - charges off (dimmed panels, off sentence, unsaved);
  - Not saved;
  - invalid input;
  - saving;
  - the "Reset charges to the defaults?" dialog;
  - save success toast and save error toast;
  - settings loading and settings error;
  - phone, the plan blocks and pinned footer;
  - crypto with the default "No fee".
- **Charges, report:**
  - loading;
  - error ("The start date is after the end date.");
  - empty;
  - more than 200 trades (the "The latest 200 of 214 trades..." description);
  - phone, the report.
- **Calculator:**
  - charges off alert;
  - Currency switch (loss example);
  - Commodities switch;
  - invalid input;
  - card error;
  - loading;
  - page error;
  - crypto "No fee".

Crypto rows: Charges (both views) and Calculator only. No crypto Sandbox Configuration or My P&L boards (sections 1.4 and 2.4).

---

## 6. Library gaps and what is drawn locally

1. **BooksShell (Ca6A)** draws tablet at 768 only and has no `breadcrumb`. Extend it (width 1024, breadcrumb), as the books and Python families ask.
2. **Tabs (Ca1J)** has no 44 size. The phone section nav is local until it gains one. The nav also needs a link variant (no `role=tab`) at the build.
3. **Icon (CaB)** lacks `rotate-ccw` and `receipt-text`, which the source uses. `undo-2` and `receipt` stand in.
4. **DataTable (Ca2Z)** has no loading state, and no cell kind for an input: the plan table is local. Its footer prop carries the cost tables' "Total" row.
5. **StatStrip (Ca30)** takes one size for all items, so the My P&L and report strips (mixed sizes and widths, a header row) are local strips of `Stat` (Ca26).
6. **Segmented (Ca1I)** is used for in-page views that the source builds as tabs, and for the calculator's exchange buttons. At the build it must keep tab semantics (Charges views, calculator switch) or `button` with `aria-pressed` (exchange chooser).
7. **Input (Ca1E)** has no date kind. The report range uses `Input` with a `calendar` icon slot and a mono ISO value; the native picker opens at the build.

---

## 7. Findings and departures

**Findings in the source** (report them; draw the source unless marked):

1. **Holdings P&L % prints a currency sign:** `formatCurrency(holding.pnl_percent)%` gives "₹0.84%" (`SandboxPnL.tsx:548-549`). Drawn as "+0.84%".
2. **Trade ID cut:** `tradeid.slice(0, 12)` shows "TRADE-202612..." on every row (`SandboxPnL.tsx:602`), so no two rows can be told apart by id. Drawn as the source; the owner should choose a full id or the tail (section 8).
3. **The success toast on /sandbox exposes the raw key:** "Configuration starting_capital updated successfully" (`openalgo/blueprints/sandbox.py:303`). This breaks the trader-message rule (`openalgo/CLAUDE.md`, Conventions).
4. **Failed loads are silent.** /sandbox shows a header with no settings (`Sandbox.tsx:93-97`). My P&L shows 0.00 everywhere and empty tabs (`SandboxPnL.tsx:117-132`). A failed read reads as a flat account, against repository rule 6 (fail closed). The v3 error state is proposed only.
5. **The reset dialog hard-codes "(1.00 Crore)"** and says "brokerage plan" on every market (`Sandbox.tsx:491-494`).
6. **/sandbox is Indian on every broker:** INR and Lakh / Crore capital, "(IST)" square-off times for Indian exchanges, Indian exchange names in the leverage helpers. A crypto sandbox is funded in USD with the same 1,00,00,000 default.
7. **My P&L is Indian on every broker** apart from the currency: the Product column, the Holdings tab, "23:59 IST", "T+1". On a 24/7 crypto account the date-wise table also gets a weekend row every week (`catch_up_processor.py:272-291`), which is right but worth knowing.
8. **Position-wise "Today's P&L" and "All-Time P&L" are realized only,** so an open position reads 0.00 in both. The API already sends `unrealized_pnl` per position (`openalgo/blueprints/sandbox.py:606`), but the page does not show it.
9. **Portfolio Value drops when delivery shares settle:** it is available balance plus used margin, and T+1 settlement moves the holding's cost out of used margin. On the sample, 16 Dec reads 99,52,358.45, against 99,99,962.59 the day before, on a profitable day.
10. **Crypto turnover leaves out the contract value** in the report and in the calculator, while the fill is charged on price x quantity x contract value. On the sample the report shows a turnover of 196,210.00 for two BTC contracts and "0.000% of turnover". The calculator prices the 60,000 x 1 example as a turnover of 120,500.00 with a fee of 60.25, where a fill would pay about 0.06.
11. **"Points to breakeven" prints `String(number)`** ("0.5") next to two-decimal money.
12. **Browser tab titles** for /sandbox/commissions and /sandbox/calculator are plain "OpenAlgo" (`hooks/usePageTitle.ts`).
13. **Test-pinned palette classes:** the calculator's net figure must carry `text-green-500` or `text-red-500` (`SandboxCalculator.test.tsx:70`). At the build either keep those classes on the token-coloured value, or change the test.

**Departures in this brief** (keep unless the owner objects):

1. The Sandbox section nav replaces the header link buttons on all four pages (0.3). Neutral labels; the tests' link names are kept as page actions.
2. Titles move to the top bar with the breadcrumb "Sandbox". Decorative icons before titles go.
3. My P&L's nine figures are regrouped into a Today strip (read as a sum, ending in Net of Charges) and a Lifetime strip. The badges become a group label and captions. Emphasis comes from size, not a primary border.
4. On Charges, "Save charges" is the one primary; the calculator link becomes outline. The plan footer is pinned to the bottom of the body.
5. In-page views (Charges plan or report, calculator markets) use a segmented control in the page band. The section nav is the only tab-look band.
6. On phone, "Reset to Defaults" (/sandbox) and "Reset to defaults" (Charges) move to the end of their lists. The Charges and Calculator cross-links are left to the section nav on phone.
7. On phone, My P&L's views are a select, not tabs, and its tables are list rows. The Charges cost tables scroll sideways with a frozen first column.
8. Charges are drawn in ink, never in a profit or loss tone. Portfolio Value loses the primary colour.

---

## 8. Open questions for the owner

1. **Section nav:** approve the band and its neutral labels ("Sandbox Config", "My P&L", "Charges", "Calculator")? The alternative is market words ("Brokerage Calculator" / "Fee Calculator"). That needs the market on /sandbox and /sandbox/mypnl, which do not fetch it today: one more request on those pages.
2. **Failed loads on /sandbox and My P&L:** may v3 show an error state instead of the empty page and the zeros? If so, approve the words. A suggestion in the app's style: "The sandbox settings could not be loaded." and "Your sandbox P&L could not be loaded." It would need a small code change, since today the page cannot tell the two apart.
3. **Trade ID on My P&L:** show the full id (mono 12, about 224 wide), or its last 8 characters, instead of "TRADE-202612..."?
4. **Position-wise P&L:** add the unrealized P&L the API already sends, so open positions do not read 0.00? This is a behaviour change, so it is not drawn.
5. **Crypto on /sandbox and My P&L:** should a crypto broker see USD capital options in K / M, no Indian square-off rows, and no Holdings tab? Until the source branches, no crypto boards are drawn for these two pages (spec 7.1).
6. **Crypto turnover and the calculator's fee** (finding 10): fix the contract value in the report and the calculator before the crypto boards are signed off? The boards show today's figures.
7. **The /sandbox success toast:** may it name the setting in words ("Equity MIS Leverage updated" or similar) instead of the raw key? The server sends it, so this is a one-line server change.
8. **Holdings P&L %** (finding 1): confirm that the drawn "+0.84%" is the intended fix.
