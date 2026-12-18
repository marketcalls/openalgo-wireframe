const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', rule: 'dashed' },
};

export default function PageHeader({
  theme = 'dark',
  title = 'Tools',
  sub = 'Analytical tools for options trading and market analysis',
  size = 'default',
  padding = 16,
  actions, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  title?: string;
  /** One line under the title. Empty hides it. */
  sub?: string;
  /** default: 24 title over a 14 sub line. compact: one 48 band, 16 title with the sub line beside it. */
  size?: 'default' | 'compact';
  /** 16 on desktop, 12 on tablet and phone. */
  padding?: 12 | 16;
  /** Page actions at the right end, only those the page has today. At most one primary; destructive actions use loss. Empty draws none. */
  actions?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const compact = size === 'compact';
  return (
    <div layer-name="Page header" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, gap: 16, width: '100%', minHeight: compact ? 48 : 0, padding: compact ? '0 ' + padding + 'px' : padding, background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Title block" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: compact ? 'row' : 'column', alignItems: compact ? 'baseline' : 'stretch', gap: compact ? 12 : 4 }}>
        <div layer-name="Title" style={{ flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: compact ? 16 : 24, lineHeight: compact ? '24px' : '32px', fontWeight: 600, fontStretch: compact ? '100%' : '112.5%', letterSpacing: compact ? '0em' : '-0.02em', color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
        {sub ? <div layer-name="Sub line" style={{ minWidth: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{sub}</div> : null}
      </div>
      {actions ? (
        <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap: 8, minHeight: 32 }}>
          {actions}
        </div>
      ) : null}
    </div>
  );
}
