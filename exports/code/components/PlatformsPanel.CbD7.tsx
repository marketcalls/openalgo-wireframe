const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function PlatformsPanel({
  theme = 'dark',
  device = 'tablet',
  title = 'Webhook URL',
  meta = '',
  padding = 12,
  divide = 'bottom',
  actionsBelow = false,
  fill = false,
  actions,
  children, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** tablet: 48 header band (title and meta on one line, or meta under the title when there are actions; 36 actions 12 in from the edge). phone: title over a wrapping meta line, 44 actions at the right or on their own row. */
  device?: 'tablet' | 'phone';
  title?: string;
  /** Quiet line after the title (tablet) or under it (phone, wraps). */
  meta?: string;
  /** Body padding: 12 on tablet and phone, 0 for lists and code that run edge to edge. */
  padding?: 0 | 12;
  /** Which hairlines this tile draws, so neighbours share one line. */
  divide?: 'none' | 'bottom' | 'right' | 'both';
  /** Phone: actions on their own row under the heading (wide labels). */
  actionsBelow?: boolean;
  /** Body fills the parent's height. */
  fill?: boolean;
  /** Header actions: 36 on tablet, 44 on phone. At most one primary. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const phone = device === 'phone';
  const hair = '1px ' + c.rule + ' ' + c.line;
  const r = divide === 'right' || divide === 'both';
  const b = divide === 'bottom' || divide === 'both';
  const stackHead = phone || (!!actions && !!meta);
  const content = children || (
    <div layer-name="Panel body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 96, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>Panel body</div>
  );
  const heading = (
    <div layer-name="Heading" style={{ display: 'flex', flexDirection: stackHead ? 'column' : 'row', alignItems: stackHead ? 'flex-start' : 'baseline', gap: stackHead ? 2 : 8, flex: 1, minWidth: 0 }}>
      <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap', flexShrink: 0 }}>{title}</div>
      {meta ? <div layer-name="Meta" style={{ minWidth: 0, maxWidth: '100%', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: phone ? 'normal' : 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta}</div> : null}
    </div>
  );
  const side = actions && !(phone && actionsBelow);
  const header = phone ? (
    <div layer-name="Header band" style={{ display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box', flexShrink: 0, padding: side ? '8px 12px 8px 12px' : '12px', borderBottom: hair }}>
      <div layer-name="Heading row" style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: side ? 44 : 20 }}>
        {heading}
        {side ? <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
      </div>
      {actions && actionsBelow ? <div layer-name="Actions row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{actions}</div> : null}
    </div>
  ) : (
    <div layer-name="Header band" style={{ display: 'flex', alignItems: 'center', gap: 12, boxSizing: 'border-box', height: 48, flexShrink: 0, padding: '0 12px', borderBottom: hair }}>
      {heading}
      {actions ? <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
    </div>
  );
  return (
    <div layer-name={'Panel, ' + title} style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, flex: fill ? 1 : 'none', minHeight: 0, background: c.surface, borderRight: r ? hair : 'none', borderBottom: b ? hair : 'none', ...style }}>
      {header}
      <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column', flex: fill ? 1 : 'none', minWidth: 0, minHeight: 0, boxSizing: 'border-box', padding }}>{content}</div>
    </div>
  );
}
