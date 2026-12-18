# Component map

Every Paper component in `registry/*.json`, deduplicated by id (503 ids), with the app file it reskins. Paths are relative to `openalgo/frontend/src` and were checked to exist on 19 Dec 2026. The same data is in `component-map.json`.

Read the columns this way:

- **Lane**: the registry file the component first appears in.
- **App files**: the files a builder edits to make the app look like the component. "new layout wrapper, no existing file" means the design adds a wrapper that does not exist yet. "Paper only" means the component documents the design and has no app file.
- A component that names a page file is usually markup inside that page, not a separate React component. Build it there, or extract it only when two pages share it.

| Kind | Components |
| --- | --- |
| ui-primitive | 46 |
| shell | 31 |
| shared-trading | 81 |
| family-component | 144 |
| page | 119 |
| board-furniture | 82 |
| total | 503 |

## UI primitives (46)

The library parts every page uses, and the design tokens. Build these in step 2, after the tokens and fonts.

| Id | Name | Lane | App files | Note |
| --- | --- | --- | --- | --- |
| Ca1D | IconButton | controls | `components/ui/button.tsx` | Icon-only size of the same button. |
| Ca1E | Input | controls | `components/ui/input.tsx` |  |
| Ca1F | Textarea | controls | `components/ui/textarea.tsx` |  |
| Ca1G | SelectTrigger | controls | `components/ui/select.tsx` |  |
| Ca1H | Menu | controls | `components/ui/dropdown-menu.tsx`<br>`components/ui/select.tsx` | Menu surface for dropdowns and select lists. |
| Ca1I | Segmented | controls | new primitive, no existing file | No segmented control exists; pages build one from ui/tabs.tsx or button groups. Add it as a new ui primitive with the same roles the pages use today. |
| Ca1J | Tabs | controls | `components/ui/tabs.tsx` |  |
| Ca1K | Switch | controls | `components/ui/switch.tsx` |  |
| Ca1L | Checkbox | controls | `components/ui/checkbox.tsx` |  |
| Ca1M | Radio | controls | `components/ui/dropdown-menu.tsx` | Radio items live in dropdown-menu.tsx; there is no radio-group ui file. Native radios (EditLegDialog, BoxChartSettingsDialog, agent config) keep their markup with the token styles. |
| Ca1N | Slider | controls | `components/chart/ChartReplayBar.tsx`<br>`components/strategy-builder/Simulators.tsx`<br>`components/trading/DrawingStyleBar.tsx`<br>`components/trading/PlotStyleRow.tsx` | No slider ui file; sliders are hand-built in these files. |
| Ca1O | Field | controls | `components/ui/label.tsx` | Label, helper and error line around a control. |
| CaS | Button | controls | `components/ui/button.tsx` |  |
| Ca1V | Sparkline | data | `components/agent/viz/live.tsx`<br>`components/agent/viz/LiveComboCard.tsx` | Used only by agent cards today. |
| Ca1W | SignedValue | data | `lib/utils.ts` | No component today: pages print signed figures inline with makeFormatCurrency. Restyle the inline spans; the formatter stays. |
| Ca1X | SymbolCell | data | `components/trading/ChartSymbolLink.tsx` |  |
| Ca26 | Stat | data | `components/ui/card.tsx` |  |
| Ca27 | KeyValueList | data | new layout wrapper, no existing file |  |
| Ca28 | Pagination | data | `pages/Logs.tsx`<br>`pages/Search.tsx` | No ui file; pagination is inline in these pages. |
| Ca29 | SectionPanel | data | `components/ui/card.tsx` |  |
| Ca2Z | DataTable | data | `components/ui/table.tsx` | Tables stay real table, tr and td elements (tests pin them). |
| Ca30 | StatStrip | data | `components/ui/card.tsx` | Replaces the count-card rows that pages build from Card. |
| Ca31 | FilterBar | data | new layout wrapper, no existing file |  |
| Ca10 | Skeleton | feedback | `components/ui/skeleton.tsx` |  |
| Ca11 | Progress | feedback | `components/ui/progress.tsx` |  |
| Ca12 | Tooltip | feedback | `components/ui/tooltip.tsx`<br>`components/trading/Tip.tsx` |  |
| Ca13 | Toast | feedback | `components/ui/sonner.tsx` | Restyle only. Position, offset and categories stay in app/providers.tsx and utils/toast.ts. |
| Ca14 | InlineAlert | feedback | `components/ui/alert.tsx` |  |
| Ca15 | Dialog | feedback | `components/ui/dialog.tsx`<br>`components/ui/alert-dialog.tsx` | Footers stack below 640 as the app does today. |
| Ca16 | Popover | feedback | `components/ui/popover.tsx` |  |
| Ca17 | EmptyState | feedback | `components/ui/empty-state.tsx` |  |
| Ca18 | ErrorState | feedback | `components/ErrorBoundary.tsx` | No ui file; pages draw error states inline and ErrorBoundary draws the crash state. |
| CaT | Tag | feedback | `components/ui/badge.tsx` |  |
| CaV | StatusPill | feedback | `components/ui/badge.tsx` | Status words print as the server sends them unless a page passes a case. |
| CaW | CountPill | feedback | `components/ui/badge.tsx` |  |
| CaX | Kbd | feedback | `pages/flow/FlowKeyboardShortcuts.tsx`<br>`pages/python-strategy/EditPythonStrategy.tsx`<br>`components/agent/ContextRing.tsx` | No ui file; kbd elements are inline. |
| CaY | Avatar | feedback | `components/ui/avatar.tsx`<br>`components/layout/AccountControls.tsx` | ui/avatar.tsx is unused today; the profile initial is drawn in AccountControls. |
| CaZ | Spinner | feedback | `components/ui/page-loader.tsx` |  |
| Ca6 | Glyph | icons | `lib/trading/glyphs.tsx`<br>`lib/trading/chromeIcons.ts` | chromeIcons.ts is generated by scripts/generate-chrome-icons.mjs: never edit or format it by hand. |
| Ca8 | ToolGlyph | icons | `lib/trading/drawingToolMetadata.ts`<br>`lib/trading/glyphs.tsx` | drawingToolMetadata.ts is generated: never edit or format it by hand. |
| CaB | Icon | icons | the lucide-react package, no app file | Icons come from the package at the version the app pins. |
| tokens | Design tokens | libfix-chart | `index.css`<br>`lib/trading/chartTheme.ts`<br>`lib/trading/comparisonColors.ts` | Design tokens, not a component. Token names stay; only values change. |
| CaDY | ListSortHeader | libfix-gaps | `components/ui/dropdown-menu.tsx`<br>`pages/Positions.tsx`<br>`pages/OrderBook.tsx`<br>`pages/TradeBook.tsx`<br>`pages/Search.tsx` | Phone header that drives the page's existing sort state; only where the desktop table sorts (decision 46). |
| Cc9G | JsonPane | libfix-gaps | `components/ui/json-editor.tsx` |  |
| Ca7S | PyCodeView | pages-python-small | `components/ui/python-editor.tsx`<br>`components/ui/log-viewer.tsx` | Drawn in the python family. |
| Ca5F | CodeEntry | pages-sign-in | `components/ui/code-boxes.tsx`<br>`pages/BrokerTOTP.tsx` | Box form is ui/code-boxes.tsx (DeviceApprove); field form is the TOTP input. |

## Shell (31)

The app frame. The Paper file has one shell per family (BooksShell, ToolsShell and so on) because Paper cannot share one frame with different props; in code they are all the one shell in `components/layout/Layout.tsx`, except the routes that stay in `FullWidthLayout`.

| Id | Name | Lane | App files | Note |
| --- | --- | --- | --- | --- |
| CaU | ModePlate | feedback | `components/layout/AccountControls.tsx` | Live / Analyze plate inside AccountControls. |
| Ca1Y | AccountControls | libfix-shell | `components/layout/AccountControls.tsx` | One component in the top bar and the /trading toolbar; never fork it. |
| Ca25 | Rail | libfix-shell | `components/layout/Navbar.tsx`<br>`config/navigation.ts`<br>`hooks/useProfileMenuItems.ts` | Same items and routes; only where they sit changes. Capability filtering stays in useProfileMenuItems.ts. |
| Ca2I | TopBar | libfix-shell | `components/layout/Navbar.tsx` |  |
| Ca32 | PhoneTopBar | libfix-shell | `components/layout/Navbar.tsx` |  |
| Ca34 | PhoneMenuSheet | libfix-shell | `components/layout/Navbar.tsx`<br>`components/ui/sheet.tsx` | Today's mobile Navigation Menu sheet. |
| Ca39 | AppShell | libfix-shell | `components/layout/Layout.tsx` | Navbar.test pins `container mx-auto`; update that test in the shell commit, nothing else. |
| Ca5B | SignInFrame | libfix-shell | new layout wrapper, no existing file | Sign-in and system pages have no shell today. |
| Ca6A | BooksShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for books-a and developer boards. |
| Ca6X | AgentShell | libfix-shell | `pages/agent/AgentIndex.tsx`<br>`pages/agent/AgentConfig.tsx`<br>`pages/agent/AgentAutomations.tsx` | Agent routes stay in FullWidthLayout and render the shell parts themselves. |
| Ca70 | ScalpingShell | libfix-shell | `components/layout/Layout.tsx` | Scalping keeps the app rail (decision 11). |
| Ca7J | ToolsShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for the tools families. |
| Ca7Q | PythonShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for python and sandbox touch boards. |
| Ca7V | FlowShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for /flow and /flow/shortcuts. |
| CaCY | TopNavBar | libfix-shell | `components/layout/Navbar.tsx` | The Top bar navigation style. |
| CaCZ | TopBarShell | libfix-shell | `components/layout/Layout.tsx` | App frame when Top bar is the chosen style. |
| CaDO | StratFrame | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for strategy-module touch boards. |
| Cc9B | PlatformsShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for chartink and platforms. |
| Cc9T | AlertsShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for alerts. |
| Cc9U | DataShell | libfix-shell | `components/layout/Layout.tsx`<br>`pages/Historify.tsx`<br>`pages/HistorifyCharts.tsx` | Paper copy of AppShell for data. /historify and /historify/charts stay in FullWidthLayout and render the shell parts themselves. |
| CcA9 | AccountShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for account. |
| CcAV | LogsShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for logs. |
| CcBB | AdminShell | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for admin. |
| CcC5 | BooksBFrame | libfix-shell | `components/layout/Layout.tsx` | Paper copy of AppShell for books-b tablet and phone boards. |
| CaBF | SandboxFrame | pages-sandbox-small | `components/layout/Layout.tsx` | Paper frame for the sandbox pages. |
| Ca2C | UpdateBadge | shell | `components/layout/UpdateBadge.tsx` |  |
| Ca2K | StatusStrip | shell | `components/layout/Footer.tsx` | The status strip absorbs today's footer. |
| Ca2Q | ProfileMenu | shell | `components/layout/AccountControls.tsx`<br>`hooks/useProfileMenuItems.ts`<br>`config/navigation.ts` |  |
| Ca2R | CommandPalette | shell | no existing file; left out of the build (decision 89) |  |
| Ca2S | PageHeader | shell | new layout wrapper, no existing file |  |
| Ca33 | PhoneBottomBar | shell | `components/layout/MobileBottomNav.tsx` |  |

