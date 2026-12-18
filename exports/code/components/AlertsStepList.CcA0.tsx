const T = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)' },
};

function runs(s) {
  const out = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push({ k: 't', v: s.slice(last, m.index) });
    const tok = m[0];
    if (tok.charAt(0) === '`') out.push({ k: 'c', v: tok.slice(1, -1) });
    else out.push({ k: 'b', v: tok.slice(2, -2) });
    last = m.index + tok.length;
  }
  if (last < s.length) out.push({ k: 't', v: s.slice(last) });
  return out;
}

export default function AlertsStepList({
  theme = 'dark',
  steps = [
    'In Slack, open api.slack.com/apps and create an app for your workspace ("From scratch").',
    'Open Incoming Webhooks, switch them on, and choose "Add New Webhook to Workspace".',
    'Pick the channel the alerts should go to, allow it, and copy the webhook URL.',
    'Paste the URL below and save it.',
  ],
  tone = 'text',
  gap = 8, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** One string per step, exactly as the source has it. `code` draws a mono chip, **word** draws it in 600. */
  steps?: string[];
  /** Colour of the step text. */
  tone?: 'text' | 'text2';
  /**
   * Space between steps.
   * @unit px
   */
  gap?: number;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const col = tone === 'text' ? c.text : c.text2;
  return (
    <div layer-name="Ordered steps" style={{ display: 'flex', flexDirection: 'column', gap, width: '100%', minWidth: 0, ...style }}>
      {steps.map((s, i) => (
        <div key={s} layer-name={'Step ' + (i + 1)} style={{ display: 'flex', alignItems: 'flex-start', gap: 0 }}>
          <div layer-name="Numeral" style={{ width: 24, flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '20px', color: c.text3 }}>{(i + 1) + '.'}</div>
          <div layer-name="Step text" style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 0, rowGap: 2, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: col }}>
            {runs(s).map((r, j) => r.k === 'c' ? (
              <div key={j} layer-name="Code chip" style={{ display: 'flex', alignItems: 'center', height: 20, padding: '0 4px', borderRadius: 4, background: c.raised, border: '1px solid ' + c.line, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, whiteSpace: 'nowrap', boxSizing: 'border-box' }}>{r.v}</div>
            ) : (
              <div key={j} layer-name={r.k === 'b' ? 'Strong' : 'Text'} style={{ fontWeight: r.k === 'b' ? 600 : 400, color: r.k === 'b' ? c.text : col, whiteSpace: 'pre-wrap' }}>{r.v}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
