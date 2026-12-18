const T = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', warning: 'var(--color-dark-warning)', rule: 'solid' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', warning: 'var(--color-light-warning)', rule: 'solid' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', warning: 'var(--color-analyzer-warning)', rule: 'dashed' },
};

export default function BooksBSummary({
  theme = 'dark',
  items = [
    { label: 'Buy Orders', value: '4' },
    { label: 'Sell Orders', value: '2' },
    { label: 'Completed', value: '3' },
    { label: 'Open', value: '2' },
    { label: 'Rejected', value: '1' },
  ],
  currency = 'INR',
  loading = false,
  pad = 16,
  layout = 'strip', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The page's own counts, in the app's words and order. warning tints a value that asks for attention (Pending Approval above 0). */
  items?: { label: string; value: string; tone?: 'text' | 'warning' }[];
  /** Quiet currency code from the broker (INR, USD). Empty hides it. */
  currency?: string;
  /** Values show -- while the page loads. */
  loading?: boolean;
  /** Side padding in px, the page band's: 16 on desktop, 12 below. */
  pad?: 12 | 16;
  /** strip: one 40 line of label and value pairs (desktop, tablet). cells: cells sized by their label, label over a 16 value, for the phone (a long label wraps at its space). */
  layout?: 'strip' | 'cells';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  if (layout === 'cells') {
    return (
      <div layer-name="Summary cells" style={{ display: 'flex', alignItems: 'stretch', gap: 8, boxSizing: 'border-box', flexShrink: 0, padding: '10px ' + pad + 'px', background: c.raised, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
        {items.map((it) => (
          <div key={it.label} layer-name={'Count, ' + it.label} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 4, flex: '1 1 auto', minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{it.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, lineHeight: '24px', fontWeight: 500, color: loading ? c.text3 : it.tone === 'warning' ? c.warning : c.text, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{loading ? '--' : it.value}</div>
          </div>
        ))}
        {currency ? <div layer-name="Currency" style={{ alignSelf: 'flex-start', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', flexShrink: 0 }}>{currency}</div> : null}
      </div>
    );
  }
  return (
    <div layer-name="Summary strip" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, boxSizing: 'border-box', height: 40, flexShrink: 0, padding: '0 ' + pad + 'px', background: c.raised, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Counts" style={{ display: 'flex', alignItems: 'baseline', gap: 32, minWidth: 0 }}>
        {items.map((it) => (
          <div key={it.label} layer-name={'Count, ' + it.label} style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexShrink: 0 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{it.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: loading ? c.text3 : it.tone === 'warning' ? c.warning : c.text, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{loading ? '--' : it.value}</div>
          </div>
        ))}
      </div>
      {currency ? <div layer-name="Currency" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', flexShrink: 0 }}>{currency}</div> : null}
    </div>
  );
}
