# Frontend changes, main f10bd1c9 -> 00414338 (synced 18 Dec 2026 11:02 IST)

The `openalgov3` branch and `main` are now at 00414338. 6 commits: 3 feature or fix commits (#2822, #2834, #2835), 1 test-only commit (#2837, telegram) and 2 dist builds. All frontend changes are in the Agent (family: agent). Nothing touches the app navigation (Navbar, Layout, the rail's page list), so the navigation-style boards (registry/nav-style.json) are unaffected.
Read the source itself for exact strings: openalgo/frontend/src.

## Changes that show on screen (draw them)

### 1. Agent settings, engine API keys: /agent/config/engines (family: agent) - `components/agent/config/EngineKeys.tsx` (new), `EnginesPanel.tsx`, `api/agentEngines.ts`
A new block in the engine row's body, after the sign-in block (device sign-in or terminal sign-in) and before the engine chats. It shows only for an engine that takes keys. Today that is OpenCode, with OPENCODE_API_KEY (OpenCode Zen and Go) and the keys of Anthropic, OpenAI, Google Gemini, Google, DeepSeek, Groq, Kimi, Moonshot AI, MiniMax and Cline.
- Intro, muted: "Or give {Engine} an API key here. OpenAlgo keeps it sealed and hands it only to {Engine} while it runs; it is never written to {Engine}'s own files."
- Saved keys list. One row each: "{provider}: {fingerprint}" (fingerprint = last four characters and a short hash, e.g. "Anthropic: …a1F9 (3c7e)"), with a small outline "Remove" button on the right. A key that does not open on this install shows in destructive text: "{provider}: saved, but it does not open on this install".
- Form row: a Provider select (w-48, lists the providers), a password input with placeholder "{provider} key" (e.g. "OpenCode key"), and a small primary "Save key" button (disabled while empty).
- After saving: muted status "Saved. OpenAlgo is checking {Engine} again." After removing: "Removed. OpenAlgo is checking {Engine} again."
- Failures, destructive, role alert: "OpenAlgo could not save the key." / "OpenAlgo could not remove the key." (or the server's reason).
Boards to add: the OpenCode engine row with the keys block in two states. (a) Nothing saved: intro and form. (b) Two keys saved, one unreadable (destructive), with the "Saved. OpenAlgo is checking OpenCode again." status. Draw them in all three looks on desktop and the matching tablet and phone states. The password field never shows a key.

### 2. Model menu, typed models: /agent chat composer and wherever the model picker shows (family: agent) - `components/agent/ModelPicker.tsx`, `lib/agent/typedModel.ts`, `lib/agent/modelMenu.ts`
- For an engine that runs models its list lacks (OpenCode), the menu's search field now shows even when the list is short. Its placeholder reads "Search, or type provider/model". Otherwise it still reads "Search models".
- Typing a `provider/model` id the engine does not list, under a provider it lists, adds a row "{provider/model} (typed by hand)", e.g. "anthropic/claude-sonnet-5-5 (typed by hand)". Picking it uses that model for the turn.
Boards to add: the open model menu on an OpenCode chat with "anthropic/claude-sonnet-5-5" typed in the search, showing the typed-by-hand row under the matching models, in all three looks on desktop; the matching phone sheet.

### 3. Chat thread, a connector view drawn in steps: /agent and /agent/c/:id (family: agent) - `components/agent/ToolTimeline.tsx`, `lib/agent/toolStepLabel.ts`, `lib/agent/mcpApps/chains.ts`, `Message.tsx`
- When the model draws one connector view in several calls (Excalidraw's checkpoints), only the last call shows its card. The earlier calls go on the collapsed "Used {connector}" line above it.
- While the turn streams and the model is still drawing, the thread shows one pill line instead of a card: a spinning loader and "Drawing in {connector}" (first call) or "Drawing in {connector}, step {n}" (e.g. "Drawing in Excalidraw, step 2"). It uses the existing tool pill look (PILL). The card replaces it when the model writes, calls another tool, or the turn ends.
- The same rule applies in the /trading agent panel and bot chats, since they use the same component. Draw it once in the agent family; /trading needs no new board.
Boards to add: a streaming answer with the "Drawing in Excalidraw, step 2" line, and the finished answer with one Excalidraw card and "Used Excalidraw" (3 calls) above it, in all three looks on desktop; the phone equivalent.

## Changes with no visual effect (do not redraw)
- `lib/agent/proseAfterStep.ts`, `useAgentStream.ts`: a paragraph break is put between the prose before a tool call and the prose after it, so the text never reads "guesses.I've drawn". The thread already showed them as two parts.
- `lib/agent/modelMenu.ts` typing, `api/agent.ts` `CatalogTyped`: data shapes for the above.
- OpenCode's model catalog now refreshes itself every 3 hours and after a sign-in or key change (backend; new models simply appear in the menu).
- macOS signer check of the installed OpenCode copy (backend).
- #2834: signing in to MCP servers built on the MCP Python SDK (backend fix; the existing connector sign-in screens are unchanged).
- #2837: telegram tests only.
