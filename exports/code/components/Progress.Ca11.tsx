const T = {
  dark: { raised: 'var(--color-dark-raised)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)' },
  light: { raised: 'var(--color-light-raised)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)' },
};

export default function Progress({
  theme = 'dark',
  value = 62,
  max = 100,
  tone = 'accent',
  indeterminate = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  value?: number;
  max?: number;
  /** accent by default. profit, warning and loss carry the app's threshold meaning where a bar is a health reading. */
  tone?: 'accent' | 'profit' | 'warning' | 'loss';
  /** Work with no known end (the source passes value={undefined}, e.g. Master Contract while downloading). Draws one 32% segment caught mid-sweep; in code it slides left to right, 1.2s, and stands still under reduced motion. value and max are ignored. */
  indeterminate?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const pct = indeterminate ? 32 : Math.min(Math.max((value / max) * 100, 0), 100);
  const fill = { accent: c.accent, profit: c.profit, warning: c.warning, loss: c.loss }[tone];
  return (
    <div layer-name="Progress" style={{ display: 'flex', width: '100%', height: 4, borderRadius: 9999, background: c.raised, overflow: 'hidden', ...style }}>
      {indeterminate && <div layer-name="Sweep offset" style={{ width: '34%', height: 4, flexShrink: 0 }} />}
      <div layer-name="Progress fill" style={{ width: pct + '%', height: 4, borderRadius: 9999, background: fill, flexShrink: 0 }} />
    </div>
  );
}
