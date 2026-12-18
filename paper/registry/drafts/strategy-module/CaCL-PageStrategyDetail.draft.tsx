import AppShell from 'paper:components/Ca39';
import SectionPanel from 'paper:components/Ca29';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
import StatusPill from 'paper:components/CaV';
import StatStrip from 'paper:components/Ca30';
import Tabs from 'paper:components/Ca1J';
import DataTable from 'paper:components/Ca2Z';
import Dialog from 'paper:components/Ca15';
import InlineAlert from 'paper:components/Ca14';
import Segmented from 'paper:components/Ca1I';
import Input from 'paper:components/Ca1E';
import SignedValue from 'paper:components/Ca1W';
import Tooltip from 'paper:components/Ca12';
import Icon from 'paper:components/CaB';
import KeyValueList from 'paper:components/Ca27';
import Stat from 'paper:components/Ca26';
import EmptyState from 'paper:components/Ca17';
import ErrorState from 'paper:components/Ca18';
import Toast from 'paper:components/Ca13';
import Spinner from 'paper:components/CaZ';
import StrategyDetailSmall from 'paper:components/CaDT';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', scrim: 'rgba(15, 15, 15, 0.5)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)', rule: 'dashed', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', scrim: 'rgba(0, 12, 18, 0.62)' },
};

const TABS = ['Live', 'Setup', 'Positions', 'Orders', 'Trades', 'Events', 'Risk', 'Webhook', 'History'];

// Sample data per strategy (spec section 3.7 and the second board).
const DATA = {
  nifty: {
    title: 'NIFTY iron condor', universe: 'Weekly & Monthly Expiries', status: 'running', mode: 'SANDBOX-only', type: 'intraday', direction: 'NIFTY · NSE_INDEX', product: 'MIS', signal: false,
    meta: 'Created 15 Dec 2026, 18:42:10 IST · Updated 17 Dec 2026, 09:35:02 IST · Current run: #42',
    legs: [
      { n: '1', sym: 'NIFTY29DEC2626300CE', pos: 'S', qty: '75', entry: '71.80', ltp: '62.40', mtm: '+705.00', sl: '106.80 (trail)', tgt: '21.80', trail: 'trailing @ 106.80 / peak +12.60 pts', state: 'open' },
      { n: '2', sym: 'NIFTY29DEC2626500CE', pos: 'B', qty: '75', entry: '32.25', ltp: '27.15', mtm: '-382.50', sl: '--', tgt: '--', trail: '--', state: 'open' },
      { n: '3', sym: 'NIFTY29DEC2625700PE', pos: 'S', qty: '75', entry: '66.40', ltp: '58.90', mtm: '+562.50', sl: '106.40', tgt: '16.40', trail: 'trails from 56.40 / 9.30 / 10 pts · step 5', state: 'open' },
      { n: '4', sym: 'NIFTY29DEC2625500PE', pos: 'B', qty: '75', entry: '36.10', ltp: '31.60', mtm: '-337.50', sl: '--', tgt: '--', trail: '--', state: 'open' },
    ],
  },
  reliance: {
    title: 'RELIANCE trend', universe: 'Stocks: Cash / F&O', status: 'running', mode: 'LIVE-enabled', type: 'intraday', direction: 'Long+Short', product: 'MIS', signal: true,
    meta: 'Created 16 Dec 2026, 10:12:44 IST · Updated 17 Dec 2026, 13:48:12 IST · Current run: #43',
    legs: [
      { n: '1', sym: 'RELIANCE', pos: 'Both', qty: '250', entry: '1,531.40', ltp: '1,543.25', mtm: '+2,962.50', sl: '1,519.40', tgt: '1,561.40', trail: 'trails from 1,539.40 / 11.85 / 8 pts · step 4', state: 'open' },
    ],
  },
};

