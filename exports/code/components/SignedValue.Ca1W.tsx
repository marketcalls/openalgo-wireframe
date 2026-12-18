const T = {
  dark: { text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)' },
  light: { text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)' },
  analyzer: { text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)' },
};
const LINE = { 12: '16px', 14: '20px', 18: '28px', 24: '32px', 30: '36px' };

export default function SignedValue({
  theme = 'dark',
  value = '+2,962.50',
  percent = '',
  size = 14,
  weight = 400,
  tone = 'auto', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The figure as shown, already signed and grouped, e.g. +2,962.50. Use -- when missing. */
  value?: string;
  /** Optional signed percent, e.g. +1.10%. Shown in brackets after the value. */
  percent?: string;
  size?: 12 | 14 | 18 | 24 | 30;
  weight?: 400 | 500;
  /** auto reads the sign: + is profit, - is loss, anything else is text. */
  tone?: 'auto' | 'profit' | 'loss' | 'neutral';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const first = (value || '').replace('₹', '').trim().charAt(0);
  const missing = !value || value === '--';
  const col = missing ? c.text3 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : tone === 'neutral' ? c.text : first === '+' ? c.profit : first === '-' ? c.loss : c.text;
  return (
    <div layer-name="Signed value" style={{ display: 'flex', alignItems: 'baseline', gap: size >= 18 ? 8 : 4, flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: size, lineHeight: LINE[size], fontWeight: weight, color: col, whiteSpace: 'nowrap', ...style }}>
      <div layer-name="Value">{missing ? '--' : value}</div>
      {percent && !missing && <div layer-name="Percent" style={{ fontSize: size >= 18 ? 14 : size, lineHeight: size >= 18 ? '20px' : LINE[size], fontWeight: 400 }}>{'(' + percent + ')'}</div>}
    </div>
  );
}
