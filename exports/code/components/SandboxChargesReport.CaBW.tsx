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

function SectionPanel({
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

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

function SandboxPanel({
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
  const c = T3[theme];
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

const T4 = {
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
  const c = T4[theme];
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

const T5 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)' },
};

function StatusPill({
  theme = 'dark',
  label = 'open',
  tone = 'working',
  plate = false,
  case: letterCase = 'raw', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The broker's own status word, as the server sends it. */
  label?: string;
  /** working: open and pending (text2 dot in every look, never the accent). done: complete. failed: rejected. warning: needs attention. off: cancelled, expired. unknown: any other word. */
  tone?: 'working' | 'done' | 'failed' | 'warning' | 'off' | 'unknown';
  /** Adds a raised pill ground, for use outside tables. */
  plate?: boolean;
  /**
   * raw prints the label exactly as passed, as the page receives it from the server (Order Book lowercase, Order Stream uppercase).
   * sentence, upper and lower recase it.
   * @option raw As sent
   * @option sentence Sentence case
   * @option upper Uppercase
   * @option lower Lowercase
   */
  case?: 'raw' | 'sentence' | 'upper' | 'lower';
} & { style?: React.CSSProperties }) {
  const c = T5[theme];
  const dot = { working: c.text2, done: c.profit, failed: c.loss, warning: c.warning, off: c.text3, unknown: 'transparent' }[tone];
  const recase = (s) => (letterCase === 'upper' ? s.toUpperCase() : letterCase === 'lower' ? s.toLowerCase() : letterCase === 'sentence' ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const words = label ? recase(label) : 'Unknown';
  return (
    <div layer-name="Status pill" style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, boxSizing: 'border-box', height: 20, padding: plate ? '0 8px' : 0, borderRadius: 9999, background: plate ? c.raised : 'transparent', border: plate ? '1px solid ' + c.line : 'none', color: c.text, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, whiteSpace: 'nowrap', ...style }}>
      <div layer-name="Dot" style={{ boxSizing: 'border-box', width: 6, height: 6, borderRadius: 9999, flexShrink: 0, background: dot, border: tone === 'unknown' ? '1px solid ' + c.edge : 'none' }} />
      <div layer-name="Label">{words}</div>
    </div>
  );
}

const P = {
  'above-series': 'M3 3h10M8 14V7M5 10l3-3 3 3',
  'account': 'M6 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM3 14a5 4 0 0 1 10 0',
  'autosave': 'M3 8A5 5 0 0 1 12 5M12 2v3H9M13 8A5 5 0 0 1 4 11M4 14v-3h3',
  'axes': 'M3 2v11h11M3 6h2M3 10h2M7 13v-2M11 13v-2',
  'back': 'M2 2h6v5H2zM11 2v12M8 11l3 3 3-3',
  'behind-series': 'M3 13h10M8 2v7M5 6l3 3 3-3',
  'bell': 'M4 11V7a4 4 0 0 1 8 0v4M2 11h12M7 14h2',
  'bell-off': 'M4 11V7a4 4 0 0 1 8 0v4M2 11h12M7 14h2M2 2l12 12',
  'bold': 'M4 2h5a3 3 0 0 1 0 6H4zM4 8h6a3 3 0 0 1 0 6H4z',
  'bracket': 'M2 8h12M4 3h8M4 13h8M8 3v10',
  'brush': 'M14 2 9 7M9 7 7 5M9 7l-2 4-4 2 2-4z',
  'buy': 'M8 3l6 9H2z',
  'calendar': 'M2 4h12v10H2zM2 7h12M6 2v3M10 2v3M5 10h2',
  'camera': 'M2 5h3l1-2h4l1 2h3v8H2zM7 9a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'capture-grid': 'M2 5 2 2 5 2M11 2 14 2 14 5M14 11 14 14 11 14M5 14 2 14 2 11M6 6h0M10 6h0M6 10h0M10 10h0',
  'chart-area': 'M2 14V10l4-5 3 3 5-6v12z',
  'chart-bar': 'M5 2 5 14M2 5 5 5M5 11 8 11M11 3 11 12M8 9 11 9M11 5 14 5',
  'chart-baseline': 'M2 8h12M2 12 6 4 10 12 14 5',
  'chart-candlestick': 'M5 2 5 5M3 5h4v6H3zM5 11 5 14M12 3 12 13M11 5 11 11M13 5 13 11',
  'chart-column': 'M3 14 3 9M6 14 6 5M9 14 9 8M12 14 12 3',
  'chart-heikin-ashi': 'M3 8h4v6H3zM5 6 5 8M9 4h4v7H9zM11 2 11 4',
  'chart-high-low': 'M4 3 4 11M8 5 8 14M12 2 12 9',
  'chart-histogram': 'M2 8h12M4 8 4 4M7 8 7 2M10 8 10 12M13 8 13 14',
  'chart-hlc-area': 'M2 6 6 4 10 6 14 3V9l-4 3-4-2-4 2z',
  'chart-hollow-candle': 'M5 2 5 4M3 4h4v5H3zM5 9 5 12M11 4 11 7M9 7h4v5H9zM11 12 11 14',
  'chart-kagi': 'M3 13V5h4v6h3V3h3v7',
  'chart-line': 'M2 12 6 6 9 10 14 3',
  'chart-line-break': 'M2 9 6 9 6 14 2 14zM6 4 10 4 10 9 6 9zM10 7 14 7 14 11 10 11z',
  'chart-line-markers': 'M2 10 5 5 10 11 14 4M3 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'chart-point-figure': 'M2 2 6 6M6 2 2 6M2 8 6 12M6 8 2 12M9 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM9 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'chart-range-bars': 'M3 9 4 9 4 14 3 14zM7 6 8 6 8 11 7 11zM11 3 12 3 12 8 11 8z',
  'chart-renko': 'M2 10 6 10 6 14 2 14zM6 6 10 6 10 10 6 10zM10 2 14 2 14 6 10 6z',
  'chart-step': 'M2 12h3V8h4v3h3V4h2',
  'chart-volume-candle': 'M4 3 4 13M3 5 3 10M5 5 5 10M8 4h6v7H8zM11 2 11 4M11 11 11 14',
  'check': 'M3 8l4 4 6-8',
  'chevron-down': 'M3 6l5 5 5-5',
  'chevron-left': 'M10 3 5 8l5 5',
  'chevron-right': 'M6 3l5 5-5 5',
  'chevron-up': 'M3 10l5-5 5 5',
  'chevrons-left': 'M8 4 4 8l4 4M12 4 8 8l4 4',
  'chevrons-right': 'M4 4l4 4-4 4M8 4l4 4-4 4',
  'clock': 'M3 8a5 5 0 0 0 10 0a5 5 0 0 0 -10 0zM8 6v2h2',
  'close': 'M3 3l10 10M13 3 3 13',
  'close-position': 'M9 2H2v12h7M6 8h8M11 5l3 3-3 3',
  'compare': 'M2 7 6 3 10 6 14 2M2 14 6 10 10 12 14 8',
  'coordinates': 'M3 2v11h11M10 6h0M3 6h4M10 13v-4',
  'copy': 'M6 6h8v8H6zM10 6V2H2v8h4',
  'crosshair': 'M4 8a4 4 0 0 0 8 0a4 4 0 0 0 -8 0zM8 2 8 4M8 12 8 14M2 8 4 8M12 8 14 8',
  'cursor': 'M4 2v10l3-2 2 4 2-1-2-4h4z',
  'dom-ladder': 'M4 2v12M12 2v12M4 5h8M4 8h8M4 11h8',
  'download': 'M8 2v9M4 7l4 4 4-4M2 14h12',
  'drawing-sync': 'M4 12 12 4M3 12a1 1 0 0 0 2 0a1 1 0 0 0 -2 0zM11 4a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'duplicate': 'M8 8h6v6H8zM5 2v6M2 5h6',
  'eraser': 'M2 10 8 4l6 6-4 4H6zM5 7l6 6',
  'error': 'M8 2l6 6-6 6-6-6zM8 5v2M8 10h0',
  'eye': 'M2 8c2-3 4-5 6-5s4 2 6 5c-2 3-4 5-6 5s-4-2-6-5zM7 8a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'eye-off': 'M2 8c2-3 4-5 6-5s4 2 6 5c-2 3-4 5-6 5s-4-2-6-5zM3 3l10 10',
  'fill': 'M8 2l4 6a4 4 0 1 1-8 0z',
  'fit': 'M2 8h12M5 5 2 8l3 3M11 5l3 3-3 3',
  'folder': 'M2 3h4l2 2h6v8H2z',
  'front': 'M2 9h6v5H2zM11 14V2M8 5l3-3 3 3',
  'fullscreen': 'M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4',
  'fullscreen-exit': 'M6 2v4H2M14 6h-4V2M10 14v-4h4M2 10h4v4',
  'globe': 'M2 8a6 6 0 0 0 12 0a6 6 0 0 0 -12 0zM8 2a3 6 0 0 0 0 12a3 6 0 0 0 0-12M2 8h12',
  'grid': 'M2 2h12v12H2zM2 8h12M8 2v12',
  'grip': 'M6 4h0M10 4h0M6 8h0M10 8h0M6 12h0M10 12h0',
  'indicators': 'M4 14V5a2 2 0 0 1 2-2h1M2 7h4M9 8l5 6M14 8l-5 6',
  'info': 'M2 8a6 6 0 0 0 12 0a6 6 0 0 0 -12 0zM8 5h0M8 8v3',
  'italic': 'M7 2h6M3 14h6M10 2 6 14',
  'keyboard': 'M2 3h12v10H2zM5 6h0M8 6h0M11 6h0M5 10h6',
  'layout': 'M2 2 6 2 6 14 2 14zM10 2 14 2 14 6 10 6zM10 10 14 10 14 14 10 14z',
  'legend': 'M2 4h8M2 8h12M2 12h9',
  'line-dashed': 'M3 8h2M11 8h2',
  'line-dotted': 'M2 8h0M6 8h0M10 8h0M14 8h0',
  'line-mixed': 'M2 5h12M3 11h2M11 11h2',
  'link': 'M6 5H5a3 3 0 0 0 0 6h1M10 5h1a3 3 0 0 1 0 6h-1M6 8h4',
  'link-group': 'M2 3h4v10H2zM10 3h4v10h-4zM6 8h4',
  'lock': 'M3 8h10v6H3zM5 8V6a3 3 0 0 1 6 0v2',
  'magnet': 'M4 5v3a4 4 0 0 0 8 0V5M3 2h2v2H3zM11 2h2v2h-2z',
  'market-closed': 'M8 2A4 4 0 1 0 12 6 4 4 0 0 1 8 2zM2 13h12',
  'market-holiday': 'M2 4h12v10H2zM6 2v3M10 2v3M6 8l4 4M10 8l-4 4',
  'market-open': 'M6 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 2 8 3M2 8 3 8M13 8 14 8M3 3 4 4M13 3 12 4M2 13h12',
  'market-post': 'M2 13h12M6 13a2 2 0 0 1 4 0M8 3v5M5 5l3 3 3-3',
  'market-pre': 'M2 13h12M5 13a3 3 0 0 1 6 0M8 7V2M5 5l3-3 3 3',
  'maximize': 'M10 6 14 2M11 2h3v3M6 10 2 14M2 11v3h3',
  'measure': 'M2 5h12v6H2zM5 5v3M8 5v2M11 5v3',
  'minus': 'M2 8h12',
  'moon': 'M12 11A5 5 0 1 1 5 4a7 7 0 0 0 7 7z',
  'more': 'M8 3h0M8 8h0M8 13h0',
  'news': 'M4 12V3h10v10H3a1 1 0 0 1-1-1V6h2M7 6h4M7 9h4',
  'palette': 'M8 14A6 6 0 1 1 14 8L10 10zM5 8h0M7 5h0M10 5h0',
  'panels': 'M2 3h12v10H2zM2 8h12M7 3v10',
  'paste': 'M3 3h10v11H3zM6 2h4v2H6zM6 8h4M6 11h4',
  'pause': 'M4 3h1v10H4zM11 3h1v10h-1z',
  'pin': 'M5 2h6M6 2v5l-2 3h8l-2-3V2M8 10v4',
  'pin-filled': 'M5 2h6M6 2h4v5l2 3H4l2-3zM8 10v4',
  'play': 'M5 3v10l8-5z',
  'plus': 'M8 2v12M2 8h12',
  'recent': 'M6 12A5 5 0 1 0 4 8M6 6 4 8 2 6M9 6v2h2',
  'record': 'M4 8a4 4 0 0 0 8 0a4 4 0 0 0 -8 0z',
  'redo': 'M13 6H6a4 4 0 0 0 0 8h4M10 3l3 3-3 3',
  'refresh': 'M10 12A5 5 0 1 1 12 8M10 6l2 2 2-2',
  'rename': 'M9 5H2v6h7M12 3v10M10 3h4M10 13h4',
  'replay': 'M8 3v10L2 8zM14 3v10L8 8z',
  'restore': 'M13 3 9 7M12 7H9V4M3 13l4-4M4 9h3v3',
  'reverse': 'M5 13V3M2 6l3-3 3 3M11 3v10M8 10l3 3 3-3',
  'save': 'M2 2h9l3 3v9H2zM5 2v4h5V2M5 14v-4h6v4',
  'save-as': 'M9 14H2V2h9l3 3v4M12 10v4M10 12h4',
  'scale-auto': 'M8 2v12M5 5l3-3 3 3M5 11l3 3 3-3',
  'scale-log': 'M2 2v12h12M4 12C8 11 11 8 13 3',
  'scale-percent': 'M13 3 3 13M2 4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'search': 'M7 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 11l3 3',
  'sell': 'M8 13 2 4h12z',
  'settings': 'M2 5h12M2 11h12M3 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM9 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'star': 'M8 2l2 4h4l-3 3 1 5-4-3-4 3 1-5-3-3h4z',
  'star-filled': 'M8 2l4 12-10-8h12L4 14z',
  'step-back': 'M13 3v10L7 8zM4 3v10',
  'step-forward': 'M3 3v10l6-5zM12 3v10',
  'stop': 'M4 4h8v8H4z',
  'sun': 'M6 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 2 8 3M8 13 8 14M2 8 3 8M13 8 14 8M3 3 4 4M12 12 13 13M13 3 12 4M3 13 4 12',
  'swap': 'M2 5h11M10 2l3 3-3 3M14 11H3M6 8l-3 3 3 3',
  'template': 'M2 2h12v4H2zM2 9h5v5H2zM10 9h4M10 12h4',
  'text': 'M3 5V3h10v2M8 3v10M6 13h4',
  'time-range': 'M3 4v8M13 4v8M3 8h10',
  'trading': 'M2 11l4-4 3 2 5-5M11 4h3v3M2 14h12',
  'trash': 'M2 4h12M6 4V2h4v2M3 4l1 10h8l1-10',
  'undo': 'M3 6h7a4 4 0 0 1 0 8H6M6 3 3 6l3 3',
  'unlink': 'M6 5H5a3 3 0 0 0 0 6h1M10 5h1a3 3 0 0 1 0 6h-1M8 2v1M8 13v1',
  'unlock': 'M3 8h10v6H3zM8 8V5a3 3 0 0 0-6 0',
  'warning': 'M8 2l6 12H2zM8 7v1M8 11h0',
  'watchlist': 'M3 4h0M3 8h0M3 12h0M6 4h8M6 8h8M6 12h8',
};
const SOLID = { 'star-filled': true, 'pin-filled': true };

// A dot in the source data is a zero-length stroke ("M8 3h0"), which relies
// on a round cap to show. Paper draws those almost invisibly, so every dot is
// drawn as a filled circle 2.6 CSS px across at any size (the weight of the
// lucide dot at 16px), so "more" reads as heavily as "plus".
function dotsOf(d) {
  const out = [];
  const re = /M(-?[\d.]+)[ ,](-?[\d.]+)h0/g;
  let m = re.exec(d);
  while (m) {
    out.push([Number(m[1]), Number(m[2])]);
    m = re.exec(d);
  }
  return out;
}

function Glyph({
  name = 'indicators',
  size = 16,
  color = 'var(--color-dark-text)', style,
}: {
  name?: 'above-series' | 'account' | 'autosave' | 'axes' | 'back' | 'behind-series' | 'bell' | 'bell-off' | 'bold' | 'bracket' | 'brush' | 'buy' | 'calendar' | 'camera' | 'capture-grid' | 'chart-area' | 'chart-bar' | 'chart-baseline' | 'chart-candlestick' | 'chart-column' | 'chart-heikin-ashi' | 'chart-high-low' | 'chart-histogram' | 'chart-hlc-area' | 'chart-hollow-candle' | 'chart-kagi' | 'chart-line' | 'chart-line-break' | 'chart-line-markers' | 'chart-point-figure' | 'chart-range-bars' | 'chart-renko' | 'chart-step' | 'chart-volume-candle' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevrons-left' | 'chevrons-right' | 'clock' | 'close' | 'close-position' | 'compare' | 'coordinates' | 'copy' | 'crosshair' | 'cursor' | 'dom-ladder' | 'download' | 'drawing-sync' | 'duplicate' | 'eraser' | 'error' | 'eye' | 'eye-off' | 'fill' | 'fit' | 'folder' | 'front' | 'fullscreen' | 'fullscreen-exit' | 'globe' | 'grid' | 'grip' | 'indicators' | 'info' | 'italic' | 'keyboard' | 'layout' | 'legend' | 'line-dashed' | 'line-dotted' | 'line-mixed' | 'link' | 'link-group' | 'lock' | 'magnet' | 'market-closed' | 'market-holiday' | 'market-open' | 'market-post' | 'market-pre' | 'maximize' | 'measure' | 'minus' | 'moon' | 'more' | 'news' | 'palette' | 'panels' | 'paste' | 'pause' | 'pin' | 'pin-filled' | 'play' | 'plus' | 'recent' | 'record' | 'redo' | 'refresh' | 'rename' | 'replay' | 'restore' | 'reverse' | 'save' | 'save-as' | 'scale-auto' | 'scale-log' | 'scale-percent' | 'search' | 'sell' | 'settings' | 'star' | 'star-filled' | 'step-back' | 'step-forward' | 'stop' | 'sun' | 'swap' | 'template' | 'text' | 'time-range' | 'trading' | 'trash' | 'undo' | 'unlink' | 'unlock' | 'warning' | 'watchlist';
  /**
   * @unit px
   */
  size?: number;
  /**
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const d = P[name];
  const line = Math.round((1.3 * 16 * 1000) / size) / 1000;
  const dots = d ? dotsOf(d) : [];
  const rest = d ? d.replace(/M(-?[\d.]+)[ ,](-?[\d.]+)h0/g, '') : '';
  const r = Math.round((1.3 * 16 * 1000) / size) / 1000;
  return (
    <svg layer-name="Glyph" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {d ? (rest !== '' ? <path d={rest} fill={SOLID[name] ? color : 'none'} /> : null) : <path d="M3 3h10v10H3z" strokeDasharray="1 2.5" />}
      {dots.map((p, i) => (
        <circle key={i} layer-name="Dot" cx={p[0]} cy={p[1]} r={r} fill={color} stroke="none" />
      ))}
    </svg>
  );
}

const T6 = {
  dark: { text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)' },
  light: { text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)' },
  analyzer: { text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)' },
};

function SymbolCell({
  theme = 'dark',
  symbol = 'RELIANCE',
  exchange = 'NSE',
  size = 14,
  link = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  symbol?: string;
  /** Exchange code for the neutral tag. Empty hides the tag (when the table has its own Exchange column). */
  exchange?: string;
  /** 12 in 28px rows, 14 elsewhere. */
  size?: 12 | 14;
  /** Adds the chart glyph after the symbol, for symbols that open the chart. */
  link?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T6[theme];
  return (
    <div layer-name="Symbol cell" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, maxWidth: '100%', ...style }}>
      <div layer-name="Symbol" style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', fontSize: size, lineHeight: size === 12 ? '16px' : '20px', fontWeight: 500, color: c.text }}>{symbol}</div>
      {link && <Glyph name="chart-candlestick" size={16} color={c.text3} />}
      {exchange && <Tag theme={theme} label={exchange} />}
    </div>
  );
}

const T7 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', rule: 'dashed' },
};

