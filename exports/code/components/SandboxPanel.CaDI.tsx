const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function SandboxPanel({
  theme = 'dark',
  title = 'Capital Settings',
  meta = '',
  header = 40,
  inset = 12,
  divide = 'bottom',
  actions,
  children = (
    <div layer-name="Panel body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 96, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: 'var(--color-dark-text-3)' }}>Panel body</div>
  ), style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  title?: string;
  /** Quiet words after the title: a unit (INR, USD) or a count line. */
  meta?: string;
  /** Header band height: 36 or 40 on tablet, 40 or 44 on phone. */
  header?: 36 | 40 | 44;
  /** Left and right inset of the header, so the title lines up with the rows under it (12 on tablet and phone). */
  inset?: 12 | 16;
  /** Which hairlines this tile draws, so neighbours share one line. */
  divide?: 'none' | 'right' | 'bottom' | 'both';
  /** Right end of the header band. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const r = divide === 'right' || divide === 'both';
  const b = divide === 'bottom' || divide === 'both';
  return (
    <div layer-name="Section panel" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, background: c.surface, borderRight: r ? hair : 'none', borderBottom: b ? hair : 'none', ...style }}>
      <div layer-name="Header band" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, boxSizing: 'border-box', height: header, flexShrink: 0, padding: '0 ' + inset + 'px', borderBottom: hair }}>
        <div layer-name="Heading" style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
          <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
          {meta ? <div layer-name="Meta" style={{ minWidth: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta}</div> : null}
        </div>
        {actions ? <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
      </div>
      <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%' }}>{children}</div>
    </div>
  );
}
