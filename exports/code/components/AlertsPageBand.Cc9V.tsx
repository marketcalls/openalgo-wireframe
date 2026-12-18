const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', rule: 'dashed' },
};

export default function AlertsPageBand({
  theme = 'dark',
  device = 'desktop',
  stack = false,
  lead,
  children = [
    <div key="d" layer-name="Description" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: 'var(--color-dark-text-2)' }}>Manage your Telegram bot for trade notifications</div>,
  ],
  actions, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Padding 16 on desktop, 12 on tablet and phone. On phone the actions drop under the description at full width. */
  device?: 'desktop' | 'tablet' | 'phone';
  /** true puts the lead (a back link) on its own line above the description. */
  stack?: boolean;
  /** Optional back control at the start of the band. */
  lead?: JSX.Element;
  /** The page's description, 14 / 20 text2. The h1 lives in the top bar, so the band never repeats it. */
  children?: JSX.Element[];
  /** The page's own actions at the right end (phone: under the description). Empty draws none. */
  actions?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const phone = device === 'phone';
  const pad = device === 'desktop' ? 16 : 12;
  return (
    <div layer-name="Page band" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', gap: phone ? 12 : 24, width: '100%', minHeight: 56, flexShrink: 0, padding: (stack ? (phone ? 4 : 12) : pad) + 'px ' + pad + 'px ' + pad + 'px', background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Lead and description" style={{ display: 'flex', flexDirection: stack ? 'column' : 'row', alignItems: stack ? 'flex-start' : 'center', gap: stack ? 4 : 12, flex: phone ? 'none' : 1, minWidth: 0 }}>
        {lead}
        <div layer-name="Description block" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, color: c.text2 }}>{children}</div>
      </div>
      {actions ? <div layer-name="Page actions" style={{ display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', gap: 8, flexShrink: 0 }}>{actions}</div> : null}
    </div>
  );
}
