# Recon: public pages, sign-in, broker connection, account and settings

Scope: 26 routes of the existing OpenAlgo React frontend. Read-only survey of
`openalgo/frontend/src`. Every statement below comes
from the source files named beside it. Nothing was run in a browser, so pixel
behaviour (wrapping, overflow) is described from the class names, not observed.

All file paths are relative to `openalgo/frontend/src/`
unless they start with a slash.

## How to read this

- "Before login" means the route sits outside the app shell in `App.tsx` and
  has no app navigation at all. Each of those pages builds its own full-screen
  shell.
- "Layout" means the standard app shell (`components/layout/Layout.tsx`).
- "FullWidthLayout" means a bare full-height frame with no navbar
  (`components/layout/FullWidthLayout.tsx`); the page draws its own chrome.
- Breakpoints used in the code: sm 640, md 768, lg 1024, xl 1280, 2xl 1536.
  The code has no separate tablet tier; a tablet at 768 to 1023 gets the md
  rules, which on most of these pages is the phone stacking with desktop chrome.

## The three shells

### No wrapper (public and broker-connection routes)

Routes: `/`, `/faq`, `/setup`, `/login`, `/reset-password`, `/download`,
`/error`, `/rate-limited`, `/device`, `/broker`, `/broker/config`,
`/broker/:broker/totp`, `/broker/samco/auth`, `/:broker/auth`, `*`.

No navbar, no bottom nav, no account controls. Only `/` and `/faq` draw a
header (a marketing header with a theme toggle) and the shared footer. The
others are a centered card or a centered column on the plain page background.
There is no theme toggle on any of them except `/` and `/faq`.

### Layout (signed-in app shell)

Routes in this scope: `/search/token`, `/search`, `/apikey`, `/platforms`,
`/tradingview`, `/gocharting`, `/profile`, `/master-contract`, `/devices`,
`/leverage`.

Files: `components/layout/Layout.tsx`, `Navbar.tsx`, `AccountControls.tsx`,
`MobileBottomNav.tsx`, `Footer.tsx`, `config/navigation.ts`.

Top to bottom:

1. Navbar: sticky, 56 px tall, bottom border, translucent blurred background.
   - Left: hamburger button (below md only) that opens a left drawer 288 px
     wide holding the logo, a "Navigation" list (Trading, Agent, Platforms,
     Strategies, Logs, Tools) and a "Quick Access" list (the profile menu items
     plus Docs). Then the logo and the word "OpenAlgo" (word hidden below sm).
   - Centre (md and up): text tabs, the current one underlined. Dashboard,
     Orderbook, Tradebook (lg+), Positions, Trading (lg+), Agent (lg+),
     Platforms (xl+), Strategies (xl+), Logs (xl+), Tools (xl+). Below xl a
     "More" dropdown holds the ones that do not fit.
   - Right: update badge (only when an update exists), then the account
     controls: broker name badge (outline, hidden below lg), mode badge "Live"
     or "Analyze" (the long form "Live Mode" appears at 2xl), mode switch icon
     button, theme toggle icon button, round avatar button showing the first
     letter of the username. The avatar opens a 224 px dropdown: Profile, API
     Key, Action Center, Connected devices, Master Contract, Alerts, Holdings,
     Flow Editor, Scalping, Python Strategies, PnL Tracker, Historify, Search,
     Sandbox, Leverage, Admin, Docs, separator, red Logout. Leverage shows only
     for brokers with leverage config; Holdings is hidden for crypto brokers
     (`hooks/useProfileMenuItems.ts`).
2. Main: centered container, 16 px side padding, 24 px top padding, 96 px
   bottom padding below md (room for the bottom nav), 24 px from md.
3. Footer: hidden below md. Top border, faint muted background, one centered
   row: copyright, site link, tagline, version badge, session count badge;
   under it four ghost icon buttons (GitHub, Discord, X, YouTube).
4. Mobile bottom nav: below md only, fixed to the bottom, 64 px tall, four
   items with an icon over a 10 px label: Dashboard, Orderbook, Tradebook,
   Positions. The active one takes the primary colour.

Guards: not signed in goes to `/login`; signed in without a broker goes to
`/broker`, except `/profile` and `/devices`, which open before a broker login.

### FullWidthLayout

Route in this scope: `/playground`. A full-viewport-height column with hidden
overflow and nothing else. The page draws its own 48 px header with its own
copy of the mode badge, mode switch, theme toggle and profile dropdown.

## Themes and modes (what exists today)

Source: `index.css`, `stores/themeStore.ts` (store read by grep only).

- Light and dark: `.dark` class on the root element.
- Accent colour: `data-theme` attribute, eight choices (zinc, slate, gray,
  neutral, green, blue, violet, orange). Only `--primary` and its foreground
  change.
- Analyzer mode: `.analyzer` class on the root. A dark violet token set
  replaces everything, the accent choice is ignored, and Tailwind `dark:`
  variants also apply. The theme toggle is disabled while it is on.
- `index.css` also defines a `.sandbox` amber token set. The store lines seen
  only add `analyzer`; whether `.sandbox` is ever applied was not confirmed.
- `index.css` carries a block of `!important` overrides so that hardcoded
  green, red, yellow and amber Tailwind classes (used in Profile and in the
  warning Alert) look right on the violet analyzer background.
- Pre-app loading: `components/auth/AuthSync.tsx` shows a full-screen centered
  32 px spinner while the session is checked; lazy routes fall back to
  `components/ui/page-loader.tsx` (full-screen centered spinner over the text
  "Loading...").

---

# Routes

## 1. `/` Home

- File: `pages/Home.tsx` (451 lines).
- Layout: none, own full-screen column. Before login, no app navigation.
- Purpose: a visitor learns what OpenAlgo is and goes to Login or Download.
- Heading: "Your Personal" / "Trading Platform" (two lines).
- Complexity: medium.

Regions, top to bottom:

1. Marketing header, sticky, 64 px. Left: hamburger (below lg) opening a left
   drawer 320 px wide with the logo and links Home, FAQ, Download (highlighted
   in primary), Varsity, Community, Roadmap, Docs. Then logo and the word
   "OpenAlgo" (word hidden below sm). Centre (lg+): ghost buttons Home, FAQ,
   Varsity, Community, Roadmap, Docs. Right: small primary "Download" button
   and a theme toggle icon button.
2. Hero, centered, max width 896 px: a pill link with a green dot, the text
   "New Here - Learn Free on Open Varsity, 13 Courses" and an arrow; the
   two-line H1 (second line in the primary colour); a primary-coloured subline
   "For algo, options and discretionary traders. Open source, community driven,
   self-hosted."; a muted paragraph; two large buttons, Login (primary) and
   Download (outline).
3. "Integrates With": small uppercase amber label, then 16 rounded pills in a
   centered wrapping row (Amibroker, TradingView, GoCharting, Python,
   MetaTrader, N8N, Java, Go, .NET, Node.js, Rust, ChartInk, Excel, Google
   Sheets, OpenClaw, Telegram).
4. "One platform, many desks": amber pill badge, H2 "Not just an algo trading
   platform. A complete trading desk.", paragraph, grid of six cards. Each
   card: amber icon tile, bold title, description. Cards: Self-hosted algo
   trading, Charting platform, No-code strategy builder, Options trading
   platform (shows the live tool count from `lib/tools.ts`), Scalping
   platform, Sandbox testing.