function SandboxTable({
  theme = 'dark',
  columns = [
    { label: 'Symbol', kind: 'symbol' },
    { label: 'Qty', width: 64, align: 'right', kind: 'number' },
    { label: 'Last Updated', width: 96, kind: 'code' },
  ],
  rows = [
    [{ s: 'RELIANCE' }, '250', { lines: ['2026-12-17', '14:35:00'] }],
  ],
  density = 36,
  inset = 12,
  footer = { label: '', span: 0, cells: [] }, style: style2,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** width in px; leave it out for the one column that takes the spare width. */
  columns?: { label: string; width?: number; align?: 'left' | 'right'; kind?: 'text' | 'code' | 'symbol' | 'number' | 'signed' | 'tag' | 'status' }[];
  /**
   * One array per row in column order. A value is a string, { v, tone, strong }, { s } for a symbol, { label, tone, variant } for a tag or status,
   * or { lines: [first, second] } for a figure set on two 12px lines inside the same row height (a date over its time).
   */
  rows?: (string | { v?: string; tone?: string; strong?: boolean; s?: string; e?: string; link?: boolean; label?: string; variant?: string; lines?: string[] })[][];
  /** Row height. 32 and 36 use 14px text. */
  density?: 32 | 36;
  /** Distance from the table edge to the first and last cell content (12 on tablet). */
  inset?: 12 | 16;
  /** Totals row: label right aligned across the first span columns. span 0 hides it. */
  footer?: { label: string; span: number; cells: string[] };
} & { style?: React.CSSProperties }) {
  const c = T7[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const edge = inset - 8;
  const toneOf = { muted: c.text2, buy: c.buy, sell: c.sell, profit: c.profit, loss: c.loss };
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };
  const box = (ci, child) => {
    const col = columns[ci];
    const afterNumber = ci > 0 && columns[ci - 1].align === 'right' && (col.align || 'left') === 'left';
    return (
      <div key={ci} layer-name="Cell" style={{ display: 'flex', alignItems: 'center', justifyContent: col.align === 'right' ? 'flex-end' : 'flex-start', boxSizing: 'border-box', width: col.width, flex: col.width ? 'none' : 1, flexShrink: col.width ? 0 : 1, minWidth: 0, padding: afterNumber ? '0 8px 0 16px' : '0 8px', overflow: 'hidden' }}>{child}</div>
    );
  };
  const txt = (s, style) => <div style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 14, lineHeight: '20px', ...style }}>{s}</div>;
  const cell = (ci, v) => {
    const col = columns[ci];
    const kind = col.kind || 'text';
    if (v === undefined || v === null || v === '') return box(ci, null);
    const o = typeof v === 'object' ? v : { v };
    if (o.lines) {
      return box(ci, (
        <div layer-name="Two lines" style={{ display: 'flex', flexDirection: 'column', alignItems: col.align === 'right' ? 'flex-end' : 'flex-start' }}>
          {o.lines.map((l, i) => <div key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: i === 0 ? c.text2 : c.text3, whiteSpace: 'nowrap' }}>{l}</div>)}
        </div>
      ));
    }
    const s = o.v === undefined ? '' : String(o.v);
    const w = o.strong ? 500 : 400;
    if (kind === 'symbol') return box(ci, <SymbolCell theme={theme} symbol={o.s || s} exchange={o.e || ''} link={!!o.link} size={14} />);
    if (kind === 'tag') {
      const label = o.label || s;
      return box(ci, <Tag theme={theme} label={label} tone={o.tone || (label === 'BUY' ? 'buy' : label === 'SELL' ? 'sell' : 'neutral')} variant={o.variant || 'soft'} />);
    }
    if (kind === 'status') return box(ci, <StatusPill theme={theme} label={o.label || s} tone={o.tone || 'unknown'} />);
    if (kind === 'number' || kind === 'signed') {
      const first = s.charAt(0);
      const auto = kind === 'signed' ? (first === '+' ? c.profit : first === '-' && s !== '--' ? c.loss : c.text) : c.text;
      return box(ci, txt(s, { fontFamily: 'var(--font-mono)', fontWeight: w, color: s === '--' ? c.text3 : toneOf[o.tone] || auto }));
    }
    if (kind === 'code') return box(ci, txt(s, { fontFamily: 'var(--font-mono)', fontWeight: w, color: toneOf[o.tone] || c.text2 }));
    return box(ci, txt(s, { fontFamily: 'var(--font-sans)', fontWeight: w, color: toneOf[o.tone] || c.text }));
  };
  const strong = (v) => (typeof v === 'string' && v ? { v, strong: true } : v);
  const hasFoot = !!(footer && footer.span > 0);
  return (
    <div layer-name="Table" style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, ...style2 }}>
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: 32, flexShrink: 0, padding: '0 ' + edge + 'px', background: c.raised, borderBottom: hair }}>
        {columns.map((col, i) => box(i, <div style={{ ...micro, color: c.text3, overflow: 'hidden', textOverflow: 'ellipsis' }}>{col.label}</div>))}
      </div>
      {rows.map((row, r) => (
        <div key={r} layer-name="Row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: density, flexShrink: 0, padding: '0 ' + edge + 'px', borderBottom: r === rows.length - 1 && !hasFoot ? 'none' : '1px solid ' + c.grid }}>
          {columns.map((col, i) => cell(i, row[i]))}
        </div>
      ))}
      {hasFoot ? (
        <div layer-name="Footer row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: density, flexShrink: 0, padding: '0 ' + edge + 'px', background: c.raised, borderTop: hair }}>
          <div layer-name="Footer label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flex: 1, minWidth: 0, padding: '0 8px', fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap' }}>{footer.label}</div>
          {columns.slice(footer.span).map((col, i) => cell(i + footer.span, strong((footer.cells || [])[i])))}
        </div>
      ) : null}
    </div>
  );
}

const T8 = {
  dark: { surface: 'var(--color-dark-surface)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)' },
  light: { surface: 'var(--color-light-surface)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)' },
};

