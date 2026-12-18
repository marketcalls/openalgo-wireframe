const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function AdminSettingRow({
  theme = 'dark',
  layout = 'columns',
  label = 'Device sign-in',
  description = 'Off stops new sign-ins and makes the API and the live feed refuse device tokens. Devices already signed in are not signed out: they work again when you turn it back on.',
  labelWidth = 280,
  descWidth = 640,
  padding = 16,
  divide = true,
  disabled = false,
  children,
  control, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** columns: label, description and control side by side (full-width settings). stack: label over description at left, control at right (narrow panels). phone: label and control share a 44 line, the description runs full width under them; a wide control (an Input) takes its own full-width line. */
  layout?: 'columns' | 'stack' | 'phone' | 'phone-wide';
  label?: string;
  /** Plain description; children win when given (for inline code). */
  description?: string;
  /**
   * Label column in the columns layout.
   * @unit px
   */
  labelWidth?: number;
  /**
   * Description column in the columns layout.
   * @unit px
   */
  descWidth?: number;
  padding?: 12 | 16;
  /** Hairline under the row. */
  divide?: boolean;
  /** Dims label and description. */
  disabled?: boolean;
  /** Description content, 12 / 16 text2 (wins over description). */
  children?: JSX.Element;
  /** The control: a Switch, an Input, a Button. */
  control?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const labelStyle = { fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: disabled ? c.text3 : c.text };
  const descStyle = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: disabled ? c.text3 : c.text2 };
  const desc = children || description;
  if (layout === 'phone' || layout === 'phone-wide') {
    const wide = layout === 'phone-wide';
    return (
      <div layer-name={'Setting, ' + label} style={{ display: 'flex', flexDirection: 'column', gap: wide ? 8 : 4, boxSizing: 'border-box', width: '100%', padding: (wide ? padding : 4) + 'px ' + padding + 'px ' + padding + 'px', borderBottom: divide ? hair : 'none', ...style }}>
        <div layer-name="Label line" style={{ display: 'flex', alignItems: 'center', gap: 16, minHeight: wide ? 20 : 44 }}>
          <div layer-name="Label" style={{ ...labelStyle, flex: 1, minWidth: 0 }}>{label}</div>
          {wide ? null : <div layer-name="Control" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{control}</div>}
        </div>
        {desc ? <div layer-name="Description" style={descStyle}>{desc}</div> : null}
        {wide ? <div layer-name="Control" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>{control}</div> : null}
      </div>
    );
  }
  if (layout === 'stack') {
    return (
      <div layer-name={'Setting, ' + label} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, boxSizing: 'border-box', width: '100%', padding, borderBottom: divide ? hair : 'none', ...style }}>
        <div layer-name="Text" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
          <div layer-name="Label" style={labelStyle}>{label}</div>
          {desc ? <div layer-name="Description" style={descStyle}>{desc}</div> : null}
        </div>
        <div layer-name="Control" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, minHeight: 20 }}>{control}</div>
      </div>
    );
  }
  return (
    <div layer-name={'Setting, ' + label} style={{ display: 'flex', alignItems: 'flex-start', boxSizing: 'border-box', width: '100%', padding, borderBottom: divide ? hair : 'none', ...style }}>
      <div layer-name="Label column" style={{ display: 'flex', boxSizing: 'border-box', width: labelWidth, flexShrink: 0, paddingRight: 24 }}>
        <div layer-name="Label" style={labelStyle}>{label}</div>
      </div>
      <div layer-name="Description column" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: descWidth, flexShrink: 0, paddingRight: 24, paddingTop: 2 }}>
        {desc ? <div layer-name="Description" style={descStyle}>{desc}</div> : null}
      </div>
      <div layer-name="Control column" style={{ display: 'flex', alignItems: 'center', flex: 1, minWidth: 0, minHeight: 20 }}>{control}</div>
    </div>
  );
}