## Shared trading parts (81)

The chart terminal parts used by /trading, and in places by /historify/charts, /scalping, /optionchain and the books. The chart engine (openalgo-charts) draws the canvas; the app skins it through `lib/trading/chartTheme.ts` and the tokens.

| Id | Name | Lane | App files | Note |
| --- | --- | --- | --- | --- |
| Ca1 | ChartCanvas | chart-canvas-2 | `components/chart/OpenAlgoChart.tsx`<br>`lib/trading/chartTheme.ts` | The openalgo-charts engine draws the canvas; the app skins it only through chartTheme.ts and the index.css tokens. |
| Ca63 | ChartTimeNavigator | chart-canvas-2 | `components/chart/OpenAlgoChart.tsx`<br>`lib/trading/chartTheme.ts` | Engine time navigator: themed, not rebuilt. |
| Ca66 | ChartReplayCanvas | chart-canvas-2 | `components/chart/ChartReplayBar.tsx`<br>`components/chart/useChartReplay.ts`<br>`lib/trading/chartTheme.ts` | Bar replay pick and wash: the bar is app markup, the wash is the engine's. |
| Ca69 | ChartDrawingStates | chart-canvas-2 | `lib/trading/chartTheme.ts`<br>`lib/trading/drawTools.tsx` | Engine drawing states in the theme's drawing colour. |
| Ca6C | ChartProfileCanvas | chart-canvas-2 | `lib/trading/profileLayer.ts`<br>`lib/trading/profileSettings.ts`<br>`lib/trading/chartTheme.ts` | Profile chart types (TPO, session volume profile). |
| Ca22 | PaneLegend | chart-pane | `components/trading/ChartPane.tsx`<br>`lib/trading/legend.ts` |  |
| Ca23 | QuickEntry | chart-pane | `components/trading/QuickEntry.tsx`<br>`lib/trading/quickEntry.ts` |  |
| Ca24 | StudyLegendRow | chart-pane | `components/trading/ChartPane.tsx`<br>`lib/trading/legend.ts` |  |
| Ca2G | PaneStateOverlay | chart-pane | `components/trading/ChartStateOverlay.tsx` |  |
| Ca2H | ConfirmOverlay | chart-pane | `components/trading/ChartPane.tsx` | The confirm words come from components/trading/dock/chartOrderRows.ts and stay as they are. |
| Ca2P | ChartPane | chart-pane | `components/trading/ChartPane.tsx` |  |
| Ca35 | ChartGrid | chart-pane | `components/trading/WorkspaceGrid.tsx`<br>`components/trading/GridDividers.tsx`<br>`components/chart/ChartGrid.tsx` |  |
| Ca3D | ChartContextMenu | chart-pane | `components/chart/ChartContextMenu.tsx`<br>`components/chart/menuIcons.tsx` |  |
| Ca3G | DrawingStyleBar | chart-pane | `components/trading/DrawingStyleBar.tsx`<br>`components/trading/DrawingLevelsEditor.tsx` |  |
| Ca3P | WorkspaceReplayBar | chart-pane | `components/trading/WorkspaceReplayBar.tsx` |  |
| Ca3Q | QuickIntervalBox | chart-pane | `components/trading/QuickEntry.tsx`<br>`lib/trading/quickEntry.ts` |  |
| Ca2N | TerminalToolbar | libfix-chart | `components/trading/ChartToolbar.tsx`<br>`components/trading/toolbarStyles.tsx`<br>`pages/Trading.tsx` |  |
| Ca3F | AlertsPanel | libfix-chart | `components/trading/AlertsPanel.tsx` |  |
| Ca3V | DrawingRail | libfix-gaps | `components/trading/DrawingRail.tsx`<br>`components/trading/railStyles.tsx` |  |
| Ca3W | DrawingFlyout | libfix-gaps | `components/trading/DrawingRail.tsx` |  |
| Ca4Z | PhoneChartBottomBar | libfix-gaps | `components/trading/ChartBottomBar.tsx`<br>`lib/trading/bottomBar.ts` |  |
| Ca1Z | DockTabs | libfix-orders | `components/trading/dock/DockShell.tsx` |  |
| Ca20 | DockPnlStrip | libfix-orders | `components/trading/dock/PnlStrip.tsx` |  |
| Ca21 | DockOrdersTable | libfix-orders | `components/trading/dock/OrdersTable.tsx`<br>`components/trading/dock/cells.tsx` |  |
| Ca2B | MarketDepth | libfix-orders | `components/trading/MarketDepthPanel.tsx` |  |
| Ca2F | DockGttTable | libfix-orders | `components/trading/GttTab.tsx` |  |
| Ca2J | Dock | libfix-orders | `components/trading/dock/DockShell.tsx`<br>`components/trading/dock/TradingDock.tsx` |  |
| Ca2Y | PlaceOrderDialog | libfix-orders | `components/trading/PlaceOrderDialog.tsx` |  |
| Ca3A | OrderSheet | libfix-orders | `components/trading/PlaceOrderDialog.tsx` |  |
| Ca52 | PhoneListRow | libfix-orders | `components/trading/dock/OrdersTable.tsx`<br>`components/trading/dock/PositionsTable.tsx`<br>`components/trading/dock/TradesTable.tsx`<br>`pages/Scalping.tsx` | Phone row form of the existing book tables. |
| Ca53 | PhoneOrderTicket | libfix-orders | `components/trading/PlaceOrderDialog.tsx` | Phone form of the same dialog, one ticket for both markets (decision 28). |
| Ca4W | PhoneTerminalBand | libfix-shell | `pages/Trading.tsx` |  |
| Ca2L | PanelShell | library-fixes | `components/trading/panelShell.tsx` |  |
| Ca38 | OptionChainPanel | library-fixes | `components/trading/OptionChainPanel.tsx` |  |
| Ca4X | PhoneChipRow | screen-phone | `pages/Trading.tsx` |  |
| Ca50 | PhoneTradeBar | screen-phone | `pages/Trading.tsx` |  |
| Ca51 | PhoneTabBar | screen-phone | `pages/Trading.tsx` |  |
| Ca3K | ChartTypeMenu | terminal-chrome | `components/trading/ChartToolbar.tsx`<br>`lib/trading/chartTypes.tsx` |  |
| Ca3M | LayoutPicker | terminal-chrome | `pages/Trading.tsx` |  |
| Ca3N | ChartSyncMenu | terminal-chrome | `pages/Trading.tsx` |  |
| Ca3O | SnapshotMenu | terminal-chrome | `components/trading/ChartPane.tsx` |  |
| Ca3U | ComparePopover | terminal-chrome | `components/trading/ComparisonMenu.tsx` |  |
| Ca3X | MagnetFlyout | terminal-chrome | `components/trading/DrawingRail.tsx` |  |
| Ca3Y | RightRail | terminal-chrome | `components/trading/RightRail.tsx` |  |
| Ca43 | ReplayPill | terminal-chrome | `components/trading/WorkspaceReplayBar.tsx`<br>`components/chart/ChartReplayBar.tsx` |  |
| Ca44 | TerminalTip | terminal-chrome | `components/trading/Tip.tsx`<br>`lib/trading/tipPlacement.ts` |  |
| Ca3I | TimeframeMenu | terminal-chrome-2 | `components/trading/TimeframeMenu.tsx` |  |
| Ca42 | ChartBottomBar | terminal-chrome-2 | `components/trading/ChartBottomBar.tsx`<br>`lib/trading/bottomBar.ts` |  |
| Ca6P | PriceScaleMenu | terminal-chrome-2 | `components/trading/PriceScaleMenu.tsx` |  |
| Ca6R | TerminalBootStates | terminal-chrome-2 | `pages/Trading.tsx` |  |
| Ca2A | QuoteHeader | terminal-dialogs | `components/trading/QuoteHeader.tsx` |  |
| Ca3R | SymbolSearchDialog | terminal-dialogs | `components/trading/SymbolSearchDialog.tsx` |  |
| Ca3S | IndicatorPickerDialog | terminal-dialogs | `components/trading/IndicatorPickerDialog.tsx` |  |
| Ca4J | CustomIntervalDialog | terminal-dialogs | `components/trading/TimeframeMenu.tsx` |  |
| Ca4K | WorkspacesDialog | terminal-dialogs | `components/trading/WorkspaceMenu.tsx` |  |
| Ca4L | IndicatorTemplatesDialog | terminal-dialogs | `components/trading/IndicatorTemplates.tsx` |  |
| Ca4I | ChartSettingsDialog | terminal-dialogs-2 | `components/trading/ChartSettingsDialog.tsx` |  |
| Ca56 | AlertEditorDialog | terminal-dialogs-2 | `components/trading/AlertsDialog.tsx` |  |
| Ca57 | PlotStylePopover | terminal-dialogs-2 | `components/trading/PlotStyleRow.tsx` |  |
| Ca58 | IndicatorSettingsDialog | terminal-dialogs-2 | `components/trading/IndicatorSettingsDialog.tsx` |  |
| Ca5C | IndicatorPickState | terminal-dialogs-2 | `components/trading/IndicatorSettingsDialog.tsx` |  |
| Ca5H | BoxChartSettingsDialog | terminal-dialogs-2 | `components/trading/BoxChartSettingsDialog.tsx` |  |
| Ca5L | ChartDataDialog | terminal-dialogs-2 | `components/trading/ChartDataDialog.tsx` |  |
| Ca5N | DrawingTextDialog | terminal-dialogs-2 | `components/trading/DrawingTextDialog.tsx` |  |
| Ca5O | GoToDialog | terminal-dialogs-2 | `components/trading/ChartBottomBar.tsx` |  |
| Ca5Q | TimezoneMenu | terminal-dialogs-2 | `components/trading/ChartBottomBar.tsx`<br>`lib/trading/chartTheme.ts` | The zone list is the engine's menu, opened from the bottom bar clock; theme it, do not rebuild it. |
| Ca5R | ModifyGttDialog | terminal-dialogs-2 | `components/trading/GttTab.tsx` |  |
| Ca2D | DockPositionsTable | terminal-dock | `components/trading/dock/PositionsTable.tsx` |  |
| Ca2E | DockTradesTable | terminal-dock | `components/trading/dock/TradesTable.tsx` |  |
| Ca2U | DockModifyOrderDialog | terminal-dock | `components/trading/dock/ModifyOrderDialog.tsx` |  |
| Ca2V | DockCancelAllDialog | terminal-dock | `components/trading/dock/PnlStrip.tsx` |  |
| Ca2W | DockCloseAllDialog | terminal-dock | `components/trading/dock/PnlStrip.tsx` |  |
| Ca2X | DockClosePositionDialog | terminal-dock | `components/trading/dock/PositionsTable.tsx` |  |
| Ca2M | WatchlistListMenu | terminal-panels | `components/trading/WatchlistPanel.tsx` |  |
| Ca2T | WatchlistPanel | terminal-panels | `components/trading/WatchlistPanel.tsx` |  |
| Ca3J | ObjectsPanel | terminal-panels | `components/trading/ObjectsPanel.tsx` |  |
| Ca3L | DataWindowPanel | terminal-panels | `components/trading/DataWindowPanel.tsx` |  |
| Ca3Z | ScriptPanel | terminal-panels | `components/trading/ScriptPanel.tsx` |  |
| Ca48 | BacktestPanel | terminal-panels | `components/trading/BacktestPanel.tsx`<br>`components/trading/BacktestResultTabs.tsx`<br>`components/trading/BacktestChart.tsx` |  |
| Ca4B | StrategiesPanel | terminal-panels | `components/trading/StrategiesPanel.tsx`<br>`components/trading/StrategyBooks.tsx`<br>`components/trading/StrategyInputs.tsx`<br>`components/trading/ConfirmStop.tsx` |  |
| Ca4E | AgentPanel | terminal-panels | `components/trading/AgentPanel.tsx` |  |

