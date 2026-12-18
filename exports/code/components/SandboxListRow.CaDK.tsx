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
  const c = T2[theme];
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

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)' },
  light: { surface: 'var(--color-light-surface)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)' },
};

export default function SandboxListRow({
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
  const c = T3[theme];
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
