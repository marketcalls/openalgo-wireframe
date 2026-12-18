const T = {
  dark: { text2: 'var(--color-dark-text-2)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', surface: 'var(--color-dark-surface)' },
  light: { text2: 'var(--color-light-text-2)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', surface: 'var(--color-light-surface)' },
  analyzer: { text2: 'var(--color-analyzer-text-2)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', surface: 'var(--color-analyzer-surface)' },
};

function Sparkline({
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

const T2 = {
  dark: { text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)' },
  light: { text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)' },
  analyzer: { text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)' },
};
const SIZE = { md: [18, '28px'], lg: [24, '32px'], xl: [30, '36px'] };

function Stat({
  theme = 'dark',
  label = 'Unrealized P&L',
  value = '+4,810.00',
  delta = '',
  caption = 'Mark to Market',
  size = 'lg',
  tone = 'auto',
  spark = [], style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  label?: string;
  /** The figure as shown. -- when missing. */
  value?: string;
  /** Optional signed change under the value, e.g. +16.85 (+1.10%). Coloured by its sign. */
  delta?: string;
  /** Optional quiet words under the value, e.g. Cash Balance. */
  caption?: string;
  /** md 18px, lg 24px, xl 30px value. */
  size?: 'md' | 'lg' | 'xl';
  /** auto colours the value by its sign: + profit, - loss, unsigned stays text. warning is for a figure that needs attention but is not money made or lost (a count of failures, a stale age, a limit nearly reached). */
  tone?: 'auto' | 'text' | 'profit' | 'loss' | 'warning';
  /** Optional series for a sparkline at the right of the value. Empty hides it. */
  spark?: number[];
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const sign = (s) => (s || '').replace('₹', '').trim().charAt(0);
  const byTone = (s) => (sign(s) === '+' ? c.profit : sign(s) === '-' ? c.loss : c.text);
  const missing = !value || value === '--' || value === '---';
  const vCol = missing ? c.text3 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : tone === 'warning' ? c.warning : tone === 'text' ? c.text : byTone(value);
  const hasSpark = spark && spark.length > 1;
  return (
    <div layer-name="Stat" style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, width: '100%', ...style }}>
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
      <div layer-name="Value row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: SIZE[size][0], lineHeight: SIZE[size][1], fontWeight: 500, color: vCol, whiteSpace: 'nowrap' }}>{missing ? '--' : value}</div>
        {hasSpark && <Sparkline theme={theme} values={spark} width={72} height={24} area />}
      </div>
      {(delta || caption) && (
        <div layer-name="Foot" style={{ display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
          {delta && <div layer-name="Delta" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: byTone(delta) }}>{delta}</div>}
          {caption && <div layer-name="Caption" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{caption}</div>}
        </div>
      )}
    </div>
  );
}

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', rule: 'dashed' },
};

export default function StatStrip({
  theme = 'dark',
  items = [
    { label: 'Available Balance', value: '8.42L', caption: 'Cash Balance' },
    { label: 'Collateral', value: '2.15L', caption: 'Total Collateral' },
    { label: 'Unrealized P&L', value: '+4,810.00', caption: 'Mark to Market' },
    { label: 'Realized P&L', value: '+1,250.00', caption: 'Booked P&L' },
    { label: 'Utilised Margin', value: '1.87L', caption: 'Used Margin' },
  ],
  size = 'lg',
  divide = 'bottom',
  padding = 16, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** One Stat per cell. tone auto colours the value by its sign; warning marks a figure that needs attention. span widens a cell: 2 takes twice the share of a normal cell, for a long value such as a timestamp or a message (default 1). */
  items?: { label: string; value: string; delta?: string; caption?: string; tone?: 'auto' | 'text' | 'profit' | 'loss' | 'warning'; spark?: number[]; span?: number }[];
  /** Value size of every cell: md 18, lg 24, xl 30. */
  size?: 'md' | 'lg' | 'xl';
  /** Outer hairlines. Cells are always separated by one hairline. */
  divide?: 'none' | 'bottom' | 'frame';
  padding?: 12 | 16 | 24;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const f = divide === 'frame';
  return (
    <div layer-name="Stat strip" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', width: '100%', minWidth: 0, background: c.surface, borderBottom: divide === 'none' ? 'none' : hair, borderTop: f ? hair : 'none', borderLeft: f ? hair : 'none', borderRight: f ? hair : 'none', ...style }}>
      {items.map((it, i) => (
        <div key={it.label} layer-name={it.span && it.span > 1 ? 'Stat cell, wide' : 'Stat cell'} style={{ display: 'flex', flex: it.span && it.span > 1 ? it.span : 1, minWidth: 0, boxSizing: 'border-box', padding: padding + 'px ' + (padding === 12 ? 12 : 16) + 'px', borderLeft: i > 0 ? hair : 'none' }}>
          <Stat theme={theme} label={it.label} value={it.value} delta={it.delta || ''} caption={it.caption || ''} tone={it.tone || 'auto'} size={size} spark={it.spark || []} />
        </div>
      ))}
    </div>
  );
}
