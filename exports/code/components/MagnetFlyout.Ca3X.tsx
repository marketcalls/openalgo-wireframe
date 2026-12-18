const T = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

const MODES = [
  ['off', 'Magnet off', 'Anchors land where you click'],
  ['weak', 'Weak magnet', 'Snaps when a price is within a few pixels'],
  ['strong', 'Strong magnet', 'Every anchor snaps to the nearest O/H/L/C'],
];

export default function MagnetFlyout({
  theme = 'dark',
  mode = 'weak',
  modKey = 'Ctrl', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  mode?: 'off' | 'weak' | 'strong';
  /** The platform's modifier key in the note. */
  modKey?: 'Ctrl' | 'Cmd';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Magnet flyout" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: 244, padding: 3, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', ...style }}>
      {MODES.map((m) => {
        const on = m[0] === mode;
        return (
          <div key={m[0]} layer-name={on ? 'Magnet mode, current' : 'Magnet mode'} style={{ display: 'flex', flexDirection: 'column', padding: '6px 8px', borderRadius: 4, background: on ? c.accentSoft : 'transparent' }}>
            <div layer-name="Name" style={{ fontSize: 14, lineHeight: '20px', color: on ? c.accent : c.text }}>{m[1]}</div>
            <div layer-name="Hint" style={{ fontSize: 12, lineHeight: '16px', color: c.text2 }}>{m[2]}</div>
          </div>
        );
      })}
      <div layer-name="Note" style={{ padding: '8px 8px 4px', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{'Hold ' + modKey + ' while placing or dragging an anchor to snap with the magnet off.'}</div>
    </div>
  );
}
