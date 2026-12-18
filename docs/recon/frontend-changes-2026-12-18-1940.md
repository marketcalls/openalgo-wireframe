# Frontend changes, main 596b22fa to 96f35fb8 (synced 18 Dec 2026, 19:40 IST)

2 commits, both backend fixes in the Agent; nothing under `frontend/src` changed and no on-screen text changed. Local `main` and `openalgov3` fast-forwarded (no pushes).

- 1497c1fb fix(agent): an approval card goes out only once its Inbox item is kept (blueprints/agent.py, services/agent/live_turns.py). Timing only; the card and the Inbox look the same.
- 96f35fb8 fix(agent): a stopped Telegram bot sends nothing more for the agent (services/agent/telegram_chat.py, telegram_alert_service.py, telegram_bot_service.py). Telegram side only; new log lines, no UI text.

Design work: none.
