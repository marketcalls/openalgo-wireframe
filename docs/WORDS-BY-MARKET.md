# Words by market

OpenAlgo connects one broker at a time. Today that broker is either Indian (NSE, BSE, NFO, BFO, MCX, CDS, BCD, NCDEX) or a crypto venue (exchange code `CRYPTO`: Delta Exchange, and CoinDCX since main 596b22fa, 18 Dec 2026); Binance, Hyperliquid and US brokers (IBKR, Alpaca) are planned in the repo's global-market design (`openalgo/docs/superpowers/specs/2026-07-13-global-market-architecture-design.md`).

**What is real today.** The global architecture is a plan and is not integrated yet, and crypto is not integrated in every feature yet (owner, 17 Dec 2026). So: draw a market variant only where the app source already handles that market today; everywhere else keep the neutral slots (currency, zone, exchange code, decimals, words) so the variant can arrive later without a re-layout. Never draw a feature from the global design (time in force, post-only and reduce-only, margin mode, multi-currency accounts, funding) as if it exists. Each market has its own trade vocabulary, and a trader notices at once when a screen uses another market's word. This file sets which word each market uses for each idea. Every designer uses it, and the implementation will too.

Facts come from the app source (`openalgo/frontend/src`) and the product docs (`openalgo-docs`: `crypto/exchanges/delta-exchange.md`, `symbol-format.md`, `api-documentation/v1/order-constants.md`).

Status of each word:
- **Source**: what the app already says today. Keep it.
- **Approved**: a change Claude proposed and the owner approved on 17 Dec 2026 ("I go by your recommendations"). Draw it in the designs; it goes into the code at implementation.
- **Check**: not yet seen on a real crypto account. Look before deciding.

## Rules

1. Each market uses its own words. A crypto screen never says "brokerage" or "shares", and an Indian screen never says "venue fee".
2. Shared parts (the app frame, rail, top bar and status strip) use neutral words that are true in every market: Qty, Charges, Product, Exchange, Market open.
3. Codes are data, and words are design. Codes such as NRML, MIS, CNC, CE, PE, NSE and CRYPTO are API values: show them as they are, in mono, as tags. The labels around them come from this file.
4. One idea gets one word per market, the same on every page. If two pages use two words for the same idea, that is a bug.
5. Numbers count as words too. The target rule, from the global design, is that a figure follows its instrument's quote currency: INR-quoted figures (every Indian exchange, and rupee crypto pairs such as BTCINR) use Indian grouping and L / Cr; USD- and USDT-quoted figures use international grouping and K / M / B. Today the app knows the currency only per broker (USD for Delta in the books), so the implementation does what today's data allows, and the per-instrument rule completes when the currency resolver lands.
6. Global exchanges get a column here before their first screen is designed.

## Glossary

