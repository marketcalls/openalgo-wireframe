const T = {
  dark: { ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)' },
  light: { ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)' },
  analyzer: { ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)' },
};

export default function ModePlate({
  theme = 'dark',
  mode = 'live',
  size = 24,
  long = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** live: solid ink plate. analyze: dashed accent outline on accentSoft. */
  mode?: 'live' | 'analyze';
  /** 24 in the top bar, 20 in terminal toolbars. */
  size?: 24 | 20;
  /**
   * The long label, "Live Mode" or "Analyze Mode". AccountControls.tsx shows it from 1800px wide in the
   * terminal toolbar (min-[1800px]) and from 1536px (2xl) in the app navbar; below that the plate reads
   * "Live" or "Analyze".
   */
  long?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const draft = mode === 'analyze';
  const word = draft ? 'Analyze' : 'Live';
  return (
    <div layer-name="Mode plate" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: size, padding: size === 20 ? '0 6px' : '0 8px', borderRadius: 4, background: draft ? c.accentSoft : c.ink, border: draft ? '1px dashed ' + c.accent : '1px solid ' + c.ink, color: draft ? c.accent : c.onInk, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap', ...style }}>{long ? word + ' Mode' : word}</div>
  );
}
