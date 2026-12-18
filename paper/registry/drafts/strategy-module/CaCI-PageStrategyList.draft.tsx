import AppShell from 'paper:components/Ca39';
import PageHeader from 'paper:components/Ca2S';
import SectionPanel from 'paper:components/Ca29';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
import StatusPill from 'paper:components/CaV';
import SignedValue from 'paper:components/Ca1W';
import Dialog from 'paper:components/Ca15';
import EmptyState from 'paper:components/Ca17';
import InlineAlert from 'paper:components/Ca14';
import Skeleton from 'paper:components/Ca10';
import Tooltip from 'paper:components/Ca12';
import StrategyListSmall from 'paper:components/CaDR';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', loss: 'var(--color-dark-loss)', scrim: 'rgba(0, 0, 0, 0.6)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', loss: 'var(--color-light-loss)', scrim: 'rgba(15, 15, 15, 0.5)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', loss: 'var(--color-analyzer-loss)', scrim: 'rgba(0, 12, 18, 0.62)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', rule: 'dashed' },
};

const COLS = [
  { label: 'Name', w: 0, align: 'left' },
  { label: 'Status', w: 88, align: 'left' },
  { label: 'Mode', w: 112, align: 'left' },
  { label: 'Underlying', w: 88, align: 'left' },
  { label: 'Type', w: 88, align: 'left' },
  { label: 'Realized', w: 96, align: 'right' },
  { label: 'Unrealized', w: 96, align: 'right' },
  { label: 'Total P&L', w: 104, align: 'right' },
  { label: 'Updated', w: 160, align: 'left' },
  { label: 'Actions', w: 120, align: 'right' },
];

const ROWS = [
  { name: 'RELIANCE trend', tab: 'Stocks: Cash / F&O', status: 'running', mode: 'LIVE-enabled', und: 'RELIANCE', type: 'intraday', real: '--', unreal: '+2,962.50', total: '+2,962.50', upd: '17 Dec 26, 13:48 IST', running: true },
  { name: 'NIFTY iron condor', tab: 'Weekly & Monthly Expiries', status: 'running', mode: 'SANDBOX-only', und: 'NIFTY', type: 'intraday', real: '--', unreal: '+547.50', total: '+547.50', upd: '17 Dec 26, 09:35 IST', running: true },
  { name: 'BANKNIFTY straddle', tab: 'Monthly Only Expiry', status: 'stopped', mode: 'SANDBOX-only', und: 'BANKNIFTY', type: 'positional', real: '-1,842.00', unreal: '0.00', total: '-1,842.00', upd: '16 Dec 26, 15:21 IST', running: false },
  { name: 'GOLDM trend', tab: 'Commodities (MCX)', status: 'stopped', mode: 'SANDBOX-only', und: 'GOLDM', type: 'intraday', real: '--', unreal: '--', total: '--', upd: '12 Dec 26, 18:04 IST', running: false },
];

const STATUS_TONE = { running: 'working', stopped: 'off', errored: 'failed', paused: 'unknown' };

const SANS = 'var(--font-sans)';
const MONO = 'var(--font-mono)';

