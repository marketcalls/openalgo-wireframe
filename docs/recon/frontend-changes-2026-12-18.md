# Frontend changes since the designs started (main 0c641bab -> c3ebf297, synced 18 Dec 2026 01:15 IST)

The `openalgov3` branch and `main` are now at c3ebf297. 14 commits; 9 frontend files changed outside tests.
Read the source itself for exact strings: openalgo/frontend/src.

## Changes that show on screen (draw them)

### 1. Telegram bot page, /telegram (family: alerts) - `pages/telegram/TelegramIndex.tsx`, `types/telegram.ts`
The bot status now carries `connection.state`: stopped, stopping, connecting, running, retrying, flood_control, token_rejected (plus `attempt` and `retry_in_seconds`).
- Status card description (`connectionLine`), verbatim:
  - stopping: "Stopping the bot..."
  - running: "Bot is running"
  - retrying: "Reconnecting to Telegram. Next attempt in {n} s; Start Bot tries now."
  - flood_control: "Telegram asked the bot to wait. Next attempt in {n} s."
  - connecting: "Connecting to Telegram..."
  - token_rejected: "Telegram did not accept the bot token. Copy it again from BotFather, save it under Configuration, then press Start Bot."
  - otherwise: "Bot is stopped"
- Badge: while settling (connecting, retrying, flood_control, stopping) an amber outline badge reads "Reconnecting" (or "Stopping" when stopping); otherwise "Online" (green) or "Offline".
- Header buttons: Start Bot shows when the bot is not running; Stop Bot (destructive, power-off icon) shows when running OR settling, and is hidden while stopping. So while reconnecting both Start Bot and Stop Bot show.
- The page re-reads the status every 2 s while settling (no visual of its own).
Boards to add: states row for Telegram with Connecting, Reconnecting (retry in 12 s, both buttons), Flood control (retry in 38 s), Token rejected, Stopping, in all three looks on desktop; the matching states on tablet and phone.

### 2. Agent settings, coding engines (family: agent) - `components/agent/config/EnginesPanel.tsx`, `EngineChats.tsx`, `api/agentEngines.ts`
- Not-installed engine row: "{Engine} is not installed on the machine running OpenAlgo." The sentence " OpenAlgo never installs it for you." now appears only when the engine has no own_copy offer.
- New own-copy offer under it (`OwnCopy`):
  - idle: "Or let OpenAlgo install {Engine} {version} for its own use ({MB} MB), checked against the release OpenAlgo was tested on. A copy you install yourself always comes first." and a small button "Install {Engine} {version}".
  - installing: "Installing {Engine} {version} for OpenAlgo: {done} of {total} MB." (status text; the list re-reads every 1.5 s).
  - failed: the reason in destructive text, and the button reads "Try installing {Engine} {version} again".
- Served engine chats (`EngineChats`): a new outcome line for the command sandbox, tone ok when held, error when not, with the server's message text (e.g. "Commands run in a checked sandbox." / an error saying why it is not held). Use the existing OutcomeLine look.
Boards to add: engine row states Not installed with the install offer, Installing (e.g. 41 of 118 MB), Install failed; the sandbox line in the served engine block; in the three looks, desktop and the tablet/phone equivalents.

## Changes with no visual effect (do not redraw)
- `lib/strategyMath.ts`, `pages/StrategyBuilder.tsx`: currency options (CDS, BCD) expire at 12:30 IST, so days-to-expiry for currency legs is counted to 12:30. Only figures change.
- `lib/trading/format.ts`: float noise such as 0.30000000000000004 is read to 12 significant digits before choosing decimals.
- `components/trading/AgentPanel.tsx`: the chat's model follows the built-in bot's model when none is picked.
