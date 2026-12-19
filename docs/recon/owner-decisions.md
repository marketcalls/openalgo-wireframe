# Owner decisions, OpenAlgo v3 design (18 and 19 Dec 2026)

This file brings together every decision the design left to the owner:
- the 74 owner items in `recon/review-open-items.md`, merged where several families raised the same one;
- the library items there that ask for an owner call;
- the 12 decisions still open from the design hand-off.

Each item has one recommendation. At about 20:35 IST on 18 Dec 2026 the owner said "i do by your recommendations", so every recommendation here is recorded as approved, except where it would change behaviour. The redesign is skin only ("I dont want to change any of the existing socket.io, popup alerts, event driven system, page insights api etc. I want to change only the UI skin."). Items that would change behaviour are listed at the end for the OpenAlgo team and are not built in the reskin.

To override an item, quote its number.

The rule used for each recommendation: keep the source's behaviour and wording unless one of the spec's design rules clearly wins. Those rules are:
- one primary action per section;
- figures in mono;
- 44 px touch targets on phone;
- the above-the-fold priorities;
- each market's own words.

Each item carries two labels:
- **Mark**: "Approved (owner's go-ahead, 18 Dec 2026)" or "Not in the reskin".
- **Lands**: where the decision is applied:
  - "Paper: library fix pass": a shared component or token in Paper changes, and every page that uses it updates.
  - "Paper: page fix": a family's own page components change.
  - "Code only": applied when the code is written; the boards stay as they are.
  - "No change".

## Shared and global

**1. Self-hosted fonts.**
- Decision: ship Mona Sans and Geist Mono inside the app.
- Recommendation: bundle the woff2 files with the frontend. The app's content security policy blocks font CDNs, and both families are under the SIL Open Font License.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**2. Left side rail replaces the top navbar.**
- Decision: make the rail (56 collapsed, 240 expanded) the default shell.
- Recommendation: yes. The same items and routes are kept (`config/navigation.ts`); only where they sit changes.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**3. Navigation style choice, and where it is saved.**
- Decision: Profile > Theme offers Side rail (default) or Top bar (classic). Should the choice follow the user across browsers?
- Recommendation: save it in the browser with the rest of the theme (the `openalgo-theme` store in localStorage, as accent and mode are today). It does not follow across browsers: that would need a server-side setting, which is a backend change.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**4. Accent set.**
- Decision: offer Magenta (default), Violet and Ink, and retire green, blue and orange, which now mean profit, buy and sell.
- Recommendation: yes. Accents saved today map across: violet becomes Violet; zinc, slate, gray and neutral become Ink; green, blue and orange become Magenta.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**5. Analyzer chart.**
- Decision: candles stay the trader's own style (solid by default); the grid is dotted in the blueprint colour.
- Recommendation: keep both, and make the grid visible. Today the dotted grid is very faint on the petrol ground, and on phone it draws near black.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (grid token value and the dot colour in ChartCanvas Ca1) · Raised by: options-a, screen-phone

**6. Chart canvas fonts and sizes.**
- Decision: which fonts the chart engine uses.
- Recommendation:
  - Engine figures (price scale, tags, legend values) in Geist Mono; engine words in Mona Sans.
  - The engine's text size stays at 11 by default: it is the trader's own setting in Chart settings > Appearance.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only · Raised by: components (Ca4I)

**7. Icon fill.**
- Decision: outline or filled icons.
- Recommendation: outline only, one weight, no fills (spec section 3).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**8. Nano Banana placeholder images.**
- Decision: whether the generated placeholder images ship.
- Recommendation: they stay in Paper as placeholders, and the build ships no generated images. Real product screenshots or brand art replace them when the public pages are built.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**9. Full width everywhere.**
- Decision: drop the centred containers.
- Recommendation: yes; every page uses the full width, as drawn.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**10. Global words proposal.**
- Decision: time in force, post-only, margin mode and the like for the global architecture.
- Recommendation: keep them on the one board labelled "Global architecture, not in the app yet". Nothing is built until the global brokers land.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**11. Scalping keeps the app rail.**
- Decision: the spec says a full-screen terminal has no rail, but the Scalping boards show one.
- Recommendation: keep the rail. The source renders `/scalping` inside the standard Layout with the navbar (`App.tsx:205`, `:243`). The full-screen rule applies to `/trading` only; the spec line is corrected.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**12. `--` for missing values.**
- Decision: a missing value reads `--`, where the source sometimes shows 0.00, `---`, `...` or an em dash.
- Recommendation: yes, `--` everywhere. A 0.00 on a failed load reads as real data, which it is not.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only · Raised by: books-a, scalping, strategy-builder, strategy-module

**13. Toast position.**
- Decision: toasts at the top right sometimes cover Refresh, the feed pill or Save. The Scalping phone boards propose a toast placed above the dock.
- Recommendation: keep the trader's own setting (Profile > Alerts, default top right) and the 64 offset below the top bar. The phone "above the dock" proposal is not adopted, because it would override that setting. A toast lasts 3 seconds.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change · Raised by: books-a, books-b (question 10), flow, scalping

