# Brief: Public site (/, /faq, /download)

Design brief for the "Public site" family of the OpenAlgo v3 redesign. Written 17 Dec 2026 from the source, the recon reports, the docs and the registry. The desktop boards already exist (Pa7, rows at top 0, 2119, 3799, states at 6603). This brief is for checking them and for drawing the tablet (PaD, labelled 1024) and phone (PaJ, 390) versions.

Sources read:

- App source (read only), paths relative to `openalgo/frontend/src/`: `pages/Home.tsx` (451 lines), `pages/Faq.tsx` (393), `pages/Download.tsx` (617), `components/layout/Footer.tsx`, `components/ui/accordion.tsx`, `components/ui/sheet.tsx`, `components/ui/button.tsx`, `components/ui/page-loader.tsx`, `components/auth/AuthSync.tsx`, `components/ErrorBoundary.tsx`, `stores/themeStore.ts`, `stores/sessionStore.ts`, `hooks/usePageTitle.ts`, `lib/tools.ts`, `App.tsx:184-189`.
- `DESIGN-SPEC.md` (sections 1 to 5, 7, 7.1, 7.2), `WORDS-BY-MARKET.md`.
- Recon: `recon/pages-public-account.md` (routes 1, 2, 6 and "The three shells"), `recon/shell-and-routes.md` (lines 56-61, 347, 447-451, 527-532), `recon/theme-and-modes.md` (3.3 to 3.7).
- Registry: `registry/pages-public-site.json` (the drawn desktop), `controls.json`, `feedback.json`, `data.json`, `shell.json`, `icons.json`, `screen-phone.json`, `pages-sign-in.json`.
- Docs: `openalgo-docs/README.md` (who it is for, lines 60-66), `openalgo-desktop/README.md`, `openalgo-desktop/download-and-system-requirements.md`, `trading-platform/chrome-extension.md`, `trading-platform/excel.md`, `community-support.md`.

---

## 0. The family at a glance

### 0.1 What these three routes share

- All three sit outside every app shell (`App.tsx:184`, `185`, `189`): no rail, no top bar, no status strip, no account controls, no mode plate, no broker badge. They are reachable signed out.
- `/` and `/faq` draw their own marketing header (two hand-built copies, already drifted: FAQ has no Varsity link) and the shared `Footer`. `/download` draws neither: no header, no footer, no theme toggle, no way back except the browser.
- Browser tab titles (`hooks/usePageTitle.ts:5`, `6`, `10`, `112`): "Home | OpenAlgo", "FAQ | OpenAlgo", "Download | OpenAlgo".
- Nothing on these pages streams. No toasts, no dialogs (the only overlay is the phone and tablet menu sheet on `/` and `/faq`), no form fields, no filters, one kind of table (Download).
- Look: the theme comes from the saved store (`stores/themeStore.ts:181-192`). A browser that was last in Analyze shows the Analyzer palette on these pages too ("for visual continuity across logout"), so the Analyzer boards are real, not hypothetical. In Analyzer the header theme button stays enabled in the source but does nothing (`themeStore.ts` `toggleMode` returns unless `appMode === 'live'`).

### 0.2 Crypto

**None, confirmed.** None of `pages/Home.tsx`, `pages/Faq.tsx`, `pages/Download.tsx` or `components/layout/Footer.tsx` imports `useBrokerStore`, `useAuthStore`, `isCrypto`, `broker_type`, `CRYPTO` or a currency formatter (grep, 17 Dec 2026). The pages render the same markup for every broker, and for no broker at all. No crypto row is drawn.

Crypto appears only as fixed marketing copy, which stays verbatim and is not localised per market: `Faq.tsx:39` and `:44` (Delta Exchange in the broker list), `Home.tsx:430` (tag "India / US / Crypto"), `Download.tsx:138` ("Delta Exchange for crypto among them"). Indian-only copy is likewise fixed text, not a market slot: `Faq.tsx:54` (Indian VPS), `:74` ("around 3 AM IST"), `:89` ("Rs. 1 Crore"), `Home.tsx:94` ("1 crore of sandbox capital"), `Download.tsx:234` ("CNC, MIS and NRML products."), `:284` (Chrome Plugin exchanges and products). `WORDS-BY-MARKET.md` does not apply to these strings because they are product copy, not data; do not swap "brokerage" or "crore" for a crypto word here.

### 0.3 Library components this family uses (all exist; ids from the registry)

| Name | Id | Used for |
| --- | --- | --- |
| PublicHeader | Ca59 | Header of `/` and `/faq`; has `device` prop, tablet and phone layouts still to draw |
| PublicFooter | Ca5A | Footer of `/` and `/faq`; `device` prop, phone layout to draw |
| PageHome | Ca5E | Route `/`; add tablet and phone layouts and a `menu-open` state |
| PageFaq | Ca5K | Route `/faq`; add tablet and phone layouts |
| PageDownload | Ca5T | Route `/download`; add tablet and phone layouts |
| Button | CaS | Login, Download, Release notes, download rows, help buttons, anchors |
| IconButton | Ca1D | Theme toggle, menu button, sheet close |
| Icon | CaB | All app icons (names below) |
| Tag | CaT | Version and licence tags, AI tags, footer version tag |
| Tabs | Ca1J | Download OS tabs on desktop and tablet (sizes 28, 36, 40 only) |
| Segmented | Ca1I | Download OS switch on phone (has size 44; Tabs does not) |
| PhoneStatusBar | Ca55 | Top 62 of every phone board, as on the other Mobile boards |
| Spinner | CaZ | Only if the pre-page loading state is drawn |

Icons in the curated set (`icons/lucide-curated.json`): `house`, `circle-question-mark` (lucide HelpCircle), `download`, `graduation-cap`, `clipboard-list`, `book-open`, `menu`, `x`, `sun`, `moon`, `arrow-right`, `server`, `chart-candlestick` (CandlestickChart), `blocks`, `sigma`, `zap`, `shield-check`, `sparkles`, `bot`, `wand-sparkles` (Wand2), `external-link`, `monitor`, `chevron-down`, `chevron-up`. Not in the curated set, take the path from `icons/lucide-all-icon-nodes.json` at the Icon stroke, as the desktop builder did: `log-in`, `message-circle`, `github`, `apple`.

Drawn locally (no library equivalent): the draft tape (copy AppShell Ca39's explicit hatch path), the logo placeholder (the Rail's 24 ink square with an onInk diamond), the FAQ accordion rows and category panels, the Download table, list blocks, the integrations grid, desk and AI tiles, the menu sheet and its scrim, the fold annotation.

### 0.4 Family rules for every device

- Full width, left aligned. No centred max-width column. Panels tile on 1px `line` hairlines (`c.rule`: dashed in Analyzer). Text blocks keep a readable measure (copy at most about 720 wide) inside full-width panels: the panel is full width, the paragraph is not.
- Gutters: desktop 48 (`/`, `/faq`), 40 (`/download`, as drawn); tablet 24; phone 16. Section vertical padding: desktop 48 to 64, tablet 32, phone 24.
- Type: Display 48/52 for the page H1 on desktop and tablet; Title large 30/36 for the H1 on phone and for section titles on desktop and tablet; Title 24/32 for section titles on phone. Body large 16/24 for ledes on desktop and tablet, Body 14/20 on phone. Micro labels (uppercase, 12/16, 500, 0.06em, condensed, text3) for the source's uppercase kickers ("Integrates With", "One platform, many desks", "Made for AI", "Trade by Chatting", "Chart, Scan & Backtest"); the copy keeps its source casing, the uppercase is styling, as in the source CSS.
- Colour: no hue anywhere on these pages except the accent on the current thing (current header link, current OS tab, open FAQ row rule, focus ring). The source's amber, emerald, purple and primary-coloured words become text or text2. No money colours (there is no money on these pages).
- One primary (ink) button per section. The header's Download is the header's one primary; the body's one primary is: `/` Login, `/faq` none (all outline, as the source), `/download` the first row of the current OS tab of OpenAlgo Desktop.
- Touch: below 768 every target is 44 (a 36 visual inside a 44 hit area is fine for header buttons, as the terminal does). At 1024 (tablet landscape) controls are 36 to 40, rows at least 44.
- Analyzer on these pages: the 4px draft tape at the very top, dashed hairlines, the theme button at 50% (disabled look). No mode plate and no "Analyze" words: the public header has none today.
- Every board carries the fold annotation (1px dashed text3 line and mono "Fold n"): 900 desktop, 768 tablet, 844 phone. It is board chrome, not product UI.

