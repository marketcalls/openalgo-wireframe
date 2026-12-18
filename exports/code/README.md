# Component code

The code of 420 Paper components of the OpenAlgo v3 design, exported from the Paper file "OpenAlgo v3 · Desktop" on 19 Dec 2026 with Paper's code export. The component library is the same in the Desktop, Tablet and Phone files.

Each file is one module: the component as Paper exports it, with the components it uses as functions, inline styles, and colours as `var(--color-<look>-<role>)` tokens (see [exports/tokens](../tokens)). Most components take `theme` (dark, light or analyzer) and `device` (desktop, tablet or phone) props.

This code is a precise reference for sizes, spacing, colours and states, not code to paste into the app. The app keeps its own components (shadcn/Radix in `frontend/src/components/ui`), data, sockets and behaviour; the reskin restyles them to match. [implementation/component-map.md](../../implementation/component-map.md) names the app file each component reskins.

Spec sheets and board furniture (82 components that only draw the design documentation) are not exported here; their pictures are in [exports/boards/components](../boards/components).

## UI primitives (45)

| Component | Reskins |
| --- | --- |
| [Avatar](components/Avatar.CaY.tsx) `CaY` | `components/ui/avatar.tsx`, `components/layout/AccountControls.tsx` |
| [Button](components/Button.CaS.tsx) `CaS` | `components/ui/button.tsx` |
| [Checkbox](components/Checkbox.Ca1L.tsx) `Ca1L` | `components/ui/checkbox.tsx` |
| [CodeEntry](components/CodeEntry.Ca5F.tsx) `Ca5F` | `components/ui/code-boxes.tsx`, `pages/BrokerTOTP.tsx` |
| [CountPill](components/CountPill.CaW.tsx) `CaW` | `components/ui/badge.tsx` |
| [DataTable](components/DataTable.Ca2Z.tsx) `Ca2Z` | `components/ui/table.tsx` |
| [Dialog](components/Dialog.Ca15.tsx) `Ca15` | `components/ui/dialog.tsx`, `components/ui/alert-dialog.tsx` |
| [EmptyState](components/EmptyState.Ca17.tsx) `Ca17` | `components/ui/empty-state.tsx` |
| [ErrorState](components/ErrorState.Ca18.tsx) `Ca18` | `components/ErrorBoundary.tsx` |
| [Field](components/Field.Ca1O.tsx) `Ca1O` | `components/ui/label.tsx` |
| [FilterBar](components/FilterBar.Ca31.tsx) `Ca31` | new layout wrapper, no existing file |
| [Glyph](components/Glyph.Ca6.tsx) `Ca6` | `lib/trading/glyphs.tsx`, `lib/trading/chromeIcons.ts` |
| [Icon](components/Icon.CaB.tsx) `CaB` | the lucide-react package, no app file |
| [IconButton](components/IconButton.Ca1D.tsx) `Ca1D` | `components/ui/button.tsx` |
| [InlineAlert](components/InlineAlert.Ca14.tsx) `Ca14` | `components/ui/alert.tsx` |
| [Input](components/Input.Ca1E.tsx) `Ca1E` | `components/ui/input.tsx` |
| [JsonPane](components/JsonPane.Cc9G.tsx) `Cc9G` | `components/ui/json-editor.tsx` |
| [Kbd](components/Kbd.CaX.tsx) `CaX` | `pages/flow/FlowKeyboardShortcuts.tsx`, `pages/python-strategy/EditPythonStrategy.tsx`, `components/agent/ContextRing.tsx` |
| [KeyValueList](components/KeyValueList.Ca27.tsx) `Ca27` | new layout wrapper, no existing file |
| [ListSortHeader](components/ListSortHeader.CaDY.tsx) `CaDY` | `components/ui/dropdown-menu.tsx`, `pages/Positions.tsx`, `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `pages/Search.tsx` |
| [Menu](components/Menu.Ca1H.tsx) `Ca1H` | `components/ui/dropdown-menu.tsx`, `components/ui/select.tsx` |
| [Pagination](components/Pagination.Ca28.tsx) `Ca28` | `pages/Logs.tsx`, `pages/Search.tsx` |
| [Popover](components/Popover.Ca16.tsx) `Ca16` | `components/ui/popover.tsx` |
| [Progress](components/Progress.Ca11.tsx) `Ca11` | `components/ui/progress.tsx` |
| [PyCodeView](components/PyCodeView.Ca7S.tsx) `Ca7S` | `components/ui/python-editor.tsx`, `components/ui/log-viewer.tsx` |
| [Radio](components/Radio.Ca1M.tsx) `Ca1M` | `components/ui/dropdown-menu.tsx` |
| [SectionPanel](components/SectionPanel.Ca29.tsx) `Ca29` | `components/ui/card.tsx` |
| [Segmented](components/Segmented.Ca1I.tsx) `Ca1I` | new primitive, no existing file |
| [SelectTrigger](components/SelectTrigger.Ca1G.tsx) `Ca1G` | `components/ui/select.tsx` |
| [SignedValue](components/SignedValue.Ca1W.tsx) `Ca1W` | `lib/utils.ts` |
| [Skeleton](components/Skeleton.Ca10.tsx) `Ca10` | `components/ui/skeleton.tsx` |
| [Slider](components/Slider.Ca1N.tsx) `Ca1N` | `components/chart/ChartReplayBar.tsx`, `components/strategy-builder/Simulators.tsx`, `components/trading/DrawingStyleBar.tsx`, `components/trading/PlotStyleRow.tsx` |
| [Sparkline](components/Sparkline.Ca1V.tsx) `Ca1V` | `components/agent/viz/live.tsx`, `components/agent/viz/LiveComboCard.tsx` |
| [Spinner](components/Spinner.CaZ.tsx) `CaZ` | `components/ui/page-loader.tsx` |
| [Stat](components/Stat.Ca26.tsx) `Ca26` | `components/ui/card.tsx` |
| [StatStrip](components/StatStrip.Ca30.tsx) `Ca30` | `components/ui/card.tsx` |
| [StatusPill](components/StatusPill.CaV.tsx) `CaV` | `components/ui/badge.tsx` |
| [Switch](components/Switch.Ca1K.tsx) `Ca1K` | `components/ui/switch.tsx` |
| [SymbolCell](components/SymbolCell.Ca1X.tsx) `Ca1X` | `components/trading/ChartSymbolLink.tsx` |
| [Tabs](components/Tabs.Ca1J.tsx) `Ca1J` | `components/ui/tabs.tsx` |
| [Tag](components/Tag.CaT.tsx) `CaT` | `components/ui/badge.tsx` |
| [Textarea](components/Textarea.Ca1F.tsx) `Ca1F` | `components/ui/textarea.tsx` |
| [Toast](components/Toast.Ca13.tsx) `Ca13` | `components/ui/sonner.tsx` |
| [ToolGlyph](components/ToolGlyph.Ca8.tsx) `Ca8` | `lib/trading/drawingToolMetadata.ts`, `lib/trading/glyphs.tsx` |
| [Tooltip](components/Tooltip.Ca12.tsx) `Ca12` | `components/ui/tooltip.tsx`, `components/trading/Tip.tsx` |

## Shell (31)

| Component | Reskins |
| --- | --- |
| [AccountControls](components/AccountControls.Ca1Y.tsx) `Ca1Y` | `components/layout/AccountControls.tsx` |
| [AccountShell](components/AccountShell.CcA9.tsx) `CcA9` | `components/layout/Layout.tsx` |
| [AdminShell](components/AdminShell.CcBB.tsx) `CcBB` | `components/layout/Layout.tsx` |
| [AgentShell](components/AgentShell.Ca6X.tsx) `Ca6X` | `pages/agent/AgentIndex.tsx`, `pages/agent/AgentConfig.tsx`, `pages/agent/AgentAutomations.tsx` |
| [AlertsShell](components/AlertsShell.Cc9T.tsx) `Cc9T` | `components/layout/Layout.tsx` |
| [AppShell](components/AppShell.Ca39.tsx) `Ca39` | `components/layout/Layout.tsx` |
| [BooksBFrame](components/BooksBFrame.CcC5.tsx) `CcC5` | `components/layout/Layout.tsx` |
| [BooksShell](components/BooksShell.Ca6A.tsx) `Ca6A` | `components/layout/Layout.tsx` |
| [CommandPalette](components/CommandPalette.Ca2R.tsx) `Ca2R` | no existing file; left out of the build (decision 89) |
| [DataShell](components/DataShell.Cc9U.tsx) `Cc9U` | `components/layout/Layout.tsx`, `pages/Historify.tsx`, `pages/HistorifyCharts.tsx` |
| [FlowShell](components/FlowShell.Ca7V.tsx) `Ca7V` | `components/layout/Layout.tsx` |
| [LogsShell](components/LogsShell.CcAV.tsx) `CcAV` | `components/layout/Layout.tsx` |
| [ModePlate](components/ModePlate.CaU.tsx) `CaU` | `components/layout/AccountControls.tsx` |
| [PageHeader](components/PageHeader.Ca2S.tsx) `Ca2S` | new layout wrapper, no existing file |
| [PhoneBottomBar](components/PhoneBottomBar.Ca33.tsx) `Ca33` | `components/layout/MobileBottomNav.tsx` |
| [PhoneMenuSheet](components/PhoneMenuSheet.Ca34.tsx) `Ca34` | `components/layout/Navbar.tsx`, `components/ui/sheet.tsx` |
| [PhoneTopBar](components/PhoneTopBar.Ca32.tsx) `Ca32` | `components/layout/Navbar.tsx` |
| [PlatformsShell](components/PlatformsShell.Cc9B.tsx) `Cc9B` | `components/layout/Layout.tsx` |
| [ProfileMenu](components/ProfileMenu.Ca2Q.tsx) `Ca2Q` | `components/layout/AccountControls.tsx`, `hooks/useProfileMenuItems.ts`, `config/navigation.ts` |
| [PythonShell](components/PythonShell.Ca7Q.tsx) `Ca7Q` | `components/layout/Layout.tsx` |
| [Rail](components/Rail.Ca25.tsx) `Ca25` | `components/layout/Navbar.tsx`, `config/navigation.ts`, `hooks/useProfileMenuItems.ts` |
| [SandboxFrame](components/SandboxFrame.CaBF.tsx) `CaBF` | `components/layout/Layout.tsx` |
| [ScalpingShell](components/ScalpingShell.Ca70.tsx) `Ca70` | `components/layout/Layout.tsx` |
| [SignInFrame](components/SignInFrame.Ca5B.tsx) `Ca5B` | new layout wrapper, no existing file |
| [StatusStrip](components/StatusStrip.Ca2K.tsx) `Ca2K` | `components/layout/Footer.tsx` |
| [StratFrame](components/StratFrame.CaDO.tsx) `CaDO` | `components/layout/Layout.tsx` |
| [ToolsShell](components/ToolsShell.Ca7J.tsx) `Ca7J` | `components/layout/Layout.tsx` |
| [TopBar](components/TopBar.Ca2I.tsx) `Ca2I` | `components/layout/Navbar.tsx` |
| [TopBarShell](components/TopBarShell.CaCZ.tsx) `CaCZ` | `components/layout/Layout.tsx` |
| [TopNavBar](components/TopNavBar.CaCY.tsx) `CaCY` | `components/layout/Navbar.tsx` |
| [UpdateBadge](components/UpdateBadge.Ca2C.tsx) `Ca2C` | `components/layout/UpdateBadge.tsx` |

## Shared trading components (81)

| Component | Reskins |
| --- | --- |
| [AgentPanel](components/AgentPanel.Ca4E.tsx) `Ca4E` | `components/trading/AgentPanel.tsx` |
| [AlertEditorDialog](components/AlertEditorDialog.Ca56.tsx) `Ca56` | `components/trading/AlertsDialog.tsx` |
| [AlertsPanel](components/AlertsPanel.Ca3F.tsx) `Ca3F` | `components/trading/AlertsPanel.tsx` |
| [BacktestPanel](components/BacktestPanel.Ca48.tsx) `Ca48` | `components/trading/BacktestPanel.tsx`, `components/trading/BacktestResultTabs.tsx`, `components/trading/BacktestChart.tsx` |
| [BoxChartSettingsDialog](components/BoxChartSettingsDialog.Ca5H.tsx) `Ca5H` | `components/trading/BoxChartSettingsDialog.tsx` |
| [ChartBottomBar](components/ChartBottomBar.Ca42.tsx) `Ca42` | `components/trading/ChartBottomBar.tsx`, `lib/trading/bottomBar.ts` |
| [ChartCanvas](components/ChartCanvas.Ca1.tsx) `Ca1` | `components/chart/OpenAlgoChart.tsx`, `lib/trading/chartTheme.ts` |
| [ChartContextMenu](components/ChartContextMenu.Ca3D.tsx) `Ca3D` | `components/chart/ChartContextMenu.tsx`, `components/chart/menuIcons.tsx` |
| [ChartDataDialog](components/ChartDataDialog.Ca5L.tsx) `Ca5L` | `components/trading/ChartDataDialog.tsx` |
| [ChartDrawingStates](components/ChartDrawingStates.Ca69.tsx) `Ca69` | `lib/trading/chartTheme.ts`, `lib/trading/drawTools.tsx` |
| [ChartGrid](components/ChartGrid.Ca35.tsx) `Ca35` | `components/trading/WorkspaceGrid.tsx`, `components/trading/GridDividers.tsx`, `components/chart/ChartGrid.tsx` |
| [ChartPane](components/ChartPane.Ca2P.tsx) `Ca2P` | `components/trading/ChartPane.tsx` |
| [ChartProfileCanvas](components/ChartProfileCanvas.Ca6C.tsx) `Ca6C` | `lib/trading/profileLayer.ts`, `lib/trading/profileSettings.ts`, `lib/trading/chartTheme.ts` |
| [ChartReplayCanvas](components/ChartReplayCanvas.Ca66.tsx) `Ca66` | `components/chart/ChartReplayBar.tsx`, `components/chart/useChartReplay.ts`, `lib/trading/chartTheme.ts` |
| [ChartSettingsDialog](components/ChartSettingsDialog.Ca4I.tsx) `Ca4I` | `components/trading/ChartSettingsDialog.tsx` |
| [ChartSyncMenu](components/ChartSyncMenu.Ca3N.tsx) `Ca3N` | `pages/Trading.tsx` |
| [ChartTimeNavigator](components/ChartTimeNavigator.Ca63.tsx) `Ca63` | `components/chart/OpenAlgoChart.tsx`, `lib/trading/chartTheme.ts` |
| [ChartTypeMenu](components/ChartTypeMenu.Ca3K.tsx) `Ca3K` | `components/trading/ChartToolbar.tsx`, `lib/trading/chartTypes.tsx` |
| [ComparePopover](components/ComparePopover.Ca3U.tsx) `Ca3U` | `components/trading/ComparisonMenu.tsx` |
| [ConfirmOverlay](components/ConfirmOverlay.Ca2H.tsx) `Ca2H` | `components/trading/ChartPane.tsx` |
| [CustomIntervalDialog](components/CustomIntervalDialog.Ca4J.tsx) `Ca4J` | `components/trading/TimeframeMenu.tsx` |
| [DataWindowPanel](components/DataWindowPanel.Ca3L.tsx) `Ca3L` | `components/trading/DataWindowPanel.tsx` |
| [Dock](components/Dock.Ca2J.tsx) `Ca2J` | `components/trading/dock/DockShell.tsx`, `components/trading/dock/TradingDock.tsx` |
| [DockCancelAllDialog](components/DockCancelAllDialog.Ca2V.tsx) `Ca2V` | `components/trading/dock/PnlStrip.tsx` |
| [DockCloseAllDialog](components/DockCloseAllDialog.Ca2W.tsx) `Ca2W` | `components/trading/dock/PnlStrip.tsx` |
| [DockClosePositionDialog](components/DockClosePositionDialog.Ca2X.tsx) `Ca2X` | `components/trading/dock/PositionsTable.tsx` |
| [DockGttTable](components/DockGttTable.Ca2F.tsx) `Ca2F` | `components/trading/GttTab.tsx` |
| [DockModifyOrderDialog](components/DockModifyOrderDialog.Ca2U.tsx) `Ca2U` | `components/trading/dock/ModifyOrderDialog.tsx` |
| [DockOrdersTable](components/DockOrdersTable.Ca21.tsx) `Ca21` | `components/trading/dock/OrdersTable.tsx`, `components/trading/dock/cells.tsx` |
| [DockPnlStrip](components/DockPnlStrip.Ca20.tsx) `Ca20` | `components/trading/dock/PnlStrip.tsx` |
| [DockPositionsTable](components/DockPositionsTable.Ca2D.tsx) `Ca2D` | `components/trading/dock/PositionsTable.tsx` |
| [DockTabs](components/DockTabs.Ca1Z.tsx) `Ca1Z` | `components/trading/dock/DockShell.tsx` |
| [DockTradesTable](components/DockTradesTable.Ca2E.tsx) `Ca2E` | `components/trading/dock/TradesTable.tsx` |
| [DrawingFlyout](components/DrawingFlyout.Ca3W.tsx) `Ca3W` | `components/trading/DrawingRail.tsx` |
| [DrawingRail](components/DrawingRail.Ca3V.tsx) `Ca3V` | `components/trading/DrawingRail.tsx`, `components/trading/railStyles.tsx` |
| [DrawingStyleBar](components/DrawingStyleBar.Ca3G.tsx) `Ca3G` | `components/trading/DrawingStyleBar.tsx`, `components/trading/DrawingLevelsEditor.tsx` |
| [DrawingTextDialog](components/DrawingTextDialog.Ca5N.tsx) `Ca5N` | `components/trading/DrawingTextDialog.tsx` |
| [GoToDialog](components/GoToDialog.Ca5O.tsx) `Ca5O` | `components/trading/ChartBottomBar.tsx` |
| [IndicatorPickState](components/IndicatorPickState.Ca5C.tsx) `Ca5C` | `components/trading/IndicatorSettingsDialog.tsx` |
| [IndicatorPickerDialog](components/IndicatorPickerDialog.Ca3S.tsx) `Ca3S` | `components/trading/IndicatorPickerDialog.tsx` |
| [IndicatorSettingsDialog](components/IndicatorSettingsDialog.Ca58.tsx) `Ca58` | `components/trading/IndicatorSettingsDialog.tsx` |
| [IndicatorTemplatesDialog](components/IndicatorTemplatesDialog.Ca4L.tsx) `Ca4L` | `components/trading/IndicatorTemplates.tsx` |
| [LayoutPicker](components/LayoutPicker.Ca3M.tsx) `Ca3M` | `pages/Trading.tsx` |
| [MagnetFlyout](components/MagnetFlyout.Ca3X.tsx) `Ca3X` | `components/trading/DrawingRail.tsx` |
| [MarketDepth](components/MarketDepth.Ca2B.tsx) `Ca2B` | `components/trading/MarketDepthPanel.tsx` |
| [ModifyGttDialog](components/ModifyGttDialog.Ca5R.tsx) `Ca5R` | `components/trading/GttTab.tsx` |
| [ObjectsPanel](components/ObjectsPanel.Ca3J.tsx) `Ca3J` | `components/trading/ObjectsPanel.tsx` |
| [OptionChainPanel](components/OptionChainPanel.Ca38.tsx) `Ca38` | `components/trading/OptionChainPanel.tsx` |
| [OrderSheet](components/OrderSheet.Ca3A.tsx) `Ca3A` | `components/trading/PlaceOrderDialog.tsx` |
| [PaneLegend](components/PaneLegend.Ca22.tsx) `Ca22` | `components/trading/ChartPane.tsx`, `lib/trading/legend.ts` |
| [PaneStateOverlay](components/PaneStateOverlay.Ca2G.tsx) `Ca2G` | `components/trading/ChartStateOverlay.tsx` |
| [PanelShell](components/PanelShell.Ca2L.tsx) `Ca2L` | `components/trading/panelShell.tsx` |
| [PhoneChartBottomBar](components/PhoneChartBottomBar.Ca4Z.tsx) `Ca4Z` | `components/trading/ChartBottomBar.tsx`, `lib/trading/bottomBar.ts` |
| [PhoneChipRow](components/PhoneChipRow.Ca4X.tsx) `Ca4X` | `pages/Trading.tsx` |
| [PhoneListRow](components/PhoneListRow.Ca52.tsx) `Ca52` | `components/trading/dock/OrdersTable.tsx`, `components/trading/dock/PositionsTable.tsx`, `components/trading/dock/TradesTable.tsx`, `pages/Scalping.tsx` |
| [PhoneOrderTicket](components/PhoneOrderTicket.Ca53.tsx) `Ca53` | `components/trading/PlaceOrderDialog.tsx` |
| [PhoneTabBar](components/PhoneTabBar.Ca51.tsx) `Ca51` | `pages/Trading.tsx` |
| [PhoneTerminalBand](components/PhoneTerminalBand.Ca4W.tsx) `Ca4W` | `pages/Trading.tsx` |
| [PhoneTradeBar](components/PhoneTradeBar.Ca50.tsx) `Ca50` | `pages/Trading.tsx` |
| [PlaceOrderDialog](components/PlaceOrderDialog.Ca2Y.tsx) `Ca2Y` | `components/trading/PlaceOrderDialog.tsx` |
| [PlotStylePopover](components/PlotStylePopover.Ca57.tsx) `Ca57` | `components/trading/PlotStyleRow.tsx` |
| [PriceScaleMenu](components/PriceScaleMenu.Ca6P.tsx) `Ca6P` | `components/trading/PriceScaleMenu.tsx` |
| [QuickEntry](components/QuickEntry.Ca23.tsx) `Ca23` | `components/trading/QuickEntry.tsx`, `lib/trading/quickEntry.ts` |
| [QuickIntervalBox](components/QuickIntervalBox.Ca3Q.tsx) `Ca3Q` | `components/trading/QuickEntry.tsx`, `lib/trading/quickEntry.ts` |
| [QuoteHeader](components/QuoteHeader.Ca2A.tsx) `Ca2A` | `components/trading/QuoteHeader.tsx` |
| [ReplayPill](components/ReplayPill.Ca43.tsx) `Ca43` | `components/trading/WorkspaceReplayBar.tsx`, `components/chart/ChartReplayBar.tsx` |
| [RightRail](components/RightRail.Ca3Y.tsx) `Ca3Y` | `components/trading/RightRail.tsx` |
| [ScriptPanel](components/ScriptPanel.Ca3Z.tsx) `Ca3Z` | `components/trading/ScriptPanel.tsx` |
| [SnapshotMenu](components/SnapshotMenu.Ca3O.tsx) `Ca3O` | `components/trading/ChartPane.tsx` |
| [StrategiesPanel](components/StrategiesPanel.Ca4B.tsx) `Ca4B` | `components/trading/StrategiesPanel.tsx`, `components/trading/StrategyBooks.tsx`, `components/trading/StrategyInputs.tsx`, `components/trading/ConfirmStop.tsx` |
| [StudyLegendRow](components/StudyLegendRow.Ca24.tsx) `Ca24` | `components/trading/ChartPane.tsx`, `lib/trading/legend.ts` |
| [SymbolSearchDialog](components/SymbolSearchDialog.Ca3R.tsx) `Ca3R` | `components/trading/SymbolSearchDialog.tsx` |
| [TerminalBootStates](components/TerminalBootStates.Ca6R.tsx) `Ca6R` | `pages/Trading.tsx` |
| [TerminalTip](components/TerminalTip.Ca44.tsx) `Ca44` | `components/trading/Tip.tsx`, `lib/trading/tipPlacement.ts` |
| [TerminalToolbar](components/TerminalToolbar.Ca2N.tsx) `Ca2N` | `components/trading/ChartToolbar.tsx`, `components/trading/toolbarStyles.tsx`, `pages/Trading.tsx` |
| [TimeframeMenu](components/TimeframeMenu.Ca3I.tsx) `Ca3I` | `components/trading/TimeframeMenu.tsx` |
| [TimezoneMenu](components/TimezoneMenu.Ca5Q.tsx) `Ca5Q` | `components/trading/ChartBottomBar.tsx`, `lib/trading/chartTheme.ts` |
| [WatchlistListMenu](components/WatchlistListMenu.Ca2M.tsx) `Ca2M` | `components/trading/WatchlistPanel.tsx` |
| [WatchlistPanel](components/WatchlistPanel.Ca2T.tsx) `Ca2T` | `components/trading/WatchlistPanel.tsx` |
| [WorkspaceReplayBar](components/WorkspaceReplayBar.Ca3P.tsx) `Ca3P` | `components/trading/WorkspaceReplayBar.tsx` |
| [WorkspacesDialog](components/WorkspacesDialog.Ca4K.tsx) `Ca4K` | `components/trading/WorkspaceMenu.tsx` |

## Family components (144)

| Component | Reskins |
| --- | --- |
| [AccentTile](components/AccentTile.Ca2O.tsx) `Ca2O` | `pages/Profile.tsx` |
| [AccountGlyph](components/AccountGlyph.CcAB.tsx) `CcAB` | `pages/Profile.tsx`, `pages/ConnectedDevices.tsx` |
| [AdminBand](components/AdminBand.CcBC.tsx) `CcBC` | `pages/admin/AdminIndex.tsx`, `pages/admin/FreezeQty.tsx`, `pages/admin/Holidays.tsx`, `pages/admin/MarketTimings.tsx`, `pages/admin/Diagnostics.tsx`, `pages/admin/RemoteMcp.tsx`, `pages/admin/DeviceSignIn.tsx` |
| [AdminMcpClient](components/AdminMcpClient.CaC0.tsx) `CaC0` | `pages/admin/RemoteMcp.tsx` |
| [AdminSettingRow](components/AdminSettingRow.CaBZ.tsx) `CaBZ` | `pages/admin/DeviceSignIn.tsx`, `pages/admin/RemoteMcp.tsx` |
| [AdminSummaryStrip](components/AdminSummaryStrip.CaBJ.tsx) `CaBJ` | `pages/admin/FreezeQty.tsx`, `pages/admin/Holidays.tsx` |
| [AdminTable](components/AdminTable.CaBH.tsx) `CaBH` | `pages/admin/FreezeQty.tsx`, `pages/admin/Holidays.tsx`, `pages/admin/MarketTimings.tsx`, `pages/admin/Diagnostics.tsx`, `pages/admin/RemoteMcp.tsx` |
| [AdminTile](components/AdminTile.CaBK.tsx) `CaBK` | `pages/admin/AdminIndex.tsx` |
| [AgentApproval](components/AgentApproval.Ca72.tsx) `Ca72` | `components/agent/ApprovalParts.tsx`, `components/agent/Message.tsx`, `components/agent/EngineRequestCard.tsx` |
| [AgentAutomations](components/AgentAutomations.Ca7H.tsx) `Ca7H` | `components/agent/automations/AutomationsPage.tsx`, `components/agent/automations/AutomationList.tsx`, `components/agent/automations/LimitWarnings.tsx` |
| [AgentAutomationsMore](components/AgentAutomationsMore.CaCU.tsx) `CaCU` | `components/agent/automations/AutomationsCalendar.tsx`, `components/agent/automations/AutomationsPage.tsx` |
| [AgentChat](components/AgentChat.Ca78.tsx) `Ca78` | `pages/agent/AgentChat.tsx`, `components/agent/Composer.tsx`, `components/agent/Message.tsx` |
| [AgentConfigNav](components/AgentConfigNav.Ca7D.tsx) `Ca7D` | `pages/agent/AgentConfig.tsx`, `components/agent/config/sections.ts` |
| [AgentConnectorPage](components/AgentConnectorPage.CaCV.tsx) `CaCV` | `components/agent/config/McpConnectorPage.tsx`, `components/agent/config/McpOverview.tsx` |
| [AgentConversations](components/AgentConversations.Ca6Z.tsx) `Ca6Z` | `components/agent/ConversationSidebar.tsx`, `components/agent/SidebarTopRow.tsx`, `components/agent/BotHistory.tsx` |
| [AgentEngines](components/AgentEngines.CaCS.tsx) `CaCS` | `components/agent/config/EngineChats.tsx`, `components/agent/config/EngineKeys.tsx`, `components/agent/config/EnginesPanel.tsx`, `components/agent/config/EngineRetestRow.tsx`, `components/agent/config/BackupModelRow.tsx` |
| [AgentInbox](components/AgentInbox.Ca7A.tsx) `Ca7A` | `components/agent/Inbox.tsx` |
| [AgentMascot](components/AgentMascot.Ca6Y.tsx) `Ca6Y` | `components/agent/Mascot.tsx`, `components/agent/BotAvatar.tsx` |
| [AgentModelMenu](components/AgentModelMenu.CaDM.tsx) `CaDM` | `components/agent/ModelPicker.tsx`, `lib/agent/typedModel.ts` |
| [AgentModels](components/AgentModels.Ca7E.tsx) `Ca7E` | `components/agent/config/RegisteredModelsTable.tsx`, `components/agent/config/ProviderCatalogPanel.tsx`, `components/agent/config/AddModelDialog.tsx` |
| [AgentSettingsGroups](components/AgentSettingsGroups.Ca7F.tsx) `Ca7F` | `components/agent/config/SettingsList.tsx`, `components/agent/config/SettingSwitchRow.tsx`, `components/agent/config/SpendLimitRow.tsx`, `components/agent/config/TradingRow.tsx` |
| [AgentSettingsMore](components/AgentSettingsMore.CaCT.tsx) `CaCT` | `components/agent/config/ChatAppsGroup.tsx`, `components/agent/config/DirectFetchSwitch.tsx`, `components/agent/config/McpConnectorCard.tsx`, `components/agent/config/McpPanel.tsx`, `components/agent/config/VoicePanel.tsx`, `components/agent/config/WebSearchPanel.tsx`, `components/agent/transfer/MoveAgentSection.tsx` |
| [AgentViewCard](components/AgentViewCard.CaDN.tsx) `CaDN` | `components/agent/mcpApps/McpAppCard.tsx` |
| [AlertChannelCell](components/AlertChannelCell.Cc9W.tsx) `Cc9W` | `pages/alerts/AlertsIndex.tsx` |
| [AlertRoutingGrid](components/AlertRoutingGrid.Cc9X.tsx) `Cc9X` | `pages/alerts/AlertsIndex.tsx` |
| [AlertsPageBand](components/AlertsPageBand.Cc9V.tsx) `Cc9V` | `pages/alerts/AlertsIndex.tsx`, `pages/alerts/WebhookChannelSetup.tsx`, `pages/telegram/TelegramIndex.tsx`, `pages/telegram/TelegramConfig.tsx`, `pages/telegram/TelegramUsers.tsx`, `pages/telegram/TelegramAnalytics.tsx`, `pages/whatsapp/WhatsAppIndex.tsx` |
| [AlertsPanel](components/AlertsPanel.CaDL.tsx) `CaDL` | `pages/alerts/AlertsIndex.tsx`, `pages/alerts/WebhookChannelSetup.tsx`, `pages/telegram/TelegramIndex.tsx`, `pages/telegram/TelegramConfig.tsx`, `pages/telegram/TelegramUsers.tsx`, `pages/telegram/TelegramAnalytics.tsx`, `pages/whatsapp/WhatsAppIndex.tsx` |
| [AlertsStepList](components/AlertsStepList.CcA0.tsx) `CcA0` | `pages/alerts/WebhookChannelSetup.tsx`, `pages/telegram/TelegramConfig.tsx` |
| [BacktestReportTabs](components/BacktestReportTabs.CaDU.tsx) `CaDU` | `pages/PortfolioBacktesterResults.tsx` |
| [BooksATable](components/BooksATable.CaD3.tsx) `CaD3` | `pages/Positions.tsx`, `pages/Holdings.tsx` |
| [BooksBFilters](components/BooksBFilters.Ca6F.tsx) `Ca6F` | `pages/OrderBook.tsx`, `pages/TradeBook.tsx` |
| [BooksBSheet](components/BooksBSheet.CcC6.tsx) `CcC6` | `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `components/trading/GttTab.tsx`, `pages/Positions.tsx` |
| [BooksBSummary](components/BooksBSummary.Ca6N.tsx) `Ca6N` | `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `pages/ActionCenter.tsx` |
| [BooksBTable](components/BooksBTable.Ca6I.tsx) `Ca6I` | `pages/OrderBook.tsx`, `pages/TradeBook.tsx`, `pages/ActionCenter.tsx`, `components/trading/GttTab.tsx` |
| [BooksPhoneRow](components/BooksPhoneRow.CaD4.tsx) `CaD4` | `pages/Positions.tsx`, `pages/Holdings.tsx` |
| [BrokerCard](components/BrokerCard.Ca5S.tsx) `Ca5S` | `pages/BrokerSelect.tsx` |
| [CodeField](components/CodeField.Cc9E.tsx) `Cc9E` | `pages/TradingView.tsx`, `pages/GoCharting.tsx`, `pages/chartink/ViewChartinkStrategy.tsx` |
| [CopyChip](components/CopyChip.Cc9F.tsx) `Cc9F` | `pages/chartink/ChartinkIndex.tsx` |
| [DataGrid](components/DataGrid.Cc9Y.tsx) `Cc9Y` | `pages/Historify.tsx`, `pages/Search.tsx` |
| [DateField](components/DateField.CcAX.tsx) `CcAX` | `pages/Logs.tsx`, `pages/Analyzer.tsx` |
| [DeviceRow](components/DeviceRow.CcB5.tsx) `CcB5` | `pages/ConnectedDevices.tsx` |
| [FlowCanvas](components/FlowCanvas.Cc85.tsx) `Cc85` | `pages/flow/FlowEditor.tsx`, `components/flow/edges/InsertableEdge.tsx` |
| [FlowInspector](components/FlowInspector.Cc88.tsx) `Cc88` | `components/flow/panels/ConfigPanel.tsx`, `components/flow/panels/OrderFields.tsx`, `components/flow/panels/TemplatableField.tsx` |
| [FlowLogDock](components/FlowLogDock.Cc8B.tsx) `Cc8B` | `components/flow/panels/ExecutionLogPanel.tsx` |
| [FlowNode](components/FlowNode.Cc81.tsx) `Cc81` | `components/flow/nodes/BaseNode.tsx` |
| [FlowPalette](components/FlowPalette.Cc83.tsx) `Cc83` | `components/flow/panels/NodePalette.tsx` |
| [FlowSheet](components/FlowSheet.CcC9.tsx) `CcC9` | `pages/flow/FlowIndex.tsx`, `pages/flow/FlowEditor.tsx`, `pages/Historify.tsx`, `pages/HistorifyCharts.tsx`, `pages/Token.tsx` |
| [FlowTouchMenu](components/FlowTouchMenu.CcCA.tsx) `CcCA` | `pages/flow/FlowIndex.tsx`, `pages/flow/FlowEditor.tsx`, `components/ui/dropdown-menu.tsx` |
| [FlowWebhookDialog](components/FlowWebhookDialog.Ca7X.tsx) `Ca7X` | `pages/flow/FlowIndex.tsx` |
| [FlowWorkflowRow](components/FlowWorkflowRow.Ca7W.tsx) `Ca7W` | `pages/flow/FlowIndex.tsx` |
| [GexBars](components/GexBars.Cc97.tsx) `Cc97` | `pages/GEXDashboard.tsx` |
| [HeadlineStrip](components/HeadlineStrip.Cc93.tsx) `Cc93` | `pages/PortfolioBacktesterResults.tsx`, `pages/SipBacktesterResults.tsx` |
| [HubTile](components/HubTile.CcB1.tsx) `CcB1` | `pages/LogsIndex.tsx` |
| [InfoDialog](components/InfoDialog.CcB9.tsx) `CcB9` | `components/ui/dialog.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/LatencyDashboard.tsx` |
| [IvSmilePlot](components/IvSmilePlot.CaCN.tsx) `CaCN` | `pages/IVSmile.tsx` |
| [JsonPair](components/JsonPair.CcB0.tsx) `CcB0` | `pages/Logs.tsx`, `pages/Analyzer.tsx` |
| [KeyBar](components/KeyBar.CcAE.tsx) `CcAE` | `pages/ApiKey.tsx` |
| [KeywordReference](components/KeywordReference.Cc9O.tsx) `Cc9O` | `pages/chartink/ChartinkIndex.tsx` |
| [LegQuote](components/LegQuote.Ca73.tsx) `Ca73` | `pages/Scalping.tsx` |
| [LogListRow](components/LogListRow.CaDA.tsx) `CaDA` | `pages/Logs.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx` |
| [LogTable](components/LogTable.CcAZ.tsx) `CcAZ` | `pages/Logs.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx` |
| [LogsFilterBand](components/LogsFilterBand.CcAY.tsx) `CcAY` | `pages/Logs.tsx`, `pages/Analyzer.tsx` |
| [LogsPageBand](components/LogsPageBand.CcAW.tsx) `CcAW` | `pages/Logs.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx`, `pages/HealthMonitor.tsx` |
| [LogsPanel](components/LogsPanel.CaDB.tsx) `CaDB` | `pages/Logs.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx`, `pages/HealthMonitor.tsx` |
| [LogsSheet](components/LogsSheet.CaDC.tsx) `CaDC` | `components/ui/sheet.tsx`, `pages/Logs.tsx`, `pages/Analyzer.tsx`, `pages/monitoring/LatencyDashboard.tsx` |
| [LogsStatStrip](components/LogsStatStrip.CcB6.tsx) `CcB6` | `pages/Analyzer.tsx`, `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx`, `pages/HealthMonitor.tsx` |
| [LogsTabStrip](components/LogsTabStrip.CaDD.tsx) `CaDD` | `pages/monitoring/SecurityDashboard.tsx`, `pages/monitoring/TrafficDashboard.tsx`, `pages/monitoring/LatencyDashboard.tsx` |
| [MappingRows](components/MappingRows.CbD8.tsx) `CbD8` | `pages/chartink/ViewChartinkStrategy.tsx`, `pages/chartink/ConfigureChartinkSymbols.tsx` |
| [MetricLineChart](components/MetricLineChart.CaBT.tsx) `CaBT` | `pages/HealthMonitor.tsx` |
| [NavStyleOption](components/NavStyleOption.CaCW.tsx) `CaCW` | `pages/Profile.tsx` |
| [NavStyleSection](components/NavStyleSection.CaCX.tsx) `CaCX` | `pages/Profile.tsx` |
| [OiProfileFigure](components/OiProfileFigure.CaCP.tsx) `CaCP` | `pages/OIProfile.tsx` |
| [OptionChainTable](components/OptionChainTable.Ca7M.tsx) `Ca7M` | `pages/OptionChain.tsx`, `components/option-chain/ColumnConfigDropdown.tsx`, `components/option-chain/ColumnReorderPanel.tsx`, `components/option-chain/BarSettingsDropdown.tsx`, `components/option-chain/ViewModeToggle.tsx` |
| [PasswordChecklist](components/PasswordChecklist.CcAF.tsx) `CcAF` | `pages/Profile.tsx` |
| [PasswordRequirements](components/PasswordRequirements.Ca5D.tsx) `Ca5D` | `pages/Setup.tsx`, `pages/ResetPassword.tsx` |
| [PermissionRow](components/PermissionRow.CcAM.tsx) `CcAM` | `pages/Profile.tsx` |
| [PlatformTile](components/PlatformTile.Cc9H.tsx) `Cc9H` | `pages/Platforms.tsx` |
| [PlatformsNotice](components/PlatformsNotice.Cc9D.tsx) `Cc9D` | `pages/TradingView.tsx`, `pages/GoCharting.tsx`, `pages/chartink/ChartinkIndex.tsx`, `pages/chartink/ViewChartinkStrategy.tsx` |
| [PlatformsPageBand](components/PlatformsPageBand.Cc9C.tsx) `Cc9C` | `pages/Platforms.tsx`, `pages/TradingView.tsx`, `pages/GoCharting.tsx`, `pages/chartink/ChartinkIndex.tsx`, `pages/chartink/NewChartinkStrategy.tsx`, `pages/chartink/ViewChartinkStrategy.tsx`, `pages/chartink/ConfigureChartinkSymbols.tsx` |
| [PlatformsPanel](components/PlatformsPanel.CbD7.tsx) `CbD7` | `pages/TradingView.tsx`, `pages/GoCharting.tsx`, `pages/chartink/ChartinkIndex.tsx`, `pages/chartink/NewChartinkStrategy.tsx`, `pages/chartink/ViewChartinkStrategy.tsx`, `pages/chartink/ConfigureChartinkSymbols.tsx` |
| [PortfolioCostsPanel](components/PortfolioCostsPanel.Cc8O.tsx) `Cc8O` | `components/portfolio/ChargeControls.tsx` |
| [PortfolioToolHeader](components/PortfolioToolHeader.Cc8N.tsx) `Cc8N` | `pages/PortfolioBacktester.tsx`, `pages/PortfolioBacktesterResults.tsx`, `pages/SipBacktester.tsx`, `pages/SipBacktesterResults.tsx`, `pages/PortfolioAnalyzer.tsx`, `pages/SectorRotation.tsx` |
| [ProfileAccountTab](components/ProfileAccountTab.CcAH.tsx) `CcAH` | `pages/Profile.tsx` |
| [ProfileAlertsTab](components/ProfileAlertsTab.CcAL.tsx) `CcAL` | `pages/Profile.tsx` |
| [ProfileBrokerTab](components/ProfileBrokerTab.CcAK.tsx) `CcAK` | `pages/Profile.tsx` |
| [ProfileSmtpTab](components/ProfileSmtpTab.CcAP.tsx) `CcAP` | `pages/Profile.tsx` |
| [ProfileSystemTab](components/ProfileSystemTab.CcAN.tsx) `CcAN` | `pages/Profile.tsx` |
| [ProfileThemeSection](components/ProfileThemeSection.CcAO.tsx) `CcAO` | `pages/Profile.tsx` |
| [ProfileTotpTab](components/ProfileTotpTab.CcAS.tsx) `CcAS` | `pages/Profile.tsx`, `components/auth/TwoFactorEnforcement.tsx` |
| [PublicFooter](components/PublicFooter.Ca5A.tsx) `Ca5A` | `components/layout/Footer.tsx` |
| [PublicHeader](components/PublicHeader.Ca59.tsx) `Ca59` | `pages/Home.tsx`, `pages/Faq.tsx` |
| [PublicMenuSheet](components/PublicMenuSheet.Ca6Q.tsx) `Ca6Q` | `pages/Home.tsx`, `pages/Faq.tsx`, `components/ui/sheet.tsx` |
| [PyDayChips](components/PyDayChips.Ca7U.tsx) `Ca7U` | `pages/python-strategy/SchedulePythonStrategy.tsx`, `pages/python-strategy/NewPythonStrategy.tsx` |
| [PyRunAllDayRow](components/PyRunAllDayRow.Ca7T.tsx) `Ca7T` | `pages/python-strategy/RunAllDaySwitch.tsx` |
| [PyStatusPill](components/PyStatusPill.Ca7R.tsx) `Ca7R` | `pages/python-strategy/PythonStrategyIndex.tsx` |
| [QrTile](components/QrTile.CcAR.tsx) `CcAR` | `pages/Profile.tsx` |
| [QuickLinkList](components/QuickLinkList.Ca5G.tsx) `Ca5G` | `pages/ServerError.tsx`, `pages/NotFound.tsx` |
| [ResultChart](components/ResultChart.Cc8X.tsx) `Cc8X` | `components/portfolio/PortfolioLineChart.tsx`, `components/portfolio/EoyChart.tsx`, `pages/SipBacktesterResults.tsx` |
| [ReturnsHeatmap](components/ReturnsHeatmap.Cc8Y.tsx) `Cc8Y` | `components/portfolio/MonthlyReturnsHeatmap.tsx`, `components/portfolio/WeeklyReturnsHeatmap.tsx`, `pages/SipBacktesterResults.tsx`, `pages/PortfolioAnalyzer.tsx` |
| [SandboxCalcCard](components/SandboxCalcCard.CaC2.tsx) `CaC2` | `pages/SandboxCalculator.tsx` |
| [SandboxChargesPlan](components/SandboxChargesPlan.CaBV.tsx) `CaBV` | `pages/SandboxCommissions.tsx` |
| [SandboxChargesReport](components/SandboxChargesReport.CaBW.tsx) `CaBW` | `pages/SandboxCommissions.tsx` |
| [SandboxListRow](components/SandboxListRow.CaDK.tsx) `CaDK` | `pages/SandboxPnL.tsx`, `pages/SandboxCommissions.tsx` |
| [SandboxPageBand](components/SandboxPageBand.CaBG.tsx) `CaBG` | `pages/Sandbox.tsx`, `pages/SandboxPnL.tsx`, `pages/SandboxCommissions.tsx`, `pages/SandboxCalculator.tsx` |
| [SandboxPanel](components/SandboxPanel.CaDI.tsx) `CaDI` | `pages/Sandbox.tsx`, `pages/SandboxPnL.tsx`, `pages/SandboxCommissions.tsx`, `pages/SandboxCalculator.tsx` |
| [SandboxSectionNav](components/SandboxSectionNav.CaBD.tsx) `CaBD` | `pages/Sandbox.tsx`, `pages/SandboxPnL.tsx`, `pages/SandboxCommissions.tsx`, `pages/SandboxCalculator.tsx` |
| [SandboxSettingRow](components/SandboxSettingRow.CaBI.tsx) `CaBI` | `pages/Sandbox.tsx` |
| [SandboxTable](components/SandboxTable.CaDJ.tsx) `CaDJ` | `pages/SandboxPnL.tsx`, `pages/SandboxCommissions.tsx` |
| [SbAnalysis](components/SbAnalysis.Cc92.tsx) `Cc92` | `pages/StrategyBuilder.tsx`, `components/strategy-builder/GreeksTab.tsx`, `components/strategy-builder/PnLTab.tsx`, `components/strategy-builder/Simulators.tsx` |
| [SbDialog](components/SbDialog.Cc94.tsx) `Cc94` | `components/strategy-builder/TemplateDialog.tsx`, `components/strategy-builder/EditLegDialog.tsx`, `components/strategy-builder/SaveStrategyDialog.tsx`, `components/trading/ExecuteBasketDialog.tsx` |
| [SbLibrary](components/SbLibrary.Cc8U.tsx) `Cc8U` | `components/strategy-builder/TemplateGrid.tsx`, `components/strategy-builder/ManualLegBuilder.tsx` |
| [SbPayoffPlot](components/SbPayoffPlot.Cc8P.tsx) `Cc8P` | `components/strategy-builder/PayoffChart.tsx` |
| [SbPositions](components/SbPositions.Cc8V.tsx) `Cc8V` | `components/strategy-builder/PositionsPanel.tsx` |
| [SbSeriesTab](components/SbSeriesTab.Cc8Z.tsx) `Cc8Z` | `components/strategy-builder/StrategyChartTab.tsx`, `components/strategy-builder/StrategyChartShell.tsx`, `components/strategy-builder/MultiStrikeOITab.tsx` |
| [SbSymbolBand](components/SbSymbolBand.Cc8S.tsx) `Cc8S` | `components/strategy-builder/SymbolHeader.tsx` |
| [ScalpBooks](components/ScalpBooks.Ca77.tsx) `Ca77` | `pages/Scalping.tsx` |
| [ScalpChartPane](components/ScalpChartPane.Ca75.tsx) `Ca75` | `components/scalping/ScalpChart.tsx` |
| [ScalpOrderButton](components/ScalpOrderButton.Ca74.tsx) `Ca74` | `pages/Scalping.tsx` |
| [ScalpRangeBar](components/ScalpRangeBar.Ca71.tsx) `Ca71` | `pages/Scalping.tsx` |
| [ScalpSetSLDialog](components/ScalpSetSLDialog.Ca79.tsx) `Ca79` | `components/scalping/SetSLDialog.tsx` |
| [SeriesLegendItem](components/SeriesLegendItem.Cc8K.tsx) `Cc8K` | `pages/StraddleChart.tsx`, `pages/CustomStraddle.tsx`, `pages/GEXDashboard.tsx`, `pages/IVSmile.tsx` |
| [SettingRow](components/SettingRow.CcAD.tsx) `CcAD` | `pages/Profile.tsx` |
| [SettingsLead](components/SettingsLead.CcAJ.tsx) `CcAJ` | `pages/Profile.tsx` |
| [SettingsSectionList](components/SettingsSectionList.CcAC.tsx) `CcAC` | `pages/Profile.tsx` |
| [StraddlePlot](components/StraddlePlot.Cc8Q.tsx) `Cc8Q` | `pages/StraddleChart.tsx`, `pages/CustomStraddle.tsx` |
| [StratPanel](components/StratPanel.CaDP.tsx) `CaDP` | `pages/strategy/List.tsx`, `pages/strategy/Wizard.tsx`, `pages/strategy/Detail.tsx`, `pages/strategy/Edit.tsx` |
| [StratTable](components/StratTable.CaDQ.tsx) `CaDQ` | `pages/strategy/List.tsx`, `pages/strategy/Detail.tsx` |
| [StrategyTable](components/StrategyTable.Cc9N.tsx) `Cc9N` | `pages/chartink/ChartinkIndex.tsx` |
| [StrikeProfilePane](components/StrikeProfilePane.CbCB.tsx) `CbCB` | `pages/StrikeProfile.tsx` |
| [SymbolResults](components/SymbolResults.Cc9J.tsx) `Cc9J` | `components/ui/command.tsx`, `pages/TradingView.tsx`, `pages/GoCharting.tsx`, `pages/chartink/ConfigureChartinkSymbols.tsx` |
| [TelegramCommandBars](components/TelegramCommandBars.CcA2.tsx) `CcA2` | `pages/telegram/TelegramAnalytics.tsx` |
| [TelegramUserTable](components/TelegramUserTable.CcA6.tsx) `CcA6` | `pages/telegram/TelegramUsers.tsx`, `pages/telegram/TelegramAnalytics.tsx` |
| [ThemeModeTile](components/ThemeModeTile.Ca1U.tsx) `Ca1U` | `pages/Profile.tsx` |
| [ThemeTab](components/ThemeTab.Ca36.tsx) `Ca36` | `pages/Profile.tsx` |
| [ToolAutoToggle](components/ToolAutoToggle.Cc8J.tsx) `Cc8J` | `pages/StrikeProfile.tsx` |
| [ToolControlBand](components/ToolControlBand.Cc86.tsx) `Cc86` | `pages/StraddleChart.tsx`, `pages/GEXDashboard.tsx`, `pages/StrikeProfile.tsx`, `pages/IVSmile.tsx`, `pages/OIProfile.tsx` |
| [ToolFigureScroll](components/ToolFigureScroll.CaD5.tsx) `CaD5` | `pages/OptionChain.tsx`, `pages/OITracker.tsx`, `pages/OIRange.tsx`, `pages/MaxPain.tsx`, `pages/GammaDensity.tsx` |
| [ToolPlot](components/ToolPlot.Cc82.tsx) `Cc82` | `pages/OITracker.tsx`, `pages/OIRange.tsx`, `pages/MaxPain.tsx`, `pages/IVChart.tsx`, `pages/GammaDensity.tsx` |
| [ToolSheet](components/ToolSheet.CaD6.tsx) `CaD6` | `components/ui/sheet.tsx`, `pages/StrikeProfile.tsx`, `pages/StraddleChart.tsx`, `pages/Arbitrage.tsx` |
| [ToolStatStrip](components/ToolStatStrip.Cc96.tsx) `Cc96` | `pages/GEXDashboard.tsx`, `pages/IVSmile.tsx`, `pages/OIProfile.tsx` |
| [ToolTable](components/ToolTable.Cc8M.tsx) `Cc8M` | `pages/GEXDashboard.tsx`, `pages/IVSmile.tsx`, `pages/Arbitrage.tsx` |
| [ToolTile](components/ToolTile.Ca7K.tsx) `Ca7K` | `pages/Tools.tsx`, `lib/tools.ts` |
| [WarningDialog](components/WarningDialog.CaDV.tsx) `CaDV` | `components/auth/BrokerSwitchConfirm.tsx`, `pages/BrokerConfig.tsx` |
| [WebhookBuilder](components/WebhookBuilder.Cc9K.tsx) `Cc9K` | `pages/TradingView.tsx`, `pages/GoCharting.tsx` |

## Pages (119)

| Component | Reskins |
| --- | --- |
| [HistorifyChartsTouch](components/HistorifyChartsTouch.CaDE.tsx) `CaDE` | `pages/HistorifyCharts.tsx`, `components/historify/HistorifyChartPane.tsx` |
| [HistorifyTouch](components/HistorifyTouch.CaD9.tsx) `CaD9` | `pages/Historify.tsx` |
| [MasterContractTouch](components/MasterContractTouch.CaDH.tsx) `CaDH` | `pages/MasterContract.tsx` |
| [PageActionCenter](components/PageActionCenter.Ca7O.tsx) `Ca7O` | `pages/ActionCenter.tsx` |
| [PageAdmin](components/PageAdmin.CaBL.tsx) `CaBL` | `pages/admin/AdminIndex.tsx` |
| [PageAgent](components/PageAgent.Ca7B.tsx) `Ca7B` | `pages/agent/AgentIndex.tsx` |
| [PageAgentAutomations](components/PageAgentAutomations.Ca7I.tsx) `Ca7I` | `pages/agent/AgentAutomations.tsx` |
| [PageAgentConfig](components/PageAgentConfig.Ca7G.tsx) `Ca7G` | `pages/agent/AgentConfig.tsx` |
| [PageAlerts](components/PageAlerts.Cc9Z.tsx) `Cc9Z` | `pages/alerts/AlertsIndex.tsx` |
| [PageApiKey](components/PageApiKey.CcB4.tsx) `CcB4` | `pages/ApiKey.tsx` |
| [PageArbitrage](components/PageArbitrage.CbCH.tsx) `CbCH` | `pages/Arbitrage.tsx` |
| [PageBrokerConfig](components/PageBrokerConfig.Ca5V.tsx) `Ca5V` | `pages/BrokerConfig.tsx` |
| [PageBrokerSelect](components/PageBrokerSelect.Ca5U.tsx) `Ca5U` | `pages/BrokerSelect.tsx` |
| [PageBrokerTOTP](components/PageBrokerTOTP.Ca5W.tsx) `Ca5W` | `pages/BrokerTOTP.tsx` |
| [PageChartTest](components/PageChartTest.CaCK.tsx) `CaCK` | `pages/ChartTest.tsx` |
| [PageChartinkConfigure](components/PageChartinkConfigure.Cc9S.tsx) `Cc9S` | `pages/chartink/ConfigureChartinkSymbols.tsx` |
| [PageChartinkIndex](components/PageChartinkIndex.Cc9P.tsx) `Cc9P` | `pages/chartink/ChartinkIndex.tsx` |
| [PageChartinkNew](components/PageChartinkNew.Cc9Q.tsx) `Cc9Q` | `pages/chartink/NewChartinkStrategy.tsx` |
| [PageChartinkView](components/PageChartinkView.Cc9R.tsx) `Cc9R` | `pages/chartink/ViewChartinkStrategy.tsx` |
| [PageDashboard](components/PageDashboard.Ca6E.tsx) `Ca6E` | `pages/Dashboard.tsx` |
| [PageDeviceApprove](components/PageDeviceApprove.Ca5P.tsx) `Ca5P` | `pages/DeviceApprove.tsx` |
| [PageDeviceSignIn](components/PageDeviceSignIn.CaC4.tsx) `CaC4` | `pages/admin/DeviceSignIn.tsx` |
| [PageDevices](components/PageDevices.CcB7.tsx) `CcB7` | `pages/ConnectedDevices.tsx`, `components/devices/SignInOff.tsx` |
| [PageDiagnostics](components/PageDiagnostics.CaBX.tsx) `CaBX` | `pages/admin/Diagnostics.tsx`, `pages/admin/webServerSummary.ts` |
| [PageDownload](components/PageDownload.Ca5T.tsx) `Ca5T` | `pages/Download.tsx` |
| [PageFaq](components/PageFaq.Ca5K.tsx) `Ca5K` | `pages/Faq.tsx`, `components/ui/accordion.tsx` |
| [PageFlowEditor](components/PageFlowEditor.Cc8H.tsx) `Cc8H` | `pages/flow/FlowEditor.tsx` |
| [PageFlowIndex](components/PageFlowIndex.Ca7Z.tsx) `Ca7Z` | `pages/flow/FlowIndex.tsx` |
| [PageFlowShortcuts](components/PageFlowShortcuts.Cc8I.tsx) `Cc8I` | `pages/flow/FlowKeyboardShortcuts.tsx` |
| [PageFreezeQty](components/PageFreezeQty.CaBO.tsx) `CaBO` | `pages/admin/FreezeQty.tsx` |
| [PageGammaDensity](components/PageGammaDensity.Cc8F.tsx) `Cc8F` | `pages/GammaDensity.tsx` |
| [PageGexDashboard](components/PageGexDashboard.Cc98.tsx) `Cc98` | `pages/GEXDashboard.tsx` |
| [PageGoCharting](components/PageGoCharting.Cc9M.tsx) `Cc9M` | `pages/GoCharting.tsx` |
| [PageHealth](components/PageHealth.CaBU.tsx) `CaBU` | `pages/HealthMonitor.tsx` |
| [PageHistorify](components/PageHistorify.CcA3.tsx) `CcA3` | `pages/Historify.tsx` |
| [PageHistorifyCharts](components/PageHistorifyCharts.CcAG.tsx) `CcAG` | `pages/HistorifyCharts.tsx`, `components/historify/HistorifyChartPane.tsx` |
| [PageHoldings](components/PageHoldings.Ca6D.tsx) `Ca6D` | `pages/Holdings.tsx` |
| [PageHolidays](components/PageHolidays.CaBQ.tsx) `CaBQ` | `pages/admin/Holidays.tsx` |
| [PageHome](components/PageHome.Ca5E.tsx) `Ca5E` | `pages/Home.tsx` |
| [PageIvSmile](components/PageIvSmile.CbCE.tsx) `CbCE` | `pages/IVSmile.tsx` |
| [PageLatency](components/PageLatency.CaBR.tsx) `CaBR` | `pages/monitoring/LatencyDashboard.tsx` |
| [PageLeverage](components/PageLeverage.CcBA.tsx) `CcBA` | `pages/Leverage.tsx` |
| [PageLiveLogs](components/PageLiveLogs.CcB3.tsx) `CcB3` | `pages/Logs.tsx` |
| [PageLogin](components/PageLogin.Ca5I.tsx) `Ca5I` | `pages/Login.tsx` |
| [PageLogsIndex](components/PageLogsIndex.CcB2.tsx) `CcB2` | `pages/LogsIndex.tsx` |
| [PageMarketTimings](components/PageMarketTimings.CaBS.tsx) `CaBS` | `pages/admin/MarketTimings.tsx` |
| [PageMasterContract](components/PageMasterContract.CcAU.tsx) `CcAU` | `pages/MasterContract.tsx` |
| [PageMaxPain](components/PageMaxPain.Cc8A.tsx) `Cc8A` | `pages/MaxPain.tsx` |
| [PageNotFound](components/PageNotFound.Ca5Z.tsx) `Ca5Z` | `pages/NotFound.tsx` |
| [PageOIRange](components/PageOIRange.Cc89.tsx) `Cc89` | `pages/OIRange.tsx` |
| [PageOITracker](components/PageOITracker.Cc87.tsx) `Cc87` | `pages/OITracker.tsx` |
| [PageOiProfile](components/PageOiProfile.CbCF.tsx) `CbCF` | `pages/OIProfile.tsx` |
| [PageOptionChain](components/PageOptionChain.Ca7P.tsx) `Ca7P` | `pages/OptionChain.tsx` |
| [PageOptionGreeks](components/PageOptionGreeks.Cc8C.tsx) `Cc8C` | `pages/IVChart.tsx` |
| [PageOrderBook](components/PageOrderBook.Ca6O.tsx) `Ca6O` | `pages/OrderBook.tsx`, `components/trading/GttTab.tsx` |
| [PagePlatforms](components/PagePlatforms.Cc9I.tsx) `Cc9I` | `pages/Platforms.tsx` |
| [PagePlayground](components/PagePlayground.CaCQ.tsx) `CaCQ` | `pages/Playground.tsx`, `components/playground/WebSocketTesterPanel.tsx`, `components/playground/ConnectionPanel.tsx`, `components/playground/MessageComposer.tsx`, `components/playground/MessageLog.tsx` |
| [PagePnlTracker](components/PagePnlTracker.Ca6H.tsx) `Ca6H` | `pages/PnLTracker.tsx` |
| [PagePortfolioAnalyzer](components/PagePortfolioAnalyzer.CbCG.tsx) `CbCG` | `pages/PortfolioAnalyzer.tsx` |
| [PagePortfolioBacktester](components/PagePortfolioBacktester.Cc8R.tsx) `Cc8R` | `pages/PortfolioBacktester.tsx` |
| [PagePortfolioBacktesterResults](components/PagePortfolioBacktesterResults.Cc90.tsx) `Cc90` | `pages/PortfolioBacktesterResults.tsx` |
| [PagePositions](components/PagePositions.Ca6B.tsx) `Ca6B` | `pages/Positions.tsx` |
| [PageProfile](components/PageProfile.CcAI.tsx) `CcAI` | `pages/Profile.tsx` |
| [PagePythonEdit](components/PagePythonEdit.Cc84.tsx) `Cc84` | `pages/python-strategy/EditPythonStrategy.tsx` |
| [PagePythonGuide](components/PagePythonGuide.Cc8G.tsx) `Cc8G` | `pages/python-strategy/PythonStrategyGuide.tsx`, `components/ui/accordion.tsx` |
| [PagePythonLogs](components/PagePythonLogs.Cc8D.tsx) `Cc8D` | `pages/python-strategy/PythonStrategyLogs.tsx` |
| [PagePythonNew](components/PagePythonNew.Cc80.tsx) `Cc80` | `pages/python-strategy/NewPythonStrategy.tsx` |
| [PagePythonSchedule](components/PagePythonSchedule.Cc8E.tsx) `Cc8E` | `pages/python-strategy/SchedulePythonStrategy.tsx` |
| [PagePythonStrategies](components/PagePythonStrategies.Ca7Y.tsx) `Ca7Y` | `pages/python-strategy/PythonStrategyIndex.tsx` |
| [PageRateLimited](components/PageRateLimited.Ca60.tsx) `Ca60` | `pages/RateLimited.tsx` |
| [PageRemoteMcp](components/PageRemoteMcp.CaC1.tsx) `CaC1` | `pages/admin/RemoteMcp.tsx` |
| [PageResetPassword](components/PageResetPassword.Ca5M.tsx) `Ca5M` | `pages/ResetPassword.tsx` |
| [PageSamcoAuth](components/PageSamcoAuth.Ca5X.tsx) `Ca5X` | `pages/SamcoAuth.tsx` |
| [PageSandboxCalculator](components/PageSandboxCalculator.CaC3.tsx) `CaC3` | `pages/SandboxCalculator.tsx` |
| [PageSandboxCharges](components/PageSandboxCharges.CaBY.tsx) `CaBY` | `pages/SandboxCommissions.tsx` |
| [PageSandboxConfig](components/PageSandboxConfig.CaBM.tsx) `CaBM` | `pages/Sandbox.tsx` |
| [PageSandboxLogs](components/PageSandboxLogs.CcB8.tsx) `CcB8` | `pages/Analyzer.tsx` |
| [PageSandboxPnl](components/PageSandboxPnl.CaBP.tsx) `CaBP` | `pages/SandboxPnL.tsx` |
| [PageScalping](components/PageScalping.Ca7C.tsx) `Ca7C` | `pages/Scalping.tsx` |
| [PageSearchResults](components/PageSearchResults.CcAT.tsx) `CcAT` | `pages/Search.tsx` |
| [PageSectorRotation](components/PageSectorRotation.CaCR.tsx) `CaCR` | `pages/SectorRotation.tsx`, `components/sector-rotation/InstrumentSearch.tsx` |
| [PageSecurity](components/PageSecurity.CaBE.tsx) `CaBE` | `pages/monitoring/SecurityDashboard.tsx` |
| [PageServerError](components/PageServerError.Ca5Y.tsx) `Ca5Y` | `pages/ServerError.tsx` |
| [PageSetup](components/PageSetup.Ca5J.tsx) `Ca5J` | `pages/Setup.tsx` |
| [PageSipBacktester](components/PageSipBacktester.Cc99.tsx) `Cc99` | `pages/SipBacktester.tsx` |
| [PageSipBacktesterResults](components/PageSipBacktesterResults.CbCD.tsx) `CbCD` | `pages/SipBacktesterResults.tsx` |
| [PageStraddleChart](components/PageStraddleChart.Cc8T.tsx) `Cc8T` | `pages/StraddleChart.tsx` |
| [PageStraddlePnl](components/PageStraddlePnl.Cc8W.tsx) `Cc8W` | `pages/CustomStraddle.tsx` |
| [PageStrategyBuilder](components/PageStrategyBuilder.Cc95.tsx) `Cc95` | `pages/StrategyBuilder.tsx` |
| [PageStrategyDetail](components/PageStrategyDetail.CaCL.tsx) `CaCL` | `pages/strategy/Detail.tsx` |
| [PageStrategyList](components/PageStrategyList.CaCI.tsx) `CaCI` | `pages/strategy/List.tsx` |
| [PageStrategyPortfolio](components/PageStrategyPortfolio.Cc9A.tsx) `Cc9A` | `pages/StrategyPortfolio.tsx` |
| [PageStrategyWizard](components/PageStrategyWizard.CaCJ.tsx) `CaCJ` | `pages/strategy/Wizard.tsx`, `pages/strategy/Edit.tsx` |
| [PageStrikeProfile](components/PageStrikeProfile.CbCC.tsx) `CbCC` | `pages/StrikeProfile.tsx` |
| [PageSymbolSearch](components/PageSymbolSearch.CcAQ.tsx) `CcAQ` | `pages/Token.tsx` |
| [PageTelegram](components/PageTelegram.CcA4.tsx) `CcA4` | `pages/telegram/TelegramIndex.tsx` |
| [PageTelegramAnalytics](components/PageTelegramAnalytics.CcA8.tsx) `CcA8` | `pages/telegram/TelegramAnalytics.tsx` |
| [PageTelegramConfig](components/PageTelegramConfig.CcA5.tsx) `CcA5` | `pages/telegram/TelegramConfig.tsx` |
| [PageTelegramUsers](components/PageTelegramUsers.CcA7.tsx) `CcA7` | `pages/telegram/TelegramUsers.tsx` |
| [PageTools](components/PageTools.Ca7L.tsx) `Ca7L` | `pages/Tools.tsx` |
| [PageTradeBook](components/PageTradeBook.Ca7N.tsx) `Ca7N` | `pages/TradeBook.tsx` |
| [PageTradingView](components/PageTradingView.Cc9L.tsx) `Cc9L` | `pages/TradingView.tsx` |
| [PageTraffic](components/PageTraffic.CaBN.tsx) `CaBN` | `pages/monitoring/TrafficDashboard.tsx` |
| [PageVolSurface](components/PageVolSurface.Cc91.tsx) `Cc91` | `pages/VolSurface.tsx` |
| [PageWebhookChannel](components/PageWebhookChannel.CcA1.tsx) `CcA1` | `pages/alerts/WebhookChannelSetup.tsx` |
| [PageWebsocketOrder](components/PageWebsocketOrder.CaCM.tsx) `CaCM` | `pages/WebSocketOrder.tsx` |
| [PageWebsocketTest](components/PageWebsocketTest.CaCO.tsx) `CaCO` | `pages/WebSocketTest.tsx` |
| [PageWhatsApp](components/PageWhatsApp.CcAA.tsx) `CcAA` | `pages/whatsapp/WhatsAppIndex.tsx` |
| [ScalpPhone](components/ScalpPhone.CcC8.tsx) `CcC8` | `pages/Scalping.tsx` |
| [ScalpTablet](components/ScalpTablet.CcC7.tsx) `CcC7` | `pages/Scalping.tsx` |
| [SearchResultsTouch](components/SearchResultsTouch.CaDG.tsx) `CaDG` | `pages/Search.tsx` |
| [StrategyDetailSmall](components/StrategyDetailSmall.CaDT.tsx) `CaDT` | `pages/strategy/Detail.tsx` |
| [StrategyListSmall](components/StrategyListSmall.CaDR.tsx) `CaDR` | `pages/strategy/List.tsx` |
| [StrategyWizardSmall](components/StrategyWizardSmall.CaDS.tsx) `CaDS` | `pages/strategy/Wizard.tsx`, `pages/strategy/Edit.tsx` |
| [SymbolSearchTouch](components/SymbolSearchTouch.CaDF.tsx) `CaDF` | `pages/Token.tsx` |
| [TradingDesktop](components/TradingDesktop.Ca4V.tsx) `Ca4V` | `pages/Trading.tsx` |
| [TradingDesktopWide](components/TradingDesktopWide.Ca4U.tsx) `Ca4U` | `pages/Trading.tsx` |
| [TradingPhone](components/TradingPhone.Ca54.tsx) `Ca54` | `pages/Trading.tsx` |
| [TradingTablet](components/TradingTablet.Ca4Y.tsx) `Ca4Y` | `pages/Trading.tsx` |