function SandboxListRow({
  theme = 'dark',
  lead = 'RELIANCE',
  leadSans = false,
  tags = [{ label: 'NSE' }, { label: 'MIS' }],
  status = { label: '', tone: 'unknown' },
  value = { k: 'All-Time P&L', t: '+1,250.00', tone: 'auto' },
  lines = [
    { left: [{ k: 'Qty', t: '250' }, { k: 'Avg Price', t: '1,531.40' }], right: [{ k: 'LTP', t: '1,543.25' }] },
    { left: [{ k: 'Last Updated', t: '2026-12-17 14:35:00', tone: 'text2' }] },
  ],
  last = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Line 1 lead: a symbol or a date, mono 14 medium. */
  lead?: string;
  /** Set the lead in sans (a segment name). */
  leadSans?: boolean;
  /** Tags after the lead on line 1 (exchange, product, action). */
  tags?: { label: string; tone?: 'neutral' | 'buy' | 'sell'; variant?: 'soft' | 'solid' | 'outline' }[];
  /** Status word at line 1 right, in place of the value. Empty label for none. */
  status?: { label: string; tone: 'working' | 'done' | 'failed' | 'off' | 'unknown' };
  /** Line 1 right: the row's main figure, with its column label before it. Empty t for none. */
  value?: { k?: string; t: string; tone?: 'auto' | 'text' | 'profit' | 'loss' };
  /** Further lines: labelled figures at the left and the right. Each label sits right before its value. tone auto colours by sign. */
  lines?: { left: { k?: string; t?: string; tone?: 'auto' | 'text' | 'text2' | 'text3' | 'profit' | 'loss'; tag?: string; tagTone?: 'neutral' | 'buy' | 'sell'; tagVariant?: 'soft' | 'solid' | 'outline'; sans?: boolean }[]; right?: { k?: string; t?: string; tone?: 'auto' | 'text' | 'text2' | 'text3' | 'profit' | 'loss'; sans?: boolean }[] }[];
  /** Drops the bottom separator. */
  last?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T8[theme];
  const col = (t, tone) => {
    if (tone === 'auto') {
      const f = (t || '').charAt(0);
      return f === '+' ? c.profit : f === '-' ? c.loss : c.text;
    }
    return { text: c.text, text2: c.text2, text3: c.text3, profit: c.profit, loss: c.loss }[tone || 'text'];
  };
  const item = (s, i) => s.tag ? (
    <Tag key={'g' + i} theme={theme} label={s.tag} tone={s.tagTone || (s.tag === 'BUY' ? 'buy' : s.tag === 'SELL' ? 'sell' : 'neutral')} variant={s.tagVariant || 'soft'} />
  ) : (
    <div key={'p' + i} layer-name={s.k || 'Figure'} style={{ display: 'flex', alignItems: 'baseline', gap: 4, flexShrink: 0 }}>
      {s.k ? <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{s.k}</div> : null}
      {s.t ? <div layer-name="Value" style={{ fontFamily: s.sans ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: col(s.t, s.tone), whiteSpace: 'nowrap' }}>{s.t}</div> : null}
    </div>
  );
  const hasStatus = !!(status && status.label);
  const hasValue = !!(value && value.t);
  return (
    <div layer-name="List row" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 4, width: '100%', flexShrink: 0, padding: '12px 12px 11px', background: c.surface, borderBottom: last ? 'none' : '1px solid ' + c.grid, ...style }}>
      <div layer-name="Line 1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 20 }}>
        <div layer-name="Lead" style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <div style={{ minWidth: 0, fontFamily: leadSans ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead}</div>
          {tags.map((t, i) => <Tag key={'t' + i} theme={theme} label={t.label} tone={t.tone || (t.label === 'BUY' ? 'buy' : t.label === 'SELL' ? 'sell' : 'neutral')} variant={t.variant || 'soft'} />)}
        </div>
        {hasStatus ? <StatusPill theme={theme} label={status.label} tone={status.tone} /> : hasValue ? (
          <div layer-name={value.k || 'Value'} style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexShrink: 0 }}>
            {value.k ? <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{value.k}</div> : null}
            <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: col(value.t, value.tone), whiteSpace: 'nowrap' }}>{value.t}</div>
          </div>
        ) : null}
      </div>
      {lines.map((ln, i) => (
        <div key={i} layer-name={'Line ' + (i + 2)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 16 }}>
          <div layer-name="Left" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', rowGap: 4, columnGap: 12, minWidth: 0 }}>{ln.left.map(item)}</div>
          {ln.right && ln.right.length ? <div layer-name="Right" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>{ln.right.map(item)}</div> : null}
        </div>
      ))}
    </div>
  );
}

const P2 = {
  'layout-dashboard': 'M4 3h5a1 1 0 0 1 1 1v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1zM15 3h5a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1zM15 12h5a1 1 0 0 1 1 1v7a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1zM4 16h5a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1z',
  'clipboard-list': 'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01',
  'file-text': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M10 9H8M16 13H8M16 17H8',
  'trending-up': 'M16 7h6v6M22 7l-8.5 8.5-5-5L2 17',
  'trending-down': 'M16 17h6v-6M22 17l-8.5-8.5-5 5L2 7',
  'chart-candlestick': 'M9 5v4M8 9h2a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM9 15v2M17 3v2M16 5h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1zM17 13v3M3 3v16a2 2 0 0 0 2 2h16',
  'bot': 'M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2zM2 14h2M20 14h2M15 13v2M9 13v2',
  'plug': 'M12 22v-5M15 8V2M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2',
  'workflow': 'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM7 11v4a2 2 0 0 0 2 2h4M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z',
  'scroll-text': 'M15 12h-5M15 8h-5M19 17V5a2 2 0 0 0-2-2H4M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3',
  'wrench': 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.910a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z',
  'key': 'M15.5 7.5l2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4M21 2l-9.6 9.6M2 15.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z',
  'shield': 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'smartphone': 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2zM12 18h.01',
  'database': 'M3 5a9 3 0 1 0 18 0a9 3 0 1 0 -18 0zM3 5V19A9 3 0 0 0 21 19V5M3 12A9 3 0 0 0 21 12',
  'bell': 'M10.268 21a2 2 0 0 0 3.464 0M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326',
  'briefcase': 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2z',
  'zap': 'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z',
  'chart-column': 'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3',
  'chart-no-axes-column': 'M5 21v-6M12 21V3M19 21V9',
  'sun': 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
  'moon': 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
  'user': 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z',
  'log-out': 'M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4',
  'search': 'M21 21l-4.34-4.34M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z',
  'command': 'M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3',
  'settings': 'M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 18l6-6-6-6',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-up': 'M18 15l-6-6-6 6',
  'chevrons-left': 'M11 17l-5-5 5-5M18 17l-5-5 5-5',
  'chevrons-right': 'M6 17l5-5-5-5M13 17l5-5-5-5',
  'chevrons-up-down': 'M7 15l5 5 5-5M7 9l5-5 5 5',
  'x': 'M18 6 6 18M6 6l12 12',
  'check': 'M20 6 9 17l-5-5',
  'plus': 'M5 12h14M12 5v14',
  'minus': 'M5 12h14',
  'arrow-up': 'M5 12l7-7 7 7M12 19V5',
  'arrow-down': 'M12 5v14M19 12l-7 7-7-7',
  'arrow-up-right': 'M7 7h10v10M7 17 17 7',
  'arrow-down-right': 'M7 7l10 10M17 7v10H7',
  'arrow-right': 'M5 12h14M12 5l7 7-7 7',
  'arrow-left': 'M12 19l-7-7 7-7M19 12H5',
  'external-link': 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
  'refresh-cw': 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5',
  'download': 'M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5',
  'upload': 'M12 3v12M17 8l-5-5-5 5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4',
  'copy': 'M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2zM4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
  'trash-2': 'M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
  'pencil': 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4',
  'eye': 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z',
  'eye-off': 'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49M14.084 14.158a3 3 0 0 1-4.242-4.242M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143M2 2l20 20',
  'sliders-horizontal': 'M10 5H3M12 19H3M14 3v4M16 17v4M21 12h-9M21 19h-5M21 5h-7M8 10v4M8 12H3',
  'calendar': 'M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 10h18',
  'clock': 'M12 6v6l4 2M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
  'info': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM12 16v-4M12 8h.01',
  'triangle-alert': 'M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01',
  'circle-alert': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM12 8L12 12M12 16L12.01 16',
  'circle-check': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM9 12l2 2 4-4',
  'circle-x': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM15 9l-6 6M9 9l6 6',
  'octagon-x': 'M15 9l-6 6M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586zM9 9l6 6',
  'loader-circle': 'M21 12a9 9 0 1 1-6.219-8.56',
  'menu': 'M4 5h16M4 12h16M4 19h16',
  'panel-left': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM9 3v18',
  'panel-left-close': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM9 3v18M16 15l-3-3 3-3',
  'panel-left-open': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM9 3v18M14 9l3 3-3 3',
  'panel-right': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM15 3v18',
  'panel-bottom': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 15h18',
  'star': 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
  'pin': 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z',
  'history': 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2',
  'book-open': 'M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
  'flask-conical': 'M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7',
  'wallet': 'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
  'landmark': 'M10 18v-7M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949zM14 18v-7M18 18v-7M3 22h18M6 18v-7',
  'layers': 'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
  'grid-2x2': 'M12 3v18M3 12h18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z',
  'list': 'M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13',
  'table': 'M12 3v18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 9h18M3 15h18',
  'columns-3': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM9 3v18M15 3v18',
  'rows-3': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM21 9H3M21 15H3',
  'maximize-2': 'M15 3h6v6M21 3l-7 7M3 21l7-7M9 21H3v-6',
  'minimize-2': 'M14 10l7-7M20 10h-6V4M3 21l7-7M4 14h6v6',
  'play': 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
  'pause': 'M15 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1zM6 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1z',
  'square': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z',
  'code': 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  'terminal': 'M12 19h8M4 17l6-6-6-6',
  'file-code': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M10 12.5 8 15l2 2.5M14 12.5l2 2.5-2 2.5',
  'git-branch': 'M6 3L6 15M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM18 9a9 9 0 0 1-9 9',
  'activity': 'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2',
  'gauge': 'M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0',
  'cpu': 'M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2zM9 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z',
  'hard-drive': 'M22 12L2 12M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16L6.01 16M10 16L10.01 16',
  'server': 'M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM6 6L6.01 6M6 18L6.01 18',
  'wifi': 'M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0',
  'wifi-off': 'M12 20h.01M8.5 16.429a5 5 0 0 1 7 0M5 12.859a10 10 0 0 1 5.17-2.69M19 12.859a10 10 0 0 0-2.007-1.523M2 8.82a15 15 0 0 1 4.177-2.643M22 8.82a15 15 0 0 0-11.288-3.764M2 2l20 20',
  'radio': 'M16.247 7.761a6 6 0 0 1 0 8.478M19.075 4.933a10 10 0 0 1 0 14.134M4.925 19.067a10 10 0 0 1 0-14.134M7.753 16.239a6 6 0 0 1 0-8.478M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z',
  'signal': 'M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16',
  'lock': 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2zM7 11V7a5 5 0 0 1 10 0v4',
  'link': 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  'unlink': 'M18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71M5.17 11.75l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71M8 2L8 5M2 8L5 8M16 19L16 22M19 16L22 16',
  'send': 'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zM21.854 2.147l-10.94 10.939',
  'message-square': 'M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z',
  'mail': 'M22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z',
  'globe': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20',
  'monitor': 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2zM8 21L16 21M12 17L12 21',
  'tablet': 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2zM12 18L12.01 18',
  'palette': 'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z',
  'type': 'M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6',
  'hash': 'M4 9L20 9M4 15L20 15M10 3L8 21M16 3L14 21',
  'percent': 'M19 5L5 19M4 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM15 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0z',
  'indian-rupee': 'M6 3h12M6 8h12M6 13l8.5 8M6 13h3M9 13c6.667 0 6.667-10 0-10',
  'target': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z',
  'crosshair': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM22 12L18 12M6 12L2 12M12 6L12 2M12 22L12 18',
  'calculator': 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2zM8 6L16 6M16 14L16 18M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01',
  'sigma': 'M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2',
  'scale': 'M12 3v18M19 8l3 8a5 5 0 0 1-6 0zV7M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1M5 8l3 8a5 5 0 0 1-6 0zV7M7 21h10',
  'binary': 'M16 14h0a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h0a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2zM8 4h0a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h0a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2zM6 20h4M14 10h4M6 14h2v6M14 4h2v6',
  'braces': 'M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1',
  'webhook': 'M18 16.98h-5.990c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2M6 17l3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.890-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8',
  'rocket': 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
  'package': 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M3.29 7L12 12L20.71 7M7.5 4.27l9 5.15',
  'boxes': 'M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42ZM7 16.5l-4.74-2.85M7 16.5l5-3M7 16.5v5.17M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3ZM17 16.5l-5-3M17 16.5l4.74-2.85M17 16.5v5.17M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8ZM12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8',
  'network': 'M17 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM3 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM10 2h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8',
  'share-2': 'M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM15 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49',
  'bookmark': 'M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z',
  'flag': 'M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528',
  'tag': 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z',
  'tags': 'M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1zM2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193',
  'inbox': 'M22 12L16 12L14 15L10 15L8 12L2 12M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
  'archive': 'M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1zM4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4',
  'folder': 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
  'folder-open': 'M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2',
  'house': 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  'building-2': 'M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
  'users': 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z',
  'user-cog': 'M10 15H6a4 4 0 0 0-4 4v2M14.305 16.53l.923-.382M15.228 13.852l-.923-.383M16.852 12.228l-.383-.923M16.852 17.772l-.383.924M19.148 12.228l.383-.923M19.53 18.696l-.382-.924M20.772 13.852l.924-.383M20.772 16.148l.924.383M15 15a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z',
  'shield-check': 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4',
  'shield-alert': 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM12 8v4M12 16h.01',
  'key-round': 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z',
  'qr-code': 'M4 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1zM17 3h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1zM4 16h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1zM21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1',
  'circle-dot': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'circle': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
  'dot': 'M11.1 12.1a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'grip-vertical': 'M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'grip-horizontal': 'M11 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM18 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM4 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM11 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM18 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM4 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'arrow-up-down': 'M21 16l-4 4-4-4M17 20V4M3 8l4-4 4 4M7 4v16',
  'arrow-left-right': 'M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4',
  'repeat': 'M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',
  'shuffle': 'M18 14l4 4-4 4M18 2l4 4-4 4M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22M2 6h1.972a4 4 0 0 1 3.6 2.2M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45',
  'undo-2': 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11',
  'redo-2': 'M15 14l5-5-5-5M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13',
  'save': 'M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7',
  'printer': 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6M7 14h10a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z',
  'image': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21',
  'camera': 'M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4zM9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z',
  'mic': 'M12 19v3M19 10v2a7 7 0 0 1-14 0v-2M12 2h0a3 3 0 0 1 3 3v7a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-7a3 3 0 0 1 3 -3z',
  'volume-2': 'M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728',
  'bell-ring': 'M10.268 21a2 2 0 0 0 3.464 0M22 8c0-2.3-.8-4.3-2-6M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326M4 2C2.8 3.7 2 5.7 2 8',
  'bell-off': 'M10.268 21a2 2 0 0 0 3.464 0M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742M2 2l20 20M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05',
  'power': 'M12 2v10M18.4 6.6a9 9 0 1 1-12.77.04',
  'plug-zap': 'M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4ZM2 22l3-3M7.5 13.5 10 11M10.5 16.5 13 14M18 3l-4 4h6l-4 4',
  'cable': 'M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1zM17 21v-2M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10M21 21v-2M3 5V3M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2zM7 5V3',
  'route': 'M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z',
  'map': 'M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.830A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zM15 5.764v15M9 3.236v15',
  'compass': 'M16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265zM2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
  'telescope': 'M10.065 12.493l-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44M13.56 11.747l4.332-.924M16 21l-3.105-6.21M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455zM6.158 8.633l1.114 4.456M8 21l3.105-6.21M10 13a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z',
  'microscope': 'M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3',
  'brain': 'M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5M17.997 5.125a4 4 0 0 1 2.526 5.77M18 18a4 4 0 0 0 2-7.464M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517M6 18a4 4 0 0 1-2-7.464M6.003 5.125a4 4 0 0 0-2.526 5.77',
  'sparkles': 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4M22 4h-4M2 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z',
  'wand-sparkles': 'M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9',
  'lightbulb': 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4',
  'chart-line': 'M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3',
  'chart-area': 'M3 3v16a2 2 0 0 0 2 2h16M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z',
  'chart-pie': 'M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1zM21.21 15.89A10 10 0 1 1 8 2.83',
  'chart-bar': 'M3 3v16a2 2 0 0 0 2 2h16M7 16h8M7 11h12M7 6h3',
  'chart-scatter': 'M3 3v16a2 2 0 0 0 2 2h16',
  'chart-spline': 'M3 3v16a2 2 0 0 0 2 2h16M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7',
  'circle-dollar-sign': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6',
  'banknote': 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2zM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM6 12h.01M18 12h.01',
  'coins': 'M2 8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82',
  'receipt': 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1ZM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11',
  'hand-coins': 'M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17M7 21l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9M2 16l6 6M13.1 9a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0zM3 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z',
  'badge-check': 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM9 12l2 2 4-4',
  'badge-alert': 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM12 8L12 12M12 16L12.01 16',
  'funnel': 'M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z',
  'table-2': 'M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18',
  'shapes': 'M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1ZM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM14 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z',
  'ellipsis': 'M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'ellipsis-vertical': 'M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z',
  'circle-question-mark': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01',
  'lock-open': 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2zM7 11V7a5 5 0 0 1 9.9-1',
  'chart-no-axes-combined': 'M12 16v5M16 14v7M20 10v11M22 3l-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15M4 18v3M8 14v7',
  'circle-arrow-up': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM16 12l-4-4-4 4M12 16V8',
  'circle-user': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662',
  'languages': 'M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6',
  'keyboard': 'M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10M8 12h.01M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z',
  'list-filter': 'M2 5h20M6 12h12M9 19h6',
  'panel-right-close': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM15 3v18M8 9l3 3-3 3',
  'panel-right-open': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM15 3v18M10 15l-3-3 3-3',
  'panel-bottom-close': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 15h18M15 8l-3 3-3-3',
  'panel-bottom-open': 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 15h18M9 10l3-3 3 3',
  'expand': 'M15 15l6 6M15 9l6-6M21 16v5h-5M21 8V3h-5M3 16v5h5M3 21l6-6M3 8V3h5M9 9 3 3',
  'shrink': 'M15 15l6 6m-6-6v4.8m0-4.8h4.8M9 19.8V15m0 0H4.2M9 15l-6 6M15 4.2V9m0 0h4.8M15 9l6-6M9 4.2V9m0 0H4.2M9 9 3 3',
  'scan-line': 'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10',
  'radar': 'M19.07 4.93A10 10 0 0 0 6.99 3.34M4 6h.01M2.29 9.62A10 10 0 1 0 21.31 8.35M16.24 7.76A6 6 0 1 0 8.23 16.67M12 18h.01M17.99 11.66A6 6 0 0 1 15.77 16.67M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM13.41 10.59l5.66-5.66',
  'zap-off': 'M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643M2 2l20 20',
  'circle-play': 'M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996zM2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
  'circle-pause': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM10 15L10 9M14 15L14 9',
  'circle-stop': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM10 9h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z',
  'timer': 'M10 2L14 2M12 14L15 11M4 14a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z',
  'alarm-clock': 'M4 13a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM12 9v4l2 2M5 3 2 6M22 6l-3-3M6.38 18.7 4 21M17.64 18.67 20 21',
  'notebook-pen': 'M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4M2 10h4M2 14h4M2 18h4M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z',
  'scroll': 'M19 17V5a2 2 0 0 0-2-2H4M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3',
  'file-spreadsheet': 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M8 13h2M14 13h2M8 17h2M14 17h2',
  'clipboard-check': 'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4',
  'clipboard-copy': 'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1zM8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M16 4h2a2 2 0 0 1 2 2v4M21 14H11M15 10l-4 4 4 4',
  'ticket': 'M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2ZM13 5v2M13 17v2M13 11v2',
  'hand': 'M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.990-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15',
  'hourglass': 'M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2',
  'at-sign': 'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8',
  'phone': 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
  'bug': 'M12 20v-9M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4zM14.12 3.88 16 2M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13',
  'life-buoy': 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM4.93 4.93l4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z',
  'graduation-cap': 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5',
  'puzzle': 'M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z',
  'blocks': 'M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2M15 2h6a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z',
  'component': 'M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0zM2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0zM8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0zM8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z',
  'layout-grid': 'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z',
  'layout-list': 'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM14 4h7M14 9h7M14 15h7M14 20h7',
  'layout-panel-left': 'M4 3h5a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1zM15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z',
  'kanban': 'M5 3v14M12 3v8M19 3v18',
  'square-stack': 'M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2M16 14h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2z',
  'layers-2': 'M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.740L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74zM20 14.285l1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845',
  'git-compare': 'M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM13 6h3a2 2 0 0 1 2 2v7M11 18H8a2 2 0 0 1-2-2V9',
  'split': 'M16 3h5v5M8 3H3v5M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3M15 9l6-6',
  'merge': 'M8 6l4-4 4 4M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22M20 22l-5-5',
  'snowflake': 'M10 20l-1.25-2.5L6 18M10 4L8.75 6.5L6 6M14 20l1.25-2.5L18 18M14 4l1.25 2.5L18 6M17 21l-3-6h-4M17 3l-3 6 1.5 3M2 12h6.5L10 9M20 10l-1.5 2 1.5 2M22 12h-6.5L14 15M4 10l1.5 2L4 14M7 21l3-6-1.5-3M7 3l3 6h4',
  'monitor-smartphone': 'M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8M10 19v-3.96 3.15M7 19h5M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z',
  'ban': 'M4.929 4.929L19.07 19.071M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
  // lucide 0.563 (the app's version): RotateCcw (Sandbox reset title, Sector Rotation, agent retry) and Apple (Download macOS tab).
  'rotate-ccw': 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5',
  'apple': 'M12 6.528V3a1 1 0 0 1 1-1h0M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21',
};
const DOTS = {
  'palette': 'M13 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM17 10.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM6 12.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM8 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0z',
  'tag': 'M7 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0z',
  'tags': 'M10 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0z',
  'key-round': 'M16 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0z',
  'chart-scatter': 'M7 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM18 5.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM11 11.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM7 16.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0zM17 14.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0z',
};