| Idea | Shared parts (neutral) | Indian broker | Crypto broker | Status |
| --- | --- | --- | --- | --- |
| Where it trades | Exchange (label); the code as a tag | NSE, BSE, NFO, BFO, CDS, BCD, MCX, NCDEX, NCO, NSE_INDEX, BSE_INDEX, MCX_INDEX | CRYPTO (one code for every Delta instrument; no NSE/NFO-style split); in sentences the firm is "your venue" | Source (docs: order constants, Delta Exchange) |
| Cost of trading | Charges | Brokerage plan, statutory charges, "Total tax and charges" | Venue fee, "Total fees", "Total charges" | Source (`SandboxCommissions.tsx`, `SandboxCalculator.tsx`) |
| Charges calculator | | Brokerage Calculator | Fee Calculator | Source |
| Quantity | Qty | Shares for NSE and BSE cash; Lots or Units for derivatives | Delta: Contracts for perpetuals, futures and options (whole numbers only). CoinDCX: the coin itself for spot and perpetuals, fractional in the venue's step (0.001 BTC). Spot on any venue: the coin, fractional (0.0001 BTC, 0.05 SOL) | Indian: Source (Strategy wizard); crypto: docs; the order ticket is Approved (finding 1) |
| Product | Product | CNC (Cash & Carry, equity), MIS (Intraday square off), NRML (Normal, futures and options) | none: Delta has no product types, ignores the one sent, and reports every position as NRML; CoinDCX passes the product through and reports spot positions as CNC and perpetuals as NRML; the books hide the Product column | Source (docs: order constants, Delta Exchange) |
| Product in plain words | | CNC · Delivery, MIS · Intraday, NRML · Overnight | no product picker at all | Approved (finding 4) |
| Borrowing | Margin | Margin, Collateral, Utilised margin | Leverage (Leverage page, "Default Leverage") | Source; dashboard labels on crypto are a Check |
| Long-term holdings | Holdings | Holdings | none (the page is hidden) | Source |
| Market hours | Market open, Market closed | By exchange, e.g. 09:15 to 15:30 IST; holidays and weekends closed | Open 24/7; no holidays | Source; the terminal's status line on crypto is a Check |
| Strategy timing | Schedule | Start time, Stop time | Run 24/7 switch | Source (`RunAllDaySwitch.tsx`) |
| Big numbers (OI, exposure, volume) | | L (lakh), Cr (crore) | K, M, B | Approved (finding 2) |
| Digit grouping | | 1,28,412.00 | 128,412.00 | Books: Source; terminal: Approved (finding 3) |
| Currency | | ₹, INR | today $, USD for Delta and CoinDCX (`makeFormatCurrency`), even on CoinDCX's rupee pairs such as BTCINR; later the instrument's quote currency (USD, USDT, or INR for pairs such as BTCINR) | Source today; per instrument when the global design lands |
| Options | Call, Put in words; CE and PE stay in symbols | CALLS, PUTS on the option chain | same | Source |
| Instrument kinds | | Equity, futures (FUT), options (CE, PE), indices, currency, commodity | Perpetual (PERPFUT, e.g. BTCUSDFUT), dated futures (FUT), options (CE, PE), spot (SPOT), and rarer kinds: MOVE, SPREAD, COMBO, IRS, turbo options (TCE, TPE), synthetic options (SYNCE, SYNPE) | Source (docs: Delta Exchange); perpetual expiry label is Approved (finding 5) |
| Leverage | | not offered | a whole number, set per order or as the saved default (Leverage page) | Source (docs) |
| Day boundary | | IST | UTC (the master contract refreshes on the first login of each UTC day) | Source (docs) |
| Time zone | The zone label on the clock | IST, UTC+5:30 | the instrument's own zone | Source (`chartProfiles.ts`) |

## Findings: where one market's word appears in another today

Findings 1 to 5 were approved by the owner on 17 Dec 2026. Finding 6 needs a crypto account to check.

1. **Order ticket says "Shares" on derivatives** (`PlaceOrderDialog.tsx`). The Lots / Shares toggle appears for NFO, MCX and CRYPTO alike, so a crypto future reads "Shares". The Strategy wizard already says "Lots / Units" for Indian derivatives and keeps "shares" for cash. Approved: Indian derivatives use Lots / Units and cash uses Shares; crypto derivatives use Contracts; crypto spot shows the coin (BTC, SOL) with fractional entry.
2. **Open interest and exposure in lakh and crore for every exchange** (`compactIndian` in `lib/trading/format.ts`). Bitcoin open interest would read "4.4L". Approved: L and Cr only on Indian exchanges; K, M and B on crypto and global.
3. **Terminal digit grouping is Indian for every exchange** (`groupFixed` in `lib/trading/format.ts`). Once Bitcoin passes 1,00,000 its price reads 1,00,412.50. Approved: international grouping outside Indian exchanges.
4. **The order ticket offers NRML and MIS on a crypto symbol, but Delta has no product types and ignores the one sent** (docs: Delta Exchange). Approved: no Product picker on crypto symbols; the ticket keeps sending NRML as it does today, so nothing changes underneath. For Indian symbols, keep the code and add a plain word ("CNC · Delivery", "MIS · Intraday", "NRML · Overnight"); the docs' own names are Cash & Carry, Intraday square off and Normal. The code stays the value that is sent.
5. **Perpetuals have no expiry.** Wherever an expiry is shown, a perpetual reads "Perpetual" rather than a blank or a date. Approved.
6. **Check on a crypto account:** what the dashboard funds cards say (Collateral and Utilised Margin are Indian ideas), and what the terminal's market status line says for a 24/7 market (it reads "Market open, closes 15:30" on NSE; the line is drawn by the chart engine, not by `frontend/src`).

