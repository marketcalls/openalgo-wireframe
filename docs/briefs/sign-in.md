# Brief: Sign-in, broker connect and system pages

For the designer who draws this family in Paper (desktop boards exist; tablet and phone come next). Written 17 Dec 2026 from the source, the recon, the registry and the trader docs. Read `DESIGN-SPEC.md` and `WORDS-BY-MARKET.md` first; this brief does not repeat them.

Routes: `/setup`, `/login`, `/reset-password`, `/device`, `/broker`, `/broker/config`, `/broker/:broker/totp` (also served at `/:broker/auth`, same component), `/broker/samco/auth`, `/error`, `/rate-limited`, `*`.

Source root for every `file:line` below: `openalgo/frontend/src/` unless the path starts with `blueprints/`, `utils/` or `broker/` (those are under `openalgo/`). Recon: `recon/pages-public-account.md` sections 3 to 14 and 26, `recon/shell-and-routes.md` rows 3 to 14 and 120, `recon/behaviour-contracts.md` 3.7 and 6.2. Drawn desktop: `registry/pages-sign-in.json` (page Pa7).

---

## 0. What holds for the whole family

**No app shell.** None of these routes renders `Layout` (App.tsx:183-202). There is no rail, no top bar, no status strip, no mode plate, no mode switch, no theme toggle and no avatar on any of them today, and none is added. The registry's `SignInFrame` (Ca5B) is the family frame: Analyzer tape, a 48 band with the brand mark placeholder and wordmark, then either a split body (plate on canvas, panel on surface) or a page body.

**Three looks are real here.** The pages render in the look the browser last had: `themeStore` persists `appMode` "for visual continuity across logout" and re-applies the `analyzer` class on load (stores/themeStore.ts:182-199). So a signed-out trader whose server is in Analyze mode sees the Analyzer look on /login. Draw every board in Live dark, Live light and Analyzer; Analyzer shows only by its ground, dashed hairlines and draft tape (there is no plate to show).

**Browser tab titles** (hooks/usePageTitle.ts:7-12, 103-111): "Setup | OpenAlgo", "Login | OpenAlgo", "Reset Password | OpenAlgo", "Select Broker | OpenAlgo", "Broker Configuration | OpenAlgo". `/device`, `/error`, `/rate-limited`, the broker login form, Samco and 404 have no entry and show plain "OpenAlgo".