### 0.5 Shared parts inventory (from the source)

**Public header** (`pages/Home.tsx:114-252`, copy in `pages/Faq.tsx:145-274`)

- Sticky, `h-16` (64), bottom border, `bg-background/90 backdrop-blur` (`Home.tsx:114`); inner row in `container mx-auto px-4` (`:115`).
- Left: menu button, `lg:hidden`, ghost icon, aria-label "Open menu" (`Home.tsx:120-124`, `Faq.tsx:151-155`); logo image `/logo.png` alt "OpenAlgo" 32x32, wordmark "OpenAlgo" bold, `hidden sm:inline` (`Home.tsx:212-215`, `Faq.tsx:234-237`).
- Centre, `hidden lg:flex`, ghost small buttons in this order (`Home.tsx:102-109`, `219-235`): Home (`/`), FAQ (`/faq`), Varsity (`https://www.openalgo.in/learn`), Community (`https://openalgo.in/discord`), Roadmap (`https://openalgo.in/roadmap`), Docs (`https://docs.openalgo.in`). External ones open a new tab. FAQ's list (`Faq.tsx:134-140`) is the same without Varsity. No link shows a current state today.
- Right: "Download" small primary button to `/download` (`Home.tsx:239-241`, `Faq.tsx:261-263`); theme button, ghost icon, aria-label "Switch to light mode" when dark and "Switch to dark mode" when light, glyph Sun when dark and Moon when light (`Home.tsx:242-249`, `Faq.tsx:264-271`).

**Menu sheet** (below 1024 only; `Home.tsx:119-210`, `Faq.tsx:150-232`)

- Left sheet, `w-80` (320), full height, overlay `bg-black/50` behind it, close X at top right with screen-reader text "Close" (`components/ui/sheet.tsx:30-37`, `57-59`, `69-72`).
- Screen-reader title "Navigation Menu" and description "Main navigation and quick access links" (`Home.tsx:126-129`).
- Visible: logo and "OpenAlgo" (`Home.tsx:130-133`), then rows, icon and label: Home (house), FAQ (HelpCircle), Download (Download; the one filled primary row), Varsity (GraduationCap; Home only), Community (MessageCircle), Roadmap (ClipboardList), Docs (BookOpen) (`Home.tsx:134-208`; FAQ `Faq.tsx:165-230`). Internal rows close the sheet on tap (`onClick={() => setMobileMenuOpen(false)}`); external rows open a new tab and leave the sheet open.
- `SheetContent` has no padding class, so from the classes the logo row sits flush to the sheet's top left edge (an existing flaw, not to copy).

**Footer** (`components/layout/Footer.tsx`, used by `/` and `/faq` at every width)

- `mt-auto border-t bg-muted/30`, `container mx-auto px-4 py-6` (`:33-34`).
- One centred row from md, a centred column below md (`:35`): "Copyright 2026" (`:37`), "|" (`:38`, md and up), link "www.openalgo.in" (`:39-46`, primary colour, new tab), "Open Source Algo Platform for Everyone" (`:48`). No pipe between the link and the tagline in the source.
- Version badge (secondary) reading "v" (at 75% opacity) and the version, shown only once `GET /auth/app-info` answers with `status: 'success'` (`:18-29`, `:49-57`); a failed request shows nothing (empty `catch`, `:26`).
- Sessions badge (outline) with a Monitor icon and "{n} session" or "{n} sessions", shown only when `activeSessionCount > 0` (`:58-68`). The count is set by `AuthSync` only for a broker-logged-in session (`components/auth/AuthSync.tsx:44-46`), so a signed-out visitor never sees it.
- Social row, centred under it: ghost 32 icon buttons, GitHub (aria-label "GitHub", `:72-82`), Discord (title "Join our Discord community", aria-label "Discord", `:83-104`), X (title "Follow us on X", aria-label "X (Twitter)", `:101-117`), YouTube (title "Subscribe to our YouTube channel", aria-label "YouTube", `:118-134`).

**Before the page renders** (app-wide, not drawn per page unless a reviewer asks)

- Session check: full-screen centred 32px spinner, no text (`components/auth/AuthSync.tsx:117-122`).
- Lazy page load: full-screen centred 32px spinner over "Loading..." (`components/ui/page-loader.tsx:5`, `25-33`).
- App crash: "Something went wrong", the error message, "The error has been logged. You can reload the page or visit Diagnostics to view recent errors.", button "Reload"; during stale-chunk recovery "Loading new version…" / "A fresh build is available." (`components/ErrorBoundary.tsx:65-95`). Owned by the app frame, not this family.

---

## 1. `/` Home (`pages/Home.tsx`)

### 1.1 Who comes here and what they come to do

Two people. The trader who runs this instance opens its root address every trading day, because broker sessions expire each night ("around 3 AM IST", `Faq.tsx:74`), and goes straight to Login. A newcomer (algo, options, discretionary traders, scalpers, per `openalgo-docs/README.md:60-66`) reads what OpenAlgo is, sees what it plugs into, and goes to Download or Login.

### 1.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Header (links, Download, theme); the whole hero: Varsity pill, H1, audience line, summary, Login (primary) and Download; Integrates With (all 16) beside the hero; the desks section head and the top of the six desk tiles (the drawn board reaches the desk titles at 900) | Desk descriptions, Made for AI, footer |
| 1024 x 768 | Header with the six links (source shows them from 1024); the whole hero with both buttons; Integrates With beside the hero; the desks section head | Desk tiles, Made for AI, footer |
| 390 x 844 | Status bar, header (menu, wordmark, Download, theme); Varsity pill; H1; audience line; summary; Login and Download side by side; the Integrates With label and its first rows | The rest of Integrates With, desks, Made for AI, footer |

Nothing on this page needs a tab or a disclosure: it is a short read. Order stays as the source: hero, integrations, desks, AI.

### 1.3 Inventory

Page title and header actions: tab title "Home | OpenAlgo"; header as 0.5 with Home's six links (Home, FAQ, Varsity, Community, Roadmap, Docs) and the menu sheet including Varsity.

Hero (`Home.tsx:256-300`, `text-center max-w-4xl` at `:257`)

- Pill link to `https://www.openalgo.in/learn`, new tab (`:258-270`): a small green glowing dot (`:264`), "New Here" (amber, `:265`), "- Learn Free on Open Varsity, 13 Courses" (muted; `VARSITY_COURSES = 13` at `:59`, text at `:266-268`), ArrowRight (`:269`). Styled uppercase, tracking 0.2em, `text-xs` (`:262`).
- H1, two lines (`:271-274`): "Your Personal" (foreground), "Trading Platform" (primary colour).
- Audience line, `text-lg sm:text-xl font-semibold text-primary` (`:275-278`): "For algo, options and discretionary traders. Open source, community driven, self-hosted."
- Summary, muted, `max-w-2xl` (`:279-284`): "Connect TradingView, Amibroker or your own Python code, or build strategies visually with no code. Trade options from the chain to multi-leg execution with built-in risk management. Chart, scalp and analyse on one live feed, and test everything in Sandbox mode first, across 30+ brokers on your own server."
- Buttons (`:285-298`), large (40): "Login" (primary, LogIn icon, to `/login`), "Download" (outline, Download icon, to `/download`). Stacked below 640, in a row from 640.

Integrates With (`:303-317`)

- Label "Integrates With" (uppercase, amber, `:304-306`).
- 16 plain pills, not links, in source order (`:39-56`, `:307-316`): Amibroker, TradingView, GoCharting, Python, MetaTrader, N8N, Java, Go, .NET, Node.js, Rust, ChartInk, Excel, Google Sheets, OpenClaw, Telegram.

One platform, many desks (`:320-349`)

