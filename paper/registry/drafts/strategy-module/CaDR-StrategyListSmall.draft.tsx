import StratFrame from 'paper:components/CaDO';
import StratPanel from 'paper:components/CaDP';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
import StatusPill from 'paper:components/CaV';
import SignedValue from 'paper:components/Ca1W';
import Dialog from 'paper:components/Ca15';
import EmptyState from 'paper:components/Ca17';
import InlineAlert from 'paper:components/Ca14';
import Skeleton from 'paper:components/Ca10';
import Tooltip from 'paper:components/Ca12';

const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

const ROWS = [
  { name: 'RELIANCE trend', tab: 'Stocks – Cash / F&O', status: 'running', mode: 'LIVE-enabled', und: 'RELIANCE', type: 'intraday', real: '--', unreal: '+2,962.50', total: '+2,962.50', upd: '17 Dec 26, 13:48 IST', running: true },
  { name: 'NIFTY iron condor', tab: 'Weekly & Monthly Expiries', status: 'running', mode: 'SANDBOX-only', und: 'NIFTY', type: 'intraday', real: '--', unreal: '+547.50', total: '+547.50', upd: '17 Dec 26, 09:35 IST', running: true },
  { name: 'BANKNIFTY straddle', tab: 'Monthly Only Expiry', status: 'stopped', mode: 'SANDBOX-only', und: 'BANKNIFTY', type: 'positional', real: '-1,842.00', unreal: '0.00', total: '-1,842.00', upd: '16 Dec 26, 15:21 IST', running: false },
  { name: 'GOLDM trend', tab: 'Commodities (MCX)', status: 'stopped', mode: 'SANDBOX-only', und: 'GOLDM', type: 'intraday', real: '--', unreal: '--', total: '--', upd: '12 Dec 26, 18:04 IST', running: false },
];
const STATUS_TONE = { running: 'working', stopped: 'off', errored: 'failed', paused: 'unknown' };
const DESC = 'Multi-leg options strategies with end-to-end risk management. Sandbox by default; live mode requires explicit per-strategy opt-in.';
const META = 'P&L columns are live for running strategies and reflect the last-run snapshot for stopped strategies. Status shows whether a run is currently active.';

