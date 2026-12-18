const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

export default function Switch({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '',
  hit = 'none', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare switch. */
  label?: string;
  /**
   * Invisible hit area around the 28 x 16 track: 36 on tablet, 44 on phone. With a label the whole row is the target. 'none' keeps the bare 28 x 16 box.
   * @option none None
   * @option 36 36 (tablet)
   * @option 44 44 (phone)
   */
  hit?: 'none' | 36 | 44;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const h = hit === 'none' ? 0 : hit;
  return (
    <div layer-name="Switch" style={{ display: 'flex', alignItems: 'center', justifyContent: h && label === '' ? 'center' : 'flex-start', gap: 8, flexShrink: 0, minHeight: h || undefined, minWidth: h || undefined, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Track"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: checked ? 'flex-end' : 'flex-start', flexShrink: 0, width: 28, height: 16, padding: 1, borderRadius: 9999,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        <div layer-name="Knob" style={{ width: 12, height: 12, borderRadius: 9999, background: checked ? c.onAccent : c.text3 }} />
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}
