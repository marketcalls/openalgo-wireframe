import Stat from 'paper:components/Ca26';

const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', info: 'var(--color-dark-info)', warning: 'var(--color-dark-warning)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', info: 'var(--color-light-info)', warning: 'var(--color-light-warning)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', info: 'var(--color-analyzer-info)', warning: 'var(--color-analyzer-warning)', rule: 'dashed' },
};

export default function ToolStatStrip({
  theme = 'dark',
  items = [
    { label: 'Spot', value: '26,012.45', tone: 'text' },
    { label: 'Futures', value: '26,081.00', tone: 'text' },
    { label: 'Lot Size', value: '65', tone: 'text' },
    { label: 'PCR', value: '0.94', tone: 'text' },
    { label: 'ATM', value: '26,000', tone: 'text' },
    { label: 'Net GEX', value: '1,069', tone: 'info' },
  ],
  columns = 0,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** StatStrip md (padding 12, divide bottom) with two more tones: info and warning, for the sign of a quantity that is not money (D3). Other tones render the library Stat. grow widens a cell in the one-row strip (a long symbol); span widens it in the phone grid. */
  items?: { label: string; value: string; tone?: 'auto' | 'text' | 'profit' | 'loss' | 'info' | 'warning'; grow?: number; span?: number }[];
  /** 0: one row of cells (desktop and tablet). 2 to 4: the phone grid, rows of that many cells on hairlines with compact cells (padding 8 12, micro label over a mono 14/20 500 value). A cell whose span does not fit starts the next row; a row that is not full stretches its cells. */
  columns?: number;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const toneOf = (it) => {
    const t = it.tone || 'text';
    const s = (it.value || '').charAt(0);
    if (!it.value || it.value === '--') return c.text3;
    if (t === 'auto') return s === '+' ? c.profit : s === '-' ? c.loss : c.text;
    return { text: c.text, profit: c.profit, loss: c.loss, info: c.info, warning: c.warning }[t] || c.text;
  };
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  if (columns > 0) {
    const rows = [];
    let row = [];
    let used = 0;
    items.forEach((it) => {
      const sp = Math.min(it.span || 1, columns);
      if (used + sp > columns && row.length) {
        rows.push(row);
        row = [];
        used = 0;
      }
      row.push(it);
      used += sp;
    });
    if (row.length) rows.push(row);
    return (
      <div layer-name="Stat grid" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, flexShrink: 0, background: c.surface, borderBottom: hair }}>
        {rows.map((r, ri) => (
          <div key={ri} layer-name="Stat row" style={{ display: 'flex', alignItems: 'stretch', borderTop: ri > 0 ? hair : 'none' }}>
            {r.map((it, i) => (
              <div key={it.label} layer-name="Stat cell" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: it.span || 1, minWidth: 0, boxSizing: 'border-box', padding: '8px 12px', borderLeft: i > 0 ? hair : 'none' }}>
                <div layer-name="Label" style={micro}>{it.label}</div>
                <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: toneOf(it), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.value || '--'}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div layer-name="Stat strip" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', width: '100%', minWidth: 0, flexShrink: 0, background: c.surface, borderBottom: hair }} $id="a">
      {items.map((it, i) => {
        const local = it.tone === 'info' || it.tone === 'warning';
        return (
          <div key={it.label} layer-name="Stat cell" style={{ display: 'flex', flex: it.grow || 1, minWidth: 0, boxSizing: 'border-box', padding: '12px 12px', borderLeft: i > 0 ? hair : 'none' }} $id="b">
            {local ? (
              <div layer-name="Stat, sign tone" style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, width: '100%' }} $id="c">
                <div layer-name="Label" style={micro} $id="d">{it.label}</div>
                <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 18, lineHeight: '28px', fontWeight: 500, color: it.tone === 'info' ? c.info : c.warning, whiteSpace: 'nowrap' }} $id="e">{it.value}</div>
              </div>
            ) : (
              <Stat theme={theme} label={it.label} value={it.value} delta="" caption="" tone={it.tone || 'text'} size="md" spark={[]} $id="f" />
            )}
          </div>
        );
      })}
    </div>
  );
}
