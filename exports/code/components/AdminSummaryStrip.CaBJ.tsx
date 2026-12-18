const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function AdminSummaryStrip({
  theme = 'dark',
  device = 'desktop',
  items = [
    { label: 'Total Symbols', value: '215' },
    { label: 'NFO Symbols', value: '214' },
    { label: 'Other Exchanges', value: '1' },
  ],
  loading = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** desktop and tablet: 40 strip, cells hug their content (label beside value). phone: three equal cells, micro label over the mono value (labels wrap whole, values share one baseline), bottom hairline. */
  device?: 'desktop' | 'tablet' | 'phone';
  /** The page's own count labels, verbatim, with the figure as shown. */
  items?: { label: string; value: string }[];
  /** Values as quiet blocks while the list loads. */
  loading?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const phone = device === 'phone';
  const pad = device === 'desktop' ? 16 : 12;
  if (phone) {
    return (
      <div layer-name="Summary strip" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', flexShrink: 0, width: '100%', background: c.surface, borderBottom: hair, ...style }}>
        {items.map((it, i) => (
          <div key={it.label} layer-name={'Summary cell, ' + it.label} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 4, boxSizing: 'border-box', flex: 1, minWidth: 0, padding: '8px 12px', borderRight: i < items.length - 1 ? hair : 'none' }}>
            <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3 }}>{it.label}</div>
            {loading ? (
              <div layer-name="Value loading" style={{ display: 'flex', alignItems: 'center', height: 20 }}><div style={{ width: 32, height: 12, borderRadius: 4, background: c.line }} /></div>
            ) : (
              <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{it.value}</div>
            )}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div layer-name="Summary strip" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', flexShrink: 0, width: '100%', height: 40, background: c.surface, borderTop: hair, ...style }}>
      {items.map((it, i) => (
        <div key={it.label} layer-name={'Summary cell, ' + it.label} style={{ display: 'flex', alignItems: 'center', gap: 12, boxSizing: 'border-box', flex: phone ? 1 : 'none', minWidth: 0, padding: '0 ' + pad + 'px', borderRight: hair }}>
          <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.label}</div>
          {loading ? (
            <div layer-name="Value loading" style={{ width: 32, height: 12, borderRadius: 4, background: c.line, flexShrink: 0 }} />
          ) : (
            <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{it.value}</div>
          )}
        </div>
      ))}
    </div>
  );
}