function Icon({
  name = 'layout-dashboard',
  size = 16,
  color = 'var(--color-dark-text)', style,
}: {
  name?: 'layout-dashboard' | 'clipboard-list' | 'file-text' | 'trending-up' | 'trending-down' | 'chart-candlestick' | 'bot' | 'plug' | 'workflow' | 'scroll-text' | 'wrench' | 'key' | 'shield' | 'smartphone' | 'database' | 'bell' | 'briefcase' | 'zap' | 'chart-column' | 'chart-no-axes-column' | 'sun' | 'moon' | 'user' | 'log-out' | 'search' | 'command' | 'settings' | 'chevron-down' | 'chevron-right' | 'chevron-left' | 'chevron-up' | 'chevrons-left' | 'chevrons-right' | 'chevrons-up-down' | 'x' | 'check' | 'plus' | 'minus' | 'arrow-up' | 'arrow-down' | 'arrow-up-right' | 'arrow-down-right' | 'arrow-right' | 'arrow-left' | 'external-link' | 'refresh-cw' | 'download' | 'upload' | 'copy' | 'trash-2' | 'pencil' | 'eye' | 'eye-off' | 'sliders-horizontal' | 'calendar' | 'clock' | 'info' | 'triangle-alert' | 'circle-alert' | 'circle-check' | 'circle-x' | 'octagon-x' | 'loader-circle' | 'menu' | 'panel-left' | 'panel-left-close' | 'panel-left-open' | 'panel-right' | 'panel-bottom' | 'star' | 'pin' | 'history' | 'book-open' | 'flask-conical' | 'wallet' | 'landmark' | 'layers' | 'grid-2x2' | 'list' | 'table' | 'columns-3' | 'rows-3' | 'maximize-2' | 'minimize-2' | 'play' | 'pause' | 'square' | 'code' | 'terminal' | 'file-code' | 'git-branch' | 'activity' | 'gauge' | 'cpu' | 'hard-drive' | 'server' | 'wifi' | 'wifi-off' | 'radio' | 'signal' | 'lock' | 'link' | 'unlink' | 'send' | 'message-square' | 'mail' | 'globe' | 'monitor' | 'tablet' | 'palette' | 'type' | 'hash' | 'percent' | 'indian-rupee' | 'target' | 'crosshair' | 'calculator' | 'sigma' | 'scale' | 'binary' | 'braces' | 'webhook' | 'rocket' | 'package' | 'boxes' | 'network' | 'share-2' | 'bookmark' | 'flag' | 'tag' | 'tags' | 'inbox' | 'archive' | 'folder' | 'folder-open' | 'house' | 'building-2' | 'users' | 'user-cog' | 'shield-check' | 'shield-alert' | 'key-round' | 'qr-code' | 'circle-dot' | 'circle' | 'dot' | 'grip-vertical' | 'grip-horizontal' | 'arrow-up-down' | 'arrow-left-right' | 'repeat' | 'shuffle' | 'undo-2' | 'redo-2' | 'save' | 'printer' | 'image' | 'camera' | 'mic' | 'volume-2' | 'bell-ring' | 'bell-off' | 'power' | 'plug-zap' | 'cable' | 'route' | 'map' | 'compass' | 'telescope' | 'microscope' | 'brain' | 'sparkles' | 'wand-sparkles' | 'lightbulb' | 'chart-line' | 'chart-area' | 'chart-pie' | 'chart-bar' | 'chart-scatter' | 'chart-spline' | 'circle-dollar-sign' | 'banknote' | 'coins' | 'receipt' | 'hand-coins' | 'badge-check' | 'badge-alert' | 'funnel' | 'table-2' | 'shapes' | 'ellipsis' | 'ellipsis-vertical' | 'circle-question-mark' | 'lock-open' | 'chart-no-axes-combined' | 'circle-arrow-up' | 'circle-user' | 'languages' | 'keyboard' | 'list-filter' | 'panel-right-close' | 'panel-right-open' | 'panel-bottom-close' | 'panel-bottom-open' | 'expand' | 'shrink' | 'scan-line' | 'radar' | 'zap-off' | 'circle-play' | 'circle-pause' | 'circle-stop' | 'timer' | 'alarm-clock' | 'notebook-pen' | 'scroll' | 'file-spreadsheet' | 'clipboard-check' | 'clipboard-copy' | 'ticket' | 'hand' | 'hourglass' | 'at-sign' | 'phone' | 'bug' | 'life-buoy' | 'graduation-cap' | 'puzzle' | 'blocks' | 'component' | 'layout-grid' | 'layout-list' | 'layout-panel-left' | 'kanban' | 'square-stack' | 'layers-2' | 'git-compare' | 'split' | 'merge' | 'snowflake' | 'monitor-smartphone' | 'ban' | 'rotate-ccw' | 'apple';
  /**
   * @unit px
   */
  size?: number;
  /**
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const d = P2[name];
  const line = Math.round((1.3 * 24 * 1000) / size) / 1000;
  return (
    <svg layer-name="Icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {d ? <path d={d} /> : <path d="M4 4h16v16H4z" strokeDasharray="1.5 3.5" />}
      {DOTS[name] && <path d={DOTS[name]} fill={color} />}
    </svg>
  );
}

const T9 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)' },
};

// Action button by height: horizontal padding (inside the 1px line), label size. 28 is the drawing every board had before 18 Dec 2026.
const ACT = { 28: { pad: 10, fs: 12, lh: '16px' }, 32: { pad: 11, fs: 14, lh: '20px' }, 36: { pad: 15, fs: 14, lh: '20px' }, 44: { pad: 15, fs: 14, lh: '20px' } };

function EmptyState({
  theme = 'dark',
  icon = 'inbox',
  glyph,
  title = 'No GTT orders',
  helper = '',
  helperWidth = 440,
  action = '',
  actionSize = 28,
  actionIcon = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** An Icon (CaB) name. */
  icon?: string;
  /** Any other icon at 24 (an engine Glyph, a ToolGlyph or an svg). Wins over icon. Colour it text3. */
  glyph?: JSX.Element;
  title?: string;
  /** Optional helper line. Empty hides it. Only where the app has one. */
  helper?: string;
  /**
   * Widest the helper runs before it wraps.
   * @unit px
   */
  helperWidth?: number;
  /** Label of the one secondary button. Empty hides it. */
  action?: string;
  /** Action height: 28 in panels, 32 on desktop pages, 36 on tablet, 44 on phone. */
  actionSize?: 28 | 32 | 36 | 44;
  /** App icon name (Icon, CaB) before the action label, e.g. plus. Empty for none. */
  actionIcon?: string;
} & { style?: React.CSSProperties }) {
  const c = T9[theme];
  const a = ACT[actionSize] || ACT[28];
  return (
    <div layer-name="Empty state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', width: '100%', padding: '32px 24px', fontFamily: 'var(--font-sans)', textAlign: 'center', ...style }}>
      {glyph ? glyph : <Icon name={icon} size={24} color={c.text3} />}
      <div layer-name="Title" style={{ paddingTop: 12, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>{title}</div>
      {helper && <div layer-name="Helper" style={{ paddingTop: 4, maxWidth: helperWidth, fontSize: 12, lineHeight: '16px', color: c.text2 }}>{helper}</div>}
      {action && (
        <div layer-name="Action wrap" style={{ display: 'flex', paddingTop: 16 }}>
          <div layer-name="Secondary button" style={{ display: 'flex', alignItems: 'center', gap: 6, boxSizing: 'border-box', height: actionSize, padding: '0 ' + a.pad + 'px', borderRadius: 6, background: c.raised, border: '1px solid ' + c.line, fontSize: a.fs, lineHeight: a.lh, fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>
            {actionIcon ? <Icon name={actionIcon} size={16} color={c.text} /> : null}
            {action}
          </div>
        </div>
      )}
    </div>
  );
}

const T10 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', rule: 'dashed' },
};
const mix2 = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';
const STATUS = { complete: 'done', rejected: 'failed', cancelled: 'off', open: 'working', 'trigger pending': 'working' };

function DataTable({
  theme = 'dark',
  columns = [
    { label: 'Symbol', kind: 'symbol', sortable: true },
    { label: 'Exchange', width: 96, kind: 'tag' },
    { label: 'Product', width: 88, kind: 'tag' },
    { label: 'Qty', width: 88, align: 'right', kind: 'number', sortable: true },
    { label: 'Avg Price', width: 120, align: 'right', kind: 'number', sortable: true },
    { label: 'LTP', width: 112, align: 'right', kind: 'number' },
    { label: 'P&L', width: 128, align: 'right', kind: 'signed', sortable: true },
    { label: 'P&L %', width: 96, align: 'right', kind: 'signed', sortable: true },
    { label: 'Action', width: 72, align: 'right', kind: 'actions' },
  ],
  rows = [
    [{ s: 'RELIANCE', link: true }, 'NSE', 'MIS', { v: '+250', tone: 'buy' }, '1,531.40', '1,543.25', '+2,962.50', '+0.77%', [{ icon: 'x', tone: 'danger' }]],
    [{ s: 'NIFTY29DEC2626000CE', link: true }, 'NFO', 'NRML', { v: '+150', tone: 'buy' }, '164.70', '184.35', '+2,947.50', '+11.93%', [{ icon: 'x', tone: 'danger' }]],
    [{ s: 'SBIN', link: true }, 'NSE', 'MIS', { v: '-400', tone: 'sell' }, '870.10', '872.85', '-1,100.00', '-0.32%', [{ icon: 'x', tone: 'danger' }]],
  ],
  density = 36,
  current = -1,
  hover = -1,
  sort = -1,
  sortDir = 'desc',
  footer = { label: '', span: 0, cells: [] },
  footerAlign = 'right',
  blank = 'dash',
  inset = 16,
  empty = { icon: 'inbox', title: 'No orders today', helper: 'Orders you place will display here.', action: '' }, style: style2,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** width in px; leave it out for the one column that takes the spare width. kind decides how a cell value is drawn. sub stacks a second micro label under the first in the header (e.g. Symbol over Broker Symbol); the header grows to 44 (40 at density 28). case (status columns only) is passed to StatusPill: raw (default) prints the word as the row gives it; sentence, upper and lower recase it, so a page can match its source (Order Stream upper, Master Contract sentence). */
  columns?: { label: string; sub?: string; width?: number; align?: 'left' | 'right' | 'center'; kind?: 'text' | 'code' | 'symbol' | 'number' | 'signed' | 'tag' | 'status' | 'actions'; sortable?: boolean; case?: 'raw' | 'sentence' | 'upper' | 'lower' }[];
  /**
   * One array of cell values per row, in column order. A value is a string, or { v, tone, strong, sub, subMono } for text, code, number and signed (tone: muted, buy, sell, profit, loss);
   * { s, e, link, sub } for symbol; { label, tone, variant } for tag (BUY and SELL tone themselves); { label, tone, case } for status (the five order words tone themselves when given in lowercase; case overrides the column's case for that one cell);
   * an array of { label } or { icon } with tone neutral, danger, buy or sell for actions. A group header row starts with { group, count, open, span }: its label covers the first span columns and the values after it fill the remaining columns.
   * sub draws a second line under the value (12px, text2; mono when subMono or when the column is code, number, signed or symbol). A row with any sub line grows to 52 (48 at 32, 40 at 28).
   * A blank value ('', null, an empty actions list) reads -- in text3, as the app's missing-value rule asks, unless blank is 'empty'.
   */
  rows?: (string | { v?: string; tone?: string; strong?: boolean; sub?: string; subMono?: boolean; s?: string; e?: string; link?: boolean; label?: string; variant?: string; case?: 'raw' | 'sentence' | 'upper' | 'lower'; group?: string; count?: string; open?: boolean; span?: number } | { label?: string; icon?: string; tone?: string }[])[][];
  /** Row height. 28 uses 12px text and a 28 header, 32 and 36 use 14px text and a 32 header. */
  density?: 28 | 32 | 36;
  /** Index of the current row: pressed ground and a 2px accent rule at the left edge. -1 for none. */
  current?: number;
  /** Index of the hovered row: raised ground. -1 for none. */
  hover?: number;
  /** Index of the sorted column. -1 for none. */
  sort?: number;
  sortDir?: 'asc' | 'desc';
  /** Totals row. label sits across the first span columns, cells fill the rest in column order. span 0 hides the row. Blank footer cells stay blank. */
  footer?: { label: string; span: number; cells: string[] };
  /** Where the footer label sits in its span. right (default) sets it against the first figure, as Positions does ('Total P&L:' is text-right in the source); left puts it at the first column's text edge, for tables whose source has a 'Total' cell in the first column (Sandbox Transaction Costs). */
  footerAlign?: 'left' | 'right';
  /** What a blank body cell shows: dash draws -- in text3 (the missing-value rule); empty leaves it blank. Group and footer rows always leave blanks blank, and so do columns with no header label. */
  blank?: 'dash' | 'empty';
  /** Distance from the table edge to the first and last cell content. */
  inset?: 12 | 16;
  /** Shown under the header when rows is empty. icon is an app Icon name. */
  empty?: { icon: string; title: string; helper: string; action: string };
} & { style?: React.CSSProperties }) {
  const c = T10[theme];
  const fs = density === 28 ? 12 : 14;
  const lh = density === 28 ? '16px' : '20px';
  const stacked = columns.some((col) => !!col.sub);
  const head = stacked ? (density === 28 ? 40 : 44) : density === 28 ? 28 : 32;
  const twoH = density === 28 ? 40 : density + 16;
  const hair = '1px ' + c.rule + ' ' + c.line;
  const edge = inset - 8;
  const just = { left: 'flex-start', right: 'flex-end', center: 'center' };
  const toneOf = { muted: c.text2, buy: c.buy, sell: c.sell, profit: c.profit, loss: c.loss };
  const box = (ci, child) => {
    const col = columns[ci];
    const afterNumber = ci > 0 && columns[ci - 1].align === 'right' && (col.align || 'left') === 'left';
    return (
      <div key={ci} layer-name="Cell" style={{ display: 'flex', alignItems: 'center', justifyContent: just[col.align || 'left'], boxSizing: 'border-box', width: col.width, flex: col.width ? 'none' : 1, flexShrink: col.width ? 0 : 1, minWidth: 0, padding: afterNumber ? '0 8px 0 24px' : '0 8px', overflow: 'hidden' }}>{child}</div>
    );
  };
  const txt = (s, style) => <div style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: fs, lineHeight: lh, ...style }}>{s}</div>;
  const two = (ci, main, sub, mono) => {
    const al = columns[ci].align || 'left';
    return (
      <div layer-name="Two-line cell" style={{ display: 'flex', flexDirection: 'column', alignItems: just[al], minWidth: 0 }}>
        {main}
        <div layer-name="Second line" style={{ minWidth: 0, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, textAlign: al }}>{sub}</div>
      </div>
    );
  };
  const action = (a, i) => {
    const col = a.tone === 'danger' ? c.loss : a.tone === 'buy' ? c.buy : a.tone === 'sell' ? c.sell : c.text;
    if (a.label) {
      return (
        <div key={i} layer-name="Row action" style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box', height: 24, padding: '0 8px', flexShrink: 0, borderRadius: 4, border: '1px solid ' + (a.tone && a.tone !== 'neutral' ? mix2(col, 40) : c.edge), fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: col, whiteSpace: 'nowrap' }}>{a.label}</div>
      );
    }
    return (
      <div key={i} layer-name="Row action" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, flexShrink: 0, borderRadius: 4 }}>
        <Icon name={a.icon} size={16} color={a.tone && a.tone !== 'neutral' ? col : c.text2} />
      </div>
    );
  };
  const isBlank = (v) => {
    if (v === undefined || v === null || v === '') return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') return !v.s && !v.label && !v.group && (v.v === undefined || v.v === null || v.v === '');
    return false;
  };
  const cell = (ci, v, dash) => {
    const col = columns[ci];
    const kind = col.kind || 'text';
    if (isBlank(v)) {
      return box(ci, dash && blank === 'dash' && col.label ? txt('--', { fontFamily: 'var(--font-mono)', color: c.text3 }) : null);
    }
    const o = typeof v === 'object' && !Array.isArray(v) ? v : { v };
    const s = o.v === undefined ? '' : String(o.v);
    const w = o.strong ? 500 : 400;
    const subMono = o.subMono !== undefined ? !!o.subMono : kind === 'code' || kind === 'number' || kind === 'signed' || kind === 'symbol';
    const wrap = (el) => (o.sub ? two(ci, el, o.sub, subMono) : el);
    if (kind === 'symbol') return box(ci, wrap(<SymbolCell theme={theme} symbol={o.s || s} exchange={o.e || ''} link={!!o.link} size={fs} />));
    if (kind === 'tag') {
      const label = o.label || s;
      return box(ci, <Tag theme={theme} label={label} tone={o.tone || (label === 'BUY' ? 'buy' : label === 'SELL' ? 'sell' : 'neutral')} variant={o.variant || 'soft'} />);
    }
    if (kind === 'status') {
      const label = o.label || s;
      // The cell's case wins over the column's; with neither, StatusPill prints the word raw, as before.
      const letterCase = o.case || col.case || 'raw';
      return box(ci, <StatusPill theme={theme} label={label} tone={o.tone || STATUS[label] || 'unknown'} case={letterCase} />);
    }
    if (kind === 'actions') return box(ci, <div layer-name="Row actions" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{(Array.isArray(v) ? v : []).map(action)}</div>);
    if (kind === 'number' || kind === 'signed') {
      const first = s.charAt(0);
      const auto = kind === 'signed' ? (first === '+' ? c.profit : first === '-' && s !== '--' ? c.loss : c.text) : c.text;
      return box(ci, wrap(txt(s, { fontFamily: 'var(--font-mono)', fontWeight: w, color: s === '--' ? c.text3 : toneOf[o.tone] || auto })));
    }
    if (kind === 'code') return box(ci, wrap(txt(s, { fontFamily: 'var(--font-mono)', fontWeight: w, color: s === '--' ? c.text3 : toneOf[o.tone] || c.text2 })));
    return box(ci, wrap(txt(s, { fontFamily: s === '--' ? 'var(--font-mono)' : 'var(--font-sans)', fontWeight: w, color: s === '--' ? c.text3 : toneOf[o.tone] || c.text })));
  };
  const strong = (v) => (typeof v === 'string' && v ? { v, strong: true } : v);
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };
  const hasFoot = !!(footer && footer.span > 0);
  const hasSub = (row) => row.some((v) => v && typeof v === 'object' && !Array.isArray(v) && !!v.sub);
  return (
    <div layer-name="Data table" style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, ...style2 }}>
      <div layer-name="Header row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: head, flexShrink: 0, padding: '0 ' + edge + 'px', background: c.raised, borderBottom: hair }}>
        {columns.map((col, i) => {
          const on = sort === i;
          const caret = col.sortable ? <Icon name={on ? (sortDir === 'asc' ? 'arrow-up' : 'arrow-down') : 'chevrons-up-down'} size={12} color={on ? c.text : c.text3} /> : null;
          const right = col.align === 'right';
          const label = <div style={{ ...micro, color: on ? c.text : c.text3 }}>{col.label}</div>;
          return box(i, (
            <div layer-name="Column label" style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
              {right && caret}
              {col.sub ? (
                <div layer-name="Stacked label" style={{ display: 'flex', flexDirection: 'column', alignItems: right ? 'flex-end' : col.align === 'center' ? 'center' : 'flex-start', minWidth: 0 }}>
                  {label}
                  <div layer-name="Second label" style={{ ...micro, color: c.text3 }}>{col.sub}</div>
                </div>
              ) : label}
              {!right && caret}
            </div>
          ));
        })}
      </div>
      {rows.length === 0 && (
        <div layer-name="Empty" style={{ display: 'flex', padding: '16px 0' }}>
          <EmptyState theme={theme} icon={empty.icon} title={empty.title} helper={empty.helper} action={empty.action} />
        </div>
      )}
      {rows.map((row, r) => {
        const last = r === rows.length - 1 && !hasFoot;
        const g = row[0] && typeof row[0] === 'object' && !Array.isArray(row[0]) && row[0].group ? row[0] : null;
        if (g) {
          const span = g.span || 1;
          return (
            <div key={r} layer-name="Group row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: density, flexShrink: 0, padding: '0 ' + edge + 'px', background: c.raised, borderBottom: last ? 'none' : '1px solid ' + c.grid }}>
              <div layer-name="Group label" style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0, padding: '0 8px' }}>
                <Icon name={g.open === false ? 'chevron-right' : 'chevron-down'} size={16} color={c.text2} />
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{g.group}</div>
                {g.count && <div layer-name="Group count" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: 18, minWidth: 18, padding: '0 6px', borderRadius: 9999, background: c.pressed, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{g.count}</div>}
              </div>
              {columns.slice(span).map((col, i) => cell(i + span, strong(row[i + 1]), false))}
            </div>
          );
        }
        const cur = r === current;
        return (
          <div key={r} layer-name={cur ? 'Current row' : 'Row'} style={{ position: 'relative', display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: hasSub(row) ? twoH : density, flexShrink: 0, padding: '0 ' + edge + 'px', background: cur ? c.pressed : r === hover ? c.raised : 'transparent', borderBottom: last ? 'none' : '1px solid ' + c.grid }}>
            {cur && <div layer-name="Current rule" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: c.accent }} />}
            {columns.map((col, i) => cell(i, row[i], true))}
          </div>
        );
      })}
      {hasFoot && (
        <div layer-name="Footer row" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', height: density, flexShrink: 0, padding: '0 ' + edge + 'px', background: c.raised, borderTop: hair }}>
          <div layer-name="Footer label" style={{ display: 'flex', alignItems: 'center', justifyContent: footerAlign === 'left' ? 'flex-start' : 'flex-end', flex: 1, minWidth: 0, padding: '0 8px', fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, color: c.text2, whiteSpace: 'nowrap' }}>{footer.label}</div>
          {columns.slice(footer.span).map((col, i) => cell(i + footer.span, strong((footer.cells || [])[i]), false))}
        </div>
      )}
    </div>
  );
}

