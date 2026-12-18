const T = {
  dark: { ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)' },
  light: { ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)' },
  analyzer: { ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)' },
};

export default function Tooltip({
  theme = 'dark',
  title = 'Undo drawing',
  chord = 'Ctrl+Z',
  sub = 'Takes back the last drawing', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The control's name. */
  title?: string;
  /** Keyboard shortcut after the name. Empty hides it. */
  chord?: string;
  /** One quiet line on what the control does. Empty hides it. */
  sub?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Tooltip" style={{ display: 'flex', flexDirection: 'column', gap: 2, boxSizing: 'border-box', width: 'fit-content', maxWidth: 260, padding: '6px 8px', borderRadius: 6, background: c.ink, color: c.onInk, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', ...style }}>
      <div layer-name="Title row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div layer-name="Title" style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{title}</div>
        {chord && <div layer-name="Chord" style={{ fontFamily: 'var(--font-mono)', fontWeight: 400, opacity: 0.8, whiteSpace: 'nowrap' }}>{chord}</div>}
      </div>
      {sub && <div layer-name="Sub line" style={{ fontWeight: 400, opacity: 0.8 }}>{sub}</div>}
    </div>
  );
}
