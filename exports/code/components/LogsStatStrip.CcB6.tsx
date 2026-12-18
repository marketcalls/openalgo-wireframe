const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', rule: 'dashed' },
};

export default function LogsStatStrip({
  theme = 'dark',
  items = [
    { label: 'Total Requests', value: '11', caption: 'Last 24 hours' },
    { label: 'Issues Found', value: '2', caption: 'Needs Attention', tone: 'warning' },
    { label: 'Unique Symbols', value: '7', caption: 'Tracked' },
    { label: 'Active Sources', value: '4', caption: 'Connected' },
  ],
  columns = 0,
  padding = 16,
  inset = 16,
  ringSize = 48,
  wrap = false,
  divide = 'bottom',
  loading = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * The Stat (Ca26) anatomy: micro label, value mono 18/28 500, caption 12 text3. Local because Stat has no warning or info tone, no status dot and no meter.
   * tone: text (default), text2, profit, loss, warning, info. dot: a 6px status dot before the label in that tone. ring: 0 to 100 draws a RingMeter at the cell's right in ringTone, with the rounded percent inside.
   * lines: how many lines the label takes at this width (2 when a long label wraps on tablet or phone). Every label in that row then reserves the same height and sits on the value, so the values of a row stay on one line.
   */
  items?: { label: string; value: string; caption?: string; tone?: string; dot?: string; ring?: number; ringTone?: string; lines?: number }[];
  /** Cells per row; 0 puts every item on one row. Rows wrap on tablet portrait and phone (2 x 2). */
  columns?: number;
  /** Cell padding top and bottom. */
  padding?: 12 | 16;
  /** Cell padding left and right: 16, or 12 on phone so three cells of 130 keep their full labels. */
  inset?: 12 | 16;
  /** RingMeter diameter: 48, or 40 on tablet and phone. */
  ringSize?: 40 | 48;
  /** Labels and captions wrap instead of truncating (phone), so long source labels stay whole. */
  wrap?: boolean;
  divide?: 'none' | 'bottom';
  /** Skeleton bars in place of values and captions. */
  loading?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const tone = (t) => ({ text: c.text, text2: c.text2, text3: c.text3, profit: c.profit, loss: c.loss, warning: c.warning, info: c.info }[t] || c.text);
  const per = columns > 0 ? columns : items.length;
  const rows = [];
  for (let i = 0; i < items.length; i += per) rows.push(items.slice(i, i + per));
  const ring = (pct, t) => {
    const s = ringSize;
    const h = s / 2;
    const r = h - 4;
    const len = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(100, pct));
    return (
      <div layer-name="Ring meter" style={{ position: 'relative', width: s, height: s, flexShrink: 0 }}>
        <svg width={String(s)} height={String(s)} viewBox={'0 0 ' + s + ' ' + s} style={{ position: 'absolute', left: 0, top: 0 }}>
          <circle cx={String(h)} cy={String(h)} r={r} fill="none" stroke={c.raised} strokeWidth="4" />
          <circle cx={String(h)} cy={String(h)} r={r} fill="none" stroke={tone(t)} strokeWidth="4" strokeLinecap="round" strokeDasharray={(len * p / 100) + ' ' + len} transform={'rotate(-90 ' + h + ' ' + h + ')'} />
        </svg>
        <div layer-name="Ring value" style={{ position: 'absolute', left: 0, top: 0, width: s, height: s, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text }}>{Math.round(p) + '%'}</div>
      </div>
    );
  };
  const bar = (w, h) => <div layer-name="Skeleton" style={{ width: w, height: h, borderRadius: 4, background: c.raised }} />;
  const cut = wrap ? { whiteSpace: 'normal' } : { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  return (
    <div layer-name="Stat strip" style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, borderBottom: divide === 'bottom' ? hair : 'none', ...style }}>
      {rows.map((row, ri) => {
        const rowLines = Math.max(1, ...row.map((it) => it.lines || 1));
        return (
          <div key={ri} layer-name="Stat row" style={{ display: 'flex', alignItems: 'stretch', borderTop: ri > 0 ? hair : 'none' }}>
            {row.map((it, i) => (
              <div key={it.label} layer-name="Stat cell" style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0, boxSizing: 'border-box', padding: padding + 'px ' + inset + 'px', borderLeft: i > 0 ? hair : 'none' }}>
                <div layer-name="Stat" style={{ display: 'flex', flexDirection: 'column', alignSelf: 'flex-start', gap: 4, flex: 1, minWidth: 0 }}>
                  <div layer-name="Label row" style={{ display: 'flex', alignItems: rowLines > 1 ? 'flex-end' : 'center', gap: 8, minWidth: 0, minHeight: rowLines * 16 }}>
                    {it.dot && (
                      <div layer-name="Dot box" style={{ display: 'flex', alignItems: 'center', alignSelf: rowLines > 1 && (it.lines || 1) > 1 ? 'flex-start' : 'auto', height: 16, flexShrink: 0 }}>
                        <div layer-name="Status dot" style={{ width: 6, height: 6, borderRadius: 9999, flexShrink: 0, background: tone(it.dot) }} />
                      </div>
                    )}
                    <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, ...cut }}>{it.label}</div>
                  </div>
                  {loading ? (
                    <div layer-name="Value skeleton" style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 6 }}>
                      {bar(88, 16)}
                      {bar(120, 12)}
                    </div>
                  ) : (
                    <>
                      <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 18, lineHeight: '28px', fontWeight: 500, color: it.value === '--' ? c.text3 : tone(it.tone), whiteSpace: 'nowrap' }}>{it.value}</div>
                      {it.caption && <div layer-name="Caption" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, ...cut }}>{it.caption}</div>}
                    </>
                  )}
                </div>
                {!loading && typeof it.ring === 'number' && it.ring >= 0 && ring(it.ring, it.ringTone || it.tone)}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
