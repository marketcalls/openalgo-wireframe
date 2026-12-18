const T = {
  dark: { grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)' },
  light: { grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)' },
  analyzer: { grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)' },
};

export default function KeyValueList({
  theme = 'dark',
  items = [
    { label: 'LTP', value: '1,543.25' },
    { label: 'Bid', value: '1,543.20', tone: 'buy' },
    { label: 'Ask', value: '1,543.30', tone: 'sell' },
    { label: 'Prev Close', value: '1,526.40' },
    { label: 'Open', value: '1,528.00' },
    { label: 'High', value: '1,548.90' },
    { label: 'Low', value: '1,524.40' },
    { label: 'Volume', value: '48.21L' },
  ],
  density = 32,
  columns = 1,
  wrap = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** tone auto colours by sign. mono false sets the value in sans (for words). */
  items?: { label: string; value: string; tone?: 'neutral' | 'auto' | 'profit' | 'loss' | 'buy' | 'sell'; mono?: boolean }[];
  /** Row height. 28 uses 12px text. */
  density?: 28 | 32 | 36;
  /** 2 splits the list into two equal columns with a 32 gutter. */
  columns?: 1 | 2;
  /** Long values wrap onto more lines at word boundaries instead of ending in an ellipsis. The row grows from its density height; the key stays on its first line. Off keeps one line per row. */
  wrap?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const fs = density === 28 ? 12 : 14;
  const lh = density === 28 ? '16px' : '20px';
  const padY = (density - (density === 28 ? 16 : 20)) / 2;
  const tone = (it) => {
    const t = it.tone || 'neutral';
    const s = (it.value || '').charAt(0);
    if (!it.value || it.value === '--') return c.text3;
    if (t === 'auto') return s === '+' ? c.profit : s === '-' ? c.loss : c.text;
    return { neutral: c.text, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell }[t];
  };
  const half = Math.ceil(items.length / 2);
  const groups = columns === 2 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div layer-name="Key value list" style={{ display: 'flex', gap: 32, width: '100%', minWidth: 0, ...style }}>
      {groups.map((g, gi) => (
        <div key={gi} layer-name="Column" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          {g.map((it, i) => (
            <div key={it.label} layer-name="Row" style={wrap
              ? { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, boxSizing: 'border-box', minHeight: density, padding: padY + 'px 0px', borderBottom: i < g.length - 1 ? '1px solid ' + c.grid : 'none' }
              : { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, boxSizing: 'border-box', height: density, borderBottom: i < g.length - 1 ? '1px solid ' + c.grid : 'none' }}>
              <div layer-name="Key" style={{ fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, color: c.text2, whiteSpace: 'nowrap', flexShrink: wrap ? 0 : undefined }}>{it.label}</div>
              <div layer-name="Value" style={wrap
                ? { minWidth: 0, flex: '0 1 auto', fontFamily: it.mono === false ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: fs, lineHeight: lh, color: tone(it), whiteSpace: 'normal', wordBreak: 'normal', overflowWrap: 'break-word', textAlign: 'right' }
                : { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: it.mono === false ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: fs, lineHeight: lh, color: tone(it), whiteSpace: 'nowrap', textAlign: 'right' }}>{it.value || '--'}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
