const T = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)' },
};

export default function StatusPill({
  theme = 'dark',
  label = 'open',
  tone = 'working',
  plate = false,
  case: letterCase = 'raw', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The broker's own status word, as the server sends it. */
  label?: string;
  /** working: open and pending (text2 dot in every look, never the accent). done: complete. failed: rejected. warning: needs attention. off: cancelled, expired. unknown: any other word. */
  tone?: 'working' | 'done' | 'failed' | 'warning' | 'off' | 'unknown';
  /** Adds a raised pill ground, for use outside tables. */
  plate?: boolean;
  /**
   * raw prints the label exactly as passed, as the page receives it from the server (Order Book lowercase, Order Stream uppercase).
   * sentence, upper and lower recase it.
   * @option raw As sent
   * @option sentence Sentence case
   * @option upper Uppercase
   * @option lower Lowercase
   */
  case?: 'raw' | 'sentence' | 'upper' | 'lower';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const dot = { working: c.text2, done: c.profit, failed: c.loss, warning: c.warning, off: c.text3, unknown: 'transparent' }[tone];
  const recase = (s) => (letterCase === 'upper' ? s.toUpperCase() : letterCase === 'lower' ? s.toLowerCase() : letterCase === 'sentence' ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const words = label ? recase(label) : 'Unknown';
  return (
    <div layer-name="Status pill" style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, boxSizing: 'border-box', height: 20, padding: plate ? '0 8px' : 0, borderRadius: 9999, background: plate ? c.raised : 'transparent', border: plate ? '1px solid ' + c.line : 'none', color: c.text, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, whiteSpace: 'nowrap', ...style }}>
      <div layer-name="Dot" style={{ boxSizing: 'border-box', width: 6, height: 6, borderRadius: 9999, flexShrink: 0, background: dot, border: tone === 'unknown' ? '1px solid ' + c.edge : 'none' }} />
      <div layer-name="Label">{words}</div>
    </div>
  );
}
