const T = {
  dark: { ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)' },
  light: { ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)' },
  analyzer: { ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)' },
};

export default function Avatar({
  theme = 'dark',
  initial = 'R',
  size = 28, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  initial?: string;
  /** 28 in the top bar and terminal toolbar. */
  size?: 24 | 28 | 32 | 40;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const big = size >= 40;
  const mid = size >= 32;
  return (
    <div layer-name="Avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: size, height: size, borderRadius: 9999, background: c.ink, color: c.onInk, fontFamily: 'var(--font-sans)', fontSize: big ? 16 : mid ? 14 : 12, lineHeight: big ? '24px' : mid ? '20px' : '16px', fontWeight: 600, textTransform: 'uppercase', ...style }}>{initial.slice(0, 1)}</div>
  );
}
