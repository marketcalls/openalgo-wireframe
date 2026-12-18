const T = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)' },
};

function StatusPill({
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

const T2 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', profit: 'var(--color-dark-profit)', warning: 'var(--color-dark-warning)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', profit: 'var(--color-light-profit)', warning: 'var(--color-light-warning)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', profit: 'var(--color-analyzer-profit)', warning: 'var(--color-analyzer-warning)' },
};

const MAP = {
  running: ['Running', 'done'],
  scheduled: ['Scheduled', 'working'],
  paused: ['Paused', 'warning'],
  manually_stopped: ['Manual Stop', 'off'],
  stopped: ['Stopped', 'off'],
  error: ['Error', 'failed'],
  saved: ['Saved', 'off'],
  unsaved: ['Unsaved Changes', 'warning'],
  live: ['Live', 'live'],
};

export default function PyStatusPill({
  theme = 'dark',
  status = 'running',
  plate = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The strategy status (STATUS_LABELS), the editor's Saved / Unsaved Changes, or the logs' Live tail tag. */
  status?: 'running' | 'scheduled' | 'paused' | 'manually_stopped' | 'stopped' | 'error' | 'saved' | 'unsaved' | 'live';
  /** Raised pill ground, for use outside tables. */
  plate?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const m = MAP[status] || MAP.running;
  if (m[1] === 'warning' || m[1] === 'live') {
    const live = m[1] === 'live';
    return (
      <div layer-name={live ? 'Live tail tag' : 'Status pill, warning'} style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, boxSizing: 'border-box', height: 20, padding: plate || live ? '0 8px' : 0, borderRadius: live ? 4 : 9999, background: plate && !live ? c.raised : 'transparent', border: plate || live ? '1px solid ' + c.line : 'none', color: c.text, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: live ? 500 : 400, whiteSpace: 'nowrap', ...style }}>
        <div layer-name="Dot" style={{ width: 6, height: 6, borderRadius: 9999, flexShrink: 0, background: live ? c.profit : c.warning }} />
        <div layer-name="Label">{m[0]}</div>
      </div>
    );
  }
  return (
    <div layer-name="Status" style={{ display: 'flex', flexShrink: 0, ...style }}>
      <StatusPill theme={theme} label={m[0]} tone={m[1]} plate={plate} />
    </div>
  );
}
