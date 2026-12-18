const T = {
  dark: { raised: 'var(--color-dark-raised)', text2: 'var(--color-dark-text-2)' },
  light: { raised: 'var(--color-light-raised)', text2: 'var(--color-light-text-2)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', text2: 'var(--color-analyzer-text-2)' },
};

function CountPill({
  theme = 'dark',
  count = '3', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  count?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Count pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 18, minWidth: 18, padding: '0 5px', borderRadius: 9999, background: c.raised, color: c.text2, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{count}</div>
  );
}

const T2 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function SectionPanel({
  theme = 'dark',
  title = 'Positions',
  count = '',
  meta = '',
  header = 40,
  padding = 0,
  inset = 'auto',
  divide = 'none',
  actions,
  children = (
    <div layer-name="Panel body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 96, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: 'var(--color-dark-text-3)' }}>Panel body</div>
  ), style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  title?: string;
  /** Optional count pill after the title. */
  count?: string;
  /** Optional quiet line after the title, e.g. a time or a unit. Never truncated: a long line wraps and the header band grows. */
  meta?: string;
  /** Header band height (its minimum: a wrapped meta line makes it taller). */
  header?: 36 | 40;
  /** Body padding. 0 for tables that run edge to edge, 16 for anything else (12 on tablet and phone). */
  padding?: 0 | 12 | 16 | 24;
  /** Left inset of the title and right inset of the actions. auto follows the body: 12 when padding is 12, otherwise 16. Set 12 on tablet and phone panels whose body is a table or list with a 12 inset. */
  inset?: 'auto' | 12 | 16;
  /** Which hairlines this tile draws, so neighbours share one line. top draws only the line above (a console under a band). frame draws all four (a lone panel on a board). */
  divide?: 'none' | 'top' | 'right' | 'bottom' | 'both' | 'frame';
  /** Right end of the header band: 24 or 28 high buttons. Their right edge sits on the inset. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const r = divide === 'right' || divide === 'both' || divide === 'frame';
  const b = divide === 'bottom' || divide === 'both' || divide === 'frame';
  const f = divide === 'frame';
  const t = divide === 'top' || f;
  const ins = inset === 'auto' ? (padding === 12 ? 12 : 16) : inset;
  return (
    <div layer-name="Section panel" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width: '100%', minWidth: 0, background: c.surface, borderRight: r ? hair : 'none', borderBottom: b ? hair : 'none', borderLeft: f ? hair : 'none', borderTop: t ? hair : 'none', ...style }}>
      <div layer-name="Header band" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, boxSizing: 'border-box', minHeight: header, flexShrink: 0, padding: '0 ' + ins + 'px', borderBottom: hair }}>
        <div layer-name="Heading" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <div layer-name="Title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap', flexShrink: 0 }}>{title}</div>
          {count && <CountPill theme={theme} count={count} />}
          {meta && <div layer-name="Meta" style={{ flex: '0 1 auto', minWidth: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'normal' }}>{meta}</div>}
        </div>
        <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>{actions}</div>
      </div>
      <div layer-name="Body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, boxSizing: 'border-box', padding }}>{children}</div>
    </div>
  );
}
