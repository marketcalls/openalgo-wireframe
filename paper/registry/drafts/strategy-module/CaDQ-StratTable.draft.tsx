import Tag from 'paper:components/CaT';
import StatusPill from 'paper:components/CaV';
import Button from 'paper:components/CaS';
import Tooltip from 'paper:components/Ca12';

const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', rule: 'dashed' },
};

// Touch table for the strategy pages on tablet. A header cell may carry two labels and a body
// cell two lines, so ten or twelve source columns fit 968 without a sideways scroll.
// Cells: 'text' | {v, tone, mono, after} | {two: [a, b]} | {tag, tone, variant, mono} | {pill, tone} | {btn, variant, disabled, tip}
export default function StratTable({
  theme = 'dark',
  columns = [
    { label: '#', w: 32 }, { label: 'Symbol', kind: 'sym' }, { label: 'Pos', w: 56 }, { label: 'Qty', w: 56, r: true },
    { label: 'Entry', label2: 'LTP', w: 88, r: true }, { label: 'MTM', w: 96, r: true }, { label: 'State', w: 88 },
  ],
  rows = [
    ['1', 'NIFTY29DEC2626300CE', { tag: 'S', tone: 'sell' }, '75', { two: ['71.80', '62.40'] }, { v: '+705.00', tone: 'auto' }, { pill: 'open', tone: 'working' }],
    ['2', 'NIFTY29DEC2626500CE', { tag: 'B', tone: 'buy' }, '75', { two: ['32.25', '27.15'] }, { v: '-382.50', tone: 'auto' }, { pill: 'open', tone: 'working' }],
  ],
  rowH = 44,
  size = 12,
  inset = 4,
  head = 32,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** label, optional label2 (stacked header), w (omit on the one flexible column), r (right aligned, mono), kind 'sym' | 'mono' | 'text', wrap */
  columns?: { label: string; label2?: string; w?: number; r?: boolean; kind?: string; wrap?: boolean }[];
  rows?: (string | { v?: string; tone?: string; mono?: boolean; after?: string; two?: (string | { v: string; tone?: string; mono?: boolean })[]; tag?: string; variant?: string; pill?: string; btn?: string; disabled?: boolean; tip?: string })[][];
  /** Minimum row height. */
  rowH?: number;
  /** Body text size. */
  size?: 12 | 14;
  /** Row inset left and right; cells add 8. */
  inset?: number;
  /** Header row height. */
  head?: number;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const lh = size === 14 ? '20px' : '16px';
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const toneCol = (tone, s) => {
    if (s === '--' || s === '-- / --') return c.text3;
    if (tone === 'auto') return s.charAt(0) === '+' ? c.profit : s.charAt(0) === '-' ? c.loss : c.text;
    return tone === 'text2' ? c.text2 : tone === 'text3' ? c.text3 : tone === 'warning' ? c.warning : tone === 'loss' ? c.loss : tone === 'profit' ? c.profit : c.text;
  };
  const line = (x, col, second, k) => {
    const o = typeof x === 'string' ? { v: x } : x;
    const mono = o.mono !== undefined ? o.mono : col.r || col.kind === 'mono' || col.kind === 'sym';
    return (
      <div key={k} style={{ display: 'flex', alignItems: 'baseline', gap: 4, justifyContent: col.r ? 'flex-end' : 'flex-start', minWidth: 0 }}>
        <div style={{ fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: second ? 12 : size, lineHeight: second ? '16px' : lh, fontWeight: col.kind === 'sym' && !second ? 500 : 400, color: second && !o.tone ? c.text3 : toneCol(o.tone, o.v), whiteSpace: col.wrap ? 'normal' : 'nowrap', textAlign: col.r ? 'right' : 'left', overflowWrap: 'anywhere' }}>{o.v}</div>
        {o.after && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{o.after}</div>}
      </div>
    );
  };
  const cellBody = (x, col) => {
    if (x === null || x === undefined || x === '') return null;
    if (typeof x === 'string') return line(x, col, false, 'a');
    if (x.two) return <div style={{ display: 'flex', flexDirection: 'column', alignItems: col.r ? 'flex-end' : 'stretch', gap: 2, minWidth: 0 }}>{line(x.two[0], col, false, 'a')}{x.two[1] !== undefined && x.two[1] !== '' && line(x.two[1], col, true, 'b')}</div>;
    // Tags and pills hug their label: the wrapper takes the cell width, the chip keeps its own.
    if (x.tag !== undefined) return <div style={{ display: 'flex', justifyContent: col.r ? 'flex-end' : 'flex-start', minWidth: 0 }}><Tag theme={theme} label={x.tag} tone={x.tone || 'neutral'} variant={x.variant || 'soft'} mono={x.mono !== undefined ? x.mono : true} /></div>;
    if (x.pill !== undefined) return <div style={{ display: 'flex', justifyContent: col.r ? 'flex-end' : 'flex-start', minWidth: 0 }}><StatusPill theme={theme} label={x.pill} tone={x.tone || 'working'} /></div>;
    if (x.btn !== undefined) return (
      <div style={{ position: 'relative', display: 'flex', zIndex: x.tip ? 6 : 0 }}>
        <Button theme={theme} variant={x.variant || 'secondary'} size={36} label={x.btn} state={x.disabled ? 'disabled' : 'default'} />
        {x.tip && <div layer-name="Tooltip" style={{ position: 'absolute', top: 42, right: 0, display: 'flex', zIndex: 6 }}><Tooltip theme={theme} title={x.tip} chord="" sub="" /></div>}
      </div>
    );
    return line(x, col, false, 'a');
  };
  const cell = (col, child, k, vis) => (
    <div key={k} layer-name="Cell" style={{ display: 'flex', flexDirection: 'column', alignItems: col.r ? 'flex-end' : 'stretch', justifyContent: 'center', boxSizing: 'border-box', width: col.w, flex: col.w ? 'none' : 1, minWidth: 0, padding: '0 8px', overflow: vis ? 'visible' : 'hidden' }}>{child}</div>
  );
  return (
    <div layer-name="Table" style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface }}>
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', minHeight: head, padding: '0 ' + inset + 'px', background: c.raised, borderBottom: hair }}>
        {columns.map((col, i) => cell(col, (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: col.r ? 'flex-end' : 'flex-start', padding: col.label2 ? '4px 0' : 0 }}>
            <div style={micro}>{col.label}</div>
            {col.label2 && <div style={micro}>{col.label2}</div>}
          </div>
        ), i, false))}
      </div>
      {rows.map((r, j) => {
        const tip = r.some((x) => x && typeof x !== 'string' && x.tip);
        return (
          <div key={j} layer-name="Row" style={{ position: 'relative', zIndex: tip ? 4 : 0, display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', minHeight: rowH, padding: '6px ' + inset + 'px', borderBottom: j === rows.length - 1 ? 'none' : '1px solid ' + c.grid }}>
            {columns.map((col, i) => cell(col, cellBody(r[i], col), i, !!(r[i] && typeof r[i] !== 'string' && r[i].tip)))}
          </div>
        );
      })}
    </div>
  );
}
