const T = {
  dark: { pressed: 'var(--color-dark-pressed)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', info: 'var(--color-dark-info)', warning: 'var(--color-dark-warning)' },
  light: { pressed: 'var(--color-light-pressed)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', info: 'var(--color-light-info)', warning: 'var(--color-light-warning)' },
  analyzer: { pressed: 'var(--color-analyzer-pressed)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', info: 'var(--color-analyzer-info)', warning: 'var(--color-analyzer-warning)' },
};

export default function SeriesLegendItem({
  theme = 'dark',
  label = 'Straddle',
  swatch = 'thick',
  tone = 'text',
  toggle = true,
  on = true,
  size = 28, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The series name as the source writes it. */
  label?: string;
  /** line 1px, thick 2px, dashed, bar (a 10 square), split (profit over loss, the P&L baseline). */
  swatch?: 'line' | 'thick' | 'dashed' | 'bar' | 'split';
  tone?: 'text' | 'text2' | 'text3' | 'profit' | 'loss' | 'info' | 'warning' | 'accent';
  /** A legend button that shows or hides the series (28 high). Off: a quiet key in a chart header. */
  toggle?: boolean;
  /** Series shown. Off draws text3 with the swatch at 40%. */
  on?: boolean;
  /** Toggle height: 28 desktop, 36 tablet, 44 phone (14 label, 12 padding). Keys ignore it. */
  size?: 28 | 36 | 44;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const col = { text: c.text, text2: c.text2, text3: c.text3, profit: c.profit, loss: c.loss, info: c.info, warning: c.warning, accent: c.accent }[tone];
  const shown = !toggle || on;
  const big = toggle && size > 28;
  const sw = swatch === 'bar' ? (
    <svg layer-name="Swatch" width="10" height="10" viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
      <g opacity="0.8"><rect x="0" y="0" width="10" height="10" rx="2" fill={col} /></g>
    </svg>
  ) : swatch === 'split' ? (
    <svg layer-name="Swatch" width="20" height="8" viewBox="0 0 20 8" style={{ flexShrink: 0 }}>
      <line x1="0" x2="20" y1="2" y2="2" stroke={c.profit} strokeWidth="2" />
      <line x1="0" x2="20" y1="6" y2="6" stroke={c.loss} strokeWidth="2" />
    </svg>
  ) : (
    <svg layer-name="Swatch" width="20" height="4" viewBox="0 0 20 4" style={{ flexShrink: 0 }}>
      <line x1="0" x2="20" y1="2" y2="2" stroke={col} strokeWidth={swatch === 'line' ? 1 : 2} strokeDasharray={swatch === 'dashed' ? '4 3' : 'none'} />
    </svg>
  );
  return (
    <div layer-name={'Legend, ' + label} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: big ? 8 : 6, flexShrink: 0, height: toggle ? size : 20, padding: toggle ? (big ? '0 12px' : '0 8px') : 0, borderRadius: 6, background: toggle && on ? c.pressed : 'transparent', ...style }}>
      <div layer-name="Swatch box" style={{ display: 'flex', alignItems: 'center', opacity: shown ? 1 : 0.4 }}>{sw}</div>
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: big ? 14 : 12, lineHeight: big ? '20px' : '16px', fontWeight: toggle && on ? 500 : 400, color: !shown ? c.text3 : toggle ? c.text : c.text2, whiteSpace: 'nowrap' }}>{label}</div>
    </div>
  );
}