## Family components (144)

Parts that belong to one family of pages. Most are drawn locally in Paper because a shared part lacked a size or slot; in code they are usually markup inside the page file listed.

| Id | Name | Lane | App files | Note |
| --- | --- | --- | --- | --- |
| Ca5A | PublicFooter | libfix-controls | `components/layout/Footer.tsx` | Footer of / and /faq. Inside the app shell the same file becomes StatusStrip Ca2K. |
| Ca5D | PasswordRequirements | libfix-gaps | `pages/Setup.tsx`<br>`pages/ResetPassword.tsx` |  |
| CaCX | NavStyleSection | libfix-gaps | `pages/Profile.tsx` | New Navigation section of the Theme tab (decision 3). |
| Ca1U | ThemeModeTile | libfix-shell | `pages/Profile.tsx` |  |
| Ca36 | ThemeTab | libfix-shell | `pages/Profile.tsx` |  |
| CaCW | NavStyleOption | nav-style | `pages/Profile.tsx` |  |
| CcAB | AccountGlyph | pages-account-small | `pages/Profile.tsx`<br>`pages/ConnectedDevices.tsx` | lucide-react glyphs the curated set lacks. |
| CcAC | SettingsSectionList | pages-account-small | `pages/Profile.tsx` |  |
| CcAD | SettingRow | pages-account-small | `pages/Profile.tsx` |  |
| CcAE | KeyBar | pages-account-small | `pages/ApiKey.tsx` |  |
| CcAF | PasswordChecklist | pages-account-small | `pages/Profile.tsx` |  |
| CcAH | ProfileAccountTab | pages-account-small | `pages/Profile.tsx` |  |
| CcAJ | SettingsLead | pages-account-small | `pages/Profile.tsx` |  |
| CcAK | ProfileBrokerTab | pages-account-small | `pages/Profile.tsx` |  |
| CcAL | ProfileAlertsTab | pages-account-small | `pages/Profile.tsx` |  |
| CcAM | PermissionRow | pages-account-small | `pages/Profile.tsx` |  |
| CcAN | ProfileSystemTab | pages-account-small | `pages/Profile.tsx` |  |
| CcAO | ProfileThemeSection | pages-account-small | `pages/Profile.tsx` |  |
| CcAP | ProfileSmtpTab | pages-account-small | `pages/Profile.tsx` |  |
| CcAR | QrTile | pages-account-small | `pages/Profile.tsx` |  |
| CcAS | ProfileTotpTab | pages-account-small | `pages/Profile.tsx`<br>`components/auth/TwoFactorEnforcement.tsx` |  |
| CcB5 | DeviceRow | pages-account-small | `pages/ConnectedDevices.tsx` |  |
| CaBH | AdminTable | pages-admin-small | `pages/admin/FreezeQty.tsx`<br>`pages/admin/Holidays.tsx`<br>`pages/admin/MarketTimings.tsx`<br>`pages/admin/Diagnostics.tsx`<br>`pages/admin/RemoteMcp.tsx` |  |
| CaBJ | AdminSummaryStrip | pages-admin-small | `pages/admin/FreezeQty.tsx`<br>`pages/admin/Holidays.tsx` |  |
| CaBK | AdminTile | pages-admin-small | `pages/admin/AdminIndex.tsx` |  |
| CaBZ | AdminSettingRow | pages-admin-small | `pages/admin/DeviceSignIn.tsx`<br>`pages/admin/RemoteMcp.tsx` |  |
| CaC0 | AdminMcpClient | pages-admin-small | `pages/admin/RemoteMcp.tsx` |  |
| CcBC | AdminBand | pages-admin-small | `pages/admin/AdminIndex.tsx`<br>`pages/admin/FreezeQty.tsx`<br>`pages/admin/Holidays.tsx`<br>`pages/admin/MarketTimings.tsx`<br>`pages/admin/Diagnostics.tsx`<br>`pages/admin/RemoteMcp.tsx`<br>`pages/admin/DeviceSignIn.tsx` |  |
| Ca6Y | AgentMascot | pages-agent | `components/agent/Mascot.tsx`<br>`components/agent/BotAvatar.tsx` |  |
| Ca6Z | AgentConversations | pages-agent-small | `components/agent/ConversationSidebar.tsx`<br>`components/agent/SidebarTopRow.tsx`<br>`components/agent/BotHistory.tsx` |  |
| Ca72 | AgentApproval | pages-agent-small | `components/agent/ApprovalParts.tsx`<br>`components/agent/Message.tsx`<br>`components/agent/EngineRequestCard.tsx` |  |
| Ca78 | AgentChat | pages-agent-small | `pages/agent/AgentChat.tsx`<br>`components/agent/Composer.tsx`<br>`components/agent/Message.tsx` |  |
| Ca7A | AgentInbox | pages-agent-small | `components/agent/Inbox.tsx` |  |
| Ca7D | AgentConfigNav | pages-agent-small | `pages/agent/AgentConfig.tsx`<br>`components/agent/config/sections.ts` |  |
| Ca7E | AgentModels | pages-agent-small | `components/agent/config/RegisteredModelsTable.tsx`<br>`components/agent/config/ProviderCatalogPanel.tsx`<br>`components/agent/config/AddModelDialog.tsx` |  |
| Ca7F | AgentSettingsGroups | pages-agent-small | `components/agent/config/SettingsList.tsx`<br>`components/agent/config/SettingSwitchRow.tsx`<br>`components/agent/config/SpendLimitRow.tsx`<br>`components/agent/config/TradingRow.tsx` |  |
| Ca7H | AgentAutomations | pages-agent-small | `components/agent/automations/AutomationsPage.tsx`<br>`components/agent/automations/AutomationList.tsx`<br>`components/agent/automations/LimitWarnings.tsx` |  |
| CaCS | AgentEngines | pages-agent-small | `components/agent/config/EngineChats.tsx`<br>`components/agent/config/EngineKeys.tsx`<br>`components/agent/config/EnginesPanel.tsx`<br>`components/agent/config/EngineRetestRow.tsx`<br>`components/agent/config/BackupModelRow.tsx` |  |
| CaCT | AgentSettingsMore | pages-agent-small | `components/agent/config/ChatAppsGroup.tsx`<br>`components/agent/config/DirectFetchSwitch.tsx`<br>`components/agent/config/McpConnectorCard.tsx`<br>`components/agent/config/McpPanel.tsx`<br>`components/agent/config/VoicePanel.tsx`<br>`components/agent/config/WebSearchPanel.tsx`<br>`components/agent/transfer/MoveAgentSection.tsx` |  |
| CaCU | AgentAutomationsMore | pages-agent-small | `components/agent/automations/AutomationsCalendar.tsx`<br>`components/agent/automations/AutomationsPage.tsx` |  |
| CaCV | AgentConnectorPage | pages-agent-small | `components/agent/config/McpConnectorPage.tsx`<br>`components/agent/config/McpOverview.tsx` |  |
| CaDM | AgentModelMenu | pages-agent-small | `components/agent/ModelPicker.tsx`<br>`lib/agent/typedModel.ts` |  |
| CaDN | AgentViewCard | pages-agent-small | `components/agent/mcpApps/McpAppCard.tsx` |  |
| CaDL | AlertsPanel | pages-alerts-small | `pages/alerts/AlertsIndex.tsx`<br>`pages/alerts/WebhookChannelSetup.tsx`<br>`pages/telegram/TelegramIndex.tsx`<br>`pages/telegram/TelegramConfig.tsx`<br>`pages/telegram/TelegramUsers.tsx`<br>`pages/telegram/TelegramAnalytics.tsx`<br>`pages/whatsapp/WhatsAppIndex.tsx` | Tablet and phone panel. |
| Cc9V | AlertsPageBand | pages-alerts-small | `pages/alerts/AlertsIndex.tsx`<br>`pages/alerts/WebhookChannelSetup.tsx`<br>`pages/telegram/TelegramIndex.tsx`<br>`pages/telegram/TelegramConfig.tsx`<br>`pages/telegram/TelegramUsers.tsx`<br>`pages/telegram/TelegramAnalytics.tsx`<br>`pages/whatsapp/WhatsAppIndex.tsx` |  |
| Cc9W | AlertChannelCell | pages-alerts-small | `pages/alerts/AlertsIndex.tsx` |  |
| Cc9X | AlertRoutingGrid | pages-alerts-small | `pages/alerts/AlertsIndex.tsx` |  |
| CcA0 | AlertsStepList | pages-alerts-small | `pages/alerts/WebhookChannelSetup.tsx`<br>`pages/telegram/TelegramConfig.tsx` |  |
| CcA2 | TelegramCommandBars | pages-alerts-small | `pages/telegram/TelegramAnalytics.tsx` |  |
| CcA6 | TelegramUserTable | pages-alerts-small | `pages/telegram/TelegramUsers.tsx`<br>`pages/telegram/TelegramAnalytics.tsx` |  |
| CaD3 | BooksATable | pages-books-a-small | `pages/Positions.tsx`<br>`pages/Holdings.tsx` | Tablet table. |
| CaD4 | BooksPhoneRow | pages-books-a-small | `pages/Positions.tsx`<br>`pages/Holdings.tsx` | Phone row. |
| Ca6F | BooksBFilters | pages-books-b-small | `pages/OrderBook.tsx`<br>`pages/TradeBook.tsx` |  |
| Ca6I | BooksBTable | pages-books-b-small | `pages/OrderBook.tsx`<br>`pages/TradeBook.tsx`<br>`pages/ActionCenter.tsx`<br>`components/trading/GttTab.tsx` |  |
| Ca6N | BooksBSummary | pages-books-b-small | `pages/OrderBook.tsx`<br>`pages/TradeBook.tsx`<br>`pages/ActionCenter.tsx` |  |
| CcC6 | BooksBSheet | pages-books-b-small | `pages/OrderBook.tsx`<br>`pages/TradeBook.tsx`<br>`components/trading/GttTab.tsx`<br>`pages/Positions.tsx` | Build on the app's Dialog (follow-up results). |
| Cc9D | PlatformsNotice | pages-chartink-platforms | `pages/TradingView.tsx`<br>`pages/GoCharting.tsx`<br>`pages/chartink/ChartinkIndex.tsx`<br>`pages/chartink/ViewChartinkStrategy.tsx` |  |
| Cc9E | CodeField | pages-chartink-platforms | `pages/TradingView.tsx`<br>`pages/GoCharting.tsx`<br>`pages/chartink/ViewChartinkStrategy.tsx` |  |
| Cc9F | CopyChip | pages-chartink-platforms | `pages/chartink/ChartinkIndex.tsx` |  |
| Cc9H | PlatformTile | pages-chartink-platforms | `pages/Platforms.tsx` |  |
| Cc9J | SymbolResults | pages-chartink-platforms | `components/ui/command.tsx`<br>`pages/TradingView.tsx`<br>`pages/GoCharting.tsx`<br>`pages/chartink/ConfigureChartinkSymbols.tsx` | The command variant is the ui/command.tsx popover. |
| CbD7 | PlatformsPanel | pages-chartink-platforms-small | `pages/TradingView.tsx`<br>`pages/GoCharting.tsx`<br>`pages/chartink/ChartinkIndex.tsx`<br>`pages/chartink/NewChartinkStrategy.tsx`<br>`pages/chartink/ViewChartinkStrategy.tsx`<br>`pages/chartink/ConfigureChartinkSymbols.tsx` | Tablet and phone panel. |
| CbD8 | MappingRows | pages-chartink-platforms-small | `pages/chartink/ViewChartinkStrategy.tsx`<br>`pages/chartink/ConfigureChartinkSymbols.tsx` |  |
| Cc9C | PlatformsPageBand | pages-chartink-platforms-small | `pages/Platforms.tsx`<br>`pages/TradingView.tsx`<br>`pages/GoCharting.tsx`<br>`pages/chartink/ChartinkIndex.tsx`<br>`pages/chartink/NewChartinkStrategy.tsx`<br>`pages/chartink/ViewChartinkStrategy.tsx`<br>`pages/chartink/ConfigureChartinkSymbols.tsx` |  |
| Cc9K | WebhookBuilder | pages-chartink-platforms-small | `pages/TradingView.tsx`<br>`pages/GoCharting.tsx` |  |
| Cc9N | StrategyTable | pages-chartink-platforms-small | `pages/chartink/ChartinkIndex.tsx` |  |
| Cc9O | KeywordReference | pages-chartink-platforms-small | `pages/chartink/ChartinkIndex.tsx` |  |
| Cc9Y | DataGrid | pages-data-small | `pages/Historify.tsx`<br>`pages/Search.tsx` |  |
| Ca7W | FlowWorkflowRow | pages-flow-small | `pages/flow/FlowIndex.tsx` |  |
| Ca7X | FlowWebhookDialog | pages-flow-small | `pages/flow/FlowIndex.tsx` |  |
| Cc81 | FlowNode | pages-flow-small | `components/flow/nodes/BaseNode.tsx` | Every node file in components/flow/nodes renders through BaseNode. |
| Cc83 | FlowPalette | pages-flow-small | `components/flow/panels/NodePalette.tsx` |  |
| Cc85 | FlowCanvas | pages-flow-small | `pages/flow/FlowEditor.tsx`<br>`components/flow/edges/InsertableEdge.tsx` |  |
| Cc88 | FlowInspector | pages-flow-small | `components/flow/panels/ConfigPanel.tsx`<br>`components/flow/panels/OrderFields.tsx`<br>`components/flow/panels/TemplatableField.tsx` |  |
| Cc8B | FlowLogDock | pages-flow-small | `components/flow/panels/ExecutionLogPanel.tsx` |  |
| CcC9 | FlowSheet | pages-flow-small | `pages/flow/FlowIndex.tsx`<br>`pages/flow/FlowEditor.tsx`<br>`pages/Historify.tsx`<br>`pages/HistorifyCharts.tsx`<br>`pages/Token.tsx` | Build on the app's Dialog and Sheet (follow-up results). |
| CcCA | FlowTouchMenu | pages-flow-small | `pages/flow/FlowIndex.tsx`<br>`pages/flow/FlowEditor.tsx`<br>`components/ui/dropdown-menu.tsx` |  |
| CaBT | MetricLineChart | pages-logs | `pages/HealthMonitor.tsx` |  |
| CcB1 | HubTile | pages-logs | `pages/LogsIndex.tsx` |  |
| CaDA | LogListRow | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx` | Phone row. |
| CaDB | LogsPanel | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx`<br>`pages/HealthMonitor.tsx` | Phone panel. |
| CaDC | LogsSheet | pages-logs-small | `components/ui/sheet.tsx`<br>`pages/Logs.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/LatencyDashboard.tsx` | Phone bottom sheet. |
| CaDD | LogsTabStrip | pages-logs-small | `pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx` |  |
| CcAW | LogsPageBand | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx`<br>`pages/HealthMonitor.tsx` |  |
| CcAX | DateField | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx` |  |
| CcAY | LogsFilterBand | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx` |  |
| CcAZ | LogTable | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx` |  |
| CcB0 | JsonPair | pages-logs-small | `pages/Logs.tsx`<br>`pages/Analyzer.tsx` |  |
| CcB6 | LogsStatStrip | pages-logs-small | `pages/Analyzer.tsx`<br>`pages/monitoring/SecurityDashboard.tsx`<br>`pages/monitoring/TrafficDashboard.tsx`<br>`pages/monitoring/LatencyDashboard.tsx`<br>`pages/HealthMonitor.tsx` |  |
| CcB9 | InfoDialog | pages-logs-small | `components/ui/dialog.tsx`<br>`pages/Analyzer.tsx`<br>`pages/monitoring/LatencyDashboard.tsx` |  |
| Ca7K | ToolTile | pages-options-a-small | `pages/Tools.tsx`<br>`lib/tools.ts` |  |
| Ca7M | OptionChainTable | pages-options-a-small | `pages/OptionChain.tsx`<br>`components/option-chain/ColumnConfigDropdown.tsx`<br>`components/option-chain/ColumnReorderPanel.tsx`<br>`components/option-chain/BarSettingsDropdown.tsx`<br>`components/option-chain/ViewModeToggle.tsx` |  |
| CaD5 | ToolFigureScroll | pages-options-a-small | `pages/OptionChain.tsx`<br>`pages/OITracker.tsx`<br>`pages/OIRange.tsx`<br>`pages/MaxPain.tsx`<br>`pages/GammaDensity.tsx` |  |
| Cc82 | ToolPlot | pages-options-a-small | `pages/OITracker.tsx`<br>`pages/OIRange.tsx`<br>`pages/MaxPain.tsx`<br>`pages/IVChart.tsx`<br>`pages/GammaDensity.tsx` |  |
| Cc86 | ToolControlBand | pages-options-a-small | `pages/StraddleChart.tsx`<br>`pages/GEXDashboard.tsx`<br>`pages/StrikeProfile.tsx`<br>`pages/IVSmile.tsx`<br>`pages/OIProfile.tsx` |  |
| CaCN | IvSmilePlot | pages-options-b-small | `pages/IVSmile.tsx` |  |
| CaCP | OiProfileFigure | pages-options-b-small | `pages/OIProfile.tsx` |  |
| CaD6 | ToolSheet | pages-options-b-small | `components/ui/sheet.tsx`<br>`pages/StrikeProfile.tsx`<br>`pages/StraddleChart.tsx`<br>`pages/Arbitrage.tsx` | Phone bottom sheet. |
| CbCB | StrikeProfilePane | pages-options-b-small | `pages/StrikeProfile.tsx` |  |
| Cc8J | ToolAutoToggle | pages-options-b-small | `pages/StrikeProfile.tsx` |  |
| Cc8K | SeriesLegendItem | pages-options-b-small | `pages/StraddleChart.tsx`<br>`pages/CustomStraddle.tsx`<br>`pages/GEXDashboard.tsx`<br>`pages/IVSmile.tsx` |  |
| Cc8M | ToolTable | pages-options-b-small | `pages/GEXDashboard.tsx`<br>`pages/IVSmile.tsx`<br>`pages/Arbitrage.tsx` |  |
| Cc8Q | StraddlePlot | pages-options-b-small | `pages/StraddleChart.tsx`<br>`pages/CustomStraddle.tsx` |  |
| Cc96 | ToolStatStrip | pages-options-b-small | `pages/GEXDashboard.tsx`<br>`pages/IVSmile.tsx`<br>`pages/OIProfile.tsx` |  |
| Cc97 | GexBars | pages-options-b-small | `pages/GEXDashboard.tsx` |  |
| CaDU | BacktestReportTabs | pages-portfolio-tools | `pages/PortfolioBacktesterResults.tsx` |  |
| Cc8N | PortfolioToolHeader | pages-portfolio-tools | `pages/PortfolioBacktester.tsx`<br>`pages/PortfolioBacktesterResults.tsx`<br>`pages/SipBacktester.tsx`<br>`pages/SipBacktesterResults.tsx`<br>`pages/PortfolioAnalyzer.tsx`<br>`pages/SectorRotation.tsx` |  |
| Cc8X | ResultChart | pages-portfolio-tools | `components/portfolio/PortfolioLineChart.tsx`<br>`components/portfolio/EoyChart.tsx`<br>`pages/SipBacktesterResults.tsx` |  |
| Cc93 | HeadlineStrip | pages-portfolio-tools | `pages/PortfolioBacktesterResults.tsx`<br>`pages/SipBacktesterResults.tsx` |  |
| Cc8O | PortfolioCostsPanel | pages-portfolio-tools-small | `components/portfolio/ChargeControls.tsx` |  |
| Cc8Y | ReturnsHeatmap | pages-portfolio-tools-small | `components/portfolio/MonthlyReturnsHeatmap.tsx`<br>`components/portfolio/WeeklyReturnsHeatmap.tsx`<br>`pages/SipBacktesterResults.tsx`<br>`pages/PortfolioAnalyzer.tsx` |  |
| Ca59 | PublicHeader | pages-public-site-small | `pages/Home.tsx`<br>`pages/Faq.tsx` |  |
| Ca6Q | PublicMenuSheet | pages-public-site-small | `pages/Home.tsx`<br>`pages/Faq.tsx`<br>`components/ui/sheet.tsx` |  |
| Ca7R | PyStatusPill | pages-python-small | `pages/python-strategy/PythonStrategyIndex.tsx` | Retired: no board places it. Build StatusPill CaV instead. |
| Ca7T | PyRunAllDayRow | pages-python-small | `pages/python-strategy/RunAllDaySwitch.tsx` |  |
| Ca7U | PyDayChips | pages-python-small | `pages/python-strategy/SchedulePythonStrategy.tsx`<br>`pages/python-strategy/NewPythonStrategy.tsx` |  |
| CaBD | SandboxSectionNav | pages-sandbox-small | `pages/Sandbox.tsx`<br>`pages/SandboxPnL.tsx`<br>`pages/SandboxCommissions.tsx`<br>`pages/SandboxCalculator.tsx` | Replaces the header link buttons; same links. |
| CaBG | SandboxPageBand | pages-sandbox-small | `pages/Sandbox.tsx`<br>`pages/SandboxPnL.tsx`<br>`pages/SandboxCommissions.tsx`<br>`pages/SandboxCalculator.tsx` |  |
| CaBI | SandboxSettingRow | pages-sandbox-small | `pages/Sandbox.tsx` |  |
| CaBV | SandboxChargesPlan | pages-sandbox-small | `pages/SandboxCommissions.tsx` |  |
| CaBW | SandboxChargesReport | pages-sandbox-small | `pages/SandboxCommissions.tsx` |  |
| CaC2 | SandboxCalcCard | pages-sandbox-small | `pages/SandboxCalculator.tsx` |  |
| CaDI | SandboxPanel | pages-sandbox-small | `pages/Sandbox.tsx`<br>`pages/SandboxPnL.tsx`<br>`pages/SandboxCommissions.tsx`<br>`pages/SandboxCalculator.tsx` | Tablet and phone panel. |
| CaDJ | SandboxTable | pages-sandbox-small | `pages/SandboxPnL.tsx`<br>`pages/SandboxCommissions.tsx` |  |
| CaDK | SandboxListRow | pages-sandbox-small | `pages/SandboxPnL.tsx`<br>`pages/SandboxCommissions.tsx` |  |
| Ca71 | ScalpRangeBar | pages-scalping | `pages/Scalping.tsx` |  |
| Ca74 | ScalpOrderButton | pages-scalping | `pages/Scalping.tsx` |  |
| Ca73 | LegQuote | pages-scalping-small | `pages/Scalping.tsx` |  |
| Ca75 | ScalpChartPane | pages-scalping-small | `components/scalping/ScalpChart.tsx` |  |
| Ca77 | ScalpBooks | pages-scalping-small | `pages/Scalping.tsx` |  |
| Ca79 | ScalpSetSLDialog | pages-scalping-small | `components/scalping/SetSLDialog.tsx` |  |
| Ca5G | QuickLinkList | pages-sign-in | `pages/ServerError.tsx`<br>`pages/NotFound.tsx` |  |
| Ca5S | BrokerCard | pages-sign-in-small | `pages/BrokerSelect.tsx` |  |
| CaDV | WarningDialog | pages-sign-in-small | `components/auth/BrokerSwitchConfirm.tsx`<br>`pages/BrokerConfig.tsx` |  |
| Cc8P | SbPayoffPlot | pages-strategy-builder-small | `components/strategy-builder/PayoffChart.tsx` |  |
| Cc8S | SbSymbolBand | pages-strategy-builder-small | `components/strategy-builder/SymbolHeader.tsx` |  |
| Cc8U | SbLibrary | pages-strategy-builder-small | `components/strategy-builder/TemplateGrid.tsx`<br>`components/strategy-builder/ManualLegBuilder.tsx` |  |
| Cc8V | SbPositions | pages-strategy-builder-small | `components/strategy-builder/PositionsPanel.tsx` |  |
| Cc8Z | SbSeriesTab | pages-strategy-builder-small | `components/strategy-builder/StrategyChartTab.tsx`<br>`components/strategy-builder/StrategyChartShell.tsx`<br>`components/strategy-builder/MultiStrikeOITab.tsx` |  |
| Cc92 | SbAnalysis | pages-strategy-builder-small | `pages/StrategyBuilder.tsx`<br>`components/strategy-builder/GreeksTab.tsx`<br>`components/strategy-builder/PnLTab.tsx`<br>`components/strategy-builder/Simulators.tsx` |  |
| Cc94 | SbDialog | pages-strategy-builder-small | `components/strategy-builder/TemplateDialog.tsx`<br>`components/strategy-builder/EditLegDialog.tsx`<br>`components/strategy-builder/SaveStrategyDialog.tsx`<br>`components/trading/ExecuteBasketDialog.tsx` |  |
| CaDP | StratPanel | pages-strategy-module-small | `pages/strategy/List.tsx`<br>`pages/strategy/Wizard.tsx`<br>`pages/strategy/Detail.tsx`<br>`pages/strategy/Edit.tsx` |  |
| CaDQ | StratTable | pages-strategy-module-small | `pages/strategy/List.tsx`<br>`pages/strategy/Detail.tsx` |  |
| Ca2O | AccentTile | theme-tab | `pages/Profile.tsx` |  |

