const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', rule: 'dashed' },
};

export default function AdminBand({
  theme = 'dark',
  device = 'desktop',
  height = 56,
  textWidth = 0,
  children = (
    <div layer-name="Description" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: 'var(--color-dark-text-2)' }}>Manage F&amp;O freeze quantity limits for automatic order splitting</div>
  ),
  actions, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** desktop and tablet: one row. phone: description above the actions, both full width; children null drops the description block (a page with no description line). */
  device?: 'desktop' | 'tablet' | 'phone';
  /** Band height on desktop and tablet: 56 for a one-line description, 64 for two lines. */
  height?: 56 | 64;
  /**
   * Maximum width of the description block. 0 lets it take the free width.
   * @unit px
   */
  textWidth?: number;
  /** The page's description line (14 / 20, text2). Style it yourself so it follows the board's look. */
  children?: JSX.Element;
  /** Page actions at the right: at most one primary. */
  actions?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const phone = device === 'phone';
  const pad = device === 'desktop' ? 16 : 12;
  return (
    <div layer-name="Page band" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', gap: phone ? 12 : 24, flexShrink: 0, width: '100%', minHeight: phone ? 0 : height, padding: phone ? 12 : '8px ' + pad + 'px', background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      {(!phone || children !== null) && <div layer-name="Description block" style={{ display: 'flex', flexDirection: 'column', flex: textWidth > 0 ? '0 1 ' + textWidth + 'px' : 1, minWidth: 0 }}>{children}</div>}
      {!phone && textWidth > 0 && <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />}
      {actions && <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div>}
    </div>
  );
}
