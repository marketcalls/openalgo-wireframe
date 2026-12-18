const T = {
  dark: { line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', info: 'var(--color-dark-info)', rule: 'solid' },
  light: { line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', info: 'var(--color-light-info)', rule: 'solid' },
  analyzer: { line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', info: 'var(--color-analyzer-info)', rule: 'dashed' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

const PORTFOLIO = [
  ['2021', [null, null, null, null, null, null, null, null, null, null, null, 0.4]],
  ['2022', [1.1, -3.4, 2.6, -1.5, -4.0, -4.2, 4.9, 4.2, -2.0, 3.1, 3.0, 1.0]],
  ['2023', [-1.4, -1.5, 1.5, 2.9, 2.8, 2.8, 2.7, -0.9, 2.6, -1.7, 3.5, 3.5]],
  ['2024', [1.5, 2.4, 1.6, 2.3, 1.5, 3.0, 2.2, 1.4, 2.8, -4.1, -1.8, 2.7]],
  ['2025', [-4.3, -5.9, -3.5, 3.6, 5.3, 6.8, 1.7, -0.7, 2.0, 1.3, 1.3, 1.6]],
  ['2026', [-1.8, 2.4, 3.9, 1.2, 0.6, 2.3, -0.7, -1.1, 2.2, 1.6, 0.9, 0.4]],
];

export default function ReturnsHeatmap({
  theme = 'dark',
  rows = PORTFOLIO,
  columns = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  rowWidth = 48,
  cell = 32,
  decimals = 1,
  diverge = 'profit',
  signed = true,
  from = 0,
  count = 0, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** One row per year (or start month): its label and one value per column, null where there is none. */
  rows?: [string, (number | null)[]][];
  /** Column heads, as the source prints them. */
  columns?: string[];
  /**
   * Width of the row label column.
   * @unit px
   */
  rowWidth?: number;
  /**
   * Cell height. Cells share the remaining width.
   * @unit px
   */
  cell?: number;
  decimals?: 0 | 1 | 2;
  /** profit: positive cells in profit, negative in loss (returns). info: positive in loss, negative in info (correlation: red moves together, blue moves apart). */
  diverge?: 'profit' | 'info';
  /** Print a plus sign on positive values. */
  signed?: boolean;
  /** First column drawn (phone: 0 for January to June, 6 for July to December). The colour scale still spans every column. */
  from?: number;
  /** How many columns from that one. 0 draws them all. */
  count?: number;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const flat = [];
  rows.forEach((r) => r[1].forEach((v) => { if (v !== null && v !== undefined) flat.push(Math.abs(v)); }));
  const extent = Math.max.apply(null, flat.concat([0.01]));
  const up = diverge === 'info' ? c.loss : c.profit;
  const down = diverge === 'info' ? c.info : c.loss;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text3, whiteSpace: 'nowrap' };
  const cut = (a) => (count > 0 ? a.slice(from, from + count) : a);
  return (
    <div layer-name="Heatmap" style={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', minWidth: 0, ...style }}>
      <div layer-name="Column heads" style={{ display: 'flex', gap: 2, height: 20, alignItems: 'center' }}>
        <div style={{ width: rowWidth, flexShrink: 0 }} />
        {cut(columns).map((h, i) => (
          <div key={'h' + i} style={{ ...micro, flex: 1, minWidth: 0, textAlign: 'center' }}>{h}</div>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r[0]} layer-name="Heatmap row" style={{ display: 'flex', gap: 2, height: cell }}>
          <div style={{ ...micro, width: rowWidth, flexShrink: 0, display: 'flex', alignItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 400, color: c.text2 }}>{r[0]}</div>
          {cut(r[1]).map((v, i) => {
            const has = v !== null && v !== undefined;
            const pct = has ? Math.round(10 + (Math.abs(v) / extent) * 50) : 0;
            const txt = has ? (v > 0 && signed ? '+' : '') + v.toFixed(decimals) : '';
            return (
              <div key={r[0] + '-' + i} layer-name="Cell" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, background: has ? mix(v >= 0 ? up : down, pct) : 'transparent', border: has ? 'none' : '1px ' + c.rule + ' ' + c.grid, boxSizing: 'border-box', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, whiteSpace: 'nowrap' }}>{txt}</div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