## Pages (119)

One Paper component per page body. Touch bodies (names ending in Touch, Small, Tablet or Phone) are the tablet and phone layouts of the same page file.

| Id | Name | Lane | App files | Note |
| --- | --- | --- | --- | --- |
| CaDG | SearchResultsTouch | libfix-gaps | `pages/Search.tsx` | Touch body of /search. |
| CcAI | PageProfile | pages-account-small | `pages/Profile.tsx` |  |
| CcB4 | PageApiKey | pages-account-small | `pages/ApiKey.tsx` |  |
| CcB7 | PageDevices | pages-account-small | `pages/ConnectedDevices.tsx`<br>`components/devices/SignInOff.tsx` |  |
| CcBA | PageLeverage | pages-account-small | `pages/Leverage.tsx` |  |
| CaBL | PageAdmin | pages-admin-small | `pages/admin/AdminIndex.tsx` |  |
| CaBO | PageFreezeQty | pages-admin-small | `pages/admin/FreezeQty.tsx` |  |
| CaBQ | PageHolidays | pages-admin-small | `pages/admin/Holidays.tsx` |  |
| CaBS | PageMarketTimings | pages-admin-small | `pages/admin/MarketTimings.tsx` |  |
| CaBX | PageDiagnostics | pages-admin-small | `pages/admin/Diagnostics.tsx`<br>`pages/admin/webServerSummary.ts` |  |
| CaC1 | PageRemoteMcp | pages-admin-small | `pages/admin/RemoteMcp.tsx` |  |
| CaC4 | PageDeviceSignIn | pages-admin-small | `pages/admin/DeviceSignIn.tsx` |  |
| Ca7B | PageAgent | pages-agent-small | `pages/agent/AgentIndex.tsx` |  |
| Ca7G | PageAgentConfig | pages-agent-small | `pages/agent/AgentConfig.tsx` |  |
| Ca7I | PageAgentAutomations | pages-agent-small | `pages/agent/AgentAutomations.tsx` |  |
| Cc9Z | PageAlerts | pages-alerts-small | `pages/alerts/AlertsIndex.tsx` |  |
| CcA1 | PageWebhookChannel | pages-alerts-small | `pages/alerts/WebhookChannelSetup.tsx` |  |
| CcA4 | PageTelegram | pages-alerts-small | `pages/telegram/TelegramIndex.tsx` |  |
| CcA5 | PageTelegramConfig | pages-alerts-small | `pages/telegram/TelegramConfig.tsx` |  |
| CcA7 | PageTelegramUsers | pages-alerts-small | `pages/telegram/TelegramUsers.tsx` |  |
| CcA8 | PageTelegramAnalytics | pages-alerts-small | `pages/telegram/TelegramAnalytics.tsx` |  |
| CcAA | PageWhatsApp | pages-alerts-small | `pages/whatsapp/WhatsAppIndex.tsx` |  |
| Ca6B | PagePositions | pages-books-a-small | `pages/Positions.tsx` |  |
| Ca6D | PageHoldings | pages-books-a-small | `pages/Holdings.tsx` | The HoldingsRoute guard in App.tsx stays. |
| Ca6E | PageDashboard | pages-books-a-small | `pages/Dashboard.tsx` |  |
| Ca6H | PagePnlTracker | pages-books-a-small | `pages/PnLTracker.tsx` |  |
| Ca6O | PageOrderBook | pages-books-b-small | `pages/OrderBook.tsx`<br>`components/trading/GttTab.tsx` |  |
| Ca7N | PageTradeBook | pages-books-b-small | `pages/TradeBook.tsx` |  |
| Ca7O | PageActionCenter | pages-books-b-small | `pages/ActionCenter.tsx` |  |
| Cc9I | PagePlatforms | pages-chartink-platforms-small | `pages/Platforms.tsx` |  |
| Cc9L | PageTradingView | pages-chartink-platforms-small | `pages/TradingView.tsx` |  |
| Cc9M | PageGoCharting | pages-chartink-platforms-small | `pages/GoCharting.tsx` |  |
| Cc9P | PageChartinkIndex | pages-chartink-platforms-small | `pages/chartink/ChartinkIndex.tsx` |  |
| Cc9Q | PageChartinkNew | pages-chartink-platforms-small | `pages/chartink/NewChartinkStrategy.tsx` |  |
| Cc9R | PageChartinkView | pages-chartink-platforms-small | `pages/chartink/ViewChartinkStrategy.tsx` |  |
| Cc9S | PageChartinkConfigure | pages-chartink-platforms-small | `pages/chartink/ConfigureChartinkSymbols.tsx` |  |
| CaD9 | HistorifyTouch | pages-data-small | `pages/Historify.tsx` | Touch body of /historify. |
| CaDE | HistorifyChartsTouch | pages-data-small | `pages/HistorifyCharts.tsx`<br>`components/historify/HistorifyChartPane.tsx` | Touch body of /historify/charts. |
| CaDF | SymbolSearchTouch | pages-data-small | `pages/Token.tsx` | Touch body of the Symbol Search form (/search/token). |
| CaDH | MasterContractTouch | pages-data-small | `pages/MasterContract.tsx` | Touch body of /master-contract. |
| CcA3 | PageHistorify | pages-data-small | `pages/Historify.tsx` |  |
| CcAG | PageHistorifyCharts | pages-data-small | `pages/HistorifyCharts.tsx`<br>`components/historify/HistorifyChartPane.tsx` |  |
| CcAQ | PageSymbolSearch | pages-data-small | `pages/Token.tsx` |  |
| CcAT | PageSearchResults | pages-data-small | `pages/Search.tsx` |  |
| CcAU | PageMasterContract | pages-data-small | `pages/MasterContract.tsx` |  |
| CaCK | PageChartTest | pages-developer-small | `pages/ChartTest.tsx` |  |
| CaCM | PageWebsocketOrder | pages-developer-small | `pages/WebSocketOrder.tsx` |  |
| CaCO | PageWebsocketTest | pages-developer-small | `pages/WebSocketTest.tsx` |  |
| CaCQ | PagePlayground | pages-developer-small | `pages/Playground.tsx`<br>`components/playground/WebSocketTesterPanel.tsx`<br>`components/playground/ConnectionPanel.tsx`<br>`components/playground/MessageComposer.tsx`<br>`components/playground/MessageLog.tsx` |  |
| Ca7Z | PageFlowIndex | pages-flow-small | `pages/flow/FlowIndex.tsx` |  |
| Cc8H | PageFlowEditor | pages-flow-small | `pages/flow/FlowEditor.tsx` |  |
| Cc8I | PageFlowShortcuts | pages-flow-small | `pages/flow/FlowKeyboardShortcuts.tsx` |  |
| CaBE | PageSecurity | pages-logs-small | `pages/monitoring/SecurityDashboard.tsx` |  |
| CaBN | PageTraffic | pages-logs-small | `pages/monitoring/TrafficDashboard.tsx` |  |
| CaBR | PageLatency | pages-logs-small | `pages/monitoring/LatencyDashboard.tsx` |  |
| CaBU | PageHealth | pages-logs-small | `pages/HealthMonitor.tsx` |  |
| CcB2 | PageLogsIndex | pages-logs-small | `pages/LogsIndex.tsx` |  |
| CcB3 | PageLiveLogs | pages-logs-small | `pages/Logs.tsx` |  |
| CcB8 | PageSandboxLogs | pages-logs-small | `pages/Analyzer.tsx` |  |
| Ca7L | PageTools | pages-options-a-small | `pages/Tools.tsx` |  |
| Ca7P | PageOptionChain | pages-options-a-small | `pages/OptionChain.tsx` |  |
| Cc87 | PageOITracker | pages-options-a-small | `pages/OITracker.tsx` |  |
| Cc89 | PageOIRange | pages-options-a-small | `pages/OIRange.tsx` |  |
| Cc8A | PageMaxPain | pages-options-a-small | `pages/MaxPain.tsx` |  |
| Cc8C | PageOptionGreeks | pages-options-a-small | `pages/IVChart.tsx` |  |
| Cc8F | PageGammaDensity | pages-options-a-small | `pages/GammaDensity.tsx` |  |
| CbCC | PageStrikeProfile | pages-options-b-small | `pages/StrikeProfile.tsx` |  |
| CbCE | PageIvSmile | pages-options-b-small | `pages/IVSmile.tsx` |  |
| CbCF | PageOiProfile | pages-options-b-small | `pages/OIProfile.tsx` |  |
| CbCH | PageArbitrage | pages-options-b-small | `pages/Arbitrage.tsx` |  |
| Cc8T | PageStraddleChart | pages-options-b-small | `pages/StraddleChart.tsx` |  |
| Cc8W | PageStraddlePnl | pages-options-b-small | `pages/CustomStraddle.tsx` |  |
| Cc91 | PageVolSurface | pages-options-b-small | `pages/VolSurface.tsx` |  |
| Cc98 | PageGexDashboard | pages-options-b-small | `pages/GEXDashboard.tsx` |  |
| CaCR | PageSectorRotation | pages-portfolio-tools-small | `pages/SectorRotation.tsx`<br>`components/sector-rotation/InstrumentSearch.tsx` |  |
| CbCD | PageSipBacktesterResults | pages-portfolio-tools-small | `pages/SipBacktesterResults.tsx` |  |
| CbCG | PagePortfolioAnalyzer | pages-portfolio-tools-small | `pages/PortfolioAnalyzer.tsx` |  |
| Cc8R | PagePortfolioBacktester | pages-portfolio-tools-small | `pages/PortfolioBacktester.tsx` |  |
| Cc90 | PagePortfolioBacktesterResults | pages-portfolio-tools-small | `pages/PortfolioBacktesterResults.tsx` |  |
| Cc99 | PageSipBacktester | pages-portfolio-tools-small | `pages/SipBacktester.tsx` |  |
| Ca5E | PageHome | pages-public-site-small | `pages/Home.tsx` |  |
| Ca5K | PageFaq | pages-public-site-small | `pages/Faq.tsx`<br>`components/ui/accordion.tsx` | The questions are ui/accordion.tsx items. |
| Ca5T | PageDownload | pages-public-site-small | `pages/Download.tsx` |  |
| Ca7Y | PagePythonStrategies | pages-python-small | `pages/python-strategy/PythonStrategyIndex.tsx` |  |
| Cc80 | PagePythonNew | pages-python-small | `pages/python-strategy/NewPythonStrategy.tsx` |  |
| Cc84 | PagePythonEdit | pages-python-small | `pages/python-strategy/EditPythonStrategy.tsx` |  |
| Cc8D | PagePythonLogs | pages-python-small | `pages/python-strategy/PythonStrategyLogs.tsx` |  |
| Cc8E | PagePythonSchedule | pages-python-small | `pages/python-strategy/SchedulePythonStrategy.tsx` |  |
| Cc8G | PagePythonGuide | pages-python-small | `pages/python-strategy/PythonStrategyGuide.tsx`<br>`components/ui/accordion.tsx` | The FAQ is ui/accordion.tsx items. |
| CaBM | PageSandboxConfig | pages-sandbox-small | `pages/Sandbox.tsx` |  |
| CaBP | PageSandboxPnl | pages-sandbox-small | `pages/SandboxPnL.tsx` |  |
| CaBY | PageSandboxCharges | pages-sandbox-small | `pages/SandboxCommissions.tsx` |  |
| CaC3 | PageSandboxCalculator | pages-sandbox-small | `pages/SandboxCalculator.tsx` |  |
| Ca7C | PageScalping | pages-scalping-small | `pages/Scalping.tsx` |  |
| CcC7 | ScalpTablet | pages-scalping-small | `pages/Scalping.tsx` | Tablet body of /scalping. |
| CcC8 | ScalpPhone | pages-scalping-small | `pages/Scalping.tsx` | Phone body of /scalping. |
| Ca5I | PageLogin | pages-sign-in-small | `pages/Login.tsx` |  |
| Ca5J | PageSetup | pages-sign-in-small | `pages/Setup.tsx` |  |
| Ca5M | PageResetPassword | pages-sign-in-small | `pages/ResetPassword.tsx` |  |
| Ca5P | PageDeviceApprove | pages-sign-in-small | `pages/DeviceApprove.tsx` |  |
| Ca5U | PageBrokerSelect | pages-sign-in-small | `pages/BrokerSelect.tsx` |  |
| Ca5V | PageBrokerConfig | pages-sign-in-small | `pages/BrokerConfig.tsx` |  |
| Ca5W | PageBrokerTOTP | pages-sign-in-small | `pages/BrokerTOTP.tsx` |  |
| Ca5X | PageSamcoAuth | pages-sign-in-small | `pages/SamcoAuth.tsx` |  |
| Ca5Y | PageServerError | pages-sign-in-small | `pages/ServerError.tsx` |  |
| Ca5Z | PageNotFound | pages-sign-in-small | `pages/NotFound.tsx` |  |
| Ca60 | PageRateLimited | pages-sign-in-small | `pages/RateLimited.tsx` |  |
| Cc95 | PageStrategyBuilder | pages-strategy-builder-small | `pages/StrategyBuilder.tsx` |  |
| Cc9A | PageStrategyPortfolio | pages-strategy-builder-small | `pages/StrategyPortfolio.tsx` |  |
| CaCI | PageStrategyList | pages-strategy-module-small | `pages/strategy/List.tsx` |  |
| CaCJ | PageStrategyWizard | pages-strategy-module-small | `pages/strategy/Wizard.tsx`<br>`pages/strategy/Edit.tsx` |  |
| CaCL | PageStrategyDetail | pages-strategy-module-small | `pages/strategy/Detail.tsx` |  |
| CaDR | StrategyListSmall | pages-strategy-module-small | `pages/strategy/List.tsx` | Tablet and phone body of /strategy. |
| CaDS | StrategyWizardSmall | pages-strategy-module-small | `pages/strategy/Wizard.tsx`<br>`pages/strategy/Edit.tsx` | Tablet and phone body of the wizard. |
| CaDT | StrategyDetailSmall | pages-strategy-module-small | `pages/strategy/Detail.tsx` | Tablet and phone body of /strategy/:strategyId. |
| Ca4V | TradingDesktop | screen-crypto | `pages/Trading.tsx` | /trading at 1440, Indian and crypto. |
| Ca54 | TradingPhone | screen-crypto | `pages/Trading.tsx` | /trading on phone. |
| Ca4U | TradingDesktopWide | screen-desktop-1920 | `pages/Trading.tsx` | /trading at 1920. |
| Ca4Y | TradingTablet | screen-tablet | `pages/Trading.tsx` | /trading on tablet. |