5. "Made for AI": emerald pill, H2 "Trade & Research With Your AI", paragraph,
   two cards. "OpenAlgo MCP" (purple icon tile, tagline "Trade by Chatting",
   three tag chips) and "OpenAlgo Skills" (emerald icon tile, "Chart, Scan &
   Backtest", three tag chips).
6. Shared footer (`components/layout/Footer.tsx`), shown at every width here.

- Tables: none.
- Forms and controls: mobile drawer, theme toggle, link buttons only.
- States: static page. No loading, empty or error state.
- Live data: none in the page. The footer reads the version from
  `GET /auth/app-info`.
- Mobile: nav links move into the drawer below lg; brand word hidden below sm;
  H1 steps 5xl, 6xl (sm), 7xl (lg); the two hero buttons stack below sm; card
  grid is 1 column, 2 at sm, 3 at lg; AI cards 1 column, 2 at md.
- Mode differences: theme toggle works here (light and dark). Hardcoded
  amber, emerald and purple accents do not follow the accent colour.
- Hardcoded styling: about 28 palette classes. amber-500 and amber-700 text,
  amber-500/10 and emerald-500/10 tile fills, emerald-400, purple-400 and
  purple-500, neutral-400 and neutral-600. No hex literals, no inline styles.
- Data viz: none.

## 2. `/faq` FAQ

- File: `pages/Faq.tsx` (393 lines).
- Layout: none, own shell. Before login, no app navigation.
- Purpose: a visitor reads common questions and finds help links.
- Heading: "Frequently Asked Questions".
- Complexity: simple.

Regions:

1. The same marketing header as Home, as a second copy of the code. Its link
   list has no Varsity entry (Home, FAQ, Community, Roadmap, Docs).
2. Centered H1 and a subtitle.
3. A stack of four cards, max width 896 px: General (4 questions), Costs &
   Security (3), Features & Integration (4), Licensing & Usage (4). Each card
   has a title, a description and an accordion where one answer is open at a
   time.
4. "Need More Help?" H2 and three centered cards: Documentation (button "Read
   Docs"), Discord Community ("Join Discord"), GitHub ("View GitHub"). Each has
   a large primary-coloured icon, a title, a line of text and an outline
   button.
5. Shared footer.

- Tables: none.
- Forms and controls: accordions, mobile drawer, theme toggle.
- States: static.
- Live data: none.
- Mobile: header collapses to the drawer below lg; help cards go from 3
  columns to 1 below md.
- Mode differences: none beyond tokens.
- Hardcoded styling: none found.
- Data viz: none.

## 3. `/setup` Initial setup

- File: `pages/Setup.tsx` (316 lines).
- Layout: none, full-screen centered. Before login, no app navigation.
- Purpose: on a new install the owner creates the single admin account.
- Heading: "Initial Setup" ("Setup" in the primary colour).
- Complexity: medium.

Regions (two columns at lg, left then right; stacked in that order below lg):

1. Left: H1, a paragraph, an info Alert titled "First Time Setup".
2. Right: a Card with the form.
   - Username, Email.
   - Password, then a strength progress bar and a label: Weak (red), Medium
     (yellow), Strong (green).
   - Confirm Password, then a match line in green or red.
   - A muted box of five requirement rows, each with a tick: minimum 8
     characters, uppercase, lowercase, number, special character.
   - A destructive Alert when the server refuses.
   - Full-width button "Create Account"; while sending it shows a spinner and
     "Creating Account...".

- Tables: none.
- Forms and controls: one form of four fields, strength meter, checklist.
- States: submitting (button spinner), error (destructive Alert). On success
  it logs out and moves to `/login`.
- Live data: none. One POST to `/setup`.
- Mobile: single column below lg, pitch text above the form card.
- Mode differences: none beyond tokens. No theme toggle.
- Hardcoded styling: 6 classes. text-green-500, text-yellow-500, text-red-500.
- Data viz: the strength progress bar only.

## 4. `/login` Sign in

- File: `pages/Login.tsx` (429 lines).
- Layout: none, full-screen centered. Before login, no app navigation.
- Purpose: the owner signs in with username and password, then a one-time code
  when two-factor is on.
- Heading: card title "Welcome Back"; side H1 "Welcome to OpenAlgo".
- Complexity: medium.

Regions (row at lg with the card on the right; below lg a column with the
card first):

1. Sign-in Card, max width 448 px, strong shadow: logo 80 px, title "Welcome
   Back", description "Sign in to your OpenAlgo account".
   - Step "password": Username; Password with a show or hide eye button inside
     the field; a right-aligned "Forgot password?" link to `/reset-password`;
     a destructive Alert on failure; full-width "Sign in" button with an icon
     ("Signing in..." with spinner).
   - Step "totp": an Alert "Two-factor authentication"; a field
     "Authentication code", monospaced, centered, six digits; an error Alert;
     two buttons, "Back" (outline) and "Verify code".
2. Welcome column: H1 "Welcome to OpenAlgo" ("OpenAlgo" in primary), a
   paragraph, an Alert "First Time User?" telling them to contact the
   administrator, and two outline buttons, GitHub and Discord.

- Tables: none.
- Forms and controls: password form, one-time code form.
- States: while it checks `/auth/check-setup` and `/auth/session-status` the
  whole page is one small centered spinner. Depending on the answer it
  redirects to `/setup`, `/dashboard` or `/broker`. Errors are a destructive
  Alert inside the card.
- Live data: none.
- Mobile: the card comes first, the welcome text second, text centered; from
  lg the text is left-aligned on the left and the card sits on the right.
- Mode differences: none. No theme toggle on this page.
- Hardcoded styling: none found.
- Data viz: none.

## 5. `/reset-password` Reset password

- File: `pages/ResetPassword.tsx` (523 lines).
- Layout: none. One centered card, min height viewport minus 128 px. Before
  login, no header or footer.
- Purpose: the owner regains access by authenticator code or email link and
  sets a new password.
- Heading: card title "Reset Password".
- Complexity: medium.

One Card, max width 512 px. Always present inside it: an error Alert
(destructive) or a success Alert (green) at the top, and at the bottom an "OR"
labelled divider with a "Back to Login" link. The middle changes by step:

1. `email`: Email Address field, a hint line, "Continue" button.
2. `method`: heading "Choose Verification Method" and two full-width option
   buttons, each with a round icon, a title, a description and a chevron:
   "Authenticator App (TOTP)" and "Email Reset Link".
3. `totp`: a large centered six-digit field and "Verify Code".
4. `email_sent`: a round green mail icon, "Check Your Email", a sentence, an
   info Alert with a tips list, buttons "Try Different Method" and "Back to
   Login".
5. `password`: New Password with a progress bar and strength label, Confirm
   New Password with a match line, a requirement checklist box, "Reset
   Password" button with a lock icon.

- Tables: none.
- Forms and controls: five-step wizard in one card with no step indicator.
- States: each button shows a spinner label while sending; errors and success
  are Alerts at the top of the card. URL parameters `token`, `email`,
  `verified`, `error` choose the starting step.
- Live data: none.
- Mobile: no breakpoint classes. The card is full width with 16 px padding.
- Mode differences: none beyond tokens.
- Hardcoded styling: 14 classes. green-50, green-500, green-700, green-950,
  green-300 for success; red-500 and yellow-500 for strength.
- Data viz: strength progress bar only.

## 6. `/download` Downloads

- File: `pages/Download.tsx` (617 lines).
- Layout: none at all. A centered container, max width 896 px, 32 px vertical
  padding. No header, no footer, no navigation, no theme toggle. Before login.
- Purpose: anyone downloads the desktop app and the companion apps.
- Heading: "Download OpenAlgo" ("OpenAlgo" in primary).
- Complexity: medium.

Regions:

1. Centered H1 and an intro paragraph.
2. A centered wrapping row of four outline anchor buttons: OpenAlgo Desktop,
   FastScalper Desktop, Chrome Plugin, Excel Add-in.
3. Product card, OpenAlgo Desktop.
4. A dashed-border card "Before you use a companion app" with a four-step
   ordered list.
5. Product cards for FastScalper, Chrome Plugin, Excel Add-in.

Product card anatomy:

- Header: product name (large), a version badge (secondary), a licence badge
  (outline), a description; a "Release notes" outline button on the right.
- Body: a grid of feature list blocks; optional "Requirements" and "How to
  install" (numbered) in two columns; then either operating system tabs
  (Windows, macOS, Linux as three equal triggers, the default picked from the
  browser) each holding a download table, or one download table; a "Good to
  know" list; a checksum line.

- Tables: Download table, 3 columns: Platform, Version, Download (a
  right-aligned button such as "Download EXE").
- Forms and controls: anchor buttons, operating system tabs, download buttons.
- States: static.
- Live data: none.
- Mobile: the Version column is hidden below sm; feature blocks are 1 column,
  2 at sm, 3 at lg; the card header stacks with "Release notes" under the
  title below sm.
- Mode differences: none.
- Hardcoded styling: none found.
- Data viz: none.

## 7. `/error` Server error

- File: `pages/ServerError.tsx` (133 lines).
- Layout: none. Centered column, max width 448 px, min height viewport minus
  256 px. Before login, no navigation.
- Purpose: tells the trader the server failed and how to recover.
- Heading: "500 - Internal Server Error" ("500" in the destructive colour).
- Complexity: simple.

Regions: a floating illustration (`/images/yoga.png`, 256 px, hidden if it
fails to load); the H1; a paragraph; a warning Alert "Common Cause" about the
broker API key, API secret and `.env`; a centered wrapping button row "Logout &
Fix Issue" (destructive) and "Back to Home" (outline); a "Quick Links"
labelled divider; ghost buttons Documentation, FAQ, Download.

- Tables: none.
- Forms and controls: buttons only. The logout button POSTs `/auth/logout`.
- States: static.
- Live data: none.
- Mobile: no breakpoint classes; button rows wrap.
- Mode differences: none.
- Hardcoded styling: text-red-600 and text-green-600 on two words inside the
  Alert; an inline `<style>` block with `@keyframes float` (3 s loop).
- Data viz: none.

## 8. `/rate-limited` Too many requests

- File: `pages/RateLimited.tsx` (125 lines).
- Layout: none, same centered column as `/error`. Before login.
- Purpose: tells the trader to wait and counts down to the retry.
- Heading: "429 - Too Many Requests" ("429" in orange).
- Complexity: simple.

Regions: floating illustration; H1; paragraph; warning Alert "Rate Limit
Exceeded" with a list (Login 5 per minute, Orders 10 per second, API calls 50
per second); a large monospaced orange countdown "{n}s" with the caption "Wait
before retrying", which becomes a green "You can retry now!"; buttons "Please
Wait..." (disabled outline with a spinning icon) which becomes "Retry Now"
(primary), and "Back to Home"; a tips list.

- Tables: none.
- Forms and controls: retry button, home button.
- States: counting (60 s) and ready.
- Live data: a one-second local timer only.
- Mobile: no breakpoint classes; buttons wrap.
- Mode differences: none.
- Hardcoded styling: text-orange-500, text-green-600, text-green-400; the same
  inline float keyframes.
- Data viz: none.

## 9. `/device` Sign in a device

- Files: `pages/DeviceApprove.tsx` (669 lines), `components/ui/code-boxes.tsx`,
  `components/devices/SignInOff.tsx`.
- Layout: none. Own shell: full-screen, one Card max width 512 px with shadow,
  top-aligned on a phone and vertically centered from sm. Public route, but it
  needs the OpenAlgo sign-in (not a broker login); a signed-out visitor is sent
  to `/login` and brought back.
- Purpose: the owner approves or denies a device (a phone app, a TV, a command
  line tool) that asked to sign in with a code.
- Heading: "Sign in a device" / "Sign in a device?".
- Complexity: complex.

The card changes by phase:

1. `loading`: a spinner inside the card.
2. `notice` and `unavailable`: title and one Alert (destructive when it is an
   error).
3. `enter`: label "Code shown on your device"; eight code boxes in two groups
   of four with a dash between; an error Alert; full-width "Continue".
4. `request`, title "Sign in a device?":
   - lines of text naming the client, the device name in quotes, how long ago
     it asked, its network address and the host;
   - a destructive Alert with a shield icon when the device is on a different
     network;
   - same network: a muted box with the code in large monospaced type and
     "Check that your device shows this code.";
   - different network: the eight code boxes again, to type the code;
   - a group "What this device may do": one checkbox row per permission with a
     label and a description; red text "Tick at least one permission.";
   - a warning Alert linking to the API Key page when no key exists;
   - a destructive Alert when approvals are locked;
   - a bordered sub-form "Confirm your password to approve": Password, an
     optional six-box authenticator code, a secondary "Confirm password"
     button;
   - an error Alert, a muted caution sentence;
   - two equal-width buttons, "Approve" (primary) and "Deny" (outline).
5. `done` and `denied`: a large check (green) or a cross, a sentence, and an
   outline button "Connected devices".

Code boxes: each box 44 px tall (48 px from sm), monospaced 18 px, the active
box has a ring; one invisible real input lies over the row.

- Tables: none.
- Forms and controls: code entry, permission checkboxes, password
  confirmation, approve and deny.
- States: loading spinner in the card; refusals as Alerts; terminal done and
  denied screens.
- Live data: none seen; request and response only.
- Mobile: built for a phone first. The only breakpoint rule is vertical
  centering from sm and taller code boxes.
- Mode differences: none.
- Hardcoded styling: text-green-600 on the success check.
- Data viz: none.

## 10. `/broker` Select Broker

- Files: `pages/BrokerSelect.tsx` (385 lines),
  `components/auth/BrokerAuthSignOut.tsx`, `BrokerSwitchConfirm.tsx`,
  `LogoutConfirmDialog.tsx`.
- Layout: none. Own shell, 32 px vertical and 16 px side padding, container
  max width 1152 px. Signed in to OpenAlgo but no app navigation, which is why
  the page carries its own "Sign out" link.
- Purpose: the trader picks which broker to log in to today, or goes to enter
  keys for one.
- Heading: "Select Broker".
- Complexity: medium.

Regions:

1. Header row. Left: H1 and the sentence "Welcome, {username}. Save keys for
   as many brokers as you like; one broker is logged in at a time." Right:
   "Broker Configuration" (small outline button), "Documentation" (ghost),
   "Sign out" (text link that opens the logout confirm dialog).
2. A destructive Alert for page-level errors.
3. A search field with an icon, max width 384 px, placeholder "Search
   brokers".
4. Grid of broker cards. Each card: broker name and a status badge (Active =
   solid green with white text; Configured = secondary; Not Configured =
   outline); a line "Exchanges: NSE, BSE, ..."; an optional amber note about a
   market data subscription (two brokers); a per-card destructive Alert; one
   full-width button, which is "Open Dashboard" for the active broker
   ("Opening..."), "Login with {name}" for a configured one ("Connecting..."),
   or an outline "Configure" link; and a small underlined "Edit keys" link
   when keys are saved.
5. Dialog: "End your {from} session?" with a warning icon, two paragraphs,
   Cancel and "Log in to {to}".

- Tables: none.
- Forms and controls: search, per-card action, switch confirm dialog, logout
  confirm dialog.
- States: loading is a full-screen centered spinner; empty search shows the
  text 'No broker matches "..."'; errors are Alerts at page and card level.
- Live data: one TanStack Query read of `GET /api/broker/list`. No socket, no
  polling.
- Mobile: header stacks below md (title, then the three actions); cards are 1
  column, 2 at sm, 3 at lg.
- Mode differences: none.
- Hardcoded styling: bg-green-600 with text-white for Active; amber-700 and
  amber-400 for the subscription note.
- Data viz: none.

## 11. `/broker/config` Broker Configuration

- File: `pages/BrokerConfig.tsx` (528 lines).
- Layout: none. Own shell, container max width 672 px. No app navigation.
- Purpose: the trader enters, changes or forgets the API keys of one broker.
  `?broker=` preselects one.
- Heading: "Broker Configuration".
- Complexity: medium.

Regions:

1. "Back to Select Broker" link, H1, a paragraph.
2. Error Alert.
3. One Card "API Credentials", description "Choose a broker, then enter the
   keys from its app." Inside, in order:
   - a native select "Broker"; options read "Name (Active)" or "Name
     (Configured)";
   - once a broker is chosen: its status badge; a muted bordered banner with
     broker-specific guidance;
   - one block per key: label, "(optional)" where it applies, a line "Saved:"
     with a masked value in code style, a password or text field with the
     placeholder "Leave blank to keep the saved value.", a hint;
   - optional "Redirect URL" field with the hint "Automatic: your Host Server
     URL." or "Custom address." and a "Use automatic" link button;
   - optional "API plan" native select with a hint;
   - a status Alert or a destructive Alert;
   - a wrapping button row: "Save" (primary, disabled until something
     changed), "Forget this broker" (outline, red text), "Log in" (ghost
     link).
4. Dialogs: the switch confirm in its "new keys" wording ("End session and
   save"); "Forget {broker}?" with Cancel and "Forget" or "Sign out and
   forget".

- Tables: none.
- Forms and controls: broker select, dynamic key fields, two confirm dialogs.
- States: loading is a full-screen centered spinner; save result is an inline
  Alert.
- Live data: TanStack Query read of the broker list; no socket.
- Mobile: no breakpoint classes; single column, button row wraps.
- Mode differences: none.
- Hardcoded styling: bg-green-600 text-white (Active badge), text-yellow-500.
- Data viz: none.

## 12. `/broker/:broker/totp` Broker login form

- File: `pages/BrokerTOTP.tsx` (585 lines).
- Layout: none. Centered card, container max width 448 px. No app navigation.
- Purpose: for brokers that sign in with a user ID, password, PIN or one-time
  code, the trader types them here to open the broker session. This is the
  address the server redirects to (`/broker/<name>/totp` in
  `blueprints/brlogin.py`).
- Heading: "{BrokerName} Login".
- Complexity: medium.

One Card with strong shadow:

1. A ghost "Back" button at the top left.
2. A round tinted tile with a shield icon, the title "{BrokerName} Login", the
   description "Enter your credentials to authenticate with {BrokerName}".
3. An optional warning Alert (two brokers).
4. A field list that differs per broker (fifteen brokers have their own list;
   the default is User ID, Password, TOTP). Each field: label, "(optional)"
   where it applies, input, hint. One broker shows a fixed "+91" prefix inside
   the mobile number field.
5. A destructive Alert on refusal.
6. Full-width "Authenticate" button with a shield ("Authenticating...").
7. Card footer: "Your credentials are securely transmitted and encrypted." and
   three links: "Back to Broker Selection", "Documentation", "Sign out".

- Tables: none.
- Forms and controls: one dynamic form.
- States: submitting (button label), error (Alert). On success it syncs the
  session and goes to `/dashboard`.
- Live data: none. Form POST to `/{broker}/callback`.
- Mobile: no breakpoint classes; the 448 px card simply fills the width.
- Mode differences: none.
- Hardcoded styling: none found.
- Data viz: none.

## 13. `/broker/samco/auth` Connect to Samco

- File: `pages/SamcoAuth.tsx` (228 lines).
- Layout: none. Centered Card, max width 512 px. No app navigation.
- Purpose: a two-stage connect for one broker: create the session, then check
  that this server's address is registered with the broker before continuing.
  Declared before `/:broker/auth` in `App.tsx`, so this broker never gets the
  generic form.
- Heading: "Connect to Samco".
- Complexity: medium.

Regions inside the card:

1. Title with a shield icon and a long description.
2. A full-width outline button "Open Samco Web Dashboard" (external).
3. A destructive Alert on error.
4. A full-width primary button "Connect" ("Connecting").
5. After connecting: an Alert "Session token generated. It stays valid until
   08:00 IST tomorrow."; a spinner line "Verifying static IP"; a bordered box
   "Static IP" with a match line (green check and which address matched, or a
   red cross and "Not registered") and three label and value rows in
   monospaced type: This server, Primary, Secondary; a destructive Alert when
   it is not registered; buttons "Recheck IP" (outline) and "Continue"
   (primary).
6. A ghost button "Back to brokers".

- Tables: none (a three-row definition list).
- Forms and controls: buttons only.
- States: connecting, verifying (inline spinner line), matched, not
  registered, error.
- Live data: none; request and response.
- Mobile: no breakpoint classes.
- Mode differences: none.
- Hardcoded styling: text-green-600 for the match check.
- Data viz: none.

## 14. `/:broker/auth` Broker login form (second address for the same form)

- File: `pages/BrokerTOTP.tsx`, the same component as route 12.
- Layout: none. No app navigation.
- Difference from route 12: only the shape of the address. The component reads
  the same `:broker` parameter and renders the same card, fields and footer.
  `blueprints/react_app.py` registers `/<broker>/auth` as a "generic
  per-broker auth form". No frontend code was found that links to this form of
  the address; the server redirects seen all use `/broker/<name>/totp`.
- Design consequence: one design covers both routes.
- Complexity: medium.

## 15. `/search/token` Symbol Search

- File: `pages/Token.tsx` (807 lines).
- Layout: Layout (navbar, bottom nav on phones, footer from md). Needs a
  broker login. Content max width 896 px.
- Purpose: the trader looks up a symbol, or browses an exchange with futures
  and options filters, then opens the results page.
- Heading: "Symbol Search", centered and large, with a subtitle.
- Complexity: complex.

Regions:

1. Centered H1 and subtitle.
2. Search form Card:
   - label "Symbol, Name, or Token" with a status hint on the right of the
     label (red error text, green "(Optional - browse selected exchange)", or
     muted "(Or pick an exchange)");
   - a text field with a spinner while it searches and an autocomplete
     dropdown. Each dropdown row: bold symbol; a muted line with name, expiry
     and strike; monospaced "Token: n"; a primary pill with the exchange. An
     empty dropdown shows a large search icon and "No results found";
   - "Exchange": a button that opens a popover with a checkbox list and a
     "Clear" action. The button reads "Select Exchange(s)", one exchange name,
     or "N exchanges selected". When more than one is picked, removable chips
     appear under it, plus a helper note;
   - a labelled divider "F&O Filters", shown only when exactly one derivatives
     exchange is picked. Under it: "Underlying" native select and "Instrument
     Type" checkboxes (Futures, Calls, Puts, and an "(All)" note) side by
     side; "Expiry Date" native select; "Min Strike" and "Max Strike" number
     fields side by side, only when Calls or Puts is ticked;
   - a full-width large button "Search Symbol".
3. "Recent Searches" Card: up to ten monospaced pill chips, each with a remove
   cross, and a ghost "Clear" button. Kept in local storage.
4. "Search Tips" Alert with example symbols as code chips. The examples differ
   for crypto brokers.

- Tables: none.
- Forms and controls: autocomplete, multi-select popover, chips, native
  selects, checkboxes, number fields.
- States: inline spinner in the field; empty dropdown state; red validation
  hint beside the label. Recent Searches is absent when empty.
- Live data: none. Debounced search requests while typing.
- Mobile: the two-column filter rows become one column below md; the H1 is one
  step smaller below lg; card padding is smaller below lg.
- Mode differences: none beyond tokens; crypto brokers see different tips.
- Hardcoded styling: text-red-500 and text-green-600 for the label hint.
- Data viz: none.

## 16. `/search` Search Results

- File: `pages/Search.tsx` (604 lines).
- Layout: Layout. Needs a broker login.
- Purpose: the trader reviews the matching symbols, copies them in a chosen
  format or downloads them.
- Heading: "Search Results".
- Complexity: complex.

Regions:

1. Header Card: H1 on the left, a primary button "New Search" (to
   `/search/token`) on the right; beside or under it a muted stat tile reading
   "Found", the total in large type, "matching symbols".
2. Toolbar Card, one wrapping row: "{n} selected" and a "Clear" action; a
   copy-format select (EXCHANGE:SYMBOL, "SYMBOL,EXCHANGE (Historify)", SYMBOL
   only, Broker symbol, Token); outline buttons "Copy selected" and "Copy
   all"; on the right an outline button "Download CSV (n)".
3. Results table Card with horizontal scroll.
4. Pagination row, only when there are more than 25 results: "Showing a to b
   of n results"; previous and next icon buttons around "Page x of y"; a page
   size select (25, 50, 100, 250, 500, Show All).

- Tables: Results, 9 columns: select checkbox (the header box selects the page
  and has an indeterminate state), Symbol (bold, with a small copy icon button
  in the cell), Broker Symbol, Name (muted, cut at 200 px), Exchange (outline
  badge), Broker Exch (secondary badge), Token (monospaced), Lot Size (shows
  the contract value instead when that is not 1), Freeze Qty. All eight data
  columns sort; each header shows an up and down icon.
- Forms and controls: row selection, copy format select, copy buttons, CSV
  download, sort headers, pagination, page size.
- States: loading is one centered spinner; an empty table row reads "No
  results found"; a failed search shows red text in the table area.
- Live data: none. One request to `/search/api/search`.
- Mobile: the header card and the pagination row stack below sm; the toolbar
  wraps; the table keeps all nine columns and scrolls sideways. No card view
  for rows exists.
- Mode differences: none.
- Hardcoded styling: none found.
- Data viz: none.

## 17. `/apikey` API Key

- File: `pages/ApiKey.tsx` (446 lines).
- Layout: Layout. Needs a broker login.
- Purpose: the trader views, copies or regenerates the API key and chooses
  whether orders from outside run at once or wait for approval.
- Heading: no page H1. The first card title "API Key Management" acts as one.
- Complexity: medium.

Two cards side by side from lg, stacked below:

1. "API Key Management" (key icon, description).
   - a muted bar: key icon, the key in monospaced type shown as the first 8
     characters, 32 dots and the last 8, and a show or hide eye button;
   - small buttons "Copy" (primary) and "Regenerate" or "Generate" (outline);
   - a divider;
   - "Order Execution Mode" heading and a sentence;
   - a two-button segmented control on a muted track: "Auto Mode" (solid green
     when active) and "Semi-Auto" (solid yellow when active), with the
     captions "Execute immediately" and "Queue for approval";
   - a tinted Alert "Current mode: ..." with a green or yellow border and a
     10 percent fill, linking to the Action Center.
2. "API Playground" (icon tile with a yellow to amber gradient, description):
   a "Features" list with green ticks, a numbered "How it Works" list, a muted
   "Tip" box, and a button "Open Playground".

Dialog: "Regenerate API Key?" with a bordered block listing the signed-in
devices, a checkbox "Also sign out all devices", Cancel and Regenerate.

- Tables: none.
- Forms and controls: show or hide, copy, regenerate dialog with a checkbox,
  mode segmented control.
- States: loading is one centered spinner; no key yet shows "Generate".
- Live data: none.
- Mobile: single column below lg; "Open Playground" is full width below sm.
- Mode differences: none beyond tokens.
- Hardcoded styling: 14 classes. bg-green-600, bg-yellow-600, bg-yellow-700,
  border-green-500, border-yellow-500, text-green-500, from-yellow-500 and
  to-amber-600 gradient.
- Data viz: none.

## 18. `/platforms` Trading Platforms

- File: `pages/Platforms.tsx` (93 lines).
- Layout: Layout. Needs a broker login.
- Purpose: the trader picks which outside charting platform to set up.
- Heading: "Trading Platforms" with an icon, and a subtitle.
- Complexity: simple.

Regions: header (H1 and subtitle); a grid of three link cards, each with a
solid coloured icon tile (blue, cyan, orange), a title with an arrow that
appears on hover, a description and the line "Click to configure {name}"
(TradingView, GoCharting, Chartink); an Alert "Getting Started" with a
sentence and an outline button "View Documentation".

- Tables: none.
- Forms and controls: link cards only.
- States: static.
- Live data: none.
- Mobile: cards 1 column, 2 at md, 3 at lg; the Alert's text and button stack
  below sm.
- Mode differences: none.
- Hardcoded styling: bg-blue-500, bg-cyan-500, bg-orange-500, text-white.
- Data viz: none.

## 19. `/tradingview` TradingView Configuration

- File: `pages/TradingView.tsx` (473 lines).
- Layout: Layout. Needs a broker login. Content max width 1152 px.
- Purpose: the trader builds the webhook address and the JSON alert message to
  paste into TradingView.
- Heading: "TradingView Configuration", centered, with a subtitle.
- Complexity: medium.

Regions:

1. Centered H1 and subtitle.
2. A destructive Alert "Webhook URL not accessible!" when the host is
   localhost.
3. Two columns from lg (stacked below).
   - Left, card "Webhook URL" (title in primary): a muted bar with the address
     in monospaced type and a secondary "Copy" button.
   - Left, card "Configuration": two-option tabs "Strategy Alert" and "Line
     Alert"; "Symbol" field with an autocomplete dropdown (symbol, name,
     primary exchange tag); "Exchange" select; "Product Type" select (MIS,
     NRML, CNC; hidden for crypto brokers); in Line Alert mode also "Action"
     select (BUY, SELL) and "Quantity" number field; full-width "Generate
     JSON".
   - Right, card "Generated JSON": a secondary "Copy" button in the header and
     a read-only JSON editor 256 px tall, with placeholder text when empty.
   - Right, an accent-tinted card "Need Help?" with a paragraph and a "View
     Documentation" button.

- Tables: none.
- Forms and controls: tabs, autocomplete, selects, number field, two copy
  buttons, JSON editor (CodeMirror, `components/ui/json-editor.tsx`).
- States: the JSON card is empty until generated; no loading skeleton.
- Live data: none.
- Mobile: single column below lg, in the order webhook, configuration, JSON,
  help.
- Mode differences: crypto brokers do not see Product Type. The JSON editor
  has its own light and dark colour set keyed off the theme.
- Hardcoded styling: none in the page; the JSON editor hardcodes hex colours
  (keys #38bdf8, strings #34d399, and more).
- Data viz: none.

## 20. `/gocharting` GoCharting Configuration

- File: `pages/GoCharting.tsx` (457 lines).
- Layout: Layout. Needs a broker login.
- Purpose: the same builder for GoCharting webhooks.
- Heading: "GoCharting Configuration".
- Complexity: medium.

Same layout as `/tradingview` with these differences: no Strategy or Line tabs
(Action and Quantity are always shown); the webhook address ends in
`/api/v1/placeorder`; the help card holds a blue info Alert "Premium Required"
and two buttons, "Download Guide" (outline) and "Online Docs".

- Tables: none.
- Forms and controls: autocomplete, selects, number field, copy buttons, JSON
  editor.
- States, live data, mobile, mode differences: as `/tradingview`.
- Hardcoded styling: bg-blue-500/10, border-blue-500, text-blue-500.
- Data viz: none.

## 21. `/profile` Profile Settings

- Files: `pages/Profile.tsx` (2154 lines),
  `components/auth/TwoFactorEnforcement.tsx`.
- Layout: Layout. Opens before a broker login. Content max width 768 px.
- Purpose: one place for account, broker summary, notification, file
  permission, theme, email and two-factor settings.
- Heading: "Profile Settings" with a user icon, a back arrow to `/dashboard`
  and a subtitle.
- Complexity: complex. This is seven pages in one.

Shell: header row, then a tab strip of seven equal columns: Account, Broker,
Alerts, System, Theme, SMTP, TOTP. `?tab=` picks the tab. Below sm the labels
are hidden and only the seven icons show.

Tab "Account":

1. Card "Account Information": two columns, Username (disabled field) and
   Account Type (badge "Administrator").
2. Card "Change Password": Current, New, Confirm (with a match line); a muted
   box with a "Strength" label and a progress bar coloured by level (None,
   Weak red, Fair yellow, Good blue, Strong green) and a two-column grid of
   five requirement pills with a check or a cross; button "Change Password".

Tab "Broker":

1. Alert "Broker API Credentials".
2. Card "Brokers": "Logged in" with a green badge or "No broker logged in";
   "Configured brokers" as a wrapping row of badges; buttons "Select Broker"
   and "Broker Configuration".
3. Card "Server Status": three tiles (Flask App, WebSocket, ZeroMQ), each with
   a green "Running" badge and host and port.
4. Card "Server Configuration": checkbox "Enable Ngrok Tunnel" with a yellow
   "Changed" badge; "Host Server URL" field; "WebSocket URL" field; "Changed
   from: ..." badges; full-width "Save Ngrok Settings".
5. Dialog "Restart Required" with one button "Got it".

Tab "Alerts":

1. Alert "Toast Notification Settings".
2. Card "Master Controls": two switch rows, Toast Notifications and Sound
   Alerts.
3. Card "Display Settings": Toast Position select (six positions), Maximum
   Visible Toasts (1 to 10), Auto-dismiss Duration in seconds (1 to 15).
4. Four category cards of switch rows, each row a label, a description and a
   switch: "Real-time Notifications" (Order Notifications, Analyzer Mode,
   System Alerts, Action Center), "Trading Operations" (Positions, Chartink),
   "Data & Automation" (Historify, Python Strategy, Flow Workflows), "Admin &
   Utilities" (Telegram Bot, Admin Panel, Monitoring, Clipboard).
5. Card "Actions": Test Toast, Clear All Toasts, Reset to Defaults, and a
   muted two-column summary "Current Configuration".
6. Card "Understanding Notification Categories": help text.

When toasts are off, the dependent cards drop to 60 percent opacity.

Tab "System" (value `permissions`):

1. Alert "File Permissions Monitor".
2. Card "System Status": a badge "All OK" (green) or "Issues Found"
   (destructive), a platform line, buttons "Refresh" and "Fix Issues".
3. Card "Permission Details": a list of rows tinted green or red. Each row: a
   status icon, the path in monospaced type, "Sensitive" and "Directory"
   badges, a description, "Expected" and "Actual" mode as code chips, a red
   issue box with the fix command, a yellow warning box.
4. Card "Understanding Permissions": help text.

Tab "Theme":

1. A destructive Alert "Theme Changes Disabled" in analyzer mode.
2. Card "Current Theme": four colour swatches (primary, secondary, accent,
   muted) and a "Reset" button.
3. Card "Theme Mode": two large option buttons, Light and Dark, each with an
   icon tile, a label, a check and a description; the selected one has a
   primary border and a 5 percent primary fill.
4. Card "Accent Color": eight swatch buttons (Zinc, Slate, Gray, Neutral,
   Green, Blue, Violet, Orange).
5. Card "About Themes".

Tab "SMTP":

1. Card "SMTP Configuration": Alert "Gmail Configuration Tips"; form with SMTP
   Server and SMTP Port side by side, Username/Email, Password/App Password,
   From Email, HELO Hostname, checkbox "Use TLS/SSL", button "Save SMTP
   Settings".
2. "Test Configuration": an email field with "Send Test" (outline) and "Debug"
   (ghost); a result Alert with a green or yellow border and a detail list.

Tab "TOTP":

1. Card "TOTP Authentication" with Alert "About TOTP Authentication".
2. Nested card "2FA Enforcement": a master switch "Enable 2FA" in a bordered
   row; "Apply 2FA to:" with "Select all" and "Clear all" and three switch
   rows (Dashboard sign-in, Remote MCP authorization, Password reset); an
   amber box "Confirm with TOTP code" with a monospaced six-digit field and
   buttons "Save 2FA settings" and "Cancel"; a "Last TOTP verification" line.
3. A muted panel "Your TOTP QR Code": a white tile with a 192 px QR image,
   "Manual Entry" with the secret in code style and a copy icon button, and a
   setup list. If unavailable, a destructive Alert "TOTP Not Available".

- Tables: none (lists and key and value rows only).
- Forms and controls: seven tabs; password form; server settings form; about
  fifteen switches; selects and number fields; theme pickers; email form;
  two-factor confirm.
- States: page loading is one centered spinner; the System tab loads when
  first opened and shows a card "Checking permissions..."; results are inline
  Alerts and toasts.
- Live data: none; each tab reads once.
- Mobile: tab labels hidden below sm (icons only, seven across); two-column
  grids collapse to one below sm; accent swatches are 4 across below sm and 8
  from sm.
- Mode differences: in analyzer mode the Theme tab shows the destructive Alert
  and its cards are dimmed and disabled. `index.css` has overrides aimed at
  this page's green and red permission rows so they read on the violet
  background.
- Hardcoded styling: about 67 palette classes, the most in this scope.
  bg-green-500 and bg-green-600 badges, green-50 and red-50 row tints with
  dark variants, text-red-600 and text-red-400, text-yellow-600, text-blue-500
  for "Good" strength, amber box for the two-factor confirm, a plain white
  tile behind the QR image.
- Data viz: strength progress bar only.

## 22. `/master-contract` Master Contract

- File: `pages/MasterContract.tsx` (542 lines).
- Layout: Layout. Needs a broker login.
- Purpose: the trader checks that today's symbol list is downloaded and
  healthy, and can reload or force a download.
- Heading: "Master Contract" with a database icon and a subtitle.
- Complexity: medium.

Regions:

1. Header row: H1 and subtitle on the left; on the right "Reload Cache"
   (outline) and "Force Download" (primary), both with spinner states.
2. Alert "Smart Download: {reason}" when no download is needed.
3. A two by two grid of cards:
   - "Download Status": label and value rows. Status with a coloured icon and
     word (success green, downloading blue with a spinner, error red, pending
     yellow); an indeterminate progress bar while downloading; Broker badge;
     Ready Yes or No badge; Total Symbols in monospaced type; Last Updated; a
     message line.
   - "Download History": Last Download, Download Date, Download Duration, and
     a note "Smart Download Cutoff".
   - "Exchange Statistics": a two-column grid of muted tiles, each an exchange
     name and a count badge; text when empty.
   - "Cache Health": Health Score as a small progress bar and a percentage; a
     Status badge (healthy, degraded, other); Cached Symbols; Hit Rate; Memory
     Usage; a recommendation line.

- Tables: none (label and value rows).
- Forms and controls: two action buttons.
- States: loading uses Skeleton blocks (a header skeleton and two card
  skeletons), the only skeleton loader in this scope; empty statistics show
  text.
- Live data: polls `/api/master-contract/smart-status` every 2 seconds only
  while a download runs (a timeout chain, not a socket).
- Mobile: header stacks below md with the buttons under the title; the card
  grid is one column below md.
- Mode differences: none beyond tokens.
- Hardcoded styling: 8 classes. text-green-500, text-blue-500, text-red-500,
  text-yellow-500 for status.
- Data viz: two progress bars.

## 23. `/devices` Connected devices

- Files: `pages/ConnectedDevices.tsx` (403 lines), `lib/deviceText.ts`.
- Layout: Layout. Opens before a broker login.
- Purpose: the owner sees every device signed in to this install and signs one
  or all of them out.
- Heading: "Connected devices" with an icon and a subtitle.
- Complexity: medium.

Regions:

1. Header row (wraps): H1 and subtitle on the left; a destructive button "Sign
   out all devices" on the right.
2. A stack of Alerts as needed: device sign-in is off, trading from devices is
   off, a warning that no API key exists (with a link), errors.
3. Card "Signed in" with a description and a list of bordered device rows.
   Each row: a phone or television icon; the device name in quotes, bold; a
   secondary "New" badge; a small outline "Sign out" button on the right; then
   the client name; the permission labels; and muted lines such as "Approved
   on ... from ...", "Last used ... by ...", "Signs out on ... if unused",
   "Trading ends on ...".
4. Section "Signed out in the last 30 days": the same rows at 60 percent
   opacity with the icon, name, client, the reason it ended and the date.
5. Dialogs: "Sign out {name}?"; "Sign out all devices?" with a bordered
   checkbox "Also replace the signing key" and help text.

- Tables: none (a list of row cards).
- Forms and controls: per-row sign out, sign out all, two confirm dialogs, one
  checkbox.
- States: empty reads "No devices are signed in."; errors are Alerts. No
  loading skeleton was seen.
- Live data: TanStack Query reads, no polling, no socket.
- Mobile: no breakpoint classes; the header and each row use wrapping flex
  rows.
- Mode differences: none.
- Hardcoded styling: none found.
- Data viz: none.

## 24. `/playground` API Playground

- Files: `pages/Playground.tsx` (1198 lines),
  `components/playground/WebSocketTesterPanel.tsx`, `ConnectionPanel.tsx`,
  `MessageComposer.tsx`, `MessageLog.tsx`.
- Layout: FullWidthLayout. No navbar, no bottom nav, no footer. Needs a broker
  login. The page is its own full-screen tool.
- Purpose: the trader tries any REST endpoint or the WebSocket feed with the
  real API key and reads the response.
- Heading: none in normal use. The empty state reads "API Playground
  [WS-TEST]" (the literal text in the code).
- Complexity: complex.

Regions:

1. Header bar, 48 px, bottom border.
   - Left: a sidebar toggle icon button, the logo (24 px) and the word
     "openalgo" in lower case.
   - Centre: a horizontally scrolling strip of open request tabs. Each tab: a
     tiny method badge (GET sky, POST emerald, WS purple), the endpoint name
     cut at 100 px, an amber dot when the body was edited, and a close cross
     that appears on hover. A plus button opens the first endpoint.
   - Right: a two-button segmented control "REST API" and "WebSocket"; the
     mode badge ("Live Mode" or "Analyze Mode"; short form below sm; solid
     purple in analyzer mode); the mode switch icon button; the theme toggle
     icon button (disabled in analyzer mode); a ghost "Dashboard" link; the
     round avatar button with the same profile dropdown as the navbar.
2. REST mode body, left to right:
   - Sidebar, 224 px, right border: a small search field ("search here"); a
     scrolling list of endpoint groups with uppercase 11 px headers and a
     chevron (the groups data, utilities and websocket start collapsed); each
     endpoint row is a method badge and a name, highlighted when it is the
     open tab; at the bottom a muted bar with a key icon, the API key masked,
     a show or hide button and a copy button.
   - Address bar: a method badge, a muted monospaced bar showing the host in
     muted text followed by the path, and a solid emerald "Send" button (a
     spinning icon while waiting).
   - Request pane (left half): small tabs "Body" and "Headers"; on the right
     of that row the word "JSON" and a "Prettify" action; the Body tab is a
     JSON editor filling the pane; the Headers tab lists Content-Type and
     Accept as monospaced label and value lines.
   - Response pane (right half): small tabs "Response" and "Headers"; on the
     right a status chip ("200 OK" on an emerald tint, errors on a red tint,
     others yellow), the time in milliseconds with a clock icon, the size with
     an icon, a "cURL" copy action and a copy icon button. The Response tab
     shows a line number gutter 40 px wide and the JSON in monospaced type,
     coloured by token. The Headers tab lists the response headers.
3. WebSocket mode body, left to right:
   - Left column, fixed 450 px: a connection card (status badge with a dot:
     Disconnected, Connecting, Connected, Authenticated; buttons Connect or
     Disconnect and Ping; the feed address in monospaced type; last and
     average latency coloured green, amber or red; an "Auto-reconnect"
     switch); a red error strip when present; a composer card (a template
     select grouped as Authentication, Subscriptions, Market Depth, Order
     Updates, Unsubscribe, Broker Info, with a "Clear" action; a JSON editor;
     a footer with "Ctrl+Enter to send" and a solid sky "Send Message"
     button).
   - Right, the rest: a "Message Log" card: header with a count badge and
     icon buttons for clear and export; a filter field; a scrolling list of
     message rows, each with a direction badge (SENT sky, RECEIVED emerald,
     ERROR red, SYSTEM purple), a timestamp and a one-line preview that
     expands to coloured JSON on click.

- Tables: none.
- Forms and controls: request tabs, endpoint search, collapsible groups, JSON
  editors, Send, Prettify, copy as cURL, copy response, API key show and copy,
  REST and WebSocket switch, connection controls, template select, log filter,
  clear and export, mode switch, theme toggle, profile dropdown, logout
  confirm.
- States: no tab open shows a centered empty state (logo 64 px, the heading,
  "Select an endpoint from the sidebar to get started", and an outline
  "Generate API Key" button when no key exists). Response pane empty: a large
  faint send icon, "No response yet", "Click Send to make a request"; while
  waiting, a large spinning icon. Message log empty: a faint diamond glyph,
  "No messages yet", "Send a message to see it here". Errors appear as the
  response body with a red status chip, or as toasts.
- Live data: REST mode is request and response. WebSocket mode opens a real
  browser WebSocket to the market data proxy
  (`hooks/useWebSocketTester.ts`, not read beyond a grep) and streams messages
  into the log.
- Mobile: no responsive layout. The only breakpoint rule is the shorter mode
  badge text below sm. The sidebar is a fixed 224 px, the WebSocket left
  column a fixed 450 px, and request and response always sit side by side.
  Closing the sidebar slides it off screen. A phone and a tablet design do not
  exist today and must be invented.
- Mode differences: analyzer mode turns the mode badge purple and disables the
  theme toggle, as in the navbar, but through a second copy of that logic in
  this file rather than the shared account controls.
- Hardcoded styling: about 39 palette classes in the page plus more in the
  four panel components. Method badges sky-500/20, emerald-500/20,
  purple-500/20; JSON tokens sky-400 (keys), emerald-400 (strings), orange-400
  (numbers), purple-400 (booleans), red-400 (null); Send bg-emerald-600; Send
  Message bg-sky-600; status tints emerald, red, yellow; amber-500 modified
  dot; connection badges amber, emerald, sky.
- Data viz: none. Syntax-coloured JSON and latency numbers only.

## 25. `/leverage` Leverage Configuration

- File: `pages/Leverage.tsx` (152 lines).
- Layout: Layout. Needs a broker login. The route guard in `App.tsx` sends
  every broker without leverage configuration (all but the crypto venue) to
  `/dashboard`.
- Purpose: a crypto trader sets the default leverage applied to orders.
- Heading: card title "Leverage Configuration" with a gauge icon.
- Complexity: simple.

One Card, max width 672 px: title and description; label "Default Leverage"; a
select 250 px wide (Default (Broker Setting), 1x, 2x, 3x, 5x, 10x, 20x, 50x)
with a small "Set" button beside it (primary when the value changed, secondary
otherwise, a spinner while saving); on a failed read a destructive "Retry"
button instead; a hint line.

- Tables: none.
- Forms and controls: one select, one button.
- States: loading is a centered spinner in a 400 px tall area; a failed read
  shows Retry.
- Live data: none.
- Mobile: no breakpoint classes.
- Mode differences: none.
- Hardcoded styling: none found.
- Data viz: none.

## 26. `*` Not found

- File: `pages/NotFound.tsx` (92 lines).
- Layout: none, same centered column as `/error`. No navigation, whether or
  not the visitor is signed in.
- Purpose: tells the visitor the address does not exist and offers ways out.
- Heading: "404 - Page Not Found" ("404" in the primary colour).
- Complexity: simple.

Regions: floating illustration; H1; paragraph; buttons "Back to Home"
(primary) and "Login" (outline); a "Quick Links" labelled divider; ghost
buttons Documentation, FAQ, Download.

- Tables, forms: none beyond buttons.
- States: static.
- Live data: none.
- Mobile: no breakpoint classes; button rows wrap.
- Mode differences: none.
- Hardcoded styling: none in classes; the same inline float keyframes.
- Data viz: none.

---

# Shared patterns that should become design-system components

Each entry names the pattern, where it repeats, and the file that shows it
best.

1. Marketing header with a mobile drawer. Two copies with slightly different
   link lists. Best: `pages/Home.tsx`; second copy `pages/Faq.tsx`. Footer:
   `components/layout/Footer.tsx`.
2. Centered auth card shell: logo or tinted icon tile, title, description,
   form, full-width submit whose label changes to a spinner label, footer
   links. Best: `pages/Login.tsx`. Also `pages/BrokerTOTP.tsx`,
   `pages/SamcoAuth.tsx`, `pages/ResetPassword.tsx`,
   `pages/DeviceApprove.tsx`.
3. Pitch and form split (text on one side, form card on the other, stacked on
   small screens). `pages/Login.tsx`, `pages/Setup.tsx`.
4. Password strength meter and requirement checklist. Three separate
   implementations with different levels and colours: `pages/Setup.tsx`,
   `pages/ResetPassword.tsx`, `pages/Profile.tsx` (the fullest).
5. One-time code entry. Two looks: a plain centered monospaced field
   (`pages/Login.tsx`, `pages/ResetPassword.tsx`,
   `components/auth/TwoFactorEnforcement.tsx`) and separate boxes
   (`components/ui/code-boxes.tsx`, used in `pages/DeviceApprove.tsx`).
6. Multi-step flow inside one card with no step indicator.
   `pages/ResetPassword.tsx`, `pages/DeviceApprove.tsx`, `pages/Login.tsx`.
7. Status page template: illustration, large coloured code, sentence, Alert,
   action buttons, labelled divider, quick links. `pages/ServerError.tsx`,
   `pages/RateLimited.tsx`, `pages/NotFound.tsx` (three near copies, each with
   its own inline keyframes).
8. Labelled divider (a rule with a word in the middle): "OR" in
   `pages/ResetPassword.tsx`, "Quick Links" in `pages/NotFound.tsx`, "F&O
   Filters" in `pages/Token.tsx`.
9. Page header: icon, title, subtitle, actions on the right that drop below
   the title on small screens. Best: `pages/MasterContract.tsx`. Also
   `pages/ConnectedDevices.tsx`, `pages/BrokerSelect.tsx`,
   `pages/Platforms.tsx`, `pages/Profile.tsx` (with a back arrow). A centered
   variant without actions: `pages/Token.tsx`, `pages/TradingView.tsx`,
   `pages/GoCharting.tsx`, `pages/Download.tsx`. `pages/ApiKey.tsx` has no
   page header at all.
10. Status badges with fixed meanings, today styled ad hoc: broker Active,
    Configured, Not Configured (`pages/BrokerSelect.tsx`,
    `pages/BrokerConfig.tsx`, `pages/Profile.tsx`); Running, All OK, Issues
    Found (`pages/Profile.tsx`); healthy, degraded, Ready Yes or No
    (`pages/MasterContract.tsx`); New (`pages/ConnectedDevices.tsx`); version
    and licence (`pages/Download.tsx`); Live and Analyze
    (`components/layout/AccountControls.tsx`, `pages/Playground.tsx`);
    connection state with a dot (`components/playground/ConnectionPanel.tsx`).
11. Entity card grid, 1, 2, 3 columns: broker cards with one primary action
    (`pages/BrokerSelect.tsx`, best), platform link cards
    (`pages/Platforms.tsx`), feature cards (`pages/Home.tsx`), help cards
    (`pages/Faq.tsx`).
12. Icon tile (a rounded square with a tinted or solid fill and one icon).
    `pages/Home.tsx`, `pages/Platforms.tsx`, `pages/ApiKey.tsx`,
    `pages/BrokerTOTP.tsx`, `pages/Profile.tsx` Theme tab.
13. Label and value rows inside a card. Best: `pages/MasterContract.tsx`. Also
    `pages/SamcoAuth.tsx` (static IP box), `pages/Profile.tsx` (Current
    Configuration, Server Status).
14. Stat tile (muted box, small label, big number). `pages/Search.tsx`
    ("Found"), `pages/MasterContract.tsx` (exchange tiles),
    `pages/Profile.tsx` (server status tiles).
15. Copyable value bar: muted bar with monospaced text and copy, sometimes
    show or hide. Best: `pages/ApiKey.tsx`. Also `pages/TradingView.tsx`,
    `pages/GoCharting.tsx`, `pages/Profile.tsx` (TOTP secret),
    `pages/Playground.tsx` (sidebar key bar).
16. Symbol autocomplete dropdown. Three copies: `pages/Token.tsx` (richest
    row), `pages/TradingView.tsx`, `pages/GoCharting.tsx`.
17. Webhook builder: form on the left, generated JSON on the right, help card
    under it. `pages/TradingView.tsx`, `pages/GoCharting.tsx` (near copy).
18. Data table with selection, sortable headers, in-cell copy, toolbar and
    pagination. Only `pages/Search.tsx` in this scope. Simple table:
    `pages/Download.tsx`.
19. Settings switch row: label, description, switch on the right. Best:
    `pages/Profile.tsx` Alerts tab. Also
    `components/auth/TwoFactorEnforcement.tsx`,
    `components/playground/ConnectionPanel.tsx`.
20. Two-state segmented control, built three ways: `pages/ApiKey.tsx` (Auto,
    Semi-Auto, coloured), `pages/Playground.tsx` (REST API, WebSocket),
    `pages/TradingView.tsx` (Tabs used as a mode switch).
21. Tabs: seven-way settings tabs that fall back to icons
    (`pages/Profile.tsx`), three-way operating system tabs
    (`pages/Download.tsx`), compact pane tabs (`pages/Playground.tsx`).
22. Choice card (a large selectable button with an icon, title, description
    and a selected state). `pages/Profile.tsx` Theme Mode,
    `pages/ResetPassword.tsx` verification method.
23. Inline Alert banner in four tones (info, warning, destructive, success).
    Success has no variant in `components/ui/alert.tsx`, so pages build it by
    hand with green classes (`pages/ResetPassword.tsx`, `pages/ApiKey.tsx`,
    `pages/Profile.tsx`). Used on every page in this scope.
24. Confirm dialog, sometimes with a bordered checkbox block.
    `components/auth/LogoutConfirmDialog.tsx`,
    `components/auth/BrokerSwitchConfirm.tsx`, `pages/ApiKey.tsx`,
    `pages/ConnectedDevices.tsx` (best example of the checkbox block),
    `pages/BrokerConfig.tsx`, `pages/Profile.tsx`.
25. List row card: bordered row with a leading icon, title, badges, muted
    detail lines and a trailing action. `pages/ConnectedDevices.tsx` (best),
    `pages/Profile.tsx` permission rows (with a status tint),
    `components/playground/MessageLog.tsx`.
26. Chips and pills: integration pills and tag chips (`pages/Home.tsx`),
    removable history and exchange chips (`pages/Token.tsx`), requirement
    pills (`pages/Profile.tsx`), code chips inside help text
    (`pages/Token.tsx`).
27. Checklist with ticks. `pages/Setup.tsx`, `pages/ResetPassword.tsx`,
    `pages/ApiKey.tsx` (Features).
28. Help or explainer card at the end of a page. `pages/Profile.tsx`
    ("Understanding ..." cards), `pages/TradingView.tsx` ("Need Help?"),
    `pages/Token.tsx` ("Search Tips"), `pages/Platforms.tsx` ("Getting
    Started").
29. Loading indicators, three kinds used without a rule: a CSS border spinner
    (`pages/Login.tsx`, `pages/Search.tsx`, `pages/ApiKey.tsx`,
    `pages/Profile.tsx`, `components/auth/AuthSync.tsx`), the Loader2 icon
    (`pages/BrokerSelect.tsx`, `pages/BrokerConfig.tsx`, `pages/Leverage.tsx`,
    `components/ui/page-loader.tsx`), and Skeleton blocks
    (`pages/MasterContract.tsx` only).
30. Empty states, each written by hand: `pages/Playground.tsx` (three of
    them), `pages/Token.tsx` dropdown, `pages/Search.tsx` table row,
    `pages/ConnectedDevices.tsx`, `pages/BrokerSelect.tsx`. A shared
    `components/ui/empty-state.tsx` exists but none of these pages was seen
    importing it.
31. Account controls cluster (mode badge, mode switch, theme toggle, profile
    dropdown). The shared one is `components/layout/AccountControls.tsx`;
    `pages/Playground.tsx` carries a second hand-written copy.
32. Method badge and syntax-coloured JSON with a line gutter (developer tool
    look). `pages/Playground.tsx`, `components/playground/MessageLog.tsx`,
    `components/ui/json-editor.tsx`.
33. Semantic colours used outside tokens: green for success and active,
    yellow and amber for warning and changed, red for error, blue for info and
    in-progress, purple for analyzer mode. There are no success, warning or
    info tokens today, so every page reaches for raw palette classes. Worst
    cases: `pages/Profile.tsx` (about 67), `pages/Playground.tsx` (about 39),
    `pages/Home.tsx` (about 28).

---

# Notes and limits

- Pre-login or pre-app pages with no app navigation: `/`, `/faq`, `/setup`,
  `/login`, `/reset-password`, `/download`, `/error`, `/rate-limited`,
  `/device`, `/broker`, `/broker/config`, `/broker/:broker/totp`,
  `/broker/samco/auth`, `/:broker/auth`, `*`. Of these, `/device`, `/broker`,
  `/broker/config` and the broker login forms need the OpenAlgo sign-in but
  still have no navbar.
- `/download`, the three status pages and `/reset-password` have no header
  and no footer at all.
- Only `/` and `/faq` offer a theme toggle before sign-in.
- `/profile` and `/devices` open inside the app shell before a broker login.
- `/playground` is the one full-screen tool in this scope and has no phone or
  tablet layout.
- None of these 26 pages subscribes to Socket.IO. Timers: `/master-contract`
  polls every 2 seconds while downloading; `/rate-limited` counts down each
  second. `/playground` in WebSocket mode opens a plain WebSocket to the
  market data proxy.
- No page in this scope draws a chart or a canvas. Progress bars and the QR
  image are the only graphics, plus `/images/yoga.png` on the status pages.
- Browser tab titles come from `hooks/usePageTitle.ts`. `/error`,
  `/rate-limited`, `/device`, `/devices`, the broker login forms and the
  not-found page have no entry there and show just "OpenAlgo".
- Not read, or read only by grep: `stores/*` (themeStore by grep),
  `hooks/useWebSocketTester.ts` (one grep), `hooks/useSupportedExchanges.ts`
  (first 80 lines), `components/layout/UpdateBadge.tsx` (the popover part
  only), `components/ui/*` primitives other than `alert.tsx`,
  `code-boxes.tsx`, `page-loader.tsx` and the first 40 lines of
  `json-editor.tsx`, `components/playground/MessageComposer.tsx` lines 60 to
  280 (the template data), `components/playground/MessageLog.tsx` lines 1 to
  100 except by grep, `lib/deviceReturn.ts`, `api/*`, and all test files.
- Nothing was rendered. Mobile behaviour is inferred from Tailwind breakpoint
  classes; where a file has none, that is stated rather than guessed.