- Badge "One platform, many desks" with a Server icon (`:322-325`).
- H2 (`:326-329`): "Not just an algo trading platform." then, muted, "A complete trading desk."
- Lede (`:330-333`): "Execution is only the starting point. Charting, no-code strategy building, options analytics, scalping and sandbox testing all run inside the same self-hosted stack."
- Six cards, not links (`:65-96`, `:336-348`), icon, title, text:
  1. Server, "Self-hosted algo trading": "A unified broker API and execution engine on your own server, driven from TradingView, Amibroker, ChartInk, Excel, Python or MCP." (`:66-70`)
  2. CandlestickChart, "Charting platform": "Chart-based trading in the built-in terminal: fire and manage orders from the chart itself, with 102 indicators on real market data." (`:71-75`)
  3. Blocks, "No-code strategy builder": "Flow is a drag-and-drop canvas: wire 63 node types from triggers to indicators, conditions and orders, then activate it to run on its own." (`:76-80`)
  4. Sigma, "Options trading platform": "20 built-in tools: option chain, Greeks, OI tracker, max pain, vol surface, GEX, IV smile, straddles and arbitrage, plus portfolio and SIP backtesters." (`:81-85`; the number is `tools.length`, 20 entries in `lib/tools.ts:16`)
  5. Zap, "Scalping platform": "A keyboard-driven scalping terminal: arrow keys fire CE and PE orders, F6 flattens every position and F7 cancels every pending order." (`:86-90`)
  6. ShieldCheck, "Sandbox testing": "Analyzer mode runs any strategy against real market data with 1 crore of sandbox capital and exchange-aligned auto square-off." (`:91-95`)

Made for AI (`:352-444`)

- Badge "Made for AI" with a Sparkles icon (`:354-357`).
- H2 "Trade & Research With Your AI" (`:358-360`).
- Lede (`:361-364`): "Two simple ways to bring AI into your trading - talk to your account like a trading desk, or give your AI a toolkit to chart, scan, and backtest for you."
- Card "OpenAlgo MCP" (`:369-405`), not a link: Bot icon; title with a trailing ArrowRight that nudges on hover (`:376-379`); kicker "Trade by Chatting" (`:380-382`); text "Connect your OpenAlgo account to Claude, Cursor, Windsurf, or ChatGPT. Place orders, check positions, and pull live prices by simply asking - no dashboards, no clicks." (`:385-389`); tags "25+ built-in actions", "Claude / Cursor / Windsurf / ChatGPT", "Runs on your computer" (`:391-395`).
- Card "OpenAlgo Skills" (`:408-442`), not a link: Wand2 icon; title with the same ArrowRight (`:415-418`); kicker "Chart, Scan & Backtest" (`:419-421`); text "Ready-made trading abilities you can drop into your AI assistant - charts, scanners, custom indicators, and backtests with real brokerage costs. Works with 40+ AI apps." (`:424-428`); tags "100+ indicators", "12 ready-made strategies", "India / US / Crypto" (`:430`).

Footer: as 0.5 (`:448`).

Fields, tables, tabs, filters, dialogs, toasts: none. States: static page; no empty, loading or error state of its own. Live: the theme button flips light and dark at once; the footer version appears when `/auth/app-info` answers; the sessions tag only with a broker session.

### 1.4 Markets

Does not handle crypto (0.2). No currency, no figures, no exchange codes. Nothing changes per market.

### 1.5 Today's layout and what is wrong with it

Classes: header sticky 64; container `mx-auto px-4` (Tailwind v4 container: max width 1280 at 1440); hero `pt-20 pb-16 sm:pt-28 sm:pb-20`, `max-w-4xl` (896) centred, H1 `text-5xl sm:text-6xl lg:text-7xl` (48, 60, 72), audience `text-lg sm:text-xl`, summary `text-base sm:text-lg`, buttons `flex-col sm:flex-row`; integrations `py-12 sm:py-16`, centred wrap `max-w-4xl`; desks `py-16 sm:py-20`, head `max-w-3xl`, grid `sm:grid-cols-2 lg:grid-cols-3` in `max-w-6xl` (1152); AI grid `md:grid-cols-2`; links in the header from `lg` (1024), wordmark from `sm` (640).

For a trader (positions estimated from the classes, not measured in a browser):

- Narrow centred column: at 1440 the hero text sits in 896 px with about 272 px empty each side; cards are capped at 1152.
- Scroll-heavy first screen: at 1440 x 900 the hero plus the integrations ribbon take the whole fold (the ribbon ends near y 900); the six desks, the actual product, start below it.
- The daily action is weak: Login exists only in the hero, not in the header or the phone menu sheet. On a 390 phone the stacked buttons put Login at about y 800 and Download below the fold.
- Weak hierarchy by colour: amber, emerald and purple tints, a glowing dot, a primary-coloured H1 line and a primary-coloured audience line compete; none of it carries meaning.
- False affordance: both AI cards show an arrow that moves on hover, but the cards are not links.
- Two copies of the header have already drifted (FAQ lost Varsity); the menu sheet's logo row has no padding.
- The theme button in Analyze looks active and does nothing.

### 1.6 Proposed v3 layout

Changed on 19 Dec 2026 by owner decisions 103 and 104 (see `recon/owner-decisions.md`): Home is now main's centred sections, one after another, with Integrates With as one panel of grouped rows. The split hero below is the earlier drawing.

**Desktop 1440** (drawn as PageHome Ca5E; keep it): tape (Analyzer) / PublicHeader Ca59 `page=home` 56 / hero band split: copy column 720 (pill, H1 48/52 with "Trading Platform" in text2, audience line 18/28 in text, summary 16/24 text2, Login primary 44 + Download outline 44) beside the Integrates With 4 x 4 grid on hairlines / desks section: head (micro label, 30/36 title, lede) then a 3 x 2 grid of 480 tiles on hairlines / Made for AI: head then two 720 tiles / PublicFooter Ca5A.

Reason: the hero copy keeps a readable 720 measure while the right half, empty today, carries the integrations list, which pulls the desks up to the fold. Login is the one primary because it is the daily action; Download is outline here because the header already carries Download as primary.

**Tablet 1024 x 768** (PaD):

- PublicHeader `device=tablet`: same as desktop (links show from 1024), gutter 24, Download primary 32, theme IconButton 32.
- Hero band, 24 gutter, 32 vertical padding, split 576 | 448 on a vertical hairline: copy column as desktop (H1 48/52, audience 18/28, summary 16/24, buttons 44 side by side); the integrations column is a 2 x 8 grid of 40 rows on hairlines under the "Integrates With" micro label (a 4 x 4 grid would give 112 px cells, too narrow for "Google Sheets").
- Desks: head full width (micro label, title 30/36, lede 16/24 at 720 measure), then a 3 x 2 grid of tiles 341 / 341 / 342 wide on hairlines, 24 padding, icon box 32, title 18/28, text 14/20 text2.
- Made for AI: head, then two 512 tiles on a hairline (icon box 40, title 24/32, kicker micro label, text 14/20, three neutral Tags CaT `mono=false` wrapping).
- PublicFooter `device=tablet`: the desktop single row fits at 1024 (gutter 24).
- At 768 portrait (only if a portrait board is drawn): header links fold into the menu button, hero copy full width with the integrations 4 x 4 grid under it, desks 2 x 3, AI tiles stacked.

**Phone 390 x 844** (PaJ):

- PhoneStatusBar Ca55 (62).
- PublicHeader `device=phone`, 56, gutter 16: menu IconButton Ca1D 44 (`menu`), logo 24, wordmark "OpenAlgo" 18/28 600 (fits at 390; the source hides it below 640, see 6.2), spacer, Download Button CaS primary at a 36 visual in a 44 hit area, theme IconButton 44.
- Hero, 24 top padding: pill as a 44-high link row that wraps to two lines (micro label style, "New Here", a 1 x 12 divider, "Learn Free on Open Varsity, 13 Courses", arrow-right 16); H1 30/36 two lines; audience line 16/24 text; summary 14/20 text2; Login (primary 44) and Download (outline 44) side by side, each half the width (171), so both sit above the fold.
- Integrates With: micro label, then a 2 x 8 grid of 36 rows on hairlines (plain text; these are not targets).
- Desks: one column of six rows on hairlines, each 16 padding: icon box 32 at left, title 16/24 600 and text 14/20 text2 at right (horizontal rows save about a third of the height of stacked tiles).
- Made for AI: head (micro label, title 24/32, lede 14/20), then the two tiles stacked full width, tags wrapping.
- PublicFooter `device=phone`: left aligned stack on canvas with a top hairline, 16 padding: "Copyright 2026 | www.openalgo.in"; "Open Source Algo Platform for Everyone"; the version Tag (and sessions Tag when present); the four social links as text in a row of four 44-high targets (GitHub, Discord, X, YouTube).
- State `menu-open`: the menu sheet (6.1).

