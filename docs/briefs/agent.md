# Agent: design brief

For the v3 redesign of the Agent pages. Written 17 Dec 2026 from the app source (read only) and the docs. It is a brief for drawing, not a build spec.

Routes covered:

| Route | Page file | What renders |
| --- | --- | --- |
| `/agent` | `pages/agent/AgentIndex.tsx` | Chat page (`pages/agent/AgentChat.tsx`), or the setup gate |
| `/agent/c/:conversationId` | same | The same chat page with that conversation open |
| `/agent/inbox` | same | The same chat page with the Inbox sheet open (`components/agent/Inbox.tsx:147`, `INBOX_PATH` in `lib/agent/inbox.ts:20`). Closing the sheet goes back to `/agent` |
| `/agent/config/:section?` | `pages/agent/AgentConfig.tsx` | Agent settings, nine sections |
| `/agent/config/connectors/:kind/:name` | same | One connector's page inside the Connectors section |
| `/agent/automations/:bot?` | `pages/agent/AgentAutomations.tsx` | Automations for one bot or for `all` |

Route table: `App.tsx:344-353`. All paths below are relative to `openalgo/frontend/src/` unless they start with `/`.

---

## 0. Read this first

Hard rules for these pages (from `DESIGN-SPEC.md` section 0 and the memory notes):

- Skin only. Every control, field, column, tab, menu item and message below exists today and keeps its words. Nothing is added. Where this brief proposes moving a control, it keeps its label, icon and order unless it says otherwise.
- Never run the app, never open the local server. Draw from this brief and the source.
- Sentence case. "Live" and "Analyze" for the modes. "Sandbox" for the simulated environment. Never "paper trading", never "arm / armed". No emoji, no icons inside text, no em or en dashes in copy.

What a designer must not miss:

1. **Approve is the one primary action wherever an approval shows.** The approval block in the thread (`components/agent/Message.tsx:411-458`), the engine request card (`EngineRequestCard.tsx`) and the Inbox reading view (`Inbox.tsx:528`) each have a primary "Approve" and an outline "Reject". Approve is disabled when details are missing.
2. **The live-order red line exists only on the engine request card.** "Analyzer mode is off. An approved order goes to your broker account." shows on an engine order card when the bot is not on paper and the app is not in Analyzer (`EngineRequestCard.tsx:94`). The API-model approval block (`Message.tsx:436`) has no such line. Do not add one to it: that would be invented copy.
3. **Amber means "waits on you".** The approval block, the Inbox kinds that are not failures, the check-back and watch strips and the "Tools unreliable" badge are amber today. Map amber to the `warning` token. Map the destructive red to `loss`. Map the emerald "ready" dot and "Passed" to `profit` only where it marks a good state, or better to StatusPill tone `done`, because profit is a money colour.
4. **Hover-only controls must work on touch.** In the conversation list, the per-bot "+" (New chat) and kebab menu and the per-chat delete icon appear only on hover today (`ConversationSidebar.tsx`). On tablet and phone they must be reachable: show them on the current row, or always.
5. **The bot panel covers the chat below 768.** `BotSidePanel` is `absolute inset-0` below md and a 320 column from md up (`--side-panel-w`, `index.css:1353`).
6. **The settings section list becomes a horizontal strip below 1024** (`AgentConfig.tsx:239`), and its hint lines are hidden there.
7. **The models table has eight columns** and no narrow form (`config/RegisteredModelsTable.tsx:367-374`). It needs a phone layout.
8. **All agent times are IST, hard-coded.** Do not draw a zone slot on these pages; the source has none. See section 4.
9. **The conversation list expanded on a phone takes 256 of 390 px** and leaves 134 for the thread (`ConversationSidebar.tsx:414`). The phone layout must fix this without dropping any of its buttons.
10. **"Trade on paper" and "goes to the sandbox"** are the source's words (bot panel switch, engine card). Draw them verbatim; they are listed as a wording check in section 5, not changed.

---

## 1. Chat: `/agent`, `/agent/c/:id`, `/agent/inbox`

### 1.1 Who comes here and what they come to do

A trader who wants to ask about their own account and the market in plain words: "how are my positions doing", "chart NIFTY with RSI", "write a strategy that...". The agent reads the platform through the same service layer as the rest of OpenAlgo, draws cards and charts from the broker's data, and can place orders only after the trader approves each one (docs `new-features/agent/README.md`, "Order Safety"). They also come back to answer what waits on them: an order to approve, a question, a sign-in, a routine that could not run (the Inbox).

### 1.2 Priority

What must be visible without scrolling:

| Viewport | Above the fold | Can go lower or behind a disclosure |
| --- | --- | --- |
| 1440 x 900 | Conversation list with the top row (Search, Inbox with its count, Automations, New chat) and the current bot's chats; chat header (bot name, model picker, settings); the latest turn of the thread; any approval block in full (headline, JSON arguments, Approve and Reject); the composer with Send | Usage totals, Used in this session, the bot panel (opens on demand), older turns, the Journal |
| 1024 x 768 | Same as 1440 but the conversation list may start collapsed if the bot panel is open; the approval block and the composer must never be pushed below the fold | The bot panel opens over the thread rather than beside it (see 1.6) |
| 390 x 844 | Chat header (bot name, Inbox with count), the latest turn, the approval block, check-back and watch strips, the composer with Send | Conversation list (a sheet), Search, Automations, New chat (inside that sheet), usage, bot panel (full-height sheet) |

The approval block outranks everything else on every viewport: an order that waits five minutes expires ("Expired after five minutes without an answer.", `EngineRequestCard.tsx:30`).

### 1.3 Inventory

#### a. Page frame and gate states (`pages/agent/AgentIndex.tsx`)

- Today the page renders the old top `Navbar fluid` itself (`AgentIndex.tsx:48`), then `ChatGptSignInAgainBanner`, then a `flex-1 min-h-0` region (`:50`). In v3 the AppShell replaces the Navbar.
- Loading: centred text "Checking agent configuration" (`:63`), 14 px, muted.
- Not configured: `AgentSetupGate` with the server's reason (`:75`).
- Otherwise: `AgentChat`.

**Setup gate** (`components/agent/AgentSetupGate.tsx`), centred, `max-w-xl`:
- Bot icon tile, heading "Set up your agent" (`:90`, text-2xl).
- Body (`:96`): "Choose a model provider and add its API key to start using the agent. Keys are stored encrypted in your own database and are never written to a configuration file. A local provider is supported if you would rather nothing left this machine."
- Compact variant (chart panel): "Add a model and its API key before the agent can answer. Keys are stored encrypted in your own database."
- A reason line from the server when present, for example "{title} is switched off for chats. Turn it on in Agent settings." (`lib/agent/engines.ts`, turnRefusal).
- Primary button "Configure the agent" with ArrowRight (`:103`), links to `/agent/config`. This is the page's one primary in this state.

**ChatGPT sign-in banner** (`components/agent/ChatGptSignInAgainBanner.tsx`), full-width amber strip, aria "Sign in to ChatGPT again" (`:39`):
- Text (`:43`): "Sign in to ChatGPT again. OpenAlgo now connects to your ChatGPT plan through OpenAI's own Sign in with ChatGPT, so your earlier sign-in was removed, and your chatgpt/ models cannot run until you sign in again."
- Buttons: "Sign in again" (primary, sm, links to `/agent/config`), "Dismiss" (ghost).
- v3: InlineAlert Ca14, tone warning, full width under the top bar.

#### b. Conversation list (`components/agent/ConversationSidebar.tsx`, `SidebarTopRow.tsx`)

Container: expanded `w-64` (256) aside, aria "Conversations" (`:414`); collapsed `w-12` (48) icon column (`:399`). Collapsed state is stored in localStorage `oa-agent-sidebar-collapsed`; with nothing stored it starts collapsed below 768 (`:93-96`).

Top row, expanded, left to right (`SidebarTopRow.tsx`):
1. "Hide conversations" icon button, PanelLeftClose (`:114`).
2. Search pill: placeholder "Search", aria "Search chats", title "Search chats (Ctrl+K)" (`:19`), clear X aria "Clear the search" (`:62`).
3. Inbox button (`Inbox.tsx:163`): aria and tooltip "Inbox" or "Inbox, {n} waiting on you"; badge count, "9+" above nine.
4. Automations link, CalendarClock icon, to `/agent/automations/all` (`:86`).
5. "New chat", Plus.

Collapsed column order: "Show conversations" (`:132`), Search, Inbox, Automations, New chat. All are round `icon-sm` buttons (`SidebarIconButton.tsx`); the active one has the default fill.

Search results (`ChatSearch.tsx`), shown in place of the list while a query is typed:
- "Searching" with a spinner (`:145`).
- "No messages contain "{q}"" (`:153`).
- Heading "Messages, {n}" or "Messages, {n} or more" at 40 hits (`:154`).
- Hit row: conversation title or "Untitled conversation" (`:179`), relative time, then "You: " or "{bot}: " and a snippet with the match highlighted.
- Error: "Could not search your chats" (`:137`).

Bot sections (one per bot, the built-in bot first):
- Header row: chevron, mascot avatar, bot name (14, weight 500), a spinner while any of its chats runs. On hover: "+" (aria "New chat with {name}", title "New chat") and a kebab, aria "Actions for {name}" (`BotRowMenu.tsx`).
- Kebab menu items, in order: Edit profile, Memory, Journal, Export, separator, Archive, Delete (destructive).
- Chat rows, 6 shown (`CHATS_SHOWN`), then "Show all ({n})" / "Show fewer" (`:882`).
- Chat row: title or "Untitled conversation" (`:133`); under it the relative time ("just now", "{n}m ago", "{n}h ago", "{n}d ago", else the date, `lib/agent/relativeTime.ts`), or "{n} queued", or a running line (three working dots plus a step word, for example "Thinking · 2 queued").
- Trading tag: outline badge "Trading", title "Opened beside the chart on the trading page" (`TradingTag.tsx:17`), on chats started in the /trading panel.
- Current row: muted fill plus a 2 px primary bar at the left. v3: pressed ground plus a 2 px accent rule, matching the Rail current item.
- Delete icon on hover, title "Delete this conversation".
- Empty: "No chats yet" (`:857`, 11 px muted).
- Loading: five skeleton rows, `h-9`.
- Errors: "Could not load your bots" (`:474`), "Could not load these chats" with Retry (`:844`), "Could not open that conversation", "Could not delete that conversation".

Below the bots: ghost "New bot" (`:487`) and the archived button "{n} archived" (`ArchivedBots.tsx:38`).

