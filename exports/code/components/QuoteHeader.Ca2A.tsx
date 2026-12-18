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
  dark: { raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)' },
  light: { raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)' },
};

function Skeleton({
  theme = 'dark',
  width = '100%',
  height = 12,
  on = 'surface',
  round = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Any CSS width: '100%', '64px', '40%'. */
  width?: string;
  /**
   * @unit px
   */
  height?: number;
  /** The ground it sits on. On raised or overlay grounds the block steps up to pressed. */
  on?: 'surface' | 'raised';
  /** Full radius, for avatars and dots. */
  round?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  return <div layer-name="Skeleton" style={{ flexShrink: 0, width, height, borderRadius: round ? 9999 : 4, background: on === 'raised' ? c.pressed : c.raised, ...style }} />;
}

const T3 = {
  dark: { line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', rule: 'solid' },
  light: { line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', rule: 'solid' },
  analyzer: { line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', rule: 'dashed' },
};

export default function QuoteHeader({
  theme = 'dark',
  symbol = 'RELIANCE',
  exchange = 'NSE',
  last = '1,543.25',
  change = '+16.85',
  changePct = '+1.10%',
  bid = '1,543.20',
  bidQty = '1,250',
  ask = '1,543.30',
  askQty = '980',
  loading = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  symbol?: string;
  exchange?: string;
  /** Last traded price. '--' when missing. */
  last?: string;
  /** Signed change. A leading minus turns the change line to loss. */
  change?: string;
  /** Signed percent change. '' hides it. */
  changePct?: string;
  bid?: string;
  /** '' hides the size. */
  bidQty?: string;
  ask?: string;
  askQty?: string;
  /** Skeleton blocks while the first quote is on its way. */
  loading?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const tone = change === '--' || change === '' ? c.text3 : change.charAt(0) === '-' ? c.loss : c.profit;
  const hair = '1px ' + c.rule + ' ' + c.line;
  const micro = { flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const delta = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: tone, whiteSpace: 'nowrap' };
  const cell = (label, price, qty, color, name, first) => (
    <div layer-name={name} style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 36, padding: '0 12px', borderLeft: first ? 'none' : hair }}>
      <div style={micro}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
        <div layer-name="Price" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color, whiteSpace: 'nowrap' }}>{price}</div>
        {qty !== '' && <div layer-name="Size" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{'x ' + qty}</div>}
      </div>
    </div>
  );
  return (
    <div layer-name="Quote header" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, border: hair, borderRadius: 6, overflow: 'hidden', ...style }}>
      {loading ? (
        <div layer-name="Loading" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, height: 101, boxSizing: 'border-box', justifyContent: 'center' }}>
          <Skeleton theme={theme} width="96px" height={16} on="raised" />
          <Skeleton theme={theme} width="128px" height={24} on="raised" />
        </div>
      ) : (
        <div layer-name="Quote" style={{ display: 'flex', flexDirection: 'column' }}>
          <div layer-name="Last row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, height: 64, padding: '0 12px' }}>
            <div layer-name="Instrument" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <div layer-name="Symbol" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{symbol}</div>
              <Tag theme={theme} label={exchange} />
            </div>
            <div layer-name="Last" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
              <div layer-name="Last price" style={{ fontFamily: 'var(--font-mono)', fontSize: 24, lineHeight: '32px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{last}</div>
              <div layer-name="Change" style={{ display: 'flex', gap: 8 }}>
                <div layer-name="Change value" style={delta}>{change}</div>
                {changePct !== '' && <div layer-name="Change percent" style={delta}>{changePct}</div>}
              </div>
            </div>
          </div>
          <div layer-name="Bid and ask" style={{ display: 'flex', borderTop: hair }}>
            {cell('Bid', bid, bidQty, c.buy, 'Bid', true)}
            {cell('Ask', ask, askQty, c.sell, 'Ask', false)}
          </div>
        </div>
      )}
    </div>
  );
}
