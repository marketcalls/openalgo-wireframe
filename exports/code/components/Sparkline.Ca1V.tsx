const T = {
  dark: { text2: 'var(--color-dark-text-2)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', surface: 'var(--color-dark-surface)' },
  light: { text2: 'var(--color-light-text-2)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', surface: 'var(--color-light-surface)' },
  analyzer: { text2: 'var(--color-analyzer-text-2)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', surface: 'var(--color-analyzer-surface)' },
};

export default function Sparkline({
  theme = 'dark',
  values = [1528, 1526.4, 1530.2, 1527.8, 1533.1, 1531.4, 1536.9, 1535.2, 1539.8, 1538.1, 1541.6, 1540.3, 1543.25],
  width = 64,
  height = 20,
  tone = 'auto',
  area = false,
  dot = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The series, oldest first. */
  values?: number[];
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** auto: profit when the last value is at or above the first, loss otherwise. */
  tone?: 'auto' | 'profit' | 'loss' | 'neutral';
  /** Soft fill under the line. */
  area?: boolean;
  /** Dot on the last value. */
  dot?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const v = values && values.length > 1 ? values : [0, 0];
  const up = v[v.length - 1] >= v[0];
  const col = tone === 'neutral' ? c.text2 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : up ? c.profit : c.loss;
  const pad = 3;
  const min = Math.min(...v);
  const max = Math.max(...v);
  const span = max - min || 1;
  const px = (i) => pad + (i * (width - pad * 2)) / (v.length - 1);
  const py = (n) => pad + (1 - (n - min) / span) * (height - pad * 2);
  const pts = v.map((n, i) => px(i).toFixed(2) + ' ' + py(n).toFixed(2));
  const line = 'M' + pts.join(' L');
  const fill = line + ' L' + px(v.length - 1).toFixed(2) + ' ' + height + ' L' + px(0).toFixed(2) + ' ' + height + ' Z';
  return (
    <svg layer-name="Sparkline" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} fill="none" style={{ flexShrink: 0, display: 'block', ...style }}>
      {area && (
        <g opacity="0.16">
          <path d={fill} fill={col} />
        </g>
      )}
      <path d={line} stroke={col} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {dot && <circle cx={px(v.length - 1)} cy={py(v[v.length - 1])} r="2" fill={col} />}
    </svg>
  );
}
