# Frontend changes, 19 Dec 2026 sync

Fetched at about 02:00 IST on 19 Dec 2026. Two commits since the last sync (1f468b25 to af40674a). `main` and `openalgov3` are fast-forwarded to af40674a.

| Commit | What |
| --- | --- |
| 6f737e87 (#2856) | How OpenAlgo is built with Claude Code: deny rules, a fast check with a Stop hook, REVIEW.md, CODEOWNERS, a shorter CLAUDE.md |
| af40674a (#2855) | Release 2.0.4.3: version bump, release notes, changelog. No code changes |

The tag `openalgo-agent-engines-charts-bots` is on af40674a. The branch `release/2.0.4.3` has no frontend change beyond `main`.

## Effect on the design

None. Neither commit touches `frontend/`, so no board needs to change.

CLAUDE.md went from 1,435 to 340 lines. Every frontend rule the designs follow is still there, in shorter wording: the three page registrations; /trading with no app navbar and the shared `AccountControls`; Dashboard, the mode switch, the theme toggle and the profile menu always visible, fitting at 1366 px; engine glyphs only; the drawing rail matching the engine's reference rail; the three looks from theme tokens, with the analyzer's violet accent and the theme toggle disabled in analyzer; `data-toolbar-pane`; no brand or product names in /trading; Sandbox and Live, never "paper trading" or "arm".

## Effect on the build

These apply when the reskin is built on `openalgov3`:

- **The fast check does not run on this Mac as it ships.** `scripts/check.sh` uses `mapfile`, which the macOS system bash (3.2) lacks, so it stops at "mapfile: command not found". Run its checks one by one (`uv run python scripts/lint_changed.py --base origin/main`, `npm --prefix frontend run lint`), or install a newer bash. Worth raising with the OpenAlgo team.
- **The Stop hook is off on a local machine** unless `OPENALGO_CHECK_ON_STOP=1`; it runs in cloud sessions.
- **Deny rules** refuse `git checkout -- *`, `git restore *`, `git reset --hard`, `git clean`, `git branch -D`, force pushes and any push to `main`. CLAUDE.md still says to undo a local build's changes to the tracked `frontend/dist/` with `git checkout -- frontend/dist`, which the deny rules now refuse. Build to a scratch folder instead (`npx vite build --outDir <scratch> --emptyOutDir`), so `frontend/dist/` is never touched.
- **CODEOWNERS** puts `frontend/package.json`, `CLAUDE.md` and `.claude/` under the maintainer's review. Self-hosting the fonts by adding a package would need that review and a licence note in the pull request; copying the font files into `frontend/public` would not.
- **Definition of done** for a frontend change: `npm run lint`, `npm run test:run` and `npm run build` pass, and the `react-audit` skill has run (that skill is in the repo's `.claude/skills/`).
- **REVIEW.md**: reviewers check the Semi-Auto gate, sandbox routing and that a broker error is never shown as success whenever order screens change. A skin-only change leaves those paths alone, and the pull request should say so.

## Update, 19 Dec 2026 about 04:40 IST

The first and third build points above are fixed upstream by #2858 (485aba2b), now merged:

- `scripts/check.sh` no longer uses `mapfile`, and a new test (`test/test_claude_setup_portable.py`, run in CI) fails if a bash 4 feature comes back. Run on this Mac with the system bash (`/bin/bash scripts/check.sh`, bash 3.2), every step passes, on the pull request branch and again on the merged `main`.
- CLAUDE.md now says to check a build into a scratch folder, and to leave restoring `frontend/dist/` after an in-place build to a person.

The change touches no frontend file, so the designs are unaffected. `main` and `openalgov3` are at 485aba2b. The local install is upgraded to 2.0.4.3: all 50 migrations ran, with the databases backed up first.
