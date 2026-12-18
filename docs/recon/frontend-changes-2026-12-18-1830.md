# Frontend changes, main 00414338 to 596b22fa (synced 18 Dec 2026, 18:30 IST)

11 commits. Local `main` and `openalgov3` fast-forwarded to 596b22fa (no pushes; `openalgov3` still has no commits of its own).

Most of the commits change nothing on screen: eval suites (security, login, cache), RMoney streaming and order fixes, a Zerodha currency price fix, a Flattrade fix, CI, the Grok Bot skill. One line changed under `frontend/src`.

## What a user sees differently

### 1. CoinDCX is a live crypto broker (0535289d)
- `broker/coindcx/plugin.json`: `broker_type: crypto`, `supported_exchanges: ["CRYPTO"]`, `leverage_config: true`. Added to `VALID_BROKERS` (start.sh), `BROKER_NAMES` ("CoinDCX"), `CRYPTO_BROKERS` (UTC day boundary) and the setup guide.
- `frontend/src/lib/utils.ts` `makeFormatCurrency`: `coindcx` formats in USD ($), the same as `deltaexchange`. This is the only frontend change, and the only place the frontend names a crypto broker; every other crypto branch reads `broker_type`, so CoinDCX gets the crypto screens that are already drawn for Delta Exchange.
- **/broker (Select Broker)**: the grid shows 40 brokers, not 39. CoinDCX is a new card: "CoinDCX", "Not Configured", "Exchanges: CRYPTO", "Configure". By name it sorts between Arrow and CompositEdge. When configured, its action is "Login with CoinDCX", a one-click sign-in with saved keys like Delta Exchange.
- **/broker/config**: "CoinDCX" is a new option in the Broker select. Fields "API Key" (hint "An API key from your CoinDCX account (Settings > API Dashboard).") and "API Secret" ("The secret of that API key."), banner "Login with CoinDCX signs you in with one click using the API key and secret you saved; there is nothing to type." No Redirect URL, no API plan. It has the same shape as Delta Exchange, which stays the drawn sample.

### 2. RMoney signs in with saved keys (f0aa8904)
- The setup guide moves RMoney from `redirect` to `saved_keys`. Its form is now: "Interactive App Key", "Interactive Secret Key" (new, required, secret), "Market Data App Key" (optional), "Market Data Secret Key" (optional); banner "Login with RMoney signs you in with one click using your saved Interactive and Market Data keys."; no Redirect URL.
- On /broker the RMoney card is unchanged ("Configure" when not configured; "Login with RMoney" when configured, now one click).
- No RMoney board is drawn; CompositEdge stays the longest-form sample (four keys and a Redirect URL).

## Design work queued
- sign-in, desktop and tablet/phone: add the CoinDCX card to every Select Broker board (40 cards; on desktop, 10 full rows of 4), between Arrow and CompositEdge, Not Configured. The brief's "39" becomes 40. Queued in tools/pending-updates.json.

## Not redrawn; flagged to the owner (the source does this today)
1. **Leverage page names Delta Exchange** (Leverage.tsx:95, :143: "Delta Exchange leverage API", "the leverage already set on your Delta Exchange account"). CoinDCX has `leverage_config: true`, so its users see the page with Delta's name. Proposal: the broker's name in place of "Delta Exchange" (words change, not layout).
2. **Rupee pairs shown in dollars.** CoinDCX spot includes INR pairs (BTCINR) as well as USDT pairs, and `makeFormatCurrency` formats every CoinDCX figure as $. WORDS-BY-MARKET.md rule 5 already sets the target (a figure follows its instrument's quote currency); today's code cannot do it per instrument.
3. **CoinDCX quantity is the coin, not contracts.** CoinDCX takes fractional quantities for spot and perpetuals (for example 0.001 BTC; the lot is the venue's quantity step). Delta's derivatives take whole contracts. Approved finding 1 said "crypto derivatives use Contracts"; that is Delta's word. The ticket's quantity word is per venue (see WORDS-BY-MARKET.md).
4. **CoinDCX options are view-only.** The option chain and prices show, but an option order is refused: "{symbol} is a CoinDCX option. OpenAlgo shows its prices and option chain, but CoinDCX has no API for option orders, so place option orders in the CoinDCX app or website." The frontend does not branch on it, so the chain's order buttons lead to that refusal.
5. **The public site's FAQ still lists 36 brokers** (frontend text, not changed in this sync), without CoinDCX.
