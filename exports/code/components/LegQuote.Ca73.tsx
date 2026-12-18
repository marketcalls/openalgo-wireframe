const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)' },
};

function ScalpRangeBar({
  theme = 'dark',
  low = '138.25',
  high = '191.80',
  openPct = 14.5,
  ltpPct = 86.1,
  empty = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Day low as printed, after "L: ". */
  low?: string;
  /** Day high as printed, before " :H". */
  high?: string;
  /**
   * Open marker along the low to high track.
   * @unit %
   * @min 0
   * @max 100
   */
  openPct?: number;
  /**
   * Last price marker along the low to high track.
   * @unit %
   * @min 0
   * @max 100
   */
  ltpPct?: number;
  /** No quote yet: one 1px line, no labels, no markers (as the source). */
  empty?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const label = { flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const track = c.pressed;
  if (empty) {
    return (
      <div layer-name="Range bar, no data" style={{ display: 'flex', alignItems: 'center', width: '100%', height: 16, ...style }}>
        <div layer-name="Line" style={{ flex: 1, height: 1, background: c.line }} />
      </div>
    );
  }
  return (
    <div layer-name="Range bar" style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: 16, ...style }}>
      <div layer-name="Low" style={label}>{'L: ' + low}</div>
      <div layer-name="Track area" style={{ position: 'relative', flex: 1, minWidth: 0, height: 16 }}>
        <div layer-name="Track" style={{ position: 'absolute', left: 0, right: 0, top: 6, height: 4, borderRadius: 2, background: track }} />
        <div layer-name={'Open marker, ' + openPct + '%'} style={{ boxSizing: 'border-box', position: 'absolute', left: 'calc(' + openPct + '% - 5px)', top: 3, width: 10, height: 10, borderRadius: 9999, background: c.surface, border: '2px solid ' + c.text3 }} />
        <svg layer-name={'Last price marker, ' + ltpPct + '%'} width="10" height="8" viewBox="0 0 10 8" style={{ position: 'absolute', left: 'calc(' + ltpPct + '% - 5px)', top: 8 }}>
          <path d="M5 0L10 8H0Z" fill={c.text} />
        </svg>
      </div>
      <div layer-name="High" style={label}>{high + ' :H'}</div>
    </div>
  );
}

const T2 = {
  dark: { text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)' },
  light: { text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)' },
  analyzer: { text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)' },
};
const LINE = { 12: '16px', 14: '20px', 18: '28px', 24: '32px', 30: '36px' };

function SignedValue({
  theme = 'dark',
  value = '+2,962.50',
  percent = '',
  size = 14,
  weight = 400,
  tone = 'auto', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The figure as shown, already signed and grouped, e.g. +2,962.50. Use -- when missing. */
  value?: string;
  /** Optional signed percent, e.g. +1.10%. Shown in brackets after the value. */
  percent?: string;
  size?: 12 | 14 | 18 | 24 | 30;
  weight?: 400 | 500;
  /** auto reads the sign: + is profit, - is loss, anything else is text. */
  tone?: 'auto' | 'profit' | 'loss' | 'neutral';
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const first = (value || '').replace('₹', '').trim().charAt(0);
  const missing = !value || value === '--';
  const col = missing ? c.text3 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : tone === 'neutral' ? c.text : first === '+' ? c.profit : first === '-' ? c.loss : c.text;
  return (
    <div layer-name="Signed value" style={{ display: 'flex', alignItems: 'baseline', gap: size >= 18 ? 8 : 4, flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: size, lineHeight: LINE[size], fontWeight: weight, color: col, whiteSpace: 'nowrap', ...style }}>
      <div layer-name="Value">{missing ? '--' : value}</div>
      {percent && !missing && <div layer-name="Percent" style={{ fontSize: size >= 18 ? 14 : size, lineHeight: size >= 18 ? '20px' : LINE[size], fontWeight: 400 }}>{'(' + percent + ')'}</div>}
    </div>
  );
}

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)' },
  light: { surface: 'var(--color-light-surface)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)' },
};

