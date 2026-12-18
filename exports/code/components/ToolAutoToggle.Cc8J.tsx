const T = {
  dark: { edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)' },
  light: { edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)' },
  analyzer: { edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)' },
};

export default function ToolAutoToggle({
  theme = 'dark',
  on = false,
  disabled = false,
  size = 32, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Auto refresh on: accentSoft ground and accent text (the accent marks what is on). Off: outline. */
  on?: boolean;
  /** No expiry yet. */
  disabled?: boolean;
  size?: 28 | 32 | 36 | 44;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name={on ? 'Auto toggle, on' : 'Auto toggle, off'} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, height: size, padding: '0 11px', borderRadius: 6, background: on ? c.accentSoft : 'transparent', border: '1px solid ' + (on ? 'color-mix(' + c.accent + ' 40%, transparent)' : c.edge), opacity: disabled ? 0.5 : 1, ...style }}>
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: size <= 28 ? 12 : 14, lineHeight: size <= 28 ? '16px' : '20px', fontWeight: 500, color: on ? c.accent : c.text, whiteSpace: 'nowrap' }}>{on ? 'Auto: ON' : 'Auto: OFF'}</div>
    </div>
  );
}
