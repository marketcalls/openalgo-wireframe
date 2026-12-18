const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

export default function Radio({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare circle. */
  label?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Radio" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Circle"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16, borderRadius: 9999,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        {checked && <div layer-name="Dot" style={{ width: 6, height: 6, borderRadius: 9999, background: c.onAccent }} />}
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}
