# Brief: Portfolio tools (Portfolio Backtester, SIP Backtester, Portfolio Analyzer, Sector Rotation)

Design brief for the six routes of the portfolio and investment tools in the Tools group. Written from the source only: nothing was run, no browser was opened, nothing was drawn. Where the recon and the source disagree, the source wins and the disagreement is noted.

Read for this brief: `DESIGN-SPEC.md` (sections 0 to 10, 7 and 7.1), `WORDS-BY-MARKET.md`, every file in `registry/`, `recon/pages-tools.md` (sections 1, 3, 4.20 to 4.26, 5, 6), `recon/shell-and-routes.md`, `recon/theme-and-modes.md`, `recon/behaviour-contracts.md`, the briefs `books-a.md`, `public-site.md` and `sign-in.md` for format and precedent, the docs `new-features/portfolio-analytics.md`, `analytics-and-options-tools.md`, `api-documentation/v1/sectorrotation.md`, the two docs screenshots `openalgo-ui-portfolio-backtester.png` and `openalgo-ui-portfolio-backtester-results.png` (older than the code: the results header there prints ISO dates, the code now prints "27 Sep 2021"), and the source below.

Source paths are relative to `openalgo/frontend/src/` unless they start with `openalgo/`. Line numbers are from the files as read on 17 Dec 2026.

| Route | Page file | Components it renders |
| --- | --- | --- |
| /portfolio-backtester | `pages/PortfolioBacktester.tsx` (438 lines) | `portfolio/SymbolSearchInput.tsx`, `portfolio/ChargeControls.tsx`, `ui/card`, `ui/select`, `ui/input` |
| /portfolio-backtester/results | `pages/PortfolioBacktesterResults.tsx` (1564 lines) | `ui/tabs`, `portfolio/PortfolioLineChart.tsx` (openalgo-charts), `AllocationChart.tsx`, `CrisisChart.tsx`, `EoyChart.tsx`, `MonthlyReturnsHeatmap.tsx`, `WeeklyReturnsHeatmap.tsx`, `MetricGuide.tsx` |
| /sip-backtester | `pages/SipBacktester.tsx` (348 lines) | `SymbolSearchInput.tsx`, `ChargeControls.tsx` |
| /sip-backtester/results | `pages/SipBacktesterResults.tsx` (710 lines) | `PortfolioLineChart.tsx`, `MonthlyReturnsHeatmap.tsx`, hand-made underline tabs |
| /portfolio-analyzer | `pages/PortfolioAnalyzer.tsx` (529 lines) | `CrisisChart.tsx`, `ui/card` |
| /sector-rotation | `pages/SectorRotation.tsx` (956 lines) | `sector-rotation/InstrumentSearch.tsx`, an inline SVG map, `ui/dialog`, `html-to-image` capture, `showToast` |

Shared: `lib/portfolioRequest.ts` (DEFAULT_CHARGES, request builders, `healthGradeTone`), `stores/portfolioBacktestStore.ts` and `stores/sipBacktestStore.ts` (results, not persisted), the sector-rotation persisted store (`openalgo-sector-rotation`), `lib/trading/format.ts` (`formatIndian`, `formatDate` gives "17 Dec 2026").

---

## 0. Frame, devices and rules for the whole family

### 0.1 Frame today

- All six routes sit in the standard `Layout` shell (`App.tsx:219-233`, `recon/shell-and-routes.md` routes 25 to 31). `Layout.tsx:35` wraps the page in `container mx-auto px-4 py-6 pb-24 md:pb-6`, and every one of these pages adds a second `container mx-auto space-y-4 p-4` of its own (`PortfolioBacktester.tsx:210`, `SipBacktester.tsx` root, `PortfolioBacktesterResults.tsx`, `SipBacktesterResults.tsx:118`, `PortfolioAnalyzer.tsx` root, `SectorRotation.tsx` root). At 1440 the content is a 1248 column with 96 empty each side, pushed a further 16 in and 16 down.
- Every block is a shadcn `Card` with 12 radius and its own padding, stacked with 16 gaps. Nothing tiles on hairlines.
- None of the six has a `usePageTitle` entry (`hooks/usePageTitle.ts`), so the browser tab reads "OpenAlgo". The v3 top bar title is the page heading; `document.title` is behaviour and stays.
- Reached from the Tools page (`lib/tools.ts:30-57`): "Portfolio Backtester", "SIP Backtester", "Portfolio Analyzer", "Sector Rotation", each with its card description. No nav entry of their own.
- Toasts: only Sector Rotation raises any (two, on Save image). The other five pages show errors inside the page.

### 0.2 v3 frame and device bodies (spec section 5)

| Device | Frame | Page body (Live) | Analyzer look |
| --- | --- | --- | --- |
| Desktop 1440 x 900 | Rail 240 expanded, top bar 48, status strip 28 | 1200 x 824 | 1200 x 820 (4px tape) |
| Tablet landscape 1024 x 768 | Rail 56, top bar 48 (title block 240), status strip 28 | 968 x 692 | 968 x 688 |
| Tablet portrait 768 x 1024 | Rail 56, top bar 48, status strip 28 | 712 x 948 | 712 x 944 |
| Phone 390 x 844 | Status bar 62, PhoneTopBar 48, PhoneBottomBar 56 + 34 safe area | 390 x 644 | 390 x 640 |

Shell: `AppShell` (Ca39) with `device` desktop, tablet (pass `width` 1024 and `height` 768 for landscape) or phone, `current="tools"` (Rail Ca25 key `tools`), `title` = the page heading, `breadcrumb="Tools"`. Results pages: `breadcrumb="Tools / Portfolio Backtester"` and `"Tools / SIP Backtester"`. Phone: `PhoneTopBar` (Ca32), `PhoneBottomBar` (Ca33) with `current="menu"` (none of these is among the five), `PhoneMenuSheet` (Ca34) when open. Panels 16 padding on desktop, 12 on tablet and phone. Touch targets 44 below 768.

Do not confuse the two "Analyzers". **Portfolio Analyzer** is a page name. **Analyzer** is the look of Analyze mode (`#002532` ground, dashed hairlines, draft tape). Every page here is drawn in Live dark, Live light and Analyzer looks; the Portfolio Analyzer page in the Analyzer look is simply that page in Analyze mode. None of these pages place orders, so Analyze mode changes nothing on them except the look; the Portfolio Analyzer still reads the live account's holdings through the broker session.

### 0.3 Rules that hold on all six pages

1. **Behaviour stays.** Same requests, same defaults, same validation and error strings, same navigation (Analyze Portfolio and Run SIP Backtest navigate to the results route on success). Results live in memory only (`stores/portfolioBacktestStore.ts:6`, `stores/sipBacktestStore.ts:6`: "Not persisted"), so a refresh or a bookmark of a results route shows the empty state. Back to Builder and Change return to a builder that starts from its defaults again (builder state is local `useState`, `PortfolioBacktester.tsx:70-81`, `SipBacktester.tsx:53-64`). Sector Rotation keeps its choices in the `openalgo-sector-rotation` store, including a hex colour per instrument; the key and its fields must stay readable (`recon/behaviour-contracts.md`).
2. **Words.** Copy every string from the inventories verbatim, including the source's own spellings: the builder button is "Analyze Portfolio" but its busy label is "Analysing…"; the Analyzer's button is "Analyse Holdings". Do not harmonise. The only text changes proposed are punctuation (table 0.5) and number formats (rule 3); all are listed for the owner.
3. **Numbers.** Figures in Geist Mono, right aligned in tables. Returns and P&L signed (`+12.27%`, `-14.62%`); ratios (Sharpe 1.08, Beta 0.82) and shares of a whole (weights, volatility, win rate) unsigned. Missing value `--` (sources use `-`, `—` and `n/a`; keep `n/a` only in Asset Returns, whose sub-line names it: "shows n/a rather than a since-inception figure"). Indian grouping (1,00,000). Dates as `formatDate` prints them ("17 Dec 2026"); two places print raw ISO today (AllocationChart axis ends, the SIP lumpsum note) and should print the same way. Sessions are grouped ("1,239 sessions", `PortfolioBacktesterResults.tsx:231`).
4. **Currency.** All six pages price rupee-quoted instruments, so every money figure is INR (WORDS rule 5). Follow the books-a precedent: no currency glyph on figures in stats and tables; a quiet "INR" caption on the panel or stat that carries money. Keep the `₹` that is part of a label or a sentence ("Per order (₹)", "Amount per installment (₹)", "SEBI (₹/crore)", "₹ / order", "Cap / order (₹)", "about ₹1,20,000 a year", "You invested ₹6,00,000 across 60 installments."). Open question Q1.
5. **Colour.** Data colours follow money: returns, P&L and drawdowns in profit and loss; warnings (split artefacts, weight above 30%, drift above 5pp, "partial") in warning. Charts use the plan in 0.4. Chrome is ink. Accent marks only the current tab, the selected rebalancing row and the focused map trail.
6. **One primary per page.** Portfolio Backtester: "Analyze Portfolio". SIP Backtester: "Run SIP Backtest". Portfolio Analyzer: "Analyse Holdings". Backtest Report, SIP results and Sector Rotation have none today (all outline); do not add one.
7. **Nothing hover-only.** The Ranking table's remove button is hover-only today (`SectorRotation.tsx:479`, `opacity-0 group-hover:opacity-100`): show it always. The map's hover tooltip and trail focus need a tap equivalent (tap a trail head or a ranking row to focus; tap again or tap empty map to clear). Every chart tooltip needs a visible fallback: the tables already carry the numbers.
8. **No text below 12.** ChargeControls uses 10 and 11px (`ChargeControls.tsx`, `text-[10px]`, `text-[11px]`), CrisisChart headers 10px uppercase, SIP sub-lines 11px. All go to 12 (micro labels 12 / 500 uppercase where they are labels). Canvas chart text follows spec section 8 (system sans 11 to 12).

### 0.4 Chart colour plan (proposal; the spec has no categorical palette)

The source hard-codes hex series colours everywhere (`recon/theme-and-modes.md`). Several sub-lines name colours, so the plan keeps those names true.

| Chart | Today | v3 | Why |
| --- | --- | --- | --- |
| Cumulative Returns (2 lines) | Portfolio #3b82f6, benchmark #22c55e | Portfolio ink 2px; benchmark text3 1.5px dashed; direct labels at the right end | Two series, identity by weight and dash; green would read as profit |
| SIP "Value against what you put in" | Value #10b981, Invested #94a3b8, "{bench} SIP" #6366f1 | Value profit 2px; Invested text3 1.5px dashed; benchmark SIP ink 1px dotted | The note says "The grey line is money paid in. Wherever green sits below it..." so green and grey must stay |
| Drawdown area | #ef4444 | loss line over lossSoft fill | Money lost |
| Rolling Sharpe, Rolling Volatility | #8b5cf6, #f59e0b | ink 1.5px each, zero line text3 | One series each; violet and amber carry nothing |
| EOY bars | Portfolio #3b82f6, benchmark #fbbf24, average year dashed rose | Portfolio ink bars, benchmark text3 bars (2px surface gap), average year loss 1px dashed | Sub-line says "The dashed red line is the portfolio's own average year" |
| Monthly, weekly, SIP start-date and date-of-month heatmaps | green / red, alpha by size | profitSoft to profit and lossSoft to loss, surface at zero | Diverging on money, neutral midpoint |
| Correlation (both pages) | Backtester red / blue; Analyzer one green for both signs | loss scale for positive, info scale for negative, surface at zero; one scale on both pages | Sub-line says "Red moves together, blue moves apart"; the Analyzer's single hue paints -0.6 like +0.6 |
| Allocation over time (up to 10 bands) | 10-colour palette | Series palette slots 1 to 8 in fixed order; bands 9 and 10 text3 with 45 and 135 degree texture | Needs identity colour; see below |
| Compare equity curves (5 rules) | 5-colour cycle | Series palette slots 1 to 5; the run's own rule in ink 2px | Five lines on one axis need identity |
| Crisis chart | domestic violet, global sky; portfolio bars blue or rose; benchmark dashed | scope band: Domestic text2 solid, Global text3 hatched; portfolio bar profit or loss by sign; benchmark text2 1px dashed outline | Bars are returns, so money colours |
| Sector map quadrants | Leading emerald, Weakening amber, Lagging rose, Improving blue | Leading profit, Weakening warning, Lagging loss, Improving info; tints at the soft step | Q4: info is outside the five data colours |
| Sector map trails (up to 40) | 18 colours cycled, persisted per symbol | Option B (recommended): trails text3, head dot in its quadrant colour, label at the head, focused trail in accent at full strength and the rest at 0.15. Option A: series palette slots 1 to 8, then repeat with labels | 40 trails cannot have 40 safe hues; the labels and focus already carry identity |
| MetricGuide gauges | red to amber to green | loss to warning to profit; verdict Tag great and good profit, fair warning, poor loss | Verdicts on money |
| Health pillars, cluster bars | emerald, amber, rose | `Progress` (Ca11) tone profit from 70, warning from 40, else loss; clusters warning above 50% | Same thresholds as the source |

**Series palette** (needs owner approval; carry it as a non-token constant per theme, like `rule`, `shadow` and `scrim`). Validated with the dataviz validator:

| Slot | Live light (on #FFFFFF) | Live dark (on #0A0A0A) and Analyzer (on #002532) |
| --- | --- | --- |
| 1 | #257DE0 | #338CED |
| 2 | #F47230 | #E76624 |
| 3 | #00B894 | #00A888 |
| 4 | #F2A600 | #D28E05 |
| 5 | #EE7FAC | #E24D8B |
| 6 | #008A17 | #0AAC23 |
| 7 | #6A4CE2 | #9887EF |
| 8 | #EC4647 | #EB6263 |

Results: dark order passes every check on both dark grounds (worst adjacent CVD separation 10.1, normal-vision 21.1). Light order passes but warns on contrast for slots 2, 3, 4 and 5 (2.05 to 2.88 against white), so in Live light every series must carry a visible label or sit beside its table (the Allocation side legend and the Compare table already do). Under the all-pairs test only three slots stay separable, which is why the map leans on labels and focus (Option B). The palette shares hues with buy (blue), sell (orange), profit (green) and loss (red); in these charts the series sit inside a labelled chart frame with a legend, but the owner should decide whether that is acceptable or whether slots 1, 2, 6 and 8 move.

### 0.5 Punctuation changes proposed (spec 0.4 bans em and en dashes in copy)

Words unchanged; only the dash goes. ASCII `--` (two hyphens), the spaced hyphen, "→" and "×" are kept, as in `public-site.md` and `sign-in.md`.

| Where | Source text | Proposed |
| --- | --- | --- |
| `SipBacktester.tsx:150-152` sub-line | "...has not compounded for five years — a single CAGR would overstate it." | "...has not compounded for five years: a single CAGR would overstate it." |
| `SipBacktester.tsx:180-181` benchmark helper | "...so it is SIP against SIP — not SIP against an index CAGR." | "...so it is SIP against SIP, not SIP against an index CAGR." |
| `SipBacktester.tsx:228` SIP date helper | "Days 1–28 only; later dates do not exist in every month." | "Days 1-28 only; later dates do not exist in every month." |
| `SipBacktesterResults.tsx:154` sentence | "It became ₹X — Z× your money." | "It became ₹X: Z× your money." |
| `SipBacktesterResults.tsx:165` | "...over the same dates — ₹a against ₹b." | "...over the same dates: ₹a against ₹b." |
| `SipBacktesterResults.tsx:322` Month by month note | "Market movement only — the installment paid in that month is subtracted..." | "Market movement only: the installment paid in that month is subtracted..." |
| `SipBacktesterResults.tsx:516-518` | "...worst the {d}th — a spread of x%." | "...worst the {d}th: a spread of x%." |
| `SipBacktesterResults.tsx:550` | "...lumpsum usually wins — money in earlier compounds longer." | "...lumpsum usually wins: money in earlier compounds longer." |
| `SipBacktesterResults.tsx:593` | "...about the same per year — otherwise a weekly SIP..." | "...about the same per year; otherwise a weekly SIP..." |
| `SipBacktesterResults.tsx:632` | "...a separate deduction — which is why..." | "...a separate deduction, which is why..." |
| `SipBacktesterResults.tsx:24-31` missing value | "—" | "--" |

Kept as written: "Indices only, from your broker's instrument master -- alpha and beta..." (`PortfolioBacktester.tsx:242-245`), the server's Analyzer basis line ("...not how the account performed -- a holdings payload..."), "Trading more is not better - watch the cost drag column..." (`PortfolioBacktesterResults.tsx:839`).

Copy faults to report, not fix (skin only): "Best was the {d}th, worst the {d}th" prints "1th", "2th", "3th", "21th" (`SipBacktesterResults.tsx:516`); choose sample days that read correctly. The docs call the export "Download tearsheet"; the button says "Tearsheet". The code wins.

### 0.6 Markets: crypto does not apply to any of the six (confirmed from the source)

- No file in scope branches on market: no `broker_type`, `isCrypto`, `makeFormatCurrency` or USD path in any page or component listed above. `App.tsx:219-233` mounts all six with no guard (only /holdings has `HoldingsRoute`, `App.tsx:131-134`); `lib/tools.ts` lists them unfiltered.
- The engines are Indian cash equity only: `openalgo/portfolio/data.py:44` `SUPPORTED_EXCHANGES = ("NSE", "BSE")`; `:70` benchmarks from `NSE_INDEX`, `BSE_INDEX`, `GLOBAL_INDEX`; the SIP service refuses anything else ("exchange must be one of NSE, BSE for a SIP"); `lib/portfolioRequest.ts` sends `cost_model: 'indian_equity'` with STT, stamp duty and SEBI charges; Sector Rotation searches NSE, BSE, NSE_INDEX, BSE_INDEX, MCX_INDEX and GLOBAL_INDEX only (`InstrumentSearch.tsx`).
- On a crypto broker the pages render the same Indian forms and fail with server messages. The Portfolio Analyzer reads holdings through `services/holdings_service.get_holdings` (`openalgo/services/portfolio_service.py:800-818`); the Delta plugin returns an empty list (`openalgo/broker/deltaexchange/api/order_api.py:320-322`), so the page shows the server's "no holdings with a usable quantity and price". The benchmark list comes from the broker's master contract and may hold only "None".
- So: **no crypto rows or boards** for this family. Indian grouping is correct on all six because every figure is rupee-quoted (WORDS findings 2 and 5), not because of the broker. Nothing from the planned global architecture is drawn.

---

## 1. /portfolio-backtester (`pages/PortfolioBacktester.tsx`)

### 1.1 Who comes here and what for

A long-term investor or a trader building a delivery basket (ETFs and cash stocks on NSE or BSE) who wants to know how a set of weights would have done against an index, with real delivery charges and a rebalancing rule. They come with an idea ("60% index, 40% gold", or five stocks they like), set weights and a period, and press one button. The docs and the page sub-line stress honesty: costs and rebalancing "are modelled, not assumed away" (`docs new-features/portfolio-analytics.md`; `PortfolioBacktester.tsx:213-216`).

### 1.2 Priority

| Device | Above the fold | Lower, or behind a disclosure |
| --- | --- | --- |
| Desktop 1200 x 824 | Title and sub; the holdings list with weights and Total; Benchmark, Rebalancing, Analysis Period, Data source, Risk-free rate; "Analyze Portfolio" and "Tearsheet"; Transaction costs in full | Error panel (appears under the header when there is one) |
| Tablet 968 x 692 | Holdings with Total; Benchmark, Rebalancing, Analysis Period; the primary | Data source and Risk-free rate just under; Transaction costs in its own panel below or to the right, scrolling |
| Phone 390 x 644 | Holdings (symbol, exchange, weight) and Total; sticky action bar with "Analyze Portfolio" | Benchmark, Rebalancing, Analysis Period, Data source, Risk-free rate below; Transaction costs as a collapsed section that opens in place; Tearsheet in the action bar as secondary |

### 1.3 Inventory

**Header** (`:211-217`)

| Element | Text |
| --- | --- |
| Title | "Portfolio Backtester" (`:212`) |
| Sub | "Build a portfolio, set weights, pick a benchmark, and see how it would have performed. Costs and rebalancing are modelled, not assumed away." (`:213-216`) |
| Header actions | None today (the buttons sit in the holdings footer) |

**Settings cards** (`:220-302`, grid `md:grid-cols-3`)

| Card | Field | Type | Options and default | Helper |
| --- | --- | --- | --- | --- |
| "Benchmark" (`:223`) | (no label) | Select | "None", then every index the broker lists, shown as symbol plus exchange without `_INDEX`, exchange muted ("NIFTY NSE"). Default NIFTY. List from `listBenchmarks`, cached 5 minutes (`:89-94`, `:226-241`) | "Indices only, from your broker's instrument master -- alpha and beta against a single stock would not mean anything." (`:242-245`) |
| "Rebalancing" (`:251`) | (no label) | Select | "Never" / "Buy & Hold", "Monthly" / "12x per year", "Quarterly" / "4x per year", "Yearly" / "1x per year" (label, then muted description; `:37-42`). Default Never (`:75`) | "More often is not better, it costs turnover." (`:269-271`) |
| "Analysis Period" (`:277`) | "Start", "End" | date inputs | Start = today minus 5 years, End = today (`:77-78`) | none |

**Holdings card** (`:306-419`, grid `lg:grid-cols-4`, card spans 3)

| Element | Detail |
| --- | --- |
| Title and sub | "Portfolio Holdings" (`:311`); "NSE and BSE cash equity and ETFs." (`:312-314`) |
| Actions | outline sm "Add Stock", "Distribute Equally" (`:317-322`) |
| Row (`:326-362`) | `SymbolSearchInput` (w-56, placeholder "Search symbol"); exchange Select NSE / BSE (w-20); weight number Input (w-20, no min or max) followed by "%" (`:352`); ghost sm "Remove", disabled when one row is left (`:353-360`) |
| Defaults | NIFTYBEES NSE 60, GOLDBEES NSE 40 (`:70-73`) |
| Weight behaviour | Editing one weight rescales the others (`:106-126`); Add Stock gives the new row an equal share and shrinks the rest (`:131-147`); Distribute Equally sets 100 / n (`:149-152`) |
| Footer (`:364-414`) | "Data source" Select w-40: "Historify (local)" (db), "Broker API" (api), default Broker API (`:366-377`); "Risk-free rate (%)" number, step 0.1, default 0 (`:380-390`); "Total {x.x}%", emerald at 100.0, muted otherwise (`:393-402`); outline "Tearsheet", title attribute "Full openstatz tearsheet as a self-contained HTML file", busy label "Building…", disabled while either job runs (`:403-410`); primary "Analyze Portfolio", busy "Analysing…", disabled while busy (`:411-413`) |
| Helper | "Weights are normalised, so they need not total 100." (`:416-418`) |

**Symbol search dropdown** (`components/portfolio/SymbolSearchInput.tsx`): searches from 2 characters; Enter takes the typed text; rows show symbol, name and exchange, at most 25; "Searching…" (`:91`); `Nothing on {exchange} matching "{query}"` (`:95`).

**Transaction costs** (`components/portfolio/ChargeControls.tsx`, shared with SIP; `:423-428` here)

| Element | Text and type | Default (`lib/portfolioRequest.ts` DEFAULT_CHARGES) |
| --- | --- | --- |
| Title | "Transaction costs" (`:34`) | |
| Help | "Charged on the value actually traded at each rebalance. Edit any line to match your contract note." (`:35-38`) | |
| "Exchange" | two-button toggle NSE / BSE (`:42-64`); choosing one sets Exchange txn to 0.00307 (NSE) or 0.00375 (BSE) | NSE |
| "Brokerage" | two-button toggle "₹ / order" / "% of order" (`:68-82`) | ₹ / order |
| "Per order (₹)" | number (flat mode, `:88`) | 0 |
| "Rate (%)" and "Cap / order (₹)" | numbers, Rate step 0.001 (percent mode, `:99`, `:109`) | 0.03 and 20 |
| Help | "Delivery is free at most discount brokers, set 0 for a true delivery portfolio." (`:120-121`) | |
| "STT (%)" | number, step 0.001, note "both legs" | 0.1 |
| "Exchange txn (%)" | number, step 0.00001, note "of turnover" | 0.00307 |
| "Stamp duty (%)" | number, step 0.001, note "buy leg only" | 0.015 |
| "GST (%)" | number, step 0.1, note "on fees, not taxes" | 18 |
| "SEBI (₹/crore)" | number, step 1, note "of turnover" | 10 |
| "Slippage (%)" | number, step 0.01, note "of turnover" | 0 |

Inputs are h-7 w-20, right aligned (`:126-133`). At w-20 the default 0.00307 is clipped to "0.0030" in the docs screenshot: the v3 input must fit 7 mono characters (about 88 wide at 14px Geist Mono, or 80 at 12px).

**Errors** (shown in a rose-bordered card under everything, `:431-435`)

| Source | Text |
| --- | --- |
| Client, no API key (`:172`, `:189`) | "No API key found. Generate one on the API Key page." |
| Client fallback (`:181`, `:197`, `:202`) | "tearsheet export failed", "backtest failed" |
| Server | "Invalid openalgo apikey"; "No broker session for source='api'. Log in to your broker, or use source='db' to backtest from local history."; "Backtest failed."; "Tearsheet generation failed."; "duplicate symbol in holdings"; "malformed holding: ..."; "only {n} session(s) are common to all {m} symbols between {start} and {end}; a shorter window or a symbol with a later listing date is likely" (`openalgo/portfolio/data.py:415-421`); "{symbol} ({exchange}): history request failed ..." |

No toasts. No loading skeleton: only the busy button labels. Nothing updates live; Total and the rescaled weights update as the trader types. Tearsheet downloads an HTML file and stays on the page; Analyze Portfolio navigates to `/portfolio-backtester/results` on success (`:199`).

### 1.4 Markets

Indian cash equity only (0.6). No crypto variant. Words: "STT", "Stamp duty", "SEBI (₹/crore)" and "contract note" are Indian terms and correct here, because the instruments are NSE and BSE listings whatever the broker. Grouping Indian.

### 1.5 Today's layout and what is wrong for a trader

`container mx-auto space-y-4 p-4` (`:210`), three equal cards in a row from md (`md:grid-cols-3`, `:220`), then a 4-column grid from lg with holdings spanning 3 and Transaction costs 1 (`:306-308`); below lg everything stacks.

- The primary is at the bottom right of the holdings card, below the fold on a laptop once the list grows past four or five rows, and below Transaction costs on a phone.
- Three 400-wide cards each hold one control: about 180 of height to choose a benchmark, a rule and two dates.
- Data source and Risk-free rate, which change the result as much as the period does, sit in the holdings footer away from the other settings.
- On a phone a holdings row is a w-56 search, w-20 select, w-20 input and a text button on one line: it wraps unpredictably and the targets are 32 high.
- Transaction costs uses 10 and 11px text and 28-high inputs that clip the default exchange charge.

### 1.6 Proposed v3 layout

**Desktop (1200 x 824), three columns on hairlines, full width.**

- `PageHeader` (Ca2S): title "Portfolio Backtester", sub as source, `actions`: Button (CaS) outline 32 "Tearsheet" (with its title text as a Tooltip, Ca12) and Button primary 32 "Analyze Portfolio" (loading state shows "Analysing…"). Moving the two buttons to the header keeps the one primary above the fold whatever the list length.
- Left column 320: stacked `SectionPanel`s (Ca29) with `divide="bottom"`, titled with the source card titles (no new "Settings" heading): "Benchmark" (SelectTrigger Ca1G 36 + helper 12 text2), "Rebalancing" (SelectTrigger with the muted description on each Menu Ca1H item + helper), "Analysis Period" (two Field Ca1O + Input Ca1E side by side, labels "Start", "End"), then a panel holding "Data source" (SelectTrigger) and "Risk-free rate (%)" (Input number, mono, suffix "%"). Fields use `labelStyle="calm"`.
- Centre column (flexible, 560): `SectionPanel` "Portfolio Holdings" with `count` = rows, `meta` = "NSE and BSE cash equity and ETFs.", `actions` = Button outline 28 "Add Stock" and "Distribute Equally". Rows drawn locally as a 36-high editable row on hairlines (DataTable Ca2Z has no editable cells): symbol search (Input kind search, flexible, mono value), exchange (Segmented Ca1I NSE | BSE, mono, 72), weight (Input number mono 88, suffix "%", right aligned), "Remove" (Button ghost 28, disabled on the last row). A column header row in micro labels: SYMBOL, EXCHANGE, WEIGHT (new header words; Q6). Footer band 40: "Total" micro label + "100.0%" mono (profit at 100.0, text2 otherwise, as the source tints emerald), and the helper "Weights are normalised, so they need not total 100." in 12 text2. The dropdown of the search is a Popover (Ca16) list, rows 36, symbol mono, name text2, exchange Tag (CaT) neutral; "Searching…" and the no-match line inside it.
- Right column 320: `SectionPanel` "Transaction costs" with the help line as `meta` or first line. Local panel built from Segmented (Ca1I) for Exchange and Brokerage, Field + Input (number, mono, right aligned, 28 high, 88 wide) per charge row with the note ("both legs") as the Field hint. Rows 36. This is drawn locally because no registry component lays out a label, a note and a short numeric input on one line; reuse the same local block on /sip-backtester.
- Error: `InlineAlert` (Ca14) tone loss directly under the PageHeader, spanning all three columns, title-less, text as source. It was at the bottom of the page; above the fold is where a failed run must show.

Above the fold at 824: header 80, settings stack about 480, holdings list of up to 14 rows, costs about 540. Nothing needs scrolling for a typical basket.

**Tablet landscape (968 x 692).** `PageHeader` compact (48) with the two actions. Two columns: left 320 stacks Benchmark, Rebalancing, Analysis Period, Data source and Risk-free rate; right flexible: Portfolio Holdings, then Transaction costs below it (scroll). Portrait (712): one column; Benchmark | Rebalancing side by side, Analysis Period | Data source and Risk-free rate side by side, then holdings, then Transaction costs.

**Phone (390 x 644).** One column, 12 padding. Order: compact header (title only; sub moves under it at 12 text2, two lines); Portfolio Holdings first, each holding as two lines: symbol search full width (44), then exchange Segmented 44 + weight Input 44 + IconButton (Ca1D) 44 "Remove" (aria label kept); then Benchmark, Rebalancing, Analysis Period (Start and End stacked), Data source, Risk-free rate; then "Transaction costs" as a collapsed section (chevron row 44 with the title; opens in place; no new words). A sticky action bar above the PhoneBottomBar (56): "Total 100.0%" at the left, Button secondary 44 "Tearsheet" and Button primary 44 "Analyze Portfolio" at the right.

### 1.7 Sample data

Board "Builder, default" is the source defaults: NIFTYBEES NSE 60, GOLDBEES NSE 40; Benchmark NIFTY NSE; Rebalancing Never (Buy & Hold); Start 17 Dec 2021, End 17 Dec 2026; Data source Broker API; Risk-free rate 0; Total 100.0%; costs at DEFAULT_CHARGES.

Board "Builder, filled" (the basket the results boards report):

| Symbol | Exchange | Weight |
| --- | --- | --- |
| NIFTYBEES | NSE | 40 |
| GOLDBEES | NSE | 20 |
| RELIANCE | NSE | 15 |
| HDFCBANK | NSE | 15 |
| INFY | NSE | 10 |

Rebalancing Quarterly (4x per year); everything else as default. Total 100.0%. Error state board: "No broker session for source='api'. Log in to your broker, or use source='db' to backtest from local history." Search dropdown state: typed "HDFC", rows HDFCBANK "HDFC BANK LTD" NSE, HDFCLIFE "HDFC LIFE INS CO LTD" NSE, HDFCAMC "HDFC AMC LTD" NSE.

---

## 2. /portfolio-backtester/results (`pages/PortfolioBacktesterResults.tsx`)

### 2.1 Who comes here and what for

The same person, seconds after pressing Analyze Portfolio. First they want the verdict (total return and CAGR against the benchmark, the worst fall, what costs took); then they dig into one question at a time: when did it hurt (Drawdown, Crisis), was it luck (Robustness), would another rule have done better (Compare), is it really diversified (Correlation, Structure), and the grade (Health). The page is long-form teaching: almost every panel has a sentence that says how to read it.

### 2.2 Priority

| Device | Above the fold | Lower, or behind a tab |
| --- | --- | --- |
| Desktop 1200 x 824 | Title, period and benchmark; Tearsheet and Back to Builder; the eight headline stats; the data warning if any; the tab strip; the top of the current tab | Every tab body below the strip; long tables scroll inside the page |
| Tablet 968 x 692 | Title row; eight stats in two rows of four; tab strip; top of tab | Same |
| Phone 390 x 644 | Title, period; four key stats (Total Return, CAGR, Max Drawdown, Sharpe) in a 2 x 2 grid, the other four one swipe or one row below; the tab picker | Tab bodies stack below |

### 2.3 Inventory

**Formatters** (`:26-30`): `pct` (2 dp, unsigned, `-` when missing), `num` (2 dp), `money` = `₹` + Indian grouping, 0 dp.

**Empty state** (`:125-140`, shown whenever the store holds no result, including after a refresh): text "No backtest result to show. Run a backtest first." and Button "Go to Portfolio Backtester".

**Header** (`:161-182`)

| Element | Text |
| --- | --- |
| Title | "Backtest Report" |
| Sub | "{start} to {end} · benchmark {BENCHMARK}" with `formatDate` ("17 Dec 2021 to 17 Dec 2026 · benchmark NIFTY") (`:165`) |
| Actions | outline "Tearsheet" (busy "Building…", same title text as the builder); outline "Back to Builder" |
| Error card | rose border, the tearsheet error string (`:184-188`) |
| Data warning card (amber, `:190-199`) | "Check the data: {symbols} moved far enough in one session to look like an unadjusted split or bonus. Re-ingest that history before trusting these numbers." |

**Tabs** (`:201-218`), in order: Overview, Cumulative Returns, Performance Stats, Itemised P&L, Correlation, Drawdown, Returns, Rolling Stats, Compare, Robustness, Allocation, Structure, Attribution, Crisis, Health. Overview selected on arrival.

**Overview** (`:220-309`)

| Stat | Value | Sub | Tone |
| --- | --- | --- | --- |
| "Total Return" | pct | "{n} sessions" (grouped) | good |
| "CAGR" | pct | "benchmark {x}%" | |
| "Max Drawdown" | pct | | bad |
| "Effective Holdings" | num, 1 dp | "of {n} names" | |
| "Sharpe" | num | | |
| "Sortino" | num | | |
| "Up / Down Capture" | "a / b" | "of the benchmark's moves" | |
| "Cost Drag" | pct | "{n} rebalances" | |

Card "What the trading cost", sub "The real schedule, itemised. Note which line dominates, it is not brokerage, which is why zero-brokerage does not make rebalancing free." Rows label left, money right: Brokerage, STT, Exchange txn charge, GST, SEBI charges, Stamp duty, Slippage; "Total tax and charges"; "Return given up ({x.x}% turnover)" with a pct (`:294-295`). Footnote: "Returns are price-only: broker history excludes dividends, so income is not counted here."

**Cumulative Returns** (`:311-339`): card sub "Value of {₹1,00,000} invested on {start date}". Line chart 340 high: Portfolio and the benchmark named by its symbol or "Benchmark". DOM legend row above the canvas: colour square, name, value at the crosshair; date at the right.

**Performance Stats** (`:341-391`): heading "Understanding your results", sub "What each number means, what good looks like, and where this portfolio landed." Then MetricGuide: ten cards, each with title, a category word (CAGR "RETURN", Sharpe Ratio "RISK ADJUSTED", Max Drawdown "RISK", Volatility "RISK", Sortino Ratio "DOWNSIDE", Alpha "SKILL", Beta "SENSITIVITY", Calmar Ratio "RECOVERY", Win Rate "CONSISTENCY", Conditional VaR "TAIL RISK"), a meaning sentence, a red to green gauge with a marker, three stop labels (CAGR: "0%", "8%", "18%+"), the value, a verdict chip (CAGR: Excellent, Strong, Modest, Weak) and a verdict sentence; unavailable text "Not available. Alpha and beta need a benchmark." (copy every card's text from `components/portfolio/MetricGuide.tsx`). Then a two-column table "Metric" | "Value" (value right) with 20 rows: Annual Return (CAGR), Annual Volatility, Sharpe Ratio, Sortino Ratio, Calmar Ratio, Max Drawdown, Win Rate, Best Day, Worst Day, Value at Risk, Conditional VaR, Ulcer Index, Recovery Factor, Tail Ratio, Skew, Kurtosis, Alpha (4 dp), Beta, Information Ratio, Excess CAGR vs benchmark.

**Itemised P&L** (`:393-451`): sub "Contribution is each holding's share of the portfolio return, so the column sums to the total. It differs from the holding's own return because of its weight." Columns: Symbol (left) | Invested | Net P&L (emerald or rose) | Costs (muted) | Own Return | Contribution | "Weight → Final" printed "40.0% → 39.6%". All but Symbol right aligned.

**Correlation** (`:453-486`): stats "Average Correlation" (sub "between holdings"), "Diversification Ratio" (sub "1.0 means none at all"), "Largest Weight" (sub "HHI {x.xxx}"). Card "Correlation Heatmap", sub "Red moves together, blue moves apart. Holdings that all move together are one bet wearing several names." Cells: value 2 dp, red for positive and blue for negative, strength by |v|; a missing pair shows "-" with title "too little overlap to measure".

**Drawdown** (`:488-549`): card "Drawdown", sub "How far below the previous peak, and for how long. The shape matters more than the worst number." Area chart 260 high. Table "Worst Episodes": Start | Valley | Recovered | Days (right) | Depth (right, rose), dates via `formatDate` (`:535-537`).

**Returns** (`:551-763`)

| Block | Text and columns |
| --- | --- |
| "EOY Returns vs Benchmark" | sub "One pair of bars per calendar year. The dashed red line is the portfolio's own average year. A run of ordinary years beside one spectacular one should read as exactly that." Bar chart 300 high; legend: benchmark, Portfolio, "average year"; whole-percent ticks; dashed zero line |
| "Yearly Returns" | sub 'An investor lives through calendar years, not annualised averages, "did it beat the index this year" is the question actually asked of a portfolio.' Columns: Year | Portfolio | Benchmark | Difference (signed, 2 dp) | Multiplier ("x.xxx") | Won (centre, "+" or "-") |
| "Monthly Returns" | sub "A run of bad months is what makes people abandon a strategy, and an annualised number cannot show one." Heatmap: years down, months across headed J F M A M J J A S O N D; values "x.x" without % |
| "Weekly Returns" | sub "Select a year to see every week." Header "{n} weeks · week-ending return"; native year select; 80-wide chips with value "x.x" and date "D Mon"; empty "Not enough history for weekly returns." |
| Six stats | "Best Month", "Worst Month", "Avg Up Month", "Avg Down Month", "Win Months", "Win Quarters" |
| "Return Quantiles" | sub "How the spread narrows with holding period. The share of periods that ended down is the practical read." Columns: Period | n | Worst (rose) | 25% | Median | 75% | Best (emerald) | Ended down |

**Rolling Stats** (`:765-818`): "Rolling Sharpe ({window} sessions)" (window 126 when there are more than 200 sessions, `openalgo/services/portfolio_service.py:369`), sub "A flattering full-period Sharpe can hide one that has been deteriorating for a year.", chart 240 high; "Rolling Volatility", chart 240 high. Else: "Not enough history for a rolling window over this period."

**Compare** (`:820-925`): stats "Best Risk-Adjusted" (rule name, sub "highest Sharpe", good) and "Highest Return" (sub "often not the same thing"). Card "Rebalancing Comparison", sub "The same holdings under every rule. Trading more is not better - watch the cost drag column against what the extra trades bought." Columns: Rule | Total | CAGR | Sharpe | Max DD (rose) | Cost drag (amber, 3 dp) | Turnover (pct, 0 dp) | Rebalances. The best row is tinted with the word "best". Rules from the engine: Never, Yearly, Quarterly, Monthly, "Drift 5%". Card "Equity Curves", sub "On one axis, because the difference between two schedules is usually invisible in their headline returns.", chart 320 high, five series.

**Robustness** (`:927-1081`)

| Block | Text |
| --- | --- |
| Intro | 'A single backtest answers "what happened". These answer whether it would have held on windows you did not pick, and how much was luck.' |
| Stats | "Windows Positive" (sub "of {n} rolling windows"; good above 70%), "Median Window" (sub "{x}y windows"), "Best", "Worst" |
| "Walk-Forward Windows" | sub "The spread is the point, not the average. A strategy whose whole result came from one exceptional stretch looks very different here from one that worked repeatedly." Columns: Window ("17 Dec 2021 → 16 Dec 2022") | Return | CAGR | Max DD; max height 320 with a sticky header. Else the engine's note or "Not enough history for walk-forward." |
| "Monte Carlo, {n} paths" | sub "Block bootstrap, not independent days: drawing single days destroys volatility clustering and makes drawdowns look far milder than markets produce. Seeded, so the risk numbers do not change each time you look at them." Stats "Probability of Loss" (sub "of resampled paths ended down"), "Median CAGR" (sub "5th-95th: {a} to {b}"), "Worst Drawdown Seen" (sub "across all paths"). Table Outcome | 5% | 25% | Median | 75% | 95% with rows "Total return", "CAGR", "Max drawdown". Else "Not enough history for Monte Carlo." Paths default 1000 |

**Allocation** (`:1083-1155`): "Portfolio Allocation Over Time", sub "What you actually held, session by session. Bands widen as winners run and snap back on each rebalance. A portfolio left alone stops being the one you chose." Stacked area 320 high; side legend 160 wide listing average weights (caption "average weight") or the weights at the hovered date; y ticks 100% / 50% / 0%; start and end dates printed raw (ISO) under the axis. "Target versus Realised", sub "The average weight actually held differs from the target whenever the portfolio was allowed to drift." Columns: Symbol | Target | Average held | Final | Drift ("+x.xpp", amber above 5pp).

**Structure** (`:1157-1227`): stats "Effective Bets" (sub "from {n} holdings"), "Largest Cluster" (sub "moves as one position"; bad above 50%), "Funds vs Stocks" ("x% / y%", sub "inferred from the listing name"). "Co-movement Clusters", sub "Holdings correlated above {0.6} are grouped: they behave as one position, whatever their names or sectors say. A shock to any member hits the whole cluster." Each cluster: "Independent holding" or "Cluster {id}", its weight, a bar (emerald, amber when large), member chips. Note card: "Sector and market-cap breakdowns are not shown: OpenAlgo's symbol master carries no sector or market-cap field, and inventing one would be worse than omitting it. Co-movement clustering answers the same question from data that actually exists."

**Attribution** (`:1229-1356`): stats "Excess vs Benchmark" (sub "what has to be explained"), "Selection" (sub "were these the right things to own"), "Allocation" (sub "did the weighting help"), "Trading costs" (sub "net return versus gross"). "How it splits", sub "Selection is an equal-weighted basket of the same holdings against the benchmark: the picks, with sizing removed. Allocation is the realized gross portfolio against that basket. Trading costs bridge gross to net. Together they sum to the net excess." Rows Portfolio, Equal-weighted basket, Benchmark. "Contribution by Holding", sub "Each holding's share of the out- or under-performance, not its standalone result, the column sums to the excess." Columns: Symbol | Weight | Own return | vs benchmark (signed) | Contribution (signed). Method footnote. Else the engine's reason or "Attribution needs a benchmark."

**Crisis** (`:1358-1484`): stats "Average Return" (sub "across {n} periods"), "Hit Rate" (sub "beat the benchmark"), "Worst Crisis", "Best Period". Scope cards "Domestic events" and "Global shocks", each "hit rate {x}% over {n}". "Crisis Period Summary", sub "How the portfolio held up when it mattered, against the benchmark over the same window. Recoveries are included on purpose, a crashes-only view flatters anything defensive." CrisisChart: columns "Period", "When it ran", "Return over the window" (10px uppercase today); per row the label with amber "partial" (title "the backtest covers only part of this window"), "{start} → {end} · {span} · {n} sessions" (span "1 day", "{n} days", "{n} weeks", "{n} months", "{x.x} years"), a timeline band, diverging bars and "+x.x% vs +y.y%"; legend Global, Domestic, Portfolio, Benchmark. Table: Period (label and note) | Scope ("Domestic" or "Global", amber "partial") | Window ("{start} → {end}", "{n} days · {n} sessions") | Portfolio | Benchmark | Excess.

**Health** (`:1486-1560`): "Portfolio Health", sub "Every pillar shows the inputs it read, the formula it applied and the weight it carried, so you can disagree with the grade and see exactly where." Grade letter (text-5xl), "{score}/100", "{list} could not be measured and were left out rather than scored zero". Pillar boxes: label; "{x}/100 · {y}% of grade" or "not measured"; bar (emerald from 70, amber from 40, else rose); comment; "Formula: {text}"; inputs as mono JSON. Pillars and weights (`openalgo/portfolio/health.py`): Concentration 20%, True diversification 20%, Risk-adjusted efficiency 20%, Drawdown resilience 20%, Trend health 10%, Cost efficiency 10%. Grade A from 80, B from 65, C from 50, D from 35, else F.

No toasts. Nothing updates live. Loading: none (the page renders a stored result); Tearsheet shows "Building…".

### 2.4 Markets

Indian only (0.6). Money in INR with Indian grouping; crisis "Domestic events" means Indian events (scope `india` in `openalgo/portfolio/crisis.py`). No crypto board.

### 2.5 Today's layout and what is wrong for a trader

`container mx-auto space-y-4 p-4`; header row; shadcn `Tabs` with a 15-item `TabsList` that overflows the 1248 column and scrolls sideways with no cue (the docs screenshot cuts "Health" to "H"); each tab is a stack of full-width cards, stats in `grid-cols-2 md:grid-cols-4` cards 150 high.

- The headline numbers live only in the Overview tab; after switching to Drawdown or Compare the trader loses sight of the result they are judging.
- Eight stats take two rows of 150-high cards: at 900 high the first tab shows little else.
- Fifteen tabs with no overflow cue: Health and Crisis are invisible at 1440.
- Charts are fixed heights (240 to 340) inside full-width cards; side-by-side space is wasted, and tables that pair with a chart sit a screen below it.
- Many sub-lines are long paragraphs at 14px that push content down.

### 2.6 Proposed v3 layout

**Desktop (1200 x 824).**

- `PageHeader` (Ca2S) compact-height variant of default: title "Backtest Report", sub "17 Dec 2021 to 17 Dec 2026 · benchmark NIFTY", `actions` Button outline 32 "Tearsheet" and Button outline 32 "Back to Builder". No primary.
- Headline band: `StatStrip` (Ca30) size md, 8 items in one row (150 each), `divide="bottom"`, items exactly the Overview stats with their subs as captions; Total Return and Max Drawdown toned by sign; "INR" is not needed (all percentages). This band stays above the tabs on every tab (Q2: today it lives inside Overview only; moving it out removes it from the Overview body so nothing is shown twice).
- Data warning: `InlineAlert` (Ca14) tone warning, full width, under the strip. Tearsheet failure: `InlineAlert` tone loss in the same place.
- `Tabs` (Ca1J) size 36, 15 items, horizontally scrollable with a fade and a scroll button at each end when they overflow (they do at 1200; at 1384 with the rail collapsed they nearly fit). Accent underline on the current tab.
- Tab bodies tile `SectionPanel`s (Ca29) on hairlines, 16 padding:
  - Overview: "What the trading cost" as a `KeyValueList` (Ca27) density 36, values mono right, total row in 500 weight (left, 600) beside a panel holding the price-only footnote and, when present, the cost-drag reading (right). Sub-lines sit under panel titles at 12 text2, one or two lines.
  - Cumulative Returns: one panel, chart full width, 420 high (more than today, because it is alone).
  - Performance Stats: MetricGuide cards in a 5 x 2 grid of 232-wide cells on hairlines (drawn locally: gauge bar, stop labels, value, verdict Tag CaT), then the 20-row Metric | Value table as `DataTable` (Ca2Z) density 32 in two side-by-side halves of 10 rows (fits above the fold of the tab).
  - Itemised P&L: `DataTable` density 36 with columns as source; Net P&L `signed`; Weight → Final as text with the arrow; footer row with the totals the sub-line promises ("the column sums to the total").
  - Correlation: three-stat `StatStrip` above; heatmap drawn locally (cells 48 to 64 square, value mono 12 inside, row and column headers mono symbols) at the left; a short reading of the scale (loss to surface to info) as a legend bar with "-1", "0", "+1".
  - Drawdown: chart panel (left, flexible, 300 high) beside "Worst Episodes" `DataTable` (right, 440).
  - Returns: EOY chart (left, flexible) beside "Yearly Returns" table (right, 520); then Monthly heatmap (left) beside Weekly (right); six-stat `StatStrip`; "Return Quantiles" `DataTable`.
  - Rolling Stats: two chart panels side by side.
  - Compare: two-stat strip; "Rebalancing Comparison" `DataTable` with the best row tinted accentSoft and a "best" Tag (accent); "Equity Curves" chart below with direct labels at the line ends and a legend.
  - Robustness: four-stat strip; "Walk-Forward Windows" table (left) beside "Monte Carlo" stats and table (right).
  - Allocation: stacked area (flexible) with its 160 legend inside the panel; "Target versus Realised" `DataTable` beside or below; Drift warning cells in warning.
  - Structure: three-stat strip; clusters as rows on hairlines (title, weight mono, `Progress` Ca11, member Tags); the sector note as `InlineAlert` tone neutral.
  - Attribution: four-stat strip; "How it splits" `KeyValueList` (left) beside "Contribution by Holding" `DataTable` (right); method footnote 12 text3.
  - Crisis: four-stat strip; two scope cells ("Domestic events", "Global shocks") as a two-item strip; CrisisChart drawn locally full width (rows 44); the summary `DataTable` below.
  - Health: grade block (left, 280: grade letter 30 / 600 mono, "65/100", unmeasured note) beside the pillar list (right): one row per pillar with label, "x/100 · y% of grade", `Progress`, comment, "Formula: ..." in 12 text2 and the inputs in a mono 12 block on raised ground.
- Charts: draw locally in the ChartCanvas grammar (grid, axis text in the system sans 12, crosshair, legend row). `ChartCanvas` (Ca1) is built for price charts (candles, price scale, position pill) and its labels assume a price; percentage and rupee-value axes with several named series are clearer drawn as a local `ResultChart` group reused on both results pages.

**Tablet landscape (968).** Same header (compact, 48), `StatStrip` as 2 rows of 4, Tabs scroll. Side-by-side pairs keep side by side down to 968 where both halves stay above 420; otherwise stack (Returns, Robustness stack).

**Tablet portrait (712).** Strip 2 x 4; every tab body is one column.

**Phone (390).** Compact header: title, sub on two lines; actions as Button outline 44 "Tearsheet" and "Back to Builder" in one row under the sub. Stats as a 2 x 4 grid of `Stat` (Ca26) size md, 64 high each. The 15 tabs become a `SelectTrigger` (Ca1G) 44 high showing the current tab name, opening a `Menu` (Ca1H) of the 15 names (no new words). Tables wider than 390 scroll sideways inside their panel with the first column pinned (Symbol, Rule, Period, Year); the 20-row metric table is one column. Heatmaps: monthly at 26-wide cells (12 months fit in 390), correlation 5 x 5 at 56 cells.

### 2.7 Sample data (5-holding basket from 1.7, Quarterly, 17 Dec 2021 to 17 Dec 2026, benchmark NIFTY, initial capital 1,00,000)

Header sub: "17 Dec 2021 to 17 Dec 2026 · benchmark NIFTY".

Headline strip: Total Return +78.40% ("1,239 sessions"); CAGR +12.27% ("benchmark 9.85%"); Max Drawdown -14.62%; Effective Holdings 3.9 ("of 5 names"); Sharpe 1.08; Sortino 1.52; Up / Down Capture 0.82 / 0.61 ("of the benchmark's moves"); Cost Drag 0.26% ("20 rebalances").

What the trading cost (INR): Brokerage 0; STT 235; Exchange txn charge 7; GST 1; SEBI charges 0; Stamp duty 18; Slippage 0; Total tax and charges 261; Return given up (168.0% turnover) 0.26%.

Itemised P&L (INR; contributions sum to the total return):

| Symbol | Invested | Net P&L | Costs | Own Return | Contribution | Weight → Final |
| --- | --- | --- | --- | --- | --- | --- |
| NIFTYBEES | 40,000 | +24,100 | 96 | +60.4% | +24.10% | 40.0% → 39.6% |
| GOLDBEES | 20,000 | +33,400 | 58 | +151.2% | +33.40% | 20.0% → 21.2% |
| RELIANCE | 15,000 | +7,300 | 41 | +47.9% | +7.30% | 15.0% → 14.5% |
| HDFCBANK | 15,000 | +9,800 | 39 | +63.5% | +9.80% | 15.0% → 14.6% |
| INFY | 10,000 | +3,800 | 27 | +35.6% | +3.80% | 10.0% → 10.1% |

Correlation: Average Correlation 0.30 ("between holdings"); Diversification Ratio 1.38; Largest Weight 40.0% ("HHI 0.255"). Pairs: NIFTYBEES with GOLDBEES -0.04, RELIANCE 0.71, HDFCBANK 0.74, INFY 0.62; GOLDBEES with RELIANCE -0.03, HDFCBANK -0.06, INFY 0.02; RELIANCE with HDFCBANK 0.41, INFY 0.33; HDFCBANK with INFY 0.30.

Worst Episodes: 27 Sep 2024, 4 Mar 2025, 26 Jun 2025, 272, -14.62%; 17 Jan 2022, 17 Jun 2022, 16 Sep 2022, 242, -11.08%; 15 Sep 2023, 26 Oct 2023, 8 Dec 2023, 84, -4.31%.

Yearly Returns:

| Year | Portfolio | Benchmark | Difference | Multiplier | Won |
| --- | --- | --- | --- | --- | --- |
| 2021 | +0.40% | +0.20% | +0.20 | 1.002 | + |
| 2022 | +4.10% | +4.30% | -0.20 | 0.998 | - |
| 2023 | +17.90% | +20.00% | -2.10 | 0.983 | - |
| 2024 | +16.20% | +8.80% | +7.40 | 1.068 | + |
| 2025 | +11.40% | +10.50% | +0.90 | 1.008 | + |
| 2026 | +12.30% | +6.40% | +5.90 | 1.055 | + |

Monthly 2026 row (signed in v3, no % in cells): -1.8, +2.4, +3.9, +1.2, +0.6, +2.3, -0.7, -1.1, +2.2, +1.6, +0.9, +0.4. Six stats: Best Month +6.80%, Worst Month -5.90%, Avg Up Month +2.30%, Avg Down Month -1.70%, Win Months 63%, Win Quarters 75%.

Return Quantiles: Daily 1,239 -3.12% -0.38% +0.07% +0.52% +2.96% 46%; Weekly 260 -5.41% -0.79% +0.29% +1.41% +4.88% 41%; Monthly 60 -5.90% -0.60% +1.10% +2.40% +6.80% 37%; Quarterly 20 -6.20% +0.90% +2.80% +4.90% +9.10% 25%; Yearly 6 +0.40% +4.10% +12.30% +16.20% +17.90% 0%.

Rolling: "Rolling Sharpe (126 sessions)".

Compare: Best Risk-Adjusted "Quarterly" ("highest Sharpe"); Highest Return "Never" ("often not the same thing").

| Rule | Total | CAGR | Sharpe | Max DD | Cost drag | Turnover | Rebalances |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Never | +81.20% | +12.63% | 1.01 | -15.80% | 0.040% | 100% | 0 |
| Yearly | +79.10% | +12.36% | 1.05 | -15.10% | 0.110% | 124% | 5 |
| Quarterly (best) | +78.40% | +12.27% | 1.08 | -14.62% | 0.260% | 168% | 20 |
| Monthly | +76.90% | +12.08% | 1.06 | -14.70% | 0.610% | 262% | 60 |
| Drift 5% | +79.60% | +12.42% | 1.07 | -14.90% | 0.090% | 118% | 4 |

Robustness: Windows Positive 86% ("of 49 rolling windows"); Median Window +13.1% ("1y windows"); Best +31.4%; Worst -6.8%. Monte Carlo, 1000 paths: Probability of Loss 3.1%; Median CAGR +11.9% ("5th-95th: 4.2% to 19.6%"); Worst Drawdown Seen -38.4%. Table: Total return +22.8% / +54.1% / +75.6% / +99.0% / +145.2%; CAGR +4.2% / +9.0% / +11.9% / +14.8% / +19.6%; Max drawdown -27.9% / -19.8% / -15.3% / -12.1% / -8.6%.

Target versus Realised: NIFTYBEES 40.0% 39.7% 39.6% -0.3pp; GOLDBEES 20.0% 20.9% 21.2% +0.9pp; RELIANCE 15.0% 14.6% 14.5% -0.4pp; HDFCBANK 15.0% 14.8% 14.6% -0.2pp; INFY 10.0% 10.0% 10.1% +0.0pp. For the amber drift state, draw the Never variant with GOLDBEES drift +6.4pp.

Structure: Effective Bets 2 ("from 5 holdings"); Largest Cluster 80.0% ("moves as one position", bad); Funds vs Stocks 60% / 40%. Clusters: "Cluster 1" 80.0% NIFTYBEES, RELIANCE, HDFCBANK, INFY; "Independent holding" 20.0% GOLDBEES.

Attribution: Excess vs Benchmark +18.40%; Selection +12.10%; Allocation +6.56%; Trading costs -0.26%. How it splits: Portfolio +78.40%, Equal-weighted basket +72.10%, Benchmark +60.00%. Contribution by Holding (sums to +18.40%): NIFTYBEES 40.0% +60.4% +0.4% +0.20%; GOLDBEES 20.0% +151.2% +91.2% +20.60%; RELIANCE 15.0% +47.9% -12.1% -1.50%; HDFCBANK 15.0% +63.5% +3.5% +0.80%; INFY 10.0% +35.6% -24.4% -1.70%.

Crisis (periods inside the window, from `openalgo/portfolio/crisis.py`): Average Return -1.9% ("across 5 periods"); Hit Rate 80% ("beat the benchmark"); Worst Crisis -6.1% (2022 Rate Shock); Best Period +2.5% (2025 Tariff Shock). Domestic events: hit rate 100% over 2; Global shocks: hit rate 67% over 3.

| Period | Scope | Window | Portfolio | Benchmark | Excess |
| --- | --- | --- | --- | --- | --- |
| 2022 Rate Shock, "Global tightening and the Ukraine invasion" | Global | 17 Jan 2022 → 17 Jun 2022, 151 days · 105 sessions | -6.1% | -14.9% | +8.8% |
| 2024 Election Shock, "Counting-day reversal on an unexpected margin" | Domestic | 3 Jun 2024 → 5 Jun 2024, 2 days · 3 sessions | -2.4% | -2.6% | +0.2% |
| Japan Carry Unwind, "Yen surge forced a global deleveraging" | Global | 31 Jul 2024 → 7 Aug 2024, 7 days · 6 sessions | +1.2% | -1.5% | +2.7% |
| Oct 2024 FII Selloff, "Sustained foreign outflows" | Domestic | 27 Sep 2024 → 21 Nov 2024, 55 days · 38 sessions | -4.7% | -9.6% | +4.9% |
| 2025 Tariff Shock, "Global tariff escalation" | Global | 2 Apr 2025 → 30 Apr 2025, 28 days · 18 sessions | +2.5% | +3.1% | -0.6% |

Health: grade B, "65/100" (scores follow the engine's scales from the figures above). Pillars: Concentration 26/100 · 20% of grade, "5 holdings, behaving like 3.9 independent bets", "Formula: effective holdings = 1 / HHI, scaled linearly from 1 (all in one name) to 12"; True diversification 67/100 · 20% of grade, "holdings move independently enough to diversify", "Formula: mean pairwise correlation, scaled from 0.9 (moves as one) to 0.0 (unrelated); lower is better"; Risk-adjusted efficiency 54/100 · 20% of grade, "modest reward for the risk taken", "Formula: Sharpe ratio scaled from 0.0 to 2.0"; Drawdown resilience 88/100 · 20% of grade, "falls have stayed within normal bounds", "Formula: worst peak-to-trough fall, scaled from -50% to -10%"; Trend health 85/100 · 10% of grade, "most of the book is trending up", "Formula: portfolio weight trading above its 200-session simple moving average, as a share of the weight that could be measured"; Cost efficiency 95/100 · 10% of grade, "trading costs are not material", "Formula: return given up to trading costs, scaled from 5% to 0%; lower is better". Bars: Concentration loss; True diversification and Risk-adjusted efficiency warning; the rest profit. Copy any comment not quoted here from `openalgo/portfolio/health.py`.

Empty state board: "No backtest result to show. Run a backtest first." with "Go to Portfolio Backtester".

---

## 3. /sip-backtester (`pages/SipBacktester.tsx`)

### 3.1 Who comes here and what for

A salaried investor (or a trader advising one) who invests a fixed amount every month and wants to know what that plan would really have returned in one stock or ETF, measured with XIRR, and whether the date, the frequency or a crash at the start would have mattered (`lib/tools.ts:38-42`; docs `new-features/portfolio-analytics.md`). They set a symbol, an amount and a schedule, and press one button.

### 3.2 Priority

| Device | Above the fold | Lower, or behind a disclosure |
| --- | --- | --- |
| Desktop 1200 x 824 | Symbol, Exchange, Amount per installment and the yearly outlay; SIP Schedule (frequency, SIP date, step-up); Analysis Period; Benchmark; Data source and its helper; "Run SIP Backtest"; Transaction costs | Error box |
| Tablet 968 x 692 | Symbol, Exchange, Amount; Schedule; Period; the primary | Benchmark, Data source; Transaction costs below |
| Phone 390 x 644 | Symbol, Exchange, Amount and yearly outlay; frequency; sticky "Run SIP Backtest" | SIP date, Step-up, Period, Benchmark, Data source; Transaction costs collapsed |

### 3.3 Inventory

**Header** (`:146-154`): title "SIP Backtester" (`:148`); sub "What a systematic investment plan would actually have returned. Measured with XIRR, because money paid in month 60 has not compounded for five years — a single CAGR would overstate it." (`:149-153`; punctuation change in 0.5). No header actions.

**Row 1** (`:157`, `md:grid-cols-3`)

| Card | Field | Type | Options and default | Helper |
| --- | --- | --- | --- | --- |
| "Benchmark" (`:160`) | (no label) | Select | "None" (`:168`) and the broker's indices as on the Portfolio Backtester; default NIFTY; sent as `NSE_INDEX` whatever is picked | "The same schedule is run into the index, so it is SIP against SIP — not SIP against an index CAGR." (`:180-181`) |
| "SIP Schedule" (`:188`) | (frequency, no label) | Select | "Weekly" / "52x per year", "Fortnightly" / "26x per year", "Monthly" / "12x per year", "Quarterly" / "4x per year" (`:33-38`); default Monthly | |
| | "SIP date" (`:205`) | number 1 to 28 (`:208-210`), disabled unless Monthly or Quarterly | 1 | "Days 1–28 only; later dates do not exist in every month." when it applies, else "SIP date does not apply to this frequency." (`:227-229`) |
| | "Step-up %/yr" (`:216`) | number 0 to 100 (`:219-220`) | 0 | |
| "Analysis Period" (`:236`) | "Start" (`:241`), "End" (`:249`) | dates | today minus 5 years, today | "The first installment lands on the start date, or the next trading session after it." (`:254`) |

**Row 2** (`:261-262`, `lg:grid-cols-4`, card spans 3): card "Systematic Investment Plan" (`:264`), description "NSE and BSE cash equity and ETFs." (`:265`)

| Field | Type | Default |
| --- | --- | --- |
| "Symbol" (`:270`) | SymbolSearchInput, w-56 | ICICIBANK |
| "Exchange" (`:279`) | Select NSE / BSE, w-28 | NSE |
| "Amount per installment (₹)" (`:291`) | number, min 1, w-40 | 10000 |
| Outlay line (`:301`) | "about ₹{amount x per year} a year", updates as amount or frequency change | "about ₹1,20,000 a year" |
| "Data source" (`:307`) | Select w-40: "Historify (local)", "Broker API" (`:313-314`) | Broker API |
| Primary (`:319-321`) | "Run SIP Backtest", busy "Running…", disabled while busy | |
| Helper (`:325-327`) | Broker API: "Broker history is adjusted for corporate actions and needs an active session."; Historify: "Historify works without a broker login, so backtesting at the weekend is fine." | |

Transaction costs: the shared block from 1.3 (`:333-338`), same defaults; its help line still says "at each rebalance" here (source wording, keep).

**Errors** (`:341-345`, destructive box under everything): "No API key found. Generate one on the API Key page." (`:87`); "Pick a symbol to invest in." (`:91`); fallback "backtest failed"; server "SIP backtest failed.", "amount must be a positive number", "exchange must be one of NSE, BSE for a SIP", the broker-session and history messages from 1.3.

No toasts, nothing live; success navigates to `/sip-backtester/results`.

### 3.4 Markets

Indian only (0.6). "SIP", "installment", "XIRR" and "step-up" are Indian retail investing words and correct for NSE and BSE instruments. No crypto board.

### 3.5 Today's layout and what is wrong for a trader

Same skeleton as 1.5: three small cards, then the plan card (span 3) beside Transaction costs (span 1), then the error at the bottom. The thing the trader came to set (symbol and amount) is in the second row; the primary sits under the plan fields and below the fold on a phone; Benchmark gets a whole card for one select.

### 3.6 Proposed v3 layout

Same three-column frame as 1.6, so the two builders read as one family.

- `PageHeader` (Ca2S): title "SIP Backtester", sub as source (after 0.5), `actions` Button primary 32 "Run SIP Backtest" (loading "Running…"). One primary.
- Centre column (flexible) first in reading order: `SectionPanel` "Systematic Investment Plan", meta "NSE and BSE cash equity and ETFs."; Field "Symbol" (search Input with the dropdown Popover), Field "Exchange" (Segmented NSE | BSE), Field "Amount per installment (₹)" (Input number mono, right aligned) with the outlay line as the Field hint ("about ₹1,20,000 a year", figure mono); then `SectionPanel` "SIP Schedule": frequency as `Segmented` (Ca1I) Weekly | Fortnightly | Monthly | Quarterly with the "52x per year" notes as a 12 text3 line under the control (or keep SelectTrigger; Segmented shows all four at once and they fit in 560); "SIP date" (Input number, disabled look when it does not apply) and "Step-up %/yr" (Input number, suffix "%") side by side, helper under them.
- Left column 320: "Analysis Period" (Start, End, helper), "Benchmark" (SelectTrigger, helper), "Data source" (SelectTrigger, the source-dependent helper).
- Right column 320: "Transaction costs" (the local block from 1.6).
- Error: `InlineAlert` tone loss under the header.

**Tablet landscape.** Compact header with the primary; left 320 holds Plan and Schedule, right holds Period, Benchmark, Data source, then Transaction costs. Portrait: one column in the phone order.

**Phone.** Order: Systematic Investment Plan (Symbol 44, Exchange Segmented 44 and Amount 44 on one row, outlay line), SIP Schedule (frequency SelectTrigger 44; SIP date and Step-up on one row), Analysis Period, Benchmark, Data source; Transaction costs collapsed. Sticky action bar: "about ₹1,20,000 a year" at the left (12 text2), Button primary 44 "Run SIP Backtest" at the right.

### 3.7 Sample data

Source defaults: ICICIBANK, NSE, Amount 10000 ("about ₹1,20,000 a year"), Monthly, SIP date 1, Step-up 0, Benchmark NIFTY NSE, Start 17 Dec 2021, End 17 Dec 2026, Broker API with its helper. Weekly state: SIP date disabled with "SIP date does not apply to this frequency."; outlay "about ₹5,20,000 a year". Error state: "Pick a symbol to invest in."

---

## 4. /sip-backtester/results (`pages/SipBacktesterResults.tsx`)

### 4.1 Who comes here and what for

The SIP investor reading the answer: one sentence first ("You invested ... It became ..."), then XIRR against the benchmark SIP, then the doubts a plan holder actually has: would starting in a crash have ruined it, did the start month or the date matter, would a lumpsum or another frequency have done better, what did charges cost.

### 4.2 Priority

| Device | Above the fold | Lower, or behind a tab |
| --- | --- | --- |
| Desktop 1200 x 824 | Symbol and plan line; Change; the sentence and its two follow-ups; the nine stats; tab strip; top of the Value chart | Year by year, Month by month, other tabs |
| Tablet 968 x 692 | Header, sentence, stats in 2 rows, tabs | Charts and tables |
| Phone 390 x 644 | Header, the sentence, XIRR, Invested, Current value, Gain | The other five stats, tabs (as a select), everything else |

### 4.3 Inventory

**Formatters** (`:24-41`): `inr` = `₹` + Indian grouping, 0 dp by default, `—` when missing; `pct` 2 dp; `signedPct` with "+"; `sessionsToText`: "{n} sessions" under 21, "{n} month(s)", "{x.x} years".

**Empty state** (`:102-110`): title "SIP Backtester", text "No result to show. Run a backtest first.", Button "Set up a SIP".

**Header** (`:119-135`): title "{SYMBOL} {EXCHANGE}" with the exchange muted; sub "{₹amount} {frequency} from {start} to {end}{ · n% annual step-up when set} · {Historify | Broker API}" (`:124-130`); Button outline "Change" with a left arrow (`:132-134`).

**Sentence card** (`:139-176`, 18px)

- "You invested {₹invested} across {n} installments. It became {₹value} — {x.xx}× your money. That is {+a%} on the capital you put in, an XIRR of {b%} a year, over {c.c} years." Value in emerald or rose.
- When averaging helped (`:161-167`): "Buying a fixed amount each time got your shares {x.xx}% cheaper than the average price over the same dates — {₹a.aa} against {₹b.bb}."
- When it was ever under water (`:169-175`): "Along the way it was worth less than you had put in for {x}% of the time, the longest stretch running {duration}, at worst {y}% below cost."

**Nine stats** (`:183-221`; grid 2 columns, 4 from md, 9 from lg)

| Label | Value | Sub |
| --- | --- | --- |
| "XIRR" | pct, good or bad by sign | "annualised, cash-flow aware" |
| "Invested" | inr | |
| "Current value" | inr | |
| "Gain" | inr, toned | "value minus invested" |
| "Absolute return" | signedPct | "on total capital invested" |
| "Shares held" | units | "avg {₹x.xx}" |
| "Uninvested cash" | inr 2 dp | "whole shares leave a remainder" |
| "Max drawdown" | pct, bad | "recovered in {duration}" or "not recovered" |
| "Charges" | inr | "brokerage across all installments" |

**Data warning** (`:225-229`, amber): "Check this data." then the engine's warnings.

**Tabs** (`:232-255`, hand-made underline buttons): "Overview", "Starting in a crisis", "Comparisons", "Detail".

**Overview** (`:258-333`)

- "Value against what you put in" (`:262`): line chart 340 high, series Value, Invested, "{bench} SIP"; note "The grey line is money paid in. Wherever green sits below it, the holding was worth less than its cost."
- "Year by year" (`:276`): Year | Invested | Value | Gain (right aligned).
- "Month by month" (`:313`): heatmap as on the Backtest Report; note "Market movement only — the installment paid in that month is subtracted, so this is not just a picture of your deposits." (`:322`).

**Starting in a crisis** (`:335-525`)

- "Would starting in a crash have ruined it?" (`:337`): "Across {n} crises your data covers, beginning the SIP as the crash started beat waiting for it to end in {k} of them, by a median of {+x%} XIRR." Table: Crisis (label, then "{start} to {end}" at 11px) | Market (signed 1 dp, rose when negative) | Started into it (XIRR, value under) | Waited for the end (XIRR, value under) | Difference (signed, emerald when starting early won). Note (`:414-419`): "Both columns run the same installment to the same end date, so only the start moves. A SIP begun into a falling market spends the decline buying cheap units; one begun after the recovery pays post-rebound prices from its first installment. That is the opposite of the lumpsum intuition, which is exactly why it is worth measuring rather than assuming. Crises your price history does not fully cover are left out rather than reported from partial data."
- "Would it have mattered when you started?" (`:428`): heatmap, rows "Dec 2021" style start months, columns "1Y", "3Y", "5Y"; note "XIRR for a SIP begun in each month and held for each period. Columns that flatten out to the right mean the start date stopped mattering once the horizon was long enough."
- "Every window in history, not just this one" (`:448-450`): Holding period ("1 year", "3 years") | Windows | Worst | Median | Best | Profitable; note "A single headline XIRR is one draw from this distribution. The gap between worst and best is what starting at a different time would have cost or gained you." Holding periods from 1, 3, 5, 7, 10 years as history allows (`openalgo/sip/analytics.py:26`).
- "Which date of the month?" (`:494`): chips 64 wide, day over XIRR (1 dp), best outlined emerald; "Best was the {d}th, worst the {d}th — a spread of {x%}. Usually small enough that picking a date you will not miss matters more than picking the best one." (`:516-519`).

**Comparisons** (`:528-665`)

- "SIP against a lumpsum" (`:533`): stats "SIP value", "Lumpsum value", "Difference" (absolute, sub "SIP ahead" or "lumpsum ahead", toned), "Lumpsum XIRR"; note "The same total money put in on {entry date, raw ISO today} at {₹price}. In a market that rose steadily, lumpsum usually wins — money in earlier compounds longer. Shown either way rather than only when it flatters the SIP."
- "Would a different frequency have helped?" (`:559`): Frequency (capitalised) | Per installment | Count | Invested | Value | XIRR; the plan's own row muted ground and 500 weight; note "Amounts are scaled so each frequency invests about the same per year — otherwise a weekly SIP simply invests four times as much and "wins" for a reason that has nothing to do with frequency."
- "What the charges cost you" (`:603`): stats "Total charges", "Per installment" (2 dp), "Drag" (sub "of everything paid in"), "Model" (value the exchange, sub the model name with the underscore replaced, "indian equity"); chips for each non-zero charge, key with underscores replaced ("stt", "exchange txn", "stamp duty", "gst", "sebi") and amount 2 dp; note "Charged on every installment, so they scale with how often you invest. They reduce the units bought rather than appearing as a separate deduction — which is why a higher-frequency SIP can cost more for the same yearly outlay."
- "Against a SIP into {bench}" (`:642-644`): stats "{SYMBOL} XIRR", "{bench} XIRR", "Excess" (signed, toned), "{bench} value".

**Detail** (`:667-705`): "Every installment" (`:671`): # | Scheduled | Executed (amber when rolled forward) | Amount; note "Highlighted dates rolled forward because the scheduled day was a holiday or a weekend, which is what a broker actually does."

No toasts, nothing live, no loading (stored result).

### 4.4 Markets

Indian only (0.6). Money INR, Indian grouping. Crises are Indian and global events from the same list as 2.

### 4.5 Today's layout and what is wrong for a trader

`container mx-auto space-y-4 p-4`; header; the sentence card; a nine-stat card that is 2 columns on a phone (five rows of stats before anything else); hand-made tabs that do not look like the Backtest Report's tabs; charts and tables stacked in cards. Text at 11px in sub-lines and chips. The plan line and the sentence repeat the same figures the stats show, which is fine for reading, but the stats then cost a full screen on a phone.

### 4.6 Proposed v3 layout

**Desktop.**

- `PageHeader` (Ca2S): title "ICICIBANK" with "NSE" in text3 (drawn as a mono symbol plus a neutral exchange Tag), sub the plan line, `actions` Button outline 32 "Change" with the arrow-left icon. No primary.
- Sentence band: a full-width panel, 18 / 400 Mona Sans with figures in Geist Mono 500 (value in profit or loss), the two follow-up sentences at 14 text2 under it. Keep the ₹ in these sentences (they are prose).
- `StatStrip` (Ca30) size md, 9 items in one row (133 each), subs as captions; one "INR" micro caption for the strip rather than one per money item (Q1).
- Warning: `InlineAlert` tone warning, title "Check this data.".
- `Tabs` (Ca1J) size 36: Overview, Starting in a crisis, Comparisons, Detail (same component as the Backtest Report).
- Overview: "Value against what you put in" chart panel full width 360 high, legend Value, Invested, "{bench} SIP", note under it; then "Year by year" `DataTable` (left, 480) beside "Month by month" heatmap (right).
- Starting in a crisis: crisis table panel (left, flexible) beside "Which date of the month?" chips (right, 360, 4 rows of 7 chips at 48 wide); "Would it have mattered when you started?" heatmap (left) beside "Every window in history" `DataTable` (right).
- Comparisons: "SIP against a lumpsum" 4-stat strip and note; "Against a SIP into NIFTY" 4-stat strip; "Would a different frequency have helped?" `DataTable` with the plan's row in accentSoft; "What the charges cost you" stats plus breakdown Tags (neutral, label text2, amount mono).
- Detail: `DataTable` density 32, rolled-forward Executed cells in warning with a warning Tag "rolled forward" is new copy; use the warning tone on the date alone, as the source does, and keep the note.

**Tablet.** Stats 2 rows (5 and 4). Pairs stack below 968 where a half would fall under 420.

**Phone.** Header with "Change" as Button outline 44. Sentence band 16 / 400 (largest that fits), follow-ups 14. Stats: 2-column grid of `Stat` size md (XIRR, Invested, Current value, Gain first). Tabs: four fit as `Tabs` 44 high scrolling, or `Segmented` stretch with four short labels; "Starting in a crisis" is long, so scrollable `Tabs`. Tables scroll sideways with the first column pinned.

### 4.7 Sample data (ICICIBANK NSE, ₹10,000 monthly on the 1st, 17 Dec 2021 to 17 Dec 2026, Broker API, benchmark NIFTY)

Header: "ICICIBANK NSE"; sub "₹10,000 monthly from 3 Jan 2022 to 17 Dec 2026 · Broker API" (the first installment rolled from Saturday 1 Jan 2022 to Monday 3 Jan; no step-up so no step-up part).

Sentence: "You invested ₹6,00,000 across 60 installments. It became ₹8,46,300: 1.41× your money. That is +41.05% on the capital you put in, an XIRR of 13.62% a year, over 5.0 years." "Buying a fixed amount each time got your shares 2.41% cheaper than the average price over the same dates: ₹973.95 against ₹998.00." "Along the way it was worth less than you had put in for 6% of the time, the longest stretch running 3 months, at worst 4.80% below cost."

Stats (INR): XIRR 13.62%; Invested 6,00,000; Current value 8,46,300; Gain +2,46,300; Absolute return +41.05%; Shares held 611 ("avg ₹973.95"); Uninvested cash 4,220.00; Max drawdown -16.90% ("recovered in 5 months"); Charges 712. (611 shares at 1,378.20 is 8,42,080.20, plus 4,220 cash.)

Year by year: 2022 1,20,000 1,31,900 +11,900; 2023 2,40,000 2,84,600 +44,600; 2024 3,60,000 4,52,300 +92,300; 2025 4,80,000 6,31,800 +1,51,800; 2026 6,00,000 8,46,300 +2,46,300.

Starting in a crisis: "Across 5 crises your data covers, beginning the SIP as the crash started beat waiting for it to end in 4 of them, by a median of +0.30% XIRR." Rows: 2022 Rate Shock (17 Jan 2022 to 17 Jun 2022), market -14.9%, started 14.10% (8,71,200), waited 12.20% (8,33,400), +1.90%; 2024 Election Shock (3 Jun 2024 to 5 Jun 2024), -2.6%, 12.40% (3,58,200), 12.10% (3,57,100), +0.30%; Japan Carry Unwind (31 Jul 2024 to 7 Aug 2024), -1.5%, 11.80% (3,26,900), 11.60% (3,26,300), +0.20%; Oct 2024 FII Selloff (27 Sep 2024 to 21 Nov 2024), -9.6%, 9.40% (3,05,100), 7.70% (2,99,600), +1.70%; 2025 Tariff Shock (2 Apr 2025 to 30 Apr 2025), +3.1%, 10.10% (2,41,800), 10.60% (2,42,300), -0.50%. Start-date heatmap rows Dec 2021 to Dec 2025 with columns 1Y, 3Y, 5Y (5Y only for Dec 2021). Every window: 1 year, 48 windows, -8.40%, 14.90%, 41.20%, 81%; 3 years, 24 windows, 8.10%, 15.20%, 22.60%, 100%. Date of month: best the 9th (13.94%), worst the 26th (13.31%); "Best was the 9th, worst the 26th: a spread of 0.63%."

Comparisons: SIP value 8,46,300; Lumpsum value 10,12,500; Difference 1,66,200 ("lumpsum ahead", loss tone); Lumpsum XIRR 11.06%; note "The same total money put in on 3 Jan 2022 at ₹816.65." Frequency: Weekly 2,308 260 6,00,080 8,47,900 13.68%; Fortnightly 4,615 130 5,99,950 8,47,100 13.65%; Monthly 10,000 60 6,00,000 8,46,300 13.62% (plan row); Quarterly 30,000 20 6,00,000 8,41,600 13.47%. Charges: Total charges 712; Per installment 11.87; Drag 0.12%; Model "NSE" ("indian equity"); chips stt 600.00, exchange txn 18.40, stamp duty 90.00, gst 3.40, sebi 0.60. Against a SIP into NIFTY: ICICIBANK XIRR 13.62%, NIFTY XIRR 10.84%, Excess +2.78%, NIFTY value 7,97,400.

Detail (first rows): 1, 1 Jan 2022, 3 Jan 2022 (warning), 10,000; 2, 1 Feb 2022, 1 Feb 2022, 10,000; 3, 1 Mar 2022, 2 Mar 2022 (warning, exchange holiday), 10,000; 4, 1 Apr 2022, 1 Apr 2022, 10,000; 5, 1 May 2022, 2 May 2022 (warning, Sunday), 10,000; last row 60, 1 Dec 2026, 1 Dec 2026, 10,000.

Empty state board: "SIP Backtester", "No result to show. Run a backtest first.", "Set up a SIP".

---

## 5. /portfolio-analyzer (`pages/PortfolioAnalyzer.tsx`)

### 5.1 Who comes here and what for

An investor with a delivery portfolio at the broker who wants an honest grade of what they actually hold: how concentrated it is, which names move as one, how deep it could fall and how today's weights would have done in past crises (`lib/tools.ts:45-50`; sub-line `:115-118`). It is a check-up, run occasionally, often after a few buys. It reads the live account's holdings through the broker session; the history can come from Historify (the default here) or the broker.

### 5.2 Priority

| Device | Above the fold | Lower |
| --- | --- | --- |
| Desktop 1200 x 824 | Lookback, Data source, "Analyse Holdings"; Worth Today, Invested, Total P&L, Health, Effective Bets; the risk five (CAGR, Volatility, Sharpe, Max Drawdown, Value at Risk); the holdings table with weights; the no-cost-basis and not-analysed notes when present | Asset Returns, Correlation, Health Breakdown, crises, basis line, the history error |
| Tablet 968 x 692 | Controls and primary; the ten stats in two strips; top of the holdings table | The rest |
| Phone 390 x 644 | Controls (one row) and the primary; Worth Today, Total P&L, Health, Effective Bets | Invested and risk stats, holdings list, the rest |

### 5.3 Inventory

**Formatters** (`:17-21`): `inr` = `₹` + Indian grouping, 2 dp (signed only by a minus); `pct` and `num` 2 dp, `-` when missing.

**Header and controls** (`:112-146`)

| Element | Detail |
| --- | --- |
| Title | "Portfolio Analyzer" (`:114`) |
| Sub | "Your live holdings, graded: concentration, co-movement, drawdown resilience and how they behaved in past crises." (`:115-118`) |
| "Lookback (days)" (`:122`) | number Input w-28, default 365, no min or max |
| "Data source" (`:131`) | Select w-40: "Historify (local)" (default), "Broker API" (`:137-138`) |
| Primary (`:142-144`) | "Analyse Holdings", busy "Analysing…", disabled while busy |

Benchmark is fixed to NIFTY (not shown on the page).

**Before a run:** nothing below the header. There is no empty state (Q7).

**Errors** (`:148-152`, error card): "No API key found. Generate one on the API Key page."; fallback "analysis failed"; server "No broker session. Log in to your broker to analyse live holdings.", "Analysis failed.", "no holdings with a usable quantity and price" (`openalgo/services/portfolio_service.py:818`).

**Account stats** (`:156-192`, `md:grid-cols-5`)

| Label | Value | Sub |
| --- | --- | --- |
| "Worth Today" | inr | "{n} holdings" |
| "Invested" | inr or "-" | "broker reports no average price" when "-" |
| "Total P&L" | inr, good or bad | "percent needs a cost basis" or "{x.xx}%" (unsigned) |
| "Health" | "{score}/100 ({grade})" or "-" | "{n} pillars, formulas shown" |
| "Effective Bets" | integer (count of co-movement clusters) or "-" | "from {n} names" |

**Notes** (amber-bordered cards)

- "No cost basis: your broker returns holdings without an average price, so invested value and return percentages cannot be computed. Everything that depends on current value, weights, concentration, co-movement, health and risk, is unaffected, and the P&L shown is the broker's own figure." (`:194-205`)
- "Not analysed: {symbols}, held on an exchange this tool does not price. They are listed below but excluded from the figures above." (`:207-215`)

**"Holdings"** (`:217-286`): columns Symbol (symbol, then "{exchange} · {product}" under it) | Weight (amber chip above 30%, `:250`) | Qty | Avg ("-" when none) | Live | Invested ("-" when none) | Current | P&L (inr, toned, with "{x.xx}%" under it). All right aligned except Symbol.

**Risk stats** (`:288-296`, `md:grid-cols-5`): "CAGR" (sub "over {lookback} days"), "Volatility", "Sharpe", "Max Drawdown" (bad), "Value at Risk".

**"Asset Returns"** (`:298-359`): sub "Each holding on its own, close to close. A window longer than the available history shows n/a rather than a since-inception figure dressed up as a five-year return." Columns Symbol | 1W | 1M | 3M | 1Y | 3Y | 5Y; cells are tinted chips "{x.x}%" (`:346`); missing "n/a".

**"Asset Correlation Matrix"** (`:361-418`): sub "How each pair moved together over the lookback. Holdings that move as one are a single bet however many names they carry." Cells 2 dp, one green tint by |v|, title "{row} vs {col}: {v}"; missing "-".

**"Health Breakdown"** (`:420-459`): sub "Every pillar shows its inputs and formula, so the grade can be argued with rather than merely believed." Per pillar: label, "{score}/100" or "not measured", bar (emerald from 70, amber from 40, else rose), comment, formula (no "Formula:" prefix here). Six pillars; cost efficiency is scored on zero trading here.

**Crises** (`:460-501`, shown only when a crisis falls inside the lookback; with the default 365 days on 17 Dec 2026 none does, so the block is absent): stats "Crises Covered" (sub "inside the {lookback}-day lookback"), "Beat the Benchmark" (pct 0 dp, sub "of those periods", good from 50%), "Worst Crisis" (bad); card "In Past Crises", sub "How these same weights would have fared, with the window each one ran over and how long it lasted. Only crises inside the lookback appear, widen it to see more." with the CrisisChart from 2.3.

**Basis line** (`:504`, from the server): "Current holdings weighted by market value, run over past prices. This shows how today's portfolio would have behaved, not how the account performed -- a holdings payload does not say when each lot was bought."

**History error** (`:505-524`, amber): "Historical analysis unavailable: {server message}"; with Historify also: "A real account usually holds something nobody has ingested. Switch the data source to **Broker API** and run again, slower and rate limited, but it covers every symbol you own. The figures above do not depend on this and are unaffected." (Broker API in bold.)

No toasts. Nothing live: the figures are a snapshot of one run (Live prices are the broker's last price at that moment).

### 5.4 Markets

Indian only (0.6). On a crypto broker the run fails with "no holdings with a usable quantity and price"; do not draw a crypto variant. "Not analysed" covers Indian holdings on exchanges the engine does not price.

### 5.5 Today's layout and what is wrong for a trader

`container mx-auto space-y-4 p-4`; a wrapping header row with the controls at the right; two rows of five stat cards (`md:grid-cols-5`); then the holdings card; then each analysis block as a full-width card one after another. Before a run the page is a title and three controls on an empty screen. The account stats and the risk stats are split by the whole holdings table; Asset Returns and the Correlation matrix, which a trader reads together, are two screens apart; the correlation colour makes -0.5 look like +0.5.

### 5.6 Proposed v3 layout

**Desktop.**

- `PageHeader` (Ca2S): title, sub, `actions`: Field "Lookback (days)" (Input number mono 96) and Field "Data source" (SelectTrigger 168) in the compact inline style, then Button primary 32 "Analyse Holdings" (loading "Analysing…").
- Error: `InlineAlert` tone loss under the header.
- `StatStrip` (Ca30) size md, the five account stats; directly under it a second `StatStrip` with the five risk stats, so both sit above the fold (today the risk stats are below the holdings). "INR" caption on Worth Today, Invested and Total P&L; Total P&L signed and toned.
- Notes as `InlineAlert` tone warning, full width, titles "No cost basis" and "Not analysed" (the source's bold lead words).
- Row: `SectionPanel` "Holdings" (left, flexible) with `DataTable` (Ca2Z) density 36: Symbol as SymbolCell (Ca1X) with "NSE · CNC" in text3 on a second line (row 44) or exchange and product as neutral Tags in one row (36); Weight mono with a warning Tag when above 30.0%; Qty, Avg, Live, Invested, Current mono; P&L `signed` with the percent under it in text2. Beside it, `SectionPanel` "Health Breakdown" (right, 400): grade summary line, then the six pillars as compact rows (label, score, `Progress` Ca11, comment 12 text2, formula 12 text3).
- Row: "Asset Returns" `DataTable` (left) beside "Asset Correlation Matrix" (right), both 5 to 15 rows; return cells signed mono with profitSoft or lossSoft ground; matrix on the shared diverging scale (0.4).
- Crisis: three-stat strip and "In Past Crises" CrisisChart (local drawing), full width.
- Footer: basis line 12 text3; history error as `InlineAlert` tone warning with the Historify advice, "Broker API" in 500 weight.

**Tablet.** Controls stay in the header (compact 48 with the two fields and the primary; at 968 they fit). Stats as two strips of five (each 190 wide). Holdings full width, then Health, then Returns and Correlation stacked.

**Phone.** Header: title and sub; a control row: Lookback Input 44 (120) and Data source SelectTrigger 44 (flexible); a full-width Button primary 44 "Analyse Holdings" (no sticky bar needed: the controls are at the top). Stats as a 2-column grid (Worth Today, Total P&L, Health, Effective Bets first; then Invested and the risk five). Holdings as two-line rows (PhoneListRow Ca52 pattern: symbol and weight on line 1, "NSE · CNC", Current and P&L on line 2); Asset Returns and the matrix scroll sideways inside their panels with the Symbol column pinned.

### 5.7 Sample data (the Holdings sample from `books-a.md` 3.7, so the account agrees across boards)

Controls: Lookback 1095 (to show the crisis block; a default-state board uses 365 and has no crisis block), Data source Historify (local).

Account (INR): Worth Today 8,82,089.50 ("5 holdings"); Invested 8,34,440.00; Total P&L +47,649.50 ("5.71%"); Health "64.1/100 (C)" ("6 pillars, formulas shown"); Effective Bets 4 ("from 5 names").

| Symbol | Exchange · product | Weight | Qty | Avg | Live | Invested | Current | P&L | % |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RELIANCE | NSE · CNC | 43.7% (warning) | 250 | 1,412.80 | 1,543.25 | 3,53,200.00 | 3,85,812.50 | +32,612.50 | +9.23% |
| INFY | NSE · CNC | 25.6% | 140 | 1,527.50 | 1,612.30 | 2,13,850.00 | 2,25,722.00 | +11,872.00 | +5.55% |
| HDFCBANK | NSE · CNC | 11.2% | 100 | 940.85 | 987.60 | 94,085.00 | 98,760.00 | +4,675.00 | +4.97% |
| ITC | NSE · CNC | 10.4% | 225 | 401.50 | 408.15 | 90,337.50 | 91,833.75 | +1,496.25 | +1.66% |
| TCS | NSE · CNC | 9.1% | 25 | 3,318.70 | 3,198.45 | 82,967.50 | 79,961.25 | -3,006.25 | -3.62% |

Risk: CAGR +14.82% ("over 1095 days"); Volatility 15.40%; Sharpe 0.91; Max Drawdown -12.36%; Value at Risk -1.58%.

Asset Returns (1W, 1M, 3M, 1Y, 3Y, 5Y): RELIANCE +1.8 +3.9 +6.2 +14.1 +28.4 n/a; INFY -0.6 +2.1 +4.8 +9.7 +18.2 n/a; HDFCBANK +0.9 +1.4 +3.3 +12.6 +21.0 n/a; ITC +0.3 -1.2 -2.4 +3.1 +24.6 n/a; TCS -1.1 -2.8 -5.9 -8.3 +6.4 n/a (percent).

Correlation: INFY with TCS 0.68; RELIANCE with HDFCBANK 0.41, INFY 0.33, TCS 0.29, ITC 0.22; INFY with HDFCBANK 0.24, ITC 0.12; HDFCBANK with TCS 0.21, ITC 0.26; TCS with ITC 0.09.

Health Breakdown (scores from the engine's scales): Concentration 22.5/100 "5 holdings, behaving like 3.5 independent bets"; True diversification 68.3/100 "holdings move independently enough to diversify"; Risk-adjusted efficiency 45.5/100 "modest reward for the risk taken"; Drawdown resilience 94.1/100 "falls have stayed within normal bounds"; Trend health 80.5/100 "most of the book is trending up"; Cost efficiency 100/100 "trading costs are not material". Formulas as in 2.7.

Crises: Crises Covered 4 ("inside the 1095-day lookback"); Beat the Benchmark 75%; Worst Crisis -8.20%. Rows (portfolio vs benchmark): 2024 Election Shock -2.4% vs -2.6%; Japan Carry Unwind -1.9% vs -1.5% (the one that does not beat); Oct 2024 FII Selloff -8.2% vs -9.6%; 2025 Tariff Shock +3.6% vs +3.1%.

State boards: before a run (header only); "No cost basis" (Invested "-", "broker reports no average price", Total P&L sub "percent needs a cost basis", Avg and Invested cells "-"); history error with Historify: "Historical analysis unavailable: ITC: no D history in Historify for 2023-12-17..2026-12-17. Ingest it, or run with the broker API as the source." plus the advice line (server text; the interval code is whatever the server sends); error "No broker session. Log in to your broker to analyse live holdings."

---

## 6. /sector-rotation (`pages/SectorRotation.tsx`)

### 6.1 Who comes here and what for

A swing or positional trader, or an investor tilting a basket, who wants to see at a glance which NSE sectors (and any stocks or indices they add) are leading the benchmark, which are fading and which are turning up, with a short trail of where each came from (`lib/tools.ts:51-56`; docs `api-documentation/v1/sectorrotation.md`). They open it, glance at the map and the ranking, maybe switch to weekly or another benchmark, and sometimes save the picture to share. It is the most visual and most frequently revisited of the six.

### 6.2 Priority

| Device | Above the fold | Lower |
| --- | --- | --- |
| Desktop 1200 x 824 | Benchmark, Timeframe, Tail, Data source and status; the map with its caption and zoom; the Ranking beside it; Save image and Methodology | Add-symbol search and count (can sit in the control band), Not on the map, disclaimer |
| Tablet 968 x 692 | Controls; map; Ranking beside it at 360 | Search, Not on the map, disclaimer |
| Phone 390 x 644 | Benchmark and Timeframe; the map (full width); the first Ranking rows | Tail, Data source, search, the rest of the Ranking, Not on the map, disclaimer |

### 6.3 Inventory

**Constants** (`:54-60`): tail steps 4, 6, 8, 12, 16, 20 (default 8); zoom steps 1, 1.5, 2, 3, 4; at most 40 symbols (`:563`, from the server); an 18-colour series list. Quadrant names Leading, Weakening, Lagging, Improving.

**Header** (`:713-737`)

| Element | Detail |
| --- | --- |
| Title | "Sector Rotation" (`:717`) |
| Sub | "Which sectors and stocks are leading the benchmark, which are fading, and which are turning up." (`:718-720`) |
| Actions | outline sm "Save image" with a camera icon, "Saving..." while capturing, disabled while capturing or when the map is empty (`:721-733`); outline sm "Methodology" with an info icon (`:734`, `:500`) |

**Controls** (`:738-805`)

| Field | Type | Options and default |
| --- | --- | --- |
| "Benchmark" (`:740`) | Select w-40 | labels from the server: Nifty 50, Nifty 500, Bank Nifty, Sensex, Nifty Next 50, Midcap Nifty, Fin Nifty; before they load, "Nifty 50" alone; default NIFTY (Nifty 50) |
| "Timeframe" (`:757`) | Select w-32 | "Daily", "Weekly"; default Daily |
| "Tail: {n} days" or "Tail: {n} weeks" (`:772-774`) | range input w-40 over the six steps | 8 |
| "Data source" (`:787`) | Select w-40 | "Broker API" (first, default), "Historify (local)" |
| Status (`:798-804`) | text | "Loading history..." while fetching; else "Broker history needs an active broker login." or "Historify works without a broker login." |

**Add row** (`:806-823`): InstrumentSearch (exchange Select w-36 with "NSE Equity", "BSE Equity", "NSE Index", "BSE Index", "MCX Index", "Global Index", default NSE Equity, aria "Search exchange"; Input placeholder "Search a stock or index to add..." or "The map is full" when 40 are on, aria "Search symbol"; spinner while searching; from 2 characters after 300 ms; up to 10 results, each symbol, name, exchange tag and "On map" or a plus; "No match on {exchange label}."); "{n} of {max} symbols" (`:817`); ghost "Reset to sectors" only when the list was changed (`:820-822`).

**Errors** (`:826-836`): destructive box with the server message, or "The sector map could not be loaded."; without an API key: "Generate an API key on the API Key page to load the sector map." Server messages: "These map settings were not accepted. Choose the benchmark and timeframe again, or use Reset to sectors if you added symbols."; "Broker API needs an active broker login. Log in to your broker, or switch the data source to Historify."; "The sector map could not be built. Details are in the error log."; "Historify has no daily history for {label}. Download it in Historify, or switch the data source to Broker API."; "Your broker returned no history for {label}. Pick another benchmark, or switch the data source to Historify."; "Nothing could be placed on the map. ..." (`openalgo/services/sector_rotation_service.py`).

**Capture area** (`:838-925`, what Save image exports)

- Caption: "Sector Rotation vs {benchmark label}, {daily | weekly}, tail {n} {days | weeks}" and at the right "As of {as_of}" (raw from the server today).
- Grid `lg:grid-cols-[minmax(0,1fr)_420px]` (`:849`).
- Map card: icon buttons "Zoom in", "Zoom out", "Reset zoom" (aria labels; disabled at the ends); empty "No symbols on the map. Search above to add one, or use Reset to sectors."; loading "Loading history...".
- Map (SVG, view 1600 x 1000, `:180-367`): four tinted quadrants labelled "IMPROVING" (top left), "LEADING" (top right), "LAGGING" (bottom left), "WEAKENING" (bottom right); dashed centre lines at 100; axis titles "RS-Ratio" (horizontal, `:280`) and "RS-Momentum" (vertical, `:290`); one trail per visible symbol: line, small dots per bar, a large head dot and the symbol label at the head; hovering a trail or a ranking row dims the others to 0.15; hover tooltip: label, date, "RS {x.x} / Mom. {y.y}" (`:361`).
- Ranking (`:369-492`, column max height 40% of the viewport width at lg): micro "Ranking", "{n} of {m} visible", Button secondary "All", ghost "None". Columns: checkbox (aria "Show {label}") | "Symbol" (colour dot and label; title "{symbol} ({exchange})") | "Quadrant" (pill: emerald, amber, rose, blue) | "RS" (1 dp, info tip "How a symbol is performing against the benchmark now. Above 100 is outperforming, below 100 is underperforming.") | "Mom." (1 dp, info tip "Whether that relative performance is building or fading. Above 100 is strengthening, below 100 is weakening.") | "Days" or "Weeks" (bars in the current quadrant) | remove (aria "Remove {label}", hover-only). Rows hidden from the map at 40% opacity. Order: the list order, no sorting.

**"Not on the map"** (`:927-947`): "{label}: {reason}" with ghost "Remove" per row. Reasons from the server: "This is the benchmark itself, so it would always sit at 100. Pick another benchmark to see it on the map."; "Historify has no daily history for this symbol. Download it in Historify, or switch the data source to Broker API."; "Your broker returned no history for this symbol. Some brokers do not publish every sector index; Historify may have it."; "Not enough daily history yet. The map needs at least 44 sessions that this symbol and the benchmark both traded."

**Disclaimer** (`:948`): "A descriptive view of relative strength for analysis only. It is not investment advice."

**Methodology dialog** (`:494-545`): title "How the map is built"; description "Each dot is a sector index, stock or index measured against the benchmark you pick."; paragraph "RS-Ratio (horizontal) shows whether the symbol's recent relative strength against the benchmark is running above its longer trend. RS-Momentum (vertical) shows whether that relative strength is still accelerating. Both are centred on 100, and recent bars count most." (the two terms in 500 weight); paragraph "Bars are daily sessions, or weeks ending Friday built from daily closes. Only sessions both the symbol and the benchmark traded are used, so a newly listed index shows a shorter trail until enough history builds up. The Days or Weeks column counts consecutive bars in the current quadrant."; a two-column list "Leading: strong and rising", "Weakening: strong but slowing", "Improving: weak but turning up", "Lagging: weak and falling"; footer note "Symbols usually rotate clockwise: Improving, Leading, Weakening, Lagging. The map describes where they stand today; it does not predict what happens next." Only the close button.

**Toasts** (`:701`, `:707`): success "Sector rotation image saved"; error "The image could not be saved. Try again after the map finishes loading." File name `Sector_Rotation_{benchmark}_{timeframe}_{asof}.png`.

**What updates:** one request per benchmark, timeframe, data source or symbol-list change (kept 5 minutes, the previous map stays on screen while the next loads). No streaming. All choices persist in the `openalgo-sector-rotation` store (defaults NIFTY, daily, Broker API, tail step 2, zoom step 0, the default sector list, nothing hidden), including a colour per symbol.

### 6.4 Markets

Indian indices and stocks only (NSE, BSE, NSE_INDEX, BSE_INDEX, MCX_INDEX, GLOBAL_INDEX in the search). No crypto variant. "Global Index" in the exchange list is Zerodha's quote-only index feed, not a crypto or global market. Default sectors are NSE indices.

### 6.5 Today's layout and what is wrong for a trader

`container mx-auto space-y-4 p-4`; header with two outline buttons; a wrapping row of four controls and a status line; a search row; then the capture block: map (flexible) and Ranking (420) side by side from lg, stacked below. Below lg the Ranking falls under the map and the map shrinks to the column width.

- At 1440 the map is about 800 wide inside a 1248 column: the labels at the trail heads are around 12px and collide where trails cluster near 100.
- Hover is the only way to focus a trail or read a point; on a tablet or phone there is no way to isolate one sector.
- The remove button is invisible until hover.
- Controls are spread over two rows above the map; the map starts around 330 down.
- Quadrant colours (emerald, amber, rose, blue) plus 18 trail colours put more than twenty hues on one chart.

### 6.6 Proposed v3 layout

**Desktop (1200 x 824).**

- `PageHeader` (Ca2S) default size (title and the source sub, about 76 high; the compact 48 also fits the fold), `actions` Button outline 28 "Save image" (camera icon; loading state "Saving...") and Button outline 28 "Methodology" (info icon). No primary.
- Control band (FilterBar Ca31 grammar, ground surface, hairline below, 40 high): "Benchmark" SelectTrigger 160; "Timeframe" as `Segmented` (Ca1I) Daily | Weekly (same two options); "Tail: 8 days" label with `Slider` (Ca1N) 160 snapping to the six steps; "Data source" SelectTrigger 168; status text 12 text2 at the right ("Loading history..." with a `Spinner` CaZ while loading).
- Second band (40): InstrumentSearch (exchange SelectTrigger 144 and search Input 320 with its Popover result list), "14 of 40 symbols" 12 text2 mono figures, Button ghost 28 "Reset to sectors" when shown.
- Errors: `InlineAlert` tone loss under the bands; the no-key note as `InlineAlert` tone info.
- Main row: map panel (flexible, 780) and Ranking panel (420), the capture area. Map panel header 36: caption "Sector Rotation vs Nifty 50, daily, tail 8 days" at the left (12 text2), "As of 17 Dec 2026" and the three zoom `IconButton`s (Ca1D, 24) at the right. Map drawn locally (SVG; nothing in the registry draws a scatter with trails): quadrant tints at the soft step of each quadrant colour (0.4), quadrant names as micro labels in each corner in text3 (keep the uppercase source words), centre lines `rule` dashed at 100 in lineStrong, axis titles "RS-Ratio" and "RS-Momentum" in 12 text2, tick values mono 12. Trails per 0.4 Option B; the label at each head 12 / 500 Mona Sans in text with a 2px surface halo. Height = width / 1.6 (488 at 780).
- Ranking panel: header micro "RANKING" is the source's "Ranking" in micro style, "14 of 14 visible" 14 / 500, Buttons secondary 24 "All" and ghost 24 "None". Table as `DataTable` (Ca2Z) density 32: Checkbox (Ca1L), Symbol (label; drop the colour dot under Option B or keep it as the trail identity under Option A), Quadrant as `Tag` (CaT) tone profit, warning, loss or info, "RS" and "Mom." mono right with an info `IconButton` 16 in the header that opens a `Tooltip`/`Popover` with the source text (tap works), Days mono right, remove `IconButton` 24 always visible (aria "Remove {label}"). Hidden rows at 40% opacity. Focused row (hover or tap) in pressed ground with a 2px accent rule at the left, matching the focused trail in accent.
- Below: "Not on the map" panel (rows 36: "{label}: {reason}" and Button ghost 24 "Remove"); disclaimer 12 text3.
- Methodology: `Dialog` (Ca15) width 560, title "How the map is built", the description as the dialog's sub line, paragraphs 14, the quadrant list as four rows each with its quadrant Tag colour swatch, footer note 12 text2. No footer buttons (closable).
- Toasts: `Toast` (Ca13) kind success "Sector rotation image saved" and kind error "The image could not be saved. Try again after the map finishes loading.".

Fold check at 824: header 76 + two bands 80 + map panel 36 + 488 = 680; Ranking 14 rows x 32 + header 76 = 524. The disclaimer and Not on the map sit just below the fold.

**Tablet landscape (968 x 692).** Two bands as on desktop. Map 600 wide (375 high) beside Ranking 360 (all columns kept, 12 cell padding). Portrait (712): map full width (445 high), Ranking full width below.

**Phone (390 x 644).** Header: title; actions as IconButtons 44 "Save image" and "Methodology" (aria labels and Tooltips keep the words). Band 1: Benchmark SelectTrigger 44 (flexible) and Timeframe Segmented 44. Map full width 390 x 244 with the caption line above it and zoom IconButtons 44 over its top right corner; tap a trail head or a ranking row to focus (sticky until another tap or a tap on empty map); the hover tooltip becomes the focused row's figures in the ranking. Ranking as rows 44: checkbox 44 target, label, quadrant Tag, RS and Mom. mono, Days, remove IconButton 44. Then Tail Slider, Data source and status, the search (exchange SelectTrigger and Input stacked, 44 each), count and Reset to sectors, Not on the map, disclaimer. Methodology opens as a bottom sheet (Dialog full width).

### 6.7 Sample data (Nifty 50, Daily, Tail 8 days, Broker API, the 14 default sectors, as of 17 Dec 2026)

Caption "Sector Rotation vs Nifty 50, daily, tail 8 days", "As of 17 Dec 2026". Count "14 of 40 symbols"; Ranking "14 of 14 visible". Rows in list order:

| Symbol | Quadrant | RS | Mom. | Days |
| --- | --- | --- | --- | --- |
| Auto | Leading | 101.7 | 100.4 | 14 |
| Commodities | Lagging | 99.4 | 99.8 | 4 |
| Energy | Lagging | 98.9 | 99.6 | 12 |
| Financial Services | Improving | 99.6 | 100.7 | 8 |
| FMCG | Weakening | 100.3 | 99.1 | 3 |
| Infra | Improving | 98.7 | 100.9 | 2 |
| IT | Weakening | 101.2 | 98.9 | 5 |
| Media | Lagging | 97.4 | 99.2 | 7 |
| Metal | Leading | 103.8 | 101.6 | 9 |
| Pharma | Weakening | 100.6 | 99.3 | 11 |
| Private Bank | Improving | 99.2 | 101.1 | 5 |
| PSE | Improving | 99.1 | 100.3 | 6 |
| PSU Bank | Leading | 102.9 | 100.8 | 6 |
| Realty | Lagging | 96.8 | 98.7 | 18 |

Focus state: Metal focused (accent trail, others at 0.15), tooltip "Metal", "17 Dec 2026", "RS 103.8 / Mom. 101.6". Hidden state: Media and Realty unchecked ("12 of 14 visible"). Customised state: RELIANCE (NSE Equity) added, "15 of 40 symbols", "Reset to sectors" shown; Not on the map: "Nifty 50: This is the benchmark itself, so it would always sit at 100. Pick another benchmark to see it on the map." after adding NIFTY from NSE Index. Weekly state: "Tail: 8 weeks", Days column headed "Weeks". Empty: "No symbols on the map. Search above to add one, or use Reset to sectors." Error: "Broker API needs an active broker login. Log in to your broker, or switch the data source to Historify."

---

## 7. Board plan

Three looks for every board (Live dark, Live light, Analyzer), 120 apart. Device boards exactly the device size, padding 0, fold line on. Desktop, tablet and phone are separate groups. No crypto rows (0.6).

| Group | Rows (three looks each) |
| --- | --- |
| Desktop, 1440 x 900 | Portfolio Backtester (filled basket); Backtest Report, Overview tab; SIP Backtester; SIP results, Overview tab; Portfolio Analyzer (after a run, lookback 1095); Sector Rotation (default 14 sectors) |
| Tablet, 1024 x 768 | the same six |
| Tablet, 768 x 1024 | the same six |
| Phone, 390 x 844 | the same six |

**Tab sheets (desktop, one look each, rotate the looks):** Backtest Report: Cumulative Returns, Performance Stats, Itemised P&L, Correlation, Drawdown, Returns, Rolling Stats, Compare, Robustness, Allocation, Structure, Attribution, Crisis, Health (14 boards; long tabs may run past the fold, set the board to fit-content and keep the fold line). SIP results: Starting in a crisis, Comparisons, Detail. Phone: Backtest Report with the tab picker open, and one long tab (Returns) to show the pinned first column; SIP results Starting in a crisis.

**State boards (one look each, rotate):**

| Page | States |
| --- | --- |
| Portfolio Backtester | Default (2 rows); search dropdown open ("Searching…", then results, then the no-match line); busy ("Analysing…" on the primary, "Building…" on Tearsheet); error (broker session); Total not 100 (e.g. 90.0% in text2); phone with Transaction costs open; % of order brokerage mode (Rate and Cap rows) |
| Backtest Report | Empty ("No backtest result to show. Run a backtest first."); data warning; tearsheet failure; no benchmark (Attribution "Attribution needs a benchmark.", MetricGuide Alpha and Beta "Not available. Alpha and beta need a benchmark."); short history (Rolling, Walk-forward and Monte Carlo "Not enough history..." lines) |
| SIP Backtester | Weekly (SIP date disabled, its helper); Historify source helper; busy "Running…"; error "Pick a symbol to invest in." |
| SIP results | Empty; data warning "Check this data."; loss case (Gain and XIRR negative, "not recovered") |
| Portfolio Analyzer | Before a run; busy; no cost basis; not analysed; history error with the Historify advice; default lookback 365 with no crisis block; error "No broker session. Log in to your broker to analyse live holdings." |
| Sector Rotation | Loading ("Loading history..." over the previous map); focused trail (Metal); hidden rows; Weekly; customised list with Not on the map; empty map; no API key note; error; Methodology dialog; both toasts; phone with a tapped trail |

---

## 8. Departures the owner should see (keep unless he objects)

1. **Headline stats above the tabs** on the Backtest Report (2.6): the eight Overview stats become a strip shown on every tab instead of only inside Overview.
2. **Builder actions in the page header** (1.6, 3.6): Tearsheet and Analyze Portfolio move from the holdings footer, Run SIP Backtest from the plan card, so the one primary is above the fold.
3. **Data source and Risk-free rate grouped with the other settings** (1.6), not in the holdings footer.
4. **Errors at the top** of every page, not the bottom.
5. **Correlation colours unified** across the Backtest Report and the Portfolio Analyzer (0.4): the Analyzer's single green becomes the shared diverging scale, so a negative correlation no longer looks like a positive one.
6. **Chart colours** per 0.4, including a proposed eight-slot series palette carried as a non-token constant.
7. **Sector map trails neutral with quadrant-coloured heads** (Option B), the persisted per-symbol colours still stored but not shown.
8. **Ranking remove always visible**; tap to focus on touch.
9. **Text at 12 minimum** (ChargeControls, CrisisChart headers, SIP sub-lines were 10 and 11).
10. **Number and date formats** (0.3 rules 3 and 4): signed returns, `--` for missing, no `₹` on figures with an "INR" caption, ISO dates printed as "17 Dec 2026" (AllocationChart axis ends, SIP lumpsum note, Sector Rotation "As of").
11. **Punctuation** per 0.5.
12. **New micro headers** over the editable holdings rows (SYMBOL, EXCHANGE, WEIGHT) and the phone section toggles reuse existing words only; the holdings headers are the one place new words appear (Q6).
13. **Timeframe as Segmented** and **frequency as Segmented** (same options as the Selects) where they fit.

## 9. Open questions for the owner

- **Q1. Rupee glyph.** Drop `₹` from figures and caption "INR" (books-a precedent), or keep `₹` on these pages where the sources print it on every amount and the sentences use it? Labels and prose keep it either way.
- **Q2. Headline strip** on every tab of the Backtest Report (departure 1): approve?
- **Q3. Series palette** (0.4): approve the eight slots as a non-token constant, given that slots 1, 2, 6 and 8 sit near buy, sell, profit and loss hues? Or move those slots?
- **Q4. Info in data areas.** The correlation "apart" side and the Improving quadrant use info, which is outside the five data colours. The Correlation sub-line names "blue", so something blue must stay. Approve info, or use buy (blue) despite its meaning?
- **Q5. Sector map trails**: Option B (neutral trails, quadrant heads, accent focus) or Option A (series palette with labels)?
- **Q6. Holdings column headers** (SYMBOL, EXCHANGE, WEIGHT) on the builder: allowed as new words, or leave the rows unlabelled as today?
- **Q7. Portfolio Analyzer before a run** shows nothing under the header. Draw it as it is, or add an `EmptyState` (new copy, for example "Analyse Holdings to grade the holdings in your broker account.")?
- **Q8. Copy faults** to report upstream, not fix here: "the 1th / 2th / 3th" ordinals in "Which date of the month?"; "Analyze Portfolio" next to "Analysing…"; the docs' "Download tearsheet" against the button's "Tearsheet"; the SIP page's Transaction costs help that still says "at each rebalance".
- **Q9. Results lost on refresh** (stores not persisted) and builders that reset on Back to Builder / Change: behaviour, so unchanged; confirm the empty states are the intended landing for a refreshed results tab.