## Board furniture (Paper only) (82)

Spec sheets, specimen sheets, board notes and device chrome. They document the design and have no app file.

| Id | Name | Lane |
| --- | --- | --- |
| Ca6G | ChartCanvasSheetLines | chart-canvas-2 |
| Ca6J | ChartCanvasSheetLevels | chart-canvas-2 |
| Ca6K | ChartCanvasSheetOverlays | chart-canvas-2 |
| Ca6L | ChartCanvasSheetDrawings | chart-canvas-2 |
| Ca6M | ChartCanvasSheetProfiles | chart-canvas-2 |
| Ca40 | ChartPaneSheetPane | chart-pane |
| Ca45 | ChartPaneSheetGrid | chart-pane |
| Ca4A | ChartPaneSheetMenus | chart-pane |
| Ca4F | ChartPaneSheetConfirm | chart-pane |
| Ca1Q | ControlsButtonsSheet | controls |
| Ca1S | ControlsInputsSheet | controls |
| Ca1T | ControlsSelectionSheet | controls |
| Ca3E | DataTablesSheet | data |
| Ca41 | DataDisplaySheet | data |
| Ca1P | LabelsSheet | feedback |
| Ca1R | FeedbackSheet | feedback |
| Ca4 | ModeVignette | foundations-a |
| Ca7 | PrincipleFigure | foundations-a |
| CaA | PrinciplesSheet | foundations-a |
| CaD | ModeIdentitySheet | foundations-a |
| Ca19 | ColourSheet | foundations-b |
| Ca1A | TypeSheet | foundations-b |
| Ca1B | SpaceSheet | foundations-b |
| Ca1C | FrameSheet | foundations-b |
| Ca5 | SpecColourSurfaces | foundations-b |
| Ca9 | SpecColourLinesText | foundations-b |
| CaC | SpecColourAccent | foundations-b |
| CaE | SpecColourMoney | foundations-b |
| CaG | SpecColourRules | foundations-b |
| CaJ | SpecTypeVoices | foundations-b |
| CaK | SpecTypeScale | foundations-b |
| CaL | SpecTypeRoles | foundations-b |
| CaM | SpecTypeNumbers | foundations-b |
| CaN | SpecSpaceScaleRadius | foundations-b |
| CaO | SpecSpaceDensity | foundations-b |
| CaP | SpecSpaceDetails | foundations-b |
| CaQ | SpecSpaceIcons | foundations-b |
| CaR | SpecFrameBreakpoints | foundations-b |
| CaF | IconsEngineSheet | icons |
| CaH | IconsToolSheet | icons |
| CaI | IconsAppSheet | icons |
| Ca3 | ImagerySheet | imagery |
| Ca6T | LibraryFixesSheetB | libfix-chart |
| Ca6V | TerminalChromeLegendsGridsSheet | libfix-chart |
| CaDX | ControlsFixesSheet | libfix-controls |
| Ca37 | DockSheetBooks | libfix-orders |
| Ca3H | ThemeTabSheet | libfix-shell |
| Ca2 | Board | library-fixes |
| Ca6S | LibraryFixesSheetA | library-fixes |
| CaD0 | NavStyleBodyDashboard | nav-style |
| CaD1 | NavStyleBodyOrderBook | nav-style |
| CaD2 | NavStyleBodyOptionChain | nav-style |
| Cc8L | BoardNote | pages-options-b-small |
| CaDW | SignInToastSheet | pages-sign-in |
| Ca55 | PhoneStatusBar | screen-phone |
| Ca3T | ShellSheet | shell |
| Ca49 | NavMapSheet | shell |
| Ca4D | LayoutFrameSheet | shell |
| Ca4G | PageTemplatesSheet | shell |
| Ca46 | TerminalChromeToolbarSheet | terminal-chrome |
| Ca47 | TerminalChromeMenusSheet | terminal-chrome |
| Ca4C | TerminalChromeRailsSheet | terminal-chrome |
| Ca6U | TerminalChromeBarsMenusSheet | terminal-chrome-2 |
| Ca6W | OrderTicketByMarketSheet | terminal-chrome-2 |
| Ca76 | OrderTicketGlobalSheet | terminal-chrome-2 |
| Ca4M | TerminalDialogsSheetOrder | terminal-dialogs |
| Ca4N | TerminalDialogsSheetPhone | terminal-dialogs |
| Ca4O | TerminalDialogsSheetSearch | terminal-dialogs |
| Ca4Q | TerminalDialogsSheetSettings | terminal-dialogs |
| Ca4S | TerminalDialogsSheetWorkspaces | terminal-dialogs |
| Cb4T | TerminalDialogsSheetTemplates | terminal-dialogs |
| Ca61 | TerminalDialogsSheetAlertsDataText | terminal-dialogs-2 |
| Ca62 | TerminalDialogsSheetStudies | terminal-dialogs-2 |
| Ca64 | TerminalDialogsSheetChartTabs | terminal-dialogs-2 |
| Ca65 | TerminalDialogsSheetPriceTypes | terminal-dialogs-2 |
| Ca67 | TerminalDialogsSheetBoxGoTo | terminal-dialogs-2 |
| Ca68 | TerminalDialogsSheetZoneGtt | terminal-dialogs-2 |
| Ca3B | DockSheetStates | terminal-dock |
| Ca3C | DockSheetWide | terminal-dock |
| Ca4H | TerminalPanelsSheetWatchlist | terminal-panels |
| Ca4P | TerminalPanelsSheetInspectors | terminal-panels |
| Ca4R | TerminalPanelsSheetScripts | terminal-panels |

