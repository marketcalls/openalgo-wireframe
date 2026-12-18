const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

function Checkbox({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare box. */
  label?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Checkbox" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Box"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16, borderRadius: 4,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        {checked && (
          <svg layer-name="Check" width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path d="M3 7.25l2.75 2.75L11 4.5" stroke={c.onAccent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}

const T2 = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

export default function ChartSyncMenu({
  theme = 'dark',
  crosshair = true,
  timeRange = true,
  symbol = false,
  interval = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  crosshair?: boolean;
  timeRange?: boolean;
  symbol?: boolean;
  interval?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const rows = [
    ['Crosshair', 'Mirror the hovered bar', crosshair],
    ['Time range', 'Mirror pan and zoom', timeRange],
    ['Symbol', 'Load the same instrument everywhere', symbol],
    ['Interval', 'Use the same interval where supported', interval],
  ];
  return (
    <div layer-name="Chart sync menu" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: 224, padding: 3, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', ...style }}>
      <div layer-name="Section label" style={{ display: 'flex', alignItems: 'center', height: 24, padding: '0 8px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' }}>Sync across panes</div>
      {rows.map((r) => (
        <div key={r[0]} layer-name={'Sync row, ' + r[0]} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '4px 8px', borderRadius: 4 }}>
          <Checkbox theme={theme} checked={r[2]} />
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
            <div layer-name="Label" style={{ fontWeight: 500, color: c.text }}>{r[0]}</div>
            <div layer-name="Hint" style={{ color: c.text2 }}>{r[1]}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