Primary action on every device: Login (hero). Above the fold on the phone: both hero buttons (about y 540 to 584 including the status bar).

### 1.7 Sample data

No user data on this page. Version tag `v2.0.4.2` (`openalgo/utils/version.py:4`, matches StatusStrip). Sessions tag hidden (signed-out visitor); if a "signed in" variant is wanted, "3 sessions". Tools count 20, Varsity courses 13 (both from the source). Theme glyph: Sun in Live dark, Moon in Live light, Sun at 50% in Analyzer (the saved mode in the sample is dark). Menu-open board: current row Home.

---

## 2. `/faq` FAQ (`pages/Faq.tsx`)

### 2.1 Who comes here and what they come to do

A prospective user or a new self-hoster checking the things that decide whether OpenAlgo is for them: which brokers, what it costs, how secure it is, why the broker login is daily, what the licence allows. They scan the questions, open one or two answers, and leave for the docs, Discord or GitHub when the answer is not here (`community-support.md`).

### 2.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Header; title band; all four categories with all 15 questions (the drawn board achieves this) | Open answers push rows down; Need More Help; footer |
| 1024 x 768 | Header; title band; all four categories in a 2 x 2 grid; target all 15 questions (48 rows, 14/20 questions; if a row wraps, let it grow, never truncate) | Need More Help; footer |
| 390 x 844 | Status bar; header; title band; General (4 questions) and Costs & Security (3) | Features & Integration, Licensing & Usage, Need More Help, footer |

Answers live behind the accordion, as today. Nothing else needs hiding.

### 2.3 Inventory

Page title and header actions: tab title "FAQ | OpenAlgo"; header as 0.5 with FAQ's five links (Home, FAQ, Community, Roadmap, Docs; no Varsity) and the menu sheet without Varsity.

Title band (`Faq.tsx:280-286`): H1 "Frequently Asked Questions" (`text-4xl lg:text-5xl`, `:281`); subtitle "Find answers to common questions about OpenAlgo, its features, security, and licensing." (`:282-285`).

Categories (`:289-318`): four cards in one column, each a title (`:293`), a description (`:294-302`) and an accordion (`:305`) with `type="single" collapsible`: within a category one answer is open at a time and it can be closed; each category has its own accordion, so up to four answers (one per category) can be open at once. Trigger: question text left, ChevronDown right that turns 180 degrees when open, underline on hover (`components/ui/accordion.tsx:20-30`); answer in muted text (`Faq.tsx:309-311`). Nothing is open on load.

Questions and answers, verbatim (`Faq.tsx:32-128`):

**General**, description "Basic information about OpenAlgo" (`:295`)

1. "What is OpenAlgo?" (`:37`): "OpenAlgo is an open-source algorithmic trading platform that provides a unified API layer across 36 broker plugins: 35 securities integrations and Delta Exchange for crypto derivatives. It enables seamless integration with TradingView, Amibroker, Excel, Python, and AI agents, allowing traders to automate their trading strategies without being locked into a single broker."
2. "Which brokers are supported?" (`:42`): "OpenAlgo supports 36 broker plugins: 5 Paisa, 5 Paisa (XTS), Alice Blue, Angel One, Arrow, CompositEdge, Definedge, Delta Exchange, Dhan, Dhan (Sandbox), Firstock, Flattrade, Fyers, Groww, HDFC Securities, HDFC Sky, Ibulls, IIFL, IIFL Capital, IndMoney, JainamXts, Kotak Securities, Motilal Oswal, mStock by Mirae Asset, Nubra, Paytm Money, Pocketful, RMoney, Samco, Shoonya (Finvasia), TradeSmart, Tradejini, Upstox, Wisdom Capital, Zebu and Zerodha. Delta Exchange is a crypto exchange; the rest are Indian brokers. New brokers are being added regularly." (Owner decision 18 Dec 2026: at implementation this answer adds CoinDCX, the right count, and "Delta Exchange and CoinDCX are crypto exchanges"; text only.)
3. "What are the system requirements?" (`:47`): "OpenAlgo requires Python 3.12 or higher and Node.js 20+ for the frontend. It runs on Windows, macOS, and Linux. For optimal performance, we recommend at least 4GB RAM and a stable internet connection. The application uses SQLite by default, making it lightweight and easy to deploy."
4. "Where can I host OpenAlgo?" (`:52`): "OpenAlgo can be hosted locally on your personal computer, on a VPS (Virtual Private Server), or in the cloud. Popular options include AWS, Google Cloud, DigitalOcean, or any Linux VPS provider. For Indian traders, hosting on an Indian VPS ensures low latency connections to broker servers."

**Costs & Security**, description "Pricing, security, and compliance details" (`:296-297`)

5. "What are the costs involved?" (`:62`): "OpenAlgo is completely free and open-source under the AGPL license. There are no licensing fees, subscription costs, or hidden charges. You only pay for your hosting infrastructure (if using cloud/VPS) and standard brokerage charges from your broker. Self-hosting on your own computer is completely free."
6. "How secure is OpenAlgo?" (`:67`): "Security is a top priority. OpenAlgo stores API credentials locally on your machine with encryption. It uses HTTPS for all communications, implements CSRF protection, rate limiting, and secure session management. Since it runs on your own infrastructure, you have complete control over your data. We recommend using strong passwords and enabling 2FA where available."
7. "Why do I need to login daily?" (`:72`): "Daily login is required by Indian brokers for security compliance. Broker sessions typically expire at the end of each trading day or after a set period (usually around 3 AM IST). This is a regulatory requirement, not an OpenAlgo limitation. The platform makes re-authentication quick and easy with TOTP support for most brokers."

**Features & Integration**, description "Platform capabilities and integrations" (`:298-299`)

8. "Which platforms can I integrate with OpenAlgo?" (`:82`): "OpenAlgo integrates with TradingView (via webhooks), Amibroker (via AFL), GoCharting, ChartInk, MetaTrader, Excel, Google Sheets, Python, Node.js, Go, N8N, and any platform that can send HTTP webhooks. You can also use the REST API directly from any programming language."
9. "Does OpenAlgo support sandbox trading?" (`:87`): "Yes! OpenAlgo includes an Analyzer/Sandbox mode with sandbox capital of Rs. 1 Crore. This allows you to test strategies in a realistic environment with proper margin calculations, auto square-off at exchange timings, and complete isolation from live trading. Perfect for testing before going live."
10. "Can I run multiple strategies simultaneously?" (`:92`): "Yes, OpenAlgo supports running multiple strategies simultaneously. You can create different webhook endpoints for different strategies, manage them independently, and monitor their performance through the dashboard. The Action Center allows you to control execution modes for each strategy."
11. "Does OpenAlgo provide real-time market data?" (`:97`): "Yes, OpenAlgo includes a unified WebSocket server that streams real-time market data from your broker. This data is used for live position tracking, P&L updates, and can be accessed by your strategies. The data is normalized across all brokers for consistent handling."

**Licensing & Usage**, description "License terms and usage guidelines" (`:300-301`)

12. "Can I use OpenAlgo for my proprietary trading strategies?" (`:107`): "Yes, you can use OpenAlgo for your personal or proprietary trading strategies. The AGPL license allows free use for personal trading. However, if you modify OpenAlgo and provide it as a service to others, you must make your modifications open source."
13. "Can I rebrand OpenAlgo for commercial use?" (`:112`): "Under the AGPL license, you can modify OpenAlgo, but any derivative work must also be open source and credit the original project. For commercial licensing options that allow rebranding without open-source requirements, please contact the OpenAlgo team."
14. "Can I charge others for using my OpenAlgo setup?" (`:117`): "If you provide OpenAlgo as a service to others (even if modified), the AGPL license requires you to share your source code. For commercial service offerings without this requirement, commercial licensing options are available."
15. "Can I integrate OpenAlgo with GPT/AI assistants?" (`:122`): "Yes! OpenAlgo provides REST APIs that can be called from AI assistants, chatbots, or any automated system. You can build AI-powered trading assistants that use OpenAlgo to execute trades based on natural language commands or AI analysis."

