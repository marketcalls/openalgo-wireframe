const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

function Switch({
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

const T2 = {
  dark: { line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)' },
  light: { line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)' },
  analyzer: { line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)' },
};

export default function PyRunAllDayRow({
  theme = 'dark',
  checked = true,
  touch = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Run 24/7 on: the times and days are not rendered below it. */
  checked?: boolean;
  /** Phone: the whole row is the 44 target (64 high). */
  touch?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  return (
    <div layer-name="Run 24/7 row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, width: '100%', minHeight: touch ? 64 : 0, padding: 12, borderRadius: 6, border: '1px solid ' + c.line, ...style }}>
      <div layer-name="Words" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
        <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>Run 24/7</div>
        <div layer-name="Helper" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>
          {checked
            ? 'The schedule never stops this strategy. It runs until you stop it, and if the script exits on its own it is started again at 00:00 IST.'
            : 'The strategy runs only between the start and stop time below, on the days you pick.'}
        </div>
      </div>
      <div layer-name="Switch box" style={{ display: 'flex', alignItems: 'center', height: 20, flexShrink: 0 }}>
        <Switch theme={theme} checked={checked} />
      </div>
    </div>
  );
}
