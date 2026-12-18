# Frontend changes, main 96f35fb8 to 1f468b25 (synced 18 Dec 2026, 23:00 IST)

7 commits. Local `main` and `openalgov3` fast-forwarded to 1f468b25 (no pushes; `openalgov3` still has no commits of its own).

| Commit | What | On screen |
|---|---|---|
| c8be0554 | fix(agent): data views follow the dashboard library's own chooser rules (#2828, carries #2825, #2826, #2827) | Yes: the Agent's chart cards in answers (below) |
| 5840b41d | fix(agent): account views read fresh after every order | No (backend) |
| 18410fb4 | fix(agent): a key saved or removed during a vault read is not undone by it | No (backend) |
| dfd839c7 | fix(straddle): the PnL simulator passes the contract to its days-to-expiry count | Figures only (days to expiry now uses the contract's own exchange calendar) |
| 88f46d88 | feat(evals): Agent eval suites | No |
| 8d7b72e3 | evals(login): XTS post-back cases on CompositEdge | No |
| 1f468b25 | chore: auto-build frontend dist | No |

No broker, plugin.json, start.sh, setup guide or page route changed.

## What a user sees differently

### The Agent's data views (chart cards in an answer)
When a tool's result is shown as a chart, the card is now drawn by the OpenUI dashboard library (`components/agent/viz/DataViewCard.tsx`, `lib/agent/dataViewParts.ts`, `viz/AgentChart.tsx`; `ViewChart.tsx` is deleted).

- **Card**: the library's own Card, titled with the view's title (fallback "Data", `DataViewCard.tsx:54`) and subtitled with the view kind (`dataViewParts.ts:25-35`): "Ranking", "Values" (new), "Change", "Parts of a whole", "Parts over time", "Over time" (also for the new small multiples), "Before and after", "In its range", "Side by side", "Headline". Wrapped in `<figure class="my-3 min-w-0">`.
- **Lines under the card** (`DataViewCard.tsx:105, 222-258`, 11 px muted, `mt-1.5 px-1`):
  - "Snapshot" or "Snapshot. Source: {source}"
  - "Indexed to 100 at {time}"
  - "Shown as a table: {reason}"
  - "{n} more {rows} read than this view holds."
  - the chooser's notes from `services/agent/data_shapes.py`, for example "The shares add up to {total} percent, not 100." (:521), "This week is still in progress, so it is drawn dashed." (:661), "Today's session is still in progress, so it is drawn dashed." (:664), "The last bar is still forming, so it is drawn dashed." (:668), and a part at zero or below named as not drawn.
- **Fallback**: "The view could not be drawn, so the stored rows are shown." (`:142`) over a plain table (`rounded-2xl border bg-card py-3`, caption "The rows the tool read", rows `border-t`, `max-h-96` scroll).
- **Loading**: a skeleton card, `min-h-[200px] rounded-2xl border bg-card px-6 py-5`, aria "Loading the chart", two shimmer bars (`.data-view-skel`, new in `index.css:1460-1478`; the shimmer is off under reduced motion).
- **Retry**: a small "Retry" button (`viewComponents.tsx` RetryReads, 1 px border, radius 6, transparent) only after a temporary read failure.
- **Colours**: the card's surfaces come from our tokens (`dashboardTheme.ts`: page and surface `--card`, border `--border`, grid `--border` at 50 percent, ink `--foreground`, secondary ink `--foreground` at 64 percent, muted ink at 52 percent; `viewTokens.ts` VIEW_SURFACE likewise). **Every mark (series, Other, the ramps, good and bad) now keeps the library's own palette in light and dark**; before, they used `--series-1..5` and the price charts' up/down pair.
- **Money**: rupee sign with lakh and crore grouping (₹12,34,567.50) for the broker reads (funds, positions, holdings, orders, trades, quotes, depth, history, option chain and Greeks, scans, indicators, backtests). A connector's money carries its stated currency or none. **Crypto reads carry no currency sign.**
- **Dates** on the axes are written in IST whatever the browser's zone ("Dec 16, 9:15 AM").

## Where this lands in the design
No board draws an Agent data view. The drawn thread (AgentChat Ca78) shows a message, folded steps, an answer with a table and the approval; the drawn view card is a connector's (AgentViewCard CaDN, Excalidraw). The chart card's surfaces take our tokens through `--card`, `--border`, `--foreground` and `--muted-foreground`, so the v3 skin reaches it at implementation with no new board.

## Design work queued
None.

## Noted in the brief, for the owner (not redrawn)
1. **Chart marks keep the library's palette**, not OpenAlgo's series colours or the price charts' green and red. Upstream chose this on purpose ("so a data view draws its marks exactly as OpenUI does"). Under the skin-only rule the reskin keeps it: only the surfaces, border, grid and ink follow the v3 tokens.
2. **Crypto money in a data view has no currency sign** (owner decision 2 sets per-pair ₹ or $ elsewhere). It is data the backend decides (`services/agent/data_table.py` `currency_of`), so the reskin shows what the source shows.