// Strategies list on tablet (1024) and phone (390). Same data and states as the desktop page.
// Tablet keeps a table, but each strategy is a two-line row so the ten desktop columns fit 944.
// Phone draws each strategy as a stacked row; the reason a running row cannot be deleted is visible text.
export default function StrategyListSmall({
  theme = 'dark',
  device = 'tablet',
  state = 'default',
  fold = true,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'tablet' | 'phone';
  state?: 'default' | 'loading' | 'error' | 'empty' | 'delete' | 'delete-disabled';
  fold?: boolean;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const phone = device === 'phone';
  // Phone has no hover: the reason shows as text in the row, so only tablet (pointer) draws the tooltip.
  const tipRow = state === 'delete-disabled' && !phone ? 0 : -1;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const cap = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 };
  const name = (r) => <div layer-name="Name" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{r.name}</div>;
  const tags = (r) => (
    <>
      <StatusPill theme={theme} label={r.status} tone={STATUS_TONE[r.status]} />
      <Tag theme={theme} label={r.mode} tone={r.mode === 'LIVE-enabled' ? 'warning' : 'neutral'} variant="soft" />
      <Tag theme={theme} label={r.type} tone="neutral" variant="outline" mono={false} />
    </>
  );
  const where = (r) => (
    <div layer-name="Universe" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 6, ...cap }}>
      <div>{r.tab}</div>
      <div style={{ color: c.text3 }}>·</div>
      <div style={{ fontFamily: 'var(--font-mono)' }}>{r.und}</div>
      <div style={{ color: c.text3 }}>·</div>
      <div>{'Updated ' + r.upd}</div>
    </div>
  );
  const del = (r, i, size) => (
    <div style={{ position: 'relative', display: 'flex', zIndex: i === tipRow ? 6 : 0 }}>
      <Button theme={theme} variant="danger-outline" size={size} label="Delete" state={r.running ? 'disabled' : 'default'} />
      {i === tipRow && (
        <div layer-name="Tooltip" style={{ position: 'absolute', top: size + 6, right: 0, display: 'flex', zIndex: 6 }}>
          <Tooltip theme={theme} title={'Cannot delete while ' + r.status} chord="" sub="" />
        </div>
      )}
    </div>
  );
  const cell = (w, right, child, k, vis) => (
    <div key={k} layer-name="Cell" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: right ? 'flex-end' : 'flex-start', gap: 4, boxSizing: 'border-box', width: w || undefined, flex: w ? 'none' : 1, minWidth: 0, padding: '0 8px', overflow: vis ? 'visible' : 'hidden' }}>{child}</div>
  );

  // Tablet: Name (two lines) | Realized | Unrealized | Total P&L | Actions. 944 = 4 + 400 + 96 + 104 + 112 + 224 + 4.
  const COLS = [['Name', 0, false], ['Realized', 96, true], ['Unrealized', 104, true], ['Total P&L', 112, true], ['Actions', 224, true]];
  const tabletRow = (r, i) => (
    <div key={i} layer-name="Strategy row" style={{ position: 'relative', zIndex: i === tipRow ? 4 : 0, display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', minHeight: 64, padding: '8px 4px', borderBottom: i === ROWS.length - 1 ? 'none' : '1px solid ' + c.grid }}>
      {cell(0, false, (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>{name(r)}{tags(r)}</div>
          {where(r)}
        </>
      ), 'n')}
      {cell(96, true, <SignedValue theme={theme} value={r.real} size={12} />, 'r')}
      {cell(104, true, <SignedValue theme={theme} value={r.unreal} size={12} />, 'u')}
      {cell(112, true, <SignedValue theme={theme} value={r.total} size={14} weight={500} />, 't')}
      {cell(224, true, (
        <>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Button theme={theme} variant="outline" size={36} label="Open" />
            {del(r, i, 36)}
          </div>
          {r.running && <div style={{ ...cap, color: c.text3, whiteSpace: 'nowrap' }}>Cannot delete while running</div>}
        </>
      ), 'a', i === tipRow)}
    </div>
  );
  const phoneRow = (r, i) => (
    <div key={i} layer-name="Strategy row" style={{ position: 'relative', zIndex: i === tipRow ? 4 : 0, display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box', padding: '12px 12px', borderBottom: i === ROWS.length - 1 ? 'none' : '1px solid ' + c.grid }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        {name(r)}
        <SignedValue theme={theme} value={r.total} size={14} weight={500} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>{tags(r)}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><div style={{ ...cap, color: c.text3 }}>Realized</div><SignedValue theme={theme} value={r.real} size={12} /></div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}><div style={{ ...cap, color: c.text3 }}>Unrealized</div><SignedValue theme={theme} value={r.unreal} size={12} /></div>
      </div>
      {where(r)}
      <div layer-name="Row actions" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ ...cap, color: c.text3, flex: 1, minWidth: 0 }}>{r.running ? 'Cannot delete while running' : ''}</div>
        <Button theme={theme} variant="outline" size={44} label="Open" />
        {del(r, i, 44)}
      </div>
    </div>
  );

  let body;
  if (state === 'loading') body = (
    <div layer-name="Loading rows" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12 }}>
      <Skeleton theme={theme} height={phone ? 120 : 48} />
      <Skeleton theme={theme} height={phone ? 120 : 48} />
      <Skeleton theme={theme} height={phone ? 120 : 48} />
      <div style={{ ...cap, color: c.text3 }}>Loading…</div>
    </div>
  );
  else if (state === 'error') body = <div style={{ display: 'flex', flexDirection: 'column', padding: 12 }}><InlineAlert theme={theme} tone="loss" text="Failed to load strategies. Check the backend logs." /></div>;
  else if (state === 'empty') body = <div style={{ display: 'flex', flexDirection: 'column', minHeight: phone ? 320 : 280 }}><EmptyState theme={theme} icon="inbox" title="No strategies yet." helper="" action="Create your first strategy" /></div>;
  else if (phone) body = <div layer-name="Rows" style={{ display: 'flex', flexDirection: 'column' }}>{ROWS.map(phoneRow)}</div>;
  else body = (
    <div layer-name="Table" style={{ display: 'flex', flexDirection: 'column' }}>
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box', height: 32, padding: '0 4px', background: c.raised, borderBottom: hair }}>
        {COLS.map((k, i) => cell(k[1], k[2], <div style={micro}>{k[0]}</div>, i))}
      </div>
      {ROWS.map(tabletRow)}
    </div>
  );

  const head = phone ? (
    <div layer-name="Page band" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, borderBottom: hair }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>{DESC}</div>
      <Button theme={theme} variant="primary" size={44} label="+ New strategy" stretch />
    </div>
  ) : (
    <div layer-name="Page band" style={{ display: 'flex', alignItems: 'flex-start', gap: 24, padding: '16px 12px', borderBottom: hair }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 24, lineHeight: '32px', fontWeight: 600, color: c.text }}>Strategies</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>{DESC}</div>
      </div>
      <Button theme={theme} variant="primary" size={36} label="+ New strategy" />
    </div>
  );

  const dialog = (
    <Dialog theme={theme} title="Delete this strategy?" width={phone ? 358 : 400} closable={false} footer={
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', width: '100%' }}>
        <Button theme={theme} variant="secondary" size={phone ? 44 : 36} label="Cancel" stretch={phone} />
        <Button theme={theme} variant="danger" size={phone ? 44 : 36} label="Delete" stretch={phone} />
      </div>
    }>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>This permanently removes the strategy and its audit trail. This cannot be undone.</div>
    </Dialog>
  );

  return (
    <StratFrame theme={theme} device={device} title="Strategies" breadcrumb="" fixed={state === 'delete'} overlayMode={state === 'delete' ? 'dialog' : 'none'} fold={fold} overlay={dialog}>
      <div layer-name="Strategies page" style={{ display: 'flex', flexDirection: 'column' }}>
        {head}
        <StratPanel theme={theme} device={device} title="Saved strategies" meta={META} divide="none">{body}</StratPanel>
      </div>
    </StratFrame>
  );
}
