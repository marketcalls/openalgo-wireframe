const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)' },
};

export default function CodeEntry({
  theme = 'dark',
  kind = 'boxes',
  length = 8,
  group = 4,
  value = 'KQRT',
  placeholder = '123456',
  focused = true,
  error = false,
  onRaised = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** boxes: one box a character (device codes, authenticator code on the device page). field: one centred mono field (sign-in and reset). */
  kind?: 'boxes' | 'field';
  /** Characters in the code: 8 for a device code, 6 for an authenticator code. */
  length?: number;
  /** Boxes in a group; a dash stands between groups. 0 for none. */
  group?: number;
  /** What the boxes hold so far. */
  value?: string;
  /** field only: shown while empty. */
  placeholder?: string;
  /** Highlights the box that takes the next character (or the whole field). */
  focused?: boolean;
  error?: boolean;
  /** Set on a raised ground: boxes fill with surface. */
  onRaised?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const fill = onRaised ? c.surface : c.raised;
  const active = focused ? Math.min(value.length, length - 1) : -1;
  if (kind === 'field') {
    return (
      <div layer-name="Code field" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: 44, borderRadius: 6, background: fill, border: '1px solid ' + (error ? c.loss : focused ? c.accent : c.edge), outline: focused ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style }}>
        <div layer-name="Code" style={{ fontFamily: 'var(--font-mono)', fontSize: 18, lineHeight: '28px', fontWeight: 500, letterSpacing: '0.32em', paddingLeft: '0.32em', color: value === '' ? c.text3 : c.text, whiteSpace: 'nowrap' }}>{value === '' ? placeholder : value}</div>
      </div>
    );
  }
  const cells = [];
  for (let i = 0; i < length; i++) {
    if (group > 0 && i > 0 && i % group === 0) {
      cells.push(<div key={'d' + i} layer-name="Group dash" style={{ flexShrink: 0, width: 12, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 18, lineHeight: '28px', color: c.text3 }}>-</div>);
    }
    const on = i === active;
    const ch = value.charAt(i);
    cells.push(
      <div key={'b' + i} layer-name="Code box" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minWidth: 0, maxWidth: 44, height: 48, borderRadius: 6, background: fill, border: '1px solid ' + (error ? c.loss : on ? c.accent : c.edge), outline: on ? '2px solid ' + c.accent : 'none', outlineOffset: 2 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, lineHeight: '28px', fontWeight: 500, color: c.text }}>{ch}</div>
        {on && ch === '' && <div layer-name="Caret" style={{ width: 1, height: 20, background: c.text }} />}
      </div>
    );
  }
  return (
    <div layer-name="Code boxes" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 8, width: '100%', ...style }}>{cells}</div>
  );
}
