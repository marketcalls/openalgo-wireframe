const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function PortfolioToolHeader({
  theme = 'dark',
  title = 'Portfolio Backtester',
  symbol = false,
  exchange = '',
  sub = 'Build a portfolio, set weights, pick a benchmark, and see how it would have performed. Costs and rebalancing are modelled, not assumed away.',
  subWidth = 720,
  padding = 16,
  actions, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Page heading, as the source prints it. */
  title?: string;
  /** Title is a symbol (mono 500), as on the SIP results page. */
  symbol?: boolean;
  /** Exchange code after a symbol title, in text3. Empty hides it. */
  exchange?: string;
  /** The source's sub line. Wraps to a second line instead of being cut. Empty hides it. */
  sub?: string;
  /**
   * Widest the sub line may run before it wraps.
   * @unit px
   */
  subWidth?: number;
  /** 16 on desktop, 12 on tablet and phone. */
  padding?: 12 | 16;
  /** Page actions at the right end, only those the page has today. At most one primary. */
  actions?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Page header" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, width: '100%', flexShrink: 0, padding, background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Title block" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div layer-name="Title row" style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <div layer-name="Title" style={{ fontFamily: symbol ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 24, lineHeight: '32px', fontWeight: symbol ? 500 : 600, fontStretch: symbol ? '100%' : '112.5%', letterSpacing: symbol ? '0em' : '-0.02em', color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
          {exchange ? <div layer-name="Exchange" style={{ fontFamily: 'var(--font-mono)', fontSize: 24, lineHeight: '32px', fontWeight: 400, color: c.text3, whiteSpace: 'nowrap' }}>{exchange}</div> : null}
        </div>
        {sub ? <div layer-name="Sub line" style={{ maxWidth: subWidth, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>{sub}</div> : null}
      </div>
      {actions ? (
        <div layer-name="Actions" style={{ display: 'flex', alignItems: 'flex-end', flexShrink: 0, gap: 8, minHeight: 32 }}>{actions}</div>
      ) : null}
    </div>
  );
}