## The 38 files in components/ui

Which Paper component covers each file. Build these in step 2 of the README.

| File | Paper components | Note |
| --- | --- | --- |
| `components/ui/accordion.tsx` | Ca5K PageFaq, Cc8G PagePythonGuide |  |
| `components/ui/alert-dialog.tsx` | Ca15 Dialog |  |
| `components/ui/alert.tsx` | Ca14 InlineAlert |  |
| `components/ui/avatar.tsx` | CaY Avatar |  |
| `components/ui/badge.tsx` | CaT Tag, CaV StatusPill, CaW CountPill |  |
| `components/ui/button.test.tsx` | none | Test file. Keep it passing; it pins the button roles and variants. |
| `components/ui/button.tsx` | CaS Button, Ca1D IconButton |  |
| `components/ui/card.tsx` | Ca26 Stat, Ca30 StatStrip, Ca29 SectionPanel |  |
| `components/ui/checkbox.tsx` | Ca1L Checkbox |  |
| `components/ui/code-boxes.test.tsx` | none | Test file. Keep it passing. |
| `components/ui/code-boxes.tsx` | Ca5F CodeEntry |  |
| `components/ui/collapsible.tsx` | none | No visuals of its own (open and close only). Its triggers and panels take the token styles of the part they sit in: Logs, ActionCenter, admin DeviceSignIn, NewPythonStrategy, SecurityDashboard, MarketDepthPanel, agent Message and CompactionNote. |
| `components/ui/command.tsx` | Cc9J SymbolResults |  |
| `components/ui/dialog.tsx` | Ca15 Dialog, CcB9 InfoDialog |  |
| `components/ui/dropdown-menu.tsx` | Ca1H Menu, Ca1M Radio, CaDY ListSortHeader, CcCA FlowTouchMenu |  |
| `components/ui/empty-state.tsx` | Ca17 EmptyState |  |
| `components/ui/input.tsx` | Ca1E Input |  |
| `components/ui/json-editor.tsx` | Cc9G JsonPane |  |
| `components/ui/label.tsx` | Ca1O Field |  |
| `components/ui/log-viewer.tsx` | Ca7S PyCodeView |  |
| `components/ui/page-loader.test.tsx` | none | Test file. Keep it passing. |
| `components/ui/page-loader.tsx` | CaZ Spinner |  |
| `components/ui/popover.tsx` | Ca16 Popover |  |
| `components/ui/progress.tsx` | Ca11 Progress |  |
| `components/ui/python-editor.tsx` | Ca7S PyCodeView |  |
| `components/ui/resizable.tsx` | none | Not used by any page today. Leave it as it is. |
| `components/ui/scroll-area.tsx` | none | No Paper part. Restyle the thumb and track with the line and text-3 tokens; used by Playground, Historify, PythonStrategyLogs, the Flow panels and the option chain column panel. |
| `components/ui/select.tsx` | Ca1G SelectTrigger, Ca1H Menu |  |
| `components/ui/separator.tsx` | none | No Paper part. It becomes the 1px line token (hairline, dashed in Analyzer where the boards dash it). |
| `components/ui/sheet.tsx` | Ca34 PhoneMenuSheet, CaDC LogsSheet, CaD6 ToolSheet, Ca6Q PublicMenuSheet |  |
| `components/ui/sidebar.tsx` | none | Not used by any page today; the rail is built in components/layout. Leave it as it is. |
| `components/ui/skeleton.tsx` | Ca10 Skeleton |  |
| `components/ui/sonner.tsx` | Ca13 Toast |  |
| `components/ui/switch.tsx` | Ca1K Switch |  |
| `components/ui/table.tsx` | Ca2Z DataTable |  |
| `components/ui/tabs.tsx` | Ca1J Tabs |  |
| `components/ui/textarea.tsx` | Ca1F Textarea |  |
| `components/ui/tooltip.tsx` | Ca12 Tooltip |  |