Need More Help? (`:321-385`): H2 "Need More Help?" (`:322`), three centred cards (`md:grid-cols-3`, `:323`):

- BookOpen icon, "Documentation", "Comprehensive guides and API references", outline button "Read Docs" to `https://docs.openalgo.in`, new tab (`:324-339`).
- MessageCircle icon, "Discord Community", "Join our active community for support", outline "Join Discord" to `https://openalgo.in/discord` (`:341-356`).
- GitHub mark (inline svg), "GitHub", "Report issues or contribute to the project", outline "View GitHub" to `https://github.com/marketcalls/openalgo` (`:358-383`).

Footer: as 0.5 (`:390`).

Fields, tables, tabs, filters, dialogs, toasts: none. States: static; the only state is which answers are open. Live: none beyond the theme button and the footer.

### 2.4 Markets

Does not handle crypto (0.2). Copy mentions Delta Exchange and Indian specifics as fixed text; keep verbatim.

### 2.5 Today's layout and what is wrong with it

Classes: header as Home; `container mx-auto px-4 py-12` (`:278`); centred title `text-4xl lg:text-5xl`, subtitle `max-w-2xl`; categories `max-w-4xl mx-auto space-y-8` (896, one column, `:289`); help `max-w-4xl mt-16`, `grid md:grid-cols-3 gap-6` (`:321-323`).

For a trader (estimates from the classes):

- Narrow centred column: 896 px of 1440, about 272 px empty each side.
- Scroll-heavy: the four category cards are stacked, each with its own card header, so at 1440 x 900 only General and part of Costs & Security are visible, about 6 of the 15 questions; Need More Help is about two screens down.
- Weak scanning: the categories cannot be compared side by side, and the question text is the same weight as everything else.
- Open state is subtle: only the chevron turns.

### 2.6 Proposed v3 layout

**Desktop 1440** (drawn as PageFaq Ca5K; keep it): tape / PublicHeader `page=faq` / title band (48/52 title, 16/24 subtitle on one line) / the four categories as a 2 x 2 grid on hairlines in source order (General | Costs & Security, then Features & Integration | Licensing & Usage), each a 18/28 title, 14/20 description, then 56 rows (16/24 question, chevron-down 16 at right); an open row gets a 2px accent rule at its left edge, chevron-up and the answer in 16/24 text2 / Need More Help: three tiles on hairlines with outline 32 buttons / PublicFooter.

Reason: four short lists side by side fit all 15 questions above the fold, so a visitor can scan every question without scrolling, and the open answer pushes only its own column down.

**Tablet 1024 x 768** (PaD):

- PublicHeader `device=tablet` (links visible).
- Title band, 24 gutter, 32 vertical padding: title 48/52 (fits one line at 976), subtitle 16/24 one line.
- Categories: 2 x 2 grid of 512 cells on hairlines, 24 padding; head 18/28 title plus 14/20 description; rows 48 high with the question at 14/20 500 and a chevron in a 44 target. This puts all 15 rows above 768 when no question wraps; "Can I use OpenAlgo for my proprietary trading strategies?" is the longest (57 characters) and fits at 14/20 in about 420 px. If it wraps, the row grows.
- Need More Help: three tiles of 341 / 341 / 342 on hairlines; icon 24 text2, title 18/28, text 14/20, outline Button 36.
- PublicFooter `device=tablet`.
- State `answer-open`: one open answer (14/20 text2 under the question, 2px accent left rule, chevron-up).

**Phone 390 x 844** (PaJ):

- PhoneStatusBar, PublicHeader `device=phone` (menu, wordmark, Download, theme).
- Title band, 16 gutter, 24 padding: title 30/36 (two lines), subtitle 14/20.
- Categories stacked in source order, each: head on the canvas ground with a bottom hairline (18/28 title, 14/20 description, 16 padding), then rows of at least 56 (question 16/24 500, wraps; chevron in a 44 target at right; grid separators). Open row: accent left rule, chevron-up, answer 14/20 text2 with 16 side padding.
- Need More Help: title 24/32, then three stacked tiles, each icon, title, text and a full-width outline Button 44 ("Read Docs", "Join Discord", "View GitHub").
- PublicFooter `device=phone`.
- States: `answer-open` with "What is OpenAlgo?" open; `menu-open` (sheet without Varsity, current row FAQ).

No primary button in the body (as the source). The header Download is the page's only ink fill.

### 2.7 Sample data

Static copy only. Open question on state boards: "What is OpenAlgo?" (as on desktop). Version tag `v2.0.4.2`; sessions hidden.

---

## 3. `/download` Download (`pages/Download.tsx`)

### 3.1 Who comes here and what they come to do

A trader who wants OpenAlgo without a server downloads OpenAlgo Desktop for their computer (`openalgo-desktop/README.md`, `download-and-system-requirements.md`); a trader who already runs OpenAlgo downloads a companion app (FastScalper, the Chrome Plugin or the Excel Add-in) and checks what it needs from their OpenAlgo. They arrive from Home's header or hero, the menu sheet, or the 404 and 500 pages' quick links, pick their operating system, and click one download button.

### 3.2 Priority

| Viewport | Must be above the fold | Can sit lower |
| --- | --- | --- |
| 1440 x 900 | Title, intro, the four jump buttons; OpenAlgo Desktop head (name, v1.0.5, AGPL-3.0, Release notes, description), the OS tabs and the whole download table (primary first row), Good to know; its three feature lists at the right | Before you use a companion app, the three companions |
| 1024 x 768 | Title band with intro and jump buttons; OpenAlgo Desktop head, OS tabs and the whole download table | Its feature lists (right column, partly), the companions |
| 390 x 844 | Status bar; title; intro; the four jump buttons; OpenAlgo Desktop head and description; the OS switch; the first download row (the primary) | Remaining rows, lists, Good to know, companions |

The OS tabs already hide the other systems' rows. No new disclosures: on narrow screens the download table moves above the feature lists so the action comes first.

### 3.3 Inventory

Page title and header actions: tab title "Download | OpenAlgo". No header, no footer, no theme button, no back link (`Download.tsx:562-617`).

Title band (`:565-580`):

- H1 "Download OpenAlgo", "OpenAlgo" in the primary colour, centred (`:565-567`).
- Intro (`:568-572`): "OpenAlgo Desktop runs the whole platform on your own computer. FastScalper, the Chrome Plugin and the Excel Add-in are companion apps that place orders through an OpenAlgo you already run, on your computer or on your server."
- Jump row, `nav aria-label="Downloads"`, outline small buttons to in-page anchors (`:574-580`): "OpenAlgo Desktop" (`#openalgo-desktop`), "FastScalper Desktop" (`#fastscalper`), "Chrome Plugin" (`#chrome-plugin`), "Excel Add-in" (`#excel-addin`). Each target card has `scroll-mt-24` (96 px offset, `:486`).

Product card anatomy (`ProductDownloads`, `:482-560`), in source order:

1. Head (`:487-504`): name `text-2xl` (`:491`); Badge secondary "v{version}" (`:492`); Badge outline licence (`:493`); description (`:495`); at right "Release notes" outline small button with ExternalLink icon, new tab to the GitHub release (`:497-502`). Stacks below 640.
2. Feature lists, grid `sm:grid-cols-2 lg:grid-cols-3` (`:506-510`): each a 14 semibold title over a bulleted muted list (`ListBlock`, `:457-480`).
3. "Requirements" and "How to install" (numbered), grid `sm:grid-cols-2`, when present (`:512-521`).
4. OS tabs when the product has per-OS installers (`:523-545`): three equal triggers (`grid w-full grid-cols-3`, `:528`) "Windows" (Monitor icon), "macOS" (Apple icon), "Linux" (a circle svg) (`PlatformLabel`, `:398-423`), each holding a download table. Default tab from the browser (`detectPlatform`, `:390-396`): user agent containing "mac" gives macOS (this includes iPhone and iPad), "linux" without "android" gives Linux, anything else Windows (Android included). Each product keeps its own tab state (`:483`).
5. Or a single download table for products with one file (`:547`).
6. "Good to know" list when present (`:549`).
7. Checksum line when present (`:551-556`): "To check a download, compare its checksum with SHA256SUMS.txt." ("SHA256SUMS.txt" a link).

Download table (`DownloadTable`, `:425-455`), bordered:

