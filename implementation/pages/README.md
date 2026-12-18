# Route cards

One card per route declared in `frontend/src/App.tsx`: 120 routes, including the nested and parameterised ones and the three redirects. Each card lists the route's boards by device and look, its Paper components, the approved departures, the places where the app already does it right and a board does not, the market notes, and what a builder must not change.

Board counts are unique artboards. A board drawn for two routes (for example Sandbox Request Monitor, which serves `/analyzer` and `/logs/sandbox`) counts on both.

| Route | Card | Family | Desktop | Tablet | Phone |
| --- | --- | --- | --- | --- | --- |
| `/` | [home](home.md) | public-site | 3 | 3 | 4 |
| `/faq` | [faq](faq.md) | public-site | 4 | 4 | 5 |
| `/setup` | [setup](setup.md) | sign-in | 7 | 4 | 4 |
| `/login` | [login](login.md) | sign-in | 9 | 5 | 5 |
| `/reset-password` | [reset-password](reset-password.md) | sign-in | 12 | 7 | 6 |
| `/download` | [download](download.md) | public-site | 5 | 5 | 4 |
| `/error` | [error](error.md) | sign-in | 4 | 3 | 3 |
| `/rate-limited` | [rate-limited](rate-limited.md) | sign-in | 4 | 4 | 4 |
| `/device` | [device](device.md) | sign-in | 16 | 6 | 7 |
| `/broker` | [broker](broker.md) | sign-in | 15 | 6 | 7 |
| `/broker/config` | [broker-config](broker-config.md) | sign-in | 12 | 6 | 6 |
| `/broker/:broker/totp` | [broker-broker-totp](broker-broker-totp.md) | sign-in | 10 | 4 | 4 |
| `/broker/samco/auth` | [broker-samco-auth](broker-samco-auth.md) | sign-in | 7 | 4 | 4 |
| `/:broker/auth` | [broker-auth](broker-auth.md) | sign-in | 9 | 4 | 4 |
| `/dashboard` | [dashboard](dashboard.md) | books-a | 10 | 11 | 7 |
| `/positions` | [positions](positions.md) | books-a | 14 | 14 | 14 |
| `/orderbook` | [orderbook](orderbook.md) | books-b | 29 | 21 | 21 |
| `/tradebook` | [tradebook](tradebook.md) | books-b | 10 | 13 | 13 |
| `/holdings` | [holdings](holdings.md) | books-a | 6 | 6 | 6 |
| `/search/token` | [search-token](search-token.md) | data | 11 | 11 | 11 |
| `/search` | [search](search.md) | data | 9 | 9 | 9 |
| `/apikey` | [apikey](apikey.md) | account | 9 | 9 | 9 |
| `/platforms` | [platforms](platforms.md) | chartink-platforms | 3 | 3 | 3 |
| `/tradingview` | [tradingview](tradingview.md) | chartink-platforms | 11 | 11 | 11 |
| `/portfolio-backtester` | [portfolio-backtester](portfolio-backtester.md) | portfolio-tools | 9 | 3 | 4 |
| `/portfolio-backtester/results` | [portfolio-backtester-results](portfolio-backtester-results.md) | portfolio-tools | 24 | 3 | 5 |
| `/portfolio` | [portfolio](portfolio.md) | portfolio-tools (redirect) | 0 | 0 | 0 |
| `/sip-backtester` | [sip-backtester](sip-backtester.md) | portfolio-tools | 7 | 3 | 3 |
| `/sip-backtester/results` | [sip-backtester-results](sip-backtester-results.md) | portfolio-tools | 9 | 4 | 4 |
| `/portfolio-analyzer` | [portfolio-analyzer](portfolio-analyzer.md) | portfolio-tools | 10 | 3 | 4 |
| `/sector-rotation` | [sector-rotation](sector-rotation.md) | portfolio-tools | 14 | 5 | 5 |
| `/gocharting` | [gocharting](gocharting.md) | chartink-platforms | 7 | 7 | 7 |
| `/pnl-tracker` | [pnl-tracker](pnl-tracker.md) | books-a | 6 | 6 | 6 |
| `/sandbox` | [sandbox](sandbox.md) | sandbox | 9 | 9 | 9 |
| `/sandbox/mypnl` | [sandbox-mypnl](sandbox-mypnl.md) | sandbox | 8 | 8 | 8 |
| `/sandbox/commissions` | [sandbox-commissions](sandbox-commissions.md) | sandbox | 25 | 25 | 25 |
| `/sandbox/calculator` | [sandbox-calculator](sandbox-calculator.md) | sandbox | 15 | 15 | 15 |
| `/analyzer` | [analyzer](analyzer.md) | logs | 7 | 7 | 8 |
| `/tools` | [tools](tools.md) | options-a | 3 | 3 | 3 |
| `/scalping` | [scalping](scalping.md) | scalping | 15 | 15 | 15 |
| `/optionchain` | [optionchain](optionchain.md) | options-a | 21 | 19 | 16 |
| `/ivchart` | [ivchart](ivchart.md) | options-a | 11 | 11 | 11 |
| `/oitracker` | [oitracker](oitracker.md) | options-a | 11 | 11 | 11 |
| `/oirange` | [oirange](oirange.md) | options-a | 9 | 9 | 9 |
| `/gammadensity` | [gammadensity](gammadensity.md) | options-a | 11 | 11 | 11 |
| `/maxpain` | [maxpain](maxpain.md) | options-a | 10 | 10 | 10 |
| `/straddle` | [straddle](straddle.md) | options-b | 7 | 7 | 7 |
| `/straddlepnl` | [straddlepnl](straddlepnl.md) | options-b | 7 | 7 | 7 |
| `/volsurface` | [volsurface](volsurface.md) | options-b | 7 | 7 | 7 |
| `/gex` | [gex](gex.md) | options-b | 7 | 7 | 7 |
| `/strikeprofile` | [strikeprofile](strikeprofile.md) | options-b | 11 | 11 | 11 |
| `/ivsmile` | [ivsmile](ivsmile.md) | options-b | 8 | 8 | 8 |
| `/oiprofile` | [oiprofile](oiprofile.md) | options-b | 8 | 8 | 8 |
| `/arbitrage` | [arbitrage](arbitrage.md) | options-b | 9 | 9 | 9 |
| `/strategybuilder` | [strategybuilder](strategybuilder.md) | strategy-builder | 27 | 27 | 27 |
| `/strategybuilder/portfolio` | [strategybuilder-portfolio](strategybuilder-portfolio.md) | strategy-builder | 8 | 8 | 8 |
| `/tools/strategy` | [tools-strategy](tools-strategy.md) | strategy-builder (redirect) | 0 | 0 | 0 |
| `/tools/strategy/portfolio` | [tools-strategy-portfolio](tools-strategy-portfolio.md) | strategy-builder (redirect) | 0 | 0 | 0 |
| `/websocket/test` | [websocket-test](websocket-test.md) | developer | 7 | 7 | 7 |
| `/websocket/order` | [websocket-order](websocket-order.md) | developer | 5 | 5 | 5 |
| `/chart/test` | [chart-test](chart-test.md) | developer | 7 | 7 | 7 |
| `/websocket/test/20` | [websocket-test-20](websocket-test-20.md) | developer | 1 | 1 | 1 |
| `/websocket/test/30` | [websocket-test-30](websocket-test-30.md) | developer | 1 | 1 | 1 |
| `/websocket/test/50` | [websocket-test-50](websocket-test-50.md) | developer | 1 | 1 | 1 |
| `/python` | [python](python.md) | python | 14 | 14 | 14 |
| `/python/new` | [python-new](python-new.md) | python | 10 | 10 | 10 |
| `/python/:strategyId/edit` | [python-strategyid-edit](python-strategyid-edit.md) | python | 9 | 9 | 9 |
| `/python/:strategyId/logs` | [python-strategyid-logs](python-strategyid-logs.md) | python | 6 | 6 | 7 |
| `/python/:strategyId/schedule` | [python-strategyid-schedule](python-strategyid-schedule.md) | python | 9 | 9 | 9 |
| `/python/guide` | [python-guide](python-guide.md) | python | 4 | 4 | 4 |
| `/strategy` | [strategy](strategy.md) | strategy-module | 8 | 8 | 8 |
| `/strategy/new` | [strategy-new](strategy-new.md) | strategy-module | 12 | 12 | 12 |
| `/strategy/:strategyId` | [strategy-strategyid](strategy-strategyid.md) | strategy-module | 38 | 38 | 38 |
| `/strategy/:strategyId/edit` | [strategy-strategyid-edit](strategy-strategyid-edit.md) | strategy-module | 6 | 6 | 6 |
| `/chartink` | [chartink](chartink.md) | chartink-platforms | 7 | 7 | 7 |
| `/chartink/new` | [chartink-new](chartink-new.md) | chartink-platforms | 6 | 6 | 6 |
| `/chartink/:strategyId` | [chartink-strategyid](chartink-strategyid.md) | chartink-platforms | 6 | 6 | 6 |
| `/chartink/:strategyId/configure` | [chartink-strategyid-configure](chartink-strategyid-configure.md) | chartink-platforms | 9 | 9 | 9 |
| `/flow` | [flow](flow.md) | flow | 11 | 11 | 11 |
| `/flow/shortcuts` | [flow-shortcuts](flow-shortcuts.md) | flow | 3 | 3 | 3 |
| `/leverage` | [leverage](leverage.md) | account | 9 | 9 | 9 |
| `/admin` | [admin](admin.md) | admin | 5 | 5 | 5 |
| `/admin/freeze` | [admin-freeze](admin-freeze.md) | admin | 9 | 10 | 9 |
| `/admin/holidays` | [admin-holidays](admin-holidays.md) | admin | 8 | 9 | 8 |
| `/admin/timings` | [admin-timings](admin-timings.md) | admin | 6 | 6 | 6 |
| `/admin/diagnostics` | [admin-diagnostics](admin-diagnostics.md) | admin | 9 | 9 | 9 |
| `/admin/remote-mcp` | [admin-remote-mcp](admin-remote-mcp.md) | admin | 9 | 10 | 9 |
| `/admin/device-sign-in` | [admin-device-sign-in](admin-device-sign-in.md) | admin | 8 | 8 | 8 |
| `/telegram` | [telegram](telegram.md) | alerts | 23 | 23 | 23 |
| `/telegram/config` | [telegram-config](telegram-config.md) | alerts | 6 | 6 | 6 |
| `/telegram/users` | [telegram-users](telegram-users.md) | alerts | 7 | 7 | 7 |
| `/telegram/analytics` | [telegram-analytics](telegram-analytics.md) | alerts | 5 | 5 | 5 |
| `/whatsapp` | [whatsapp](whatsapp.md) | alerts | 9 | 9 | 9 |
| `/alerts` | [alerts](alerts.md) | alerts | 10 | 10 | 10 |
| `/slack` | [slack](slack.md) | alerts | 9 | 9 | 9 |
| `/discord` | [discord](discord.md) | alerts | 0 | 0 | 0 |
| `/logs` | [logs](logs.md) | logs | 4 | 4 | 4 |
| `/logs/live` | [logs-live](logs-live.md) | logs | 9 | 9 | 10 |
| `/logs/sandbox` | [logs-sandbox](logs-sandbox.md) | logs | 7 | 7 | 8 |
| `/logs/security` | [logs-security](logs-security.md) | logs | 14 | 14 | 14 |
| `/logs/traffic` | [logs-traffic](logs-traffic.md) | logs | 8 | 8 | 8 |
| `/logs/latency` | [logs-latency](logs-latency.md) | logs | 11 | 11 | 11 |
| `/health` | [health](health.md) | logs | 8 | 8 | 8 |
| `/profile` | [profile](profile.md) | account | 38 | 37 | 37 |
| `/master-contract` | [master-contract](master-contract.md) | data | 9 | 9 | 9 |
| `/action-center` | [action-center](action-center.md) | books-b | 11 | 13 | 13 |
| `/devices` | [devices](devices.md) | account | 11 | 11 | 11 |
| `/playground` | [playground](playground.md) | developer | 11 | 11 | 12 |
| `/trading` | [trading](trading.md) | trading | 18 | 12 | 21 |
| `/agent` | [agent](agent.md) | agent | 18 | 18 | 22 |
| `/agent/c/:conversationId` | [agent-c-conversationid](agent-c-conversationid.md) | agent | 15 | 15 | 19 |
| `/agent/inbox` | [agent-inbox](agent-inbox.md) | agent | 4 | 4 | 4 |
| `/agent/config/:section?` | [agent-config-section](agent-config-section.md) | agent | 41 | 41 | 41 |
| `/agent/config/connectors/:kind/:name` | [agent-config-connectors-kind-name](agent-config-connectors-kind-name.md) | agent | 3 | 3 | 3 |
| `/agent/automations/:bot?` | [agent-automations-bot](agent-automations-bot.md) | agent | 13 | 13 | 14 |
| `/historify` | [historify](historify.md) | data | 13 | 13 | 13 |
| `/historify/charts` | [historify-charts](historify-charts.md) | data | 10 | 10 | 10 |
| `/historify/charts/:symbol` | [historify-charts-symbol](historify-charts-symbol.md) | data | 10 | 10 | 10 |
| `/flow/editor/:id` | [flow-editor-id](flow-editor-id.md) | flow | 18 | 18 | 20 |
| `*` | [not-found](not-found.md) | sign-in | 3 | 3 | 3 |

## Routes with no boards

- `/portfolio`: redirect to `/portfolio-backtester`.
- `/tools/strategy`: redirect to `/strategybuilder`.
- `/tools/strategy/portfolio`: redirect to `/strategybuilder/portfolio`.
- `/discord`: the same page as /slack with `channel="discord"`; build it from the /slack boards.