export default function LegQuote({
  theme = 'dark',
  title = 'Call (CE)',
  symbol = 'NIFTY29DEC2626000CE',
  showSymbol = true,
  last = '184.35',
  change = '+42.10',
  percent = '+29.60%',
  open = '146.00',
  low = '138.25',
  high = '191.80',
  openPct = 14.5,
  ltpPct = 86.1,
  empty = false,
  size = 'lg',
  action, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Ticker title: Call (CE), the underlying's name, Put (PE), Equity or Futures. Drawn as a micro label. */
  title?: string;
  /** Symbol line, never truncated. Empty hides it on a live quote and draws "--" while the quote is empty (no leg yet). */
  symbol?: string;
  /** Off for the underlying, whose title is already its symbol: no symbol line in any state, loading included (the source prints the name it already knows). */
  showSymbol?: boolean;
  last?: string;
  /** Signed change, e.g. +42.10. */
  change?: string;
  /** Signed percent, e.g. +29.60%. */
  percent?: string;
  /** Day open, printed as "O {open}": the O in the sans text3 (so it never reads as a zero in Geist Mono), the figure in mono. */
  open?: string;
  low?: string;
  high?: string;
  /** @unit % */
  openPct?: number;
  /** @unit % */
  ltpPct?: number;
  /** No quote yet: "--" price, no change, no O, a 1px line for the range. */
  empty?: boolean;
  /**
   * lg: desktop (price 30; title line, range, price line with O at its right).
   * md: tablet (price 24; O moves up to the end of the title line so a 312 column holds the symbol and the price line).
   * sm: phone row (title line with O at the right; the action slot (strike or underlying controls, 44) at the left of a 44 row and the price 18/28 over its change right aligned; the range bar last).
   */
  size?: 'lg' | 'md' | 'sm';
  /** lg and md: leg action at the right of the title line, e.g. Set Call SL. sm: the leg's own controls at the left of the 44 row, e.g. the Call Strike select. */
  action?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const lg = size === 'lg';
  const md = size === 'md';
  const sm = size === 'sm';
  const px = lg ? 30 : md ? 24 : 18;
  const lh = lg ? '36px' : md ? '32px' : '28px';
  const sym = !showSymbol ? '' : symbol === '' ? (empty ? '--' : '') : symbol;
  const openEl = !empty ? (
    <div layer-name="Open" style={{ display: 'flex', alignItems: 'baseline', justifyContent: md ? 'flex-end' : 'flex-start', gap: 4, flexShrink: 0, flex: md ? 1 : undefined, minWidth: md ? 0 : undefined, whiteSpace: 'nowrap' }}>
      <div layer-name="Open label" style={{ flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text3, whiteSpace: 'nowrap' }}>O</div>
      <div layer-name="Open value" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{open}</div>
    </div>
  ) : null;
  const titleLine = (
    <div layer-name="Title line" style={{ display: 'flex', alignItems: 'center', gap: 8, height: sm ? 20 : 24 }}>
      <div layer-name="Title" style={{ flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' }}>{title}</div>
      {sym !== '' && <div layer-name="Symbol" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: sym === '--' ? c.text3 : c.text2, whiteSpace: 'nowrap' }}>{sym}</div>}
      {!md && <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />}
      {!lg && openEl}
      {!sm && action}
    </div>
  );
  const rangeBar = <ScalpRangeBar theme={theme} low={low} high={high} openPct={openPct} ltpPct={ltpPct} empty={empty} />;
  const priceLine = (
    <div layer-name="Price line" style={{ display: 'flex', flexDirection: sm ? 'column' : 'row', alignItems: sm ? 'flex-end' : 'baseline', justifyContent: sm ? 'center' : undefined, gap: sm ? 0 : 12, height: sm ? 44 : lh, flexShrink: 0 }}>
      <div layer-name="Last price" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: px, lineHeight: lh, fontWeight: 500, letterSpacing: lg ? '-0.02em' : '0em', color: empty ? c.text3 : c.text, whiteSpace: 'nowrap' }}>{empty ? '--' : last}</div>
      {!empty && <SignedValue theme={theme} value={change} percent={percent} size={sm ? 12 : 14} />}
      {!sm && <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />}
      {lg && openEl}
    </div>
  );
  return (
    <div layer-name={'Leg quote, ' + title} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: lg ? 12 : 8, width: '100%', padding: lg ? 16 : md ? '12px 16px' : '8px 16px', background: c.surface, ...style }}>
      {titleLine}
      {sm ? (
        <div layer-name="Control row" style={{ display: 'flex', alignItems: 'center', gap: 12, height: 44 }}>
          {action}
          <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />
          {priceLine}
        </div>
      ) : rangeBar}
      {sm ? rangeBar : priceLine}
    </div>
  );
}