const STRIP = { nifty: { r: '--', u: '+547.50', t: '+547.50', peak: '+812.25', trough: '-146.25', upd: '17 Dec 2026, 14:35:08 IST' }, reliance: { r: '--', u: '+2,962.50', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', upd: '17 Dec 2026, 13:48:12 IST' } };

// ---- Desktop finishing pass: sample data (brief 3.7, checked against Detail.tsx) ------------
const LEGS_D = {
  nifty: [
    { n: '1', sym: 'NIFTY29DEC2626300CE', pos: 'S', qty: '75', entry: '71.80', ltp: '62.40', mtm: '+705.00', sl: '106.80', trailSl: true, tgt: '21.80', tr: ['trailing @ 106.80', 'peak +12.60 pts', 1], stopTr: ['trail pending', '0.00 / 10 pts · step 5', 0] },
    { n: '2', sym: 'NIFTY29DEC2626500CE', pos: 'B', qty: '75', entry: '32.25', ltp: '27.15', mtm: '-382.50', sl: '--', trailSl: false, tgt: '--', tr: null, stopTr: null },
    { n: '3', sym: 'NIFTY29DEC2625700PE', pos: 'S', qty: '75', entry: '66.40', ltp: '58.90', mtm: '+562.50', sl: '106.40', trailSl: false, tgt: '16.40', tr: ['trails from 56.40', '9.30 / 10 pts · step 5', 0], stopTr: ['trail pending', '0.00 / 10 pts · step 5', 0] },
    { n: '4', sym: 'NIFTY29DEC2625500PE', pos: 'B', qty: '75', entry: '36.10', ltp: '31.60', mtm: '-337.50', sl: '--', trailSl: false, tgt: '--', tr: null, stopTr: null },
  ],
  reliance: [
    { n: '1', sym: 'RELIANCE', pos: 'Both', qty: '250', entry: '1,531.40', ltp: '1,543.25', mtm: '+2,962.50', sl: '1,523.40', trailSl: true, tgt: '1,561.40', tr: ['trailing @ 1,523.40', 'peak +11.85 pts', 1], stopTr: ['trail pending', '0.00 / 8 pts · step 4', 0] },
  ],
};
const PNL_D = {
  nifty: {
    run: { r: '--', u: '+547.50', t: '+547.50', peak: '+812.25', trough: '-146.25', at: 'Updated: ', when: '17 Dec 2026, 14:35:08 IST' },
    rej: { r: '--', u: '+930.00', t: '+930.00', peak: '+1,012.50', trough: '-146.25', at: 'Updated: ', when: '17 Dec 2026, 14:35:08 IST' },
    stop: { r: '+1,312.50', u: '0.00', t: '+1,312.50', peak: '+1,312.50', trough: '0.00', at: 'Stopped: ', when: '16 Dec 2026, 15:15:04 IST' },
  },
  reliance: {
    run: { r: '--', u: '+2,962.50', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Updated: ', when: '17 Dec 2026, 14:35:08 IST' },
    rej: { r: '--', u: '+2,962.50', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Updated: ', when: '17 Dec 2026, 14:35:08 IST' },
    stop: { r: '+2,962.50', u: '0.00', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Stopped: ', when: '17 Dec 2026, 15:15:02 IST' },
  },
};
const SYM4 = ['NIFTY29DEC2626300CE', 'NIFTY29DEC2626500CE', 'NIFTY29DEC2625700PE', 'NIFTY29DEC2625500PE'];
const REF4 = ['4f6c2a9e8b1d4c3a9e7f5b2d1c0a8e6f', '9b2e7d4c1a6f4e8b8c3d5a7f2e1b0c94', 'c7a1e5b3d9f24a6c8e0b7d3f1a5c2e88', '2d8f6b1e4c9a4f7d9a2c6e8b3f0d1a57'];
const ACT4 = ['SELL', 'BUY', 'SELL', 'BUY'];
const OID42 = ['26121734501114', '26121734501162', '26121734501209', '26121734501257'];
const PX42 = ['71.80', '32.25', '66.40', '36.10'];
const TV42 = ['5,385.00', '2,418.75', '4,980.00', '2,707.50'];
// Run #41 (closed at eod): entry and exit fills per leg.
const OID41E = ['26121634501114', '26121634501162', '26121634501209', '26121634501257'];
const OID41X = ['26121654903118', '26121654903164', '26121654903211', '26121654903259'];
const PX41E = ['70.20', '31.40', '64.80', '35.60'];
const PX41X = ['52.10', '24.95', '55.35', '32.00'];
const TV41E = ['5,265.00', '2,355.00', '4,860.00', '2,670.00'];
const TV41X = ['3,907.50', '1,871.25', '4,151.25', '2,400.00'];
// History: three closed sandbox runs, four legs each.
const HIST_LEGS = [
  ['#41', '16 Dec 2026, 09:35:01 IST', '16 Dec 2026, 15:15:03 IST', 'exit_eod', [['70.20', '52.10', '+1,357.50'], ['31.40', '24.95', '-483.75'], ['64.80', '55.35', '+708.75'], ['35.60', '32.00', '-270.00']]],
  ['#40', '15 Dec 2026, 09:35:01 IST', '15 Dec 2026, 11:02:46 IST', 'exit_overall_sl', [['72.40', '118.90', '-3,487.50'], ['33.10', '58.35', '+1,893.75'], ['65.90', '44.20', '+1,627.50'], ['36.80', '6.35', '-2,283.75']]],
  ['#39', '12 Dec 2026, 09:35:01 IST', '12 Dec 2026, 13:20:14 IST', 'exit_overall_target', [['69.50', '61.20', '+622.50'], ['30.85', '27.40', '-258.75'], ['67.10', '58.45', '+648.75'], ['37.25', '35.25', '-150.00']]],
];

const SANS = 'var(--font-sans)';
const MONO = 'var(--font-mono)';

export default function PageStrategyDetail({
  theme = 'dark',
  device = 'desktop',
  strategy = 'nifty',
  tab = 0,
  state = 'default',
  fold = 900,
  height = 0,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'desktop' | 'tablet' | 'phone';
  /** nifty: batch, sandbox run. reliance: signal, LIVE-enabled, live run. */
  strategy?: 'nifty' | 'reliance';
  /** Index into TABS: 0 Live, 1 Setup, 2 Positions, 3 Orders, 4 Trades, 5 Events, 6 Risk, 7 Webhook, 8 History. */
  tab?: number;
  /** default (running) | stopped | locked | polling | error | loading | failed | start | kill | enable | stop | delete | token. Desktop only: sigstopped | editdisabled | rejected | norun | unavailable | ordersempty | ordersloading | brokerdown | historyempty | invalid | toasts */
  state?: 'default' | 'stopped' | 'locked' | 'polling' | 'error' | 'loading' | 'failed' | 'start' | 'kill' | 'enable' | 'stop' | 'delete' | 'token' | 'sigstopped' | 'editdisabled' | 'rejected' | 'norun' | 'unavailable' | 'ordersempty' | 'ordersloading' | 'brokerdown' | 'historyempty' | 'invalid' | 'toasts';
  fold?: number | null;
  /** Desktop page height in px. 0 picks the height the tab needs (at least 900, the fold). */
  height?: number;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const d = DATA[strategy];
  const running = state !== 'stopped' && state !== 'failed' && state !== 'loading';
  const sigStopped = d.signal && !running;
  const strip = STRIP[strategy];
  const mono = (s) => <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="bs">{s}</div>;

  // Desktop tabs and dialogs. Tablet and phone draw their own in StrategyDetailSmall (CaDT).
  const tabsEl = <Tabs theme={theme} items={TABS.map((t) => ({ label: t }))} current={tab} size={40} $id="bR" />;
  const dialogs = {
    start: { title: 'Start run: pick mode', w: 400, body: <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="ds"><div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dt">Live mode places real broker orders. Sandbox mode places no broker orders.</div><Segmented theme={theme} options={['SANDBOX', 'LIVE']} selected={0} mono={false} stretch $id="du" /><InlineAlert theme={theme} tone="warning" text={'Strategy isn\'t live-enabled. Use "Enable LIVE" on the detail page to unlock live mode.'} $id="dv" /></div>, foot: [['Cancel', 'secondary'], ['Start sandbox', 'primary']] },
    kill: { title: 'Activate kill switch?', w: 400, body: 'Immediately locks the webhook so external TradingView signals are refused, then requests MARKET exits for open positions. The run is finalised only after broker fills confirm the strategy is flat; pending or refused exits remain visible and retryable.', foot: [['Cancel', 'secondary'], ['KILL', 'danger']] },
    enable: { title: 'Enable LIVE mode?', w: 400, body: 'Live mode places real broker orders with real margin. Once enabled, any scheduled, webhook or manual start with mode=live will reach your broker. This is recorded in the audit trail.', foot: [['Cancel', 'secondary'], ['Enable LIVE', 'danger']] },
    stop: { title: 'Stop and close all positions?', w: 400, body: 'Requests MARKET exits for every open leg. The run is finalised only after broker fills confirm the strategy is flat; until then the stop remains pending and retryable.', foot: [['Cancel', 'secondary'], ['Stop & close positions', 'danger']] },
    delete: { title: 'Delete this strategy?', w: 400, body: 'Permanently removes the strategy and its audit trail.', foot: [['Cancel', 'secondary'], ['Delete', 'danger']] },
    token: { title: 'New webhook token: copy now', w: 672, body: <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="dw"><div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dx">The previous token stops working immediately. This one is shown once.</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }} $id="dy">New webhook URL</div><Input theme={theme} value="https://algo.example.com/strategy/webhook/oaws_sample-token-for-design-only-00000000000000" mono $id="dz" /></div>, foot: [['Copy', 'secondary'], ['Done', 'primary']] },
  };

  // ======================================================================================
  // Desktop (1440 wide, body 1200). Finishing pass: everything below is desktop only.
  // ======================================================================================
  const STOPPED_D = ['stopped', 'locked', 'sigstopped', 'enable', 'start', 'delete', 'norun', 'historyempty'];
  const PAGE_D = ['invalid', 'loading', 'failed'];
  const runD = !STOPPED_D.includes(state);
  const lockedD = state === 'locked';
  const liveOn = d.mode === 'LIVE-enabled';
  const t12 = { fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2 };
  const t14 = { fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text2 };
  const m14 = { fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' };
  const micro = { ...MICRO_T(c), color: c.text3 };
  const tipAt = (top, title, sub, side) => (
    <div layer-name="Tooltip" style={{ position: 'absolute', top, ...(side === 'left' ? { left: 0 } : { right: 0 }), display: 'flex', zIndex: 6 }} $id="kt">
      <Tooltip theme={theme} title={title} chord="" sub={sub || ''} $id="ku" />
    </div>
  );
  const withTip = (el, show, top, title, sub, side) => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', zIndex: show ? 6 : 0 }} $id="kv">{el}{show && tipAt(top, title, sub, side)}</div>
  );

  // Header band
  const actionsD = (
    <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }} $id="kw">
      <Button theme={theme} variant="danger" size={32} label="KILL SWITCH" $id="kx" />
      <div layer-name="Separator" style={{ display: 'flex', padding: '0 4px' }} $id="ky"><div style={{ width: 1, height: 20, background: c.line }} $id="kz" /></div>
      {lockedD && <Button theme={theme} variant="secondary" size={32} label="Unlock webhook" $id="kA" />}
      {runD && <Button theme={theme} variant="danger-outline" size={32} label="Stop & Close Positions" $id="kB" />}
      {!runD && !lockedD && d.signal && withTip(
        <div layer-name="Signal start hint" style={{ display: 'flex', alignItems: 'center', gap: 6, height: 32, padding: '0 4px' }} $id="kC">
          <div style={{ ...t12, whiteSpace: 'nowrap' }} $id="kD">Starts on its first signal</div>
          <Icon name="circle-question-mark" size={16} color={c.info} $id="kE" />
        </div>,
        state === 'sigstopped', 38, 'A signal strategy has no start.', 'Send a long_entry or short_entry to its webhook.', 'right')}
      {!runD && !lockedD && !d.signal && <Button theme={theme} variant="primary" size={32} label="Start run" $id="kF" />}
      {!runD && (liveOn ? <Button theme={theme} variant="secondary" size={32} label="Disable LIVE" $id="kG" /> : <Button theme={theme} variant="danger-outline" size={32} label="Enable LIVE" $id="kH" />)}
      {withTip(<Button theme={theme} variant="secondary" size={32} label="Edit" state={runD ? 'disabled' : 'default'} $id="kI" />, state === 'editdisabled', 38, 'Cannot edit while running', '', 'right')}
      <Button theme={theme} variant="danger-outline" size={32} label="Delete" state={runD ? 'disabled' : 'default'} $id="kJ" />
      <Button theme={theme} variant="ghost" size={32} label="Back" $id="kK" />
    </div>
  );
  // The header band rises above the tabs only while one of its tooltips shows; otherwise it would also rise above the dialog scrim.
  const headerD = (
    <div layer-name="Header band" style={{ position: 'relative', zIndex: state === 'sigstopped' || state === 'editdisabled' ? 4 : undefined, display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box', padding: '16px 16px 12px', background: c.surface, borderBottom: hair }} $id="kL">
      <div style={t12} $id="kM">{d.universe}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }} $id="kN">
        <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: '32px', fontWeight: 600, letterSpacing: '-0.02em', fontStretch: '112.5%', color: c.text, whiteSpace: 'nowrap' }} $id="kO">{d.title}</div>
        {actionsD}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 24 }} $id="kP">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} $id="kQ">
          <StatusPill theme={theme} label={runD ? 'running' : 'stopped'} tone={runD ? 'working' : 'off'} $id="kR" />
          <Tag theme={theme} label={d.mode} tone={liveOn ? 'warning' : 'neutral'} variant="soft" $id="kS" />
          {lockedD && <Tag theme={theme} label="WEBHOOK LOCKED" tone="loss" variant="solid" mono={false} $id="kT" />}
          {d.signal && <Tag theme={theme} label="Signal mode" tone="info" variant="soft" mono={false} $id="kU" />}
          <Tag theme={theme} label={d.type} tone="neutral" variant="outline" mono={false} $id="kV" />
          <Tag theme={theme} label={d.direction} tone="neutral" variant="outline" $id="kW" />
          <Tag theme={theme} label={d.product} tone="neutral" variant="outline" $id="kX" />
        </div>
        <div style={{ ...t12, fontFamily: MONO, whiteSpace: 'nowrap' }} $id="kY">{runD ? d.meta : d.meta.split(' · Current run')[0]}</div>
      </div>
    </div>
  );

  // Live tab
  const sd = runD ? (state === 'rejected' ? PNL_D[strategy].rej : PNL_D[strategy].run) : PNL_D[strategy].stop;
  const pillD = state === 'error' ? <StatusPill theme={theme} label="error" tone="failed" $id="kZ" /> : state === 'polling' ? <StatusPill theme={theme} label="polling" tone="unknown" $id="la" /> : runD ? <StatusPill theme={theme} label="live" tone="working" $id="lb" /> : <StatusPill theme={theme} label="idle" tone="off" $id="lc" />;
  const subRow = (k, v) => <div style={{ display: 'flex', gap: 4, whiteSpace: 'nowrap' }} $id="ld"><div style={t12} $id="le">{k}</div><div style={{ ...t12, fontFamily: MONO }} $id="lf">{v}</div></div>;
  const pnlPanelD = (
    <SectionPanel theme={theme} title="Live P&L" meta={runD ? 'Realized + Unrealized = Total, streamed from the engine while the run is active.' : 'Last run: realized P&L from the most recent run; resets on the next Start.'} actions={withTip(pillD, state === 'error', 30, 'Could not subscribe to this strategy.', 'The figures below may be stale.', 'right')} divide="bottom" $id="lg">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="lh">
        {state === 'polling' && <div layer-name="Polling hint" style={{ ...t12, padding: '12px 16px 0' }} $id="li">Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower.</div>}
        <StatStrip theme={theme} size="xl" padding={16} divide="none" items={[
          { label: 'Realized', value: sd.r },
          { label: 'Unrealized', value: sd.u },
          { label: 'Total P&L', value: sd.t },
        ]} $id="lj" />
        <div layer-name="Peak row" style={{ display: 'flex', alignItems: 'center', gap: 24, height: 28, padding: '0 16px 12px' }} $id="lk">
          {subRow('Peak:', sd.peak)}
          {subRow('Trough:', sd.trough)}
          {subRow(sd.at, sd.when)}
        </div>
      </div>
    </SectionPanel>
  );
  const LC = [
    { label: '#', w: 40 }, { label: 'Symbol' }, { label: 'Pos', w: 56 }, { label: 'Qty', w: 64, r: 1 },
    { label: 'Entry', w: 88, r: 1 }, { label: 'LTP', w: 88, r: 1 }, { label: 'MTM', w: 104, r: 1 }, { label: 'Eff. SL', w: 112, r: 1 },
    { label: 'Eff. Tgt', w: 88, r: 1 }, { label: 'Trail', w: 160, r: 1 }, { label: 'State', w: 104 }, { label: 'Actions', w: 96, r: 1 },
  ];
  const lcell = (i, child) => {
    const col = LC[i];
    const after = i > 0 && LC[i - 1].r && !col.r;
    return <div key={i} layer-name="Cell" style={{ display: 'flex', alignItems: 'center', justifyContent: col.r ? 'flex-end' : 'flex-start', boxSizing: 'border-box', width: col.w, flex: col.w ? 'none' : 1, flexShrink: col.w ? 0 : 1, minWidth: 0, padding: after ? '0 8px 0 24px' : '0 8px', overflow: col.r && i === 11 ? 'visible' : 'hidden' }} $id="ll">{child}</div>;
  };
  const num = (s, col) => <div style={{ ...m14, color: s === '--' ? c.text3 : col || c.text }} $id="lm">{s}</div>;
  const legView = (l, i) => {
    const rejected = state === 'rejected' && l.n === '2';
    const live = runD && !rejected;
    return {
      ...l,
      entry: live ? l.entry : '--', ltp: live ? l.ltp : '--', mtm: live ? l.mtm : '--', sl: live ? l.sl : '--', tgt: live ? l.tgt : '--',
      trailSl: live && l.trailSl, tr: live ? l.tr : rejected ? null : l.stopTr,
      st: rejected ? ['rejected', 'failed'] : runD ? ['open', 'working'] : ['closed', 'done'],
      canClose: live,
      tip: rejected && state === 'rejected' ? 'Leg is not open' : state === 'stopped' && i === 0 ? 'Strategy not running' : '',
    };
  };
  const legsTableD = (
    <div layer-name="Legs table" style={{ display: 'flex', flexDirection: 'column', width: '100%', background: c.surface }} $id="ln">
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: 32, padding: '0 8px', background: c.raised, borderBottom: hair }} $id="lo">
        {LC.map((col, i) => lcell(i, <div style={micro} $id="lp">{col.label}</div>))}
      </div>
      {LEGS_D[strategy].map((l0, i, arr) => {
        const l = legView(l0, i);
        const mcol = l.mtm.charAt(0) === '+' ? c.profit : l.mtm.charAt(0) === '-' ? c.loss : c.text;
        return (
          <div key={l.n} layer-name="Row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: 36, padding: '0 8px', borderBottom: i === arr.length - 1 ? 'none' : '1px solid ' + c.grid }} $id="lq">
            {lcell(0, <div style={{ ...m14, color: c.text2 }} $id="lr">{l.n}</div>)}
            {lcell(1, <div style={{ ...m14, overflow: 'hidden', textOverflow: 'ellipsis' }} $id="ls">{l.sym}</div>)}
            {lcell(2, <Tag theme={theme} label={l.pos} tone={l.pos === 'B' || l.pos === 'Long' ? 'buy' : l.pos === 'S' || l.pos === 'Short' ? 'sell' : 'neutral'} variant="soft" $id="lt" />)}
            {lcell(3, num(l.qty))}
            {lcell(4, num(l.entry))}
            {lcell(5, num(l.ltp))}
            {lcell(6, num(l.mtm, mcol))}
            {lcell(7, <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }} $id="lu">{num(l.sl)}{l.trailSl && <div style={{ ...t12, color: c.warning, whiteSpace: 'nowrap' }} $id="lv">(trail)</div>}</div>)}
            {lcell(8, num(l.tgt))}
            {lcell(9, l.tr ? (
              <div layer-name="Trail" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }} $id="lw">
                <div style={{ ...t12, color: l.tr[2] ? c.warning : c.text2, whiteSpace: 'nowrap' }} $id="lx">{l.tr[0]}</div>
                <div style={{ ...t12, color: c.text3, whiteSpace: 'nowrap' }} $id="ly">{l.tr[1]}</div>
              </div>
            ) : num('--'))}
            {lcell(10, <StatusPill theme={theme} label={l.st[0]} tone={l.st[1]} $id="lz" />)}
            {lcell(11, withTip(<Button theme={theme} variant="secondary" size={24} label="Close leg" state={l.canClose ? 'default' : 'disabled'} $id="lA" />, !!l.tip, 30, l.tip, '', 'right'))}
          </div>
        );
      })}
    </div>
  );
  const legsPanelD = (
    <SectionPanel theme={theme} title="Legs" meta={runD ? 'Active run: LTP, MTM and effective SL from the engine.' : 'Run inactive: start the strategy to see live state here.'} divide="bottom" $id="lB">
      {legsTableD}
    </SectionPanel>
  );
  const liveD = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="lC">
      {pnlPanelD}
      {legsPanelD}
    </div>
  );

  // Setup tab
  const kvD = strategy === 'nifty' ? [
    { label: 'Name', value: 'NIFTY iron condor', mono: false }, { label: 'Kind', value: 'batch' }, { label: 'Universe', value: 'Weekly & Monthly Expiries', mono: false },
    { label: 'Underlying', value: 'NIFTY (NSE_INDEX)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:35' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Price type', value: 'MARKET' }, { label: 'Daily loss limit', value: '₹5,000.00' },
  ] : [
    { label: 'Name', value: 'RELIANCE trend', mono: false }, { label: 'Kind', value: 'signal' }, { label: 'Universe', value: 'Stocks: Cash / F&O', mono: false },
    { label: 'Underlying', value: 'RELIANCE (NSE)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:20' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Price type', value: 'MARKET' }, { label: 'Daily loss limit', value: 'off' },
  ];
  const setupD = (
    <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: hair }} $id="lD">
      <div style={{ display: 'flex', flexDirection: 'column', width: 440, flexShrink: 0, borderRight: hair }} $id="lE">
        <SectionPanel theme={theme} title="Strategy setup" divide="bottom" actions={<Button theme={theme} variant="secondary" size={28} label="Edit" state={runD ? 'disabled' : 'default'} $id="lG" />} $id="lF">
          <div style={{ display: 'flex', flexDirection: 'column', padding: '12px 16px 4px', gap: 4 }} $id="lH">
            <div style={t12} $id="lI">Full configuration as last saved. Edit when stopped.</div>
            <KeyValueList theme={theme} density={32} items={kvD} $id="lJ" />
          </div>
        </SectionPanel>
        <SectionPanel theme={theme} title="Scheduler" $id="lK">
          <div style={{ display: 'flex', padding: '4px 16px' }} $id="lL"><KeyValueList theme={theme} density={32} items={[
            { label: 'Enabled', value: 'yes', mono: false }, { label: 'Days', value: 'MON, TUE, WED, THU, FRI' }, { label: 'Start time (IST)', value: '09:35' },
            { label: 'Auto-stop time (IST)', value: '15:15' }, { label: 'Default mode', value: 'sandbox' },
          ]} $id="lM" /></div>
        </SectionPanel>
      </div>
      <div style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="lN">
        <SectionPanel theme={theme} title="Legs" meta={d.legs.length === 1 ? '1 leg configured.' : d.legs.length + ' legs configured.'} $id="lO">
          {strategy === 'nifty' ? (
            <DataTable theme={theme} density={32} inset={12} columns={[
              { label: '#', width: 48, kind: 'code' }, { label: 'Segment', width: 104 }, { label: 'Instrument', kind: 'code' }, { label: 'Pos', width: 64, kind: 'tag' },
              { label: 'Qty', width: 88, align: 'right', kind: 'number' }, { label: 'Expiry', width: 120, kind: 'code' }, { label: 'Type', width: 72 }, { label: 'Strike', width: 136, kind: 'code' },
            ]} rows={[
              ['1', 'options', 'NIFTY', { label: 'S', tone: 'sell' }, '1 lots', 'monthly', 'CE', 'ATM (OTM6)'],
              ['2', 'options', 'NIFTY', { label: 'B', tone: 'buy' }, '1 lots', 'monthly', 'CE', 'ATM (OTM10)'],
              ['3', 'options', 'NIFTY', { label: 'S', tone: 'sell' }, '1 lots', 'monthly', 'PE', 'ATM (OTM6)'],
              ['4', 'options', 'NIFTY', { label: 'B', tone: 'buy' }, '1 lots', 'monthly', 'PE', 'ATM (OTM10)'],
            ]} $id="lP" />
          ) : (
            <DataTable theme={theme} density={32} inset={12} columns={[
              { label: '#', width: 48, kind: 'code' }, { label: 'Symbol', kind: 'code' }, { label: 'Exchange', width: 104, kind: 'code' }, { label: 'Segment', width: 104 },
              { label: 'Side', width: 80, kind: 'tag' }, { label: 'Qty', width: 112, align: 'right', kind: 'number' }, { label: 'Expiry', width: 104 },
            ]} rows={[['1', 'RELIANCE', 'NSE', 'cash', { label: 'both', tone: 'neutral', variant: 'outline' }, '250 shares', '--']]} $id="lQ" />
          )}
        </SectionPanel>
      </div>
    </div>
  );

  // Positions tab
  const posRows = SYM4.map((s, i) => [{ s }, 'NFO', 'MIS', { label: state === 'brokerdown' ? 'local/unreconciled' : 'broker', tone: 'neutral', variant: 'outline' }, { label: i % 2 ? 'long' : 'short', tone: i % 2 ? 'buy' : 'sell' }, i % 2 ? '75' : '-75', PX42[i], ['62.40', '27.15', '58.90', '31.60'][i], ['+705.00', '-382.50', '+562.50', '-337.50'][i], '0.00']);
  const positionsD = (
    <SectionPanel theme={theme} title="Strategy positions" divide="bottom" $id="lR">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="lS">
        <div layer-name="Description" style={{ display: 'flex', flexWrap: 'wrap', padding: '12px 16px', borderBottom: hair }} $id="lT">
          <div style={t12} $id="lU">{state === 'brokerdown' ? "The broker did not answer, so these are net positions derived from this strategy's filled orders. " : 'Broker quantities are overlaid on every attributable unresolved owner across all runs. Rows marked local/unreconciled were omitted by the broker book or cannot be divided safely; broker/shared is the undivided contract aggregate. '}Run <span style={{ fontFamily: MONO }} $id="lV">#42</span>.</div>
        </div>
        <div layer-name="Tiles" style={{ display: 'flex', alignItems: 'stretch', borderBottom: hair }} $id="lW">
          <div style={{ display: 'flex', flex: 3, minWidth: 0 }} $id="lX">
            <StatStrip theme={theme} size="md" padding={16} divide="none" items={[
              { label: 'Realized (this run)', value: '--' }, { label: 'Unrealized', value: '+547.50' }, { label: 'Run total', value: '+547.50' },
            ]} $id="lY" />
          </div>
          <div layer-name="Cumulative cell" style={{ display: 'flex', flex: 1, minWidth: 0, boxSizing: 'border-box', padding: '16px 16px', borderLeft: '2px solid ' + c.lineStrong }} $id="lZ">
            <Stat theme={theme} label="Cumulative realized" value="-75.00" caption="Lifetime across all runs" size="md" $id="ma" />
          </div>
        </div>
        <DataTable theme={theme} density={36} inset={16} columns={[
          { label: 'Symbol', kind: 'symbol' }, { label: 'Exchange', width: 88, kind: 'code' }, { label: 'Product', width: 80, kind: 'code' }, { label: 'Source', width: 144, kind: 'tag' },
          { label: 'Side', width: 72, kind: 'tag' }, { label: 'Net Qty', width: 80, align: 'right', kind: 'number' }, { label: 'Avg Entry', width: 104, align: 'right', kind: 'number' },
          { label: 'LTP', width: 96, align: 'right', kind: 'number' }, { label: 'Unrealized', width: 112, align: 'right', kind: 'signed' }, { label: 'Realized (lifetime)', width: 152, align: 'right', kind: 'signed' },
        ]} rows={posRows} $id="mb" />
      </div>
    </SectionPanel>
  );

  // Orders and Trades: wide broker tables freeze two columns and scroll the rest sideways.
  const sumW = (cols) => cols.reduce((a, col) => a + col.width, 0) + 8;
  const frozenTable = (cols, rows, nFrozen, dens) => {
    const fc = cols.slice(0, nFrozen);
    const rc = cols.slice(nFrozen);
    const fw = sumW(fc);
    const rw = sumW(rc);
    const view = 1200 - fw;
    const thumb = Math.round((view * view) / rw);
    return (
      <div layer-name="Scrolling table" style={{ display: 'flex', flexDirection: 'column' }} $id="mc">
        <div style={{ display: 'flex', alignItems: 'stretch' }} $id="md">
          <div layer-name="Frozen columns" style={{ display: 'flex', width: fw, flexShrink: 0, borderRight: hair }} $id="me">
            <DataTable theme={theme} density={dens || 28} inset={12} columns={fc} rows={rows.map((r) => r.slice(0, nFrozen))} $id="mf" />
          </div>
          <div layer-name="Scroll viewport" style={{ display: 'flex', flex: 1, minWidth: 0, overflow: 'hidden' }} $id="mg">
            <div style={{ display: 'flex', width: rw, flexShrink: 0 }} $id="mh">
              <DataTable theme={theme} density={dens || 28} inset={12} columns={rc} rows={rows.map((r) => r.slice(nFrozen))} $id="mi" />
            </div>
          </div>
        </div>
        <div layer-name="Scrollbar" style={{ display: 'flex', alignItems: 'center', height: 12, boxSizing: 'border-box', padding: '0 0 0 ' + (fw + 2) + 'px', borderTop: '1px solid ' + c.grid }} $id="mj">
          <div style={{ width: thumb, height: 4, borderRadius: 2, background: c.edge }} $id="mk" />
        </div>
      </div>
    );
  };
  const brokerCols = (trades) => [
    { label: 'Broker time', width: 160, kind: 'code' }, { label: 'Broker order id', width: 128, kind: 'code' },
    { label: 'Run', width: 56, kind: 'code' }, { label: 'Leg', width: 48, kind: 'code' }, { label: 'Kind', width: 80, kind: 'tag' }, { label: 'Symbol', width: 168, kind: 'code' },
    { label: 'Exchange', width: 80, kind: 'code' }, { label: 'Action', width: 72, kind: 'tag' }, { label: 'Product', width: 72, kind: 'code' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' },
    ...(trades ? [{ label: 'Average price', width: 120, align: 'right', kind: 'number' }, { label: 'Trade value', width: 112, align: 'right', kind: 'number' }]
      : [{ label: 'Price', width: 80, align: 'right', kind: 'number' }, { label: 'Trigger', width: 80, align: 'right', kind: 'number' }, { label: 'Broker status', width: 120, kind: 'status' }]),
    { label: 'Local status/ref', width: 336, kind: 'code' }, { label: 'Local rejection', width: 136, kind: 'code' }, { label: 'Reconciliation', width: 128 },
  ];
  const brokerRows = (trades) => SYM4.map((s, i) => [
    '2026-12-17 09:35:01', OID42[i], '#42', String(i + 1), { label: 'entry', tone: 'neutral', variant: 'outline' }, s, 'NFO', ACT4[i], 'MIS', '75',
    ...(trades ? [PX42[i], TV42[i]] : [PX42[i], '0.00', 'complete']),
    'filled / ' + REF4[i], '', 'Matched',
  ]);
  const auditOrderRows = [
    ...((state === 'unavailable' || state === 'ordersempty') ? SYM4.map((s, i) => ['17 Dec 2026, 09:35:01 IST', { label: 'entry', tone: 'neutral', variant: 'outline' }, String(i + 1), s, ACT4[i], '75', 'complete', OID42[i], '']) : []),
    ...SYM4.map((s, i) => ['16 Dec 2026, 15:15:03 IST', { label: 'exit_eod', tone: 'neutral', variant: 'outline' }, String(i + 1), s, ACT4[i] === 'SELL' ? 'BUY' : 'SELL', '75', 'complete', OID41X[i], '']),
    ...SYM4.map((s, i) => ['16 Dec 2026, 09:35:01 IST', { label: 'entry', tone: 'neutral', variant: 'outline' }, String(i + 1), s, ACT4[i], '75', 'complete', OID41E[i], '']),
  ];
  const noteD = (tone, text) => <div style={{ display: 'flex', padding: 16, borderBottom: hair }} $id="ml"><InlineAlert theme={theme} tone={tone} text={text} $id="mm" /></div>;
  const ordersD = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="mn">
      {state === 'norun' && noteD('warning', 'Broker orderbook was not requested because no strategy run is available. Showing recorded strategy audit data, which is not broker confirmation.')}
      {state === 'unavailable' && noteD('warning', 'Broker unavailable: showing recorded strategy audit, which may lag.')}
      {state === 'ordersloading' && noteD('info', 'Loading broker orderbook...')}
      {state !== 'norun' && state !== 'unavailable' && state !== 'ordersloading' && (
        <SectionPanel theme={theme} title="Broker-confirmed orders" meta="Broker status, quantity and prices are primary. Strategy context is attached only by an exact, unique broker order id. Run #42." divide="bottom" $id="mo">
          {state === 'ordersempty' ? <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 16px' }} $id="mp"><div style={t14} $id="mq">Broker reports no orders for run <span style={{ fontFamily: MONO }} $id="mr">#42</span>.</div></div> : frozenTable(brokerCols(false), brokerRows(false), 2)}
        </SectionPanel>
      )}
      {state !== 'norun' && state !== 'ordersloading' && (
        <SectionPanel theme={theme} title="Strategy audit records" meta="Recorded by the strategy engine. These rows are local audit history, not broker confirmation." divide="bottom" $id="ms">
          <DataTable theme={theme} density={28} inset={12} columns={[
            { label: 'Placed', width: 200, kind: 'code' }, { label: 'Kind', width: 136, kind: 'tag' }, { label: 'Leg', width: 48, kind: 'code' }, { label: 'Symbol', kind: 'code' },
            { label: 'Action', width: 72, kind: 'tag' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' }, { label: 'Status', width: 120, kind: 'status' },
            { label: 'Broker order id', width: 136, kind: 'code' }, { label: 'Reject reason', width: 160, kind: 'text' },
          ]} rows={auditOrderRows} $id="mt" />
        </SectionPanel>
      )}
    </div>
  );
  const auditTradeRows = [
    ...SYM4.map((s, i) => ['16 Dec 2026, 15:15:03 IST', '#41', { label: 'exit_eod', tone: 'neutral', variant: 'outline' }, s, 'NFO', ACT4[i] === 'SELL' ? 'BUY' : 'SELL', '75', PX41X[i], TV41X[i], OID41X[i]]),
    ...SYM4.map((s, i) => ['16 Dec 2026, 09:35:01 IST', '#41', { label: 'entry', tone: 'neutral', variant: 'outline' }, s, 'NFO', ACT4[i], '75', PX41E[i], TV41E[i], OID41E[i]]),
  ];
  const tradesD = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="mu">
      <SectionPanel theme={theme} title="Broker-confirmed trades" meta="Broker fill quantity, average price and trade value are primary. Run #42." divide="bottom" $id="mv">
        {frozenTable(brokerCols(true), brokerRows(true), 2)}
      </SectionPanel>
      <SectionPanel theme={theme} title="Strategy audit records" meta="Filled rows recorded by the strategy engine. These are local audit history, not broker confirmation." divide="bottom" $id="mw">
        <DataTable theme={theme} density={28} inset={12} columns={[
          { label: 'Filled', width: 200, kind: 'code' }, { label: 'Run', width: 56, kind: 'code' }, { label: 'Kind', width: 120, kind: 'tag' }, { label: 'Symbol', kind: 'code' },
          { label: 'Exchange', width: 72, kind: 'code' }, { label: 'Action', width: 72, kind: 'tag' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' },
          { label: 'Executed Price', width: 128, align: 'right', kind: 'number' }, { label: 'Trade Value', width: 112, align: 'right', kind: 'number' }, { label: 'Order ID', width: 144, kind: 'code' },
        ]} rows={auditTradeRows} $id="mx" />
      </SectionPanel>
    </div>
  );

  // Events tab
  const evD = [
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry BUY 75 NIFTY29DEC2625500PE placed'],
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry SELL 75 NIFTY29DEC2625700PE placed'],
    state === 'rejected'
      ? ['17 Dec 2026, 09:35:01 IST', 'leg_entry_rejected', 'warn', 'Entry rejected on leg 2: Insufficient funds. Required: ₹2418.75, Available: ₹1250.00, Shortage: ₹1168.75']
      : ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry BUY 75 NIFTY29DEC2626500CE placed'],
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry SELL 75 NIFTY29DEC2626300CE placed'],
    ['17 Dec 2026, 09:35:00 IST', 'run_started', 'info', 'Run started in sandbox mode (scheduler)'],
  ];
  const sevTone = { info: 'neutral', warn: 'warning', critical: 'loss' };
  const eventsD = (
    <SectionPanel theme={theme} title="Audit trail" meta="Every event the strategy module publishes lands here, newest first." divide="bottom" $id="my">
      <DataTable theme={theme} density={32} inset={12} columns={[
        { label: 'Time', width: 232, kind: 'code' }, { label: 'Kind', width: 184, kind: 'tag' }, { label: 'Severity', width: 96, kind: 'tag' }, { label: 'Message', kind: 'text' },
      ]} rows={evD.map((e) => [e[0], { label: e[1], tone: 'neutral', variant: 'outline' }, { label: e[2], tone: sevTone[e[2]], variant: 'soft' }, e[3]])} $id="mz" />
    </SectionPanel>
  );

  // Risk tab
  const riskD = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="mA">
      <SectionPanel theme={theme} title="Strategy-level risk" divide="bottom" $id="mB">
        <div style={{ display: 'flex', flexDirection: 'column' }} $id="mC">
          <div style={{ ...t12, padding: '12px 16px 4px' }} $id="mD">Overall SL and Overall Target trigger exits from LTP-based MTM. MARKET orders fill at the available bid/ask, so final realized P&L can differ from the trigger value.</div>
          <div style={{ display: 'flex', gap: 32, padding: '0 16px 4px' }} $id="mE">
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="mF"><KeyValueList theme={theme} density={32} items={[
              { label: 'Overall SL', value: '₹3,000.00 MTM' }, { label: 'Overall Target', value: '₹2,500.00 MTM' }, { label: 'Trail-SL-to-entry', value: 'off', mono: false },
            ]} $id="mG" /></div>
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="mH"><KeyValueList theme={theme} density={32} items={[
              { label: 'Lock-profit mode', value: 'Lock + Trail (rising floor)', mono: false }, { label: 'If profit reaches', value: '₹1,500.00' }, { label: 'Lock floor', value: '₹750.00' }, { label: 'Trail step', value: '₹250.00' },
            ]} $id="mI" /></div>
          </div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Per-leg risk" divide="bottom" $id="mJ">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: '#', width: 56, kind: 'code' }, { label: 'Type', kind: 'text' }, { label: 'Measured in', width: 160, kind: 'tag' }, { label: 'Stop loss', width: 144, align: 'right', kind: 'number' },
          { label: 'Target', width: 144, align: 'right', kind: 'number' }, { label: 'Trail X / Y', width: 176, align: 'right', kind: 'number' },
        ]} rows={[
          ['1', 'S · options · CE', { label: 'points', tone: 'neutral', variant: 'soft' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['2', 'B · options · CE', { label: 'points', tone: 'neutral', variant: 'soft' }, '--', '--', '-- / --'],
          ['3', 'S · options · PE', { label: 'points', tone: 'neutral', variant: 'soft' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['4', 'B · options · PE', { label: 'points', tone: 'neutral', variant: 'soft' }, '--', '--', '-- / --'],
        ]} $id="mK" />
      </SectionPanel>
    </div>
  );

  // Webhook tab
  const pre = (s) => <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 12, borderRadius: 6, whiteSpace: 'nowrap' }} $id="mL">{s}</div>;
  const lab = (s) => <div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }} $id="mM">{s}</div>;
  const payload = (p) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }} $id="mN">
      <div style={{ display: 'flex' }} $id="mO"><Tag theme={theme} label={p[0]} tone={p[2]} variant="outline" mono={false} $id="mP" /></div>
      {pre('{"action":"' + p[1] + '","leg_id":1}')}
    </div>
  );
  const webhookD = (
    <SectionPanel theme={theme} title="TradingView webhook" meta="The URL carries a per-strategy secret token. The token is shown once on create or rotate, and stored only as a hash." divide="bottom" $id="mQ">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, width: 760, boxSizing: 'border-box' }} $id="mR">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="mS">
          {lab('Webhook URL (token redacted)')}
          <Input theme={theme} value="https://algo.example.com/strategy/webhook/••••••••••••" mono $id="mT" />
          <div style={t12} $id="mU">Lost the token? Rotate it below; the previous one stops working immediately.</div>
        </div>
        {d.signal ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="mV">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="mW">
              {lab('TradingView alert payloads (one per signal action)')}
              <div style={t12} $id="mX">Each TradingView alert sends one of the four payloads below. Mismatched signals (a <span style={{ fontFamily: MONO }} $id="mY">long_exit</span> on a flat leg) are no-ops, so a repeated alert is safe.</div>
            </div>
            <div style={{ display: 'flex', gap: 12 }} $id="mZ">{payload(['Long entry', 'long_entry', 'buy'])}{payload(['Long exit', 'long_exit', 'neutral'])}</div>
            <div style={{ display: 'flex', gap: 12 }} $id="na">{payload(['Short entry', 'short_entry', 'sell'])}{payload(['Short exit', 'short_exit', 'neutral'])}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="nb">
            {lab('TradingView alert message body')}
            {pre('{"action":"start","mode":"sandbox"}')}
            <div style={t12} $id="nc">Send <span style={{ fontFamily: MONO }} $id="nd">{'{"action":"stop"}'}</span> to square off and finalize the run.</div>
          </div>
        )}
        {lockedD && <InlineAlert theme={theme} tone="loss" text="The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." $id="ne" />}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }} $id="nf"><Button theme={theme} variant="secondary" size={32} label="Rotate token" $id="ng" /></div>
      </div>
    </SectionPanel>
  );

  // History tab
  const capD = (s) => <div layer-name="Caption" style={{ ...micro, padding: '16px 16px 0' }} $id="nh">{s}</div>;
  const chip = (k, pnl) => (
    <div layer-name="Exit reason" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 6, border: '1px solid ' + c.line, background: c.raised }} $id="ni">
      <Tag theme={theme} label={k} tone="neutral" variant="outline" $id="nj" />
      <div style={t12} $id="nk">4 (133%)</div>
      <div style={{ ...t12, fontFamily: MONO, color: pnl.charAt(0) === '+' ? c.profit : c.loss }} $id="nl">{pnl}</div>
    </div>
  );
  const modeCard = (live) => (
    <div layer-name={live ? 'Live mode' : 'Sandbox mode'} style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0, padding: 16, borderLeft: live ? 'none' : hair }} $id="nm">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} $id="nn">
        <Tag theme={theme} label={live ? 'LIVE' : 'SANDBOX'} tone={live ? 'warning' : 'neutral'} variant="soft" $id="no" />
        <div style={t12} $id="np">{live ? '0 trades · 0 legs' : '3 trades · 12 legs'}</div>
      </div>
      <div style={{ display: 'flex', gap: 16 }} $id="nq">
        <div style={{ display: 'flex', flex: 1 }} $id="nr"><Stat theme={theme} label="Net P&L" value={live ? '--' : '-75.00'} caption="" size="md" $id="ns" /></div>
        <div style={{ display: 'flex', flex: 1 }} $id="nt"><Stat theme={theme} label="Win rate" value={live ? '--' : '66.7%'} tone="text" caption="" size="md" $id="nu" /></div>
        <div style={{ display: 'flex', flex: 1 }} $id="nv"><Stat theme={theme} label="Wins / Total" value={live ? '0 / 0' : '2 / 3'} tone="text" caption="" size="md" $id="nw" /></div>
      </div>
    </div>
  );
  const legDetailRows = [];
  HIST_LEGS.forEach((h) => h[4].forEach((p, i) => legDetailRows.push([h[0], { label: 'sandbox', tone: 'neutral', variant: 'soft' }, { s: SYM4[i], e: 'NFO' }, { label: i % 2 ? 'long' : 'short', tone: i % 2 ? 'buy' : 'sell' }, '75', h[1], p[0], h[2], p[1], { label: h[3], tone: 'neutral', variant: 'outline' }, p[2]])));
  const LEG_COLS = [
    { label: 'Run', width: 64, kind: 'code' }, { label: 'Mode', width: 96, kind: 'tag' },
    { label: 'Symbol', width: 232, kind: 'symbol' }, { label: 'Side', width: 72, kind: 'tag' }, { label: 'Qty', width: 64, align: 'right', kind: 'number' },
    { label: 'Entry time', width: 248, kind: 'code' }, { label: 'Entry', width: 80, align: 'right', kind: 'number' }, { label: 'Exit time', width: 248, kind: 'code' },
    { label: 'Exit', width: 80, align: 'right', kind: 'number' }, { label: 'Exit kind', width: 192, kind: 'tag' }, { label: 'P&L', width: 120, align: 'right', kind: 'signed' },
  ];
  const historyD = state === 'historyempty' ? (
    <SectionPanel theme={theme} title="Strategy performance" divide="bottom" $id="nx">
      <EmptyState theme={theme} icon="chart-no-axes-column" title="No history yet." helper="Each completed entry+exit will appear here as one trade row." action="" $id="ny" />
    </SectionPanel>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="nz">
      <SectionPanel theme={theme} title="Strategy performance" meta="Aggregated across every closed trade: all runs, all days, both modes." divide="bottom" actions={<Segmented theme={theme} options={['All (12)', 'Live (0)', 'Sandbox (12)']} selected={0} mono={false} size={28} $id="nB" />} $id="nA">
        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 16 }} $id="nC">
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Trades', value: '3', tone: 'text' }, { label: 'Win rate', value: '66.7%', tone: 'text' }, { label: 'Wins / Losses', value: '2 / 1', tone: 'text' },
            { label: 'Total P&L', value: '-75.00' }, { label: 'Avg P&L / run', value: '-25.00' },
          ]} $id="nD" />
          {capD('Winner / loser profile')}
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Avg win', value: '+1,087.50' }, { label: 'Avg loss', value: '-2,250.00' }, { label: 'Reward / Risk', value: '0.48', tone: 'text' },
            { label: 'Profit factor', value: '0.97', tone: 'text' }, { label: 'Best / Worst', value: '+1,312.50 / -2,250.00', tone: 'text' },
          ]} $id="nE" />
          {capD('Risk & behaviour')}
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Max drawdown', value: '-2,250.00' }, { label: 'Worst losing streak', value: '1 loss', tone: 'text' }, { label: 'Best winning streak', value: '1 win', tone: 'text' },
            { label: 'Avg trade duration', value: '3.6h', tone: 'text' }, { label: 'Gross win / loss', value: '+2,175.00 / -2,250.00', tone: 'text' },
          ]} $id="nF" />
          {capD('Exit reasons')}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 16px 0' }} $id="nG">
            {chip('exit_eod', '+1,312.50')}{chip('exit_overall_sl', '-2,250.00')}{chip('exit_overall_target', '+862.50')}
          </div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="By mode" meta="Sandbox trades used no real money; live trades did. Win rate counts a multi-leg basket as one trade attempt." divide="bottom" $id="nH">
        <div style={{ display: 'flex' }} $id="nI">{modeCard(true)}{modeCard(false)}</div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Trade summary (per run)" meta="One row per run (= one trade attempt). Net P&L is the sum of every leg's round-trip in that run." divide="bottom" $id="nJ">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: 'Run', width: 72, kind: 'code' }, { label: 'Mode', width: 104, kind: 'tag' }, { label: 'Legs', width: 72, align: 'right', kind: 'number' },
          { label: 'Entry (first leg)', width: 248, kind: 'code' }, { label: 'Exit (last leg)', width: 232, kind: 'code' }, { label: 'Duration', width: 104, kind: 'code' },
          { label: 'Exit kinds', kind: 'tag' }, { label: 'Net P&L', width: 128, align: 'right', kind: 'signed' },
        ]} rows={[
          ['#41', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '16 Dec 2026, 09:35:01 IST', '16 Dec 2026, 15:15:03 IST', '5.7h', { label: 'exit_eod', tone: 'neutral', variant: 'outline' }, '+1,312.50'],
          ['#40', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '15 Dec 2026, 09:35:01 IST', '15 Dec 2026, 11:02:46 IST', '1.5h', { label: 'exit_overall_sl', tone: 'neutral', variant: 'outline' }, '-2,250.00'],
          ['#39', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '12 Dec 2026, 09:35:01 IST', '12 Dec 2026, 13:20:14 IST', '3.8h', { label: 'exit_overall_target', tone: 'neutral', variant: 'outline' }, '+862.50'],
        ]} $id="nK" />
      </SectionPanel>
      <SectionPanel theme={theme} title="Leg detail" meta="One row per leg round-trip, FIFO-matched within each leg. Useful for diagnosing which leg of a basket carried the run's P&L." divide="bottom" $id="nL">
        {frozenTable(LEG_COLS, legDetailRows, 2, 32)}
      </SectionPanel>
      <SectionPanel theme={theme} title="Run history" meta="Every Start spawns a run row; each row aggregates the leg trades above into a single finalised P&L." divide="bottom" $id="nM">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: 'Run #', width: 80, kind: 'code' }, { label: 'Mode', width: 104, kind: 'tag' }, { label: 'Started', width: 248, kind: 'code' }, { label: 'Stopped', width: 248, kind: 'code' },
          { label: 'Reason', width: 160, kind: 'tag' }, { label: 'Trigger', width: 120, kind: 'text' }, { label: 'P&L', align: 'right', kind: 'signed' },
        ]} rows={[
          ['42', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '17 Dec 2026, 09:35:00 IST', '--', '--', 'scheduler', '--'],
          ['41', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '16 Dec 2026, 09:35:00 IST', '16 Dec 2026, 15:15:04 IST', { label: 'eod', tone: 'neutral', variant: 'outline' }, 'scheduler', '+1,312.50'],
          ['40', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '15 Dec 2026, 09:35:00 IST', '15 Dec 2026, 11:02:47 IST', { label: 'overall_sl', tone: 'neutral', variant: 'outline' }, 'scheduler', '-2,250.00'],
          ['39', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '12 Dec 2026, 09:35:00 IST', '12 Dec 2026, 13:20:15 IST', { label: 'overall_target', tone: 'neutral', variant: 'outline' }, 'scheduler', '+862.50'],
        ]} $id="nN" />
      </SectionPanel>
    </div>
  );

  const AUTO_H = [900, 900, 900, 900, 900, 900, 900, 900, 1700];
  const autoH = PAGE_D.includes(state) || state === 'historyempty' ? 900 : AUTO_H[tab] || 900;

  const isDesk = device === 'desktop';
  const W = isDesk ? 1440 : device === 'phone' ? 390 : 1024;
  const H = height > 0 ? height : autoH + (theme === 'analyzer' && autoH > 900 ? 4 : 0);

  // Dialogs (desktop): Start run keeps LIVE visible but disabled when the strategy is not LIVE-enabled.
  // The disabled LIVE option's hover title shows under the picker, which keeps room for it so it clears the dialog footer.
  const startBodyD = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="nO">
      <div style={t14} $id="nP">Live mode places real broker orders. Sandbox mode places no broker orders.</div>
      <div layer-name="Mode picker" style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', paddingBottom: 36, zIndex: 6 }} $id="nQ">
        <div style={{ display: 'flex', flex: 1, boxSizing: 'border-box', height: 36, padding: 2, gap: 2, borderRadius: 6, background: c.pressed, border: '1px solid ' + c.line }} $id="nR">
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: c.raised, border: '1px solid ' + c.edge, boxSizing: 'border-box', fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }} $id="nS">SANDBOX</div>
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text3 }} $id="nT">LIVE</div>
        </div>
        {tipAt(42, 'Enable live mode on the strategy first', '', 'right')}
      </div>
    </div>
  );
  const dlgD = state === 'start' ? { title: 'Start run: pick mode', w: 400, body: startBodyD, foot: [['Cancel', 'secondary'], ['Start sandbox', 'primary']] } : dialogs[state];
  const overlayD = dlgD ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, zIndex: 8, background: c.scrim, display: 'flex', flexDirection: 'column' }} $id="nU">
      <div layer-name="Viewport" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 900, flexShrink: 0 }} $id="oo">
      <Dialog theme={theme} title={dlgD.title} width={dlgD.w} closable={false} footer={<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }} $id="nW">{dlgD.foot.map((b) => <Button key={b[0]} theme={theme} variant={b[1]} size={32} label={b[0]} $id="nX" />)}</div>} $id="nV">
        {typeof dlgD.body === 'string' ? <div style={t14} $id="nY">{dlgD.body}</div> : dlgD.body}
      </Dialog>
      </div>
    </div>
  ) : null;
  // Desktop overlays sit over the whole frame, placed in the first 1440 x 900 viewport: the dialog centred, toasts stacked down from the app's top-right toaster position under the top bar.
  const toastsD = state === 'toasts' ? (
    <div layer-name="Toasts" style={{ position: 'absolute', right: 64, top: theme === 'analyzer' ? 68 : 64, zIndex: 8, display: 'flex', flexDirection: 'column', gap: 8 }} $id="nZ">
      <Toast theme={theme} kind="success" title="Run started: 4 legs placed" $id="od" />
      <Toast theme={theme} kind="success" title="Stop requested: exit orders are pending" shadow={false} $id="oc" />
      <Toast theme={theme} kind="warning" title="Webhook locked; exit fills pending" shadow={false} $id="ob" />
      <Toast theme={theme} kind="warning" title="Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS." shadow={false} $id="oa" />
    </div>
  ) : null;

  const pageStateD = state === 'loading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 48 }} $id="oe">
      <Spinner size={16} color={c.text2} $id="of" />
      <div style={t14} $id="og">Loading…</div>
    </div>
  ) : (
    <div style={{ display: 'flex', padding: 48 }} $id="oh">
      <ErrorState theme={theme} message={state === 'invalid' ? 'Invalid strategy id.' : 'Failed to load strategy.'} detail="" action="" $id="oi" />
    </div>
  );
  const bodyD = [liveD, setupD, positionsD, ordersD, tradesD, eventsD, riskD, webhookD, historyD][tab];
  const pageD = (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="oj">
      {PAGE_D.includes(state) ? pageStateD : headerD}
      {!PAGE_D.includes(state) && <div layer-name="Tabs band" style={{ display: 'flex', flexDirection: 'column', background: c.surface }} $id="ok">{tabsEl}</div>}
      {!PAGE_D.includes(state) && <div layer-name="Tab body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }} $id="ol">{bodyD}</div>}
    </div>
  );
  const foldAt = fold;
  // Desktop pages one viewport tall put the fold label in a 20px note band under the page, clear of the status strip.
  // Tablet (1024) and phone (390) are drawn by StrategyDetailSmall (CaDT): natural height, overlays at the frame root.
  const below = isDesk && fold !== null && foldAt >= H;
  // The label sits at the left end of the line at reduced opacity: left aligned in the note band, or upright on a taller page.
  const foldLabel = below
    ? { fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, padding: '0 6px', whiteSpace: 'nowrap' }
    : { position: 'absolute', left: 0, top: 16, boxSizing: 'border-box', width: 96, height: 12, padding: '0 6px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap', transform: 'rotate(-90deg)', transformOrigin: '0 0' };
  return (
    <div layer-name={isDesk ? 'Strategy detail page' : 'Strategy detail page, ' + device} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', width: W, height: isDesk ? (below ? H + 20 : H) : undefined, flexShrink: 0, background: c.canvas }} $id="dI">
      {isDesk ? <AppShell theme={theme} device={device} current="strategy" title={PAGE_D.includes(state) ? 'Strategy' : d.title} breadcrumb="Strategies" width={W} height={H} $id="dJ">{pageD}</AppShell> : <StrategyDetailSmall theme={theme} device={device} strategy={strategy} tab={tab} state={state} fold={fold !== null} $id="op" />}
      {isDesk && overlayD}
      {isDesk && toastsD}
      {isDesk && fold !== null && (
        <div layer-name="Fold line" style={{ position: 'absolute', zIndex: 10, left: 0, right: 0, top: below ? foldAt - 1 : foldAt - 17, height: below ? 21 : 17, boxSizing: 'border-box', borderTop: below ? '1px dashed ' + c.text3 : undefined, borderBottom: below ? undefined : '1px dashed ' + c.text3, pointerEvents: 'none', display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }} $id="dK">
          <div layer-name="Fold label" style={foldLabel} $id="dL">{'Fold ' + foldAt}</div>
        </div>
      )}
    </div>
  );
}

// Micro label style (kept local so the component has no imports beyond the library).
function MICRO_T(c) {
  return { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };
}