### Files no Paper component covers

- `components/ui/button.test.tsx`: Test file. Keep it passing; it pins the button roles and variants.
- `components/ui/code-boxes.test.tsx`: Test file. Keep it passing.
- `components/ui/collapsible.tsx`: No visuals of its own (open and close only). Its triggers and panels take the token styles of the part they sit in: Logs, ActionCenter, admin DeviceSignIn, NewPythonStrategy, SecurityDashboard, MarketDepthPanel, agent Message and CompactionNote.
- `components/ui/page-loader.test.tsx`: Test file. Keep it passing.
- `components/ui/resizable.tsx`: Not used by any page today. Leave it as it is.
- `components/ui/scroll-area.tsx`: No Paper part. Restyle the thumb and track with the line and text-3 tokens; used by Playground, Historify, PythonStrategyLogs, the Flow panels and the option chain column panel.
- `components/ui/separator.tsx`: No Paper part. It becomes the 1px line token (hairline, dashed in Analyzer where the boards dash it).
- `components/ui/sidebar.tsx`: Not used by any page today; the rail is built in components/layout. Leave it as it is.

### Primitives with no file in components/ui

- Ca1I Segmented: new primitive, no existing file. No segmented control exists; pages build one from ui/tabs.tsx or button groups. Add it as a new ui primitive with the same roles the pages use today.
- Ca1N Slider: `components/chart/ChartReplayBar.tsx`, `components/strategy-builder/Simulators.tsx`, `components/trading/DrawingStyleBar.tsx`, `components/trading/PlotStyleRow.tsx`. No slider ui file; sliders are hand-built in these files.
- Ca1V Sparkline: `components/agent/viz/live.tsx`, `components/agent/viz/LiveComboCard.tsx`. Used only by agent cards today.
- Ca1W SignedValue: `lib/utils.ts`. No component today: pages print signed figures inline with makeFormatCurrency. Restyle the inline spans; the formatter stays.
- Ca1X SymbolCell: `components/trading/ChartSymbolLink.tsx`.
- Ca27 KeyValueList: new layout wrapper, no existing file.
- Ca28 Pagination: `pages/Logs.tsx`, `pages/Search.tsx`. No ui file; pagination is inline in these pages.
- Ca31 FilterBar: new layout wrapper, no existing file.
- Ca18 ErrorState: `components/ErrorBoundary.tsx`. No ui file; pages draw error states inline and ErrorBoundary draws the crash state.
- CaX Kbd: `pages/flow/FlowKeyboardShortcuts.tsx`, `pages/python-strategy/EditPythonStrategy.tsx`, `components/agent/ContextRing.tsx`. No ui file; kbd elements are inline.
- Ca6 Glyph: `lib/trading/glyphs.tsx`, `lib/trading/chromeIcons.ts`. chromeIcons.ts is generated by scripts/generate-chrome-icons.mjs: never edit or format it by hand.
- Ca8 ToolGlyph: `lib/trading/drawingToolMetadata.ts`, `lib/trading/glyphs.tsx`. drawingToolMetadata.ts is generated: never edit or format it by hand.
- CaB Icon: the lucide-react package, no app file. Icons come from the package at the version the app pins.
