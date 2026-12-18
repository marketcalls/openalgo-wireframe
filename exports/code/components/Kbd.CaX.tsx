const T = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)' },
};

export default function Kbd({
  theme = 'dark',
  keys = 'Ctrl+Z', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** One key, or a chord joined with +, e.g. Alt+Shift+S. Each key gets its own cap. */
  keys?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const parts = keys.split('+').filter((k) => k.length > 0);
  return (
    <div layer-name="Key chord" style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0, ...style }}>
      {parts.map((k, i) => (
        <div key={i} layer-name="Key cap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: 20, minWidth: 20, padding: '0 4px', borderRadius: 4, background: c.raised, border: '1px solid ' + c.line, color: c.text2, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 400, whiteSpace: 'nowrap' }}>{k}</div>
      ))}
    </div>
  );
}
