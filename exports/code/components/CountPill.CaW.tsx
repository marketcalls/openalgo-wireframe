const T = {
  dark: { raised: 'var(--color-dark-raised)', text2: 'var(--color-dark-text-2)' },
  light: { raised: 'var(--color-light-raised)', text2: 'var(--color-light-text-2)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', text2: 'var(--color-analyzer-text-2)' },
};

export default function CountPill({
  theme = 'dark',
  count = '3', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  count?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Count pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 18, minWidth: 18, padding: '0 5px', borderRadius: 9999, background: c.raised, color: c.text2, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{count}</div>
  );
}