Dialogs from the list:
- **Delete this conversation?** (`:536`). Body: "\"{title}\" and every message in it go. This cannot be undone. Audit rows are kept: they are a trade record and they outlive the conversation the trade was typed into." Engine chats add: " The engine keeps its own copy of this chat, in its program's folder on the machine running OpenAlgo." Buttons Cancel, "Delete" (destructive; "Deleting" while busy).
- **Archived bots** (`ArchivedBots.tsx:43`), description "Their chats are kept until you delete a bot." Rows: avatar 28, name, outline "Restore", trash "Delete". Error "Could not restore the bot".
- **Create a new bot** (`CreateBotDialog`): "Name the bot and pick its shape and colour."; fields Name, Shape, Colour; Cancel / Create; link "Import a file".
- **Archive {name}?**: "{name} leaves the sidebar, and every chat is kept. Restore it any time from Archived bots." Cancel / Archive.
- **Delete {name}?**: "Its chats stay, under {builtin}." Cancel / Delete. Error "Could not delete the bot".
- **Export {name}**: "The file holds its name, look, job, instructions, tools, learned skills, routines and watches, and the uploaded skills it has on. Keys, its model and its connectors' sign-ins stay here." Checkboxes "Include its memory", "Include its chats". Cancel / Export.
- **Import a bot** (`ImportBotDialog`).
- **{name}'s memory** (`MemoryPanel`, right sheet, `sm:max-w-md`): "What it keeps across its chats. Every chat with it reads these notes." Sections "Notes" (textarea, placeholder "Nothing yet. Ask the bot to remember something, or write a fact here, one per line."), "Changes" ("No changes yet.", Undo), "Forgotten" ("A search of past chats leaves out every passage that names one of these."). Buttons Discard / Save; on a conflict Reload / "Overwrite with mine".

#### c. Chat header (`pages/agent/AgentChat.tsx:901-952`)

Bar `px-4 py-2.5`, bottom border. Left to right:
- Title button (h1): bot avatar 28 plus bot name; title "About {botName}"; toggles the bot panel.
- "Total" caption (11 px uppercase) plus the conversation usage badge, `hidden sm:flex` (`:926`), only when "Show token usage in chats" is on and the chat has turns. Format "{n} tokens · {n} cached · $cost", "+" after the cost when some turns had no price (`UsageBadge.tsx`).
- Model picker pill, not on phone (on phone it moves into the composer).
- "Used in this session" popover button (`UsedInSession.tsx`): rows Connectors, Skills, "Web: Search".
- Ghost icon link to `/agent/config`, aria "Agent settings", SlidersHorizontal.

**Model picker** (`ModelPicker.tsx`):
- Pill text: "{label}", plus "(default)" or "on plan", plus the effort.
- Main page rows: Follow row "Use {bot}'s model" / "Use the default model"; "AI" (value or "Choose an AI"); "Model".
- Thinking segmented: Auto "The model's own setting", Low "Fastest answers", Medium "Thinks a little first", High "Thinks longest, for hard questions". "Not offered by {model}" when disabled.
- Model list: "Search models", "Show all {n} models" / "Show suggested only", "Default", "(bot's model)", "Not ready" (warning), "Sign in", "Manage models".
- Placeholders "Loading models", "No enabled model"; label "Select a model".
- Error under the composer: "Could not change this chat's model" (`AgentChat.tsx:793`).

#### d. Thread

Reading column `mx-auto w-full max-w-3xl` (768, `AgentChat.tsx:143`), `space-y-6 px-4 py-4`, a 40vh spacer at the end so the latest turn can scroll up to the top.

Empty states (`:966-1011`), bot avatar 64 centred:
- **A new bot that offers setup** (`SetupCard.tsx`): micro label "Pick a starting point" with Sparkles (`:29`); heading "What should I help you with first?" (`:32`); body "{botName} sets itself up for the job you pick, asking what it needs first. Something else lets you describe the job yourself."; outline buttons, in order (`lib/agent/setup.ts`): "Watching the market and my watchlist", "Options: chains, Greeks and strategies", "My positions, orders and P&L", "Research on stocks and sectors", "Writing and testing strategies"; ghost "Something else". After Something else: "Describe the job below, and {botName} sets itself up for it."
- **New chat**: "Ask {botName}" (`:989`) and "It reads your platform through the same service layer the rest of OpenAlgo uses, and it can write an OpenAlgo strategy or a Flow workflow for you to review."
- **An opened conversation with no messages**: "This conversation is empty" and "Nothing was stored against it, which happens when a run was interrupted before it answered. Ask something below to carry on in this thread."

Time stamps between turns (`lib/agent/timeStamps.ts`): "Today 3:19 PM"; exact time on hover "13 Dec 2026, 3:19:42 PM IST".

