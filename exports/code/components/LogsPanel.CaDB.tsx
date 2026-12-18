const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

export default function LogsPanel({
  theme = 'dark',
  title = 'Banned IPs',
  meta = '3 IPs currently banned',
  titleTone = 'text',
  actionsBelow = false,
  padding = 0,
  divide = 'bottom',
  actions,
  children = (
    <div layer-name="Panel body placeholder" style={{ display: 'flex', padding: 12, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: 'var(--color-dark-text-2)' }}>Panel body</div>
  ), style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The source's card title, 14 / 600. */
  title?: string;
  /** The card description or count line, 12 text2; wraps instead of truncating. */
  meta?: string;
  /** loss for Active Alerts, as the source colours that title. */
  titleTone?: 'text' | 'loss';
  /** Actions on their own row under the title (phone, when they would crowd the title). */
  actionsBelow?: boolean;
  /** Body padding. */
  padding?: 0 | 12 | 16;
  divide?: 'none' | 'bottom';
  /** 36 (tablet) or 44 (phone) controls. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  return (
    <div layer-name={'Panel, ' + title} style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, borderBottom: divide === 'bottom' ? hair : 'none', ...style }}>
      <div layer-name="Panel header" style={{ display: 'flex', flexDirection: actionsBelow ? 'column' : 'row', alignItems: actionsBelow ? 'stretch' : 'center', justifyContent: 'space-between', gap: actionsBelow ? 8 : 12, boxSizing: 'border-box', minHeight: 48, padding: '12px 12px' }}>
        <div layer-name="Heading" style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0, flex: 1 }}>
          <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: titleTone === 'loss' ? c.loss : c.text }}>{title}</div>
          {meta ? <div layer-name="Meta" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{meta}</div> : null}
        </div>
        {actions ? <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
      </div>
      <div layer-name="Panel body" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', padding: padding > 0 ? '0 ' + padding + 'px ' + padding + 'px' : 0 }}>{children}</div>
    </div>
  );
}
