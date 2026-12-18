const T = {
  dark: { surface: 'var(--color-dark-surface)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', onInk: 'var(--color-dark-on-ink)' },
  light: { surface: 'var(--color-light-surface)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', onInk: 'var(--color-light-on-ink)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', onInk: 'var(--color-analyzer-on-ink)' },
};

export default function MetricLineChart({
  theme = 'dark',
  values = [398, 401, 399, 402, 440, 452, 448, 431, 418, 410, 405, 407, 404, 409, 412],
  min = 360,
  max = 460,
  ticks = ['460', '440', '420', '400', '380', '360'],
  times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
  timeStart = 0.07,
  tone = 'info',
  last = '412',
  width = 568,
  height = 208,
  empty = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Samples, oldest first, evenly spaced across the plot. */
  values?: number[];
  min?: number;
  max?: number;
  /** Value scale labels at the right, top to bottom, evenly spaced from max to min. */
  ticks?: string[];
  /** Time scale labels at the bottom, evenly spaced from timeStart. */
  times?: string[];
  /** Where the first time label sits, as a share of the plot width (08:35 start puts 09:00 at 0.07). */
  timeStart?: number;
  /** info: file descriptors. text: memory. One 2px line, no grid, as the source asks of the chart engine. */
  tone?: 'info' | 'text';
  /** Current-value tag at the right scale, in the line colour. */
  last?: string;
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** No samples: the scales stay, the plot is blank. */
  empty?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const axisW = 56;
  const axisH = 20;
  const pw = width - axisW;
  const ph = height - axisH;
  const col = tone === 'info' ? c.info : c.text;
  const onCol = tone === 'info' ? c.onFill : c.onInk;
  const y = (v) => ph - ((v - min) / (max - min)) * ph;
  const n = values.length;
  let d = '';
  values.forEach((v, i) => { d += (i === 0 ? 'M' : 'L') + ((i / (n - 1)) * pw).toFixed(1) + ' ' + y(v).toFixed(1); });
  const lastY = n ? y(values[n - 1]) : 0;
  const label = { position: 'absolute', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' };
  const step = times.length > 1 ? (1 - timeStart) / (times.length - 0.5) : 0;
  return (
    <div layer-name="Line chart" style={{ position: 'relative', width, height, flexShrink: 0, ...style }}>
      <div layer-name="Plot frame" style={{ position: 'absolute', left: 0, top: 0, width: pw, height: ph, boxSizing: 'border-box', borderRight: '1px solid ' + c.grid, borderBottom: '1px solid ' + c.grid }} />
      {!empty && (
        <svg layer-name="Line" width={pw} height={ph} viewBox={'0 0 ' + pw + ' ' + ph} style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d={d} fill="none" stroke={col} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      )}
      {ticks.map((tk, i) => (
        <div key={tk} layer-name="Value label" style={{ ...label, left: pw + 8, top: Math.round((i / (ticks.length - 1)) * ph) - 8 }}>{tk}</div>
      ))}
      {times.map((tm, i) => (
        <div key={tm} layer-name="Time label" style={{ ...label, left: Math.round((timeStart + i * step) * pw) - 16, top: ph + 4 }}>{tm}</div>
      ))}
      {!empty && last && (
        <div layer-name="Last value tag" style={{ position: 'absolute', left: pw + 2, top: Math.round(lastY) - 9, display: 'flex', alignItems: 'center', height: 18, padding: '0 4px', borderRadius: 3, background: col, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: onCol, whiteSpace: 'nowrap' }}>{last}</div>
      )}
    </div>
  );
}
