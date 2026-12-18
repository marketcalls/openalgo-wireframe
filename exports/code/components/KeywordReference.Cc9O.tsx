const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

function Tag({
  theme = 'dark',
  label = 'NSE',
  tone = 'neutral',
  variant = 'soft',
  mono = true,
  ground = 'surface', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  label?: string;
  tone?: 'neutral' | 'accent' | 'profit' | 'loss' | 'buy' | 'sell' | 'warning' | 'info';
  /** soft: tinted ground. solid: full fill. outline: 1px outline, no ground. */
  variant?: 'soft' | 'solid' | 'outline';
  /** Mono for codes (NSE, BUY, MIS, LIMIT), sans for words. */
  mono?: boolean;
  /**
   * The ground the tag sits on. surface: a neutral soft tag fills raised. canvas (toolbar bands, top bar,
   * status strip, footers): a neutral soft tag fills surface with a 1px line, as controls on canvas do, because
   * in Live light raised (#F6F6F6) is lighter than canvas (#F5F5F5) and the tag would lose its ground
   * (owner decision 20).
   */
  ground?: 'surface' | 'canvas';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const onCanvas = ground === 'canvas';
  const strong = { neutral: c.text2, accent: c.accent, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell, warning: c.warning, info: c.info }[tone];
  const neutralSoft = onCanvas ? c.surface : c.raised;
  const soft = { neutral: neutralSoft, accent: c.accentSoft, profit: c.profitSoft, loss: c.lossSoft, buy: c.buySoft, sell: c.sellSoft, warning: c.warningSoft, info: mix(c.info, 16) }[tone];
  const onSolid = tone === 'neutral' ? c.onInk : tone === 'accent' ? c.onAccent : c.onFill;
  const bg = variant === 'soft' ? soft : variant === 'solid' ? (tone === 'neutral' ? c.ink : strong) : 'transparent';
  const fg = variant === 'solid' ? onSolid : strong;
  const canvasLine = variant === 'soft' && tone === 'neutral' && onCanvas;
  const border = variant === 'outline' || canvasLine ? '1px solid ' + (tone === 'neutral' ? c.line : mix(strong, 40)) : '1px solid transparent';
  return (
    <div layer-name="Tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 20, padding: '0 6px', borderRadius: 4, background: bg, border, color: fg, fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{label}</div>
  );
}

const T2 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', rule: 'dashed' },
};

const KEYS = [
  ['BUY', 'buy', 'Open long position'],
  ['SELL', 'sell', 'Close long position'],
  ['SHORT', 'sell', 'Open short position'],
  ['COVER', 'buy', 'Close short position'],
];
const EXAMPLES = [
  ['BUY - RSI Oversold Stocks', 'BUY'],
  ['SELL Signal - Moving Average Cross', 'SELL'],
  ['SHORT - Bearish Breakout', 'SHORT'],
];

export default function KeywordReference({
  theme = 'dark',
  layout = 'row',
  cellsWidth = 720, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** row: four keyword cells left and the examples right (desktop). wide: four cells across the full width, examples under them (tablet landscape). stack: cells 2 x 2 with the examples under them (phone). */
  layout?: 'row' | 'wide' | 'stack';
  /**
   * row only: width of the four keyword cells together. 720 keeps every caption on one line.
   * @unit px
   */
  cellsWidth?: number;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const stack = layout === 'stack';
  const wide = layout === 'wide';
  const p = stack || wide ? 12 : 16;
  const cell = (k, i) => (
    <div key={k[0]} layer-name={'Keyword, ' + k[0]} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, flex: 1, minWidth: 0, padding: p, borderRight: (stack ? i % 2 === 0 : i < 3) ? hair : 'none', borderBottom: stack && i < 2 ? hair : 'none' }}>
      <Tag theme={theme} label={k[0]} tone={k[1]} variant="soft" mono />
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap' }}>{k[2]}</div>
    </div>
  );
  const cells = stack ? (
    <div layer-name="Keyword cells" style={{ display: 'flex', flexDirection: 'column', width: '100%', borderBottom: hair }}>
      <div style={{ display: 'flex' }}>{KEYS.slice(0, 2).map((k, i) => cell(k, i))}</div>
      <div style={{ display: 'flex' }}>{KEYS.slice(2).map((k, i) => cell(k, i + 2))}</div>
    </div>
  ) : wide ? (
    <div layer-name="Keyword cells" style={{ display: 'flex', width: '100%', borderBottom: hair }}>{KEYS.map(cell)}</div>
  ) : (
    <div layer-name="Keyword cells" style={{ display: 'flex', width: cellsWidth, flexShrink: 0, borderRight: hair }}>{KEYS.map(cell)}</div>
  );
  const examples = (
    <div layer-name="Examples" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0, padding: p }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>Example Alert Names:</div>
      <div layer-name="Example list" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {EXAMPLES.map((e) => (
          <div key={e[0]} layer-name="Example" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>
            {'• '}<span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: c.text }}>{'"' + e[0] + '"'}</span>{' → triggers ' + e[1] + ' orders'}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div layer-name="Keyword reference" style={{ display: 'flex', flexDirection: stack || wide ? 'column' : 'row', alignItems: 'stretch', width: '100%', background: c.surface, ...style }}>
      {cells}
      {examples}
    </div>
  );
}