const T11 = {
  dark: { text2: 'var(--color-dark-text-2)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', surface: 'var(--color-dark-surface)' },
  light: { text2: 'var(--color-light-text-2)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', surface: 'var(--color-light-surface)' },
  analyzer: { text2: 'var(--color-analyzer-text-2)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', surface: 'var(--color-analyzer-surface)' },
};

function Sparkline({
  theme = 'dark',
  values = [1528, 1526.4, 1530.2, 1527.8, 1533.1, 1531.4, 1536.9, 1535.2, 1539.8, 1538.1, 1541.6, 1540.3, 1543.25],
  width = 64,
  height = 20,
  tone = 'auto',
  area = false,
  dot = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The series, oldest first. */
  values?: number[];
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** auto: profit when the last value is at or above the first, loss otherwise. */
  tone?: 'auto' | 'profit' | 'loss' | 'neutral';
  /** Soft fill under the line. */
  area?: boolean;
  /** Dot on the last value. */
  dot?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T11[theme];
  const v = values && values.length > 1 ? values : [0, 0];
  const up = v[v.length - 1] >= v[0];
  const col = tone === 'neutral' ? c.text2 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : up ? c.profit : c.loss;
  const pad = 3;
  const min = Math.min(...v);
  const max = Math.max(...v);
  const span = max - min || 1;
  const px = (i) => pad + (i * (width - pad * 2)) / (v.length - 1);
  const py = (n) => pad + (1 - (n - min) / span) * (height - pad * 2);
  const pts = v.map((n, i) => px(i).toFixed(2) + ' ' + py(n).toFixed(2));
  const line = 'M' + pts.join(' L');
  const fill = line + ' L' + px(v.length - 1).toFixed(2) + ' ' + height + ' L' + px(0).toFixed(2) + ' ' + height + ' Z';
  return (
    <svg layer-name="Sparkline" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} fill="none" style={{ flexShrink: 0, display: 'block', ...style }}>
      {area && (
        <g opacity="0.16">
          <path d={fill} fill={col} />
        </g>
      )}
      <path d={line} stroke={col} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {dot && <circle cx={px(v.length - 1)} cy={py(v[v.length - 1])} r="2" fill={col} />}
    </svg>
  );
}