| Column | Header | Align | Content |
| --- | --- | --- | --- |
| 1 | Platform | left | platform text, `font-medium`, wraps (`:439`) |
| 2 | Version | left | "v{version}", hidden below 640 (`:432`, `:440`) |
| 3 | Download | right | small primary button, Download icon + label, opens the file URL in a new tab (`:441-447`) |

Rows and lists per product (`:80-386`):

**OpenAlgo Desktop** (`:81-177`): version "1.0.5" (`:69`), licence "AGPL-3.0" (`:85`), description "OpenAlgo on your own computer. Install, sign in, connect your broker and trade. There is no server to set up, no Python to install and no .env file: every setting and credential is entered inside the app." (`:86-87`).

- Windows: "Windows 10 / 11 (x64)", "Download EXE" (`:92-96`).
- macOS: "macOS Apple Silicon (M1 and later)", "Download DMG"; "macOS Intel", "Download DMG" (`:98-109`).
- Linux: "Ubuntu / Debian x64", "Download DEB"; "AppImage x64", "Download AppImage"; "Ubuntu / Debian ARM64", "Download DEB"; "AppImage ARM64", "Download AppImage" (`:110-131`).
- "Works like OpenAlgo web" (`:135-140`): "The same screens, REST API and market data WebSocket, on the same addresses (127.0.0.1:5000 and 8765)." / "Connects to all 38 brokers of OpenAlgo web, Delta Exchange for crypto among them." / "TradingView, Amibroker, Excel, the Python SDK and MCP clients connect to it unchanged."
- "Built in" (`:143-150`): "Strategy module with stop, target and trailing stop rules." / "Flow, the no-code workflow builder, new in 1.0.5." / "Charting terminal and scalping terminal." / "Options tools: option chain, Greeks, OI tracker, strategy builder and more." / "Sandbox mode (analyzer mode) for trying a strategy without real orders."
- "Safety" (`:153-158`): "Broker credentials and keys are stored encrypted, with a key locked by your OpenAlgo password." / "Updates are signed and checked before they install." / "Free and open source."
- "Good to know" (`:161-176`): "The installers are not code-signed yet, so Windows and macOS show a warning the first time the app is opened." / "On an Apple Silicon Mac, if macOS says the app "is damaged and can't be opened", the file is not damaged: the app is not yet notarized by Apple. Do not move it to the Trash. In Terminal, run `xattr -dr com.apple.quarantine "/Applications/OpenAlgo Desktop.app"` and open the app again. Step by step guide." ("Step by step guide" links to the docs' install-on-macos page) / "Python Strategies stay on OpenAlgo web." / "Already installed? OpenAlgo Desktop offers new versions as an in-app update."
- Checksum line (`:89`, `:551-556`).

**Before you use a companion app** (`:585-609`, dashed-border card between OpenAlgo Desktop and the companions): title "Before you use a companion app"; description "FastScalper, the Chrome Plugin and the Excel Add-in need these from your OpenAlgo. OpenAlgo Desktop needs none of them: it is OpenAlgo."; numbered: "OpenAlgo running, on this computer or on your server." / "An API key, from the API Key page." ("API Key" an internal link to `/apikey`) / "The host URL of your OpenAlgo, for example `http://127.0.0.1:5000`." / "Your broker logged in to OpenAlgo."

**FastScalper Desktop** (`:178-255`): version "0.1.0" (`:74`), licence "MIT", description "A lightweight desktop app for quick scalping orders. It sends every order through your OpenAlgo, so it works with whichever broker you are logged in to." (`:183-184`).

- Windows: "Windows (MSI)", "Download MSI"; "Windows (EXE)", "Download EXE". macOS: "Mac Universal", "Download DMG"; "Mac Universal (Portable)", "Download ZIP". Linux: "Ubuntu / Debian", "Download DEB"; "Fedora / Red Hat", "Download RPM"; "AppImage", "Download AppImage" (`:186-228`).
- "Trading": "One-click Long Entry, Long Exit, Short Entry and Short Exit (LE, LX, SE, SX)." / "CNC, MIS and NRML products." / "Voice alerts confirm each order, and can be turned off." "Settings": "API key and host URL of your OpenAlgo." / "Exchange and product." / "Settings are kept between sessions." "Platforms": "Windows." / "Intel and Apple Silicon Macs (one universal build)." / "Ubuntu, Debian and Fedora." (`:229-254`). No requirements, steps or notes.

**Chrome Plugin** (`:256-304`): version "1.0" (`:77`), licence "MIT", description "Trade from your browser. The extension adds a small row of LE, LX, SE and SX buttons to any web page you are reading, and sends each order to your OpenAlgo." (`:261-262`).

- One file: "Chrome extension (Windows, macOS, Linux)", "Download ZIP" (`:264-270`).
- "What it does": "Long Entry, Long Exit, Short Entry and Short Exit buttons on any web page." / "A compact bar you can drag anywhere on the screen." / "A notification after each order, so you see the result at once." "Settings": "Host URL and API key of your OpenAlgo." / "Symbol, exchange (NSE, BSE, NFO, BFO, MCX, CDS), product (MIS, NRML, CNC) and quantity." (`:271-287`).
- "How to install" (`:288-300`): "Download `openalgo-chrome.zip` and unzip it." / "Open `chrome://extensions` in Chrome." / "Turn on Developer mode, at the top right." / "Click Load unpacked and select the unzipped `openalgo-chrome` folder." / "Open the extension settings from its menu (the three vertical dots), fill in every field and click Save before placing an order."
- "Good to know": "The extension is not on the Chrome Web Store yet, which is why it is loaded with Developer mode." (`:301-303`).

**Excel Add-in** (`:305-385`): version "1.0.7" (`:78`), licence "MIT", description "Trade and analyse from Microsoft Excel. 82 worksheet functions cover orders, market data, option chains and Greeks, and stream live prices into cells." (`:310-311`).

- One file: "Windows installer (32-bit and 64-bit Excel)", "Download EXE" (`:313-319`).
- "Orders": "Place, modify and cancel orders from a cell." / "Smart, basket, split, options and GTT orders, and closing positions." "Market data and options": "Quotes, market depth and historical candles." / "Live LTP, quote and depth streamed into cells." / "Option chain, Greeks and synthetic futures." "Account": "Funds, order book, trade book, positions, holdings and margin." / "Switch between sandbox mode and live trading." / "Telegram and WhatsApp notifications." (`:320-344`).
- "Requirements" (`:345-354`): "Windows with Microsoft Excel (Microsoft 365 recommended)." / "The .NET 8 Desktop Runtime." (".NET 8 Desktop Runtime" a link).
- "How to install" (`:355-369`): "Install the .NET 8 Desktop Runtime, then restart your computer." / "Run `OpenAlgoSetup.exe`. It picks the 32-bit or 64-bit add-in to match your Excel." / "In any cell, enter `=oa_api("your_api_key")` once. If OpenAlgo is not at http://127.0.0.1:5000, add the address: `=oa_api("your_api_key", "v1", "https://your-host")`. The key is saved for later sessions."
- "Good to know" (`:370-384`): "An order formula sends its order whenever Excel calculates it. `=oa_trading_enabled(FALSE)` stops order functions from sending, for example before a full recalculation." / "Upgrading from 1.0.6 or earlier? A few function names changed: the release notes list the old and new names." / "Every function is described in the Excel documentation." ("Excel documentation" a link).

Inline code (`Code`, `:48-54`) is a mono chip on the muted ground; text links (`ExternalTextLink`, `:56-67`) are primary-coloured and open a new tab.

Fields, filters, dialogs, toasts: none. Tabs: the OS tabs above. States: static; no loading, empty or error state (the files are links). Live: none; the default tab is set once from the user agent.

### 3.4 Markets

Does not handle crypto (0.2). The Chrome Plugin's settings line lists Indian exchanges and products as fixed copy; keep verbatim.

### 3.5 Today's layout and what is wrong with it

Classes: `container mx-auto max-w-4xl px-4 py-8` (896, `:564`); centred H1 `text-4xl`, intro `max-w-2xl`; jump row `flex-wrap justify-center`; cards `space-y-8`; card head `flex-col sm:flex-row`; lists `sm:grid-cols-2 lg:grid-cols-3`; requirements and steps `sm:grid-cols-2`; tabs a three-column grid; the Version column `hidden sm:table-cell`.

