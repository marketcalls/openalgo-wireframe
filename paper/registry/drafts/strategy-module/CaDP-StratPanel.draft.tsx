const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

// The SectionPanel look for tablet and phone: 12 inset, and the description wraps under the title
// instead of being cut to one line. Actions sit at the right of the title line (36 or 44 targets).
export default function StratPanel({
  theme = 'dark',
  title = 'Saved strategies',
  meta = '',
  device = 'tablet',
  padding = 0,
  divide = 'bottom',
  actions,
  children = (
    <div layer-name="Panel body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 96, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: 'var(--color-dark-text-3)' }}>Panel body</div>
  ),
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  title?: string;
  /** Description under the title; wraps. */
  meta?: string;
  /** Header height 44 on phone, 40 on tablet. */
  device?: 'tablet' | 'phone';
  /** Body padding. */
  padding?: 0 | 12 | 16;
  /** Hairlines this tile draws. */
  divide?: 'none' | 'bottom' | 'right' | 'both';
  actions?: JSX.Element;
  children?: JSX.Element;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const phone = device === 'phone';
  return (
    <div layer-name="Section panel" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, background: c.surface, borderBottom: divide === 'bottom' || divide === 'both' ? hair : 'none', borderRight: divide === 'right' || divide === 'both' ? hair : 'none' }}>
      <div layer-name="Header band" style={{ display: 'flex', flexDirection: 'column', gap: 2, boxSizing: 'border-box', minHeight: phone ? 44 : 40, padding: meta ? '10px 12px 10px' : '0 12px', justifyContent: 'center', borderBottom: hair }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 20 }}>
          <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
          {actions && <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div>}
        </div>
        {meta && <div layer-name="Meta" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{meta}</div>}
      </div>
      <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column', minWidth: 0, boxSizing: 'border-box', padding }}>{children}</div>
    </div>
  );
}
