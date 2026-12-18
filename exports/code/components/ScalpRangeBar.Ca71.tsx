const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)' },
};

export default function ScalpRangeBar({
  theme = 'dark',
  low = '138.25',
  high = '191.80',
  openPct = 14.5,
  ltpPct = 86.1,
  empty = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Day low as printed, after "L: ". */
  low?: string;
  /** Day high as printed, before " :H". */
  high?: string;
  /**
   * Open marker along the low to high track.
   * @unit %
   * @min 0
   * @max 100
   */
  openPct?: number;
  /**
   * Last price marker along the low to high track.
   * @unit %
   * @min 0
   * @max 100
   */
  ltpPct?: number;
  /** No quote yet: one 1px line, no labels, no markers (as the source). */
  empty?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const label = { flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const track = c.pressed;
  if (empty) {
    return (
      <div layer-name="Range bar, no data" style={{ display: 'flex', alignItems: 'center', width: '100%', height: 16, ...style }}>
        <div layer-name="Line" style={{ flex: 1, height: 1, background: c.line }} />
      </div>
    );
  }
  return (
    <div layer-name="Range bar" style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: 16, ...style }}>
      <div layer-name="Low" style={label}>{'L: ' + low}</div>
      <div layer-name="Track area" style={{ position: 'relative', flex: 1, minWidth: 0, height: 16 }}>
        <div layer-name="Track" style={{ position: 'absolute', left: 0, right: 0, top: 6, height: 4, borderRadius: 2, background: track }} />
        <div layer-name={'Open marker, ' + openPct + '%'} style={{ boxSizing: 'border-box', position: 'absolute', left: 'calc(' + openPct + '% - 5px)', top: 3, width: 10, height: 10, borderRadius: 9999, background: c.surface, border: '2px solid ' + c.text3 }} />
        <svg layer-name={'Last price marker, ' + ltpPct + '%'} width="10" height="8" viewBox="0 0 10 8" style={{ position: 'absolute', left: 'calc(' + ltpPct + '% - 5px)', top: 8 }}>
          <path d="M5 0L10 8H0Z" fill={c.text} />
        </svg>
      </div>
      <div layer-name="High" style={label}>{high + ' :H'}</div>
    </div>
  );
}