**Toasts** come from one Toaster (app/providers.tsx:28-34: position, count and duration from the trader's alert settings, rich colours, close button). Draw them with `Toast` (Ca13) and the exact message. The family's toasts: "Account created successfully" (pages/Setup.tsx:132), "Login successful" (pages/Login.tsx:152 and 205, category `system`, so a trader can switch it off), "Password reset successfully!" (pages/ResetPassword.tsx:256), "Signed out" (components/auth/BrokerAuthSignOut.tsx:41), "Authentication successful" (pages/BrokerTOTP.tsx:437), "Connected to Samco" (pages/SamcoAuth.tsx:68), and one error toast "Failed to logout. Please try again." (pages/ServerError.tsx:28).

**Shared dialogs** (both used on `/broker`; Confirm Logout also on the broker login form, the switch confirm also on `/broker/config`):

- Confirm Logout (components/auth/LogoutConfirmDialog.tsx:20-51), opened by "Sign out" (components/auth/BrokerAuthSignOut.tsx:62-70; label "Sign out", busy "Signing out...", log-out icon at 12px). Title "Confirm Logout". Body: "Are you sure you want to logout? Once logged out:" then a list: "All automated orders and running strategies will stop working." / "External signals from TradingView, ChartInk, or any other source will not be processed." / "Open positions will remain as-is but will not be managed automatically." / "All devices connected to this account will be logged out immediately." (this last item is in the destructive colour, medium weight). Buttons "Cancel" and "Yes, Logout" (destructive fill).
- Switch confirm (components/auth/BrokerSwitchConfirm.tsx:46-82). Title "End your {from} session?" with a warning triangle in the warning colour. Paragraph 1: "Signing in to {to} ends your {from} session. Open positions and orders stay with {from}." (or, for new keys, "Saving new keys for {from} ends your {from} session. Open positions and orders stay with {from}."). Paragraph 2: "OpenAlgo stops placing stop-loss and target exits for {from}, and your trading platforms and API clients can no longer trade through it. Close or protect open positions at {from} first if you need to." followed by either "Your {from} session ends only when the sign-in to {to} completes; if it does not, {from} stays connected. Your {from} keys stay saved, so switching back needs only a login." or, for new keys, "Log in to {from} again to use the new keys." Buttons "Cancel" and "Log in to {to}" (or "End session and save").

**Responsive today.** Tailwind breakpoints sm 640, md 768, lg 1024. Every page is a centred column capped between 448 and 1152 px; only Setup, Login, Select Broker and the device code boxes have breakpoint rules (details per route).

**Frame metrics for v3** (extend what `SignInFrame` draws; numbers from the spec scale):

| | Desktop 1440 x 900 | Tablet 1024 x 768 | Tablet portrait 768 x 1024 | Phone 390 x 844 |
| --- | --- | --- | --- | --- |
| Band | 48, brand mark + wordmark, `end` slot right | 48 | 48 | 48 (under `PhoneStatusBar` Ca55 if the other phone page boards use it) |
| Split body | plate flex (880) on canvas, padding 64; panel 560 on surface, left hairline, padding 48 (content 464) | plate flex (464), padding 32; panel 560, padding 32 (content 496) | stacked, one column, content 560 wide, left aligned (not centred), padding 32 | stacked, padding 16, content 358 |
| Plate heading | Display 48/52 | Title large 30/36 | Title large 30/36 | Title 24/32 |
| Controls | 36 high on calm forms | 36 | 44 | 44, full-width buttons |
| Panel top | first field on the plate heading's top line, never vertically centred | same | n/a | n/a |

Stacking order when the body stacks (portrait tablet and phone): **plate head first** (title, one-line lead), **then the panel** (the work), **then the rest of the plate** (context alerts, links). The one exception is `/login`, whose panel carries its own title ("Welcome Back"), so the panel goes first and the whole plate follows, exactly as the source orders it on small screens (pages/Login.tsx:234, 383). Today `SignInFrame` stacks the whole panel above the whole plate; that drops the page title below the form on every page except Login. It needs a plate-head slot (or a `plateHead` / `plateRest` split) before tablet and phone are drawn.

**Words.** Keep every string exactly. Spec 0.4 bans em and en dashes in copy; the source strings here use hyphens and ASCII "..." only, so nothing needs rewording. "Admin → Device sign-in" keeps its arrow (components/devices/SignInOff.tsx:16; `pages/ConnectedDevices.test.tsx` pins it on a sibling page).

---

## 1. `/setup` Initial setup (pages/Setup.tsx, 316 lines)

### 1.1 Who and why
The owner of a fresh install, once. Login sends the browser here when `/auth/check-setup` reports `needs_setup` (pages/Login.tsx:45-53); the docs say every install guide "ends with OpenAlgo running and ready for you to create your account" (openalgo-docs/getting-started/README.md:7). They create the single administrator account, then sign in.

### 1.2 Priority
- 1440 x 900: everything. Heading, lead and the First Time Setup alert on the plate; all four fields, strength bar and label, match line, the five rules and "Create Account" in the panel, all above the fold.
- 1024 x 768: all four fields and "Create Account" above the fold; the rules box sits between them and must fit (about 650 of panel height). If it does not, tighten the rule rows to 24 before moving anything.
- 390 x 844: heading and a one-line lead, then Username, Email, Password with strength, Confirm Password. The rules box and "Create Account" may fall just below the fold; the button is disabled until every rule is met, so the trader scrolls through the rules anyway. The First Time Setup alert goes under the form.
- Nothing sits behind a tab or disclosure.

### 1.3 Inventory
- Frame: pages/Setup.tsx:158-160 (`min-h-screen`, `container max-w-6xl`, `grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16`).
- Heading: "Initial " + "Setup" (the second word in the primary colour), :164-166.
- Lead: "Welcome to OpenAlgo! Create your administrator account to get started with algorithmic trading. This account will have full access to manage the platform." :167-170.
- Info alert, :173-181: bold line "First Time Setup", then "This form will create the initial administrator account. After signing in, open your Profile and scan the TOTP QR code there to enable two-factor authentication and TOTP-based password resets."
- Form card, :186-187 (padding 24, 32 from lg). Fields, all required, empty by default, disabled while sending:
  - "Username", text, placeholder "Choose a username", autocomplete username, :191-202.
  - "Email", email, placeholder "Enter your email", :207-217.
  - "Password", password, placeholder "Choose a password", autocomplete new-password, :222-233. Under it a progress bar (value = strength score 0 to 100, :235) and a label, :236-240: "Strong" (score 80+, green), "Medium" (50+, yellow), "Weak" (above 0, red), nothing when empty (:89-94). Score rules :22-32: 20 for 8+ characters, +10 at 12, +10 at 16, +15 each for uppercase, lowercase, digit, one of `!@#$%^&*`.
  - "Confirm Password", password, placeholder "Confirm your password", :245-256. Once typed, a line "Passwords match" (green) or "Passwords do not match" (red), :257-266.
- Rules box (muted ground), :270-286, each row a check that shows only when met, row text green when met: "Minimum 8 characters", "At least 1 uppercase letter (A-Z)", "At least 1 lowercase letter (a-z)", "At least 1 number (0-9)", "At least 1 special character (!@#$%^&*)".
- Error alert (destructive), :288-292: "Setup failed. Please try again." (:148) or "Setup failed. Please check your connection and try again." (:151).
- Button, full width, :295-307: check icon + "Create Account"; busy: spinner + "Creating Account...". Disabled until every rule is met, the passwords match and all four fields are filled (:84-87).
- On success: toast "Account created successfully", a sign-out call, then `/login` (:131-146).
- Tables, tabs, filters, dialogs: none. Live: the meter, rules and match line follow each keystroke; no server data.

### 1.4 Markets
No market branch (grep of the file for crypto, broker_type, currency: nothing). No crypto variant.

### 1.5 Today's layout and what is wrong
Two columns from lg (text left, card right), one column below with the text first. Centred 1152 container, so at 1440 a band of empty background frames everything; the pitch text is 36 to 48 px and pushes the form below the fold on phones (text, then alert, then card). Colour is spent on a word of the heading. The strength meter, the match line and the rule list are three separate colour signals for one question.

### 1.6 v3 layout
- Desktop: `SignInFrame` (Ca5B) split. Plate: heading (Display, second word emphasised by text over text2 as drawn, no hue), lead (Body large, text2), `InlineAlert` (Ca14, tone info, title "First Time Setup"). Panel: `Field` (Ca1O, calm labels) with `Input` (Ca1E, 36) for each field; `Progress` (Ca11) under Password with the strength label as a 12 caption; the match line as a 12 caption (profit or loss text, the one place colour carries a yes/no); `PasswordRequirements` (Ca5D, family component); `InlineAlert` tone loss for the error; `Button` (CaS) primary, stretch, 36, icon check, the one primary. Reason: the form is the only task, so it gets the surface and the fixed left edge of the panel; the plate carries the context that is read once.
- Tablet 1024: same split with tablet metrics.
- Phone: plate head (heading, lead), panel (fields at 44, button 44 full width), then the First Time Setup alert.
- Local drawing: none beyond the family components.

### 1.7 Sample data
Username `trader`; Email `trader@example.com`. Typing state: password shown as 10 bullets, meeting 4 rules (no special character), score 65, label "Medium"; Confirm empty. Complete state: 13 bullets, all five rules met, "Strong", "Passwords match". Error state: "Setup failed. Please try again."

---

## 2. `/login` Sign in (pages/Login.tsx, 429 lines)

Changed on 19 Dec 2026 by owner decisions 106 and 109 (see `recon/owner-decisions.md`): Sign in is now main's layout, the welcome and the form card side by side with no top band, and every page in this family ends with the footer the home page ends with.

### 2.1 Who and why
The trader, every trading day: the OpenAlgo sign-in ends on every device at the daily rollover (03:00 IST by default, openalgo-docs/connect-brokers/broker-configuration.md "Sessions and Reconnection"), and a phone approving a device is sent here and brought back to `/device` (pages/Login.tsx:153-155, lib/deviceReturn). They type username and password, then the six-digit authenticator code when two-factor is on.

### 2.2 Priority
- 1440 x 900 and 1024 x 768: Username, Password, "Forgot password?", "Sign in" in the panel, top aligned; the plate with the welcome text, the First Time User? alert and the two links beside it.
- 390 x 844: the panel ("Welcome Back", both fields, Sign in) fills the first screen; the welcome text, alert, GitHub and Discord sit below.
- Two-factor step: the alert, "Authentication code", "Back" and "Verify code" above the fold everywhere.

### 2.3 Inventory
- Checking state (page load runs `/auth/check-setup` and `/auth/session-status`, then may redirect to `/setup`, `/dashboard` or `/broker`, :38-89): the whole page is one 32 px spinner, :221-227.
- Frame: :230-232 (`container max-w-6xl`, `flex flex-col lg:flex-row`, gap 32 / 64).
- Card, :234 (`max-w-md`, first on small screens, right from lg, large shadow): logo `/logo.png` 80 px, alt "OpenAlgo", :236-238; title "Welcome Back", :239; description "Sign in to your OpenAlgo account", :240.
- Password step, :244-317:
  - "Username", text, placeholder "Enter your username", required, autocomplete username, :246-256.
  - "Password", password (text when shown), placeholder "Enter your password", required, :260-272; eye button inside the field, aria "Show password" / "Hide password", eye or eye-off icon, :273-286.
  - "Forgot password?" link to `/reset-password`, right aligned under the field, :288-295.
  - Error alert (destructive), :298-302. Messages: "Failed to initialize login. Please refresh the page." (:103), "Please complete initial setup first." (:128), "Login failed. Please try again." (:131, :140 fallback, :158), or the server's sentence: "Invalid credentials" (blueprints/auth.py:620), "Too many login attempts. Please wait a minute and try again." (blueprints/auth.py:149), "Login session expired. Please sign in again." (blueprints/auth.py:661, after an expired two-factor step, :190-196).
  - Button, full width: log-in icon + "Sign in"; busy spinner + "Signing in...", :304-316.
- Two-factor step, :319-377:
  - Alert with shield-check icon: title "Two-factor authentication", text "Enter the 6-digit code from your authenticator app to complete sign-in.", :320-326.
  - "Authentication code", numeric, 6 digits only, placeholder "123456", autofocus, mono, centred, wide tracking, :329-343.
  - Error alert, :346-350: "Invalid TOTP code." (:199 and blueprints/auth.py:690), "Failed to verify TOTP. Please refresh the page." (:172), "Failed to verify TOTP. Please try again." (:208).
  - Buttons: "Back" (outline, arrow-left), "Verify code" (fills the rest, disabled until 6 digits; busy "Verifying..."), :352-376.
- Welcome column, :383-424 (`max-w-xl`, centred text below lg): H1 "Welcome to " + "OpenAlgo" (primary colour), :384-386; lead "Sign in to your account to access your trading dashboard and manage your algorithmic trading strategies.", :387-390; alert with info icon, title "First Time User?", text "Contact your administrator to set up your account.", :392-398; outline link buttons "GitHub" (github icon, github.com/marketcalls/openalgo, new tab) and "Discord" (message-circle icon, openalgo.in/discord, new tab), :400-423.
- Toast on success: "Login successful" (:152, :205). Then `/device` if a device code is waiting, else the server's redirect, else `/broker` (:155).
- Tables, tabs, filters, dialogs: none. Live: none.

### 2.4 Markets
No market branch. No crypto variant.

### 2.5 Today's layout and what is wrong
A 448 card floating on a page background with a large shadow, the welcome column in a 576 column beside it, all inside 1152. On a phone the card comes first (good), but its 80 px logo and centred title push the button down. The page's real brand moment (logo) and its context (welcome, First Time User?) compete with the form for attention.

### 2.6 v3 layout
- Desktop and tablet 1024: `SignInFrame` split. Plate: "Welcome to OpenAlgo" (Display), lead, `InlineAlert` (tone info, "First Time User?"), two `Button` outline (GitHub, Discord). Panel: "Welcome Back" (Title 24) and the description (text2), then `Field` + `Input` 36 for Username and Password, the eye as a 36 `IconButton` (Ca1D, ghost) laid over the Password input's right end (Input has no trailing slot, as the drawn board does), "Forgot password?" as a text link, `InlineAlert` loss for errors, `Button` primary stretch "Sign in" (the one primary). Two-factor step: `InlineAlert` info with title, `CodeEntry` (Ca5F, `kind: 'field'`, 44, mono, centred), `Button` outline "Back" + `Button` primary "Verify code" filling the row.
- The 80 px logo is replaced by the band's mark (drawn so; owner to confirm, see section 12).
- Phone: panel first (it has its own title), plate after. All controls 44.
- Local drawing: the GitHub, log-in and message-circle glyphs are not in the curated Icon set; draw them as local SVG from `icons/lucide-all-icon-nodes.json` at the Icon stroke, as the public-site family did (registry/pages-public-site.json notes), rather than dropping them.

### 2.7 Sample data
Username `trader`, password 10 bullets. Error board: "Invalid credentials". Two-factor board: code `482193`. Expired board: back on the password step with "Login session expired. Please sign in again.".

---

## 3. `/reset-password` Reset password (pages/ResetPassword.tsx, 523 lines)

### 3.1 Who and why
The owner who cannot sign in. They prove who they are with their authenticator code or an email link (email needs SMTP set up), then set a new password; a successful reset signs out every device, phone and TV apps included (openalgo-docs/getting-started/forgot-password.md). They arrive from "Forgot password?" or from the link in the reset email (`?token=&email=&verified=true`, :86-91).

### 3.2 Priority
- Every size: the current step's field or choice and its button above the fold, with the error or success alert above it. "OR" and "Back to Login" can sit lower.
- Password step at 390 x 844: New Password with strength, Confirm New Password and the match line above the fold; the rules box and "Reset Password" just below is acceptable (button disabled until rules met).

### 3.3 Inventory
- Frame: one card, `max-w-lg` (512), page `min-h-[calc(100vh-8rem)]`, padding 16, no breakpoints, :271-273. Title "Reset Password", :275.
- Always on top of the card body: error alert (destructive, circle-alert icon), :278-283; success alert (green border, green ground, check-circle), :285-292, text "Password reset successfully! Redirecting to login..." (:255), then a full page load to `/login` after 2 s (:257-259) and toast "Password reset successfully!" (:256).
- Link errors from the email (`?error=`), :76-82: "Invalid reset link. Please request a new one.", "This reset link has expired. Please request a new one.", "Your session has expired. Please start the reset process again.", "An error occurred. Please try again.", fallback "An error occurred."
- Step `email`, :295-316: "Email Address", email, placeholder "Enter your email", required, autofocus; hint "Enter the email address associated with your account"; button "Continue" (busy "Processing..."). Errors: server message or "Email not found" (:152), "Failed to process request" (:155). Note: the server answers success for any email so as not to reveal accounts (blueprints/auth.py:867-875), so "Email not found" does not appear for an unknown address.
- Step `method`, :319-367: heading "Choose Verification Method", sub "How would you like to verify your identity?"; two full-width option rows, each a round icon tile, title, description and chevron-right: "Authenticator App (TOTP)" / "Use your authenticator app to generate a verification code" (shield on a primary tile) and "Email Reset Link" / "Receive a password reset link via email" (mail on a secondary tile). Errors: "Failed to select method" (:186), "Failed to process request" (:189), or the server's "Email reset is not available. Please use TOTP authentication." (blueprints/auth.py:906) or "This account requires TOTP for password reset. Please choose 'Authenticator app' instead." (blueprints/auth.py:893-894).
- Step `totp`, :371-399: "TOTP Code", numeric, 6 digits, placeholder "000000", centred 24 px, autofocus; hint "Enter the 6-digit code from your authenticator app"; button "Verify Code" (busy "Verifying...", disabled until 6 digits). Errors: server "Invalid TOTP code. Please try again." (blueprints/auth.py:971), fallback "Invalid TOTP code" (:218), "Failed to verify code" (:221).
- Step `email_sent`, :403-434: round green tile with mail icon; heading "Check Your Email"; "We've sent a password reset link to **{email}**. Click the link in the email to continue resetting your password."; info alert: bold "Didn't receive the email?" and a list "Check your spam/junk folder", "Make sure {email} is correct", "The link expires in 1 hour"; buttons "Try Different Method" (outline, small) and "Back to Login" (default, small).
- Step `password`, :438-497: "New Password" (placeholder "Enter new password", autofocus) with progress bar and label Strong / Medium / Weak (same scoring as Setup, :106-114, :123-128); "Confirm New Password" (placeholder "Confirm new password") with "Passwords match" / "Passwords do not match"; the same five rules box; button lock icon + "Reset Password" (busy "Resetting...", disabled until rules met and passwords match). Errors: server "Invalid or expired reset token." (blueprints/auth.py:991), fallback "Failed to reset password" (:261, :264).
- Always at the bottom: a divider labelled "OR" (uppercase micro), then link "Back to Login" with arrow-left, :500-517.
- No step indicator. Tables, tabs, filters, dialogs: none. Live: meter and match line as typed.

### 3.4 Markets
No market branch. No crypto variant.

### 3.5 Today's layout and what is wrong
A 512 card in the middle of an empty page, no heading context, no breakpoints. Five steps share one card with no sign of where the trader is. The success state is a green alert that colours a whole box.

### 3.6 v3 layout
- Desktop and tablet 1024: `SignInFrame` split. Plate: "Reset Password" (Display) and nothing invented beside it (no step list: the source has none). Panel: alerts at top (`InlineAlert` loss or profit), then the step. Email: `Field` + `Input`, `Button` primary "Continue". Method: two option rows drawn locally (44+ rows on raised, 1px line, round 40 icon tile in raised, title 14/500, description 12 text2, chevron), because no library row takes a two-line label with a leading tile; neither row is a primary button. TOTP: `CodeEntry` (Ca5F, field). Email sent: a 48 round mark (profit soft ground, profit mail glyph), heading, sentence, the tips box drawn locally (InlineAlert cannot hold a list), `Button` outline "Try Different Method" and `Button` primary "Back to Login". Password: as Setup, `Button` primary "Reset Password" with lock icon. Divider "OR" as a micro label on a hairline, then the "Back to Login" link.
- Phone: plate head ("Reset Password") then the panel.

### 3.7 Sample data
Email `trader@example.com`. TOTP `731406`. Error board: on the method step, "Email reset is not available. Please use TOTP authentication." (a sentence the server really sends). Link-expired board: "This reset link has expired. Please request a new one." on the email step.

---

## 4. `/device` Sign in a device (pages/DeviceApprove.tsx, 669 lines)

### 4.1 Who and why
The trader, usually on the phone that just opened a link from OpenAlgo Mobile or after scanning a TV's QR code (openalgo-docs/new-features/device-sign-in/README.md, approve-a-device.md). They check which app asked and from where, tick what the device may do, confirm the password if asked, and press Approve or Deny. It needs the OpenAlgo sign-in, not a broker login; a signed-out browser goes to `/login` and comes back (:131-140).

### 4.2 Priority
- 1440 x 900: request facts, the different-network alert, the code (shown or typed), all permission rows, and Approve / Deny above the fold; when the password confirm box shows, it must still fit (see 4.6).
- 1024 x 768: the same; the permission descriptions may be the first thing to shorten (12/16).
- 390 x 844: title, the three fact lines, the different-network alert (when present) and the code are the first screen. Approve and Deny must stay reachable without hunting: see the sticky bar proposal in 4.6.
- Nothing behind a disclosure: every line here is a safety check.

### 4.3 Inventory
- Shell: one card `max-w-lg`, top aligned on a phone, centred from sm, padding 16 / 32, large shadow, :115-121.
- Loading: spinner in the card, screen-reader "Loading", :211-220.
- Notice and unavailable, :222-248: title (smartphone icon) "Sign in a device"; one alert, destructive for errors. Texts: "This code has expired or was already used. Start the sign-in again on your device." (:52), "This OpenAlgo keeps your sign-in only over https, so this page cannot sign you in at this address. Open OpenAlgo at its https domain address, and sign the device in with that address too." (:55-56), "That did not work. Try again in a moment." (:57), server sentences (blueprints/devices.py:55-86); unavailable (components/devices/SignInOff.tsx:21-37): "Device sign-in is turned off on this server. An admin can turn it on in Admin → Device sign-in.", "Device sign-in is not ready on this server. Admin → Device sign-in says why.", "Device sign-in is not available on this server." (the "Admin → Device sign-in" part is a link to `/admin/device-sign-in`).
- Enter code, :289-339: title "Sign in a device"; label "Code shown on your device"; eight code boxes in two groups of four with a drawn dash (components/ui/code-boxes.tsx:70-106; boxes 44 high, 48 from sm, mono 18 / 20, active box ringed); error alert; button "Continue" full width, disabled until 8 valid characters.
- Request, :510-668:
  - Title (smartphone icon) "Sign in a device?" (an h1), :512-517.
  - Facts, :519-535: "This request says it is {client}, and the device calls itself '{name}'."; same network: "Requested {ago} from {ip}, {network}, the same network as this browser." else "Requested {ago}."; "The device used {host}." or "The device used an address this server does not recognise." (ago: "N seconds ago", "1 minute ago", "N minutes ago", :105-109; network: "your local network", "the internet", "a network this server cannot place", api/devices.ts:292-296).
  - Different network: destructive alert with shield-alert icon: "This request came from a different network than this browser ({ip}, {network}). If you did not start it yourself on a device in front of you, press Deny.", :537-544.
  - Same network: muted box with the code in mono 30 semibold wide tracking and "Check that your device shows this code.", :546-551.
  - Different network, code from the link: label "Type the code your device shows" and the eight boxes, :553-560.
  - Fieldset "What this device may do", :562-584: one checkbox row per permission the device asked for that the server grants now, label plus description (utils/device_auth/scopes.py:52-93): "Market data" / "Quotes, depth, history, option chains and Greeks, symbol search, expiries, holidays and timings, research tools, and the live market feed." (ticked); "Account" / "Orders, trades, positions, holdings, funds, margin, analyzer status, strategy runs, and live order updates." (ticked); "Trading" / "Place, modify and cancel orders, close positions, GTT orders, and start, stop and close strategies." (never ticked for the trader, :373-374; absent when trading from devices is off, scopes.py:106-113); "Charts" / "Reading your chart layouts, indicators and their settings, drawings, OpenScript studies and watchlists. Custom JavaScript indicators stay on the web." (ticked). OpenAlgo Mobile asks for all four, OpenAlgo TV for Market data, Account, Charts (utils/device_auth/clients.py:34-43). With none ticked: "Tick at least one permission." in the destructive colour, :581-583.
  - No API key: warning alert "Create your API key on the API Key page first. Your devices use it on the server and never see it." ("API Key page" links to `/apikey`), :586-595.
  - Locked: destructive alert "Device approvals are locked for 15 minutes after five wrong passwords. Try again later.", :598-602.
  - Password not recent (and not locked): bordered box, :604-645: "Confirm your password to approve"; "Password" (password, autocomplete current-password); when two-factor is on, "Authenticator code" with six boxes (:618-635); error alert; button "Confirm password" (secondary, disabled while busy or empty). Server refusals: "That password is not right. Try again.", "That password or authenticator code is not right. Try again.", "Enter the 6-digit code from your authenticator app as well." (blueprints/devices.py:74-75, 88).
  - Error alert, :647-651 (for example "That code does not match the one on your device. Check the device and type it again.", "Confirm your password to approve.", blueprints/devices.py:57, 64-66).
  - Caution, :653-656: "Only approve a sign-in you started yourself, just now. Never approve a code someone sent you."
  - Buttons, equal width, :658-665: "Approve" (primary; disabled unless a permission is ticked, the password is recent, not locked, an API key exists, and the typed code is complete when needed, :409-415) and "Deny" (outline).
- Done and denied, :250-266: a 40 px check (green) or cross (muted), the sentence "Done. Go back to your device; it signs in within a few seconds." or "Denied. That device cannot sign in with this code." (blueprints/devices.py:108-109), and an outline link button "Connected devices" to `/devices`. Three wrong typed codes deny the request: "That code did not match three times, so this sign-in was denied. Start the sign-in again on your device." (blueprints/devices.py:67-70), shown as a notice.
- Tables, tabs, filters: none. Live: none (request and response only).

### 4.4 Markets
No market branch. A device is linked to the OpenAlgo account, not to the broker (approve-a-device.md section 2). No crypto variant.

### 4.5 Today's layout and what is wrong
A 512 card, phone first, with a long single column: facts, alert, code, four permissions with descriptions, password box, caution, then the buttons at the very end. On a 390 phone with the password box showing, Approve and Deny sit about two screens down, so the trader reads the warning, scrolls through everything and may lose the warning from view while deciding. Grey paragraphs carry the key facts (who, where, which host) at the same weight as boilerplate.

### 4.6 v3 layout
- Desktop and tablet 1024: `SignInFrame` split. Plate: "Sign in a device?" (Display) with a 20 smartphone glyph before it, the three fact lines (Body large, text then text2; the client and device name in text), the different-network `InlineAlert` (tone loss, shield-alert) directly under them, and the caution sentence. Panel: the shown code (local box: raised, mono 30/36 500, letter spacing 0.12em, caption under it) or `CodeEntry` (Ca5F, boxes, length 8, group 4); "What this device may do" as a micro label and one row per permission (library `Checkbox` Ca1L plus local label 14/500 and description 12/16 text2, because Checkbox's label cannot carry a description); the API-key `InlineAlert` (warning, with the link), the locked `InlineAlert` (loss); the password box (local frame, 1px line, radius 6, 16 padding: `Field` + `Input` and `Button` secondary "Confirm password" on one row on desktop and tablet, stacked on phone; `CodeEntry` boxes length 6 under it when needed); the error `InlineAlert`; then `Button` primary "Approve" and `Button` outline "Deny" at equal width (the source's equal weight is a safety choice; keep it).
- The caution moves from just above the buttons to the plate under the network alert on desktop only if the panel overflows 900 with the password box open; otherwise keep the source order. Measure first.
- Phone: plate head (title, facts, network alert), then the code, permissions, alerts, password box, error, then a **sticky action bar** at the bottom: surface, top hairline, 12 padding plus safe area, the caution sentence at 12/16 text2, then Approve and Deny at 44, equal width. This keeps the decision and the warning in view without changing what either does. It is a layout change: flag it to the owner on the board.
- Done and denied: the plate shows the 48 mark and the sentence; the panel holds the outline "Connected devices" button. Loading: `Spinner` (CaZ) 24 centred in the panel.

### 4.7 Sample data
Client `OpenAlgo Mobile` (a real client name from the source); device name `'Android phone'`; asked "12 seconds ago"; same network: from `192.168.1.24`, "your local network"; host `192.168.1.10:5000`; code `KQRT-MZLW` (letters from the source alphabet `BCDFGHJKLMNPQRSTVWXZ`). Different network: `203.0.113.45`, "the internet". TV variant: `OpenAlgo TV`, device `'Living room TV'`, three permission rows. Password confirm with two-factor: six boxes holding `4821` with the fifth box active.

---

## 5. `/broker` Select Broker (pages/BrokerSelect.tsx, 385 lines)

This screen follows OpenAlgo Desktop's Select Broker by a standing rule (repo CLAUDE.md, "Broker keys"; recon/behaviour-contracts.md 3.7: "treat their structure as fixed and their styling as open"). Keep every element and its order; restyle only.

### 5.1 Who and why
The trader after signing in, every day: broker tokens expire around 03:00 IST, so most mornings no broker is logged in and they press "Login with {their broker}"; if another device already logged in today, "Open Dashboard" joins that session (openalgo-docs/connect-brokers/broker-configuration.md). They also come here to switch brokers (one at a time, confirmed) or to reach Broker Configuration.

### 5.2 Priority
- 1440 x 900: header (title, welcome sentence, Broker Configuration, Documentation, Sign out), search, and the first three rows of cards. The sort puts the logged-in broker first and the configured ones next (api/broker-config.ts:199-202), so the trader's own cards are always in row 1.
- 1024 x 768: header, search, the first two rows (three columns).
- 390 x 844: header (stacked), search, the first card complete with its action, the start of the second.
- The 30-odd Not Configured cards can sit far below; nothing goes behind a tab (the page has none and the order is fixed).

### 5.3 Inventory
- Loading: one 32 px spinner centred on the page, aria "Loading brokers", :225-231.
- Frame: `py-8 px-4`, `container max-w-6xl`, 24 between blocks, :234-235.
- Header, :236-263 (stacked below md, row from md with the actions at the right): H1 "Select Broker"; sentence "Welcome, **{username}**. Save keys for as many brokers as you like; one broker is logged in at a time." (the welcome part only when a username is known); actions: "Broker Configuration" (outline, small, settings icon, to `/broker/config`), "Documentation" (ghost, small, book-open icon, docs.openalgo.in in a new tab), "Sign out" (text link, shared, opens Confirm Logout, section 0).
- Page error alert (destructive), :265-274: a login refusal not tied to a listed broker, or the list's error, or "Could not load your brokers. Try again." Login refusals come back as `/broker?error=...` (:108-119), sentences :51-71: "This broker login was not started from OpenAlgo, or it took longer than 10 minutes. Start the broker login again.", "This login form has expired. Reload the page and try again.", "This broker could not be logged in to right now. Check its keys under Broker Configuration, then try again.", "The broker you are logged in to still runs Live strategies or protection, so it stayed logged in. Stop them first, then switch.", "This login is for a different account than the client ID saved for this broker. Log in with that account, or change the client ID under Broker Configuration.", "The broker did not confirm which account this login is for, so it was not stored. Log in again.", "Your OpenAlgo sign-in ended while this broker login was in progress. Sign in and log in to the broker again.", fallback "The broker login did not complete. Try again."
- Search, :276-285: 384 wide, search icon, placeholder and aria "Search brokers"; matches name or id. No match: 'No broker matches "{filter}".' as a plain muted line, :287-289.
- Grid, :291 (1 column, 2 from sm, 3 from lg, 16 gap). Every broker in `VALID_BROKERS` (40 since main 596b22fa, 18 Dec 2026, when CoinDCX was added; 39 before: utils/broker_keys.py:70-110 names, utils/broker_setup_guide.py). Card, :296-371:
  - Broker name and status badge (:77-82): "Active" (solid green, white text), "Configured" (secondary), "Not Configured" (outline).
  - "Exchanges: {codes joined by comma and space}" or "Exchanges: not listed" (:306-310; codes from each `broker/<id>/plugin.json`, up to 11 for Zerodha).
  - Data note when configured or active, amber with info icon (:313-318, :40-43): "Zerodha requires an active Kite Connect data subscription for market data access." and "Dhan requires an active Data API subscription for market data access."
  - Card error alert (destructive, role alert), :319-323 (a refused login, a refused Open Dashboard, or the server's switch refusal, utils/broker_switch.py:154-158: "{Broker} still has {n running Live strategies...}. They are not moved to another broker. First stop the strategies and protection, then switch. Nothing was changed.").
  - One full-width action, :324-358: "Open Dashboard" for the active broker (busy "Opening..."); "Login with {name}" for a configured one (busy "Connecting..."); otherwise "Configure" (outline link to `/broker/config?broker={id}`). While any card is busy, every action is disabled. After a refused Open Dashboard the active card offers "Login with {name}" again (:96-99, :206-218).
  - "Edit keys" (small underlined link, aria "Edit {name} keys") when configured, :359-369.
- Dialogs: switch confirm (section 0) when logging in to another broker while one is live, buttons "Cancel" / "Log in to {to}", :377-382; Confirm Logout from Sign out.
- Toast: "Signed out" after Sign out.
- Live: the broker list is read when the page opens (no cache, :101-106) and read again after a refusal; no socket, no polling. A 401 sends the browser to `/login` (:121-125).

### 5.4 Markets
The page does not branch on market (no `broker_type`, crypto or currency reference in the file). Crypto appears only as data: Delta Exchange (`deltaexchange`) and CoinDCX (`coindcx`, added at main 596b22fa) are two cards among the 40, sorted by status then name, with "Exchanges: CRYPTO" (broker/deltaexchange/plugin.json:8) and the action "Login with Delta Exchange" (a one-click sign-in with saved keys, utils/broker_setup_guide.py:193-214). **First assessment confirmed: no separate crypto row.** Words: the page calls every venue a broker, Delta included; keep the source word (WORDS-BY-MARKET.md "your venue" applies to sentences written for crypto screens, not to this list). The exchange codes are data: mono. No currency, quantity or session on this page.

### 5.5 Today's layout and what is wrong
A 1152 container of three-column rounded cards with shadows and 16 gaps; at 1440 a third of the width is empty margin. 40 cards make a long scroll. The active broker's solid green badge looks like profit. Every configured card has a full-width primary button, so the screen has several equal primaries. On a phone the header stacks into three rows before the first card.

### 5.6 v3 layout
- Desktop: `SignInFrame` page layout. Header band: `PageHeader` (Ca2S): title "Select Broker", sub = the welcome sentence (username in text, 500), actions = `Button` outline 32 "Broker Configuration" (settings), `Button` ghost 32 "Documentation" (book-open), the "Sign out" text link (log-out, text2). Page error: `InlineAlert` loss in a full-width band. Search band: `Input` (Ca1E, kind search, 32) in a 384 box. Grid: `BrokerCard` (Ca5S) tiled on hairlines, no gaps, 4 columns at 1440 (360 each), card padding 16, cards in a row share the tallest height. The logged-in card carries the 2px accent rule (the current thing).
- Status: `Tag` (CaT) words, not mono: Active soft profit, Configured soft neutral, Not Configured outline. Exchanges in mono 12 text2, wrapping to at most 3 lines. Data note in warning text with info icon.
- Actions and the one-primary rule: "Open Dashboard" is primary. "Login with {name}" is secondary as drawn **while a broker is logged in**; draw the **morning state** (no broker logged in, so no Open Dashboard anywhere) and decide there: secondary everywhere leaves the page with no primary at the moment the trader most needs one. Recommendation for the owner: in that state the first configured card's "Login with" is primary (the sort already puts it first); this is styling only.
- Loading: `Spinner` (CaZ) 32 centred, as the source. No match: the plain muted line under the search (not `EmptyState`).
- Dialogs: `Dialog` (Ca15, 400, not closable) on a scrim layer; switch confirm footer `Button` ghost/secondary "Cancel" + `Button` primary "Log in to {to}"; Confirm Logout footer "Cancel" + `Button` danger "Yes, Logout". The warning glyph before "End your {from} session?" exists in the source (:55): Dialog's title takes no icon, so draw the title row locally inside the body or add a 16 `triangle-alert` before the title text (it is in the Icon set).
- Tablet 1024: 3 columns (341). Header actions stay on one row. Portrait 768: 2 columns.
- Phone: header stacked: title, sentence, then "Broker Configuration" and "Documentation" as two 44 buttons sharing a row, then "Sign out" as a 44 link row (source order kept). Search 44. One column of cards, actions 44.

### 5.7 Sample data
User `trader`. Afternoon state (spec 7: broker badge `zerodha`): Zerodha Active ("Exchanges: NSE, BSE, NFO, BFO, CDS, MCX, NCO, NSE_INDEX, BSE_INDEX, MCX_INDEX, GLOBAL_INDEX", Kite note, "Open Dashboard", "Edit keys"); then Delta Exchange Configured ("Exchanges: CRYPTO", "Login with Delta Exchange", "Edit keys"); Dhan Configured ("Exchanges: NSE, BSE, NFO, BFO, CDS, BCD, MCX, NSE_INDEX, BSE_INDEX", Data API note, "Login with Dhan"); then Not Configured by name: 5 Paisa, 5 Paisa (XTS), Alice Blue, Angel One, Arrow, CoinDCX ("Exchanges: CRYPTO"), CompositEdge, Definedge, Dhan (Sandbox), Firstock, Flattrade, Fyers, Groww, HDFC Securities, HDFC Sky, Ibulls, IIFL, IIFL Capital, IndMoney, JainamXts, Kotak Securities, Motilal Oswal, mStock by Mirae Asset, Nubra, Nuvama, Paytm Money, Pocketful, RMoney, Rupeezy, Sahi, Samco, Shoonya, Tradejini, TradeSmart, Upstox, Wisdom Capital, Zebu, each "Configure". Morning state: no Active; Delta Exchange, Dhan, Zerodha Configured (in that order), each "Login with". Switch board: from Zerodha to Dhan. Refusal board: on the Dhan card, "Zerodha still has 1 running Live strategy. They are not moved to another broker. First stop the strategies and protection, then switch. Nothing was changed."

---

## 6. `/broker/config` Broker Configuration (pages/BrokerConfig.tsx, 528 lines)

Desktop-parity screen, as section 5: keep content and order, restyle only.

### 6.1 Who and why
The trader adding a broker for the first time (a new install has none), entering new keys after regenerating them, choosing Fyers' API plan, or forgetting a broker (openalgo-docs/connect-brokers/broker-configuration.md "Add Keys"). They arrive from "Broker Configuration", "Configure", "Edit keys" (`?broker=` preselects) or Profile's Broker tab.

### 6.2 Priority
- 1440 x 900: header, the broker choice and its status, every key field with its Saved line and hint, the Redirect URL, the API plan when present, and **Save** above the fold for every broker. The longest form is CompositEdge and the other XTS brokers (four keys, two optional, plus Redirect URL: utils/broker_setup_guide.py:128-167), not Fyers; test the fold with it.
- 1024 x 768: the choice and the first two fields above the fold; Save may need a scroll on the four-key brokers.
- 390 x 844: Back link, title, the broker select and the first field; the rest scrolls.

### 6.3 Inventory
- Loading: 32 px spinner, aria "Loading brokers", :279-285.
- Frame: `container max-w-2xl` (672), no breakpoints, :293-294.
- Header, :295-308: link arrow-left "Back to Select Broker" (to `/broker`); H1 "Broker Configuration"; "Save the keys for each broker you use. Keys stay saved per broker, so switching back to a broker needs only a login. One broker is logged in at a time."
- List error alert, :310-318 ("Could not load your brokers. Try again." or the server's sentence); a 401 goes to `/login`.
- Card "API Credentials", description "Choose a broker, then enter the keys from its app.", :320-323.
- "Broker" native select, :327-347: first option "Select a broker..."; then every broker by name only (:126-129), labelled "{Name} (Active)", "{Name} (Configured)" or "{Name}" (:287-290). Choosing one sets `?broker=`.
- After a choice:
  - Status badge Active / Configured / Not Configured, :352-360.
  - Banner (muted, bordered) with the broker's sentence, :362-367 (utils/broker_setup_guide.py, e.g. Zerodha :1101-1103 "Login with Zerodha takes you to Zerodha's Kite login page. Log in there and Zerodha sends you back to OpenAlgo. Market data needs an active Kite Connect subscription.").
  - One block per key, :49-88, :369-376: label as the broker names it (e.g. "API Key", "API Secret", "App ID", "App Secret", "SmartAPI Key", "Interactive App Key", "Market Data App Key"), plus " (optional)" when not required and not saved; "Saved: {mask}" in code style when saved (mask = first 6 characters + 8 asterisks for API keys, 8 asterisks for secrets: blueprints/broker_config.py:72-75, blueprints/broker_credentials.py:40-55); input (password for secrets, text otherwise), placeholder "Leave blank to keep the saved value." when saved else "Enter {label}"; hint from the guide, plus " Leave blank to keep the saved value." when saved.
  - "Redirect URL" (redirect brokers only), :378-410: url input prefilled with the URL in use, placeholder the automatic URL; helper "Automatic: your Host Server URL." or "Custom address." followed by the broker's redirect hint (e.g. "Register this exact address as the redirect URL in your broker app."); link button "Use automatic" with a rotate icon when the value is not the automatic one.
  - "API plan" native select (Fyers only today), :412-437: options "Standard" (default) and "Prime"; hint = the plan's limits (utils/broker_setup_guide.py:397-411, e.g. "Market data: 5 requests a second, 50 a minute, 5,000 a day. Orders and account: 10 a second, 200 a minute, 100,000 a day.") + " OpenAlgo paces {name} requests to stay within these limits. It applies at once and does not sign you out." Changing it saves at once.
  - Status alert (role status), :440-444: "Saved your {name} settings.", "Saved your {name} keys and ended its session. Log in again to use them." (blueprints/broker_config.py:310-313), "Forgot your {name} keys.", "Signed out of {name} and forgot its keys." (:370-373), "{name} requests are now paced for the {label} plan." (:416).
  - Error alert (role alert), :445-449: "Enter the {label} to save {name}." (:211), "Your keys were not saved. Try again." (:241), "The broker was not forgotten. Try again." (:271), "The API plan was not changed. Try again." (:171), and server sentences such as "Your {name} keys are in the .env file. Remove the broker lines there to forget them." (blueprints/broker_config.py:336-338).
  - Buttons, wrapping row, :451-477: "Save" (primary, save icon; "Saving..." with spinner; disabled until something changed), "Forget this broker" (outline, destructive text, trash icon; when configured), "Log in" (ghost link to `/broker`; when configured and not active).
- Dialogs: new-keys switch confirm when saving keys for the active broker (section 0, "End session and save"), :485-494. "Forget {broker}?" with a warning icon, :496-525: when active, "You are logged in to {name} now. Forgetting it signs you out of {name} first. Open positions and orders stay with {name}."; always "This removes the saved {name} keys from OpenAlgo. To use {name} again, enter its keys here again."; buttons "Cancel" and "Forget" (or "Sign out and forget" when active).
- Live: the list is read on open and after every save, plan change and forget. No socket.

### 6.4 Markets
No market branch. CoinDCX (main 596b22fa) has the same saved-keys shape: "API Key" ("An API key from your CoinDCX account (Settings > API Dashboard)."), "API Secret", banner "Login with CoinDCX signs you in with one click using the API key and secret you saved; there is nothing to type." RMoney moved to saved keys at the same commit (Interactive App Key, Interactive Secret Key, two optional Market Data keys, no Redirect URL); no RMoney board is drawn. Delta Exchange is one option: fields "API Key" ("An API key from your Delta Exchange India account.") and "API Secret" ("The secret of that API key."), banner "Login with Delta Exchange signs you in with one click using the API key and secret you saved; there is nothing to type." (utils/broker_setup_guide.py:193-214); being a saved-keys broker it has no Redirect URL and no API plan. No crypto variant; use Delta as the sample for the saved-keys shape.

### 6.5 Today's layout and what is wrong
A 672 column with one card holding everything, centred on a wide empty page. The choice, the status and the long banner push the fields down, so on four-key brokers Save is far below the fold at 1440. The select is a native control styled as a text input.

### 6.6 v3 layout
- Desktop: `SignInFrame` page layout. Header band: "Back to Select Broker" link (text2, arrow-left) over `PageHeader` (Ca2S) "Broker Configuration" + the sentence. Settings section on hairlines, two columns, **reading order kept left column then right column**:
  - Left column (400 at 1440): "API Credentials" (Heading 18), its description, `Field` "Broker" with `SelectTrigger` (Ca1G, 36; the open list stays the browser's own today, so draw only the trigger), the status `Tag`, and the banner (local box, raised, 1px line, 12 padding, 14 text2).
  - Right column (flex, form 560): the key blocks (`Field` calm label with the "(optional)" suffix in text3, the "Saved:" line as 12 text2 + mono value, `Input` 36, hint), Redirect URL (`Input` mono, helper, `Button` link "Use automatic"), API plan (`SelectTrigger` + hint), status and error `InlineAlert`s, then the button row: `Button` primary "Save", `Button` danger-outline "Forget this broker", `Button` ghost "Log in".
  - This differs from the drawn board (the choice, status and banner are in the form column there) and puts Save above the 900 fold even for CompositEdge. When no broker is chosen the right column is empty, which is what the source shows.
- Dialogs: `Dialog` 400; "Forget" and "Sign out and forget" as `Button` danger (spec 3.1: destructive actions use loss; the source uses the default style: flag the change).
- Tablet 1024: left column 320, form fills the rest. Portrait and phone: one column in the same order.
- Phone: 44 controls; the button row stacks full width in source order.

### 6.7 Sample data
Zerodha Active: "API Key" Saved `kt9x2m********`, "API Secret" Saved `********`, Redirect URL `http://127.0.0.1:5000/zerodha/callback` (automatic). Fyers Configured: "App ID" Saved `AB12CD********`, "App Secret" Saved `********`, API plan Standard; new key typed state: App Secret holding 12 bullets, Save enabled. CompositEdge Not Configured: four empty fields, the last two "(optional)". Delta Exchange Configured: "API Key" Saved `dx7q4a********`. Saved board: "Saved your Fyers settings."

---

## 7. `/broker/:broker/totp` and `/:broker/auth` Broker login form (pages/BrokerTOTP.tsx, 585 lines)

### 7.1 Who and why
A trader whose broker signs in through OpenAlgo's own form, every trading morning. The setup guide marks these brokers `form`: 5 Paisa, Angel One, Definedge, Firstock, IndMoney, Kotak Securities, Motilal Oswal, mStock, Nubra, Sahi and Tradejini (Samco has its own page); the form also keeps field sets for AliceBlue, Shoonya and Zebu, and a default set for any other broker (utils/broker_setup_guide.py, pages/BrokerTOTP.tsx:38-329). The server sends them here after "Login with" (blueprints/brlogin.py `/broker/<name>/totp`). They type the client ID, PIN or password and today's TOTP or OTP, then Authenticate.

### 7.2 Priority
- Every size: the broker's warning (when it has one), every field, and "Authenticate" above the fold. The encrypted-transmission line and the three footer links can sit lower.
- 390 x 844: Back, the title, the fields at 44 and Authenticate fit in the first screen for every broker (at most four fields: Motilal Oswal).

### 7.3 Inventory
- Frame: one card `max-w-md` (448), large shadow, no breakpoints, :465-467.
- Header, :468-487: ghost "Back" (arrow-left, to `/broker`) at the top left; a 64 round tinted tile with a shield; title "{BrokerName} Login"; "Enter your credentials to authenticate with {BrokerName}". Names from this page (:331-348): "5Paisa", "AliceBlue", "Angel One", "Definedge Securities", "Firstock", "IndMoney (INDstocks)", "Kotak NEO", "Motilal Oswal", "MStock", "Nubra (Nuvama)", "Sahi", "Samco", "Shoonya", "Tradejini", "Zebu", else the route parameter as typed.
- Warning alert (warning, triangle), :490-495, two brokers: Kotak "Make sure TOTP is registered in your Kotak NEO mobile app. Go to Settings > Security > Enable TOTP." (:176-177); IndMoney "Set up TOTP once at indstocks.com > API Trading > Access Tokens, and put the Client ID shown there in BROKER_API_KEY. Token generation is limited to 1 request per 60 seconds, and 5 wrong codes in 15 minutes locks it for 15 minutes." (:140-141).
- Fields per broker, :38-329 (label, type, placeholder, limits, hint). Examples: default and Shoonya/Firstock/Zebu shape: "User ID" ("Enter your User ID"), "Password" ("Enter your Password"), "TOTP" ("Enter 6-digit TOTP", 6 digits, numeric). Angel: "Client ID" ("Enter your Client ID"), "PIN" ("Enter your PIN (min 4 digits)"), "TOTP" (hint "Get TOTP from your authenticator app"). Kotak: "Mobile Number" (tel, "Enter 10-digit mobile number", fixed "+91" prefix inside the field, hint "Mobile number registered with Kotak NEO"), "MPIN" ("Enter 6-digit MPIN"), "TOTP Code". Motilal: "User ID", "Password", "Date of Birth" ("DD/MM/YYYY", hint "Format: DD/MM/YYYY"), "TOTP" ("Enter TOTP (optional)", label suffix "(optional)", hint "Leave blank to receive OTP via SMS/Email"). Samco: "Year of Birth" ("YYYY", hint "Client ID and Password are configured in environment"). Sahi: "TOTP code" (optional, long hint :274). Tradejini: "PIN" ("Enter your login PIN"), "2FA Code / TOTP". Numeric fields drop non-digits as typed (:449-462). Every required field: `required`.
- Error alert, :537-541: "Invalid broker selected." (:375), "Please fill in all required fields." (:384), "Signed in, but OpenAlgo could not load the session, so orders stay disabled. Reload the page to finish." (:432-434), the server's message, "Authentication failed. Please try again." (:440), "Authentication failed. Please check your credentials and try again." (:443).
- Button, full width, shield icon + "Authenticate"; busy spinner + "Authenticating...", :543-555.
- Footer, :558-579: "Your credentials are securely transmitted and encrypted."; links "Back to Broker Selection" (arrow-left, to `/broker`), "Documentation" (external-link, docs.openalgo.in), and the shared "Sign out" (Confirm Logout).
- Toast on success: "Authentication successful", then `/dashboard`.
- Tables, tabs, filters: none. Live: none.

### 7.4 Markets
No market branch; the crypto broker signs in with saved keys and never reaches this form. The "+91" prefix and broker field names are Indian brokers' own. No crypto variant.

### 7.5 Today's layout and what is wrong
A 448 card with a decorative 64 tile and a centred title; on wide screens the form is a small island. Back appears twice (top ghost button and the footer link), and the footer links are in the primary colour, competing with the one button that matters.

### 7.6 v3 layout
- Desktop and tablet 1024: `SignInFrame` split. Plate: `Button` ghost "Back" at the top, a 40 shield mark (raised round tile, text glyph, no tint), "{BrokerName} Login" (Display), the description. Panel: the warning `InlineAlert` (warning), `Field` + `Input` 36 per field (Kotak's "+91" through Input's `prefix`), the error `InlineAlert`, `Button` primary stretch "Authenticate" (shield), then the footer line (12 text3) and the three links in text2.
- Phone: plate head (Back, title, description) then the panel; fields 44.

### 7.7 Sample data
Angel One board: Client ID `TRADER01`, PIN 4 bullets, TOTP `482193`. Kotak NEO board: empty fields showing placeholders and "+91". Refused board: "Authentication failed. Please try again." Motilal Oswal board (optional field): four fields with the TOTP empty.

---

## 8. `/broker/samco/auth` Connect to Samco (pages/SamcoAuth.tsx, 228 lines)

### 8.1 Who and why
A Samco trader each morning: the page exchanges the API key and secret in `.env` for a daily session, then checks that this server's address is registered with Samco as a static IP (SEBI's static IP rule, openalgo-docs/static-ip.md). Declared before `/:broker/auth`, so Samco never gets the generic form.

### 8.2 Priority
- Every size: the description, "Connect" (before) or the session line, the Static IP box and "Continue" (after). "Open Samco Web Dashboard" sits above them (source order) and "Back to brokers" below.

### 8.3 Inventory
- Frame: card `max-w-lg`, centred, padding 16, no breakpoints, :104-105.
- Title with shield "Connect to Samco"; description "Samco Trade API v3.2 authenticates with an API Key and API Secret from an OAuth app. Create the app, copy both values into your .env as BROKER_API_KEY and BROKER_API_SECRET, and register this server's IP under Static IPs.", :106-116.
- "Open Samco Web Dashboard" (outline, full width, external-link icon after the label; tradeapi.samco.in, new tab), :119-124.
- Error alert (destructive, triangle), :126-131: "Authentication failed. Please try again." (:71), "Authentication failed. Please check your API credentials and try again." (:74), "Could not verify the static IP status." (:94, :97), or the server's message.
- "Connect" (primary, full width; busy spinner + "Connecting"), hidden once connected, :133-144.
- After connecting: alert with check "Session token generated. It stays valid until 08:00 IST tomorrow.", :146-153; while checking, spinner + "Verifying static IP", :155-160.
- Static IP box, :162-205: network icon + "Static IP", at the right a green check + the matched slot (Samco's own `matchedAs`, blueprints/brlogin.py:1477) or a red cross + "Not registered"; rows "This server" / "Primary" / "Secondary" with mono values (fallbacks "unknown", "not set", "not set"); when not registered, destructive alert "Order APIs will reject this host. Register {ip or 'this IP'} under Static IPs in the dashboard. SEBI allows one IP change every 7 days."
- After connecting: "Recheck IP" (outline) and "Continue" (primary, to `/dashboard`), equal width, :207-216.
- "Back to brokers" (ghost, full width, arrow-left, to `/broker`), :218-223.
- Toast: "Connected to Samco". Live: none.

### 8.4 Markets
No market branch; Samco is an Indian broker and "08:00 IST" is its own fixed session sentence. No crypto variant.

### 8.5 Today's layout and what is wrong
A 512 card where the state changes inside one column: before connecting the primary is "Connect", after it the same column grows an alert, a spinner line, an IP box, an alert and a second button pair, so "Continue" lands near the bottom.

### 8.6 v3 layout
- Desktop and tablet 1024: `SignInFrame` split. Plate: shield mark, "Connect to Samco" (Display), the description. Panel: `Button` outline "Open Samco Web Dashboard" (external-link after the label, drawn in the outline style because Button only takes a leading icon), error `InlineAlert` loss, `Button` primary "Connect"; then `InlineAlert` neutral with check for the session line, a `Spinner` line, the Static IP box (local frame around `KeyValueList` Ca27, density 32, mono values; head row with the `network` icon, which is in the Icon set, and the match result in profit or loss text), the not-registered `InlineAlert` loss, `Button` outline "Recheck IP" + `Button` primary "Continue", `Button` ghost "Back to brokers". One primary at a time: Connect before, Continue after.
- Phone: plate head then panel, all 44.

### 8.7 Sample data
Registered: This server `203.0.113.10`, Primary `203.0.113.10`, Secondary "not set", match label from Samco (sample "Primary", see section 12). Not registered: This server `198.51.100.23`, Primary `203.0.113.10`, Secondary "not set", alert with `198.51.100.23`.

---

## 9. `/error` Server error (pages/ServerError.tsx, 133 lines)

### 9.1 Who and why
Anyone whose request hit a server error: Flask redirects every 500 here (app.py:705-714). The page tells the trader the usual cause (broker keys changed while signed in) and offers a logout to refresh them.

### 9.2 Priority
Every size: the code and title, the Common Cause alert, "Logout & Fix Issue" and "Back to Home" above the fold. Quick Links lower.

### 9.3 Inventory
- Frame: centred column `max-w-md` (448), `min-h-[calc(100vh-16rem)]`, text centred, no breakpoints, :39-40.
- Floating illustration `/images/yoga.png` 256 px (hidden if it fails to load), 3 s float animation, :42-51, :121-130.
- H1: "500" (destructive colour) + " - Internal Server Error", :53-55.
- Lead: "Oops! Something went wrong. Don't worry, we're here to help you resolve this.", :57-59.
- Warning alert, triangle, title "Common Cause": "Please check if your **API Key** or **API Secret** is valid." / "If you updated the **.env** file while logged in, logout (red, bold) and login again (green, bold) to refresh credentials.", :62-72.
- Buttons, wrapping: "Logout & Fix Issue" (destructive, log-out icon; busy "Logging out..."), "Back to Home" (outline, home icon, to `/`), :74-86.
- Divider labelled "Quick Links", :89-96; ghost buttons "Documentation" (book-open, docs.openalgo.in, new tab), "FAQ" (help icon, `/faq`), "Download" (download icon, `/download`), :99-118.
- Logout posts `/auth/logout`; on success `/login`; on a refused reply the toast "Failed to logout. Please try again."; on a network failure `/login` anyway, :12-36.

### 9.4 Markets
No market branch. No crypto variant.

### 9.5 Today's layout and what is wrong
A 448 centred column topped by a 256 illustration that pushes the help and the action below the fold at 768. Red and green words inside a warning box mix money colours into an instruction.

### 9.6 v3 layout
- `SignInFrame` split. Plate: "500" (mono 48, loss), "Internal Server Error" (Title large), lead. Panel: `InlineAlert` warning "Common Cause" (plain text, no coloured words), `Button` danger "Logout & Fix Issue" (log-out) and `Button` outline "Back to Home" (house), then `QuickLinkList` (Ca5G) "Quick Links": Documentation (external), FAQ (`circle-question-mark`), Download.
- The illustration: dropped in the drawn board; owner decision (section 12).
- Phone: plate head then panel.

### 9.7 Sample data
None needed. Logging-out board: "Logging out..." disabled.

---

## 10. `/rate-limited` Too many requests (pages/RateLimited.tsx, 125 lines)

### 10.1 Who and why
A trader whose browser hit the limiter: Flask redirects web requests here on a 429 (app.py:716-739; API calls get JSON with `retry_after: 60`). They wait out the countdown and retry.

### 10.2 Priority
Every size: code and title, the countdown (or "You can retry now!") and "Please Wait..." / "Retry Now" above the fold. The limits list and the tips can sit lower.

### 10.3 Inventory
- Frame as `/error`, :31-32; illustration :34-43.
- H1: "429" (orange) + " - Too Many Requests", :45-47.
- Lead: "You've made too many requests in a short period. Please take a moment and try again.", :49-51.
- Warning alert, clock icon, title "Rate Limit Exceeded": "To ensure fair usage and protect the system, request limits are enforced." then bold "Common limits:" and a list "Login: 5 attempts per minute", "Orders: 10 per second", "API calls: 50 per second", :54-68.
- Countdown from 60 s, one-second local timer (:8-18): "{n}s" in mono 36 bold orange with "Wait before retrying"; at zero "You can retry now!" in green, :71-80.
- Buttons: "Please Wait..." (outline, disabled, spinning refresh icon) becoming "Retry Now" (default/primary, refresh icon); "Back to Home" (outline, home icon), :82-98. Retry returns to the referring OpenAlgo page or `/dashboard`, :20-28.
- Tips: bold "Tips to avoid rate limits:" and "Space out your API requests", "Use batch endpoints when available", "Cache responses locally when possible", :101-110.
- Live: the countdown only.

### 10.4 Markets
No market branch. No crypto variant.

### 10.5 Today's layout and what is wrong
As `/error`; the countdown, the one thing that changes, sits under the illustration, the heading, the lead and the alert, below the fold at 768.

### 10.6 v3 layout
- `SignInFrame` split. Plate: "429" (mono 48, warning), "Too Many Requests", lead. Panel: the countdown first (mono 30 warning with "Wait before retrying" in text2; ready: "You can retry now!" in profit), then `Button` outline disabled "Please Wait..." (`refresh-cw`) becoming `Button` primary "Retry Now", `Button` outline "Back to Home", then `InlineAlert` warning "Rate Limit Exceeded" with its sentence, and "Common limits:" as `KeyValueList` (Login / "5 attempts per minute", Orders / "10 per second", API calls / "50 per second"), then the tips list. This moves the countdown and buttons above the alert compared with the source; the drawn board keeps the source order. Draw the source order unless the owner accepts the move; at 1440 both orders fit above the fold, at 390 only the moved one does.
- Phone: plate head then panel.

### 10.7 Sample data
Waiting: `42s`. Ready: "You can retry now!", "Retry Now" enabled.

---

## 11. `*` Page not found (pages/NotFound.tsx, 92 lines)

### 11.1 Who and why
Anyone on an address React does not know, signed in or not (no navigation is shown either way). They need a way back.

### 11.2 Priority
Every size: code and title, "Back to Home" and "Login" above the fold; Quick Links lower.

### 11.3 Inventory
- Frame as `/error`, :7-8; illustration :10-20.
- H1: "404" (primary colour) + " - Page Not Found", :22-24.
- Lead: "The page you're looking for doesn't exist or has been moved. Don't worry, let's get you back on track.", :26-29.
- Buttons: "Back to Home" (default/primary, home icon, `/`), "Login" (outline, log-in icon, `/login`), :31-45.
- Divider "Quick Links" and ghost buttons Documentation, FAQ, Download, :48-77.
- Live: none.

### 11.4 Markets
No market branch. No crypto variant.

### 11.5 Today's layout and what is wrong
Same column as `/error`; the illustration takes the first 290 px.

### 11.6 v3 layout
`SignInFrame` split. Plate: "404" (mono 48, text), "Page Not Found", lead. Panel: `Button` primary "Back to Home" (house), `Button` outline "Login" (local log-in glyph), `QuickLinkList` (Ca5G). Phone: plate head then panel.

### 11.7 Sample data
None.

---

## 12. Check against the drawn desktop

Compared `registry/pages-sign-in.json` (components, 63 boards, designer notes) with the source above. Fix or decide each before tablet and phone are drawn.

### 12.1 In the source, missing from the drawn boards
1. **Toasts**: none of the family's seven toasts is drawn (section 0 lists them with file:line). Add one board per page that ends in a toast, or a toast sheet for the family.
2. **Busy states with no board**: "Signing in..." and "Verifying..." (Login :308, :370); "Creating Account..." (Setup :299; PageSetup has `creating` but no board); "Processing...", "Verifying...", "Resetting..." (ResetPassword :313, :397, :495); "Opening..." and "Connecting..." (BrokerSelect :333, :348); "Saving..." (BrokerConfig :458); "Authenticating..." (BrokerTOTP :548; state exists, no board); "Connecting" and "Verifying static IP" (SamcoAuth :138, :158; states exist, no board); "Logging out..." (ServerError :77; state exists, no board); "Signing out..." (BrokerAuthSignOut :69). One busy board per page is enough.
3. **Reset password success**: PageResetPassword has `success` but no board ("Password reset successfully! Redirecting to login...", ResetPassword :255).
4. **Device sign-in states**: no `loading` board (state exists); no **notice** state at all in PageDeviceApprove (expired code, https-only, "That did not work...", three wrong codes, DeviceApprove :52-57, :222-248); only "Turned off" of the three unavailable texts; not confirmed as drawn: the no-API-key warning (:586-595), the locked alert (:598-602), the six "Authenticator code" boxes in the password box (:618-635), "Tick at least one permission." (:581-583), "The device used an address this server does not recognise." (:533). Also draw the three-row variant (OpenAlgo TV, or Trading turned off on the server).
5. **Select broker**: the **morning state** (no broker logged in, so no "Open Dashboard" and, as drawn, no primary on the page): the most common state, not drawn. Also missing: the page-level error alert (:265-274), the server's switch refusal on a card (`switch_refusal`, utils/broker_switch.py:154-158), and the re-login card (Active badge with "Login with" after a refused Open Dashboard, :96-99).
6. **Broker configuration**: the new-keys switch confirm ("End session and save", BrokerConfig :485-494); the "(optional)" label and the four-key form (CompositEdge, the real fold test); "Custom address." with "Use automatic" (:391-407); the first-save error "Enter the {label} to save {name}." (:211); the .env refusal on Forget (blueprints/broker_config.py:336-338); the plan message "{name} requests are now paced for the {label} plan."
7. **Broker login form**: IndMoney's warning (the second broker with one, BrokerTOTP :140-141); an optional field (Motilal Oswal, Sahi); the post-login session error (:432-434); "Please fill in all required fields." (:384).
8. **Login**: the shown-password state (eye-off, :281-283); the expired two-factor bounce ("Login session expired. Please sign in again." on the password step).
9. **Icons dropped that can be drawn**: LogIn on "Sign in" (Login :312) and on 404 "Login" (NotFound :41); GitHub and Discord icons (Login :408, :419): draw them as local SVG from `icons/lucide-all-icon-nodes.json`, as the public-site family did. **`network` is in `icons/lucide-curated.json`**: the notes say it is not and used `globe` for Samco's Static IP head (SamcoAuth :165); switch to `network`. The warning icons in "End your {from} session?" and "Forget {broker}?" (BrokerSwitchConfirm :55, BrokerConfig :500) are not drawn; `triangle-alert` exists, so draw the title row locally.
10. **Frame for tablet and phone**: `SignInFrame` stacks the whole panel above the whole plate; that puts the title under the form on every page except Login (see section 0). Its `tablet` device is 768 wide, while the Tablet page of this area is labelled 1024 (`design files/openalgo-v3-design-links.md`): draw 1024 x 768 boards (split kept) and add a width for it.

### 12.2 Uncertain in the notes
1. Samco's match label "Primary": the value is Samco's own `matchedAs` (blueprints/brlogin.py:1477), not in the source. Keep it as a sample and label it so on the board.
2. Device sample values (client OpenAlgo Mobile, device 'Android phone', host, age) are samples; OpenAlgo Mobile and OpenAlgo TV are the real client names (utils/device_auth/clients.py:34-43).
3. Masks `kt9x2m********` / `AB12CD********` and secrets `********` match the server's mask (first 6 + 8 asterisks for API keys, 8 asterisks for secrets): confirmed.
4. "Saved your Fyers settings." matches blueprints/broker_config.py:313: confirmed.
5. Which card shows the refused login and which broker is active are samples; the refusal text LOGIN_ERRORS.switch_refused is real (BrokerSelect :59-60).
6. The docs say the same-network code is shown "under Code shown on your device"; the source shows it with "Check that your device shows this code." and no such label (DeviceApprove :546-551). The code wins.
7. Permission rows: the drawn four (Market data, Account, Trading, Charts) are right for OpenAlgo Mobile with trading from devices on; the server drops Trading when it is off (scopes.py:106-113).

### 12.3 Invented or not matching the source
1. **"Reset password / Analyzer / Email not found"**: the server answers success for every email at that step so as not to reveal accounts (blueprints/auth.py:867-875); "Email not found" (ResetPassword :152) is a fallback that does not appear for an unknown address. Replace that board with a real refusal, e.g. "Email reset is not available. Please use TOTP authentication." on the method step (blueprints/auth.py:906).
2. **The 48 band with brand mark and "OpenAlgo" wordmark on every page** is new: only Login shows a logo today (Login :237), the other ten pages have no brand element. It is a reasonable frame but it is added content: owner to confirm. The fold line and "Fold n" label are board chrome and must not reach the build.
3. **Order changes**: "Forgot password?" moved from under the Password field to its label row (source :288-295); 429's "Common limits:" moved out of the alert into key/value rows (source :61-66); Broker Configuration split into a title column and a form column (Desktop-parity screen: content and order kept, structure changed; owner to confirm, and see 6.6 for a split that also fixes the fold).
4. **Style changes on the money-colour rule** (spec-driven, flag them): Active badge soft profit instead of solid green; strength bar toned by the label instead of the primary colour; "Forget" and "Sign out and forget" as danger (source default style, BrokerConfig :520-522); "Login with {name}" secondary instead of primary; footer links in text instead of primary; "Welcome to OpenAlgo" and "Initial Setup" emphasis without hue; the Common Cause alert without its red and green words.
5. **Removed**: the 80 px logo on Login (Login :237) and the floating illustration on 500, 429 and 404 (`/images/yoga.png`, a shipped asset hidden only when it fails to load). Owner decision; if kept, the imagery set needs a replacement image.
6. The status code split ("500" then "Internal Server Error", dropping " - ") and the 18 px lead (not a type-scale role at weight 400: use Body large 16/24) are wording and type departures to note on the boards.