const T12 = {
  dark: { text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)' },
  light: { text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)' },
  analyzer: { text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)' },
};
const SIZE = { md: [18, '28px'], lg: [24, '32px'], xl: [30, '36px'] };

function Stat({
  theme = 'dark',
  label = 'Unrealized P&L',
  value = '+4,810.00',
  delta = '',
  caption = 'Mark to Market',
  size = 'lg',
  tone = 'auto',
  spark = [], style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  label?: string;
  /** The figure as shown. -- when missing. */
  value?: string;
  /** Optional signed change under the value, e.g. +16.85 (+1.10%). Coloured by its sign. */
  delta?: string;
  /** Optional quiet words under the value, e.g. Cash Balance. */
  caption?: string;
  /** md 18px, lg 24px, xl 30px value. */
  size?: 'md' | 'lg' | 'xl';
  /** auto colours the value by its sign: + profit, - loss, unsigned stays text. warning is for a figure that needs attention but is not money made or lost (a count of failures, a stale age, a limit nearly reached). */
  tone?: 'auto' | 'text' | 'profit' | 'loss' | 'warning';
  /** Optional series for a sparkline at the right of the value. Empty hides it. */
  spark?: number[];
} & { style?: React.CSSProperties }) {
  const c = T12[theme];
  const sign = (s) => (s || '').replace('₹', '').trim().charAt(0);
  const byTone = (s) => (sign(s) === '+' ? c.profit : sign(s) === '-' ? c.loss : c.text);
  const missing = !value || value === '--' || value === '---';
  const vCol = missing ? c.text3 : tone === 'profit' ? c.profit : tone === 'loss' ? c.loss : tone === 'warning' ? c.warning : tone === 'text' ? c.text : byTone(value);
  const hasSpark = spark && spark.length > 1;
  return (
    <div layer-name="Stat" style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, width: '100%', ...style }}>
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
      <div layer-name="Value row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: SIZE[size][0], lineHeight: SIZE[size][1], fontWeight: 500, color: vCol, whiteSpace: 'nowrap' }}>{missing ? '--' : value}</div>
        {hasSpark && <Sparkline theme={theme} values={spark} width={72} height={24} area />}
      </div>
      {(delta || caption) && (
        <div layer-name="Foot" style={{ display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
          {delta && <div layer-name="Delta" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: byTone(delta) }}>{delta}</div>}
          {caption && <div layer-name="Caption" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{caption}</div>}
        </div>
      )}
    </div>
  );
}

const T13 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', onFill: 'var(--color-dark-on-fill)', lossSoft: 'var(--color-dark-loss-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', onFill: 'var(--color-light-on-fill)', lossSoft: 'var(--color-light-loss-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', onFill: 'var(--color-analyzer-on-fill)', lossSoft: 'var(--color-analyzer-loss-soft)' },
};

const PX = { 24: 8, 28: 10, 32: 12, 36: 16, 44: 16 };
const fade = (a, p) => 'color-mix(' + a + ' ' + p + '%, transparent)';

function Button({
  theme = 'dark',
  variant = 'primary',
  size = 32,
  state = 'default',
  label = 'Place order',
  iconName = '',
  glyphName = '',
  icon,
  trailingIconName = '',
  trailingIcon,
  stretch = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** link is underlined at rest (touch screens have no hover); hover and pressed make the underline solid. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-outline' | 'buy' | 'sell' | 'link';
  size?: 24 | 28 | 32 | 36 | 44;
  state?: 'default' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'loading';
  label?: string;
  /** App icon name (Icon, CaB) drawn before the label in the right colour. Empty for none. */
  iconName?: string;
  /** Chart engine glyph id (Glyph, Ca6) drawn before the label. Use inside the terminals. Empty for none. */
  glyphName?: string;
  /** Custom leading icon. Wins over iconName and glyphName. */
  icon?: JSX.Element;
  /** App icon name (Icon, CaB) drawn after the label, e.g. external-link or chevron-down. Empty for none. */
  trailingIconName?: string;
  /** Custom trailing icon. Wins over trailingIconName. */
  trailingIcon?: JSX.Element;
  /** Fill the parent's width. Stretched buttons in one row share it equally (a stretched dialog footer). */
  stretch?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T13[theme];
  const hov = state === 'hover';
  const act = state === 'pressed';
  const solid = (fill, on) => ({ bg: act ? fade(fill, 76) : hov ? fade(fill, 88) : fill, fg: on, bd: 'transparent' });
  const V = {
    primary: solid(c.ink, c.onInk),
    danger: solid(c.loss, c.onFill),
    buy: solid(c.buy, c.onFill),
    sell: solid(c.sell, c.onFill),
    secondary: { bg: act || hov ? c.pressed : c.raised, fg: c.text, bd: act ? c.lineStrong : c.line },
    outline: { bg: act ? c.pressed : hov ? c.raised : 'transparent', fg: c.text, bd: c.edge },
    ghost: { bg: act ? c.pressed : hov ? c.raised : 'transparent', fg: act || hov ? c.text : c.text2, bd: 'transparent' },
    'danger-outline': { bg: act ? c.lossSoft : hov ? fade(c.lossSoft, 56) : 'transparent', fg: c.loss, bd: c.loss },
    link: { bg: 'transparent', fg: act ? c.text2 : c.text, bd: 'transparent' },
  };
  const v = V[variant];
  const small = size <= 28;
  const link = variant === 'link';
  const loading = state === 'loading';
  const lead = loading ? (
    <svg layer-name="Spinner" width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      <g opacity="0.3"><circle cx="8" cy="8" r="6" stroke={v.fg} strokeWidth="1.3" /></g>
      <path d="M14 8a6 6 0 0 0-6-6" stroke={v.fg} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ) : icon ? icon : iconName ? <Icon name={iconName} size={16} color={v.fg} /> : glyphName ? <Glyph name={glyphName} size={16} color={v.fg} /> : null;
  const trail = trailingIcon ? trailingIcon : trailingIconName ? <Icon name={trailingIconName} size={16} color={v.fg} /> : null;
  return (
    <div
      layer-name="Button"
      style={{
        boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, flexShrink: stretch ? 1 : 0,
        height: size, minHeight: size, width: stretch ? '100%' : 'fit-content', padding: '0 ' + (link ? 4 : PX[size] - 1) + 'px',
        borderRadius: size === 24 ? 4 : 6, background: v.bg, border: '1px solid ' + v.bd, color: v.fg,
        opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style,
      }}
    >
      {lead}
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: small ? 12 : 14, lineHeight: small ? '16px' : '20px', fontWeight: 500, whiteSpace: 'nowrap', color: v.fg, textDecoration: link ? 'underline' : 'none', textDecorationColor: link && !(hov || act) ? fade(v.fg, 45) : v.fg, textUnderlineOffset: 4 }}>{label}</div>
      {trail}
    </div>
  );
}

const T14 = {
  dark: { raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)' },
  light: { raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)' },
};

function IconButton({
  theme = 'dark',
  size = 28,
  state = 'default',
  glyphName = 'indicators',
  iconName = '',
  icon, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  size?: 24 | 28 | 32 | 36 | 44;
  /** on: a toggle that is on (accent). active: a pressed toolbar toggle or open menu trigger (neutral). */
  state?: 'default' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'on' | 'active';
  /** Chart engine glyph id (Glyph, Ca6). */
  glyphName?: string;
  /** App icon name (Icon, CaB). Wins over glyphName when set. */
  iconName?: string;
  /** Custom glyph. Wins over both names. */
  icon?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T14[theme];
  const bg = state === 'on' ? c.accentSoft : state === 'pressed' || state === 'active' ? c.pressed : state === 'hover' ? c.raised : 'transparent';
  const fg = state === 'on' ? c.accent : state === 'default' || state === 'disabled' || state === 'focus' ? c.text2 : c.text;
  const g = size === 44 ? 20 : 16;
  return (
    <div
      layer-name="Icon button"
      style={{
        boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        width: size, height: size, borderRadius: 6, background: bg, color: fg,
        opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style,
      }}
    >
      {icon ? icon : iconName ? <Icon name={iconName} size={g} color={fg} /> : <Glyph name={glyphName} size={g} color={fg} />}
    </div>
  );
}

const T15 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)' },
};

function DateField({
  theme = 'dark',
  value = '',
  size = 32,
  state = 'default', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** dd/mm/yyyy as the browser shows it for en-IN. Empty shows the browser's dd/mm/yyyy face in text3. */
  value?: string;
  /** 32 on desktop, 36 on tablet, 44 on phone. */
  size?: 32 | 36 | 44;
  state?: 'default' | 'focus';
} & { style?: React.CSSProperties }) {
  const c = T15[theme];
  const focus = state === 'focus';
  return (
    <div layer-name="Date field" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: size, padding: size === 44 ? '0 11px' : '0 9px', borderRadius: 6, background: c.raised, border: '1px solid ' + (focus ? c.accent : c.edge), outline: focus ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style }}>
      <div layer-name="Value" style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', color: value ? c.text : c.text3, whiteSpace: 'nowrap', overflow: 'hidden' }}>{value || 'dd/mm/yyyy'}</div>
      <Icon name="calendar" size={16} color={c.text2} />
    </div>
  );
}