## Coming with the global architecture (about March 2027)

The owner plans to move OpenAlgo to the global architecture in about three months (said 17 Dec 2026), so the v3 design gets ready for it now, without pretending it exists: these controls are drawn once on a board labelled "Global architecture, not in the app yet", appear only when the broker's capabilities declare them, and are not built in the reskin.

| Idea | Code | Word on screen | Status |
| --- | --- | --- | --- |
| Time in force | DAY, GTC, IOC, FOK | Day, Good till cancelled, Immediate or cancel, Fill or kill (code as the tag) | Proposal |
| Execution flags | post_only, reduce_only | Post only, Reduce only | Proposal |
| Margin mode | isolated, cross | Isolated, Cross | Proposal |
| Leverage on the ticket | leverage | Leverage, written "10x" | Proposal |
| Funding (perpetuals) | | Funding rate, Next funding | Proposal |
| Liquidation | | Liquidation price | Proposal |
| US shares | fractional | Shares, fractional allowed | Proposal |

## CoinDCX check (plugin landed at main 596b22fa, 18 Dec 2026)

From the plugin source (`broker/coindcx`), not yet seen on a real account:
- Exchange code CRYPTO, like Delta. Instruments: spot (SPOT; INR pairs such as BTCINR and USDT pairs such as BTCUSDT), perpetuals (PERPFUT, named BTCUSDFUT, margined in USDT), and options (CE, PE, named like BTC17DEC2644250CE) that are view-only: the chain and prices show, and an option order is refused with "{symbol} is a CoinDCX option. OpenAlgo shows its prices and option chain, but CoinDCX has no API for option orders, so place option orders in the CoinDCX app or website."
- Quantity: the coin, fractional, for spot and perpetuals; never "Contracts". The ticket's quantity word is per venue, so finding 1's "Contracts" is Delta's word, and CoinDCX shows the coin (BTC).
- Products: none on the venue; positions come back as CNC (spot) and NRML (perpetuals). The crypto rule stands: no Product picker, no Product column.
- Leverage: `leverage_config: true`, so the Leverage page shows. Its sentences name "Delta Exchange" (Leverage.tsx:95, :143). Decision 1 below.
- Currency: the books show $ for every CoinDCX figure (`makeFormatCurrency`), including rupee pairs. Rule 5's per-instrument currency fixes this when the resolver lands; until then it is a known gap.
- Day boundary: UTC (`CRYPTO_BROKERS`), like Delta.
- Sign-in: saved keys, one click ("Login with CoinDCX"), like Delta.

**Owner decisions on the CoinDCX check (18 Dec 2026, "i go by your reco").** All are words or display only; no behaviour changes. They go into the code at implementation; no board needs redrawing because the crypto boards use Delta Exchange as the sample, where today's words are already right.
1. Leverage page: the logged-in broker's name in place of "Delta Exchange" (Leverage.tsx:95, :143). Approved.
2. Currency: a figure follows its pair's quote currency: rupee pairs (BTCINR) in ₹ with Indian grouping, USDT and USD pairs in $ with international grouping (rule 5, done for CoinDCX now rather than waiting for the global resolver). Approved.
3. Quantity word per venue: Contracts on Delta derivatives; the coin (BTC), fractional, for CoinDCX spot and perpetuals and for all spot. Approved.
4. CoinDCX options: no change in the reskin. The option chain keeps its order actions and the server's refusal sentence explains it; hiding the actions would change behaviour. Raised for the OpenAlgo team.
5. Public site FAQ "Which brokers are supported?": update the answer's text to include CoinDCX, the right count, and "Delta Exchange and CoinDCX are crypto exchanges". Approved (text only).

## Global exchanges (coming)

One global piece exists today: `GLOBAL_INDEX`, quote-only global indices (US30, JAPAN225, HANGSENG, FRANCE40, AUS200, GIFTNIFTY), Zerodha only (docs: symbol format). They are watched and charted, never traded, so they show the "quote-only (no trading)" note and their own time zone.

There is no full column yet. Before the first global venue is designed, add one, with that market's own words for at least: quantity (shares or contracts), charges (commission and fees), products, market hours including pre-market and after-hours, time zone, currency and digit grouping. Shared parts stay neutral, so they will not change.