export default function PageStrategyList({
  theme = 'dark',
  device = 'desktop',
  state = 'default',
  fold = 900,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'desktop' | 'tablet' | 'phone';
  /** default | loading | error | empty | delete (dialog open) | delete-disabled (running row, reason shown) */
  state?: 'default' | 'loading' | 'error' | 'empty' | 'delete' | 'delete-disabled';
  /** Viewport fold line in px, or null to hide. */
  fold?: number | null;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const cellBox = (w, align, child, key, vis) => (
    <div key={key} layer-name="Cell" style={{ display: 'flex', alignItems: 'center', justifyContent: align === 'right' ? 'flex-end' : 'flex-start', boxSizing: 'border-box', width: w || undefined, flex: w ? 'none' : 1, flexShrink: w ? 0 : 1, minWidth: 0, padding: '0 8px', overflow: vis ? 'visible' : 'hidden' }} $id="a">{child}</div>
  );
  const tipRow = state === 'delete-disabled' ? 0 : -1;
  const text = (s, style) => <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap', ...style }} $id="b">{s}</div>;
  const mono = (s) => <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }} $id="c">{s}</div>;

  const header = (
    <div layer-name="Table header" style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box', height: 32, padding: '0 16px', background: c.raised, borderBottom: hair, flexShrink: 0 }} $id="d">
      {COLS.map((col, i) => cellBox(col.w, col.align, <div style={micro} $id="e">{col.label}</div>, i))}
    </div>
  );

  const rowEl = (r, i) => (
    <div key={i} layer-name="Strategy row" style={{ position: 'relative', zIndex: i === tipRow ? 2 : 0, display: 'flex', alignItems: 'center', boxSizing: 'border-box', height: 44, padding: '0 16px', flexShrink: 0, borderBottom: '1px solid ' + c.grid }} $id="f">
      {cellBox(0, 'left', (
        <div layer-name="Name" style={{ display: 'flex', flexDirection: 'column', gap: 0, minWidth: 0 }} $id="g">
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }} $id="h">{r.name}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }} $id="i">{r.tab}</div>
        </div>
      ), 'n')}
      {cellBox(88, 'left', <StatusPill theme={theme} label={r.status} tone={STATUS_TONE[r.status]} $id="j" />, 's')}
      {cellBox(112, 'left', <Tag theme={theme} label={r.mode} tone={r.mode === 'LIVE-enabled' ? 'warning' : 'neutral'} variant="soft" $id="k" />, 'm')}
      {cellBox(88, 'left', mono(r.und), 'u')}
      {cellBox(88, 'left', <Tag theme={theme} label={r.type} tone="neutral" variant="outline" mono={false} $id="l" />, 't')}
      {cellBox(96, 'right', <SignedValue theme={theme} value={r.real} size={12} $id="m" />, 'r')}
      {cellBox(96, 'right', <SignedValue theme={theme} value={r.unreal} size={12} $id="n" />, 'q')}
      {cellBox(104, 'right', <SignedValue theme={theme} value={r.total} size={14} weight={500} $id="o" />, 'x')}
      {cellBox(160, 'left', mono(r.upd), 'd')}
      {cellBox(120, 'right', (
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} $id="p">
          <Button theme={theme} variant="outline" size={24} label="Open" $id="q" />
          <div style={{ position: 'relative', display: 'flex' }}>
            <Button theme={theme} variant="danger-outline" size={24} label="Delete" state={r.running ? 'disabled' : 'default'} $id="r" />
            {i === tipRow && (
              <div layer-name="Tooltip" style={{ position: 'absolute', top: 30, right: 0, display: 'flex', zIndex: 6 }}>
                <Tooltip theme={theme} title={'Cannot delete while ' + r.status} chord="" sub="" />
              </div>
            )}
          </div>
        </div>
      ), 'a', i === tipRow)}
    </div>
  );

  const skel = (
    <div layer-name="Loading rows" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }} $id="s">
      <Skeleton theme={theme} height={36} $id="t" />
      <Skeleton theme={theme} height={36} $id="u" />
      <Skeleton theme={theme} height={36} $id="v" />
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }} $id="w">Loading…</div>
    </div>
  );

  let body;
  if (state === 'loading') body = skel;
  else if (state === 'error') body = (
    <div style={{ display: 'flex', padding: 16 }} $id="x"><InlineAlert theme={theme} tone="loss" text="Failed to load strategies. Check the backend logs." $id="y" /></div>
  );
  else if (state === 'empty') body = (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }} $id="z">
      <EmptyState theme={theme} icon="inbox" title="No strategies yet." helper="" action="Create your first strategy" $id="A" />
    </div>
  );
  else body = (
    <div style={{ display: 'flex', flexDirection: 'column' }} $id="B">
      {header}
      {ROWS.map((r, i) => rowEl(r, i))}
    </div>
  );

  // Desktop dialog: the scrim covers the whole frame (rail, top bar, status strip) and the dialog sits centred in the 1440 x 900 viewport, as the app's fixed overlay does.
  const dialog = state === 'delete' ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, right: 0, height: 900, zIndex: 8, background: c.scrim, display: 'flex', alignItems: 'center', justifyContent: 'center' }} $id="C">
      <Dialog theme={theme} title="Delete this strategy?" width={400} closable={false} footer={<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }} $id="E"><Button theme={theme} variant="secondary" size={32} label="Cancel" $id="F" /><Button theme={theme} variant="danger" size={32} label="Delete" $id="G" /></div>} $id="D">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="H">This permanently removes the strategy and its audit trail. This cannot be undone.</div>
      </Dialog>
    </div>
  ) : null;

  const actions = <Button theme={theme} variant="primary" size={32} label="+ New strategy" $id="I" />;

  const page = (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="J">
      <PageHeader theme={theme} title="Strategies" sub="Multi-leg options strategies with end-to-end risk management. Sandbox by default; live mode requires explicit per-strategy opt-in." actions={actions} $id="K" />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }} $id="L">
        <SectionPanel theme={theme} title="Saved strategies" meta="P&L columns are live for running strategies and reflect the last-run snapshot for stopped strategies. Status shows whether a run is currently active." divide="none" $id="M">
          {body}
        </SectionPanel>
      </div>
    </div>
  );

  // ---- Tablet (1024) and phone (390): drawn by StrategyListSmall (CaDR), which takes the
  // page's natural height (the board grows past the fold) and puts the dialog scrim at the frame root.
  const isDesk = device === 'desktop';
  const W = isDesk ? 1440 : device === 'phone' ? 390 : 1024;
  const h = 900;
  const foldAt = fold;
  // Desktop: the list is exactly one viewport tall, so the fold label sits in a 20px note band under the page instead of over the status strip.
  const below = isDesk && fold !== null && foldAt >= h;
  return (
    <div layer-name={isDesk ? 'Strategies page' : 'Strategies page, ' + device} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', width: W, height: isDesk ? (below ? h + 20 : h) : undefined, flexShrink: 0, background: c.canvas }} $id="N">
      {isDesk ? <AppShell theme={theme} device={device} current="strategy" title="Strategies" width={W} height={h} $id="O">{page}</AppShell> : <StrategyListSmall theme={theme} device={device} state={state} fold={fold !== null} />}
      {isDesk && dialog}
      {isDesk && fold !== null && (
        <div layer-name="Fold line" style={{ position: 'absolute', zIndex: 10, left: 0, right: 0, top: below ? foldAt - 1 : foldAt - 17, height: below ? 21 : 17, boxSizing: 'border-box', borderTop: below ? '1px dashed ' + c.text3 : undefined, borderBottom: below ? undefined : '1px dashed ' + c.text3, pointerEvents: 'none', display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }} $id="P">
          <div layer-name="Fold label" style={below ? { padding: '0 8px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap' } : { position: 'absolute', left: 0, top: 16, boxSizing: 'border-box', height: 12, padding: '0 6px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap', transform: 'rotate(-90deg)', transformOrigin: '0 0' }} $id="Q">{'Fold ' + foldAt}</div>
        </div>
      )}
    </div>
  );
}
