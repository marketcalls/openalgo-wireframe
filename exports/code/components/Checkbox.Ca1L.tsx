const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

export default function Checkbox({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare box. */
  label?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Checkbox" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Box"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16, borderRadius: 4,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        {checked && (
          <svg layer-name="Check" width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path d="M3 7.25l2.75 2.75L11 4.5" stroke={c.onAccent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}
