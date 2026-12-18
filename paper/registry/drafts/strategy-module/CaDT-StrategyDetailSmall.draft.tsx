import StratFrame from 'paper:components/CaDO';
import StratPanel from 'paper:components/CaDP';
import StratTable from 'paper:components/CaDQ';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
import StatusPill from 'paper:components/CaV';
import StatStrip from 'paper:components/Ca30';
import Tabs from 'paper:components/Ca1J';
import Menu from 'paper:components/Ca1H';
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
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', info: 'var(--color-dark-info)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', info: 'var(--color-light-info)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', info: 'var(--color-analyzer-info)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', rule: 'dashed' },
};
const SANS = 'var(--font-sans)';
const MONO = 'var(--font-mono)';
const TABS = ['Live', 'Setup', 'Positions', 'Orders', 'Trades', 'Events', 'Risk', 'Webhook', 'History'];
const DATA = {
  nifty: { title: 'NIFTY iron condor', universe: 'Weekly & Monthly Expiries', mode: 'SANDBOX-only', type: 'intraday', direction: 'NIFTY · NSE_INDEX', product: 'MIS', signal: false, meta: 'Created 15 Dec 2026, 18:42:10 IST · Updated 17 Dec 2026, 09:35:02 IST · Current run: #42' },
  reliance: { title: 'RELIANCE trend', universe: 'Stocks: Cash / F&O', mode: 'LIVE-enabled', type: 'intraday', direction: 'Long+Short', product: 'MIS', signal: true, meta: 'Created 16 Dec 2026, 10:12:44 IST · Updated 17 Dec 2026, 13:48:12 IST · Current run: #43' },
};
const LEGS = {
  nifty: [
    { n: '1', sym: 'NIFTY29DEC2626300CE', pos: 'S', qty: '75', entry: '71.80', ltp: '62.40', mtm: '+705.00', sl: '106.80', trailSl: true, tgt: '21.80', tr: ['trailing @ 106.80', 'peak +12.60 pts'], stopTr: ['trail pending', '0.00 / 10 pts · step 5'] },
    { n: '2', sym: 'NIFTY29DEC2626500CE', pos: 'B', qty: '75', entry: '32.25', ltp: '27.15', mtm: '-382.50', sl: '--', trailSl: false, tgt: '--', tr: null, stopTr: null },
    { n: '3', sym: 'NIFTY29DEC2625700PE', pos: 'S', qty: '75', entry: '66.40', ltp: '58.90', mtm: '+562.50', sl: '106.40', trailSl: false, tgt: '16.40', tr: ['trails from 56.40', '9.30 / 10 pts · step 5'], stopTr: ['trail pending', '0.00 / 10 pts · step 5'] },
    { n: '4', sym: 'NIFTY29DEC2625500PE', pos: 'B', qty: '75', entry: '36.10', ltp: '31.60', mtm: '-337.50', sl: '--', trailSl: false, tgt: '--', tr: null, stopTr: null },
  ],
  reliance: [
    { n: '1', sym: 'RELIANCE', pos: 'Both', qty: '250', entry: '1,531.40', ltp: '1,543.25', mtm: '+2,962.50', sl: '1,523.40', trailSl: true, tgt: '1,561.40', tr: ['trailing @ 1,523.40', 'peak +11.85 pts'], stopTr: ['trail pending', '0.00 / 8 pts · step 4'] },
  ],
};
const PNL = {
  nifty: {
    run: { r: '--', u: '+547.50', t: '+547.50', peak: '+812.25', trough: '-146.25', at: 'Updated:', when: '17 Dec 2026, 14:35:08 IST' },
    rej: { r: '--', u: '+930.00', t: '+930.00', peak: '+1,012.50', trough: '-146.25', at: 'Updated:', when: '17 Dec 2026, 14:35:08 IST' },
    stop: { r: '+1,312.50', u: '0.00', t: '+1,312.50', peak: '+1,312.50', trough: '0.00', at: 'Stopped:', when: '16 Dec 2026, 15:15:04 IST' },
  },
  reliance: {
    run: { r: '--', u: '+2,962.50', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Updated:', when: '17 Dec 2026, 14:35:08 IST' },
    rej: { r: '--', u: '+2,962.50', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Updated:', when: '17 Dec 2026, 14:35:08 IST' },
    stop: { r: '+2,962.50', u: '0.00', t: '+2,962.50', peak: '+3,120.00', trough: '-88.40', at: 'Stopped:', when: '17 Dec 2026, 15:15:02 IST' },
  },
};
const SYM4 = ['NIFTY29DEC2626300CE', 'NIFTY29DEC2626500CE', 'NIFTY29DEC2625700PE', 'NIFTY29DEC2625500PE'];
const REF4 = ['4f6c2a9e8b1d4c3a9e7f5b2d1c0a8e6f', '9b2e7d4c1a6f4e8b8c3d5a7f2e1b0c94', 'c7a1e5b3d9f24a6c8e0b7d3f1a5c2e88', '2d8f6b1e4c9a4f7d9a2c6e8b3f0d1a57'];
const ACT4 = ['SELL', 'BUY', 'SELL', 'BUY'];
const OID42 = ['26121734501114', '26121734501162', '26121734501209', '26121734501257'];
const PX42 = ['71.80', '32.25', '66.40', '36.10'];
const TV42 = ['5,385.00', '2,418.75', '4,980.00', '2,707.50'];
const LTP4 = ['62.40', '27.15', '58.90', '31.60'];
const UNR4 = ['+705.00', '-382.50', '+562.50', '-337.50'];
const OID41E = ['26121634501114', '26121634501162', '26121634501209', '26121634501257'];
const OID41X = ['26121654903118', '26121654903164', '26121654903211', '26121654903259'];
const PX41E = ['70.20', '31.40', '64.80', '35.60'];
const PX41X = ['52.10', '24.95', '55.35', '32.00'];
const TV41E = ['5,265.00', '2,355.00', '4,860.00', '2,670.00'];
const TV41X = ['3,907.50', '1,871.25', '4,151.25', '2,400.00'];
const HIST = [
  ['#41', '16 Dec 2026, 09:35:01 IST', '16 Dec 2026, 15:15:03 IST', 'exit_eod', [['70.20', '52.10', '+1,357.50'], ['31.40', '24.95', '-483.75'], ['64.80', '55.35', '+708.75'], ['35.60', '32.00', '-270.00']]],
  ['#40', '15 Dec 2026, 09:35:01 IST', '15 Dec 2026, 11:02:46 IST', 'exit_overall_sl', [['72.40', '118.90', '-3,487.50'], ['33.10', '58.35', '+1,893.75'], ['65.90', '44.20', '+1,627.50'], ['36.80', '6.35', '-2,283.75']]],
  ['#39', '12 Dec 2026, 09:35:01 IST', '12 Dec 2026, 13:20:14 IST', 'exit_overall_target', [['69.50', '61.20', '+622.50'], ['30.85', '27.40', '-258.75'], ['67.10', '58.45', '+648.75'], ['37.25', '35.25', '-150.00']]],
];
const RUNS = [
  ['#41', '4', '16 Dec 2026, 09:35:01 IST', '16 Dec 2026, 15:15:03 IST', '5.7h', 'exit_eod', '+1,312.50'],
  ['#40', '4', '15 Dec 2026, 09:35:01 IST', '15 Dec 2026, 11:02:46 IST', '1.5h', 'exit_overall_sl', '-2,250.00'],
  ['#39', '4', '12 Dec 2026, 09:35:01 IST', '12 Dec 2026, 13:20:14 IST', '3.8h', 'exit_overall_target', '+862.50'],
];
const RUNH = [
  ['42', '17 Dec 2026, 09:35:00 IST', '--', '', 'scheduler', '--'],
  ['41', '16 Dec 2026, 09:35:00 IST', '16 Dec 2026, 15:15:04 IST', 'eod', 'scheduler', '+1,312.50'],
  ['40', '15 Dec 2026, 09:35:00 IST', '15 Dec 2026, 11:02:47 IST', 'overall_sl', 'scheduler', '-2,250.00'],
  ['39', '12 Dec 2026, 09:35:00 IST', '12 Dec 2026, 13:20:15 IST', 'overall_target', 'scheduler', '+862.50'],
];
const STOPPED = ['stopped', 'locked', 'sigstopped', 'enable', 'start', 'delete', 'norun', 'historyempty'];
const PAGE = ['invalid', 'loading', 'failed'];
const DIALOGS = ['start', 'kill', 'enable', 'stop', 'delete', 'token'];

// Strategy detail on tablet (1024: header band, 40 tabs, touch tables with two-line cells, controls 36)
// and phone (390: header with KILL SWITCH and a More menu, a tab list that wraps into two rows, every table as a list
// of records, controls 44). Same data, tabs and states as the desktop page; no hover-only reasons.
export default function StrategyDetailSmall({
  theme = 'dark',
  device = 'tablet',
  strategy = 'nifty',
  tab = 0,
  state = 'default',
  fold = true,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'tablet' | 'phone';
  strategy?: 'nifty' | 'reliance';
  /** 0 Live, 1 Setup, 2 Positions, 3 Orders, 4 Trades, 5 Events, 6 Risk, 7 Webhook, 8 History */
  tab?: number;
  state?: 'default' | 'stopped' | 'locked' | 'polling' | 'error' | 'loading' | 'failed' | 'start' | 'kill' | 'enable' | 'stop' | 'delete' | 'token' | 'sigstopped' | 'editdisabled' | 'rejected' | 'norun' | 'unavailable' | 'ordersempty' | 'ordersloading' | 'brokerdown' | 'historyempty' | 'invalid' | 'toasts';
  fold?: boolean;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const phone = device === 'phone';
  const z = phone ? 44 : 36;
  const d = DATA[strategy];
  const run = !STOPPED.includes(state);
  const locked = state === 'locked';
  const liveOn = d.mode === 'LIVE-enabled';
  const pageState = PAGE.includes(state);
  const micro = { fontFamily: SANS, fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const signCol = (v) => v.charAt(0) === '+' ? c.profit : v.charAt(0) === '-' && v !== '--' ? c.loss : v === '--' ? c.text3 : c.text;
  const s12 = (s, color, k) => <div key={k || s} style={{ fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: color || c.text2, overflowWrap: 'anywhere' }} $id="a">{s}</div>;
  const s14 = (s, color, k) => <div key={k || s} style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: color || c.text2 }} $id="b">{s}</div>;
  const m12 = (s, color, k) => <div key={k || s} style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: color || c.text2, overflowWrap: 'anywhere' }} $id="c">{s}</div>;
  const sym = (s) => <div key={'sym' + s} style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }} $id="d">{s}</div>;
  const lab = (s) => <div key={'lab' + s} style={micro} $id="e">{s}</div>;
  const pre = (s) => <div key={'pre' + s} style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 12, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }} $id="f">{s}</div>;
  const actTone = (a) => (a === 'SELL' ? 'sell' : 'buy');
  const half = (el, k) => <div key={k} style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="g">{el}</div>;
  const tipBox = (el, show, title, sub, k) => (
    <div key={k} style={{ position: 'relative', display: 'flex', zIndex: show ? 6 : 0 }} $id="h">
      {el}
      {show && <div layer-name="Tooltip" style={{ position: 'absolute', top: z + 6, right: 0, zIndex: 6, display: 'flex' }} $id="i"><Tooltip theme={theme} title={title} chord="" sub={sub} $id="j" /></div>}
    </div>
  );
  // Phone record: a two-line (or longer) row that replaces a table row.
  const rec = (k, left, right, lines) => (
    <div key={k} layer-name="Record" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 12, borderBottom: '1px solid ' + c.grid }} $id="k">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 24 }} $id="l">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', minWidth: 0 }} $id="m">{left}</div>
        {right}
      </div>
      {lines}
    </div>
  );
  const recList = (items) => <div layer-name="Records" style={{ display: 'flex', flexDirection: 'column' }} $id="n">{items}</div>;

  // ---- Header ----
  const liveBtn = liveOn ? <Button theme={theme} variant="secondary" size={z} label="Disable LIVE" stretch={phone} $id="o" /> : <Button theme={theme} variant="danger-outline" size={z} label="Enable LIVE" stretch={phone} $id="p" />;
  const tags = (
    <div layer-name="Tags" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="q">
      <StatusPill theme={theme} label={run ? 'running' : 'stopped'} tone={run ? 'working' : 'off'} $id="r" />
      <Tag theme={theme} label={d.mode} tone={liveOn ? 'warning' : 'neutral'} variant="soft" $id="s" />
      {locked && <Tag theme={theme} label="WEBHOOK LOCKED" tone="loss" variant="solid" mono={false} $id="t" />}
      {d.signal && <Tag theme={theme} label="Signal mode" tone="info" variant="soft" mono={false} $id="u" />}
      <Tag theme={theme} label={d.type} tone="neutral" variant="outline" mono={false} $id="v" />
      <Tag theme={theme} label={d.direction} tone="neutral" variant="outline" $id="w" />
      <Tag theme={theme} label={d.product} tone="neutral" variant="outline" $id="x" />
    </div>
  );
  const meta = s12(run ? d.meta : d.meta.split(' · Current run')[0], c.text3, 'meta');
  const sigHint = (
    <div layer-name="Signal start hint" style={{ display: 'flex', alignItems: 'center', gap: 6, height: z, padding: '0 4px' }} $id="y">
      <div style={{ fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }} $id="z">Starts on its first signal</div>
      <Icon name="circle-question-mark" size={16} color={c.info} $id="A" />
    </div>
  );
  const tabletActions = (
    <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }} $id="B">
      <Button theme={theme} variant="danger" size={36} label="KILL SWITCH" $id="C" />
      <div layer-name="Separator" style={{ display: 'flex', alignSelf: 'stretch', padding: '6px 4px' }} $id="D"><div style={{ width: 1, background: c.line }} $id="E" /></div>
      {locked && <Button theme={theme} variant="secondary" size={36} label="Unlock webhook" $id="F" />}
      {run && <Button theme={theme} variant="danger-outline" size={36} label="Stop & Close Positions" $id="G" />}
      {!run && !locked && d.signal && tipBox(sigHint, state === 'sigstopped', 'A signal strategy has no start.', 'Send a long_entry or short_entry to its webhook.', 'hint')}
      {!run && !locked && !d.signal && <Button theme={theme} variant="primary" size={36} label="Start run" $id="H" />}
      {!run && liveBtn}
      {tipBox(<Button theme={theme} variant="secondary" size={36} label="Edit" state={run ? 'disabled' : 'default'} $id="I" />, state === 'editdisabled', 'Cannot edit while running', '', 'edit')}
      <Button theme={theme} variant="danger-outline" size={36} label="Delete" state={run ? 'disabled' : 'default'} $id="J" />
      <Button theme={theme} variant="ghost" size={36} label="Back" $id="K" />
    </div>
  );
  const tipUp = state === 'editdisabled' || state === 'sigstopped';
  // Phone More menu: the library Menu at 44; a disabled row keeps its reason readable under the label.
  const moreMenu = (
    <div layer-name="More menu" style={{ position: 'absolute', top: 50, right: 0, width: 264, zIndex: 8, display: 'flex' }} $id="N">
      <Menu theme={theme} size={44} width={264} items={[
        { label: 'Edit', disabled: run, reason: run ? 'Cannot edit while running' : '' },
        { label: 'Delete', destructive: true, disabled: run, reason: run ? 'Cannot delete while running' : '' },
        { label: 'Back' },
      ]} />
    </div>
  );
  const rowB = run && !locked ? (
    <div key="rowb" style={{ display: 'flex' }} $id="O"><Button theme={theme} variant="danger-outline" size={44} label="Stop & Close Positions" stretch $id="P" /></div>
  ) : locked ? (
    <div key="rowb" style={{ display: 'flex', gap: 8 }} $id="Q">{half(<Button theme={theme} variant="secondary" size={44} label="Unlock webhook" stretch $id="R" />, 'u')}{half(liveBtn, 'l')}</div>
  ) : d.signal ? (
    <div key="rowb" style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="S">
      <div layer-name="Signal start hint" style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: 12, background: c.pressed, border: '1px solid ' + c.line }} $id="T">
        <Icon name="circle-question-mark" size={16} color={c.info} $id="U" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }} $id="V">
          {s14('Starts on its first signal', c.text, 'h1')}
          {s12('A signal strategy has no start. Send a long_entry or short_entry to its webhook.', c.text2, 'h2')}
        </div>
      </div>
      <div style={{ display: 'flex' }} $id="W">{liveBtn}</div>
    </div>
  ) : (
    <div key="rowb" style={{ display: 'flex', gap: 8 }} $id="X">{half(<Button theme={theme} variant="primary" size={44} label="Start run" stretch $id="Y" />, 's')}{half(liveBtn, 'l')}</div>
  );
  const header = phone ? (
    <div layer-name="Header band" style={{ position: 'relative', zIndex: state === 'editdisabled' ? 7 : 0, display: 'flex', flexDirection: 'column', gap: 8, padding: 12, borderBottom: hair, background: c.surface }} $id="Z">
      {s12(d.universe, c.text2, 'uni')}
      <div style={{ fontFamily: SANS, fontSize: 18, lineHeight: '24px', fontWeight: 600, color: c.text }} $id="aa">{d.title}</div>
      {tags}
      {meta}
      <div layer-name="Actions" style={{ display: 'flex', gap: 8, paddingTop: 4 }} $id="ab">
        {half(<Button theme={theme} variant="danger" size={44} label="KILL SWITCH" stretch $id="ac" />, 'k')}
        <div style={{ position: 'relative', display: 'flex', zIndex: 8 }} $id="ad">
          <Button theme={theme} variant="secondary" size={44} label="More" state={state === 'editdisabled' ? 'pressed' : 'default'} $id="ae" />
          {state === 'editdisabled' && moreMenu}
        </div>
      </div>
      {rowB}
    </div>
  ) : (
    <div layer-name="Header band" style={{ position: 'relative', zIndex: tipUp ? 7 : 0, display: 'flex', flexDirection: 'column', gap: 8, padding: 12, borderBottom: hair, background: c.surface }} $id="af">
      {s12(d.universe, c.text2, 'uni')}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }} $id="ag">
        <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: '32px', fontWeight: 600, color: c.text, minWidth: 0, paddingTop: 2 }} $id="ah">{d.title}</div>
        {tabletActions}
      </div>
      {tags}
      {meta}
    </div>
  );

  // ---- Tabs ----
  // Phone: the tab list wraps, as the source's flex-wrap TabsList does: two rows of library Tabs at 44, five then four.
  // Only the row holding the current tab draws the underline; the strip's own hairline closes both rows. Nothing scrolls sideways.
  const ROWS = [TABS.slice(0, 5), TABS.slice(5)];
  const tabsBar = phone ? (
    <div layer-name="Tab strip" style={{ display: 'flex', flexDirection: 'column', padding: '0 12px', borderBottom: hair, background: c.surface }} $id="ai">
      {ROWS.map((row, r) => (
        <div key={'row' + r} layer-name="Tab row" style={{ display: 'flex' }} $id="aj">
          <Tabs theme={theme} items={row.map((t) => ({ label: t }))} current={row.indexOf(TABS[tab])} size={44} hairline={false} />
        </div>
      ))}
    </div>
  ) : (
    <div layer-name="Tabs" style={{ display: 'flex', flexDirection: 'column', background: c.surface }} $id="al"><Tabs theme={theme} items={TABS.map((t) => ({ label: t }))} current={tab} size={40} $id="am" /></div>
  );

  // ---- Live ----
  const PN = PNL[strategy];
  const sd = run ? (state === 'rejected' ? PN.rej : PN.run) : PN.stop;
  const pill = state === 'error' ? <StatusPill theme={theme} label="error" tone="failed" $id="an" /> : state === 'polling' ? <StatusPill theme={theme} label="polling" tone="unknown" $id="ao" /> : run ? <StatusPill theme={theme} label="live" tone="working" $id="ap" /> : <StatusPill theme={theme} label="idle" tone="off" $id="aq" />;
  const pnlNotes = (
    <>
      {state === 'polling' && s12('Socket unavailable, so the checkpoint is being read every 5s instead. The numbers are current, just slower.', c.text2, 'poll')}
      {state === 'error' && s12('Could not subscribe to this strategy. The figures below may be stale.', c.loss, 'err')}
    </>
  );
  const subRow = (k, v) => (
    <div key={k} style={{ display: 'flex', alignItems: 'baseline', gap: 6 }} $id="ar">
      {s12(k, c.text2, 'k')}
      <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: k === sd.at ? c.text : signCol(v), whiteSpace: 'nowrap' }} $id="as">{v}</div>
    </div>
  );
  const pnlPanel = (
    <StratPanel theme={theme} device={device} title="Live P&L" meta={run ? 'Realized + Unrealized = Total, streamed from the engine while the run is active.' : 'Last run: realized P&L from the most recent run; resets on the next Start.'} actions={pill} $id="at">
      {phone ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12 }} $id="au">
          {pnlNotes}
          <div layer-name="Total" style={{ display: 'flex', flexDirection: 'column', gap: 4 }} $id="av">{lab('Total P&L')}<SignedValue theme={theme} value={sd.t} size={30} weight={500} $id="aw" /></div>
          <div layer-name="Split" style={{ display: 'flex', gap: 12 }} $id="ax">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }} $id="ay">{lab('Realized')}<SignedValue theme={theme} value={sd.r} size={18} $id="az" /></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }} $id="aA">{lab('Unrealized')}<SignedValue theme={theme} value={sd.u} size={18} $id="aB" /></div>
          </div>
          <div layer-name="Peak row" style={{ display: 'flex', flexDirection: 'column', gap: 4 }} $id="aC">{subRow('Peak:', sd.peak)}{subRow('Trough:', sd.trough)}{subRow(sd.at, sd.when)}</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column' }} $id="aD">
          {(state === 'polling' || state === 'error') && <div style={{ display: 'flex', flexDirection: 'column', padding: '12px 12px 0' }} $id="aE">{pnlNotes}</div>}
          <StatStrip theme={theme} size="xl" padding={12} divide="none" items={[{ label: 'Realized', value: sd.r }, { label: 'Unrealized', value: sd.u }, { label: 'Total P&L', value: sd.t }]} $id="aF" />
          <div layer-name="Peak row" style={{ display: 'flex', gap: 24, flexWrap: 'wrap', padding: '0 12px 12px' }} $id="aG">{subRow('Peak:', sd.peak)}{subRow('Trough:', sd.trough)}{subRow(sd.at, sd.when)}</div>
        </div>
      )}
    </StratPanel>
  );
  const legs = LEGS[strategy].map((l, i) => {
    const rejected = state === 'rejected' && l.n === '2';
    const live = run && !rejected;
    return {
      ...l,
      entry: live ? l.entry : '--', ltp: live ? l.ltp : '--', mtm: live ? l.mtm : '--', sl: live ? l.sl : '--', tgt: live ? l.tgt : '--',
      trailSl: live && l.trailSl, tr: live ? l.tr : rejected ? null : l.stopTr,
      st: rejected ? ['rejected', 'failed'] : run ? ['open', 'working'] : ['closed', 'done'],
      canClose: live,
      reason: rejected ? 'Leg is not open' : !run ? 'Strategy not running' : '',
      tip: rejected ? 'Leg is not open' : state === 'stopped' && i === 0 ? 'Strategy not running' : '',
    };
  });
  const posTone = (p) => (p === 'B' ? 'buy' : p === 'S' ? 'sell' : 'neutral');
  const legsBody = phone ? recList(legs.map((l) => rec(l.n,
    <>{m12('#' + l.n, c.text3, 'n')}{sym(l.sym)}<Tag theme={theme} label={l.pos} tone={posTone(l.pos)} variant="soft" $id="aH" /></>,
    <SignedValue theme={theme} value={l.mtm} size={14} weight={500} $id="aI" />,
    [
      m12('Qty ' + l.qty + ' · Entry ' + l.entry + ' · LTP ' + l.ltp, c.text2, 'a'),
      m12('Eff. SL ' + l.sl + (l.trailSl ? ' (trail)' : '') + ' · Eff. Tgt ' + l.tgt, c.text2, 'b'),
      m12('Trail ' + (l.tr ? l.tr[0] + ' · ' + l.tr[1] : '--'), c.text2, 'c'),
      <div key="d" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 4 }} $id="aJ">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }} $id="aK"><StatusPill theme={theme} label={l.st[0]} tone={l.st[1]} $id="aL" />{l.reason && s12(l.reason, c.text3, 'r')}</div>
        <Button theme={theme} variant="secondary" size={44} label="Close leg" state={l.canClose ? 'default' : 'disabled'} $id="aM" />
      </div>,
    ]))) : (
    <StratTable theme={theme} rowH={52} columns={[
      { label: '#', w: 32, kind: 'mono' }, { label: 'Symbol', kind: 'sym' }, { label: 'Pos', w: 56 }, { label: 'Qty', w: 48, r: true },
      { label: 'Entry', label2: 'LTP', w: 80, r: true }, { label: 'MTM', w: 88, r: true }, { label: 'Eff. SL', label2: 'Eff. Tgt', w: 112, r: true },
      { label: 'Trail', w: 160, kind: 'mono', wrap: true }, { label: 'State', w: 88 }, { label: 'Actions', w: 112, r: true },
    ]} rows={legs.map((l) => [
      l.n, l.sym, { tag: l.pos, tone: posTone(l.pos) }, l.qty, { two: [l.entry, { v: l.ltp, tone: 'text2' }] }, { v: l.mtm, tone: 'auto' },
      { two: [{ v: l.sl, after: l.trailSl ? '(trail)' : '' }, { v: l.tgt, tone: 'text2' }] },
      l.tr ? { two: [l.tr[0], l.tr[1]] } : '--', { pill: l.st[0], tone: l.st[1] }, { btn: 'Close leg', disabled: !l.canClose, tip: l.tip },
    ])} $id="aN" />
  );
  const liveTab = () => (
    <div layer-name="Live tab" style={{ display: 'flex', flexDirection: 'column' }} $id="aO">
      {pnlPanel}
      <StratPanel theme={theme} device={device} title="Legs" meta={run ? 'Active run: LTP, MTM and effective SL from the engine.' : 'Run inactive: start the strategy to see live state here.'} $id="aP">{legsBody}</StratPanel>
    </div>
  );

  // ---- Setup ----
  const kv = strategy === 'nifty' ? [
    { label: 'Name', value: 'NIFTY iron condor', mono: false }, { label: 'Kind', value: 'batch' }, { label: 'Universe', value: 'Weekly & Monthly Expiries', mono: false },
    { label: 'Underlying', value: 'NIFTY (NSE_INDEX)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:35' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Price type', value: 'MARKET' }, { label: 'Daily loss limit', value: '₹5,000.00' },
  ] : [
    { label: 'Name', value: 'RELIANCE trend', mono: false }, { label: 'Kind', value: 'signal' }, { label: 'Universe', value: 'Stocks: Cash / F&O', mono: false },
    { label: 'Underlying', value: 'RELIANCE (NSE)' }, { label: 'Type', value: 'intraday' }, { label: 'Entry time', value: '09:20' }, { label: 'Exit time', value: '15:15' },
    { label: 'Product', value: 'MIS' }, { label: 'Price type', value: 'MARKET' }, { label: 'Daily loss limit', value: 'off' },
  ];
  const schedKv = [
    { label: 'Enabled', value: 'yes', mono: false }, { label: 'Days', value: 'MON, TUE, WED, THU, FRI' }, { label: 'Start time (IST)', value: '09:35' },
    { label: 'Auto-stop time (IST)', value: '15:15' }, { label: 'Default mode', value: 'sandbox' },
  ];
  const setupLegs = strategy === 'nifty' ? (phone ? recList([['1', 'S', 'CE', 'OTM6'], ['2', 'B', 'CE', 'OTM10'], ['3', 'S', 'PE', 'OTM6'], ['4', 'B', 'PE', 'OTM10']].map((r) => rec(r[0],
    <>{m12('#' + r[0], c.text3, 'n')}{sym('NIFTY')}<Tag theme={theme} label={r[1]} tone={posTone(r[1])} variant="soft" $id="aQ" /></>, null,
    [m12('options · 1 lots · monthly · ' + r[2] + ' · ATM (' + r[3] + ')', c.text2, 'a')]))) : (
    <StratTable theme={theme} rowH={44} columns={[
      { label: '#', w: 40, kind: 'mono' }, { label: 'Segment', w: 104 }, { label: 'Instrument', kind: 'mono' }, { label: 'Pos', w: 64 },
      { label: 'Qty', w: 88, r: true }, { label: 'Expiry', w: 120, kind: 'mono' }, { label: 'Type', w: 72 }, { label: 'Strike', w: 136, kind: 'mono' },
    ]} rows={[['1', 'S', 'CE', 'OTM6'], ['2', 'B', 'CE', 'OTM10'], ['3', 'S', 'PE', 'OTM6'], ['4', 'B', 'PE', 'OTM10']].map((r) => [r[0], 'options', 'NIFTY', { tag: r[1], tone: posTone(r[1]) }, '1 lots', 'monthly', r[2], 'ATM (' + r[3] + ')'])} $id="aR" />
  )) : (phone ? recList([rec('1', <>{m12('#1', c.text3, 'n')}{sym('RELIANCE')}<Tag theme={theme} label="both" tone="neutral" variant="outline" $id="aS" /></>, null, [m12('NSE · cash · 250 shares · Expiry --', c.text2, 'a')])]) : (
    <StratTable theme={theme} rowH={44} columns={[
      { label: '#', w: 40, kind: 'mono' }, { label: 'Symbol', kind: 'sym' }, { label: 'Exchange', w: 104, kind: 'mono' }, { label: 'Segment', w: 104 },
      { label: 'Side', w: 80 }, { label: 'Qty', w: 112, r: true }, { label: 'Expiry', w: 104 },
    ]} rows={[['1', 'RELIANCE', 'NSE', 'cash', { tag: 'both', tone: 'neutral', variant: 'outline' }, '250 shares', '--']]} $id="aT" />
  ));
  const setupPanel = (
    <StratPanel theme={theme} device={device} title="Strategy setup" padding={12} divide={phone ? 'bottom' : 'both'} actions={<Button theme={theme} variant="secondary" size={z} label="Edit" state={run ? 'disabled' : 'default'} $id="aV" />} $id="aU">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="aW">
        {s12('Full configuration as last saved. Edit when stopped.')}
        <KeyValueList theme={theme} density={36} columns={phone ? 1 : 2} items={kv} $id="aX" />
      </div>
    </StratPanel>
  );
  const schedPanel = <StratPanel theme={theme} device={device} title="Scheduler" padding={12} $id="aY"><KeyValueList theme={theme} density={36} items={schedKv} $id="aZ" /></StratPanel>;
  const setupTab = () => (
    <div layer-name="Setup tab" style={{ display: 'flex', flexDirection: 'column' }} $id="ba">
      {phone ? setupPanel : (
        <div style={{ display: 'flex', alignItems: 'stretch' }} $id="bb">
          <div style={{ display: 'flex', flex: 1, minWidth: 0 }} $id="bc">{setupPanel}</div>
          <div style={{ display: 'flex', width: 360, flexShrink: 0 }} $id="bd">{schedPanel}</div>
        </div>
      )}
      {phone && schedPanel}
      <StratPanel theme={theme} device={device} title="Legs" meta={strategy === 'nifty' ? '4 legs configured.' : '1 leg configured.'} $id="be">{setupLegs}</StratPanel>
    </div>
  );

  // ---- Positions ----
  const down = state === 'brokerdown';
  const source = down ? 'local/unreconciled' : 'broker';
  const posNote = (
    <div key="note" style={{ fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="bf">{down ? "The broker did not answer, so these are net positions derived from this strategy's filled orders. " : 'Broker quantities are overlaid on every attributable unresolved owner across all runs. Rows marked local/unreconciled were omitted by the broker book or cannot be divided safely; broker/shared is the undivided contract aggregate. '}Run <span style={{ fontFamily: MONO }} $id="bg">#42</span>.</div>
  );
  const posStats = <StatStrip theme={theme} size="md" padding={12} divide="none" items={[{ label: 'Realized (this run)', value: '--' }, { label: 'Unrealized', value: '+547.50' }, { label: 'Run total', value: '+547.50' }]} $id="bh" />;
  const cum = <Stat theme={theme} label="Cumulative realized" value="-75.00" caption="Lifetime across all runs" size="md" $id="bi" />;
  const positionsTab = () => (
    <StratPanel theme={theme} device={device} title="Strategy positions" $id="bj">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="bk">
        <div style={{ display: 'flex', flexDirection: 'column', padding: 12, borderBottom: hair }} $id="bl">{posNote}</div>
        {phone ? (
          <div style={{ display: 'flex', flexDirection: 'column', borderBottom: hair }} $id="bm">
            {posStats}
            <div style={{ display: 'flex', padding: 12, borderTop: hair }} $id="bn">{cum}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'stretch', borderBottom: hair }} $id="bo">
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }} $id="bp">{posStats}</div>
            <div style={{ display: 'flex', width: 240, flexShrink: 0, padding: 12, boxSizing: 'border-box', borderLeft: hair }} $id="bq">{cum}</div>
          </div>
        )}
        {phone ? recList(SYM4.map((s, i) => rec(s,
          <>{sym(s)}<Tag theme={theme} label={i % 2 ? 'long' : 'short'} tone={i % 2 ? 'buy' : 'sell'} variant="soft" $id="br" /></>,
          <SignedValue theme={theme} value={UNR4[i]} size={14} weight={500} $id="bs" />,
          [
            m12('NFO · MIS · Net ' + (i % 2 ? '75' : '-75') + ' · Avg ' + PX42[i] + ' · LTP ' + LTP4[i], c.text2, 'a'),
            <div key="b" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }} $id="bt"><Tag theme={theme} label={source} tone="neutral" variant="outline" $id="bu" />{s12('Realized (lifetime)', c.text3, 'l')}{m12('0.00', c.text2, 'v')}</div>,
          ]))) : (
          <StratTable theme={theme} rowH={48} columns={[
            { label: 'Symbol', label2: 'Exchange · Product', kind: 'sym' }, { label: 'Source', w: 152 }, { label: 'Side', w: 72 }, { label: 'Net Qty', w: 80, r: true },
            { label: 'Avg Entry', label2: 'LTP', w: 96, r: true }, { label: 'Unrealized', w: 112, r: true }, { label: 'Realized', label2: '(lifetime)', w: 112, r: true },
          ]} rows={SYM4.map((s, i) => [{ two: [s, 'NFO · MIS'] }, { tag: source, tone: 'neutral', variant: 'outline' }, { tag: i % 2 ? 'long' : 'short', tone: i % 2 ? 'buy' : 'sell' }, i % 2 ? '75' : '-75', { two: [PX42[i], { v: LTP4[i], tone: 'text2' }] }, { v: UNR4[i], tone: 'auto' }, '0.00'])} $id="bv" />
        )}
      </div>
    </StratPanel>
  );

  // ---- Orders and trades ----
  const note = (tone, text, k) => <div key={k} style={{ display: 'flex', flexDirection: 'column', padding: 12, borderBottom: hair }} $id="bw"><InlineAlert theme={theme} tone={tone} text={text} $id="bx" /></div>;
  const brokerTable = (trades) => phone ? recList(SYM4.map((s, i) => rec(s,
    <>{sym(s)}<Tag theme={theme} label={ACT4[i]} tone={actTone(ACT4[i])} variant="soft" $id="by" /></>,
    trades ? <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: c.text }} $id="bz">{TV42[i]}</div> : <StatusPill theme={theme} label="complete" tone="done" $id="bA" />,
    [
      m12('#42 · Leg ' + (i + 1) + ' · entry · NFO · MIS', c.text2, 'a'),
      m12(trades ? 'Qty 75 · Avg price ' + PX42[i] + ' · Trade value ' + TV42[i] : 'Qty 75 · Price ' + PX42[i] + ' · Trigger 0.00', c.text2, 'b'),
      m12('Order ' + OID42[i] + ' · 2026-12-17 09:35:01', c.text3, 'c'),
      m12('filled / ' + REF4[i] + ' · Matched', c.text3, 'd'),
    ]))) : (
    <StratTable theme={theme} rowH={52} columns={trades ? [
      { label: 'Broker order id', label2: 'Broker time', w: 160, kind: 'mono' }, { label: 'Run · Leg', label2: 'Kind', w: 80, kind: 'mono' }, { label: 'Symbol', label2: 'Exchange · Product', kind: 'sym' },
      { label: 'Action', w: 64 }, { label: 'Qty', w: 48, r: true }, { label: 'Average price', label2: 'Trade value', w: 112, r: true },
      { label: 'Local status/ref', w: 160, kind: 'mono', wrap: true }, { label: 'Reconciliation', label2: 'Local rejection', w: 120 },
    ] : [
      { label: 'Broker order id', label2: 'Broker time', w: 160, kind: 'mono' }, { label: 'Run · Leg', label2: 'Kind', w: 80, kind: 'mono' }, { label: 'Symbol', label2: 'Exchange · Product', kind: 'sym' },
      { label: 'Action', w: 64 }, { label: 'Qty', w: 48, r: true }, { label: 'Price', label2: 'Trigger', w: 72, r: true }, { label: 'Broker status', w: 104 },
      { label: 'Local status/ref', w: 144, kind: 'mono', wrap: true }, { label: 'Reconciliation', label2: 'Local rejection', w: 120 },
    ]} rows={SYM4.map((s, i) => [
      { two: [OID42[i], '2026-12-17 09:35:01'] }, { two: ['#42 · ' + (i + 1), 'entry'] }, { two: [s, 'NFO · MIS'] }, { tag: ACT4[i], tone: actTone(ACT4[i]) }, '75',
      ...(trades ? [{ two: [PX42[i], { v: TV42[i], tone: 'text2' }] }] : [{ two: [PX42[i], '0.00'] }, { pill: 'complete', tone: 'done' }]),
      { two: ['filled /', REF4[i]] }, { two: ['Matched', ''] },
    ])} $id="bB" />
  );
  const withNow = state === 'unavailable' || state === 'ordersempty';
  const auditOrders = [
    ...(withNow ? SYM4.map((s, i) => ['17 Dec 2026, 09:35:01 IST', 'entry', String(i + 1), s, ACT4[i], OID42[i]]) : []),
    ...SYM4.map((s, i) => ['16 Dec 2026, 15:15:03 IST', 'exit_eod', String(i + 1), s, ACT4[i] === 'SELL' ? 'BUY' : 'SELL', OID41X[i]]),
    ...SYM4.map((s, i) => ['16 Dec 2026, 09:35:01 IST', 'entry', String(i + 1), s, ACT4[i], OID41E[i]]),
  ];
  const auditOrderList = phone ? recList(auditOrders.map((r, j) => rec('ao' + j,
    <>{sym(r[3])}<Tag theme={theme} label={r[4]} tone={actTone(r[4])} variant="soft" $id="bC" /></>, <StatusPill theme={theme} label="complete" tone="done" $id="bD" />,
    [m12(r[0], c.text3, 'a'), m12(r[1] + ' · Leg ' + r[2] + ' · Qty 75', c.text2, 'b'), m12('Broker order id ' + r[5], c.text2, 'c')]))) : (
    <StratTable theme={theme} rowH={44} columns={[
      { label: 'Placed', label2: 'Kind', w: 200, kind: 'mono' }, { label: 'Leg', w: 48, kind: 'mono' }, { label: 'Symbol', kind: 'sym' }, { label: 'Action', w: 64 },
      { label: 'Qty', w: 48, r: true }, { label: 'Status', w: 104 }, { label: 'Broker order id', w: 144, kind: 'mono' }, { label: 'Reject reason', w: 128, wrap: true },
    ]} rows={auditOrders.map((r) => [{ two: [r[0], r[1]] }, r[2], r[3], { tag: r[4], tone: actTone(r[4]) }, '75', { pill: 'complete', tone: 'done' }, r[5], ''])} $id="bE" />
  );
  const ordersTab = () => (
    <div layer-name="Orders tab" style={{ display: 'flex', flexDirection: 'column' }} $id="bF">
      {state === 'norun' && note('warning', 'Broker orderbook was not requested because no strategy run is available. Showing recorded strategy audit data, which is not broker confirmation.', 'n1')}
      {state === 'unavailable' && note('warning', 'Broker unavailable: showing recorded strategy audit, which may lag.', 'n2')}
      {state === 'ordersloading' && note('info', 'Loading broker orderbook...', 'n3')}
      {state !== 'norun' && state !== 'unavailable' && state !== 'ordersloading' && (
        <StratPanel theme={theme} device={device} title="Broker-confirmed orders" meta="Broker status, quantity and prices are primary. Strategy context is attached only by an exact, unique broker order id. Run #42." $id="bG">
          {state === 'ordersempty' ? <div style={{ display: 'flex', padding: 12 }} $id="bH"><div style={{ fontFamily: SANS, fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="bI">Broker reports no orders for run <span style={{ fontFamily: MONO }} $id="bJ">#42</span>.</div></div> : brokerTable(false)}
        </StratPanel>
      )}
      {state !== 'norun' && state !== 'ordersloading' && (
        <StratPanel theme={theme} device={device} title="Strategy audit records" meta="Recorded by the strategy engine. These rows are local audit history, not broker confirmation." $id="bK">{auditOrderList}</StratPanel>
      )}
    </div>
  );
  const auditTrades = [
    ...SYM4.map((s, i) => ['16 Dec 2026, 15:15:03 IST', 'exit_eod', s, ACT4[i] === 'SELL' ? 'BUY' : 'SELL', PX41X[i], TV41X[i], OID41X[i]]),
    ...SYM4.map((s, i) => ['16 Dec 2026, 09:35:01 IST', 'entry', s, ACT4[i], PX41E[i], TV41E[i], OID41E[i]]),
  ];
  const tradesTab = () => (
    <div layer-name="Trades tab" style={{ display: 'flex', flexDirection: 'column' }} $id="bL">
      <StratPanel theme={theme} device={device} title="Broker-confirmed trades" meta="Broker fill quantity, average price and trade value are primary. Run #42." $id="bM">{brokerTable(true)}</StratPanel>
      <StratPanel theme={theme} device={device} title="Strategy audit records" meta="Filled rows recorded by the strategy engine. These are local audit history, not broker confirmation." $id="bN">
        {phone ? recList(auditTrades.map((r, j) => rec('at' + j,
          <>{sym(r[2])}<Tag theme={theme} label={r[3]} tone={actTone(r[3])} variant="soft" $id="bO" /></>, <div style={{ fontFamily: MONO, fontSize: 14, lineHeight: '20px', color: c.text }} $id="bP">{r[5]}</div>,
          [m12(r[0] + ' · #41', c.text3, 'a'), m12(r[1] + ' · NFO · Qty 75 · Price ' + r[4], c.text2, 'b'), m12('Order ID ' + r[6], c.text2, 'c')]))) : (
          <StratTable theme={theme} rowH={44} columns={[
            { label: 'Filled', label2: 'Kind', w: 200, kind: 'mono' }, { label: 'Run', w: 56, kind: 'mono' }, { label: 'Symbol', label2: 'Exchange', kind: 'sym' }, { label: 'Action', w: 64 },
            { label: 'Qty', w: 48, r: true }, { label: 'Executed Price', label2: 'Trade Value', w: 128, r: true }, { label: 'Order ID', w: 144, kind: 'mono' },
          ]} rows={auditTrades.map((r) => [{ two: [r[0], r[1]] }, '#41', { two: [r[2], 'NFO'] }, { tag: r[3], tone: actTone(r[3]) }, '75', { two: [r[4], { v: r[5], tone: 'text2' }] }, r[6]])} $id="bQ" />
        )}
      </StratPanel>
    </div>
  );

  // ---- Events ----
  const ev = [
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry BUY 75 NIFTY29DEC2625500PE placed'],
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry SELL 75 NIFTY29DEC2625700PE placed'],
    state === 'rejected'
      ? ['17 Dec 2026, 09:35:01 IST', 'leg_entry_rejected', 'warn', 'Entry rejected on leg 2: Insufficient funds. Required: ₹2418.75, Available: ₹1250.00, Shortage: ₹1168.75']
      : ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry BUY 75 NIFTY29DEC2626500CE placed'],
    ['17 Dec 2026, 09:35:01 IST', 'leg_entry_placed', 'info', 'Entry SELL 75 NIFTY29DEC2626300CE placed'],
    ['17 Dec 2026, 09:35:00 IST', 'run_started', 'info', 'Run started in sandbox mode (scheduler)'],
  ];
  const sevTone = { info: 'neutral', warn: 'warning', critical: 'loss' };
  const eventsTab = () => (
    <StratPanel theme={theme} device={device} title="Audit trail" meta="Every event the strategy module publishes lands here, newest first." $id="bR">
      {phone ? recList(ev.map((e, j) => rec('ev' + j,
        <><Tag theme={theme} label={e[1]} tone="neutral" variant="outline" $id="bS" /><Tag theme={theme} label={e[2]} tone={sevTone[e[2]]} variant="soft" $id="bT" /></>, null,
        [m12(e[0], c.text3, 'a'), s14(e[3], c.text, 'b')]))) : (
        <StratTable theme={theme} rowH={44} columns={[{ label: 'Time', w: 208, kind: 'mono' }, { label: 'Kind', w: 184 }, { label: 'Severity', w: 96 }, { label: 'Message', wrap: true }]}
          rows={ev.map((e) => [e[0], { tag: e[1], tone: 'neutral', variant: 'outline' }, { tag: e[2], tone: sevTone[e[2]] }, e[3]])} $id="bU" />
      )}
    </StratPanel>
  );

  // ---- Risk ----
  const riskKv1 = [{ label: 'Overall SL', value: '₹3,000.00 MTM' }, { label: 'Overall Target', value: '₹2,500.00 MTM' }, { label: 'Trail-SL-to-entry', value: 'off', mono: false }];
  const riskKv2 = [{ label: 'Lock-profit mode', value: 'Lock + Trail (rising floor)', mono: false }, { label: 'If profit reaches', value: '₹1,500.00' }, { label: 'Lock floor', value: '₹750.00' }, { label: 'Trail step', value: '₹250.00' }];
  const perLeg = [['1', 'S · options · CE', '40 pts', '50 pts', '10 pts / 5 pts'], ['2', 'B · options · CE', '--', '--', '-- / --'], ['3', 'S · options · PE', '40 pts', '50 pts', '10 pts / 5 pts'], ['4', 'B · options · PE', '--', '--', '-- / --']];
  const riskTab = () => (
    <div layer-name="Risk tab" style={{ display: 'flex', flexDirection: 'column' }} $id="bV">
      <StratPanel theme={theme} device={device} title="Strategy-level risk" padding={12} $id="bW">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="bX">
          {s12('Overall SL and Overall Target trigger exits from LTP-based MTM. MARKET orders fill at the available bid/ask, so final realized P&L can differ from the trigger value.')}
          <div style={{ display: 'flex', flexDirection: phone ? 'column' : 'row', gap: phone ? 0 : 24 }} $id="bY">
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }} $id="bZ"><KeyValueList theme={theme} density={36} items={riskKv1} $id="ca" /></div>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }} $id="cb"><KeyValueList theme={theme} density={36} items={riskKv2} $id="cc" /></div>
          </div>
        </div>
      </StratPanel>
      <StratPanel theme={theme} device={device} title="Per-leg risk" $id="cd">
        {phone ? recList(perLeg.map((r) => rec(r[0],
          <>{m12('#' + r[0], c.text3, 'n')}{s14(r[1], c.text, 't')}<Tag theme={theme} label="points" tone="neutral" variant="soft" $id="ce" /></>, null,
          [m12('Stop loss ' + r[2] + ' · Target ' + r[3], r[2] === '--' ? c.text3 : c.text2, 'a'), m12('Trail X / Y ' + r[4], r[4] === '-- / --' ? c.text3 : c.text2, 'b')]))) : (
          <StratTable theme={theme} rowH={44} columns={[{ label: '#', w: 56, kind: 'mono' }, { label: 'Type' }, { label: 'Measured in', w: 160 }, { label: 'Stop loss', w: 144, r: true }, { label: 'Target', w: 144, r: true }, { label: 'Trail X / Y', w: 176, r: true }]}
            rows={perLeg.map((r) => [r[0], r[1], { tag: 'points', tone: 'neutral' }, r[2], r[3], r[4]])} $id="cf" />
        )}
      </StratPanel>
    </div>
  );

  // ---- Webhook ----
  const payload = (p) => (
    <div key={p[1]} layer-name="Payload" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0, padding: 12, border: '1px solid ' + c.line }} $id="cg">
      <div style={{ display: 'flex' }} $id="ch"><Tag theme={theme} label={p[0]} tone={p[2]} variant="outline" mono={false} $id="ci" /></div>
      {pre('{"action":"' + p[1] + '","leg_id":1}')}
    </div>
  );
  const P = [['Long entry', 'long_entry', 'buy'], ['Long exit', 'long_exit', 'neutral'], ['Short entry', 'short_entry', 'sell'], ['Short exit', 'short_exit', 'neutral']];
  const webhookTab = () => (
    <StratPanel theme={theme} device={device} title="TradingView webhook" meta="The URL carries a per-strategy secret token. The token is shown once on create or rotate, and stored only as a hash." padding={12} $id="cj">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }} $id="ck">
        <div key="url" style={{ display: 'flex', flexDirection: 'column', gap: 4 }} $id="cl">
          {lab('Webhook URL (token redacted)')}
          <Input theme={theme} size={z} value="https://algo.example.com/strategy/webhook/••••••••••••" mono $id="cm" />
          {s12('Lost the token? Rotate it below; the previous one stops working immediately.')}
        </div>
        {d.signal ? (
          <div key="payloads" style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="cn">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }} $id="co">
              {lab('TradingView alert payloads (one per signal action)')}
              <div style={{ fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="cp">Each TradingView alert sends one of the four payloads below. Mismatched signals (a <span style={{ fontFamily: MONO }} $id="cq">long_exit</span> on a flat leg) are no-ops, so a repeated alert is safe.</div>
            </div>
            {phone ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="cr">{P.map(payload)}</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="cs">
                <div key="r1" style={{ display: 'flex', gap: 8 }} $id="ct">{payload(P[0])}{payload(P[1])}</div>
                <div key="r2" style={{ display: 'flex', gap: 8 }} $id="cu">{payload(P[2])}{payload(P[3])}</div>
              </div>
            )}
          </div>
        ) : (
          <div key="body" style={{ display: 'flex', flexDirection: 'column', gap: 4 }} $id="cv">
            {lab('TradingView alert message body')}
            {pre('{"action":"start","mode":"sandbox"}')}
            <div style={{ fontFamily: SANS, fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="cw">Send <span style={{ fontFamily: MONO }} $id="cx">{'{"action":"stop"}'}</span> to square off and finalize the run.</div>
          </div>
        )}
        {locked && <InlineAlert key="lock" theme={theme} tone="loss" text="The webhook is locked. Every inbound signal is refused and audited until it is unlocked from the header." $id="cy" />}
        <div key="rotate" style={{ display: 'flex' }} $id="cz"><Button theme={theme} variant="secondary" size={z} label="Rotate token" stretch={phone} $id="cA" /></div>
      </div>
    </StratPanel>
  );

  // ---- History ----
  const cap = (s) => <div key={'cap' + s} style={{ ...micro, padding: '12px 12px 0' }} $id="cB">{s}</div>;
  const groups = [
    ['', [{ label: 'Trades', value: '3', tone: 'text' }, { label: 'Win rate', value: '66.7%', tone: 'text' }, { label: 'Wins / Losses', value: '2 / 1', tone: 'text' }, { label: 'Total P&L', value: '-75.00' }, { label: 'Avg P&L / run', value: '-25.00' }]],
    ['Winner / loser profile', [{ label: 'Avg win', value: '+1,087.50' }, { label: 'Avg loss', value: '-2,250.00' }, { label: 'Reward / Risk', value: '0.48', tone: 'text' }, { label: 'Profit factor', value: '0.97', tone: 'text' }, { label: 'Best / Worst', value: '+1,312.50 / -2,250.00', tone: 'text' }]],
    ['Risk & behaviour', [{ label: 'Max drawdown', value: '-2,250.00' }, { label: 'Worst losing streak', value: '1 loss', tone: 'text' }, { label: 'Best winning streak', value: '1 win', tone: 'text' }, { label: 'Avg trade duration', value: '3.6h', tone: 'text' }, { label: 'Gross win / loss', value: '+2,175.00 / -2,250.00', tone: 'text' }]],
  ];
  const chip = (k, pnl) => (
    <div key={k} layer-name="Exit reason" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', border: '1px solid ' + c.line, borderRadius: 6 }} $id="cC">
      <Tag theme={theme} label={k} tone="neutral" variant="outline" $id="cD" />
      {s12('4 (133%)', c.text2, 'n')}
      <div style={{ fontFamily: MONO, fontSize: 12, lineHeight: '16px', color: signCol(pnl) }} $id="cE">{pnl}</div>
    </div>
  );
  const modeCard = (live) => (
    <div key={live ? 'live' : 'sandbox'} layer-name={live ? 'Live mode' : 'Sandbox mode'} style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0, padding: 12, border: '1px solid ' + c.line }} $id="cF">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} $id="cG">
        <Tag theme={theme} label={live ? 'LIVE' : 'SANDBOX'} tone={live ? 'warning' : 'neutral'} variant="soft" $id="cH" />
        {s12(live ? '0 trades · 0 legs' : '3 trades · 12 legs', c.text2, 'n')}
      </div>
      <KeyValueList theme={theme} density={32} items={[{ label: 'Net P&L', value: live ? '--' : '-75.00', tone: 'auto' }, { label: 'Win rate', value: live ? '--' : '66.7%' }, { label: 'Wins / Total', value: live ? '0 / 0' : '2 / 3' }]} $id="cI" />
    </div>
  );
  const legRows = [];
  HIST.forEach((h) => h[4].forEach((p, i) => legRows.push([h[0], SYM4[i], i % 2 ? 'long' : 'short', h[1], p[0], h[2], p[1], h[3], p[2]])));
  const historyTab = () => state === 'historyempty' ? (
    <StratPanel theme={theme} device={device} title="Strategy performance" $id="cJ">
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 280 }} $id="cK"><EmptyState theme={theme} icon="chart-no-axes-column" title="No history yet." helper="Each completed entry+exit will appear here as one trade row." action="" $id="cL" /></div>
    </StratPanel>
  ) : (
    <div layer-name="History tab" style={{ display: 'flex', flexDirection: 'column' }} $id="cM">
      <StratPanel theme={theme} device={device} title="Strategy performance" meta="Aggregated across every closed trade: all runs, all days, both modes." actions={phone ? undefined : <Segmented theme={theme} options={['All (12)', 'Live (0)', 'Sandbox (12)']} selected={0} mono={false} size={36} $id="cO" />} $id="cN">
        <div style={{ display: 'flex', flexDirection: 'column' }} $id="cP">
          {phone && <div key="seg" style={{ display: 'flex', flexDirection: 'column', padding: 12, borderBottom: hair }} $id="cQ"><Segmented theme={theme} options={['All (12)', 'Live (0)', 'Sandbox (12)']} selected={0} mono={false} stretch size={44} $id="cR" /></div>}
          {groups.map((g) => (
            <div key={g[0] || 'top'} layer-name={g[0] || 'Totals'} style={{ display: 'flex', flexDirection: 'column', borderBottom: hair }} $id="cS">
              {g[0] && cap(g[0])}
              {phone ? (
                <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 12px' }} $id="cT"><KeyValueList theme={theme} density={32} items={g[1].map((x) => ({ label: x.label, value: x.value, tone: x.tone === 'text' ? 'neutral' : 'auto' }))} $id="cU" /></div>
              ) : (
                <>
                  <StatStrip key="a" theme={theme} size="md" padding={12} divide="none" items={g[1].slice(0, 3)} $id="cV" />
                  <StatStrip key="b" theme={theme} size="md" padding={12} divide="none" items={g[1].slice(3)} $id="cW" />
                </>
              )}
            </div>
          ))}
          {cap('Exit reasons')}
          <div layer-name="Exit reasons" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 12 }} $id="cX">{chip('exit_eod', '+1,312.50')}{chip('exit_overall_sl', '-2,250.00')}{chip('exit_overall_target', '+862.50')}</div>
        </div>
      </StratPanel>
      <StratPanel theme={theme} device={device} title="By mode" meta="Sandbox trades used no real money; live trades did. Win rate counts a multi-leg basket as one trade attempt." padding={12} $id="cY">
        <div style={{ display: 'flex', flexDirection: phone ? 'column' : 'row', gap: 12 }} $id="cZ">{modeCard(true)}{modeCard(false)}</div>
      </StratPanel>
      <StratPanel theme={theme} device={device} title="Trade summary (per run)" meta="One row per run (= one trade attempt). Net P&L is the sum of every leg's round-trip in that run." $id="da">
        {phone ? recList(RUNS.map((r) => rec(r[0],
          <>{m12(r[0], c.text, 'n')}<Tag theme={theme} label="sandbox" tone="neutral" variant="soft" $id="db" /></>, <SignedValue theme={theme} value={r[6]} size={14} weight={500} $id="dc" />,
          [m12(r[1] + ' legs · ' + r[4] + ' · ' + r[5], c.text2, 'a'), m12(r[2] + ' → ' + r[3].split(', ')[1], c.text3, 'b')]))) : (
          <StratTable theme={theme} rowH={44} columns={[
            { label: 'Run', label2: 'Mode', w: 80, kind: 'mono' }, { label: 'Legs', w: 56, r: true }, { label: 'Entry (first leg)', label2: 'Exit (last leg)', w: 216, kind: 'mono' },
            { label: 'Duration', w: 88, kind: 'mono' }, { label: 'Exit kinds' }, { label: 'Net P&L', w: 120, r: true },
          ]} rows={RUNS.map((r) => [{ two: [r[0], 'sandbox'] }, r[1], { two: [r[2], r[3]] }, r[4], { tag: r[5], tone: 'neutral', variant: 'outline' }, { v: r[6], tone: 'auto' }])} $id="dd" />
        )}
      </StratPanel>
      <StratPanel theme={theme} device={device} title="Leg detail" meta="One row per leg round-trip, FIFO-matched within each leg. Useful for diagnosing which leg of a basket carried the run's P&L." $id="de">
        {phone ? recList(legRows.map((r, j) => rec('lg' + j,
          <>{m12(r[0], c.text3, 'n')}{sym(r[1])}<Tag theme={theme} label={r[2]} tone={r[2] === 'long' ? 'buy' : 'sell'} variant="soft" $id="df" /></>, <SignedValue theme={theme} value={r[8]} size={14} weight={500} $id="dg" />,
          [m12('Qty 75 · Entry ' + r[4] + ' → Exit ' + r[6] + ' · ' + r[7], c.text2, 'a')]))) : (
          <StratTable theme={theme} rowH={44} columns={[
            { label: 'Run', label2: 'Mode', w: 80, kind: 'mono' }, { label: 'Symbol', label2: 'Exchange', kind: 'sym' }, { label: 'Side', w: 64 }, { label: 'Qty', w: 48, r: true },
            { label: 'Entry time', label2: 'Exit time', w: 216, kind: 'mono' }, { label: 'Entry', label2: 'Exit', w: 80, r: true }, { label: 'Exit kind', w: 176 }, { label: 'P&L', w: 104, r: true },
          ]} rows={legRows.map((r) => [{ two: [r[0], 'sandbox'] }, { two: [r[1], 'NFO'] }, { tag: r[2], tone: r[2] === 'long' ? 'buy' : 'sell' }, '75', { two: [r[3], r[5]] }, { two: [r[4], r[6]] }, { tag: r[7], tone: 'neutral', variant: 'outline' }, { v: r[8], tone: 'auto' }])} $id="dh" />
        )}
      </StratPanel>
      <StratPanel theme={theme} device={device} title="Run history" meta="Every Start spawns a run row; each row aggregates the leg trades above into a single finalised P&L." $id="di">
        {phone ? recList(RUNH.map((r) => rec('rh' + r[0],
          <>{m12('Run ' + r[0], c.text, 'n')}<Tag theme={theme} label="sandbox" tone="neutral" variant="soft" $id="dj" /></>, <SignedValue theme={theme} value={r[5]} size={14} weight={500} $id="dk" />,
          [m12('Started ' + r[1], c.text2, 'a'), m12('Stopped ' + r[2] + ' · ' + (r[3] || '--') + ' · ' + r[4], c.text2, 'b')]))) : (
          <StratTable theme={theme} rowH={44} columns={[
            { label: 'Run #', label2: 'Mode', w: 80, kind: 'mono' }, { label: 'Started', label2: 'Stopped', w: 216, kind: 'mono' }, { label: 'Reason', w: 168 }, { label: 'Trigger', w: 112 }, { label: 'P&L', r: true },
          ]} rows={RUNH.map((r) => [{ two: [r[0], 'sandbox'] }, { two: [r[1], r[2]] }, r[3] ? { tag: r[3], tone: 'neutral', variant: 'outline' } : '--', r[4], { v: r[5], tone: 'auto' }])} $id="dl" />
        )}
      </StratPanel>
    </div>
  );

  // ---- Page states, dialogs and toasts ----
  const pageBody = state === 'loading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 48 }} $id="dm"><Spinner theme={theme} size={16} color={c.text2} $id="dn" />{s14('Loading…')}</div>
  ) : (
    <div style={{ display: 'flex', padding: phone ? 24 : 48 }} $id="do"><ErrorState theme={theme} message={state === 'invalid' ? 'Invalid strategy id.' : 'Failed to load strategy.'} detail="" action="" $id="dp" /></div>
  );
  const bodies = [liveTab, setupTab, positionsTab, ordersTab, tradesTab, eventsTab, riskTab, webhookTab, historyTab];
  const page = (
    <div layer-name="Strategy detail page" style={{ display: 'flex', flexDirection: 'column' }} $id="dq">
      {pageState ? pageBody : header}
      {!pageState && tabsBar}
      {!pageState && (bodies[tab] || liveTab)()}
    </div>
  );
  const startBody = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="dr">
      {s14('Live mode places real broker orders. Sandbox mode places no broker orders.')}
      <div layer-name="Mode picker" style={{ display: 'flex', height: z, boxSizing: 'border-box', border: '1px solid ' + c.line, borderRadius: 6, overflow: 'hidden' }} $id="ds">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, background: c.raised, fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }} $id="dt">SANDBOX</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, borderLeft: '1px solid ' + c.line, fontFamily: SANS, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: liveOn ? c.text2 : c.text3, opacity: liveOn ? 1 : 0.6 }} $id="du">LIVE</div>
      </div>
      {!liveOn && s12('Enable live mode on the strategy first', c.text3, 'why')}
    </div>
  );
  const DLG = {
    start: { title: 'Start run: pick mode', body: startBody, foot: [['Cancel', 'secondary'], ['Start sandbox', 'primary']] },
    kill: { title: 'Activate kill switch?', body: 'Immediately locks the webhook so external TradingView signals are refused, then requests MARKET exits for open positions. The run is finalised only after broker fills confirm the strategy is flat; pending or refused exits remain visible and retryable.', foot: [['Cancel', 'secondary'], ['KILL', 'danger']] },
    enable: { title: 'Enable LIVE mode?', body: 'Live mode places real broker orders with real margin. Once enabled, any scheduled, webhook or manual start with mode=live will reach your broker. This is recorded in the audit trail.', foot: [['Cancel', 'secondary'], ['Enable LIVE', 'danger']] },
    stop: { title: 'Stop and close all positions?', body: 'Requests MARKET exits for every open leg. The run is finalised only after broker fills confirm the strategy is flat; until then the stop remains pending and retryable.', foot: [['Cancel', 'secondary'], ['Stop & close positions', 'danger']] },
    delete: { title: 'Delete this strategy?', body: 'Permanently removes the strategy and its audit trail.', foot: [['Cancel', 'secondary'], ['Delete', 'danger']] },
    token: { title: 'New webhook token: copy now', body: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="dv">
        {s14('The previous token stops working immediately. This one is shown once.')}
        {s12('New webhook URL', c.text3, 'u')}
        <Input theme={theme} size={z} value="https://algo.example.com/strategy/webhook/oaws_sample-token-for-design-only-00000000000000" mono $id="dw" />
      </div>
    ), foot: [['Copy', 'secondary'], ['Done', 'primary']] },
  };
  const dlg = DLG[state];
  const dialog = dlg ? (
    <Dialog theme={theme} title={dlg.title} width={phone ? 358 : state === 'token' ? 672 : 400} closable={false} footer={
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', width: '100%' }} $id="dy">{dlg.foot.map((b) => <div key={b[0]} style={{ display: 'flex', flex: phone ? 1 : 'none' }} $id="dz"><Button theme={theme} variant={b[1]} size={z} label={b[0]} stretch={phone} $id="dA" /></div>)}</div>
    } $id="dx">
      {typeof dlg.body === 'string' ? s14(dlg.body) : dlg.body}
    </Dialog>
  ) : null;
  const toasts = (
    <>
      <Toast theme={theme} kind="success" title="Run started: 4 legs placed" $id="dB" />
      <Toast theme={theme} kind="success" title="Stop requested: exit orders are pending" shadow={false} $id="dC" />
      <Toast theme={theme} kind="warning" title="Webhook locked; exit fills pending" shadow={false} $id="dD" />
      <Toast theme={theme} kind="warning" title="Run started, but broker acknowledgement is pending. Check Events and Orders before relying on RMS." shadow={false} $id="dE" />
    </>
  );
  const isDlg = DIALOGS.includes(state);

  return (
    <StratFrame theme={theme} device={device} title={pageState ? 'Strategy' : d.title} breadcrumb="Strategies" fixed={isDlg} overlayMode={isDlg ? 'dialog' : state === 'toasts' ? 'toast' : 'none'} fold={fold} overlay={isDlg ? dialog : state === 'toasts' ? toasts : undefined} $id="dF">
      {page}
    </StratFrame>
  );
}
