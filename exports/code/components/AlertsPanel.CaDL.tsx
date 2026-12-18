const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function AlertsPanel({
  theme = 'dark',
  device = 'tablet',
  title = 'Status',
  meta = '',
  padding = 12,
  divide = 'none',
  actions,
  children = (
    <div layer-name="Panel body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 96, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: 'var(--color-dark-text-3)' }}>Panel body</div>
  ), style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** tablet: header 40, title and meta on one line, 12 inset (the body's inset, so titles line up with the content). phone: header at least 44, the meta under the title so it never truncates. desktop pages use SectionPanel Ca29. */
  device?: 'tablet' | 'phone';
  title?: string;
  /** Quiet line after the title (tablet) or under it (phone). Empty hides it. */
  meta?: string;
  /** Body padding: 0 for tables that run edge to edge, 12 otherwise. */
  padding?: 0 | 12;
  /** bottom draws the hairline under the panel, so stacked panels share one line. */
  divide?: 'none' | 'bottom';
  /** Right end of the header band: a status Tag or small buttons. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const phone = device === 'phone';
  const hair = '1px ' + c.rule + ' ' + c.line;
  const stackMeta = phone && !!meta;
  return (
    <div layer-name="Panel" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, background: c.surface, borderBottom: divide === 'bottom' ? hair : 'none', ...style }}>
      <div layer-name="Header band" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, boxSizing: 'border-box', minHeight: phone ? 44 : 40, flexShrink: 0, padding: stackMeta ? '10px 12px' : '0 12px', borderBottom: hair }}>
        <div layer-name="Heading" style={{ display: 'flex', flexDirection: stackMeta ? 'column' : 'row', alignItems: stackMeta ? 'flex-start' : 'center', gap: stackMeta ? 2 : 8, minWidth: 0 }}>
          <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
          {meta ? <div layer-name="Meta" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: stackMeta ? 'normal' : 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta}</div> : null}
        </div>
        {actions ? <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
      </div>
      <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, boxSizing: 'border-box', padding }}>{children}</div>
    </div>
  );
}