**14. Tablet portrait and optional states not drawn.**
- Decision: the 768 portrait boards and some optional states have no boards. Examples:
  - books-a: Paused tag, squared-off row, toasts;
  - sign-in: an Analyzer dialog;
  - agent: the editor scrolled down.
- Recommendation: draw no new boards. In code, portrait follows the same components' breakpoints, and optional states use the source's states with the same parts.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only · Raised by: books-a, books-b, sign-in, agent, and 9 families for portrait

**15. Touch targets in the fixed-height terminal bands.**
- Decision: on phone the bottom bar cells are 27 high and the band 2 chips 32 high; on tablet, ChartBottomBar controls are 22 high.
- Recommendation: keep the drawn heights, and extend each hit area to 44 on phone and 36 on tablet with invisible padding.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only · Raised by: screen-phone, screen-tablet

**16. Fold labels over content.**
- Decision: the dashed "Fold 900 / 768 / 844" note sits on figures on long boards.
- Recommendation: keep the dashed line, and move its label to the left end of the line at reduced opacity, so it never covers a figure. It is a board note, not part of the UI.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (BooksBFrame CcC5, ToolsShell Ca7J and the other shells' fold marker) · Raised by: books-b, options-b, portfolio-tools, agent

**17. Page title shown twice.**
- Decision: the title shows twice, for example "Tools" in the top bar and in the PageHeader.
- Recommendation: keep it. The top bar follows the shell rule (the page's h1, else its nav label) on every family, and changing one family alone would break that consistency.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change · Raised by: options-a

**18. Destructive buttons.**
- Decision: solid danger on Dock "Cancel all" and "Close all" and on Security Threats "Ban IP" and "Ban Host"; on phone the Security Threats page turns very red.
- Recommendation:
  - Destructive actions on a page use danger-outline.
  - Solid danger is kept only for the final button inside a confirm dialog, so Order Book's "Cancel All" confirm stays danger.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (Dock Ca2J) and Paper: page fix (logs, Security Threats) · Raised by: screen-desktop-1920, logs, books-b

**19. In Analyzer, info and accent are the same cyan.**
- Decision: working-status dots and Active alert dots read as "current item" marks.
- Recommendation:
  - The StatusPill working tone and the Active alert dots use text2 in every look.
  - The Analyzer info token gets its own value, distinct from the accent `#6CE6F1`, with at least 4.5:1 contrast on the petrol ground.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-desktop-1440, screens, portfolio-tools

**20. Live light: raised and canvas are almost the same colour.**
- Decision: raised `#F6F6F6` on canvas `#F5F5F5` makes the toolbar symbol button, the NSE tag and the footer version tag lose their ground.
- Recommendation: leave the tokens alone. On a canvas ground, Tag and the symbol button use `ground='canvas'` (a surface fill with a 1px line), which the library already offers for Tag.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (TerminalToolbar Ca2N, PhoneTopBar band 1, PublicFooter Ca5A) · Raised by: screen-phone, public-site

**21. Light-look dialog scrim.**
- Decision: the scrim behind dialogs in the light look is faint, and the Save dialog shows two accents (the focus ring and the selected card).
- Recommendation:
  - Raise the light scrim in the theme map, so dialogs separate from the page.
  - Keep the focus ring in accent, because keyboard users need it; the selected card keeps its accent too.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (scrim value) · Raised by: strategy-builder

**22. Avatar letter.**
- Decision: the avatar letter is fixed at "R", while the sample user is "trader".
- Recommendation: AppShell, TopBar, PhoneTopBar and the theme miniatures take an initial prop. Boards show "T"; the app shows the logged-in user's initial.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: strategy-module, account, agent

**23. Market words on the crypto terminal (finding 7).**
- Decision: "LOTS 2", "lot 1", "2 × 1 = 2 qty" and "2L" appear on CRYPTO.
- Recommendation: crypto shows Contracts on Delta and the coin (BTC) on CoinDCX, with no lots and international K / M. This follows WORDS-BY-MARKET finding 1 and CoinDCX decision 3.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass (Ca2N quantity chip, the quick entry in Ca2P / Ca24, the phone trade bar) · Raised by: screens

**24. Big numbers on chart axes.**
- Decision: on Indian boards the GEX and OI Profile ticks read 5k / 500k / 1M.
- Recommendation: those Plotly axes use L / Cr on Indian exchanges and K / M on crypto (finding 2). This is a tick-formatter option in the frontend. The chart engine's measure chip is an engine matter (item 101).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only · Raised by: options-b, components

## Library (Paper fix pass)

**25. PlaceOrderDialog Ca2Y.**
- Decision: its wording and fields differ from the source.
- Recommendation:
  - Use the source's capitalisation: "Place Order", "Place SELL Order", "Show Market Depth".
  - Title "Place Order - BUY {symbol}", with a symbol prop that also takes crypto option symbols.
  - In LIMIT, the price is the LTP rounded to the tick, as `PlaceOrderDialog.tsx` does.
  - Product shows the code plus a plain word on Indian symbols ("CNC · Delivery", "MIS · Intraday", "NRML · Overnight"; finding 4) and no product control on crypto.
  - Its Segmented controls pass `ground='overlay'`.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: books-a, options-a, screen-desktop-1440, screen-tablet, screens

**26. StatusPill CaV.**
- Decision: it capitalises every status.
- Recommendation:
  - Add a case prop that defaults to raw, so each page shows the source's own case: Order Book lowercase, Order Stream uppercase.
  - Add a warning tone.
  - The working tone uses text2 (item 19).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: books-b, developer, admin, screens

**27. Rail Ca25.**
- Decision: the rail has no market prop, so crypto boards list Holdings and Indian boards list Leverage.
- Recommendation: add a market and capabilities prop.
  - Crypto hides Holdings and the other Indian-only items.
  - Leverage shows only for brokers with `leverage_config`.
  - The current item stays in view (Admin today scrolls out of sight).
  - Collapsed rows are 36 high on tablet, and the rail does not clip at 768.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: 13 families (account, books-a, books-b, data, options-a, options-b, python, sandbox, strategy-builder, strategy-module, admin and others)

**28. Phone order ticket: one design for both markets.**
- Decision: Indian (PhoneOrderTicket Ca53) and crypto (OrderSheet Ca3A) use different tickets.
- Recommendation: use PhoneOrderTicket for both markets.
  - An outline Cancel sits beside Place in the 44 row (the source footer has Cancel).
  - Quantity is a plain number input on every device, as the source has; the steppers on the tablet and crypto sheets go.
  - Money takes a quiet symbol before the figure (₹ or $), as the dock does.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass, then Paper: page fix (screens) · Raised by: screen-phone, screens

**29. ChartPane Ca2P, PaneLegend Ca22, ChartGrid Ca35.**
- Decision: the legend shows session figures, and props are not passed through.
- Recommendation:
  - The legend defaults to the bar's own change and volume, as `legend.ts` prints them.
  - Pass `legendClear`, `alerts`, `countdown`, `market`, `currency` and the crosshair through to ChartCanvas.
  - In narrow cells, the BUY / SELL panel sits inside the plot at the engine's 0.72 scale.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-desktop-1440, screen-desktop-1920, components, screens

**30. TerminalToolbar Ca2N and ModePlate CaU.**
- Decision: the plate wording at wide sizes, toolbar overflow, and the product toggle colour.
- Recommendation:
  - At 1800 and wider the plate reads "Live Mode" / "Analyze Mode", as `AccountControls.tsx` does.
  - At 1440 the scrolling middle gets the right-edge fade the tablet toolbar has, so Fullscreen and Chart snapshot are never cut mid-glyph.
  - The active product toggle uses the pressed ground, not accentSoft.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-desktop-1920, screens

**31. Segmented Ca1I.**
- Decision: on overlay grounds the selection looks pressed in, and B / S carry no side colour.
- Recommendation: on overlay grounds the selected segment is lighter than its track. Add a tone prop so B / S take the buy and sell tints (sides may carry colour).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-tablet, screens, strategy-module

**32. ChartCanvas Ca1 (the Paper drawing of the engine).**
- Decision: drawing defects in the Paper copy of the chart.
- Recommendation:
  - The compact price scale is wide enough for 5-digit prices.
  - The Analyzer dot grid uses the grid token.
  - Add a prop for the last bar's direction.
  - The price-level specimens (Ca6G) use sample levels at least one tag apart.
  - What the engine itself does stays faithful (item 101).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-phone, developer, components

**33. Dock Ca2J and DockPnlStrip Ca20.**
- Decision: bulk-action buttons, the P&L currency and the GTT tab count.
- Recommendation:
  - Cancel all and Close all use danger-outline (item 18).
  - P&L totals show the currency as a quiet slot, not a ₹ inside the coloured figure (spec 7.1).
  - GTT gets a count pill like the other tabs.
  - Net quantity keeps its side colour.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-desktop-1920, screen-tablet

**34. MarketDepth Ca2B.**
- Decision: the quantity bars split the price digits across two grounds.
- Recommendation: the bars sit behind the quantity column only.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-tablet

**35. Glyph Ca6 "more".**
- Decision: its dots are nearly invisible and lighter than "plus".
- Recommendation: draw the dots as real shapes, at the same weight as the rest of the set.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: screen-phone, screen-tablet

**36. SectionPanel Ca29.**
- Decision: the header's title and actions do not line up with the body.
- Recommendation:
  - The header title and actions follow the body's inset: 16 on desktop, 12 on tablet and phone.
  - Add a `divide='top'` option.
  - Do not truncate the meta line.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: account, admin, chartink-platforms, portfolio-tools, developer, strategy-module

**37. Dialog Ca15.**
- Decision: the title takes only a plain string, and there is no stretched footer or scrim.
- Recommendation:
  - The title takes an icon, a tone (loss) and mono runs.
  - Add a stretched-footer option and the scrim layer.
  - The close button is 32 on desktop and 44 on phone.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: sign-in, sandbox, scalping, account, admin, agent

**38. InlineAlert Ca14.**
- Decision: it takes only plain text.
- Recommendation: add a children slot, so a sentence can carry a link.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: alerts, sign-in, account

**39. Button CaS.**
- Decision: there is no trailing icon, and links look like plain text.
- Recommendation: add a trailing-icon slot (for the external-link icon), and give the link variant a resting underline, because touch screens have no hover.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: alerts, chartink-platforms

**40. EmptyState Ca17.**
- Decision: its helper text width, icon choice and action size are fixed.
- Recommendation: a wider helper line, any Icon, and an action at 32 or 36 that can carry an icon.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: chartink-platforms, account

**41. Tabs Ca1J.**
- Decision: it stops at size 40, with no icons or toned counts.
- Recommendation: add size 44, an icon slot and toned counts.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: public-site, developer, data, agent, account

**42. Menu Ca1H.**
- Decision: it has no touch-size rows and no reason line under a disabled item.
- Recommendation: add 36 and 44 rows, and a reason line under a disabled item.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: account, options-a, strategy-module

**43. ThemeTab Ca36 and ThemeModeTile Ca1U.**
- Decision: the tab adds a third "Analyze mode" tile that the source does not have, and the miniatures always show RELIANCE.
- Recommendation: keep two tiles, Light and Dark, as the source has; Analyzer is a mode switch, not a theme. The miniatures follow the logged-in market and the user's initial.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: account

**44. Chart comparison colours.**
- Decision: the second comparison line is grey, because no token holds the app's comparison palette.
- Recommendation: add chart-series tokens matching `comparisonColors.ts` (amber, lime, cyan, violet, pink); LegendRow Ca24 uses them. The first line staying amber like EMA 20 is the source's palette and stays.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: components

**45. PublicFooter Ca5A.**
- Decision: a pipe separator that the source does not have, and tags with no visible ground in Live light.
- Recommendation: drop the pipe, as the source does, and pass `ground='canvas'` to both tags.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: public-site

**46. A sort control for phone lists.**
- Decision: phone row lists cannot sort, while the source's tables sort by header.
- Recommendation: the phone list header gets a "Sort" menu (Menu Ca1H) listing the source's sortable columns, wherever the desktop table sorts. This keeps an existing function on phone. Low priority.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: data

**47. Smaller library gaps.**
- Decision: gaps that reviewers worked around locally.
- Recommendation:
  - Icon CaB: add snowflake, monitor-smartphone and ban.
  - Switch: 36 and 44 hit areas.
  - Progress: an indeterminate mode.
  - Stat: a warning tone.
  - StatStrip: one wide cell.
  - KeyValueList: wraps.
  - FilterBar: 36 and 44 sizes.
  - DataTable Ca2Z: `--` in blank cells; the footer label left in the first column; a stacked header and two-line cells.
  - JsonPane Cc9G: wraps at word boundaries.
  - DrawingFlyout Ca3W: "Remove all" hovers on raised, with loss text.
  - DrawingRail Ca3V: a compact or scroll mode.
  - PasswordRequirements Ca5D: a labels prop.
  - NavStyleSection CaCX: a panel variant.
  - PhoneChartBottomBar Ca4Z: all ranges.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: library fix pass · Raised by: admin, account, logs, scalping, sandbox, data, strategy-builder, components

## Per family

### agent
**48. Settings menu on tablet at 1024.**
- Decision: the boards draw a strip.
- Recommendation: use the column with hints, as the source does at lg (1024) and the brief asks. The Models table scrolls inside its panel.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix (AgentConfigNav Ca7D, PageAgentConfig Ca7G, about 40 tablet boards)

**49. A bottom bar on phone chat.**
- Decision: the chat boards have no phone bottom bar, while settings and automations do.
- Recommendation: no bottom bar on chat, so the approval headline stays above the fold (the brief's own check). Settings and Automations keep theirs.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**50. "Run now" secondary.**
- Decision: whether "Run now" is the card's primary.
- Recommendation: keep it secondary: New automation stays the one primary.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**51. Which bot owns the chat's watch and check-back.**
- Decision: the chat shows them under the OpenAlgo bot, while Automations files them under Morning brief.
- Recommendation: leave it. It is sample data only and does not affect the build.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

### alerts
**52. WhatsApp Disconnect.**
- Decision: today the browser's own confirm box asks first.
- Recommendation: keep the browser's confirm box. An in-app Dialog would keep the same words and outcomes, but the owner's skin-only rule names popup alerts among the things not to change, so swapping a browser popup for an app dialog waits for the owner to ask for it.
- Not in the reskin (owner's skin-only rule covers popups; offer it to the owner separately) · Lands: No change

### books-b (open questions 1 to 17)
**53. Clock format.**
- Recommendation: keep each as it is: 12-hour in the page books, 24-hour in the /trading dock.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**54. MARKET order price.**
- Recommendation: draw `--`. An "Avg" column is a data change (item 100).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**55. Accessible names.**
- Recommendation: add aria-labels "Approve", "Reject", "Delete" and "Back to Dashboard", and on phone "Approve order", "Reject order" and "Delete order". They add no behaviour, and the tests count buttons, not names.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**56. No confirm on single-row actions.**
- Recommendation: keep it as the source and the docs have it.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**57. Phone bottom bar.**
- Recommendation: Dashboard, Orderbook, Positions, Trading, Menu, with Tradebook behind Menu. The label stays "Orderbook", the source's own (`config/navigation.ts:47`); the spec's "Orders" is corrected.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change · Also raised by: logs (PhoneBottomBar Ca33)

**58. Currency code on summary strips.**
- Recommendation: a quiet currency code only where there is a hero money figure, as in Strategy Builder.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**59. Tablet columns.**
- Recommendation: Symbol and the action columns stay pinned and the rest scroll sideways, as the brief has it. Every column is kept.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**60. Phone "Approve All".**
- Recommendation: the full-width "Approve All" row is the one primary.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**61. Phone "Cancel All".**
- Recommendation: it stays in the band at 44.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**62. Trade Filters description on crypto.**
- Decision: it reads "Filter trades by action, exchange, or product" although crypto has no product.
- Recommendation: on crypto it reads "Filter trades by action or exchange." The page already branches on crypto to hide the Product group.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

### developer
**63. Order Stream console height.**
- Recommendation: the code keeps the source's `h-56` (224), and the console scrolls. The boards keep 284 so that all 13 sample lines show.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**64. WebSocket Test on tablet.**
- Recommendation: keep the scrolling page. At 768 a fixed layout would cut the cards.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

### options-a
**65. Phone control bands.**
- Decision: Exchange moves between row 1 and row 2 depending on the page.
- Recommendation: Exchange comes first on every page, in the source's order Exchange, Underlying, Expiry. OI Tracker, Max Pain and Gamma Density pass row 1 with Exchange first, and the shared ToolControlBand stays as it is.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

### options-b
**66. Arbitrage Trade sentence.**
- Recommendation: set the figures in "Executable net 450.50 · 1.73% of near mid" as mono runs inside the sentence.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

### portfolio-tools
**67. Allocation drift.**
- Recommendation: keep final minus target, as the source computes it. The brief's sample is corrected.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

### public-site
**68. Download page with no header or footer.**
- Recommendation: keep it as the source has it.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change
- Changed on 19 Dec 2026 by item 109: the page keeps no header but ends with the footer.
- Changed on 20 Dec 2026 by item 110: the page has the public header too.

**69. Phone header wordmark.**
- Recommendation: follow the source: the mark only below 640.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

**70. Accent on the current header link.**
- Recommendation: keep it; the accent marks the current thing.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**71. Analyzer theme button.**
- Recommendation: draw it disabled at 50%. It does nothing in Analyzer, and the app's theme controls are drawn locked the same way.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**72. Arrows on the AI tiles.**
- Recommendation: drop the arrow. The tiles are not links, so the arrow promises a click that does nothing.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

**73. Broker counts and plugin version in the copy.**
- Recommendation:
  - FAQ: CoinDCX decision 5 already approved adding CoinDCX and the right count.
  - Download: its broker count and the Chrome Plugin version follow the docs.
  - Text only.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

### python
**74. Second row of action buttons on tablet.**
- Recommendation: keep it; 36 targets do not fit in one row at 1024.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

### /trading screens
**75. Lines flyout over the legend.**
- Recommendation: keep it; that is where the app opens the flyout.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**76. Alert auto-title.**
- Recommendation: the app keeps writing its own title text ("RELIANCE crossing 1556.5"); the board's grouped figure is a drawing liberty.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**77. ChartBottomBar wording.**
- Decision: "Market open", the clock format and the % / log / auto toggles were never checked against the real bar.
- Recommendation: take the engine's real bar when the code is built.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Code only

**78. Option rows in the tablet watchlist drawer with no exchange tag.**
- Recommendation: keep it; this is the source's rule.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**79. Space left in the portrait dock.**
- Recommendation: keep the dock height, so the chart does not jump when tabs change.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**80. Chart settings text size.**
- Recommendation: keep the engine's default of 11 (item 6).
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

### sign-in
**81. "Login with" in the morning state.**
- Recommendation: "Login with" on the first configured card is the single primary.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**82. The 48 top band in SignInFrame.**
- Recommendation: keep it.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change
- Sign in itself no longer uses SignInFrame (item 106), so it has no top band. The other sign-in pages keep it.

### strategy-builder
**83. Copy fixes in brief 4.2.**
- Recommendation:
  - "Paper / what-if scenarios" becomes "What-if scenarios".
  - Em dashes become a colon, or a full stop between sentences.
  - The payoff title becomes "NIFTY 29DEC26".
  - Missing values read `--`.
  - The empty-canvas helper reads "Pick a pre-built strategy from the Strategy Library, or add a position manually." on desktop and tablet; phone keeps "above".
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

### strategy-module
**84. Words: "paper", "arm", dashes and "Pricetype".**
- Recommendation:
  - "Sandbox mode places no broker orders."
  - "Sandbox trades only: no real money."
  - "Sandbox trades used no real money; live trades did."
  - "Lock-profit: enter the profit that starts it".
  - Em and en dashes become a colon or comma, and the three test-pinned toasts are updated with them.
  - "Pricetype" becomes "Price type".
  - "Trail SL: X" follows the leg's unit, like Stop Loss and Target.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: Paper: page fix

**85. Tone for "LIVE enabled".**
- Recommendation: warning soft, as drawn. Loss is kept for money lost.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**86. Phone layout.**
- Recommendation: list rows rather than sideways tables, as drawn, with the KILL SWITCH row pinned.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**87. Header actions.**
- Recommendation: keep Back and Delete where the source has them.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

**88. The list sample "BANKNIFTY straddle".**
- Recommendation: keep it; the sample was shortened to fit the Name column.
- Approved (owner's go-ahead, 18 Dec 2026) · Lands: No change

## Owner changes, 19 Dec 2026

The owner looked at the built pages on 19 Dec 2026 and asked for these. Each is built on the `openalgov3` branch and drawn in Paper on every device. They take precedence over the items above where they differ.

**103. Home page layout.**
- Owner: "i dont want everything above the fold. may be old layout with new style content is fine", "this is only for home page".
- Decision: main's centred sections, one after another (the hero alone, then Integrates With, the desks, AI), in the v3 look, with the new wording. Cards up to 1152 wide, the hero and Integrates With up to 896. Home is an exception to full width.
- Lands: Paper: page fix (PageHome)

**104. Integrates With.**
- Owner: "you can bring like in openalgo.in".
- Decision: one panel with a row per group (Trading platforms, SDK, Digital assistants, Agents, Alerts), the group at the left and its names as pills at the right; stacked on a phone. The panel keeps square corners, as every v3 card does.
- Lands: Paper: page fix (PageHome)

**105. A new page opens at its top.**
- Owner: "if i switch to /faq then the scroll bar state is not reset for a new page".
- Decision: a link or a redirect opens the next page at its top; back, forward, anchors and query-only changes keep their place. The same happened on main.
- Lands: Code only

**106. Sign-in page layout.**
- Owner: "the old login page layout is good with current text".
- Decision: main's layout in the v3 look: the welcome at the left and a 448 card at the right with the logo, Welcome Back and the form, side by side in the middle of the screen; on a phone the card first and the welcome under it, both the full width. No top band. Every state is kept (password, two-factor, error, signing in, expired, checking).
- Lands: Paper: page fix (PageLogin)

**107. Download page.**
- Owner: "update the latest software from the respective repo", "ensure you show the old layout".
- Decision: main's layout, one card per app in a centred 896 column, with the latest release of each app: OpenAlgo Desktop 1.0.13 (with the Windows 11 on ARM installer), FastScalper 0.1.1, Chrome Plugin 2.0.1 and Excel Add-in 1.0.7.
- Lands: Paper: page fix (PageDownload)

**108. One licensing question in the FAQ.**
- Owner: "have only one question about licensing https://openalgo.in/licensing link to this for all licensing related questions".
- Decision: Licensing & Usage keeps two questions: How is OpenAlgo licensed? (its answer links to openalgo.in/licensing) and Can I use OpenAlgo with AI agents?
- Lands: Paper: page fix (PageFaq)

**109. One footer on every page outside the app frame.**
- Owner: "keep the footer common across all the pages", "the page like /broker and sub pages footer is not there?", "use the new footer".
- Decision: home, FAQ, download, sign-in, set-up, reset password, the broker pages (Select Broker, Broker Configuration, the two-factor and Samco pages), device approval and the status pages (server error, rate limited, not found) end with the footer the home page ends with, version included. Signed-in pages keep the status strip, which carries the same broker, session and version line. A one-screen board (a dialog over the first screen) does not draw the footer, which sits below it.
- Lands: Paper: library fix (SignInFrame) and page fix (PageLogin, PageDownload)

## Owner changes, 20 Dec 2026

Asked for on the built pages after midnight on 20 Dec 2026, built on the `openalgov3` branch. They take precedence over the items above where they differ.

**110. The Download page has the public header.**
- Owner: "download page is missing header?"
- Decision: Download opens with the header Home and FAQ open with (the links, Download, the theme button; the menu sheet below 1024), with Download marked as the current page. The jump links land each card below the sticky header. It replaces the "no header" half of item 68; the footer stays (item 109).
- Lands: Paper: page fix (PageDownload)

**111. A table shares its spare width over every column.**
- Owner, on Holdings at about 1910 wide: "why after the symbol there is a huge space", "that needs a fix this is not looking good."
- Cause: every column but one had a width, and a table hands all the spare width to the column without one, so Trading Symbol took about 980 px for a 100 px symbol.
- Decision: the column without a width gets a starting width in scale with its neighbours, so the spare width is shared over every column. Holdings, Positions, Order Book, Trade Book, Action Center, the three latency tables, the Analyzer and Sandbox logs, the two traffic tables and the two Telegram user tables. No table scrolls sideways where it did not before (checked at 768, 1024, 1280 with the rail folded and open, and 1910). The freeze quantity table keeps its spare width after Actions, at the end of the row.
- Lands: Code only

## Not in the reskin (for the OpenAlgo team)

Each of these changes behaviour, data or navigation, so it is left out of the skin-only redesign and raised with the OpenAlgo team.

**89. Command palette.**
- What: the "Jump to" field in the top bar is new navigation.
- In the reskin: the boards keep the field as a labelled proposal, and the build leaves it out until it is approved as a feature.
- Not in the reskin · Lands: Code only (left out)

**90. Telegram tab band.**
- What: a band moving between the Telegram sub-pages is new navigation.
- Not in the reskin · Lands: No change

**91. Telegram "Last Active" always reads `--`.**
- What: the server sends `last_command_at`, while the pages read `last_active`. This is a data fix.
- Not in the reskin · Lands: No change

**92. Indian exchanges offered to crypto users.**
- What: Positions settings and Trade Filters offer NSE, BSE, NFO, BFO, MCX and CDS to crypto users; a CRYPTO chip is a list change.
- Not in the reskin · Lands: No change

**93. GEX on crypto rounds tiny values.**
- What: the Top Net GEX Strikes round to 0 / +0 / +1; fixing the precision is a data change.
- Not in the reskin · Lands: No change

**94. Wording owned by the server.**
- What: these messages break the trader-message rule, but their text comes from the server or API data:
  - GTT "not supported" shows the broker id;
  - the Modify GTT checks name API fields;
  - "New Order Queued: New placeorder order queued for approval" repeats itself and names an API type.
- Not in the reskin · Lands: No change

**95. Crypto figures to check on a real Delta account.**
- What:
  - Trade Value is contracts × price, not the notional;
  - Modify Order uses a price step of 0.05;
  - the Dashboard funds labels.
- Not in the reskin · Lands: No change

**96. Flow editor narrow layout.**
- What: a palette drawer and a 768 portrait layout are new layout.
- Not in the reskin · Lands: No change

**97. Strategy wizard validation under the field.**
- What: today validation shows as toasts only; showing the message under the field changes behaviour.
- Not in the reskin · Lands: No change

**98. Hiding the Strategies module for crypto brokers.**
- What: this needs a capability filter.
- Not in the reskin · Lands: No change

**99. Mode-aware titles on Strategy runs.**
- What: in Sandbox, the Orders and Trades tabs say "Broker-confirmed".
- In the reskin: the source words are kept for now.
- Not in the reskin · Lands: No change

**100. Average fill column in Order Book.**
- What: an "Avg" column for MARKET orders is a data change.
- Not in the reskin · Lands: No change

**101. Chart engine behaviours (openalgo-charts).**
- What:
  - order and position pills are not clamped inside narrow plots;
  - price tags have no collision avoidance;
  - the light time-navigator tooltip has low contrast;
  - the position-tool chip plates have no ground;
  - the measure chip shows K / M on Indian symbols.
- In the reskin: Paper stays faithful to the engine.
- Not in the reskin · Lands: No change

**102. CoinDCX options are view-only.**
- What: an option order is refused by the server. Hiding the order actions would change behaviour.
- Not in the reskin · Lands: No change (recorded in WORDS-BY-MARKET.md)

Item 24's engine part is in 101. Item 54's "Avg" column is in 100.

## Paper changes for the library fix pass, in priority order

1. **Rail Ca25**:
   - Add a market and capabilities prop: crypto hides Holdings and the other Indian-only items, and Leverage shows only for brokers with `leverage_config`.
   - Keep the current item in view.
   - Collapsed rows 36 high on tablet; no clipping at 768.
2. **StatusPill CaV**: a case prop (raw by default); a warning tone; the working tone on text2.
3. **PlaceOrderDialog Ca2Y**:
   - The source's capitalisation ("Place Order", "Place SELL Order", "Show Market Depth").
   - Title "Place Order - BUY {symbol}", with a symbol prop that takes crypto option symbols.
   - The LIMIT price is the LTP rounded to the tick.
   - Product shows the code plus a plain word on Indian symbols, and no control on crypto.
   - `ground='overlay'` on its Segmented controls.
4. **PhoneOrderTicket Ca53 and OrderSheet Ca3A**:
   - One phone ticket for both markets.
   - An outline Cancel beside Place.
   - A plain quantity input; the steppers go from the tablet and crypto sheets.
   - A quiet currency symbol before the figure.
5. **Analyzer tokens**:
   - The Analyzer info token gets its own value, distinct from the accent `#6CE6F1` (at least 4.5:1 on petrol).
   - The Analyzer grid token is raised so the dotted grid is visible.
   - ChartCanvas Ca1's dot pattern uses the grid token.
   - The Active alert dots in AlertsPanel and the StatusPill working dot use text2.
6. **Tag on canvas grounds**: `ground='canvas'` in TerminalToolbar Ca2N (symbol button and exchange tag), the PhoneTopBar band 1 and PublicFooter Ca5A. Drop the footer pipe.
7. **TerminalToolbar Ca2N and ModePlate CaU**:
   - "Live Mode" / "Analyze Mode" at 1800 and wider.
   - A right-edge scroll fade at 1440.
   - The active product toggle on the pressed ground.
   - On crypto, the quantity chip reads Contracts (Delta) or the coin (CoinDCX), never lots; the quick entry and the phone trade bar follow.
8. **ChartPane Ca2P, PaneLegend Ca22, ChartGrid Ca35, LegendRow Ca24**:
   - The legend defaults to the bar's own change and volume.
   - Pass `legendClear`, `alerts`, `countdown`, `market`, `currency` and the crosshair through.
   - The BUY / SELL panel inside the plot at 0.72 in narrow cells.
   - LegendRow uses the new comparison tokens.
9. **Chart comparison tokens**: amber, lime, cyan, violet and pink, matching `comparisonColors.ts`.
10. **ChartCanvas Ca1**: a compact price scale wide enough for 5-digit prices; a prop for the last bar's direction; specimen levels in Ca6G at least one tag apart.
11. **Segmented Ca1I**: on overlay grounds the selected segment is lighter than its track; a buy / sell tone prop.
12. **Dock Ca2J and DockPnlStrip Ca20**: Cancel all and Close all in danger-outline; P&L currency as a quiet slot; a GTT count pill.
13. **MarketDepth Ca2B**: the bars behind the quantity column only.
14. **AppShell Ca39, TopBar Ca2I, PhoneTopBar, ThemeModeTile Ca1U, ThemeTab Ca36**:
    - Initial and broker props; boards show "T".
    - The Theme tab has two tiles, Light and Dark.
    - The miniatures follow the market.
15. **Fold marker in the shells** (BooksBFrame CcC5, ToolsShell Ca7J and the other shells): the label sits at the left end of the dashed line at reduced opacity.
16. **SectionPanel Ca29**: the header inset follows the body (16 on desktop, 12 on tablet and phone) for both title and actions; a `divide='top'` option; the meta line is not truncated.
17. **Dialog Ca15 and the light scrim**:
    - The title takes an icon, a tone and mono runs.
    - A stretched-footer option.
    - A scrim layer.
    - The close button is 32 on desktop and 44 on phone.
    - The light-look scrim value is raised in the theme map.
18. **InlineAlert Ca14**: a children slot. **Button CaS**: a trailing-icon slot, and a resting underline on links. **EmptyState Ca17**: a wider helper, any icon, and an action at 32 or 36 with an icon.
19. **Tabs Ca1J**: size 44, an icon slot, toned counts. **Menu Ca1H**: 36 and 44 rows, and a reason line under a disabled item.
20. **Glyph Ca6 "more"**: real dot shapes, at the set's weight.
21. **Phone list header**: a "Sort" menu pattern.
22. **Smaller gaps**:
    - Icon CaB: add snowflake, monitor-smartphone and ban.
    - Switch: 36 and 44 hit areas.
    - Progress: an indeterminate mode.
    - Stat: a warning tone.
    - StatStrip: a wide cell.
    - KeyValueList: wraps.
    - FilterBar: 36 and 44 sizes.
    - DataTable Ca2Z: `--` in blank cells, a left-aligned footer label, a stacked header and two-line cells.
    - JsonPane Cc9G: wraps at word boundaries.
    - DrawingFlyout Ca3W: "Remove all" hovers on raised.
    - DrawingRail Ca3V: a compact or scroll mode.
    - PasswordRequirements Ca5D: a labels prop.
    - NavStyleSection CaCX: a panel variant.
    - PhoneChartBottomBar Ca4Z: all ranges.

Page fixes that follow the library pass:
- agent: Ca7D and Ca7G at 1024 (item 48).
- options-a: the phone bands (item 65).
- options-b: the Arbitrage sentence (item 66).
- public-site: the phone wordmark and the AI tile arrows (items 69, 72).
- logs: Security Threats danger-outline (item 18).
- strategy-builder: copy (item 83).
- strategy-module: copy (item 84).
- /trading screens: use the merged phone ticket (item 28).