**User turn** (`Message.tsx`): bubble right-aligned, `max-w-[85%]`, rounded with a small bottom-right corner, primary fill (or the bot's colour when "Your messages in the bot's colour" is on). Note "sent mid-turn" when steered. Actions on hover: "Copy" / "Copied", "Edit message".
- Editing (`MessageEditor.tsx`): aria "Edit your message"; note "Sending replaces this message and discards the reply below it."; Cancel / Send.
- Errors: "That message cannot be edited yet. Wait for the turn to finish, then retry." (`AgentChat.tsx:529`), "Could not edit that message" (`:547`).

**Assistant turn**, top to bottom:
1. Report caption for a routine's report: routine name, IST time, "See run" link (`Message.tsx` ReportCaption).
2. Compaction notes (`CompactionNote.tsx`): "Earlier context summarized" (hint "Your full conversation is still here. The agent uses this summary and recent messages when continuing."), "Chat condensed into a summary" (hint "The AI summarized earlier messages to make room. Your full conversation is still here, but the agent may not recall older details exactly."), and the divider "Fresh start · Messages above this line aren't sent to the bot · Undo".
3. "Reasoning" collapsible.
4. Tool timeline (`ToolTimeline.tsx`), shown when "Show tool calls" is on: step pills (13 px, rounded, bordered) with statuses "Running", "No result", "Nothing ran", "Completed", "Failed", "Not approved". Expanded detail sections "Tool", "Input", "Result", "Media"; result tables end "Showing {n} of {m} rows.". A finished run folds to a check plus "{n} steps · label, label ×2 +k more", title "Show every step". Step labels: "Search the web", "Open a web page", "Ask you", "Update its memory", "Search its memory", "Run a command", "Look up tools"; other tool names are humanized.
5. Prose (markdown), charts and cards (`components/agent/viz/*`), the engine request card, a streaming code block ("writing").
   - Data view card (since main 1f468b25; `viz/DataViewCard.tsx`, `lib/agent/dataViewParts.ts`): drawn by the OpenUI dashboard library in its own Card, title (fallback "Data") with the view kind as subtitle: "Ranking", "Values", "Change", "Parts of a whole", "Parts over time", "Over time", "Before and after", "In its range", "Side by side", "Headline". Under it, 11 px muted lines: "Snapshot" / "Snapshot. Source: {source}", "Indexed to 100 at {time}", "Shown as a table: {reason}", the chooser's notes ("The last bar is still forming, so it is drawn dashed.", "The shares add up to {total} percent, not 100."). Fallback: "The view could not be drawn, so the stored rows are shown." over a plain table captioned "The rows the tool read". Loading: a 200-high skeleton card, aria "Loading the chart". A small "Retry" after a temporary read failure. Surfaces, border, grid and ink take our tokens (`--card`, `--border`, `--foreground` at 64 and 52 percent); the marks keep the library's own palette in every look. No board draws one; detail in recon/frontend-changes-2026-12-18-2300.md.
6. Media items and failed-action strips.
7. Status line while running (`TurnStatusLine.tsx`, `h-9`): working dots, mascot 28, a phrase. Thinking phrases: "Thinking", "Thinking it through", "Mulling it over", "Working on it". Step words (`lib/agent/liveStatus.ts`): "Thinking", "Writing the answer", "Waiting for you", "Asking you", "Checking prices", "Reading option data", "Looking at your account", "Working on an order", "Drawing a chart", "Running the numbers", "Looking up symbols", "Searching the web", "Using a connector", "Updating notes", "Writing code", "Setting a reminder", "Reading up", "Working".
8. Notices: info (muted), warning (amber), error (red).
9. Question cards (`QuestionCard.tsx`): tabs "Question {n}" when several; "Pick all that apply."; an input "Something else" or "Your answer"; button "Send" or "Send answers"; after: "Answer sent."
10. **Approval block** (`Message.tsx:411-458`): amber bordered card. Headline "This turn is waiting for your approval." (`:437`, 12 px, weight 500). One item per call (`ApprovalParts.tsx:17-25`): tool name (12, weight 500) over its arguments as JSON in a `<pre>`, mono 11 px, max height 160, scrolls. If details are missing: "Some details did not arrive ({list}), so this cannot be approved. Reject it and ask again." (`:39`). Buttons: "Approve" (primary, sm; disabled when details are missing), "Reject" (outline, sm). Special call types render their own body (save, routine code, routine resume, routine delete, connector action).
11. Model notes: "Answered by the quick model, {m}"; "{reason} {model}, your backup model, answered instead. It cannot place orders."
12. Per-turn usage (when on): "12,345 in · 1,100 out · 9,000 cached · 400 reasoning · $0.0123". Cost variants: "-" when unknown, "included in your ChatGPT plan", nothing for an engine turn. Tokens use en-US grouping; cost "$x.xx", four decimals under $1.
13. Actions: "Copy", "Try again".

Origin lines (a centred icon line before a turn that started on its own): check-back, routine, watch; details "What started it", "What its code printed".

**Engine request card** (`EngineRequestCard.tsx`), amber card like the approval block:
- Headline "This turn is waiting for your approval." (`:159`), default line "The engine asks to run {tool}."
- Paper order: "This bot trades on paper. An approved order goes to the sandbox." (`:91`).
- Live order, red, only when the bot is not on paper and the app is not in Analyzer: "Analyzer mode is off. An approved order goes to your broker account." (`:94`).
- Countdown "Expires in m:ss" (`:57`).
- Buttons: "Approve" or, for a command, "Approve once" (`:111`); "Always allow this command" (`:121`, commands only); "Reject" or "Deny" (`:131`).
- Closed sentences (`:17-55`): "Approved. The result follows below.", "Saved. This exact command runs without asking from now on.", "Rejected.", "Expired.", "Expired after five minutes without an answer.", "Declined because the page closed.", "Declined because the reply ended.", "Declined because the bot asked you a question first: your answer may change it.", "This request was already answered.", "Sending your answer.", "Approved by its routine, which trades on its own. The result follows below."
- Error: "Your answer did not reach OpenAlgo. Try again." (`:77`).

#### e. Composer dock (`AgentChat.tsx:1059-1156`)

Pinned to the bottom of the thread column, top to bottom:
1. Destructive alert for a send, edit, model or route error. Messages include "Could not open that chat" (`:746`).
2. Usage badge on phone only (`sm:hidden`, `:1073`).
3. **Check-backs** (`CheckBacks.tsx`), small bordered muted strip, `max-h-32`, scrolls. Lines: "{bot} comes back at {due}: {note}", "{bot} comes back now: ", "Did not come back at {due}: ", "Paused, does not start until resumed on the Automations page (due {due}): ", "Could not start yet, trying again: {outcome}". Button "Cancel" or an X to dismiss.
4. **Watches** (`Watches.tsx`), same strip. Lines: "{bot} watches for {SYMBOL} at or above {level}, last {price}: ", "{bot} watches order {id} ({symbol}): ", "{SYMBOL} never got to {level} by {time}: ", "Order {id} was still open at {time}: ", "Paused, not checked until resumed on the Automations page: ...". Button "Stop" or an X.
   - Both strips carry the "Also send the answer to" menu (`AlsoSendMenu.tsx`): channels Telegram, WhatsApp, Slack, Discord; empty "No alert channel is set up. Set one up on the Alerts page."; after "Also sent to {list}."
5. **Queued messages** (`QueuedMessages.tsx`): labels "Steering", "Send now", "Steer next", "Stop and send next", "Stop and send all"; notes "Sends when this turn finishes.", "Sends next.", "Sends after you answer the card above. A message never answers it for you."
6. Describing pill: "Your next message is the job {botName} sets itself up for", X aria "Back to the starting points".
7. **Composer** (`Composer.tsx`), rounded bordered box, `p-2`:
   - Attachment chips with "{used} of {cap}" (cap 8 MB); the count turns red above 80 %.
   - Textarea, grows to 200 px: placeholder "Ask about your positions, a symbol, a strategy or a workflow" (`:206`), aria "Message the agent" (`:532`). While a bot works, the placeholder becomes "{bot} is working. Enter sends this into the running turn", "{bot} is working. Enter stops it and sends this", or "{bot} is working. Sends when this turn finishes" (`lib/agent/followUp.ts`).
   - Controls row, left to right: "+" menu (aria "Add to this message": "Attach files", "Attach chart screenshot", an image refusal note when the model cannot read images, checkbox "Web search"); the phone model picker; "Commands in this chat: {level}" (only when the bot has commands on; options "As the bot", "Ask for approval", "Approve for me", "Full access"); voice ("Talk to {name}" / "Stop the voice session"); context ring; dictate ("Dictate into the message" / "Stop dictating"); Send (aria "Send the message", title "Send").
   - While running: Stop (aria "Stop the running turn", in the bot's colour) or the follow-up send with its chevron menu "Ways to send while the bot works": "Steer now" ("Steer it into the running turn"), "Queue" ("Run after the current turn"), "Stop and send" ("Start the turn over with this message. Also stops the work it started"); shortcuts Enter and Ctrl+Enter (Cmd+Enter on Mac).
   - Hint line under the box (`:666`): "Enter to send, Shift and Enter for a new line."; "A file is not a question. Say what you want done with it."; running: "Running. Enter steers your message into this answer." / "Running. Enter keeps your message for when it ends." / "Running. Stop ends the turn on the server, not just here."; "Web search is off for this conversation."
   - Errors: "There was no chart to capture.", "The chart screenshot could not be taken.", "That file could not be read.", "{label} cannot read PDF files. Pick a model that reads them to attach one.", "This model cannot read images.", "This browser cannot take dictation. Chrome, Edge and Safari can."
   - **Context ring** (`ContextRing.tsx`), 28 px; quiet, then amber, then red. Popover (w 288) "Context": "{p}% used", "{x} of {y} tokens", or "No reading yet. It shows after the bot's next reply.", or "This model's context window is not known, so there is no share." Rows "Compact context" ("Compacting..."): "Summarizes older messages into a short note. The whole conversation stays here." and "Start fresh" ("Starting fresh..."): "The bot stops reading the messages above. Nothing is deleted; memory and learned skills stay.", shortcut Ctrl+Shift+K.

Spoken lines during a voice session: "You" / agent name, left rule 2 px, 12 px. Voice approval line: "That needs your approval before I can place it." Fallback voice name "Agent".

#### f. Bot panel (`components/agent/bot-panel/*`)

`BotSidePanel.tsx`: 320 wide column with a left border from md up; below md it covers the whole chat (`absolute inset-0`).
- Top: round "Settings" and "Close" buttons.
- Hero: avatar with "Edit avatar"; editable Name and Job (placeholder "What it does", or for the built-in bot "Every chat without a bot of its own").
- Pill tabs "Details" / "Journal".
- Save error: "Could not save that change".

Details tab (`DetailsTab.tsx`):
- Model section: rows Model and Reasoning (options "Model's own", Low "Quick answers", Medium, High). Locked hint "Stop this bot's turn before changing its model".
- "What it keeps": Memory ("Notes and skills every chat with it reads"); Instructions (first line, or "None yet"); Automations ("Tasks it does on a schedule or when called", value "{n} on" or "None", opens the Automations page for this bot); Skills ("Guides it reads for a kind of task", value "{n} on" or "None on").
- "What it may do": Tools; Connectors; Commands ("Runs commands on this computer", value the level or "Off"); switch "May place orders" ("Every order still asks you first"); switch "Trade on paper" ("Orders and account reads use the sandbox").
- "Conversations": "New chat" and the bot's chat list.

Journal tab (`JournalTab.tsx`): "What {bot} did each day: the changes it made, its answers and what it spent. Times are IST." Day navigation Previous day / Today / Next day. Sections "Changes it made" (empty "No orders or other changes."), "Answers" ("No answers."), "Spend" ("Nothing spent."). Cap note "Only the first 300 of this day are shown."

Sub-pages (`pages.tsx`): Settings, Instructions (placeholder "How it should work, what to watch, what to leave alone.", Discard / Save), Tools ("All tools"), Connectors ("All connectors"; empty "No connectors are set up. Add one in Agent settings."), Commands, Skills, History ("Every change to its settings").

Avatar editor: Colour; Face (Cut out / White / Black); "Pick a custom colour"; Reset / Done.

#### g. Inbox (`/agent/inbox`, `components/agent/Inbox.tsx`)

Sheet from the left, `w-full sm:max-w-md` (448) (`:173`).
- Title "Inbox" (`:175`). Description (`:177`): "What waits on you: approvals, questions, sign-ins and routines that could not run. Results go to each bot's chat."
- Kind labels (`:53-59`): "Approve or reject", "Question", "Sign in", "Could not run", "Engine off", "Skills", "Alerts stopped". Could not run, Engine off and Alerts stopped are red; the rest amber.
- List row: sender (bold), kind label, relative time; subject (12, weight 500); two-line preview. Senders include "Engine safety test", "WhatsApp", "A bot" (`lib/agent/inbox.ts`).
- Loading: "Reading the inbox" (`:279`).
- Empty (`:284`): "Nothing waits on you." and "When a bot needs an approval, an answer or a sign-in, or a routine could not run, it shows up here. What a routine found goes to its bot's chat."
- List error with outline "Retry".

Reading view:
- Back "All items" (`:410`). Header: sender, kind, IST time ("Mon 7 Dec, 10:30 IST", `lib/agent/istTime.ts`).
- Approval: the parked calls (same JSON items as the thread); "This goes to the Sandbox." when the bot is on paper (`:506`); "It expires at {time} if nobody answers." (`:510`); note input placeholder "A note for the bot (optional)", 500 characters (`:517`); "Approve" (primary, `:528`), "Reject" (outline, `:537`).
- Question: the question card, with an optional report box.
- Skills offer: "Turn on {titles} for a bot?"; "{titles} stay off for every other bot, and each skill on adds to every message that bot gets."; label "Bot" with a select; "Turn on" / "Not now" (`:610`); link "Open {bot}'s Skills settings".
- Other kinds: their text and an outline "Dismiss" (`:447`).
- Links by kind: "Open the engine settings", "Open the WhatsApp page", "Open the connector's page", "Open the automation", "Open on the Trading page", "Open the chat".
- Screen-reader announcements: "Sent." / "Dismissed." then "Next: {subject}, from {sender}." or "Nothing else waits on you."

Browser notification titles (`NOTICE_TITLES`): "A bot waits on your approval", "A bot asks you", "A run waits on a sign-in", "A routine could not run", "An engine needs you", "Skills are now turned on per bot", "An alert channel stopped". Not drawn on the page; listed so nobody invents them.

#### h. Toasts

None on the chat page. Errors are inline alerts and lines.

#### i. What updates live

- The answer streams in over `fetch` text/event-stream (`lib/agent/stream.ts`): prose, tool steps, status phrase, usage.
- Socket.IO page events (`lib/agent/pageEvents.ts`): engines, conversations, sign-in, bots, check-backs, routines, watches, inbox, channels, queue, status. So the Inbox badge, the chat list running lines and "{n} queued", the check-back and watch strips (last price), and the engine card's countdown all change without a reload.
- Live quote cards and the straddle card in the thread tick on market data.
- The relative times re-render.

### 1.4 Markets

- **Crypto at page level: none.** No `isCrypto`, `broker_type` or `CRYPTO` branch in `pages/agent`, `components/agent` or `lib/agent`. The first assessment holds for the page frame, the sidebar, the composer, the approval blocks and the Inbox. Draw no crypto row for these routes.
- What a crypto broker would still change, as data only (Check items, not drawn):
  - Inline cards take their currency from the tool payload, default INR (`viz/snapshot/parts.tsx:34-45`, `LiveQuotesCard.tsx:219`, `InstrumentCard.tsx:371`, `snapshotSpec.ts:259`); the backend sets `CURRENCY = "INR"` (`services/agent/tools/account.py:73`). On a crypto broker those cards would show a rupee sign today.
  - The payoff card and the watch prices group the Indian way (en-IN; `lib/agent/watches.ts:17`).
  - Data views (chart cards in an answer, main 1f468b25, 18 Dec 23:00 sync): money carries ₹ with lakh and crore grouping for the broker reads; a connector's money carries its stated currency or none; crypto reads carry no currency sign (`services/agent/data_table.py` `currency_of`). Axis dates are IST in any browser zone.
  - The agent's tools accept `CRYPTO` (`services/agent/prompts.py:636`, "CRYPTO (Delta Exchange only)").
- WORDS-BY-MARKET: the approval block shows raw arguments as JSON (`"product": "MIS"`). That is data, shown verbatim in mono; do not add the approved plain words ("MIS · Intraday") inside JSON. No quantity words appear in chrome.
- Times: IST everywhere (`lib/agent/istTime.ts`, `timeStamps.ts`, Journal "Times are IST."). There is no zone slot in the source; draw the source.

### 1.5 Today's layout and what is wrong with it for a trader

- Frame: old `Navbar fluid` 56 on top, then a flex row: conversation list 256 (or 48), chat column, bot panel 320 when open (`md:static`). Header `px-4 py-2.5`. Reading column capped at 768 and centred.
- Breakpoints in use: `sm` hides the header usage (`hidden sm:flex`) and shows it in the dock instead (`sm:hidden`); `md` decides the bot panel (column vs cover); the list collapses by default below 768 (JS media query). There is no `lg` or `xl` rule, so a 1440 or 1920 screen gets wide empty gutters either side of a 768 column.

What is wrong:
1. At 1440 the reading column is 768 wide in a ~1180 wide area; the approval JSON, tables and cards are squeezed while 400 px sit empty.
2. An approval sits in the scroll flow. If the trader scrolls up to read, the block with its five minute countdown can be off screen. Nothing outside the thread shows that something waits, except the Inbox badge.
3. Hover-only controls (new chat per bot, bot menu, delete chat) are unreachable on touch.
4. On a phone the expanded list leaves 134 px for the thread, and the collapsed column costs 48 px of 390 for five icons.
5. The bot panel at 768 to 1023 leaves 448 px for the thread next to a 256 list.
6. Amber, emerald and red are used as raw Tailwind colours, not the money and state tokens.
7. The 11 px "Total" caption and 11 px JSON are below the v3 type floor of 12.

### 1.6 Proposed v3 layout

**Shell**: AppShell Ca39, `current: "agent"`, title "Agent" (the nav label). Rail drawn collapsed (56) on these boards so the three body columns fit; the trader can expand it. Top bar 48 with AccountControls Ca1Y (broker badge, mode plate, mode switch, theme, avatar). Status strip 28. Body 1440 x 824.

**Desktop 1440 x 900** (body 1384 wide after the rail):

| Column | Width | Content | Components |
| --- | --- | --- | --- |
| Conversations | 256 | Top row (Hide conversations, Search, Inbox, Automations, New chat), bot sections, chat rows, New bot, "{n} archived" | Panel drawn on SectionPanel Ca29 (no title band; the top row is its header, 40 high); IconButton Ca1D for the top row, Input Ca1E (search, 28), CountPill CaW for the Inbox badge, the mascot drawn locally at Avatar CaY sizes, Tag CaT for "Trading", Skeleton Ca10 for loading, Menu Ca1H for the bot menu, Spinner CaZ |
| Thread | flex (808 with the bot panel open, 1128 closed) | Chat header 44, thread, composer dock | Header drawn locally on a 44 band (PageHeader Ca2S is too tall); Tag, Popover Ca16 for Used in this session and the context ring; the reading column grows to 880 (not 768) so tables and JSON breathe, still centred |
| Bot panel | 320, on demand | Hero, Details / Journal, sub-pages | Tabs Ca1J (two tabs), KeyValueList Ca27 rows for "What it keeps" and "What it may do", Switch Ca1K, SelectTrigger Ca1G |

Why: the list stays visible because traders switch between bots; the thread keeps a reading measure; the bot panel is a column on desktop because it edits what the chat does next and the trader wants to see both.

**Approval in v3**: draw the approval block locally as a card: warning ground tint, 1 px warning edge, radius 0 (it is a panel), headline 12 weight 600 in the warning text tone, each call as a tool name over JSON in Geist Mono 12 in a pressed well (max 160, scrolls), then Button CaS `primary` "Approve" and `outline` "Reject", size 32. On the engine card the countdown "Expires in m:ss" sits right-aligned on the headline row in mono; the live line is an InlineAlert Ca14 tone `loss` inside the card. Proposal (layout only, no new words): when an approval exists in the open chat and the block is scrolled out of view, the dock shows the same block pinned above the composer. If the owner rejects this, keep it in flow.

**Composer**: drawn locally: a 1 px edge box on `raised`, radius 6 (an input), textarea 14 px Mona Sans, controls row 32 high: IconButton Ca1D for "+", dictate and voice; the context ring drawn locally (28); Send as an ink IconButton (the page's one primary). Hint line 12 px text3. Check-back, watch and queued strips as compact bordered lists above it (row 28, 12 px), warning dot for "waits".

**Messages**: user bubble drawn locally (ink fill, onInk text, radius 12 with a 4 px corner, max 85 %); assistant prose on the surface, no bubble. Tool steps as Tag CaT-like pills with StatusPill CaV tones (Running = working, Completed = done, Failed = failed, Not approved / No result / Nothing ran = off). Usage line mono 12 text3. Question card: Tabs Ca1J, Checkbox Ca1L / Radio Ca1M, Input, Button.

**Inbox**: keep it a sheet from the left (it is a sheet today), 448 wide, full body height, drawn as a Dialog Ca15 variant docked left with no scrim. List rows 56 (sender row, subject, preview). Kind labels as Tag with warning or loss tone. Reading view with KeyValueList for header, the approval card as above, Textarea Ca1F for the note.

**Tablet 1024 x 768** (rail 56, body 968 x 692):
- Conversations 256 + thread 712. The bot panel opens as a 320 sheet over the right of the thread (not a column), so the thread never drops under 640. This is a layout change from today's `md:static`; flag it for approval.
- Approval block and composer as desktop.

**Tablet 768 x 1024** (portrait): conversations collapsed to the 48 icon column by default (today's behaviour starts expanded here); thread fills the rest; bot panel as a sheet.

**Phone 390 x 844** (PhoneTopBar Ca32 48, PhoneBottomBar Ca33 56 + 34, body 390 x 706):
- Chat header 44 (drawn locally): "Show conversations" icon (44 target) at the left, bot avatar and name (opens the bot panel as a full-height sheet), Inbox with its count, "Agent settings" icon. Search, Automations and New chat move into the conversations sheet's top row; nothing is dropped.
- Conversations open as a full-width sheet from the left (today it pushes the thread).
- Thread full width, 12 padding. Usage badge in the dock (as today on phone).
- Composer above the bottom bar; the model picker sits in its controls row (as today on phone). All targets 44.
- The approval block keeps both buttons side by side at 44 high.
- Check: whether the shell's bottom bar should hide while the composer has focus (keyboard open). Not decided here.

**Analyzer look**: same layout on the blueprint ground; the mode plate "Analyze" shows in the top bar. The engine live line does not show in Analyzer (the source hides it there), so the Analyzer board shows no red line.

### 1.7 Sample data

- User "trader", avatar initial "T" (as `pages-books-a`; the spec's default initial is "R": pick one and keep it on every Agent board). Session 17 Dec 2026, 14:35 IST. Broker badge `zerodha`.
- Bots: built-in "OpenAlgo" (green hexagon, per docs), "Options desk", "Morning brief". One archived: "1 archived".
- Chats under OpenAlgo: "RELIANCE intraday check" (2m ago, current), "Positions review" (1h ago), "NIFTY straddle at 26,000" (3d ago, Trading tag), "Untitled conversation" (5d ago). Options desk: "Weekly expiry plan" (running: "Reading option data · 1 queued").
- Inbox badge 2. Items: "Approve or reject" from "Options desk", subject "place_order NIFTY29DEC2626000CE"; "Could not run" from "A bot", subject "Opening check".
- Header: "OpenAlgo", model pill "gpt-5.1 (default) · Medium" (Check: use a model id from the provider catalog), Total "24,410 tokens · 9,000 cached · $0.0412".
- Thread: user "How are my positions doing, and should I trail the RELIANCE stop?" Assistant: tool steps "Looking at your account" folded to "2 steps · Positions, Quotes"; a positions answer quoting the spec table (RELIANCE +250 @ 1,531.40, LTP 1,543.25, P&L +2,962.50; NIFTY29DEC2626000CE +150, P&L +2,947.50; SBIN -400, P&L -1,100.00; open total +4,810.00); usage "12,345 in · 1,100 out · 9,000 cached · 400 reasoning · $0.0123".
- Approval block, API model:

```
place_order
{
  "symbol": "RELIANCE",
  "exchange": "NSE",
  "action": "SELL",
  "quantity": 250,
  "product": "MIS",
  "price_type": "SL",
  "price": 1536.00,
  "trigger_price": 1536.50
}
```

  Arguments match the backend tool signature (`services/agent/tools/orders.py:468`). Engine variant: same JSON, "Expires in 4:12", and on the Live board the red line.
- Check-back strip: "OpenAlgo comes back at Thu 17 Dec, 15:10 IST: Review RELIANCE after the close". Watch strip: "OpenAlgo watches for NIFTY at or above 26,050.00, last 26,012.45: Tell me on a breakout".
- Context ring 38 %, "48,600 of 128,000 tokens".

---

## 2. Agent settings: `/agent/config/:section`

### 2.1 Who comes here and what they come to do

The person who runs the instance: adds a model and its key, tests it and makes it the default, turns trading on or off for the agent, connects Telegram or WhatsApp, adds connectors, sets web search and voice, and moves the agent to another install. They come once to set up, then rarely, usually from the setup gate, the chat header's settings icon, an Inbox link, or Admin ("Agent Config", per docs).

### 2.2 Priority

| Viewport | Above the fold | Lower or behind a disclosure |
| --- | --- | --- |
| 1440 x 900 | Header ("Back to chat", "Agent settings"), the full section list with hints, the first group of the open section with its status lines and its action | The section's folds (Manage, Set up), long helper text, the provider catalog under the models table |
| 1024 x 768 | Same; the section list is still a column at 1024 | Hints stay; folds as desktop |
| 390 x 844 | Header, the section strip, the open section's first group | Everything else scrolls; the models table becomes stacked rows |

For Models: "Your models" with its status line and the table's first rows must be above the fold at 1440; the provider catalog ("Add a model") follows. For Trading: the switch and, when on in Live, the red alert.

### 2.3 Inventory

#### a. Frame (`pages/agent/AgentConfig.tsx`)

- Header (`:278-285`), `px-4 py-3 sm:px-6`, bottom border: ghost sm "Back to chat" with ArrowLeft, then h1 "Agent settings" (16, weight 600).
- Body (`:288`): column below lg, row from lg.
- Section list, nav aria "Settings sections" (`:239`): below lg a horizontal scroll strip with a bottom border; from lg a 256 column with a right border. Current item muted fill, weight 500. Each item: title, and from lg a hint line (`:256`, 12 px muted).
- Content (`:291`): `space-y-8 px-4 py-6 sm:px-8`, capped at 1024 (`max-w-5xl`) except the wide Models section.
- Error boundary per section (`:79`): "{name} could not be shown. The error has been logged; reload the page to try again. The other sections still work."
- An unknown slug goes to `/agent/config`.

Sections, in order, with hints (`components/agent/config/sections.ts:8-28`):

| Slug | Title | Hint |
| --- | --- | --- |
| models | Models | Add models, set the default and reasoning (wide) |
| engines | Engines | Coding agents and a backup |
| behaviour | Behaviour and limits | Quick model, memory, usage, spend |
| trading | Trading | Orders from the agent |
| chat-apps | Chat apps | Telegram and WhatsApp |
| connectors | Connectors | Tools from MCP servers |
| web-search | Web search | Search and page reading |
| voice | Voice | Talk to the agent |
| move | Move your agent | Export and import everything |

Shared row anatomy (`config/SettingsList.tsx`):
- Group: h2 14 weight 500 with optional actions, then a rounded bordered card of divided rows, then an optional footnote.
- Row (`SettingsItem`): min height 64, `px-4 py-3`; a 32 leading icon or logo; title 14; status line 13 with a 6 px dot (emerald ready, amber attention, none neutral); the control at the right (a switch, a select, or an outline sm button whose label becomes "Close" while its fold is open); the fold body `px-4 pb-4`.
- `SettingsFold`: a row with a value and a chevron.

Status texts (`config/settingsStatus.ts`), drawn in the status line:
- Engines: "Checking", "Not available here", "Not installed", "Needs an update", "Needs attention", "Not signed in", "Kept off for chats", "Signed in", "Testing after an update", "Run the safety test", "Changed since its safety test", "Off for chats", "Ready · {account}".
- ChatGPT plan: "Signed in", "Signing in…", "Checking", "Could not be checked", "Not signed in".
- Models: "None yet", "{n} models · {name} by default".
- Telegram: "Paused · {label}", "Paired · {label}", "Not paired · Start OpenAlgo's Telegram bot first", "Not paired".
- WhatsApp: "On · {label}", "On · OpenAlgo's WhatsApp bot is stopped", "Off · Link WhatsApp first", "Off · Linked by another user", "Off".
- Trading: "Off", "On · Live: approved orders reach your broker" (attention), "On · Analyzer mode: orders stay in the sandbox" (ready), "On".
- Voice: "Off", "Needs an OpenAI key", "On".
- Spend: "Off. $x spent this month", "$x a month", "$x of $y this month".
- Backup: "Off", "Its model is gone or switched off".
- Web: "{name} · Reads whole pages".
- Row actions: "Set up" / "Manage".

#### b. Models (wide)

Order (`AgentConfig.tsx:117-135`): heading "Your models" with its status line, the registered models table, group "Plans" with the row "ChatGPT plan", then the provider catalog.

**Registered models table** (`config/RegisteredModelsTable.tsx`), headers in order (`:367-374`):

| # | Header | Align | Cell |
| --- | --- | --- | --- |
| 1 | Model | left | display name; model id in mono below; "ChatGPT plan" badge where it applies |
| 2 | Provider | left | OpenAI, Anthropic, Ollama, OpenAI compatible, LiteLLM, Engine |
| 3 | Key | left | key fingerprint in mono plus "this model only" or "shared by every {P} model"; or "No key stored", "No key needed", "your ChatGPT plan sign-in", "No plan connected yet" |
| 4 | Capabilities | left | "Reasoning" select; badges "Vision", "Tools unreliable" (amber), "Text and tools" |
| 5 | Last test | left | "Passed" (emerald) or "Failed" (red) or "Not tested"; relative time; "{n} ms"; "Details" / "Hide details" |
| 6 | Enabled | center | switch |
| 7 | Default | center | radio |
| 8 | Actions | right | "Test" ("Testing"), edit icon, remove icon |

- Loading: three skeleton rows, sr "Loading configured models" (`:327`).
- Error: "Could not load your configured models" with "Try again" (`:340`).
- Empty (`:354`): "No models configured yet" and "Add one from a provider below. Everything you add appears here."
- Footnote (`:712-718`): "The default model answers wherever no model is picked. It has to be enabled and to have passed a test, which for an engine is its safety test on the program installed now. An engine as the default answers new chats, chat apps, routines and the chart assistant; only voice still needs an API model. With no default, new chats, chat apps and routines run on the model last picked in the Agent chat. Reasoning is how hard a model thinks in a chat whose own reasoning is left on Auto. Keys are stored encrypted and are never shown again: the fingerprint is enough to tell two keys apart."
- Remove dialog "Remove this model?" (`:746`) with variant bodies; "Remove" / "Removing".
- Edit dialog "Edit model": Provider, Model id, Display name, Base URL (placeholder "http://127.0.0.1:11434"), API key ("Leave blank to keep the stored key"), "Store this key for" (Every {P} model / This model only).

**ChatGPT plan** row and fold (`config/ChatGptSubscriptionPanel.tsx`): "Continue with ChatGPT" ("Opening the sign-in page"); waiting state "Waiting for you to finish signing in"; "Cancel sign-in"; countdown "Expires in m:ss"; remote path "Sign in on your own computer" with "Download the sign-in tool", "Get an import code" ("Getting a code"), "Copy code", "This code has expired. Get a new code."; signed-in facts "Signed in as", "ChatGPT plan" ("Plan usage allowed" / "Plan usage not allowed"), "Credential", "Signed in from" ("Your own computer, with the sign-in tool" / "The machine running OpenAlgo"); notice "You're using your ChatGPT plan" with "Got it".

**Provider catalog** (`config/ProviderCatalogPanel.tsx`): heading "Add a model", "Pick a provider, paste its key once, and tick the models you want.", link "Add a model by hand"; alerts "The provider catalog could not be loaded", "LiteLLM is not installed on this server"; "Search providers"; provider cards (icon, "{n} added", name, badges "{n} models", "key stored", "runs on your plan", "no key needed", "needs a URL"); "Showing {n} of {m} chat providers", "Show more providers". Provider page: "All providers", "Model not listed", "These bill to your plan, not to API credits", "Search models", checkbox "Only models that can call tools"; model row: mono id, context, price "$x in / $y out per 1M" or "price unknown" or "covered by your ChatGPT plan", badges "tool calling", "cannot call tools, so it cannot drive this agent", "tool support unknown", "vision", button "Add" or "Added"; "Showing {n} of {m} models.", "Show more models".

**Add a model dialog** (`config/AddModelDialog.tsx`): title "Add a model" / "Model registered". Fields: Provider kind (select, "Choose a provider kind"); Model name ("Model name as the provider publishes it"); Display name ("What the chat picker shows. Left blank, the model name is used."); Base URL (placeholder "http://127.0.0.1:11434"); API key ("Pasted once, stored encrypted, never shown again"); "Key applies to" (Every model of this provider / This model only). Validation texts at `:184-202`. Buttons Cancel / "Add model" ("Adding"); after: "Test now", "Add another model", "Done".

#### c. Engines

Group "Engines" (`config/EnginesPanel.tsx`): one row per engine (Claude Code, Codex, OpenCode, Antigravity per docs), a "More providers" fold (`:542`), then "Re-test engines automatically after they update" (`EngineRetestRow.tsx:9`) and "Backup model for engines" (`BackupModelRow.tsx:26`, select with "Off").
- Engine fold: "Check again" ("Checking", `:131`); definition list Version, Program ("Program (your setting)"), Signed in ("Yes", "Yes, with an API key", "Unknown", "No sign-in stored: {title}'s free models only"); "Models" with badges; "Copy command"; "In PowerShell:", "In Command Prompt:"; safety test ("Model to test on", "Test", "Test again", "Testing"); program path ("Set program path", "Change program path", "Save path", "Use the automatic search").
- Errors: "OpenAlgo could not list the engines." with "Try again" (`:523`), "OpenAlgo could not start a new check." (`:490`). Loading sr "Looking for engines on the machine running OpenAlgo" (`:514`).
- Backup helper (`BackupModelRow.tsx:86`): "When Claude Code or Codex has reached its plan's usage limit, or is signed out, this model answers your message in the same chat instead. It reads the chat so far and cannot place orders. ..."

#### d. Behaviour and limits

Group "Behaviour and limits", seven rows in this order (`AgentConfig.tsx`):
1. "Quick model for simple questions" (switch; status On / Off / Unknown; helper in `QuickModelRow.tsx`).
2. "Notice lasting facts in chats" (`MemoryNoticeRow.tsx`).
3. "Show token usage in chats" (`ShowUsageRow.tsx`).
4. "Show tool calls" (`ShowToolCallsRow.tsx`).
5. "Your messages in the bot's colour" (`ColorUserBubblesRow.tsx`).
6. "Sending while a bot works" (`FollowUpDefaultRow.tsx:25`): select "Steer into the running turn" / "Queue for after it".
7. "Monthly spend limit" (`SpendLimitRow.tsx:22`): "$" prefix, number input placeholder "No limit" (w 144), outline "Save". Helper (`:148-151`): "API models billed per token stop taking new messages once this month's spend reaches the limit; an answer already running finishes. ChatGPT plan models and engines are not counted and keep answering. Leave it empty for no limit. Months follow India time."

Copy each row's helper verbatim from its file; they are two to four lines each.

#### e. Trading (`config/TradingRow.tsx`)

- Group "Trading", row "Let the agent place orders" (`:85`) with a switch.
- When on in Live, a destructive alert (`:100`): "This instance is in live mode, so an order you approve is sent to your broker with real money. Switch the platform to analyzer mode first if you want approved orders to reach the sandbox instead."
- Helper (`:108`): "Every order the agent proposes stops for your approval, and the risk limits still apply after it."
- Live board: alert shown, status "On · Live: approved orders reach your broker" (warning dot). Analyzer board: no alert, status "On · Analyzer mode: orders stay in the sandbox".

#### f. Chat apps (`config/ChatAppsGroup.tsx`)

- Group "Chat apps". Footnote: "Only the account you pair reaches your bots, and on WhatsApp only your chat with yourself; messages from anyone else are ignored."
- Telegram row: action "Pair" / "Manage"; fold "Make a code", the "/pair CODE" line with copy, "Unpair".
- WhatsApp row: action "Turn on" / "Manage"; fold "Turn on WhatsApp", "Turn off".
- Switches "Answer in Telegram" / "Answer in WhatsApp" and "Trade from Telegram" / "Trade from WhatsApp".

#### g. Connectors (`config/McpPanel.tsx`, `McpConnectorPage.tsx`)

- Row "Let the agent use connectors": status "On · The ones switched on below" / "Off · The agent answers from your broker alone".
- Group "Connectors (MCP)" with its footnote; "Search connectors"; add menu "Add custom connector", "Browse built-in connectors".
- Sections "Added" (empty "No connectors added yet." / "None of your connectors match.") and "Available".
- Card (`McpConnectorCard.tsx`): logo, title, badge (Added = ready; Needs sign-in, Sign-in expired, Paused, Failing = attention; Off, Not added = muted), subline, "Reviewed by OpenAlgo", two-line summary. Built-in sample: "NSE India", "End-of-day history and a delayed live snapshot of the NSE cash market."
- Connector page (`/agent/config/connectors/:kind/:name`): back link "Connectors" (`:58`); header actions "Sign in" or "Reconnect" (`:216`), "Add" ("Adding", `:227`), "More actions" menu (`:166`): "Test again", "Turn off", "Sign out", "Remove"; tabs "Overview", "Configuration", "Permissions" (`:303-305`); loading sr "Loading the connector" (`:336`); error "OpenAlgo could not read the connectors." (`:347`); not found "There is no connector here. It may have been removed, or the address is not one OpenAlgo ..." (`:358`). Remove dialog body (`:93`): "The agent stops using it on the next message. The header values saved for it and its sign-in are deleted with it." Cancel / "Remove" ("Removing").

#### h. Web search (`config/WebSearchPanel.tsx`)

- Group "Web search", row "Search and page reading", action "Manage" (`AgentConfig.tsx:145-153`).
- Intro begins "DuckDuckGo works with nothing set up...".
- Fields: "Search provider" (select; options are provider labels, "(no key stored)" appended where a key is needed and missing; helper "Reverts to {label}."), "Page fetch provider", "Preferred sources for company figures" (placeholder "screener.in, scanx.trade"), "Perplexity model", "Web calls per turn" (number 0 to max; helper "0 to {max}. Default {n}. A search, a page fetch and a research question each count as one; reading further down a page already opened does not."), "Daily cap" (number; helper "0 to {max}. Default {n}. A per-turn budget alone is bypassed by sending another message, so this one is counted in the database.").
- Meter "Web calls left today" with "{remaining} of {cap}" and a bar (v3: Progress Ca11, measured as remaining, tone accent; the source avoids a green bar here on purpose, `WebSearchPanel.tsx:660-662`); note "{n} used on {date}, counted on the IST date and reset by the date itself rather than by a scheduled job." With cap 0, amber note: "The daily cap is 0, so the agent will not search or open web pages at all."
- Buttons "Save settings", "Discard changes"; note "Unsaved. The description above still reports what the agent does now."
- "Provider keys": cards with "Selected", "Ready" / "Needs a key", key field ("Paste the {P} key" / "Leave empty to keep the stored key"), "Save key", "Test", "Remove key".
- Validation: "Web calls per turn must be a whole number.", "Daily cap must be a whole number."
- Toasts: "Web search settings saved", "Key saved", "Key removed", "Could not save the key.", "Could not remove the key."

#### i. Voice (`config/VoicePanel.tsx`)

- Group "Voice", row "Talk to the agent" (`AgentConfig.tsx:163-171`).
- Switch "Let the agent listen and speak". Fields "Speech model", "Voice" (select), "What you call the agent" with "Name" ("Letters and spaces, up to N characters.").
- "Placing orders by voice": "Let a spoken request reach the order tools", status "Reachable" / "Not reachable"; "Approval window, seconds"; "Stop after this much quiet, seconds".
- "OpenAI key" block; dialog "Remove the OpenAI voice key".
- Toasts "Voice settings saved", "Key saved", "Key removed", and their errors.

#### j. Move your agent (`transfer/MoveAgentSection.tsx`)

- Group "Export", footnote "Never in the file: API keys, the vault, broker sessions, chat app pairings, passwords, or anything that looks like a key." Row "Everything, as one file", button "Export", checkbox "Include the chats".
- Group "Import": rows "A file" ("Choose a file") and "A folder of Agent Skills" ("Choose a folder").
- Group "From another assistant": "1. Ask it for its export" ("Show prompt", "Copy prompt"); "2. Paste its reply" textarea and "Read the reply". Dialog "Import": Cancel / Import / Done.
- Toast: "This card could not be saved." (`SavableCard`).

#### k. What updates live

Engine status lines (Socket.IO `agent_engines`), sign-in state (`agent_sign_in`, the ChatGPT fold "notices on its own within a few seconds"), channel status (`agent_channels`), test results, the web calls meter after a save.

### 2.4 Markets

- **Crypto: none.** No market branch in `components/agent/config`.
- Spend is in US dollars for every market: it is the model bill, not trading money. Keep "$".
- "Months follow India time." and the IST web-call day are hard-coded; draw verbatim.
- The "Preferred sources for company figures" placeholder names Indian sites; it is a placeholder, keep it.
- Nothing from WORDS-BY-MARKET applies: no quantity, product, charges or market-hours words here.

### 2.5 Today's layout and what is wrong with it

- Frame: Navbar 56, header 49, then list 256 + content (lg) or strip + content (below lg). Content capped at 1024 for every section except Models.
- `lg:` switches the list from strip to column and shows the hints; `sm:` widens paddings.

Problems:
1. At 1440 a non-wide section uses 1024 of 1184 and leaves a dead strip on the right; at 1920 much more.
2. The models table at 1024 to 1279 squeezes eight columns; at phone width it overflows sideways with no pinned column.
3. Status lines (the most useful thing on the page) are 13 px muted next to a 14 px title; the ready / attention dot is 6 px.
4. Below 1024 the hints vanish, so the strip says only "Models", "Engines"... with no clue to what each holds.
5. The page has its own 49 high header with "Back to chat" plus the Navbar: two bars before any content.

### 2.6 Proposed v3 layout

Follows template Ca4G part "settings" (section list 240, form), without the 320 context help column: the source has no context help to put there.

**Desktop 1440 x 900**: AppShell Ca39 `current: "agent"`, title "Agent settings", breadcrumb "Agent". "Back to chat" moves into the top bar's breadcrumb slot as a ghost Button CaS sm with ArrowLeft, same words. Body:
- Section list 240, SectionPanel Ca29 without a title band: rows 44 with title 14 and hint 12 text3 (two lines per item), current item pressed ground plus 2 px accent rule (as the Rail). Drawn locally on the Rail pattern.
- Content: flex, 32 padding, groups as SectionPanel Ca29 with `header` 40 (the group h2 as its title, group actions on the right), rows `divide`, each row 64: title 14, StatusPill CaV or a 8 px dot plus the status text at 12 in Mona Sans (it is words, not data), control right: Switch Ca1K, SelectTrigger Ca1G, or Button CaS outline sm "Set up" / "Manage". Folds open inside the panel under the row on a pressed ground. Footnotes 12 text3 under the panel.
- Non-wide sections cap at 880 so rows read as rows; Models uses the full width.
- Models: "Your models" as SectionPanel with count in the header ("{n} models · {name} by default" as `meta`), DataTable Ca2Z with the eight columns in order, density 44 (switches and selects sit in rows), Enabled and Default centred, Actions right with IconButton Ca1D. Loading with Skeleton Ca10 rows (DataTable has no loading state). Empty with EmptyState Ca17. Error with ErrorState Ca18 and "Try again". Then "Plans" panel, then "Add a model" panel with the provider cards as a 4 column grid (cards drawn locally: icon, name, badges as Tag CaT).
- One primary per section: Models "Add model" in the dialog; web search "Save settings"; others have none (switches save on change). The setup gate's "Configure the agent" leads here.

**Tablet 1024 x 768**: rail 56, list 240 stays a column (today it does from 1024 up), content flex. Models table: hide nothing; let the Key cell wrap to two lines.

**Tablet 768**: the list becomes a horizontal Tabs Ca1J strip (scrolls), 44 high; hints hidden (as today). Content full width.

**Phone 390 x 844**: PhoneTopBar title "Agent settings"; "Back to chat" as the first item under it (ghost, 44). Section strip as scrolling Tabs, 44 targets. Groups full width, 12 padding. Rows stack: title and status on top, control below right. Models table becomes one card per model: KeyValueList Ca27 with keys Provider, Key, Capabilities, Last test; Enabled switch and Default radio on a row; Test, edit and remove at the foot. Same labels as the headers.

**Analyzer look**: Trading row status "On · Analyzer mode: orders stay in the sandbox", no red alert.

### 2.7 Sample data

- Your models: "3 models · gpt-5.1 by default". Rows (Check the ids against the provider catalog before drawing; use generic ids, never a real key):
  - "GPT-5.1", `gpt-5.1`, OpenAI, key `sk-...7Q2f` "shared by every OpenAI model", Reasoning Medium, "Text and tools", Passed, 2h ago, 812 ms, enabled, default.
  - "Claude Sonnet", `claude-sonnet-4-5`, Anthropic, key `sk-ant-...9Kd1` "this model only", Vision, Passed, 1d ago, 1,204 ms, enabled.
  - "Llama local", `llama3.1:8b`, Ollama, "No key needed", "Tools unreliable", Not tested, not enabled.
  Fingerprints are fake and short; never a full key.
- Engines: Claude Code "Ready · trader", Codex "Not signed in", OpenCode "Not installed".
- Trading: on, Live board shows the red alert.
- Chat apps: Telegram "Paired · @trader_bot" (Check: use a neutral handle), WhatsApp "Off".
- Connectors: "NSE India", Added, "Reviewed by OpenAlgo".
- Web search: DuckDuckGo, "Web calls left today 182 of 200", "18 used on 2026-12-17".
- Spend: "$4.12 of $20.00 this month".

---

## 3. Automations: `/agent/automations/:bot`

### 3.1 Who comes here and what they come to do

A trader who has bots do work on their own: "every weekday at 9:20, check my positions", "when my TradingView alert fires, look at the chart", "whenever an order of mine is rejected, tell me why" (docs `new-features/agent/routines.md`). They come to see what runs next, pause or resume, run one now, fix one held back by its AI run limit, copy a webhook address, and stop watches and check-backs. The page calls each routine an automation.

### 3.2 Priority

| Viewport | Above the fold | Lower or behind a disclosure |
| --- | --- | --- |
| 1440 x 900 | Toolbar (bot picker, List / Calendar, Automations on or Pause all, New automation); paused notice and limit warnings; the list with every row's name, rule, status line and switch; the open card beside it with its state, next runs and actions | Recent runs, last output, webhook address, watches and check-backs (below the list), the ask-in-chat line |
| 1024 x 768 | Same; the card is beside the list from 1024 (`WIDE`, `AutomationsPage.tsx:46`) | As desktop |
| 390 x 844 | Toolbar (wraps to two rows), warnings, list rows | The card opens as a full-height sheet; Calendar shows one day at a time |

### 3.3 Inventory

#### a. Frame (`pages/agent/AgentAutomations.tsx`)

- Navbar, then header (`:38-45`), `px-4 py-3 md:px-6`: ghost "Back to chat" with ArrowLeft, h1 "Automations".
- A missing or unknown bot goes to `/agent/automations/all`.

#### b. Toolbar (`components/agent/automations/AutomationsPage.tsx:308-352`)

`flex-wrap gap-2 border-b px-4 py-2 md:px-6`, left to right:
1. Bot select, sm, w 192, aria "Bot": "All bots" (`:48`) then each bot (archived bots only when shown).
2. Tabs, aria "Show as": "List", "Calendar".
3. For All bots: "Pause all" / "Resume all" (`AutomationSwitches.tsx:58`). For one bot: a switch, aria "{name}: Automations on" (`:27`), label "Automations on".
4. "New automation" (primary, sm, Plus, right-aligned). For All bots it has a chevron and a menu: label "For which bot?", then each bot with a mascot 18.

#### c. Body (`AutomationsPage.tsx:151-194`)

Scroll column, `mx-auto p-4 md:p-6 space-y-4`, capped at 768 for List and 1152 for Calendar. Top to bottom:
1. **Paused notice** (`AutomationSwitches.tsx:63-97`), alert:
   - All bots, Pause all on: "Pause all is on, so no routine, check-back or price watch of any bot runs. A routine's times passed while paused are skipped, and a check-back waits. Press Resume all to run them again."
   - One bot, Pause all on: "Pause all is on, so no automation runs. Open All bots and press Resume all to run them again."
   - One bot off: "{name}'s automations are off, so none of its routines, check-backs or price watches runs, and each keeps its own switch. Turn on Automations on to run them again."
   - Error (destructive): "{error}. Try again."
2. **Limit warnings** (`LimitWarnings.tsx`), section aria "Limits", one amber alert per routine with an outline "Edit" (aria "Edit {name}"). Messages, for example (docs): "Read the tape comes due up to 376 times a day, more than its limit of 24 AI runs a day, so runs past the limit are skipped." and "Opening check reached its limit of 24 AI runs today, so its other runs today are skipped. It runs again tomorrow."
3. **Body states** (`:430-475`):
   - Error (destructive alert): "{error}. Check that OpenAlgo is running, then try again." with outline "Retry".
   - Loading: three 64 high skeletons, sr "Loading automations".
   - Empty: EmptyState with CalendarClock, title "No automations yet", description "Tasks your bots do on a schedule, when a webhook is called or when something happens to your orders. Each run opens a new chat." (one bot: "Tasks {name} does ..."); "New automation" button; for one bot, links "{name} has {n} automation(s)" for other bots that have some (`:540-562`).
   - List view, one bot: the list. All bots: grouped by bot, each group headed by mascot 22, name (14, 500), "{n} automations" (12 muted) and that bot's "Automations on" switch (`:493-526`).
   - Calendar view (see e).
4. **Watches and check-backs** (`WatchesAndCheckBacks.tsx`), shown only when there are some.
5. Closing line: "Or ask a bot in a chat: "every weekday at 9:20, check my positions"." (one bot: "Or ask {name} in a chat: ...") (`:183-186`, `ASK_EXAMPLE` `:51`).

#### d. The list (`AutomationList.tsx`)

Rounded bordered card, divided rows `px-4 py-3`, open row muted fill. Each row:
- Status mark (`parts.tsx`): On = filled dot (primary), Paused = hollow dot, Waiting to start = hourglass, Done = check (muted), Needs you = warning triangle (red). Words (`lib/agent/automations.ts:82-88`): "On", "Paused", "Waiting to start", "Done", "Needs you".
- Name (link button, 14 weight 500, truncates; aria "Open {name}"; the whole row is the hit area).
- Rule line (14): AI rows the rule alone, for example "Weekdays at 09:20 IST, on trading days"; Code "Code, weekdays at 09:20 IST, on trading days" plus ". Places orders" when it does; Check "Check then AI, ..."; AI that trades on its own adds ". Trades on its own" (`automations.ts:492-497`).
- Status line (12 muted, `statusLine`, `:162-174`): state, then "next {Wed 09 Dec 2026, 09:20}" or "nothing ahead" or "last {time}", then "{n} runs left" / "its last run", then "reached its AI run limit today", joined with " · ". Date format `istWhen`: "Wed 09 Dec 2026, 09:20".
- Queued line: "Waiting for a free slot (N ahead)" (docs).
- Problem (12 red): "It could not start {n} times in a row, so it now waits longer between tries. Run it now to try again." (`automations.ts:103`). Refusal from the server (12 red, role alert).
- Switch (not for Done), aria "Run {name} on its schedule" / "when its address is called" / "when its event happens".
- Row menu (MoreHorizontal 28, aria "Actions for {name}"): "Run now" (schedule) or "Test run" (webhook, event); "Pause" / "Resume"; "Edit"; separator; "Delete" (destructive).
- Order: needs you, waiting, on, paused, done; soonest next run first within each.

Delete dialog (`parts.tsx`): "Delete {name}?", "It stops running, and its run history goes with it. The chats its runs opened stay.", "Keep it" / "Delete" (destructive).

#### e. Calendar (`AutomationsCalendar.tsx`)

- Bar: outline icon buttons "Previous week" / "Next week", outline "This week" (`:90`), range heading (14, 500), note right (`:104`): "IST. Runs past an automation's daily AI limit show as skipped. Webhook and event automations run when called, so they are not shown."
- Below md: a 7 button day picker (weekday 12 muted over the date), one day's column shown.
- From md: header row `48px + 7 columns`, today's column shaded and its date bold; a scroll area `max-h-[60dvh]` with hour labels (12 muted, right) and run marks per day. Marks: a single time, a run of times ("{when}, {n} runs from {09:15} to {15:15}"), skipped runs (label from `skippedLabel`). A line at the current time (docs).
- Error: "{error}. Try again." with "Retry" (`:133`). Loading: one 384 high skeleton. Empty week: "Nothing is scheduled this week." (`:192`).

#### f. The card (`AutomationPanel.tsx`)

From 1024: a 384 aside with a left border, aria "Automation" (`AutomationsPage.tsx:218-224`). Below 1024: a sheet, `w-full sm:max-w-md`, with a screen-reader title (`:226-235`).
- Head `px-4 py-4`, bottom border: name (18, 600), description (14 muted), "Close" ghost icon (aside only).
- Body `space-y-6 px-4 py-4`, scrolls:
  - State row: mark, state word (500), problem (red), outline badge kind "AI" / "Code" / "Check then AI" (`automations.ts:431-435`), outline badge "Places orders".
  - Queued line.
  - Delivery error (red): "A result could not be sent on ({channel}). Its run still counts as done; fix the channel in the alert settings, or choose another in Edit."
  - "When it runs" / "Next runs" / "Next runs if turned on": ordered list of times; "Its time has passed. Edit it to pick a new time."; "Nothing ahead."; for webhook "It runs each time its address is called."; for an event "It runs each time {event}." (plus ", for {SYMBOL} only").
  - "AI runs" (not for Code): "{used} of {limit} AI runs today" (tabular), note: "Run now is not counted." or for Check "Only runs where its check wakes the bot count; the check itself is free. Run now is not counted." or (red) "It reached its limit today, so its other runs today are skipped. It runs again tomorrow." or "It comes due up to ... ".
  - "Settings": words list, Code: "Places no orders", "Stops after {n} s", report words; AI and Check: "Searches the web" / "No web search", "May offer orders" / "Offers no orders", "Trades on its own", report words.
  - "Its address" (webhook): first time "Copy this address now: it is shown only this once." with the address field, "Paste it into TradingView, Chartink or any app that sends webhooks. Anyone who has it can start this automation, so keep it private.", "Copy address", "Done"; later "The address was shown once, when it was made. Replace it to get a new one." and "Replace address" with dialog "Replace its address?" / "The old address stops working at once. Paste the new one into every app that calls it." / "Keep it" / "Replace address".
  - "Its code" / "Its check" / "Instructions" ("Each run is asked" or "When the check wakes it, the bot is asked"), "Orders".
  - "Last output, {time}{took}" (Code and Check): output in mono, or "It printed nothing."
  - "Recent runs": run lines, for example "Ran, Wed 09 Dec 2026, 09:20", "Could not start 3 times in a row, ...", "Missed", "Skipped", with ", by hand" / ", by its webhook" / ", by an event" (`lib/agent/routines.ts:56-72`); link "See run" (aria "See run of {name}, {time}"); empty "It has not run yet."
  - Refusal line (red).
- Footer, 2 column grid, top border, `px-4 py-3` (`:445-500`): "Run now" / "Test run" (primary; spinner while starting), "Pause" / "Resume" (outline, not for Done), "Edit" (outline), "Undo" (outline; title "Puts back {fields} as it was before your last change here." or "Nothing to undo: its last change was not made on this page."), "Delete" (ghost, red, full width).

#### g. Editor dialog (`AutomationEditor.tsx`, `KindFields.tsx`)

Title "New automation" or "Edit {name}" (`:122`). Description: "Each run is a turn of {bot} in a new chat of its own. Times are IST." or for Code "Its Python runs on its own, with no AI and no AI runs used. Times are IST." Buttons Cancel and "Add automation" / "Save" (`:142-146`).

Fields, in order:
1. "What runs" (radio cards, `lib/agent/automationDraft.ts:29-45`): "Code" ("Python runs on its own, no AI. What it prints is sent to you."), "AI" ("The bot does the task each run: judgement, news, web research."), "Check then AI" ("A free check runs first; the bot wakes only when it finds something.").
2. "Name", placeholder "Morning positions".
3. Task field by kind (`:333-346`): AI "What to do each run" (placeholder "Check my open positions and tell me which are down more than 2%."); Code "What it is for (optional)" ("Sends my open positions at 9:20."); Check "What the bot does when the check wakes it" ("Read what changed and tell me if it matters for my positions."). 2000 characters.
4. Code fields: "Check code" / "Code" (Python editor) with helper; "Time limit, in seconds" ("It is stopped after this long, or once it prints 1 MB. However it ends, everything it started ends with it. 5 to 900."). Check: "The check" tabs "Watch a page" / "Run code"; "Page to watch" (placeholder "https://www.nseindia.com/companies-listing/corporate-filings-announcements") with helper.
5. "Started by" tabs: "Schedule", "Webhook", "Event".
6. Schedule: "Repeats" (Every N minutes, Daily, Weekly, Monthly, Yearly, One time, Custom); then by preset: "Days" (weekday toggles), "Day of the month" (with "Last day"), "Every, in minutes", "From", "To", "Time", "Month", "Date", or "When, in words or cron" (placeholder "every minute from 9:15 to 15:30"; helper lists examples); "Only on trading days" ("Skips the days NSE is closed. A monthly or yearly date that falls on one is skipped, not moved."); "Stop after this many runs" ("Leave it at 0 to keep it running."); preview "Next runs" or "Nothing ahead." and the limit warning "It comes due ... Choose fewer runs, or a higher limit below."
7. Event: "When" (An order of yours is rejected / fills / is cancelled / is placed; An order to close a position is placed); "Only for this symbol" (placeholder "Every symbol"; "The orders your bots place never start it.").
8. "AI runs a day, at most" (not for Code).
9. "What each run may do": AI "May search the web", "May offer orders" ("Every order still waits for you to approve it." / "Run now still asks you to approve each one."), "May trade on its own" (helper names 10 order calls a run and 5 minutes late); Code "Places orders" (helper) with confirm dialog "Let this code place orders?" (body in `KindFields.tsx:248-254`, which names "Semi-Auto", "the Analyzer" and "the Sandbox"), "Not now" / "I read it: it may place orders".
10. "Where results go": "Report to" ("The bot's chat", "Its own results chat", "The chat it was made in"; hint "A routine that runs more often than every 15 minutes reports to its own results chat."); "Also send to {Telegram|WhatsApp|Slack|Discord}" switches; loading "Reading which alert channels are set up" with "Retry"; none set: "Set up Telegram, WhatsApp, Slack or Discord in the alert settings to send results there".

#### h. Watches and check-backs (`WatchesAndCheckBacks.tsx`)

Heading "Watches and check-backs" (14, 500), card of rows `px-4 py-3`:
- Icon (Eye for a watch, Clock for a check-back), title ("{bot}: " prefix in All bots, then "NIFTY at or above 26,050" style condition, "order {id} ({symbol})", or "Check-back"), note (14, two lines), line (12 muted): "Watching, last {price}, until {time}", "Paused: not checked. Still ends at {time}", "Comes back at {time}", "Paused: does not start, even once due at {time}".
- Link "Open chat"; switch (aria "Watch {what}" / "Check back at {time}"); ghost "Stop" (watch) or "Cancel" (check-back).
- Error (red): "{error}. Try again."

#### i. Toasts

None. Errors are inline.

#### j. What updates live

Socket.IO `agent_routines`, `agent_watches`, `agent_check_backs`, `agent_queue`: row states, next runs, AI runs today, queued lines, watch last prices, and the paused notice when another tab flips a switch. The calendar's now line moves.

### 3.4 Markets

- **Crypto: none.** No market branch in `components/agent/automations` or `lib/agent/automations.ts`, `routines.ts`.
- Hard-coded India, drawn verbatim: every time is IST ("Times are IST.", the calendar note, `istWhen` with a fixed +5:30 offset, `automations.ts:125`); "Only on trading days" skips "the days NSE is closed"; the custom schedule placeholder "every minute from 9:15 to 15:30"; the page-watch placeholder is an NSE address. These are Check items for global readiness, not for this reskin.
- WORDS-BY-MARKET: no product or quantity words in chrome. Watch prices group the Indian way (en-IN); fine on Indian sample data.

### 3.5 Today's layout and what is wrong with it

- Navbar 56, header 49, toolbar ~45, then a centred column capped at 768 (List) or 1152 (Calendar), and the 384 card at the right from 1024.
- `md:` widens paddings and switches the calendar from one day to seven; the card's side or sheet choice is a JS media query at 1024.

Problems:
1. At 1440 with the card open the list sits centred in ~1056 px at 768 wide: gutters on both sides of the list, then the card. The eye jumps.
2. Three stacked bars (Navbar, header, toolbar) before the first row; on a phone the toolbar wraps to two rows as well.
3. The status line, the only place the next run shows, is 12 px muted at the end of a three-line row.
4. Limit warnings and the paused notice push the list down; with three warnings the list starts below the fold at 768 high.
5. The calendar's 60dvh scroll box inside the page scroll gives two scroll bars.

### 3.6 Proposed v3 layout

**Desktop 1440 x 900**: AppShell Ca39, `current: "agent"`, title "Automations", breadcrumb "Agent". "Back to chat" moves into the breadcrumb slot (ghost sm, ArrowLeft, same words). Body 1184 (rail 240) or 1384 (rail 56):
- Toolbar band 44 on FilterBar Ca31: SelectTrigger Ca1G "Bot" (w 192), Segmented Ca1I or Tabs Ca1J "List" / "Calendar", Switch Ca1K "Automations on" or Button outline "Pause all" / "Resume all", spacer, Button CaS primary "New automation" (the page's one primary) with Menu Ca1H "For which bot?" in All bots.
- Under it, a full-width strip of InlineAlert Ca14: paused notice (neutral, or loss on error), limit warnings (warning, with "Edit" at the right).
- Two tiles on hairlines: list tile (flex) and card tile (384, only when a row is open). The list tile is a SectionPanel Ca29 per group (All bots: one panel per bot, header 40 with mascot, name, "{n} automations" as count and the "Automations on" switch as action). Rows 64: status mark (drawn locally, 16), name 14/600, rule 14, status line 12 in Mona Sans, text2 (raised from text3 so the next run reads), switch, row Menu. Current row pressed ground plus 2 px accent rule.
- Card tile: head 56 (name 18, description 14 text2, Close IconButton), body sections headed by the source's group headings at 12 text3, sentence case ("AI runs", "Settings", "Its address", "Recent runs"), StatusPill CaV for the state, Tag CaT for kind and "Places orders", KeyValueList Ca27 for next runs, no progress bar for AI runs (it is a line of text today). Footer as today: 2 column grid of Buttons size 32, "Run now" primary, "Delete" ghost danger full width.
- Watches and check-backs: SectionPanel Ca29 "Watches and check-backs" under the list, rows 56.
- Calendar: one SectionPanel with the week grid drawn locally (hour gutter 48, seven day columns, today shaded `raised`, now line in accent), the bar "Previous week" / "This week" / "Next week" and the IST note in its header. The grid scrolls inside the panel only; the page itself does not scroll in Calendar view.
- Closing line "Or ask a bot in a chat: ..." 12 text3 at the foot of the list tile.

Why: the list fills the width so rows show their whole rule and status line on one line each; the card sits beside without centring gutters; warnings stay together above both tiles.

**Tablet 1024 x 768**: rail 56; list flex + card 384 (the source's 1024 threshold holds). Toolbar on one row.

**Tablet 768**: card as a right sheet 448 (today `sm:max-w-md`), list full width.

**Phone 390 x 844**: PhoneTopBar title "Automations"; "Back to chat" as the first line under it. Toolbar wraps: row 1 Bot select full width; row 2 List / Calendar, the switch or Pause all, "New automation". Rows 64 with 44 touch targets on the switch and menu. Card as a full-height sheet. Calendar as the 7 day picker plus one day column (as today).

**Editor**: Dialog Ca15, 640 wide, closable; Field Ca1O for every field, Radio Ca1M cards for "What runs", Tabs Ca1J for "Started by" and "The check", Segmented or SelectTrigger for "Repeats", Checkbox / Switch for the may-do rows, a code area drawn locally (Geist Mono 12, 10 lines), the "Next runs" preview as a pressed well with mono times. Footer Cancel (outline) and "Add automation" / "Save" (primary). On phone the dialog is a full-height sheet.

### 3.7 Sample data

- Bots: OpenAlgo (built-in), "Options desk", "Morning brief".
- Rows for "Morning brief":
  - "Morning positions": AI, "Weekdays at 09:20 IST, on trading days", "On · next Fri 18 Dec 2026, 09:20", switch on.
  - "Opening range break": Check then AI, "Check then AI, every 15 minutes from 09:30 to 15:15 IST, on trading days", "On · next Thu 17 Dec 2026, 14:45 · reached its AI run limit today", limit warning "Opening range break reached its limit of 24 AI runs today, so its other runs today are skipped. It runs again tomorrow."
  - "TradingView alert": AI, webhook, "On · last Thu 17 Dec 2026, 13:48".
  - "Rejected order note": AI, event "An order of yours is rejected", "On · last Thu 17 Dec 2026, 10:02" (matches the rejected INFY order at 10:02:17 in spec section 7).
  - "Month-end holdings review": AI, "Paused".
- Card for "Morning positions": "AI runs 1 of 24 AI runs today", "Run now is not counted."; Settings "No web search · Offers no orders"; Next runs Fri 18 Dec 2026, 09:20; Mon 21 Dec 2026, 09:20; Tue 22 Dec 2026, 09:20; Recent runs "Ran, Thu 17 Dec 2026, 09:20", "Ran, Wed 16 Dec 2026, 09:20".
- Watches and check-backs: "Morning brief: NIFTY at or above 26,050", note "Tell me on a breakout", "Watching, last 26,012.45, until Thu 17 Dec, 15:30 IST"; "Check-back", note "Review RELIANCE after the close", "Comes back at Thu 17 Dec, 15:10 IST".
- Calendar: week 14 Dec to 20 Dec 2026, today Thursday shaded, now line at 14:35.

---

## 4. Shared mapping to v3 tokens and components

| Today | v3 |
| --- | --- |
| Amber cards and strips (approval, Inbox kinds, check-backs, watches, limit warnings) | `warning` tint ground, `warning` 1 px edge, text in `text` with the label in warning tone |
| Red destructive (errors, live alerts, "Failed", delete) | `loss` |
| Emerald ready dot, "Passed" | StatusPill CaV tone `done` (not the profit colour; it is not money) |
| Primary filled buttons ("Approve", "Send", "Configure the agent", "New automation", "Run now", "Add automation") | Button CaS `primary` (ink). One per section |
| Outline buttons ("Reject", "Manage", "Set up", "Edit") | Button CaS `outline` |
| Muted fill current row | pressed ground plus 2 px accent rule |
| 11 px captions and JSON | 12 px (type floor) |
| Bot mascots and colours | drawn locally (the mascot shapes are app art); bot colours are user data, not tokens |

Local drawings needed (no library component fits): chat bubbles, the approval card, the composer box, the context ring, the tool step pill row, the bot mascot, the automations week grid, the status marks, the conversation list rows.

Registry components reused: AppShell Ca39, Rail Ca25, TopBar Ca2I, AccountControls Ca1Y, StatusStrip Ca2K, PhoneTopBar Ca32, PhoneBottomBar Ca33, PhoneMenuSheet Ca34, SectionPanel Ca29, DataTable Ca2Z, FilterBar Ca31, KeyValueList Ca27, Button CaS, IconButton Ca1D, Input Ca1E, Textarea Ca1F, SelectTrigger Ca1G, Menu Ca1H, Segmented Ca1I, Tabs Ca1J, Switch Ca1K, Checkbox Ca1L, Radio Ca1M, Field Ca1O, Tag CaT, ModePlate CaU, StatusPill CaV, CountPill CaW, Kbd CaX, Spinner CaZ, Skeleton Ca10, Tooltip Ca12, Toast Ca13, InlineAlert Ca14, Dialog Ca15, Popover Ca16, EmptyState Ca17, ErrorState Ca18. The /trading AgentPanel Ca4E is the same agent beside the chart; reuse its header, composer and chip styling so both surfaces read as one product. Its thread content is sample text; this brief's thread content replaces it on these boards.

---

## 5. Check items (for the owner, not drawn as decided)

1. Wording: "Trade on paper" (bot panel switch), "This bot trades on paper. An approved order goes to the sandbox." (engine card) and "goes to the sandbox" in lower case, against the Inbox's "This goes to the Sandbox." and the house rule ("Sandbox", never "paper trading"). Drawn verbatim; a source change is the owner's call.
2. The live-order red line exists only on engine cards. Should the API-model approval block carry it too? Not drawn.
3. Pinning a scrolled-away approval above the composer (1.6) is a layout proposal.
4. The bot panel as an overlay at 1024 (1.6) changes today's `md:static` column.
5. On phone, whether the shell's bottom bar hides while the composer has focus.
6. Global readiness: IST-only times, "Months follow India time.", "Skips the days NSE is closed.", INR default in cards. Not part of the reskin; listed so the global work finds them.
7. Avatar initial "T" (trader) or the spec's "R": choose one for all Agent boards.
8. Sample model ids and the Telegram handle: confirm neutral values before drawing.