const T16 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', warningSoft: 'var(--color-dark-warning-soft)' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', warningSoft: 'var(--color-light-warning-soft)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', warningSoft: 'var(--color-analyzer-warning-soft)' },
};
const mix3 = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';
const GLYPH = { neutral: 'info', info: 'info', profit: 'circle-check', warning: 'triangle-alert', loss: 'circle-alert' };

function InlineAlert({
  theme = 'dark',
  tone = 'warning',
  title = '',
  text = 'Analyzer (Sandbox) mode is for testing purposes only',
  children, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** neutral is the app's default alert, loss its destructive one. */
  tone?: 'neutral' | 'info' | 'profit' | 'warning' | 'loss';
  /** Optional heading. Empty hides it. */
  title?: string;
  text?: string;
  /** Rich message in place of text, e.g. a sentence that holds a link (underlined, text colour, weight 500). Style it yourself: 14 / 20, text colour. */
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T16[theme];
  const strong = { neutral: c.text2, info: c.info, profit: c.profit, warning: c.warning, loss: c.loss }[tone];
  const ground = { neutral: c.raised, info: mix3(c.info, 16), profit: c.profitSoft, warning: c.warningSoft, loss: c.lossSoft }[tone];
  return (
    <div layer-name="Inline alert" style={{ display: 'flex', alignItems: 'flex-start', gap: 8, boxSizing: 'border-box', width: '100%', padding: 12, borderRadius: 6, background: ground, border: '1px solid ' + (tone === 'neutral' ? c.line : mix3(strong, 40)), fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, ...style }}>
      <div layer-name="Tone icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 20, flexShrink: 0 }}>
        <Icon name={GLYPH[tone]} size={16} color={strong} />
      </div>
      <div layer-name="Message" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
        {title && <div layer-name="Title" style={{ fontWeight: 500, color: c.text }}>{title}</div>}
        {children ? children : text && <div layer-name="Text" style={{ fontWeight: 400, color: c.text }}>{text}</div>}
      </div>
    </div>
  );
}

function Spinner({
  size = 16,
  color = 'var(--color-dark-text-2)', style,
}: {
  /**
   * @unit px
   */
  size?: number;
  /**
   * Full token, e.g. c.text2. Takes the colour of the icon it replaces.
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const line = Math.round((1.3 * 16 * 1000) / size) / 1000;
  return (
    <svg layer-name="Spinner" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" style={{ flexShrink: 0, ...style }}>
      <g opacity="0.25">
        <circle cx="8" cy="8" r="6" />
      </g>
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}

const T17 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

const SEG_IN = [
  [{ v: 'Equity Delivery', strong: true }, '1', '48,970.00', '20.00', '49.00', '1.50', '0.05', '7.00', '3.88', { v: '81.43', strong: true }],
  [{ v: 'Equity Intraday', strong: true }, '10', '34,33,620.00', '200.00', '425.00', '105.40', '3.43', '51.00', '55.58', { v: '840.41', strong: true }],
  [{ v: 'F&O Options', strong: true }, '1', '24,705.00', '20.00', '0.00', '8.77', '0.02', '1.00', '5.18', { v: '34.97', strong: true }],
];
const DAY_IN = [
  [{ v: '2026-12-17', strong: true }, '5', '14,91,945.00', '100.00', '179.00', '53.82', '1.49', '23.00', '27.95', { v: '385.26', strong: true }],
  [{ v: '2026-12-16', strong: true }, '2', '3,19,370.00', '40.00', '40.00', '9.80', '0.32', '5.00', '9.02', { v: '104.14', strong: true }],
  [{ v: '2026-12-15', strong: true }, '1', '48,970.00', '20.00', '49.00', '1.50', '0.05', '7.00', '3.88', { v: '81.43', strong: true }],
  [{ v: '2026-12-14', strong: true }, '2', '8,23,860.00', '40.00', '103.00', '25.29', '0.82', '12.00', '11.90', { v: '193.01', strong: true }],
  [{ v: '2026-12-11', strong: true }, '2', '8,23,150.00', '40.00', '103.00', '25.26', '0.82', '12.00', '11.89', { v: '192.97', strong: true }],
];
const TOT_IN = ['12', '35,07,295.00', '240.00', '474.00', '115.67', '3.50', '59.00', '64.64', '956.81'];
const SEG_CR = [[{ v: 'Crypto Futures and Spot', strong: true }, '2', '214,219.10', '0.19', { v: '0.19', strong: true }]];
const DAY_CR = [[{ v: '2026-12-17', strong: true }, '2', '214,219.10', '0.19', { v: '0.19', strong: true }]];
const TOT_CR = ['2', '214,219.10', '0.19', '0.19'];

const TRADES_IN = [
  ['2026-12-17 13:48:12', 'RELIANCE', 'NSE MIS, Equity Intraday', 'BUY', '250', '1,531.40', '3,82,850.00', ['20.00', '0.00', '11.75', '0.38', '11.00', '5.78'], '48.91'],
  ['2026-12-17 11:20:33', 'NIFTY29DEC2626000CE', 'NFO NRML, F&O Options', 'BUY', '150', '164.70', '24,705.00', ['20.00', '0.00', '8.77', '0.02', '1.00', '5.18'], '34.97'],
  ['2026-12-17 10:42:51', 'TATAMOTORS', 'NSE MIS, Equity Intraday', 'SELL', '500', '737.60', '3,68,800.00', ['20.00', '92.00', '11.32', '0.37', '0.00', '5.70'], '129.39'],
  ['2026-12-17 09:31:05', 'SBIN', 'NSE MIS, Equity Intraday', 'SELL', '400', '870.10', '3,48,040.00', ['20.00', '87.00', '10.69', '0.35', '0.00', '5.59'], '123.63'],
  ['2026-12-17 09:20:14', 'TATAMOTORS', 'NSE MIS, Equity Intraday', 'BUY', '500', '735.10', '3,67,550.00', ['20.00', '0.00', '11.29', '0.37', '11.00', '5.70'], '48.36'],
  ['2026-12-16 14:52:10', 'INFY', 'NSE MIS, Equity Intraday', 'SELL', '100', '1,604.20', '1,60,420.00', ['20.00', '40.00', '4.92', '0.16', '0.00', '4.51'], '69.59'],
  ['2026-12-16 10:15:44', 'INFY', 'NSE MIS, Equity Intraday', 'BUY', '100', '1,589.50', '1,58,950.00', ['20.00', '0.00', '4.88', '0.16', '5.00', '4.51'], '34.55'],
  ['2026-12-15 11:05:27', 'HDFCBANK', 'NSE CNC, Equity Delivery', 'BUY', '50', '979.40', '48,970.00', ['20.00', '49.00', '1.50', '0.05', '7.00', '3.88'], '81.43'],
  ['2026-12-14 13:10:37', 'ICICIBANK', 'NSE MIS, Equity Intraday', 'SELL', '300', '1,369.40', '4,10,820.00', ['20.00', '103.00', '12.61', '0.41', '0.00', '5.94'], '141.96'],
  ['2026-12-14 09:45:12', 'ICICIBANK', 'NSE MIS, Equity Intraday', 'BUY', '300', '1,376.80', '4,13,040.00', ['20.00', '0.00', '12.68', '0.41', '12.00', '5.96'], '51.05'],
  ['2026-12-11 14:41:08', 'ITC', 'NSE MIS, Equity Intraday', 'SELL', '1000', '412.90', '4,12,900.00', ['20.00', '103.00', '12.67', '0.41', '0.00', '5.95'], '142.03'],
  ['2026-12-11 10:02:55', 'ITC', 'NSE MIS, Equity Intraday', 'BUY', '1000', '410.25', '4,10,250.00', ['20.00', '0.00', '12.59', '0.41', '12.00', '5.94'], '50.94'],
];
const TRADES_CR = [
  ['2026-12-17 11:02:40', 'BTCUSDFUT', 'CRYPTO NRML, Crypto Futures and Spot', 'BUY', '2', '98,105.00', '196,210.00', ['0.10'], '0.10'],
  ['2026-12-17 10:14:05', 'ETHUSDFUT', 'CRYPTO NRML, Crypto Futures and Spot', 'SELL', '5', '3,601.82', '18,009.10', ['0.09'], '0.09'],
];
const V = (x) => (typeof x === 'object' ? x.v : x);

export default function SandboxChargesReport({
  theme = 'dark',
  market = 'indian',
  state = 'default',
  device = 'desktop', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  market?: 'indian' | 'crypto';
  /** default: 2026-11-18 to 2026-12-17. loading, error ("The start date is after the end date."), empty: no trades in the range. */
  state?: 'default' | 'loading' | 'error' | 'empty';
  /**
   * desktop 1384. tablet 968: range bar at 36, summary as rows of three, the cost tables narrowed to fit, each trade a table row with its charge lines labelled under it.
   * phone 358: From and To fields side by side over Show and the export icon, summary as a total over a 2 x 2, segments, days and trades as labelled list rows.
   */
  device?: 'desktop' | 'tablet' | 'phone';
} & { style?: React.CSSProperties }) {
  const c = T17[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const desk = device === 'desktop';
  const tablet = device === 'tablet';
  const phone = device === 'phone';
  const crypto = market === 'crypto';
  const cur = crypto ? 'USD' : 'INR';
  const lines = crypto ? ['Fee'] : ['Brokerage', 'STT / CTT', 'Exchange', 'SEBI', 'Stamp duty', 'GST'];
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap', color: c.text3 };
  const range = state === 'error' ? ['18/12/2026', '17/12/2026'] : state === 'empty' ? ['01/10/2026', '31/10/2026'] : ['18/11/2026', '17/12/2026'];
  const has = state === 'default';
  const label = (t) => <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{t}</div>;
  const rsz = desk ? 32 : 36;
  const rangeBar = phone ? (
    <div layer-name="Range bar" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0, width: '100%', padding: 12, borderBottom: hair }}>
      <div layer-name="Dates" style={{ display: 'flex', gap: 8, width: '100%' }}>
        <div layer-name="From" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>{label('From')}<DateField theme={theme} value={range[0]} size={44} /></div>
        <div layer-name="To" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>{label('To')}<DateField theme={theme} value={range[1]} size={44} /></div>
      </div>
      <div layer-name="Range actions" style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
        <div style={{ display: 'flex', flex: 1, minWidth: 0 }}><Button theme={theme} variant="primary" size={44} label="Show" stretch /></div>
        <IconButton theme={theme} size={44} iconName="download" state={has ? 'default' : 'disabled'} />
      </div>
    </div>
  ) : (
    <div layer-name="Range bar" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0, width: '100%', height: 56, padding: desk ? '0 16px' : '0 12px', borderBottom: hair }}>
      <div layer-name="From" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{label('From')}<div style={{ display: 'flex', width: 152 }}><DateField theme={theme} value={range[0]} size={rsz} /></div></div>
      <div layer-name="To" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{label('To')}<div style={{ display: 'flex', width: 152 }}><DateField theme={theme} value={range[1]} size={rsz} /></div></div>
      <Button theme={theme} variant="primary" size={rsz} label="Show" />
      <div style={{ flex: 1 }} />
      <Button theme={theme} variant="outline" size={rsz} label="Export CSV" iconName="download" state={has ? 'default' : 'disabled'} />
    </div>
  );
  const unit = <div layer-name="Currency" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, paddingRight: 8 }}>{cur}</div>;
  const unitSm = <div layer-name="Currency" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{cur}</div>;
  const sum = crypto
    ? [{ label: 'Total fees', value: '0.19', caption: '0.000% of turnover', size: 'xl' }, { label: 'Turnover', value: '214,219.10', size: 'lg' }, { label: 'Trades', value: '2', size: 'lg' }]
    : [{ label: 'Total charges', value: '956.81', caption: '0.027% of turnover', size: 'xl' }, { label: 'Brokerage', value: '240.00', size: 'lg' }, { label: 'Statutory charges', value: '716.81', size: 'lg' }, { label: 'Turnover', value: '35,07,295.00', size: 'lg' }, { label: 'Trades', value: '12', size: 'lg' }];
  const summary = (
    <div layer-name="Summary strip" style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', flexShrink: 0, width: '100%', height: 108, borderBottom: hair }}>
      {sum.map((s, i) => (
        <div key={s.label} layer-name={'Figure, ' + s.label} style={{ boxSizing: 'border-box', display: 'flex', flex: 1, minWidth: 0, padding: 16, borderRight: i === sum.length - 1 ? 'none' : hair }}>
          <Stat theme={theme} label={s.label} value={s.value} caption={s.caption || ''} size={s.size} tone="text" />
        </div>
      ))}
      <div layer-name="Currency" style={{ position: 'absolute', top: 16, right: 16, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{cur}</div>
    </div>
  );
  const sCell = (s, last, pad, size) => (
    <div key={s.label} layer-name={'Figure, ' + s.label} style={{ boxSizing: 'border-box', display: 'flex', flex: 1, minWidth: 0, padding: pad, borderRight: last ? 'none' : hair }}>
      <Stat theme={theme} label={s.label} value={s.value} caption={s.caption || ''} size={size || s.size} tone="text" />
    </div>
  );
  const sRows = tablet ? (crypto ? [sum] : [sum.slice(0, 3), sum.slice(3)]) : (crypto ? [[sum[0]], sum.slice(1)] : [[sum[0]], sum.slice(1, 3), sum.slice(3)]);
  const summarySmall = (
    <div layer-name="Summary" style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: '100%', borderBottom: hair }}>
      {sRows.map((r, ri) => (
        <div key={ri} layer-name="Figures" style={{ display: 'flex', alignItems: 'stretch', width: '100%', borderTop: ri > 0 ? '1px solid ' + c.grid : 'none' }}>
          {r.map((s, i) => sCell(s, i === r.length - 1, phone ? 12 : '12px 12px 16px', phone && ri > 0 ? 'md' : s.size))}
        </div>
      ))}
      <div layer-name="Currency" style={{ position: 'absolute', top: 12, right: 12, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{cur}</div>
    </div>
  );
  const costCols = (first) => [
    { label: first, kind: first === 'Date' ? 'code' : 'text' },
    { label: 'Trades', width: crypto ? 64 : 72, align: 'right', kind: 'number' },
    { label: 'Turnover', width: crypto ? 128 : 136, align: 'right', kind: 'number' },
    ...lines.map((l) => ({ label: l, width: crypto ? 80 : { Brokerage: 104, 'STT / CTT': 96, Exchange: 96, SEBI: 80, 'Stamp duty': 104, GST: 88 }[l], align: 'right', kind: 'number' })),
    { label: 'Total', width: crypto ? 88 : 112, align: 'right', kind: 'number' },
  ];
  const costColsT = (first) => [
    { label: first, kind: first === 'Date' ? 'code' : 'text' },
    { label: 'Trades', width: 68, align: 'right', kind: 'number' },
    { label: 'Turnover', width: 120, align: 'right', kind: 'number' },
    ...lines.map((l) => ({ label: l, width: crypto ? 88 : { Brokerage: 92, 'STT / CTT': 84, Exchange: 84, SEBI: 60, 'Stamp duty': 96, GST: 68 }[l], align: 'right', kind: 'number' })),
    { label: 'Total', width: crypto ? 96 : 84, align: 'right', kind: 'number' },
  ];
  // 'Total' sits at the first column's text edge, as the source's <TableCell>Total</TableCell> (SandboxCommissions.tsx:895).
  const costPanel = (title, first, rows, divide) => (
    <SectionPanel key={title} theme={theme} title={title} header={40} padding={0} divide={divide} actions={unit}>
      <DataTable theme={theme} columns={costCols(first)} rows={rows} density={36} inset={16} footerAlign="left" footer={{ label: 'Total', span: 1, cells: crypto ? TOT_CR : TOT_IN }} />
    </SectionPanel>
  );
  const costRow = (r, i, n) => (
    <SandboxListRow key={V(r[0]) + i} theme={theme} lead={V(r[0])} leadSans={!/^[0-9]/.test(V(r[0]))} tags={[]} value={{ k: 'Total', t: V(r[r.length - 1]), tone: 'text' }} last={i === n - 1}
      lines={crypto ? [
        { left: [{ k: 'Trades', t: r[1] }, { k: 'Turnover', t: r[2] }], right: [{ k: 'Fee', t: r[3] }] },
      ] : [
        { left: [{ k: 'Trades', t: r[1] }, { k: 'Turnover', t: r[2] }], right: [] },
        { left: [{ k: 'Brokerage', t: r[3] }, { k: 'STT / CTT', t: r[4] }, { k: 'Exchange', t: r[5] }], right: [] },
        { left: [{ k: 'SEBI', t: r[6] }, { k: 'Stamp duty', t: r[7] }, { k: 'GST', t: r[8] }], right: [] },
      ]} />
  );
  const costSmall = (title, first, rows) => (
    <SandboxPanel key={title} theme={theme} title={title} header={40} inset={12} divide="bottom" actions={unitSm}>
      {tablet ? (
        <SandboxTable theme={theme} columns={costColsT(first)} rows={rows} density={36} inset={12} footer={{ label: 'Total', span: 1, cells: crypto ? TOT_CR : TOT_IN }} />
      ) : (
        <div layer-name="Rows" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          {rows.map((r, i) => costRow(r, i, rows.length + 1))}
          {costRow([{ v: 'Total' }].concat(crypto ? TOT_CR : TOT_IN), rows.length, rows.length + 1)}
        </div>
      )}
    </SandboxPanel>
  );
  const trades = crypto ? TRADES_CR : TRADES_IN;
  const TW = crypto
    ? { time: 160, action: 72, qty: 64, price: 120, turn: 136, line: 96, total: 96 }
    : { time: 156, action: 60, qty: 56, price: 88, turn: 108, line: 0, total: 88 };
  const LW = { Brokerage: 88, 'STT / CTT': 76, Exchange: 72, SEBI: 60, 'Stamp duty': 88, GST: 60, Fee: 96 };
  const tcell = (w, child, key, right) => <div key={key} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: right ? 'flex-end' : 'flex-start', width: w || 'auto', flex: w ? 'none' : 1, minWidth: 0, padding: '0 8px', overflow: 'hidden' }}>{child}</div>;
  const num = (t, strong) => <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: strong ? 500 : 400, color: c.text, whiteSpace: 'nowrap' }}>{t}</div>;
  const tradesTable = (
    <div layer-name="Trades table" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div layer-name="Header row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', height: 32, padding: '0 8px', background: c.raised, borderBottom: hair }}>
        {tcell(TW.time, <div style={micro}>Time</div>, 'time')}
        {tcell(0, <div style={micro}>Symbol</div>, 'sym')}
        {tcell(TW.action, <div style={micro}>Action</div>, 'act')}
        {tcell(TW.qty, <div style={micro}>Qty</div>, 'qty', true)}
        {tcell(TW.price, <div style={micro}>Price</div>, 'price', true)}
        {tcell(TW.turn, <div style={micro}>Turnover</div>, 'turn', true)}
        {lines.map((l) => tcell(LW[l], <div style={micro}>{l}</div>, l, true))}
        {tcell(TW.total, <div style={micro}>Total</div>, 'tot', true)}
      </div>
      {trades.map((t, i) => (
        <div key={t[0]} layer-name="Row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', height: 44, padding: '0 8px', borderBottom: i === trades.length - 1 ? 'none' : '1px solid ' + c.grid }}>
          {tcell(TW.time, <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{t[0]}</div>, 'time')}
          {tcell(0, (
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{t[1]}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t[2]}</div>
            </div>
          ), 'sym')}
          {tcell(TW.action, <Tag theme={theme} label={t[3]} tone={t[3] === 'BUY' ? 'buy' : 'sell'} variant="solid" />, 'act')}
          {tcell(TW.qty, num(t[4]), 'qty', true)}
          {tcell(TW.price, num(t[5]), 'price', true)}
          {tcell(TW.turn, num(t[6]), 'turn', true)}
          {lines.map((l, j) => tcell(LW[l], num(t[7][j]), l, true))}
          {tcell(TW.total, num(t[8], true), 'tot', true)}
        </div>
      ))}
    </div>
  );
  const TT = crypto ? { time: 156, action: 72, qty: 64, price: 112, turn: 128, total: 88 } : { time: 100, action: 72, qty: 64, price: 96, turn: 128, total: 96 };
  const tc = (w, child, key, right) => <div key={key} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: right ? 'flex-end' : 'flex-start', width: w || 'auto', flex: w ? 'none' : 1, minWidth: 0, padding: '0 8px', overflow: 'hidden' }}>{child}</div>;
  const nm = (t, strong) => <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: strong ? 500 : 400, color: c.text, whiteSpace: 'nowrap' }}>{t}</div>;
  const timeCell = (ts) => crypto ? (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{ts}</div>
  ) : (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{ts.split(' ')[0]}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{ts.split(' ')[1]}</div>
    </div>
  );
  const tradesTablet = (
    <div layer-name="Trades table" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div layer-name="Header row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', height: 32, padding: '0 4px', background: c.raised, borderBottom: hair }}>
        {tc(TT.time, <div style={micro}>Time</div>, 'time')}
        {tc(0, <div style={micro}>Symbol</div>, 'sym')}
        {tc(TT.action, <div style={micro}>Action</div>, 'act')}
        {tc(TT.qty, <div style={micro}>Qty</div>, 'qty', true)}
        {tc(TT.price, <div style={micro}>Price</div>, 'price', true)}
        {tc(TT.turn, <div style={micro}>Turnover</div>, 'turn', true)}
        {crypto ? tc(88, <div style={micro}>Fee</div>, 'fee', true) : null}
        {tc(TT.total, <div style={micro}>Total</div>, 'tot', true)}
      </div>
      {trades.map((t, i) => (
        <div key={t[0]} layer-name="Row" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: crypto ? '2px 4px' : '6px 4px 8px', borderBottom: i === trades.length - 1 ? 'none' : '1px solid ' + c.grid }}>
          <div layer-name="Figures" style={{ display: 'flex', alignItems: 'stretch', height: 40 }}>
            {tc(TT.time, timeCell(t[0]), 'time')}
            {tc(0, (
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{t[1]}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t[2]}</div>
              </div>
            ), 'sym')}
            {tc(TT.action, <Tag theme={theme} label={t[3]} tone={t[3] === 'BUY' ? 'buy' : 'sell'} variant="solid" />, 'act')}
            {tc(TT.qty, nm(t[4]), 'qty', true)}
            {tc(TT.price, nm(t[5]), 'price', true)}
            {tc(TT.turn, nm(t[6]), 'turn', true)}
            {crypto ? tc(88, nm(t[7][0]), 'fee', true) : null}
            {tc(TT.total, nm(t[8], true), 'tot', true)}
          </div>
          {crypto ? null : (
            <div layer-name="Charge lines" style={{ display: 'flex', alignItems: 'baseline', gap: 16, paddingLeft: TT.time + 8, paddingTop: 2 }}>
              {lines.map((l, j) => (
                <div key={l} layer-name={l} style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{l}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{t[7][j]}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
  // Phone: Indian trades keep the segment beside Qty and Price; the longer crypto segment gets its own line and Fee moves up beside them.
  const tradesPhone = (
    <div layer-name="Trades list" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      {trades.map((t, i) => (
        <SandboxListRow key={t[0]} theme={theme} lead={t[1]} tags={[{ label: t[3], tone: t[3] === 'BUY' ? 'buy' : 'sell', variant: 'solid' }]} value={{ k: 'Total', t: t[8], tone: 'text' }} last={i === trades.length - 1}
          lines={crypto ? [
            { left: [{ t: t[0], tone: 'text2' }], right: [{ k: 'Turnover', t: t[6] }] },
            { left: [{ k: 'Qty', t: t[4] }, { k: 'Price', t: t[5] }], right: [{ k: 'Fee', t: t[7][0], tone: 'text2' }] },
            { left: [{ t: t[2], tone: 'text2', sans: true }], right: [] },
          ] : [
            { left: [{ t: t[0], tone: 'text2' }], right: [{ k: 'Turnover', t: t[6] }] },
            { left: [{ k: 'Qty', t: t[4] }, { k: 'Price', t: t[5] }], right: [{ t: t[2], tone: 'text2', sans: true }] },
            { left: lines.map((l, j) => ({ k: l, t: t[7][j], tone: 'text2' })), right: [] },
          ]} />
      ))}
    </div>
  );
  const pad = desk ? 16 : 12;
  const body = () => {
    if (state === 'loading') {
      return (
        <div layer-name="Loading transaction costs" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: 160 }}>
          <Spinner size={16} color={c.text2} />
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>Loading transaction costs</div>
        </div>
      );
    }
    if (state === 'error') {
      return <div layer-name="Report error" style={{ display: 'flex', padding: pad }}><InlineAlert theme={theme} tone="loss" text="The start date is after the end date." /></div>;
    }
    if (state === 'empty') {
      return <div layer-name="Report empty" style={{ display: 'flex', paddingTop: desk ? 48 : 32, paddingLeft: desk ? 0 : 12, paddingRight: desk ? 0 : 12 }}><EmptyState theme={theme} icon="receipt" title="No sandbox trades between these dates." helper="Charges are recorded on each trade as it fills, from the release that introduced them." /></div>;
    }
    const meta = crypto ? 'All 2 trades in this range, latest first.' : 'All 12 trades in this range, latest first.';
    if (!desk) {
      return (
        <div layer-name="Report" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          {summarySmall}
          {[costSmall('By segment', 'Segment', crypto ? SEG_CR : SEG_IN), costSmall('By day', 'Date', crypto ? DAY_CR : DAY_IN)]}
          <SandboxPanel theme={theme} title="Trades" meta={phone ? '' : meta} header={40} inset={12} divide="none" actions={unitSm}>
            {phone ? (
              <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <div layer-name="Trades note" style={{ padding: '8px 12px', borderBottom: '1px solid ' + c.grid, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{meta}</div>
                {tradesPhone}
              </div>
            ) : tradesTablet}
          </SandboxPanel>
        </div>
      );
    }
    return (
      <div layer-name="Report" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        {summary}
        {crypto ? (
          <div layer-name="By segment and by day" style={{ display: 'flex', width: '100%' }}>
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>{costPanel('By segment', 'Segment', SEG_CR, 'both')}</div>
            <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>{costPanel('By day', 'Date', DAY_CR, 'bottom')}</div>
          </div>
        ) : [costPanel('By segment', 'Segment', SEG_IN, 'bottom'), costPanel('By day', 'Date', DAY_IN, 'bottom')]}
        <SectionPanel theme={theme} title="Trades" meta={meta} header={40} padding={0} divide="none" actions={unit}>
          {tradesTable}
        </SectionPanel>
      </div>
    );
  };
  return (
    <div layer-name="Transaction Costs view" style={{ display: 'flex', flexDirection: 'column', width: '100%', ...style }}>
      {rangeBar}
      {body()}
    </div>
  );
}
