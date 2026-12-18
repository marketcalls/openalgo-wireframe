const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

const hasDigit = (s) => String(s || '').split('').some((ch) => ch >= '0' && ch <= '9');

export default function ToolFigureScroll({
  theme = 'dark',
  items = [
    { label: 'Spot', value: '26,012.45' },
    { label: 'Futures', value: '26,081.00' },
    { label: 'Lot Size', value: '75' },
    { label: 'PCR (OI)', value: '0.92' },
    { label: 'PCR (Vol)', value: '1.13' },
  ],
  cell = 128,
  width = 390,
  loading = false,
  fit = false,
  size = 'sm', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Figures in source order. lead: the page's main figure, drawn first at 18 and wider (Max Pain). parts: a value in coloured runs, e.g. CE OI | PE OI. tone colours the value. Values sit on one baseline at the foot of each cell. */
  items?: { label: string; value: string; caption?: string; tone?: 'text' | 'profit' | 'loss'; lead?: boolean; width?: number; parts?: { text: string; tone?: 'text' | 'profit' | 'loss' | 'muted' }[] }[];
  /**
   * Width of a figure cell. The strip runs past the frame and scrolls sideways; the cut cell at the edge and the thumb under it show there is more.
   * @unit px
   */
  cell?: number;
  /**
   * Visible width (the phone frame).
   * @unit px
   */
  width?: number;
  /** Skeleton bars in place of the values, and in place of captions that carry data (Prev Close: 25,863.50); fixed captions (Put/Call Ratio) stay. */
  loading?: boolean;
  /** Tablet: no scrolling; every cell takes its content width and the cells share what is left, so long labels such as Strikes in range are never cut. */
  fit?: boolean;
  /** sm: values 14 in 8 / 12 padding (phone, 57 high). md: values 18 in 12 padding, the StatStrip md look (73 high). */
  size?: 'sm' | 'md';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const md = size === 'md';
  const capped = items.some((f) => f.caption);
  const toneOf = (t) => (t === 'profit' ? c.profit : t === 'loss' ? c.loss : t === 'muted' ? c.text3 : c.text);
  const widths = items.map((f) => f.width || (f.lead ? cell + 32 : cell));
  const total = widths.reduce((a, b) => a + b, 0);
  const thumb = !fit && total > width ? Math.max(32, Math.round((width * width) / total)) : 0;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap', overflow: fit ? 'visible' : 'hidden', textOverflow: 'ellipsis' };
  const big = (f) => f.lead || md;
  return (
    <div layer-name={fit ? 'Figures' : 'Figures, scroll sideways'} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexShrink: 0, width: '100%', overflow: 'hidden', background: c.surface, borderBottom: hair, ...style }}>
      <div layer-name="Figure track" style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0, width: fit ? '100%' : total }}>
        {items.map((f, i) => (
          <div key={f.label} layer-name={f.label} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', flex: fit ? '1 0 auto' : 'none', gap: 4, width: fit ? 'auto' : widths[i], padding: md ? '12px' : '8px 12px', borderLeft: i === 0 ? 'none' : hair }}>
            <div style={micro}>{f.label}</div>
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', height: big(f) ? 28 : 20 }}>
                <div style={{ width: f.lead ? 96 : 72, height: 8, borderRadius: 4, background: c.lineStrong }} />
              </div>
            ) : f.parts ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: md ? 28 : 20, fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {f.parts.map((p, k) => <div key={k} style={{ color: toneOf(p.tone) }}>{p.text}</div>)}
              </div>
            ) : (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: big(f) ? 18 : 14, lineHeight: big(f) ? '28px' : '20px', fontWeight: f.lead ? 600 : 500, color: toneOf(f.tone), whiteSpace: 'nowrap' }}>{f.value}</div>
            )}
            {!capped ? null : loading && hasDigit(f.caption) ? (
              <div layer-name="Caption loading" style={{ display: 'flex', alignItems: 'center', height: 16 }}>
                <div style={{ width: 88, height: 8, borderRadius: 4, background: c.lineStrong }} />
              </div>
            ) : (
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minHeight: 16 }}>{f.caption || ''}</div>
            )}
          </div>
        ))}
      </div>
      {thumb ? <div layer-name="Scroll thumb" style={{ position: 'absolute', left: 2, bottom: 2, width: thumb, height: 2, borderRadius: 9999, background: c.lineStrong }} /> : null}
    </div>
  );
}