For a trader (estimates from the classes):

- No frame: no logo, no header, no footer, no theme button, no route back to Home or FAQ.
- Narrow centred column: 896 px of 1440.
- Every download button is primary: with the Windows tab, five filled buttons are visible across the page, nine with Linux, so the one that matters (your system's installer) does not stand out.
- The action is buried: in each card the feature lists, requirements and install steps come before the tabs and the table. At 1440 the OpenAlgo Desktop table starts near the fold; on a 390 phone the three lists stack first and the first download row is about two screens down.
- Phone: the Version column disappears, the jump buttons wrap into three rows, the card header stacks.

### 3.6 Proposed v3 layout

Changed on 19 and 20 Dec 2026 by owner decisions 107, 109 and 110: Download is now main's layout, one card per app in a centred 896 column, with the latest releases (OpenAlgo Desktop 1.0.13, FastScalper 0.1.1, Chrome Plugin 2.0.1, Excel Add-in 1.0.7), it opens with the public header (Download current) and it ends with the footer. The drawing below is the earlier one.

**Desktop 1440** (drawn as PageDownload Ca5T; keep it): tape / title band (48/52 "Download OpenAlgo" with "OpenAlgo" in text2, the four outline 32 jump buttons, the intro at the right) / OpenAlgo Desktop in two 720 columns: left the head (name, v1.0.5 and AGPL-3.0 Tags, Release notes), description, Windows | macOS | Linux Tabs Ca1J over the download table (first row primary, the rest secondary), Good to know and the SHA256SUMS.txt line; right the three feature lists / "Before you use a companion app" as a canvas band with its four numbered steps / the three companions in 480 columns: head, download table (secondary 28 buttons) above the feature lists, Requirements, How to install, Good to know. No header, no footer (as the source).

Reason: the download for your system is the only thing most visitors need; it gets the one ink button and sits in the first screen, while the explanation sits beside it instead of above it.

**Tablet 1024 x 768** (PaD):

- Tape (Analyzer). No header or footer (see 6.2 for the open decision).
- Title band, 24 gutter, 32 padding, bottom hairline: row 1 title 48/52; row 2 the intro (16/24, 560 measure) at left and the four jump buttons as a 2 x 2 grid of outline 36 buttons at right (416 wide).
- OpenAlgo Desktop: two columns on a vertical hairline, 560 | 416. Left: head (name 24/32, v1.0.5 and AGPL-3.0 Tags, Release notes outline 32 at right), description 14/20, Tabs Ca1J size 40 stretch, the download table (32 header band with micro labels Platform, Version, Download; 44 rows; first row's Button primary 32, others secondary 32), Good to know, the checksum line. Right: "Works like OpenAlgo web", "Built in", "Safety".
- "Before you use a companion app": full-width canvas band, title 18/28, description 14/20, steps in two columns.
- Each companion as a full-width band in the same 560 | 416 split: left head, description, (FastScalper's own OS Tabs), download table (secondary 32); right feature lists, Requirements, How to install, Good to know. (Three 341 columns are too narrow for "Mac Universal (Portable)" beside a "Download AppImage" button.)
- Default tab on tablet boards: macOS (an iPad reports Mac, `:393`).

**Phone 390 x 844** (PaJ):

- PhoneStatusBar (62), tape under it in Analyzer.
- Title band, 16 gutter, 24 padding: title 30/36 one line; intro 14/20; the four jump buttons as a 2 x 2 grid of outline 44 buttons (all four stay visible; a scrolling row would hide two).
- OpenAlgo Desktop, in this order: name 24/32; a row with the v1.0.5 and AGPL-3.0 Tags and Release notes (outline 44, external-link icon) at right; description 14/20; the OS switch as Segmented Ca1I size 44 stretch, options "Windows", "macOS", "Linux" (`mono=false`; Tabs Ca1J stops at 40); the download table with two columns, Platform (wraps) and Download (Button 44: first row primary, others secondary), rows at least 56, Version hidden as in the source; then the three feature lists stacked; Good to know; the checksum line.
- "Before you use a companion app" band.
- Each companion stacked the same way: head, description, OS switch (FastScalper), download table, lists, Requirements, How to install, Good to know.
- Default tab on phone boards: macOS (iPhone reports Mac, `:393`). The Android variant, if drawn, shows Windows.

Primary action on every device: the first row of OpenAlgo Desktop's current OS. On the phone it ends at about y 720 to 780 with the status bar, above the 844 fold.

### 3.7 Sample data

Versions and file names are the source's constants, not sample: OpenAlgo Desktop 1.0.5, FastScalper Desktop 0.1.0, Chrome Plugin 1.0, Excel Add-in 1.0.7. OS states: desktop default Windows, plus macOS and Linux states (as drawn); tablet default macOS; phone default macOS, plus one Windows (Android) state board. Addresses in the copy are the source's own (`127.0.0.1:5000`, `8765`, `your_api_key`, `https://your-host`); add no others.

---

## 4. New pieces and boards for tablet and phone

### 4.1 Pieces to draw

1. **PublicHeader Ca59, `device=tablet` and `device=phone`.** Tablet: desktop layout, gutter 24. Phone: 56 high, canvas ground, bottom hairline; menu IconButton 44 at left (the source puts the menu button before the logo), logo 24, wordmark, spacer, Download primary (36 visual, 44 hit), theme IconButton 44. Analyzer: theme button at 50%. Below 1024 (portrait tablet and phone) there are no text links.
2. **Menu sheet (local, call it PublicMenuSheet).** The library PhoneMenuSheet Ca34 holds the app's rail groups and mode switches, not these links, so draw it locally in its style: a left sheet 320 wide (the source's `w-80`), full height, overlay ground, right hairline, overlay shadow, radius 12 on its free corners; scrim (`c.scrim`) over the rest of the page, header included. Top band 56: logo 24, "OpenAlgo" 18/28 600, close IconButton 44 (`x`) at right. Rows 44, 16 padding, Icon 20 text2 and 14/20 500 label, grid separators, in source order: Home (`house`), FAQ (`circle-question-mark`), Download (a full-width primary Button 44 with the `download` icon, the sheet's one primary), Varsity (`graduation-cap`, Home only), Community (`message-circle`, local path), Roadmap (`clipboard-list`), Docs (`book-open`). Current row (Home on `/`, FAQ on `/faq`): pressed ground and a 2px accent rule at its left edge, matching the header's current-link state.
3. **PublicFooter Ca5A, `device=phone`** as 1.6. Tablet uses the desktop row.
4. **Page layouts** inside PageHome Ca5E, PageFaq Ca5K, PageDownload Ca5T for `device=tablet` (1024) and `device=phone` (390), as sections 1.6, 2.6, 3.6. Add state `menu-open` to PageHome and PageFaq.
5. **Download table (local)** at tablet (44 rows, 32 buttons) and phone (2 columns, 56+ rows, 44 buttons). DataTable Ca2Z's action cells are 24 px icon or label buttons and cannot hold a labelled primary 44.
6. **FAQ rows (local)** at 48 (tablet) and 56 (phone), chevron in a 44 target.

### 4.2 Boards

- Tablet page PaD: three rows (Home, FAQ, Download), each three boards 1024 wide (Live dark, Live light, Analyzer, 120 apart), height fit-content, fold line at 768. States row: FAQ answer open (Live dark), Download Linux tab (Live light), Home at 768 portrait with the menu sheet open (Analyzer; this is the board that shows the folded header at tablet width).
- Mobile page PaJ: three rows of three boards 390 wide, fit-content, fold at 844, PhoneStatusBar at top. States row: Home menu open (Live dark), FAQ answer open (Live light), Download Windows (Android) tab (Analyzer).
- Lanes: the sign-in family drew from top 60000 on Pa7; keep this family between top 0 and about 20000 on PaD and PaJ and check `get_basic_info` for free space before placing.
- Optional, if the reviewer wants focus coverage: one board with a keyboard-focused FAQ question (2px accent ring, 2px offset).

---

## 5. Words and numbers

- Every visible string above is the source's, verbatim. Sentence case is the source's own except the CSS-uppercased kickers, which become micro labels.
- Copy with a spaced hyphen ("New Here - Learn Free...", "into your trading - talk to", "by simply asking - no dashboards", "assistant - charts") is source text; the spec bans em and en dashes, not hyphens. Keep it, except the pill, where the desktop board replaced the hyphen with a divider (listed in section 6).
- No currency, figures or market words on these pages; `WORDS-BY-MARKET.md` has nothing to apply.

---

## 6. Check against the drawn desktop

Compared with `registry/pages-public-site.json` (components Ca59, Ca5A, Ca5E, Ca5K, Ca5T and their notes). Items are grouped by what the notes say: missing, uncertain, or invented or changed. "Confirm" means the reviewer or owner decides; nothing here is a defect unless marked.

### 6.1 Missing from the drawn desktop (in the source, not drawn or not mentioned)

1. **Tablet and phone layouts and the menu sheet** (notes: "Not drawn yet"). This brief specifies them (sections 1.6, 2.6, 3.6, 4).
2. **Hover and focus states** (notes: "Not drawn yet"). Source hovers: accordion question underline (`accordion.tsx:24`), card border tints (Home, to be dropped), AI card arrow nudge.
3. **AI tile arrows.** Both AI titles carry a trailing ArrowRight (`Home.tsx:378`, `:417`); the notes list the tile parts without it. The cards are not links, and the spec forbids icons inside text, so leaving it out is right; confirm with the reviewer.
4. **Hero pill glow dot and arrow.** The pill has a green glowing dot (`Home.tsx:264`) and a trailing ArrowRight (`:269`); the notes describe the pill as "New Here / Learn Free on Open Varsity, 13 Courses" only. The arrow belongs (the pill is a link to Varsity); the dot should be neutral (text3) or dropped, since green means profit. Check the board.
5. **Footer tooltips and long names.** Discord, X and YouTube have titles "Join our Discord community", "Follow us on X", "Subscribe to our YouTube channel"; the X link's accessible name is "X (Twitter)" (`Footer.tsx:88`, `101`, `106`, `118`). The board shows "X"; keep the short visible label and carry the long names as annotations for implementation.
6. **Footer sessions tag icon.** The source tag has a Monitor icon before "{n} sessions" (`Footer.tsx:62`); the notes say only "an optional sessions tag". Draw it in the "signed in" variant if any.
7. **Version tag prefix.** The source prints "v" at 75% opacity before the version (`Footer.tsx:53-54`); check the tag reads "v2.0.4.2".
8. **Menu sheet screen-reader text.** "Open menu", "Navigation Menu", "Main navigation and quick access links", "Close" (`Home.tsx:121`, `127-128`; `sheet.tsx:71`): annotations, not visible copy.
9. **Download OS tab icons.** Monitor, Apple and a circle mark (`Download.tsx:398-423`) are dropped because Tabs Ca1J has no icon slot (notes). Labels unchanged. Confirm; at implementation the icons can stay.
10. **Download Version column on phone.** Hidden below 640 in the source (`:432`, `:440`); the phone layout keeps it hidden (3.6).
11. **Independent tab state.** OpenAlgo Desktop and FastScalper each keep their own OS tab (`:483`); the board's `state` prop moves both together. Fine for boards; note for implementation.
12. **Anchor offsets.** The jump buttons scroll to `#openalgo-desktop`, `#fastscalper`, `#chrome-plugin`, `#excel-addin` with a 96 px margin (`:486`, `:577`). Behaviour only.
13. **Inline code chips and links.** Code (`:48-54`) is a mono chip on a muted ground; a Paper span inside text cannot take a box, so on boards draw it as an inline mono run in text colour and keep the chip at implementation. Links ("Step by step guide", "SHA256SUMS.txt", "API Key", ".NET 8 Desktop Runtime", "Excel documentation") are primary-coloured in the source; in v3 draw them in text colour with an underline (accent is reserved for the current thing). Check the board draws them as links.
14. **Pre-page loading and the app-wide error screen** (0.5): not part of this family's boards; drawn once by the frame owner if at all.

### 6.2 Uncertain (the notes flag them, or they need an owner decision)

1. **Theme button in Analyzer drawn disabled at 50%.** The source leaves it enabled and silent (`themeStore.ts` `toggleMode`); the spec's mode cue 7 asks for the disabled look. Design choice, recorded in the notes.
2. **Download without a header or footer.** Matches the source; the notes leave adding PublicHeader to a reviewer. Adding it would add navigation the page does not have today (a change beyond the skin). Recommendation: keep it bare for the reskin and list it as an owner decision.
3. **Header current-link state.** The source's links are all plain ghost buttons with no current state (`Home.tsx:219-235`); the board marks the current one with the accent underline, and this brief carries the same state into the menu sheet. A new visual state, not a new control; confirm.
4. **Wordmark on the phone.** Hidden below 640 in the source (`Home.tsx:214`); this brief shows it because it fits at 390. Confirm, or hide it to match.
5. **Copy that disagrees with itself and the docs.** Not a design issue; the boards stay verbatim. FAQ says "36 broker plugins" and lists 36 (`Faq.tsx:39`, `:44`), Download says "all 38 brokers" (`Download.tsx:138`), the docs say 39 (`openalgo-docs/README.md:3`, `:7`), and the repo has 39 plugin folders (Nuvama, Rupeezy and Sahi are missing from the FAQ list). The Download page offers Chrome Plugin 1.0 with five install steps (`Download.tsx:77`, `:288-300`); the docs describe version 2.0.1 with different steps (`trading-platform/chrome-extension.md`). Report to the owner; do not "fix" copy in the design.
6. **Fold label** ("Fold 900") is board chrome (notes).
7. **Logo.** A placeholder square, because the real `/logo.png` is not in the library (notes). Same on tablet, phone and the menu sheet.

### 6.3 Invented or changed in the drawn desktop (departures to approve)

1. **Full width and left aligned**, instead of centred 896, 768 and 1152 columns (notes).
2. **Colour removed from copy**: amber "New Here", "Integrates With" and badges, emerald and purple icon tints, primary-coloured H1 lines, audience line and Download's "OpenAlgo" become text or text2 (notes).
3. **Pill separator**: the source's "- Learn Free..." hyphen becomes a divider between "New Here" and "Learn Free on Open Varsity, 13 Courses" (notes). The visible text changes by one hyphen; confirm.
4. **Integrates With moved** from a centred row under the hero into a 4 x 4 grid beside it (notes).
5. **Cards become hairline tiles** (desks, AI, FAQ categories, help tiles, download cards) (notes).
6. **FAQ categories in a 2 x 2 grid** instead of one column; the open row gains an accent left rule (notes).
7. **Download: one primary.** Every source download button is primary (`Download.tsx:442`); the board makes only the first row of OpenAlgo Desktop's current tab primary, the rest secondary (notes).
8. **Download: order inside companions.** The table moves above the feature lists, requirements and install steps (source order: lists, requirements and steps, then table, `:505-547`) (notes). The phone and tablet layouts here also put OpenAlgo Desktop's table before its lists.
9. **Download inset 40** instead of 48, so three 480 columns keep a 400 table measure (notes).
10. **Footer as one 56 row** with social links as text instead of brand icons (notes, the StatusStrip precedent), and a pipe between "www.openalgo.in" and "Open Source Algo Platform for Everyone" that the source does not have (`Footer.tsx:36-48`: the link and the tagline are separate items with a gap). Drop that pipe or approve it.
11. **No mode plate in Analyzer** on public pages, only the tape, dashed hairlines and the dimmed theme button (notes). Matches the source, which has no badge here.
12. **Local icons** log-in, message-circle and github drawn from lucide paths (notes); `apple` would be needed only if the OS tab icons come back.

---

## 7. Sample data summary (all boards)

- No user, broker, account, email, key or IP appears on these pages. Do not add the sample user "trader", an avatar or a broker badge: the public frame has none.
- Footer: version `2.0.4.2` (tag "v2.0.4.2"); sessions tag hidden. A signed-in variant, if drawn: "3 sessions".
- Counts from the source: 13 Varsity courses, 20 tools, 16 integrations, 15 FAQ questions, 4 download products.
- Download versions: 1.0.5, 0.1.0, 1.0, 1.0.7. Default OS tab: Windows on desktop boards, macOS on tablet and phone boards.
- FAQ open question on state boards: "What is OpenAlgo?".
- Session time and the 7.1 market data do not apply (no figures on these pages).
