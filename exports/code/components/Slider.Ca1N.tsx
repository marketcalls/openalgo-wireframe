const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', accent: 'var(--color-dark-accent)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', accent: 'var(--color-light-accent)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', accent: 'var(--color-analyzer-accent)' },
};

export default function Slider({
  theme = 'dark',
  value = 40,
  state = 'default', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * Position of the knob along the track.
   * @min 0
   * @max 100
   * @unit %
   */
  value?: number;
  state?: 'default' | 'focus' | 'disabled';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const v = Math.max(0, Math.min(100, value));
  return (
    <div layer-name="Slider" style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%', minWidth: 48, height: 16, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div layer-name="Track" style={{ boxSizing: 'border-box', position: 'relative', flex: 1, height: 4, borderRadius: 9999, background: c.raised, border: '1px solid ' + c.line }}>
        <div layer-name="Fill" style={{ position: 'absolute', left: -1, top: -1, height: 4, width: 'calc(' + v + '% + 1px)', borderRadius: 9999, background: c.accent }} />
      </div>
      <div
        layer-name="Knob"
        style={{
          boxSizing: 'border-box', position: 'absolute', top: 1, left: 'calc(' + v + '% - ' + (v * 0.14) + 'px)', width: 14, height: 14, borderRadius: 9999, background: c.surface, border: '1px solid ' + c.edge,
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      />
    </div>
  );
}
