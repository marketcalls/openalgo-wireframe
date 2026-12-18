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

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', scrim: 'rgba(15, 15, 15, 0.4)' },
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
    title: 'RELIANCE trend', universe: 'Stocks – Cash / F&O', status: 'running', mode: 'LIVE-enabled', type: 'intraday', direction: 'Long+Short', product: 'MIS', signal: true,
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

const SMALL = { tablet: { w: 1024, h: 768, fold: 768 }, phone: { w: 390, h: 844, fold: 844 } };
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

  // Header band: universe, title and actions, tags and meta.
  const actions = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} $id="bt">
      <Button theme={theme} variant="danger" size={32} label="KILL SWITCH" $id="bu" />
      <div style={{ width: 1, height: 20, background: c.line }} $id="bv" />
      {state === 'locked' ? <Button theme={theme} variant="secondary" size={32} label="Unlock webhook" $id="bw" /> : running ? <Button theme={theme} variant="danger-outline" size={32} label="Stop & Close Positions" $id="bx" /> : sigStopped ? <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }} $id="by">Starts on its first signal</div> : <Button theme={theme} variant="primary" size={32} label="Start run" $id="bz" />}
      {!running && state !== 'locked' && <Button theme={theme} variant="danger-outline" size={32} label="Enable LIVE" $id="bA" />}
      <Button theme={theme} variant="secondary" size={32} label="Edit" state={running ? 'disabled' : 'default'} $id="bB" />
      <Button theme={theme} variant="danger-outline" size={32} label="Delete" state={running ? 'disabled' : 'default'} $id="bC" />
      <Button theme={theme} variant="ghost" size={32} label="Back" $id="bD" />
    </div>
  );
  const tabsEl = <Tabs theme={theme} items={TABS.map((t) => ({ label: t }))} current={tab} size={40} $id="bR" />;

  // Live tab
  const liveStatus = state === 'error' ? <StatusPill theme={theme} label="error" tone="failed" $id="bS" /> : state === 'polling' ? <StatusPill theme={theme} label="polling" tone="unknown" $id="bT" /> : running ? <StatusPill theme={theme} label="live" tone="working" $id="bU" /> : <StatusPill theme={theme} label="idle" tone="off" $id="bV" />;
  const pnlPanel = (
    <SectionPanel theme={theme} title="Live P&L" meta={running ? 'Realized + Unrealized = Total, streamed from the engine while the run is active.' : 'Last run — realized P&L from the most recent run; resets on the next Start.'} actions={liveStatus} divide="bottom" $id="bW">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="bX">
        <StatStrip theme={theme} size="xl" padding={16} items={[
          { label: 'Realized', value: running ? strip.r : '1,312.50' },
          { label: 'Unrealized', value: running ? strip.u : '0.00' },
          { label: 'Total P&L', value: running ? strip.t : '1,312.50' },
        ]} $id="bY" />
        <div style={{ display: 'flex', gap: 24, padding: '0 16px 12px', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="bZ">
          {running ? <div $id="ca">Peak: {strip.peak}</div> : <div $id="cb">Peak: +1,312.50</div>}
          {running ? <div $id="cc">Trough: {strip.trough}</div> : <div $id="cd">Trough: 0.00</div>}
          {running ? <div $id="ce">Updated: {strip.upd}</div> : <div $id="cf">Stopped: 16 Dec 2026, 15:15:04 IST</div>}
        </div>
        {state === 'polling' && <div style={{ padding: '0 16px 12px', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="cg">Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower.</div>}
      </div>
    </SectionPanel>
  );
  const legsColsT = [
    { label: '#', width: 32 }, { label: 'Symbol', width: 152, kind: 'symbol' }, { label: 'Pos', width: 48, kind: 'tag' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' },
    { label: 'Entry', width: 72, align: 'right', kind: 'number' }, { label: 'LTP', width: 72, align: 'right', kind: 'number' }, { label: 'MTM', width: 88, align: 'right', kind: 'signed' },
    { label: 'Eff. SL', width: 88, align: 'right', kind: 'number' }, { label: 'Eff. Tgt', width: 72, align: 'right', kind: 'number' }, { label: 'Trail', width: 120, kind: 'text' },
    { label: 'State', width: 64, kind: 'status' }, { label: 'Actions', width: 80, align: 'right', kind: 'actions' },
  ];
  const legRows = d.legs.map((l) => [
    l.n, { s: l.sym }, { label: l.pos, tone: l.pos === 'B' || l.pos === 'Both' ? 'buy' : l.pos === 'S' ? 'sell' : 'neutral' }, l.qty, l.entry, l.ltp, l.mtm, l.sl, l.tgt, l.trail,
    { label: running ? 'open' : 'closed', tone: running ? 'working' : 'off' },
    running && state !== 'stopped' ? [{ label: 'Close leg' }] : [],
  ]);
  // Other tabs (sample content)
  const setupPanel = (
    <div style={{ display: 'flex', alignItems: 'stretch' }} $id="cj">
      <div style={{ display: 'flex', flexDirection: 'column', width: 360, flexShrink: 0, borderRight: hair }} $id="ck">
        <SectionPanel theme={theme} title="Strategy setup" meta="Full configuration as last saved. Edit when stopped." actions={<Button theme={theme} variant="outline" size={28} label="Edit" state={running ? 'disabled' : 'default'} $id="cm" />} $id="cl" />
        <SectionPanel theme={theme} title="Scheduler" padding={16} $id="cn">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="co">
            <div $id="cp">Enabled: yes</div><div $id="cq">Days: MON, TUE, WED, THU, FRI</div><div $id="cr">Start time (IST): 09:35</div><div $id="cs">Auto-stop time (IST): 15:15</div><div $id="ct">Default mode: sandbox</div>
          </div>
        </SectionPanel>
      </div>
      <div style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="cu">
        <SectionPanel theme={theme} title="Legs" meta={d.legs.length + ' leg(s) configured.'} divide="none" $id="cv" />
      </div>
    </div>
  );

  const positionRows = [
    ['NIFTY29DEC2626300CE', 'NFO', 'MIS', 'short', '-75', '71.80', '62.40', '+705.00', '0.00'],
    ['NIFTY29DEC2626500CE', 'NFO', 'MIS', 'long', '75', '32.25', '27.15', '-382.50', '0.00'],
    ['NIFTY29DEC2625700PE', 'NFO', 'MIS', 'short', '-75', '66.40', '58.90', '+562.50', '0.00'],
    ['NIFTY29DEC2625500PE', 'NFO', 'MIS', 'long', '75', '36.10', '31.60', '-337.50', '0.00'],
  ];
  const positionsPanel = (
    <SectionPanel theme={theme} title="Strategy positions" meta={'Broker quantities are overlaid on every attributable unresolved owner across all runs. Run #' + (running ? '42' : '41') + '.'} $id="cw">
      <DataTable theme={theme} columns={[
        { label: 'Symbol', kind: 'symbol' }, { label: 'Exchange', width: 96, kind: 'tag' }, { label: 'Product', width: 80, kind: 'tag' }, { label: 'Source', width: 120, kind: 'tag' },
        { label: 'Side', width: 96, kind: 'tag' }, { label: 'Net Qty', width: 88, align: 'right', kind: 'number' }, { label: 'Avg Entry', width: 96, align: 'right', kind: 'number' },
        { label: 'LTP', width: 96, align: 'right', kind: 'number' }, { label: 'Unrealized', width: 112, align: 'right', kind: 'signed' }, { label: 'Realized (lifetime)', width: 144, align: 'right', kind: 'signed' },
      ]} rows={[
        [{ s: positionRows[0][0] }, 'NFO', 'MIS', { label: 'broker', tone: 'neutral', variant: 'outline' }, { label: 'short', tone: 'sell' }, '-75', '71.80', '62.40', '+705.00', '0.00'],
        [{ s: positionRows[1][0] }, 'NFO', 'MIS', { label: 'broker', tone: 'neutral', variant: 'outline' }, { label: 'long', tone: 'buy' }, '75', '32.25', '27.15', '-382.50', '0.00'],
        [{ s: positionRows[2][0] }, 'NFO', 'MIS', { label: 'broker', tone: 'neutral', variant: 'outline' }, { label: 'short', tone: 'sell' }, '-75', '66.40', '58.90', '+562.50', '0.00'],
        [{ s: positionRows[3][0] }, 'NFO', 'MIS', { label: 'broker', tone: 'neutral', variant: 'outline' }, { label: 'long', tone: 'buy' }, '75', '36.10', '31.60', '-337.50', '0.00'],
      ]} density={36} $id="cx" />
    </SectionPanel>
  );

  const ordersPanel = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="cy">
      <div style={{ padding: 16 }} $id="cz"><InlineAlert theme={theme} tone="info" text="Broker orderbook was not requested because no strategy run is available. Showing recorded strategy audit data, which is not broker confirmation." $id="cA" /></div>
      <SectionPanel theme={theme} title="Broker-confirmed orders" meta="Broker status, quantity and prices are primary. Strategy context is attached only by an exact, unique broker order id. Run #42." $id="cB">
        <DataTable theme={theme} columns={[
          { label: 'Broker time', width: 144, kind: 'code' }, { label: 'Broker order id', width: 144, kind: 'code' }, { label: 'Run', width: 56, kind: 'code' }, { label: 'Leg', width: 48, kind: 'code' }, { label: 'Kind', width: 64 },
          { label: 'Symbol', width: 176, kind: 'code' }, { label: 'Exchange', width: 88, kind: 'tag' }, { label: 'Action', width: 72, kind: 'tag' }, { label: 'Product', width: 72, kind: 'tag' },
          { label: 'Qty', width: 56, align: 'right', kind: 'number' }, { label: 'Price', width: 88, align: 'right', kind: 'number' }, { label: 'Trigger', width: 80, align: 'right', kind: 'number' },
          { label: 'Broker status', width: 112, kind: 'status' }, { label: 'Reconciliation', kind: 'text' },
        ]} rows={[
          ['2026-12-17 09:35:01', '26121734501114', '#42', '1', 'entry', 'NIFTY29DEC2626300CE', 'NFO', { label: 'SELL', tone: 'sell' }, 'MIS', '75', '71.80', '0.00', { label: 'complete', tone: 'done' }, 'Matched'],
          ['2026-12-17 09:35:01', '26121734501162', '#42', '2', 'entry', 'NIFTY29DEC2626500CE', 'NFO', { label: 'BUY', tone: 'buy' }, 'MIS', '75', '32.25', '0.00', { label: 'complete', tone: 'done' }, 'Matched'],
          ['2026-12-17 09:35:01', '26121734501209', '#42', '3', 'entry', 'NIFTY29DEC2625700PE', 'NFO', { label: 'SELL', tone: 'sell' }, 'MIS', '75', '66.40', '0.00', { label: 'complete', tone: 'done' }, 'Matched'],
          ['2026-12-17 09:35:01', '26121734501257', '#42', '4', 'entry', 'NIFTY29DEC2625500PE', 'NFO', { label: 'BUY', tone: 'buy' }, 'MIS', '75', '36.10', '0.00', { label: 'complete', tone: 'done' }, 'Matched'],
        ]} density={32} inset={12} $id="cC" />
      </SectionPanel>
    </div>
  );

  const tradesPanel = (
    <SectionPanel theme={theme} title="Broker-confirmed trades" meta="Broker fill quantity, average price and trade value are primary. Run #42." $id="cD">
      <DataTable theme={theme} columns={[
        { label: 'Broker time', width: 144, kind: 'code' }, { label: 'Broker order id', width: 144, kind: 'code' }, { label: 'Run', width: 56, kind: 'code' }, { label: 'Leg', width: 56, kind: 'code' },
        { label: 'Symbol', kind: 'code' }, { label: 'Exchange', width: 88, kind: 'tag' }, { label: 'Action', width: 72, kind: 'tag' },
        { label: 'Qty', width: 56, align: 'right', kind: 'number' }, { label: 'Average price', width: 112, align: 'right', kind: 'number' }, { label: 'Trade value', width: 112, align: 'right', kind: 'number' },
      ]} rows={[
        ['2026-12-17 09:35:01', '26121734501114', '#42', 'Leg 1', 'NIFTY29DEC2626300CE', 'NFO', { label: 'SELL', tone: 'sell' }, '75', '71.80', '5,385.00'],
        ['2026-12-17 09:35:01', '26121734501162', '#42', 'Leg 2', 'NIFTY29DEC2626500CE', 'NFO', { label: 'BUY', tone: 'buy' }, '75', '32.25', '2,418.75'],
        ['2026-12-17 09:35:01', '26121734501209', '#42', 'Leg 3', 'NIFTY29DEC2625700PE', 'NFO', { label: 'SELL', tone: 'sell' }, '75', '66.40', '4,980.00'],
        ['2026-12-17 09:35:01', '26121734501257', '#42', 'Leg 4', 'NIFTY29DEC2625500PE', 'NFO', { label: 'BUY', tone: 'buy' }, '75', '36.10', '2,707.50'],
      ]} density={32} inset={12} $id="cE" />
    </SectionPanel>
  );

  const eventRows = [
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry BUY 75 NIFTY29DEC2625500PE placed'],
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry SELL 75 NIFTY29DEC2625700PE placed'],
    ['17 Dec 2026, 09:35:00 IST', 'run_started', 'info', 'Run started in sandbox mode (scheduler)'],
  ];
  const eventsPanel = (
    <SectionPanel theme={theme} title="Audit trail" meta="Every event the strategy module publishes lands here, newest first." $id="cF">
      <DataTable theme={theme} columns={[
        { label: 'Time', width: 176, kind: 'code' }, { label: 'Kind', width: 160, kind: 'tag', align: 'left' }, { label: 'Severity', width: 72, kind: 'tag' }, { label: 'Message', kind: 'text' },
      ]} rows={eventRows.map((e) => [e[0], { label: e[1], tone: 'neutral', variant: 'outline' }, { label: e[2], tone: 'neutral', variant: 'outline' }, e[3]])} density={32} inset={12} $id="cG" />
    </SectionPanel>
  );

  const riskPanel = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="cH">
      <SectionPanel theme={theme} title="Strategy-level risk" meta="Overall SL and Overall Target trigger exits from LTP-based MTM. MARKET orders fill at the available bid/ask, so final realized P&L can differ from the trigger value." padding={16} $id="cI">
        <div style={{ display: 'flex', gap: 24, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="cJ">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }} $id="cK"><div $id="cL">Overall SL: ₹3000.00 MTM</div><div $id="cM">Overall Target: ₹2500.00 MTM</div><div $id="cN">Trail-SL-to-entry: off</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }} $id="cO"><div $id="cP">Lock-profit mode: Lock + Trail (rising floor)</div><div $id="cQ">If profit reaches: ₹1500.00</div><div $id="cR">Lock floor: ₹750.00 · Trail step: ₹250.00</div></div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Per-leg risk" $id="cS">
        <DataTable theme={theme} columns={[
          { label: '#', width: 40 }, { label: 'Type', kind: 'text' }, { label: 'Measured in', width: 120, kind: 'tag' }, { label: 'Stop loss', width: 120, align: 'right', kind: 'number' },
          { label: 'Target', width: 120, align: 'right', kind: 'number' }, { label: 'Trail X / Y', width: 160, align: 'right', kind: 'number' },
        ]} rows={[
          ['1', 'S · options · CE', { label: 'points', tone: 'neutral', variant: 'outline' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['2', 'B · options · CE', { label: 'points', tone: 'neutral', variant: 'outline' }, '—', '—', '— / —'],
          ['3', 'S · options · PE', { label: 'points', tone: 'neutral', variant: 'outline' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['4', 'B · options · PE', { label: 'points', tone: 'neutral', variant: 'outline' }, '—', '—', '— / —'],
        ]} density={32} inset={12} $id="cT" />
      </SectionPanel>
    </div>
  );

  const webhookPanel = (
    <SectionPanel theme={theme} title="TradingView webhook" meta="The URL carries a per-strategy secret token. The token is shown once on create or rotate, and stored only as a hash." padding={16} actions={<Button theme={theme} variant="secondary" size={32} label="Rotate token" $id="cV" />} $id="cU">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="cW">
        {state === 'locked' && <InlineAlert theme={theme} tone="loss" text="The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." $id="cX" />}
        <Input theme={theme} value="https://algo.example.com/strategy/webhook/••••••••••••" mono $id="cY" />
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="cZ">Lost the token? Rotate it below; the previous one stops working immediately.</div>
        {strategy === 'reliance' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="da">
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="db">Each TradingView alert sends one of the four payloads below. Mismatched signals (a long_exit on a flat leg) are no-ops, so a repeated alert is safe.</div>
            <div style={{ display: 'flex', gap: 8 }} $id="dc">
              {[['Long entry', 'long_entry', 'buy'], ['Long exit', 'long_exit', 'neutral'], ['Short entry', 'short_entry', 'sell'], ['Short exit', 'short_exit', 'neutral']].map((p) => (
                <div key={p[1]} style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }} $id="dd">
                  <Tag theme={theme} label={p[0]} tone={p[2]} variant="outline" mono={false} $id="de" />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 8 }} $id="df">{'{"action":"' + p[1] + '","leg_id":1}'}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="dg">
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="dh">TradingView alert message body</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 8 }} $id="di">{'{"action":"start","mode":"sandbox"}'}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="dj">{'Send {"action":"stop"} to square off and finalize the run.'}</div>
          </div>
        )}
      </div>
    </SectionPanel>
  );

  const historyPanel = (
    <SectionPanel theme={theme} title="Run history" meta="Every Start spawns a run row; each row aggregates the leg trades above into a single finalised P&L." $id="dk">
      <DataTable theme={theme} columns={[
        { label: 'Run #', width: 72, kind: 'code' }, { label: 'Mode', width: 96, kind: 'tag' }, { label: 'Started', width: 200, kind: 'code' }, { label: 'Stopped', width: 200, kind: 'code' },
        { label: 'Reason', width: 136, kind: 'tag' }, { label: 'Trigger', width: 120, kind: 'text' }, { label: 'P&L', width: 120, align: 'right', kind: 'signed' },
      ]} rows={[
        ['#42', { label: 'sandbox', tone: 'neutral', variant: 'outline' }, '17 Dec 2026, 09:35:00 IST', '--', '--', 'scheduler', '--'],
        ['#41', { label: 'sandbox', tone: 'neutral', variant: 'outline' }, '16 Dec 2026, 09:35:00 IST', '16 Dec 2026, 15:15:04 IST', { label: 'eod', tone: 'neutral', variant: 'outline' }, 'scheduler', '+1,312.50'],
        ['#40', { label: 'sandbox', tone: 'neutral', variant: 'outline' }, '15 Dec 2026, 09:35:00 IST', '15 Dec 2026, 11:02:47 IST', { label: 'overall_sl', tone: 'neutral', variant: 'outline' }, 'scheduler', '-2,250.00'],
        ['#39', { label: 'sandbox', tone: 'neutral', variant: 'outline' }, '12 Dec 2026, 09:35:00 IST', '12 Dec 2026, 13:20:15 IST', { label: 'overall_target', tone: 'neutral', variant: 'outline' }, 'scheduler', '+862.50'],
      ]} density={32} inset={12} $id="dl" />
    </SectionPanel>
  );

  const tabBody = [null, setupPanel, positionsPanel, ordersPanel, tradesPanel, eventsPanel, riskPanel, webhookPanel, historyPanel][tab];
  const content = state === 'loading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dp">Loading…</div>
  ) : state === 'failed' ? (
    <div style={{ display: 'flex', padding: 16 }} $id="dq"><InlineAlert theme={theme} tone="loss" text="Failed to load strategy." $id="dr" /></div>
  ) : tabBody;

  const dialogs = {
    start: { title: 'Start run — pick mode', w: 400, body: <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="ds"><div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dt">Live mode places real broker orders. Sandbox mode is paper-only.</div><Segmented theme={theme} options={['SANDBOX', 'LIVE']} selected={0} mono={false} stretch $id="du" /><InlineAlert theme={theme} tone="warning" text={'Strategy isn\'t live-enabled. Use "Enable LIVE" on the detail page to unlock live mode.'} $id="dv" /></div>, foot: [['Cancel', 'secondary'], ['Start sandbox', 'primary']] },
    kill: { title: 'Activate kill switch?', w: 400, body: 'Immediately locks the webhook so external TradingView signals are refused, then requests MARKET exits for open positions. The run is finalised only after broker fills confirm the strategy is flat; pending or refused exits remain visible and retryable.', foot: [['Cancel', 'secondary'], ['KILL', 'danger']] },
    enable: { title: 'Enable LIVE mode?', w: 400, body: 'Live mode places real broker orders with real margin. Once enabled, any scheduled, webhook or manual start with mode=live will reach your broker. This is recorded in the audit trail.', foot: [['Cancel', 'secondary'], ['Enable LIVE', 'danger']] },
    stop: { title: 'Stop and close all positions?', w: 400, body: 'Requests MARKET exits for every open leg. The run is finalised only after broker fills confirm the strategy is flat; until then the stop remains pending and retryable.', foot: [['Cancel', 'secondary'], ['Stop & close positions', 'danger']] },
    delete: { title: 'Delete this strategy?', w: 400, body: 'Permanently removes the strategy and its audit trail.', foot: [['Cancel', 'secondary'], ['Delete', 'danger']] },
    token: { title: 'New webhook token — copy now', w: 672, body: <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="dw"><div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dx">The previous token stops working immediately. This one is shown once.</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }} $id="dy">New webhook URL</div><Input theme={theme} value="https://algo.example.com/strategy/webhook/oaws_sample-token-for-design-only-00000000000000" mono $id="dz" /></div>, foot: [['Copy', 'secondary'], ['Done', 'primary']] },
  };
  const dlg = dialogs[state];
  const overlay = dlg ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: c.scrim, display: 'flex', alignItems: 'center', justifyContent: 'center' }} $id="dA">
      <Dialog theme={theme} title={dlg.title} width={dlg.w} closable={false} footer={<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }} $id="dC">{dlg.foot.map((b) => <Button key={b[0]} theme={theme} variant={b[1]} size={32} label={b[0]} $id="dD" />)}</div>} $id="dB">
        {typeof dlg.body === 'string' ? <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="dE">{dlg.body}</div> : dlg.body}
      </Dialog>
    </div>
  ) : null;

  // ---- Tablet (1024 landscape, body 968 x 692) and phone (390) -----------------------------
  const phone = device === 'phone';
  const cap = { fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2 };
  const tabletHeader = (
    <div layer-name="Header band" style={{ display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box', padding: '12px 12px 12px', background: c.surface, borderBottom: hair }} $id="dM">
      <div style={cap} $id="dN">{d.universe}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }} $id="dO">
        <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: '32px', fontWeight: 600, letterSpacing: '-0.02em', fontStretch: '112.5%', color: c.text, whiteSpace: 'nowrap' }} $id="dP">{d.title}</div>
        {actions}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="dQ">
        <StatusPill theme={theme} label={state === 'stopped' ? 'stopped' : d.status} tone={state === 'stopped' ? 'off' : 'working'} $id="dR" />
        <Tag theme={theme} label={d.mode} tone={d.mode === 'LIVE-enabled' ? 'warning' : 'neutral'} variant="soft" $id="dS" />
        {state === 'locked' && <Tag theme={theme} label="WEBHOOK LOCKED" tone="loss" variant="solid" mono={false} $id="dT" />}
        {d.signal && <Tag theme={theme} label="Signal mode" tone="info" variant="soft" mono={false} $id="dU" />}
        <Tag theme={theme} label={d.type} tone="neutral" variant="outline" mono={false} $id="dV" />
        <Tag theme={theme} label={d.direction} tone="neutral" variant="outline" $id="dW" />
        <Tag theme={theme} label={d.product} tone="neutral" variant="outline" $id="dX" />
      </div>
      <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="dY">{d.meta}</div>
    </div>
  );
  const legsPanelT = (
    <SectionPanel theme={theme} title="Legs" meta={running ? 'Active run — LTP, MTM and effective SL from the engine.' : 'Run inactive — start the strategy to see live state here.'} padding={0} $id="dZ">
      <DataTable theme={theme} columns={legsColsT} rows={legRows} density={32} inset={12} $id="ea" />
    </SectionPanel>
  );
  const liveBodyT = (
    <div style={{ display: 'flex', flexDirection: 'column', padding: 12, gap: 12 }} $id="eb">
      {state === 'error' && <InlineAlert theme={theme} tone="loss" text="Could not subscribe to this strategy. The figures below may be stale." $id="ec" />}
      {pnlPanel}
      {legsPanelT}
    </div>
  );
  const tabsT = tab === 0 ? liveBodyT : (
    <div style={{ display: 'flex', flexDirection: 'column', padding: 12, gap: 12, overflow: 'hidden' }} $id="ed">
      {tab === 3 || tab === 4 || tab === 8 ? (
        <div style={{ display: 'flex', overflowX: 'auto' }} $id="ee">{tabBody}</div>
      ) : tabBody}
    </div>
  );
  const contentT = state === 'loading' ? content : state === 'failed' ? content : tabsT;
  const pageTablet = (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="ef">
      {tabletHeader}
      <div style={{ display: 'flex', flexDirection: 'column', background: c.surface, borderBottom: hair, padding: '0 0' }} $id="eg">{tabsEl}</div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }} $id="eh">{contentT}</div>
      {overlay}
    </div>
  );

  // phone pieces
  const eventsPhone = (
    <SectionPanel theme={theme} title="Audit trail" meta="Every event the strategy module publishes lands here, newest first." padding={0} $id="ei">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="ej">
        {eventRows.map((e, i) => (
          <div key={i} layer-name="Event row" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: 12, borderBottom: '1px solid ' + c.grid }} $id="ek">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="el">
              <div style={{ ...cap, fontFamily: MONO }} $id="em">{e[0]}</div>
              <Tag theme={theme} label={e[1]} tone="neutral" variant="outline" $id="en" />
              <Tag theme={theme} label={e[2]} tone="neutral" variant="outline" $id="eo" />
            </div>
            <div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text }} $id="ep">{e[3]}</div>
          </div>
        ))}
      </div>
    </SectionPanel>
  );
  const positionsPhone = (
    <SectionPanel theme={theme} title="Strategy positions" meta={'Run #' + (running ? '42' : '41') + '. Broker quantities overlaid on attributable positions.'} padding={0} $id="eq">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="er">
        {positionRows.map((p, i) => (
          <div key={i} layer-name="Position row" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: 12, borderBottom: '1px solid ' + c.grid }} $id="es">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }} $id="et">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }} $id="eu">
                <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }} $id="ev">{p[0]}</div>
                <Tag theme={theme} label={p[3]} tone={p[3] === 'long' ? 'buy' : 'sell'} variant="outline" mono={false} $id="ew" />
              </div>
              <SignedValue theme={theme} value={p[7]} size={14} $id="ex" />
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', ...cap }} $id="ey">
              <div $id="ez">{'Net Qty ' + p[4]}</div><div $id="eA">{'Avg Entry ' + p[5]}</div><div $id="eB">{'LTP ' + p[6]}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', ...cap }} $id="eC">
              <div $id="eD">{p[1] + ' · ' + p[2] + ' · broker'}</div>
              <div $id="eE">{'Realized (lifetime) ' + p[8]}</div>
            </div>
          </div>
        ))}
      </div>
    </SectionPanel>
  );
  const webhookPhone = (
    <SectionPanel theme={theme} title="TradingView webhook" meta="The URL carries a per-strategy secret token. Shown once on create or rotate; stored only as a hash." padding={12} $id="eF">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="eG">
        {state === 'locked' && <InlineAlert theme={theme} tone="loss" text="The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." $id="eH" />}
        <Input theme={theme} value="https://algo.example.com/strategy/webhook/••••••••••••" mono size={44} $id="eI" />
        <div style={cap} $id="eJ">Lost the token? Rotate it; the previous one stops working immediately.</div>
        <Button theme={theme} variant="secondary" size={44} label="Rotate token" $id="eK" />
        {strategy === 'reliance' ? [['Long entry', 'long_entry', 'buy'], ['Long exit', 'long_exit', 'neutral'], ['Short entry', 'short_entry', 'sell'], ['Short exit', 'short_exit', 'neutral']].map((p) => (
          <div key={p[1]} style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="eL">
            <Tag theme={theme} label={p[0]} tone={p[2]} variant="outline" mono={false} $id="eM" />
            <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 8, overflowX: 'auto', whiteSpace: 'nowrap' }} $id="eN">{'{"action":"' + p[1] + '","leg_id":1}'}</div>
          </div>
        )) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }} $id="eO">
            <div style={cap} $id="eP">TradingView alert message body</div>
            <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 8 }} $id="eQ">{'{"action":"start","mode":"sandbox"}'}</div>
            <div style={cap} $id="eR">{'Send {"action":"stop"} to square off and finalize the run.'}</div>
          </div>
        )}
      </div>
    </SectionPanel>
  );
  const riskPhone = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="eS">
      <SectionPanel theme={theme} title="Strategy-level risk" meta="Overall SL and Overall Target trigger exits from LTP-based MTM." padding={12} $id="eT">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="eU">
          <div $id="eV">Overall SL: ₹3000.00 MTM</div><div $id="eW">Overall Target: ₹2500.00 MTM</div><div $id="eX">Trail-SL-to-entry: off</div>
          <div $id="eY">Lock-profit mode: Lock + Trail (rising floor)</div><div $id="eZ">If profit reaches: ₹1500.00</div><div $id="fa">Lock floor: ₹750.00 · Trail step: ₹250.00</div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Per-leg risk" padding={0} $id="fb">
        <div style={{ display: 'flex', flexDirection: 'column' }} $id="fc">
          {[['1', 'S · options · CE', '40 pts', '50 pts', '10 pts / 5 pts'], ['2', 'B · options · CE', '—', '—', '— / —'], ['3', 'S · options · PE', '40 pts', '50 pts', '10 pts / 5 pts'], ['4', 'B · options · PE', '—', '—', '— / —']].map((r) => (
            <div key={r[0]} layer-name="Risk row" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 12, borderBottom: '1px solid ' + c.grid }} $id="fd">
              <div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text, fontWeight: 500 }} $id="fe">{'Leg ' + r[0] + ' · ' + r[1]}</div>
              <div style={{ ...cap, fontFamily: MONO }} $id="ff">{'SL ' + r[2] + ' · Target ' + r[3] + ' · Trail ' + r[4]}</div>
            </div>
          ))}
        </div>
      </SectionPanel>
    </div>
  );
  const setupPhone = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fg">
      <SectionPanel theme={theme} title="Strategy setup" meta="Full configuration as last saved. Edit when stopped." padding={12} $id="fh">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="fi">
          <div $id="fj">Enabled: yes</div><div $id="fk">Days: MON, TUE, WED, THU, FRI</div><div $id="fl">Start time (IST): 09:35</div><div $id="fm">Auto-stop time (IST): 15:15</div><div $id="fn">Default mode: sandbox</div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Legs" meta={d.legs.length + ' leg(s) configured.'} divide="none" padding={12} $id="fo" />
    </div>
  );
  const pnlPhone = (
    <SectionPanel theme={theme} title="Live P&L" meta={running ? 'Streamed from the engine while the run is active.' : 'Last run — realized P&L from the most recent run.'} actions={liveStatus} divide="bottom" padding={0} $id="fp">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="fq">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 12 }} $id="fr">
          <div style={{ ...MICRO_T(c), color: c.text3 }} $id="fs">Total P&L</div>
          <SignedValue theme={theme} value={running ? strip.t : '1,312.50'} size={30} weight={500} $id="ft" />
        </div>
        <div style={{ display: 'flex', borderTop: hair, borderBottom: hair }} $id="fu">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, padding: 12, borderRight: hair }} $id="fv">
            <div style={{ ...MICRO_T(c), color: c.text3 }} $id="fw">Realized</div>
            <SignedValue theme={theme} value={running ? strip.r : '1,312.50'} size={14} $id="fx" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, padding: 12 }} $id="fy">
            <div style={{ ...MICRO_T(c), color: c.text3 }} $id="fz">Unrealized</div>
            <SignedValue theme={theme} value={running ? strip.u : '0.00'} size={14} $id="fA" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 12, ...cap }} $id="fB">
          {running ? <div $id="fC">{'Peak ' + strip.peak + ' · Trough ' + strip.trough}</div> : <div $id="fD">Peak +1,312.50 · Trough 0.00</div>}
          {running ? <div $id="fE">{'Updated ' + strip.upd}</div> : <div $id="fF">Stopped: 16 Dec 2026, 15:15:04 IST</div>}
          {state === 'polling' && <div $id="fG">Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower.</div>}
        </div>
      </div>
    </SectionPanel>
  );
  const legsPhone = (
    <SectionPanel theme={theme} title="Legs" meta={running ? 'LTP, MTM and effective SL from the engine.' : 'Run inactive — start the strategy to see live state here.'} padding={0} $id="fH">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="fI">
        {d.legs.map((l) => (
          <div key={l.n} layer-name="Leg row" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: 12, borderBottom: '1px solid ' + c.grid }} $id="fJ">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }} $id="fK">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }} $id="fL">
                <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }} $id="fM">{l.n + ' ' + l.sym}</div>
                <Tag theme={theme} label={l.pos} tone={l.pos === 'B' || l.pos === 'Both' ? 'buy' : l.pos === 'S' ? 'sell' : 'neutral'} variant="outline" mono={false} $id="fN" />
              </div>
              <SignedValue theme={theme} value={l.mtm} size={14} $id="fO" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }} $id="fP">
              <div style={{ ...cap, fontFamily: MONO }} $id="fQ">{'Qty ' + l.qty + ' · Entry ' + l.entry + ' · LTP ' + l.ltp}</div>
              <StatusPill theme={theme} label={running ? 'open' : 'closed'} tone={running ? 'working' : 'off'} $id="fR" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }} $id="fS">
              <div style={{ ...cap, fontFamily: MONO }} $id="fT">{'Eff. SL ' + l.sl + ' · Eff. Tgt ' + l.tgt}</div>
              {running && state !== 'stopped' ? <Button theme={theme} variant="secondary" size={44} label="Close leg" $id="fU" /> : <div style={cap} $id="fV">Run inactive</div>}
            </div>
            {l.trail !== '--' && <div style={{ ...cap, fontFamily: SANS }} $id="fW">{l.trail}</div>}
          </div>
        ))}
      </div>
    </SectionPanel>
  );
  const tabsPhoneBody = [
    null,
    setupPhone,
    positionsPhone,
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fX">{ordersPanel}</div>,
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fY">{tradesPanel}</div>,
    eventsPhone,
    riskPhone,
    webhookPhone,
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fZ">{historyPanel}</div>,
  ][tab];
  const phoneLive = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12 }} $id="ga">
      {state === 'error' && <InlineAlert theme={theme} tone="loss" text="Could not subscribe to this strategy. The figures below may be stale." $id="gb" />}
      {pnlPhone}
      {legsPhone}
    </div>
  );
  const phoneBody = state === 'loading' || state === 'failed' ? content : tab === 0 ? phoneLive : (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, overflow: 'hidden' }} $id="gc">{tabsPhoneBody}</div>
  );
  const phoneDialogs = dlg ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: c.scrim, display: 'flex', alignItems: 'center', justifyContent: 'center' }} $id="gd">
      <Dialog theme={theme} title={dlg.title} width={358} closable={false} footer={<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }} $id="gf">{dlg.foot.map((b) => <Button key={b[0]} theme={theme} variant={b[1]} size={44} label={b[0]} $id="gg" />)}</div>} $id="ge">
        {typeof dlg.body === 'string' ? <div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="gh">{dlg.body}</div> : dlg.body}
      </Dialog>
    </div>
  ) : null;
  const pagePhone = (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="gi">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 12, background: c.surface, borderBottom: hair }} $id="gj">
        <div style={cap} $id="gk">{d.universe}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="gl">
          <StatusPill theme={theme} label={state === 'stopped' ? 'stopped' : d.status} tone={state === 'stopped' ? 'off' : 'working'} $id="gm" />
          <Tag theme={theme} label={d.mode} tone={d.mode === 'LIVE-enabled' ? 'warning' : 'neutral'} variant="soft" $id="gn" />
          {state === 'locked' && <Tag theme={theme} label="WEBHOOK LOCKED" tone="loss" variant="solid" mono={false} $id="go" />}
          {d.signal && <Tag theme={theme} label="Signal mode" tone="info" variant="soft" mono={false} $id="gp" />}
        </div>
        <div style={cap} $id="gq">{[d.type, d.direction, d.product].join(' · ')}</div>
        <div style={{ ...cap, fontFamily: MONO }} $id="gr">{d.meta}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="gs">
          <Button theme={theme} variant="danger" size={44} label="KILL SWITCH" $id="gt" />
          {state === 'locked' ? <Button theme={theme} variant="secondary" size={44} label="Unlock webhook" $id="gu" /> : running ? <Button theme={theme} variant="danger-outline" size={44} label="Stop & Close Positions" $id="gv" /> : sigStopped ? <div style={cap} $id="gw">Starts on its first signal</div> : <Button theme={theme} variant="primary" size={44} label="Start run" $id="gx" />}
          <Button theme={theme} variant="secondary" size={44} label="More" $id="gy" />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', background: c.surface, borderBottom: hair, overflowX: 'auto' }} $id="gz">{tabsEl}</div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }} $id="gA">{phoneBody}</div>
      {phoneDialogs}
    </div>
  );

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
    <div layer-name="Tooltip" style={{ position: 'absolute', top, ...(side === 'left' ? { left: 0 } : { right: 0 }), display: 'flex', zIndex: 6 }}>
      <Tooltip theme={theme} title={title} chord="" sub={sub || ''} />
    </div>
  );
  const withTip = (el, show, top, title, sub, side) => (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', zIndex: show ? 6 : 0 }}>{el}{show && tipAt(top, title, sub, side)}</div>
  );

  // Header band
  const actionsD = (
    <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Button theme={theme} variant="danger" size={32} label="KILL SWITCH" />
      <div layer-name="Separator" style={{ display: 'flex', padding: '0 4px' }}><div style={{ width: 1, height: 20, background: c.line }} /></div>
      {lockedD && <Button theme={theme} variant="secondary" size={32} label="Unlock webhook" />}
      {runD && <Button theme={theme} variant="danger-outline" size={32} label="Stop & Close Positions" />}
      {!runD && !lockedD && d.signal && withTip(
        <div layer-name="Signal start hint" style={{ display: 'flex', alignItems: 'center', gap: 6, height: 32, padding: '0 4px' }}>
          <div style={{ ...t12, whiteSpace: 'nowrap' }}>Starts on its first signal</div>
          <Icon name="circle-question-mark" size={16} color={c.info} />
        </div>,
        state === 'sigstopped', 38, 'A signal strategy has no start.', 'Send a long_entry or short_entry to its webhook.', 'right')}
      {!runD && !lockedD && !d.signal && <Button theme={theme} variant="primary" size={32} label="Start run" />}
      {!runD && (liveOn ? <Button theme={theme} variant="secondary" size={32} label="Disable LIVE" /> : <Button theme={theme} variant="danger-outline" size={32} label="Enable LIVE" />)}
      {withTip(<Button theme={theme} variant="secondary" size={32} label="Edit" state={runD ? 'disabled' : 'default'} />, state === 'editdisabled', 38, 'Cannot edit while running', '', 'right')}
      <Button theme={theme} variant="danger-outline" size={32} label="Delete" state={runD ? 'disabled' : 'default'} />
      <Button theme={theme} variant="ghost" size={32} label="Back" />
    </div>
  );
  const headerD = (
    <div layer-name="Header band" style={{ position: 'relative', zIndex: 4, display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box', padding: '16px 16px 12px', background: c.surface, borderBottom: hair }}>
      <div style={t12}>{d.universe}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: '32px', fontWeight: 600, letterSpacing: '-0.02em', fontStretch: '112.5%', color: c.text, whiteSpace: 'nowrap' }}>{d.title}</div>
        {actionsD}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <StatusPill theme={theme} label={runD ? 'running' : 'stopped'} tone={runD ? 'working' : 'off'} />
          <Tag theme={theme} label={d.mode} tone={liveOn ? 'warning' : 'neutral'} variant="soft" />
          {lockedD && <Tag theme={theme} label="WEBHOOK LOCKED" tone="loss" variant="solid" mono={false} />}
          {d.signal && <Tag theme={theme} label="Signal mode" tone="info" variant="soft" mono={false} />}
          <Tag theme={theme} label={d.type} tone="neutral" variant="outline" mono={false} />
          <Tag theme={theme} label={d.direction} tone="neutral" variant="outline" />
          <Tag theme={theme} label={d.product} tone="neutral" variant="outline" />
        </div>
        <div style={{ ...t12, fontFamily: MONO, whiteSpace: 'nowrap' }}>{runD ? d.meta : d.meta.split(' · Current run')[0]}</div>
      </div>
    </div>
  );

  // Live tab
  const sd = runD ? (state === 'rejected' ? PNL_D[strategy].rej : PNL_D[strategy].run) : PNL_D[strategy].stop;
  const pillD = state === 'error' ? <StatusPill theme={theme} label="error" tone="failed" /> : state === 'polling' ? <StatusPill theme={theme} label="polling" tone="unknown" /> : runD ? <StatusPill theme={theme} label="live" tone="working" /> : <StatusPill theme={theme} label="idle" tone="off" />;
  const subRow = (k, v) => <div style={{ display: 'flex', gap: 4, whiteSpace: 'nowrap' }}><div style={t12}>{k}</div><div style={{ ...t12, fontFamily: MONO }}>{v}</div></div>;
  const pnlPanelD = (
    <SectionPanel theme={theme} title="Live P&L" meta={runD ? 'Realized + Unrealized = Total, streamed from the engine while the run is active.' : 'Last run — realized P&L from the most recent run; resets on the next Start.'} actions={withTip(pillD, state === 'error', 30, 'Could not subscribe to this strategy.', 'The figures below may be stale.', 'right')} divide="bottom">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {state === 'polling' && <div layer-name="Polling hint" style={{ ...t12, padding: '12px 16px 0' }}>Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower.</div>}
        <StatStrip theme={theme} size="xl" padding={16} divide="none" items={[
          { label: 'Realized', value: sd.r },
          { label: 'Unrealized', value: sd.u },
          { label: 'Total P&L', value: sd.t },
        ]} />
        <div layer-name="Peak row" style={{ display: 'flex', alignItems: 'center', gap: 24, height: 28, padding: '0 16px 12px' }}>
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
    return <div key={i} layer-name="Cell" style={{ display: 'flex', alignItems: 'center', justifyContent: col.r ? 'flex-end' : 'flex-start', boxSizing: 'border-box', width: col.w, flex: col.w ? 'none' : 1, flexShrink: col.w ? 0 : 1, minWidth: 0, padding: after ? '0 8px 0 24px' : '0 8px', overflow: col.r && i === 11 ? 'visible' : 'hidden' }}>{child}</div>;
  };
  const num = (s, col) => <div style={{ ...m14, color: s === '--' ? c.text3 : col || c.text }}>{s}</div>;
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
    <div layer-name="Legs table" style={{ display: 'flex', flexDirection: 'column', width: '100%', background: c.surface }}>
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: 32, padding: '0 8px', background: c.raised, borderBottom: hair }}>
        {LC.map((col, i) => lcell(i, <div style={micro}>{col.label}</div>))}
      </div>
      {LEGS_D[strategy].map((l0, i, arr) => {
        const l = legView(l0, i);
        const mcol = l.mtm.charAt(0) === '+' ? c.profit : l.mtm.charAt(0) === '-' ? c.loss : c.text;
        return (
          <div key={l.n} layer-name="Row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: 36, padding: '0 8px', borderBottom: i === arr.length - 1 ? 'none' : '1px solid ' + c.grid }}>
            {lcell(0, <div style={{ ...m14, color: c.text2 }}>{l.n}</div>)}
            {lcell(1, <div style={{ ...m14, overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.sym}</div>)}
            {lcell(2, <Tag theme={theme} label={l.pos} tone={l.pos === 'B' || l.pos === 'Long' ? 'buy' : l.pos === 'S' || l.pos === 'Short' ? 'sell' : 'neutral'} variant="soft" />)}
            {lcell(3, num(l.qty))}
            {lcell(4, num(l.entry))}
            {lcell(5, num(l.ltp))}
            {lcell(6, num(l.mtm, mcol))}
            {lcell(7, <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>{num(l.sl)}{l.trailSl && <div style={{ ...t12, color: c.warning, whiteSpace: 'nowrap' }}>(trail)</div>}</div>)}
            {lcell(8, num(l.tgt))}
            {lcell(9, l.tr ? (
              <div layer-name="Trail" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <div style={{ ...t12, color: l.tr[2] ? c.warning : c.text2, whiteSpace: 'nowrap' }}>{l.tr[0]}</div>
                <div style={{ ...t12, color: c.text3, whiteSpace: 'nowrap' }}>{l.tr[1]}</div>
              </div>
            ) : num('--'))}
            {lcell(10, <StatusPill theme={theme} label={l.st[0]} tone={l.st[1]} />)}
            {lcell(11, withTip(<Button theme={theme} variant="secondary" size={24} label="Close leg" state={l.canClose ? 'default' : 'disabled'} />, !!l.tip, 30, l.tip, '', 'right'))}
          </div>
        );
      })}
    </div>
  );
  const legsPanelD = (
    <SectionPanel theme={theme} title="Legs" meta={runD ? 'Active run — LTP, MTM and effective SL from the engine.' : 'Run inactive — start the strategy to see live state here.'} divide="bottom">
      {legsTableD}
    </SectionPanel>
  );
  const liveD = (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {pnlPanelD}
      {legsPanelD}
    </div>
  );

  // Setup tab
  const kvD = strategy === 'nifty' ? [
    { label: 'Name', value: 'NIFTY iron condor', mono: false }, { label: 'Kind', value: 'batch' }, { label: 'Universe', value: 'Weekly & Monthly Expiries', mono: false },
    { label: 'Underlying', value: 'NIFTY (NSE_INDEX)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:35' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Pricetype', value: 'MARKET' }, { label: 'Daily loss limit', value: '₹5,000.00' },
  ] : [
    { label: 'Name', value: 'RELIANCE trend', mono: false }, { label: 'Kind', value: 'signal' }, { label: 'Universe', value: 'Stocks – Cash / F&O', mono: false },
    { label: 'Underlying', value: 'RELIANCE (NSE)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:20' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Pricetype', value: 'MARKET' }, { label: 'Daily loss limit', value: 'off' },
  ];
  const setupD = (
    <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: hair }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 440, flexShrink: 0, borderRight: hair }}>
        <SectionPanel theme={theme} title="Strategy setup" divide="bottom" actions={<Button theme={theme} variant="secondary" size={28} label="Edit" state={runD ? 'disabled' : 'default'} />}>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '12px 16px 4px', gap: 4 }}>
            <div style={t12}>Full configuration as last saved. Edit when stopped.</div>
            <KeyValueList theme={theme} density={32} items={kvD} />
          </div>
        </SectionPanel>
        <SectionPanel theme={theme} title="Scheduler">
          <div style={{ display: 'flex', padding: '4px 16px' }}><KeyValueList theme={theme} density={32} items={[
            { label: 'Enabled', value: 'yes', mono: false }, { label: 'Days', value: 'MON, TUE, WED, THU, FRI' }, { label: 'Start time (IST)', value: '09:35' },
            { label: 'Auto-stop time (IST)', value: '15:15' }, { label: 'Default mode', value: 'sandbox' },
          ]} /></div>
        </SectionPanel>
      </div>
      <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>
        <SectionPanel theme={theme} title="Legs" meta={d.legs.length === 1 ? '1 leg configured.' : d.legs.length + ' legs configured.'}>
          {strategy === 'nifty' ? (
            <DataTable theme={theme} density={32} inset={12} columns={[
              { label: '#', width: 48, kind: 'code' }, { label: 'Segment', width: 104 }, { label: 'Instrument', kind: 'code' }, { label: 'Pos', width: 64, kind: 'tag' },
              { label: 'Qty', width: 88, align: 'right', kind: 'number' }, { label: 'Expiry', width: 120, kind: 'code' }, { label: 'Type', width: 72 }, { label: 'Strike', width: 136, kind: 'code' },
            ]} rows={[
              ['1', 'options', 'NIFTY', { label: 'S', tone: 'sell' }, '1 lots', 'monthly', 'CE', 'ATM (OTM6)'],
              ['2', 'options', 'NIFTY', { label: 'B', tone: 'buy' }, '1 lots', 'monthly', 'CE', 'ATM (OTM10)'],
              ['3', 'options', 'NIFTY', { label: 'S', tone: 'sell' }, '1 lots', 'monthly', 'PE', 'ATM (OTM6)'],
              ['4', 'options', 'NIFTY', { label: 'B', tone: 'buy' }, '1 lots', 'monthly', 'PE', 'ATM (OTM10)'],
            ]} />
          ) : (
            <DataTable theme={theme} density={32} inset={12} columns={[
              { label: '#', width: 48, kind: 'code' }, { label: 'Symbol', kind: 'code' }, { label: 'Exchange', width: 104, kind: 'code' }, { label: 'Segment', width: 104 },
              { label: 'Side', width: 80, kind: 'tag' }, { label: 'Qty', width: 112, align: 'right', kind: 'number' }, { label: 'Expiry', width: 104 },
            ]} rows={[['1', 'RELIANCE', 'NSE', 'cash', { label: 'both', tone: 'neutral', variant: 'outline' }, '250 shares', '--']]} />
          )}
        </SectionPanel>
      </div>
    </div>
  );

  // Positions tab
  const posRows = SYM4.map((s, i) => [{ s }, 'NFO', 'MIS', { label: state === 'brokerdown' ? 'local/unreconciled' : 'broker', tone: 'neutral', variant: 'outline' }, { label: i % 2 ? 'long' : 'short', tone: i % 2 ? 'buy' : 'sell' }, i % 2 ? '75' : '-75', PX42[i], ['62.40', '27.15', '58.90', '31.60'][i], ['+705.00', '-382.50', '+562.50', '-337.50'][i], '0.00']);
  const positionsD = (
    <SectionPanel theme={theme} title="Strategy positions" divide="bottom">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div layer-name="Description" style={{ display: 'flex', flexWrap: 'wrap', padding: '12px 16px', borderBottom: hair }}>
          <div style={t12}>{state === 'brokerdown' ? "The broker did not answer, so these are net positions derived from this strategy's filled orders. " : 'Broker quantities are overlaid on every attributable unresolved owner across all runs. Rows marked local/unreconciled were omitted by the broker book or cannot be divided safely; broker/shared is the undivided contract aggregate. '}Run <span style={{ fontFamily: MONO }}>#42</span>.</div>
        </div>
        <div layer-name="Tiles" style={{ display: 'flex', alignItems: 'stretch', borderBottom: hair }}>
          <div style={{ display: 'flex', flex: 3, minWidth: 0 }}>
            <StatStrip theme={theme} size="md" padding={16} divide="none" items={[
              { label: 'Realized (this run)', value: '--' }, { label: 'Unrealized', value: '+547.50' }, { label: 'Run total', value: '+547.50' },
            ]} />
          </div>
          <div layer-name="Cumulative cell" style={{ display: 'flex', flex: 1, minWidth: 0, boxSizing: 'border-box', padding: '16px 16px', borderLeft: '2px solid ' + c.lineStrong }}>
            <Stat theme={theme} label="Cumulative realized" value="-75.00" caption="Lifetime across all runs" size="md" />
          </div>
        </div>
        <DataTable theme={theme} density={36} inset={16} columns={[
          { label: 'Symbol', kind: 'symbol' }, { label: 'Exchange', width: 88, kind: 'code' }, { label: 'Product', width: 80, kind: 'code' }, { label: 'Source', width: 144, kind: 'tag' },
          { label: 'Side', width: 72, kind: 'tag' }, { label: 'Net Qty', width: 80, align: 'right', kind: 'number' }, { label: 'Avg Entry', width: 104, align: 'right', kind: 'number' },
          { label: 'LTP', width: 96, align: 'right', kind: 'number' }, { label: 'Unrealized', width: 112, align: 'right', kind: 'signed' }, { label: 'Realized (lifetime)', width: 152, align: 'right', kind: 'signed' },
        ]} rows={posRows} />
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
      <div layer-name="Scrolling table" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'stretch' }}>
          <div layer-name="Frozen columns" style={{ display: 'flex', width: fw, flexShrink: 0, borderRight: hair }}>
            <DataTable theme={theme} density={dens || 28} inset={12} columns={fc} rows={rows.map((r) => r.slice(0, nFrozen))} />
          </div>
          <div layer-name="Scroll viewport" style={{ display: 'flex', flex: 1, minWidth: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', width: rw, flexShrink: 0 }}>
              <DataTable theme={theme} density={dens || 28} inset={12} columns={rc} rows={rows.map((r) => r.slice(nFrozen))} />
            </div>
          </div>
        </div>
        <div layer-name="Scrollbar" style={{ display: 'flex', alignItems: 'center', height: 12, boxSizing: 'border-box', padding: '0 0 0 ' + (fw + 2) + 'px', borderTop: '1px solid ' + c.grid }}>
          <div style={{ width: thumb, height: 4, borderRadius: 2, background: c.edge }} />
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
  const noteD = (tone, text) => <div style={{ display: 'flex', padding: 16, borderBottom: hair }}><InlineAlert theme={theme} tone={tone} text={text} /></div>;
  const ordersD = (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {state === 'norun' && noteD('warning', 'Broker orderbook was not requested because no strategy run is available. Showing recorded strategy audit data, which is not broker confirmation.')}
      {state === 'unavailable' && noteD('warning', 'Broker unavailable — showing recorded strategy audit, which may lag.')}
      {state === 'ordersloading' && noteD('info', 'Loading broker orderbook...')}
      {state !== 'norun' && state !== 'unavailable' && state !== 'ordersloading' && (
        <SectionPanel theme={theme} title="Broker-confirmed orders" meta="Broker status, quantity and prices are primary. Strategy context is attached only by an exact, unique broker order id. Run #42." divide="bottom">
          {state === 'ordersempty' ? <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 16px' }}><div style={t14}>Broker reports no orders for run <span style={{ fontFamily: MONO }}>#42</span>.</div></div> : frozenTable(brokerCols(false), brokerRows(false), 2)}
        </SectionPanel>
      )}
      {state !== 'norun' && state !== 'ordersloading' && (
        <SectionPanel theme={theme} title="Strategy audit records" meta="Recorded by the strategy engine. These rows are local audit history, not broker confirmation." divide="bottom">
          <DataTable theme={theme} density={28} inset={12} columns={[
            { label: 'Placed', width: 200, kind: 'code' }, { label: 'Kind', width: 136, kind: 'tag' }, { label: 'Leg', width: 48, kind: 'code' }, { label: 'Symbol', kind: 'code' },
            { label: 'Action', width: 72, kind: 'tag' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' }, { label: 'Status', width: 120, kind: 'status' },
            { label: 'Broker order id', width: 136, kind: 'code' }, { label: 'Reject reason', width: 160, kind: 'text' },
          ]} rows={auditOrderRows} />
        </SectionPanel>
      )}
    </div>
  );
  const auditTradeRows = [
    ...SYM4.map((s, i) => ['16 Dec 2026, 15:15:03 IST', '#41', { label: 'exit_eod', tone: 'neutral', variant: 'outline' }, s, 'NFO', ACT4[i] === 'SELL' ? 'BUY' : 'SELL', '75', PX41X[i], TV41X[i], OID41X[i]]),
    ...SYM4.map((s, i) => ['16 Dec 2026, 09:35:01 IST', '#41', { label: 'entry', tone: 'neutral', variant: 'outline' }, s, 'NFO', ACT4[i], '75', PX41E[i], TV41E[i], OID41E[i]]),
  ];
  const tradesD = (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <SectionPanel theme={theme} title="Broker-confirmed trades" meta="Broker fill quantity, average price and trade value are primary. Run #42." divide="bottom">
        {frozenTable(brokerCols(true), brokerRows(true), 2)}
      </SectionPanel>
      <SectionPanel theme={theme} title="Strategy audit records" meta="Filled rows recorded by the strategy engine. These are local audit history, not broker confirmation." divide="bottom">
        <DataTable theme={theme} density={28} inset={12} columns={[
          { label: 'Filled', width: 200, kind: 'code' }, { label: 'Run', width: 56, kind: 'code' }, { label: 'Kind', width: 120, kind: 'tag' }, { label: 'Symbol', kind: 'code' },
          { label: 'Exchange', width: 72, kind: 'code' }, { label: 'Action', width: 72, kind: 'tag' }, { label: 'Qty', width: 56, align: 'right', kind: 'number' },
          { label: 'Executed Price', width: 128, align: 'right', kind: 'number' }, { label: 'Trade Value', width: 112, align: 'right', kind: 'number' }, { label: 'Order ID', width: 144, kind: 'code' },
        ]} rows={auditTradeRows} />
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
    <SectionPanel theme={theme} title="Audit trail" meta="Every event the strategy module publishes lands here, newest first." divide="bottom">
      <DataTable theme={theme} density={32} inset={12} columns={[
        { label: 'Time', width: 232, kind: 'code' }, { label: 'Kind', width: 184, kind: 'tag' }, { label: 'Severity', width: 96, kind: 'tag' }, { label: 'Message', kind: 'text' },
      ]} rows={evD.map((e) => [e[0], { label: e[1], tone: 'neutral', variant: 'outline' }, { label: e[2], tone: sevTone[e[2]], variant: 'soft' }, e[3]])} />
    </SectionPanel>
  );

  // Risk tab
  const riskD = (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <SectionPanel theme={theme} title="Strategy-level risk" divide="bottom">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...t12, padding: '12px 16px 4px' }}>Overall SL and Overall Target trigger exits from LTP-based MTM. MARKET orders fill at the available bid/ask, so final realized P&L can differ from the trigger value.</div>
          <div style={{ display: 'flex', gap: 32, padding: '0 16px 4px' }}>
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }}><KeyValueList theme={theme} density={32} items={[
              { label: 'Overall SL', value: '₹3,000.00 MTM' }, { label: 'Overall Target', value: '₹2,500.00 MTM' }, { label: 'Trail-SL-to-entry', value: 'off', mono: false },
            ]} /></div>
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }}><KeyValueList theme={theme} density={32} items={[
              { label: 'Lock-profit mode', value: 'Lock + Trail (rising floor)', mono: false }, { label: 'If profit reaches', value: '₹1,500.00' }, { label: 'Lock floor', value: '₹750.00' }, { label: 'Trail step', value: '₹250.00' },
            ]} /></div>
          </div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Per-leg risk" divide="bottom">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: '#', width: 56, kind: 'code' }, { label: 'Type', kind: 'text' }, { label: 'Measured in', width: 160, kind: 'tag' }, { label: 'Stop loss', width: 144, align: 'right', kind: 'number' },
          { label: 'Target', width: 144, align: 'right', kind: 'number' }, { label: 'Trail X / Y', width: 176, align: 'right', kind: 'number' },
        ]} rows={[
          ['1', 'S · options · CE', { label: 'points', tone: 'neutral', variant: 'soft' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['2', 'B · options · CE', { label: 'points', tone: 'neutral', variant: 'soft' }, '—', '—', '— / —'],
          ['3', 'S · options · PE', { label: 'points', tone: 'neutral', variant: 'soft' }, '40 pts', '50 pts', '10 pts / 5 pts'],
          ['4', 'B · options · PE', { label: 'points', tone: 'neutral', variant: 'soft' }, '—', '—', '— / —'],
        ]} />
      </SectionPanel>
    </div>
  );

  // Webhook tab
  const pre = (s) => <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 12, borderRadius: 6, whiteSpace: 'nowrap' }}>{s}</div>;
  const lab = (s) => <div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>{s}</div>;
  const payload = (p) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex' }}><Tag theme={theme} label={p[0]} tone={p[2]} variant="outline" mono={false} /></div>
      {pre('{"action":"' + p[1] + '","leg_id":1}')}
    </div>
  );
  const webhookD = (
    <SectionPanel theme={theme} title="TradingView webhook" meta="The URL carries a per-strategy secret token. The token is shown once on create or rotate, and stored only as a hash." divide="bottom">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, width: 760, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {lab('Webhook URL (token redacted)')}
          <Input theme={theme} value="https://algo.example.com/strategy/webhook/••••••••••••" mono />
          <div style={t12}>Lost the token? Rotate it below; the previous one stops working immediately.</div>
        </div>
        {d.signal ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {lab('TradingView alert payloads (one per signal action)')}
              <div style={t12}>Each TradingView alert sends one of the four payloads below. Mismatched signals (a <span style={{ fontFamily: MONO }}>long_exit</span> on a flat leg) are no-ops, so a repeated alert is safe.</div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>{payload(['Long entry', 'long_entry', 'buy'])}{payload(['Long exit', 'long_exit', 'neutral'])}</div>
            <div style={{ display: 'flex', gap: 12 }}>{payload(['Short entry', 'short_entry', 'sell'])}{payload(['Short exit', 'short_exit', 'neutral'])}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {lab('TradingView alert message body')}
            {pre('{"action":"start","mode":"sandbox"}')}
            <div style={t12}>Send <span style={{ fontFamily: MONO }}>{'{"action":"stop"}'}</span> to square off and finalize the run.</div>
          </div>
        )}
        {lockedD && <InlineAlert theme={theme} tone="loss" text="The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." />}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Button theme={theme} variant="secondary" size={32} label="Rotate token" /></div>
      </div>
    </SectionPanel>
  );

  // History tab
  const capD = (s) => <div layer-name="Caption" style={{ ...micro, padding: '16px 16px 0' }}>{s}</div>;
  const chip = (k, pnl) => (
    <div layer-name="Exit reason" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 6, border: '1px solid ' + c.line, background: c.raised }}>
      <Tag theme={theme} label={k} tone="neutral" variant="outline" />
      <div style={t12}>4 (133%)</div>
      <div style={{ ...t12, fontFamily: MONO, color: pnl.charAt(0) === '+' ? c.profit : c.loss }}>{pnl}</div>
    </div>
  );
  const modeCard = (live) => (
    <div layer-name={live ? 'Live mode' : 'Sandbox mode'} style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0, padding: 16, borderLeft: live ? 'none' : hair }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Tag theme={theme} label={live ? 'LIVE' : 'SANDBOX'} tone={live ? 'warning' : 'neutral'} variant="soft" />
        <div style={t12}>{live ? '0 trades · 0 legs' : '3 trades · 12 legs'}</div>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ display: 'flex', flex: 1 }}><Stat theme={theme} label="Net P&L" value={live ? '--' : '-75.00'} caption="" size="md" /></div>
        <div style={{ display: 'flex', flex: 1 }}><Stat theme={theme} label="Win rate" value={live ? '--' : '66.7%'} tone="text" caption="" size="md" /></div>
        <div style={{ display: 'flex', flex: 1 }}><Stat theme={theme} label="Wins / Total" value={live ? '0 / 0' : '2 / 3'} tone="text" caption="" size="md" /></div>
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
    <SectionPanel theme={theme} title="Strategy performance" divide="bottom">
      <EmptyState theme={theme} icon="chart-no-axes-column" title="No history yet." helper="Each completed entry+exit will appear here as one trade row." action="" />
    </SectionPanel>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <SectionPanel theme={theme} title="Strategy performance" meta="Aggregated across every closed trade — all runs, all days, both modes." divide="bottom" actions={<Segmented theme={theme} options={['All (12)', 'Live (0)', 'Sandbox (12)']} selected={0} mono={false} size={28} />}>
        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 16 }}>
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Trades', value: '3', tone: 'text' }, { label: 'Win rate', value: '66.7%', tone: 'text' }, { label: 'Wins / Losses', value: '2 / 1', tone: 'text' },
            { label: 'Total P&L', value: '-75.00' }, { label: 'Avg P&L / run', value: '-25.00' },
          ]} />
          {capD('Winner / loser profile')}
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Avg win', value: '+1,087.50' }, { label: 'Avg loss', value: '-2,250.00' }, { label: 'Reward / Risk', value: '0.48', tone: 'text' },
            { label: 'Profit factor', value: '0.97', tone: 'text' }, { label: 'Best / Worst', value: '+1,312.50 / -2,250.00', tone: 'text' },
          ]} />
          {capD('Risk & behaviour')}
          <StatStrip theme={theme} size="md" padding={16} divide="bottom" items={[
            { label: 'Max drawdown', value: '-2,250.00' }, { label: 'Worst losing streak', value: '1 loss', tone: 'text' }, { label: 'Best winning streak', value: '1 win', tone: 'text' },
            { label: 'Avg trade duration', value: '3.6h', tone: 'text' }, { label: 'Gross win / loss', value: '+2,175.00 / -2,250.00', tone: 'text' },
          ]} />
          {capD('Exit reasons')}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 16px 0' }}>
            {chip('exit_eod', '+1,312.50')}{chip('exit_overall_sl', '-2,250.00')}{chip('exit_overall_target', '+862.50')}
          </div>
        </div>
      </SectionPanel>
      <SectionPanel theme={theme} title="By mode" meta="Sandbox trades are paper; live trades touched real money. Win rate counts a multi-leg basket as one trade attempt." divide="bottom">
        <div style={{ display: 'flex' }}>{modeCard(true)}{modeCard(false)}</div>
      </SectionPanel>
      <SectionPanel theme={theme} title="Trade summary (per run)" meta="One row per run (= one trade attempt). Net P&L is the sum of every leg's round-trip in that run." divide="bottom">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: 'Run', width: 72, kind: 'code' }, { label: 'Mode', width: 104, kind: 'tag' }, { label: 'Legs', width: 72, align: 'right', kind: 'number' },
          { label: 'Entry (first leg)', width: 248, kind: 'code' }, { label: 'Exit (last leg)', width: 232, kind: 'code' }, { label: 'Duration', width: 104, kind: 'code' },
          { label: 'Exit kinds', kind: 'tag' }, { label: 'Net P&L', width: 128, align: 'right', kind: 'signed' },
        ]} rows={[
          ['#41', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '16 Dec 2026, 09:35:01 IST', '16 Dec 2026, 15:15:03 IST', '5.7h', { label: 'exit_eod', tone: 'neutral', variant: 'outline' }, '+1,312.50'],
          ['#40', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '15 Dec 2026, 09:35:01 IST', '15 Dec 2026, 11:02:46 IST', '1.5h', { label: 'exit_overall_sl', tone: 'neutral', variant: 'outline' }, '-2,250.00'],
          ['#39', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '4', '12 Dec 2026, 09:35:01 IST', '12 Dec 2026, 13:20:14 IST', '3.8h', { label: 'exit_overall_target', tone: 'neutral', variant: 'outline' }, '+862.50'],
        ]} />
      </SectionPanel>
      <SectionPanel theme={theme} title="Leg detail" meta="One row per leg round-trip, FIFO-matched within each leg. Useful for diagnosing which leg of a basket carried the run's P&L." divide="bottom">
        {frozenTable(LEG_COLS, legDetailRows, 2, 32)}
      </SectionPanel>
      <SectionPanel theme={theme} title="Run history" meta="Every Start spawns a run row; each row aggregates the leg trades above into a single finalised P&L." divide="bottom">
        <DataTable theme={theme} density={32} inset={12} columns={[
          { label: 'Run #', width: 80, kind: 'code' }, { label: 'Mode', width: 104, kind: 'tag' }, { label: 'Started', width: 248, kind: 'code' }, { label: 'Stopped', width: 248, kind: 'code' },
          { label: 'Reason', width: 160, kind: 'tag' }, { label: 'Trigger', width: 120, kind: 'text' }, { label: 'P&L', align: 'right', kind: 'signed' },
        ]} rows={[
          ['42', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '17 Dec 2026, 09:35:00 IST', '--', '--', 'scheduler', '--'],
          ['41', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '16 Dec 2026, 09:35:00 IST', '16 Dec 2026, 15:15:04 IST', { label: 'eod', tone: 'neutral', variant: 'outline' }, 'scheduler', '+1,312.50'],
          ['40', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '15 Dec 2026, 09:35:00 IST', '15 Dec 2026, 11:02:47 IST', { label: 'overall_sl', tone: 'neutral', variant: 'outline' }, 'scheduler', '-2,250.00'],
          ['39', { label: 'sandbox', tone: 'neutral', variant: 'soft' }, '12 Dec 2026, 09:35:00 IST', '12 Dec 2026, 13:20:15 IST', { label: 'overall_target', tone: 'neutral', variant: 'outline' }, 'scheduler', '+862.50'],
        ]} />
      </SectionPanel>
    </div>
  );

  // Dialogs (desktop): Start run keeps LIVE visible but disabled when the strategy is not LIVE-enabled.
  const startBodyD = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={t14}>Live mode places real broker orders. Sandbox mode is paper-only.</div>
      <div layer-name="Mode picker" style={{ position: 'relative', display: 'flex', zIndex: 6 }}>
        <div style={{ display: 'flex', flex: 1, boxSizing: 'border-box', height: 36, padding: 2, gap: 2, borderRadius: 6, background: c.pressed, border: '1px solid ' + c.line }}>
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: c.raised, border: '1px solid ' + c.edge, boxSizing: 'border-box', fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>SANDBOX</div>
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text3 }}>LIVE</div>
        </div>
        {tipAt(42, 'Enable live mode on the strategy first', '', 'right')}
      </div>
    </div>
  );
  const dlgD = state === 'start' ? { title: 'Start run — pick mode', w: 400, body: startBodyD, foot: [['Cancel', 'secondary'], ['Start sandbox', 'primary']] } : dialogs[state];
  const overlayD = dlgD ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, zIndex: 8, background: c.scrim, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Dialog theme={theme} title={dlgD.title} width={dlgD.w} closable={false} footer={<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>{dlgD.foot.map((b) => <Button key={b[0]} theme={theme} variant={b[1]} size={32} label={b[0]} />)}</div>}>
        {typeof dlgD.body === 'string' ? <div style={t14}>{dlgD.body}</div> : dlgD.body}
      </Dialog>
    </div>
  ) : null;
  const toastsD = state === 'toasts' ? (
    <div layer-name="Toasts" style={{ position: 'absolute', right: 16, bottom: 16, zIndex: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Toast theme={theme} kind="warning" title="Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS." shadow={false} />
      <Toast theme={theme} kind="warning" title="Webhook locked; exit fills pending" shadow={false} />
      <Toast theme={theme} kind="success" title="Stop requested — exit orders are pending" shadow={false} />
      <Toast theme={theme} kind="success" title="Run started — 4 legs placed" />
    </div>
  ) : null;

  const pageStateD = state === 'loading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 48 }}>
      <Spinner size={16} color={c.text2} />
      <div style={t14}>Loading…</div>
    </div>
  ) : (
    <div style={{ display: 'flex', padding: 48 }}>
      <ErrorState theme={theme} message={state === 'invalid' ? 'Invalid strategy id.' : 'Failed to load strategy.'} detail="" action="" />
    </div>
  );
  const bodyD = [liveD, setupD, positionsD, ordersD, tradesD, eventsD, riskD, webhookD, historyD][tab];
  const pageD = (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }}>
      {PAGE_D.includes(state) ? pageStateD : headerD}
      {!PAGE_D.includes(state) && <div layer-name="Tabs band" style={{ display: 'flex', flexDirection: 'column', background: c.surface }}>{tabsEl}</div>}
      {!PAGE_D.includes(state) && <div layer-name="Tab body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>{bodyD}</div>}
      {overlayD}
      {toastsD}
    </div>
  );
  const AUTO_H = [900, 900, 900, 900, 900, 900, 900, 900, 1700];
  const autoH = PAGE_D.includes(state) || state === 'historyempty' ? 900 : AUTO_H[tab] || 900;

  const isDesk = device === 'desktop';
  const sm = SMALL[device] || SMALL.tablet;
  const W = isDesk ? 1440 : sm.w;
  const H = isDesk ? (height > 0 ? height : autoH + (theme === 'analyzer' && autoH > 900 ? 4 : 0)) : sm.h;
  const foldAt = isDesk ? fold : sm.fold;
  // Desktop pages one viewport tall put the fold label in a 20px note band under the page, clear of the status strip.
  const below = isDesk && fold !== null && foldAt >= H;
  return (
    <div layer-name={isDesk ? 'Strategy detail page' : 'Strategy detail page, ' + device} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', width: W, height: below ? H + 20 : H, flexShrink: 0, background: c.canvas }} $id="dI">
      <AppShell theme={theme} device={device} current="strategy" title={isDesk && PAGE_D.includes(state) ? 'Strategy' : d.title} breadcrumb="Strategies" width={W} height={H} $id="dJ">{isDesk ? pageD : phone ? pagePhone : pageTablet}</AppShell>
      {fold !== null && (
        <div layer-name="Fold line" style={{ position: 'absolute', zIndex: 10, left: 0, right: 0, top: below ? foldAt - 1 : foldAt - 17, height: below ? 21 : 17, boxSizing: 'border-box', borderTop: below ? '1px dashed ' + c.text3 : undefined, borderBottom: below ? undefined : '1px dashed ' + c.text3, pointerEvents: 'none', display: 'flex', justifyContent: 'flex-end', alignItems: below ? 'flex-end' : 'flex-start' }} $id="dK">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, background: c.canvas, padding: '0 8px' }} $id="dL">{isDesk ? 'Fold 900' : 'Fold ' + foldAt}</div>
        </div>
      )}
    </div>
  );
}

// Micro label style for small screens (kept local so the component has no imports beyond the library).
function MICRO_T(c) {
  return { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };
}
