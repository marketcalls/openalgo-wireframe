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
  dark: { surface: 'var(--color-dark-surface)', pressed: 'var(--color-dark-pressed)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)' },
  light: { surface: 'var(--color-light-surface)', pressed: 'var(--color-light-pressed)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', pressed: 'var(--color-analyzer-pressed)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)' },
};

export default function PhoneListRow({
  theme = 'dark',
  symbol = 'RELIANCE',
  tags = [],
  meta = [{ tag: 'NSE' }],
  value = '1,543.25',
  valueTone = 'text',
  stamp = '',
  status = '',
  statusTone = 'working',
  statusCase = 'sentence',
  detail = [{ t: '+16.85', tone: 'profit' }, { t: '+1.10%', tone: 'profit' }],
  note = [],
  current = false,
  compact = true,
  actionsLine = 3,
  actions, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  symbol?: string;
  /** Tags after the symbol on line 1, e.g. the exchange. */
  tags?: { label: string; tone?: 'neutral' | 'buy' | 'sell' }[];
  /** Line 2 at the left: tags ({ tag }), figures ({ t, tone }) or labelled figures ({ k, t, tone }). */
  meta?: { tag?: string; tagTone?: 'neutral' | 'buy' | 'sell'; k?: string; t?: string; tone?: 'text' | 'text2' | 'text3' | 'profit' | 'loss' | 'buy' | 'sell'; sans?: boolean }[];
  /** Line 1 at the right, mono 14. Ignored when status is set. */
  value?: string;
  valueTone?: 'text' | 'profit' | 'loss' | 'auto';
  /** Quiet mono figure before the status pill, e.g. the order time. */
  stamp?: string;
  /** Order status word. Shows a StatusPill at line 1 right. */
  status?: string;
  statusTone?: 'working' | 'done' | 'failed' | 'warning' | 'off' | 'unknown';
  /** The StatusPill case. sentence follows the /trading dock, whose badge capitalises; raw prints the word as sent (Order Book prints it lowercase). */
  statusCase?: 'raw' | 'sentence' | 'upper' | 'lower';
  /** Line 2 at the right. */
  detail?: { k?: string; t: string; tone?: 'text' | 'text2' | 'text3' | 'profit' | 'loss' | 'buy' | 'sell'; sans?: boolean }[];
  /** Line 3 at the left, beside the actions. */
  note?: { k?: string; t: string; tone?: 'text' | 'text2' | 'text3' | 'profit' | 'loss' | 'buy' | 'sell'; sans?: boolean }[];
  /** The charted symbol: pressed ground and a 2px accent rule. */
  current?: boolean;
  /** 52 high watchlist row. Off: 12px padding book row. */
  compact?: boolean;
  /** 2: actions take line 2 at the right. 3: actions get their own line. */
  actionsLine?: 2 | 3;
  /** Row actions (44 targets). */
  actions?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const tone = (t) => ({ text: c.text, text2: c.text2, text3: c.text3, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell }[t || 'text2']);
  const vCol = valueTone === 'auto' ? (value.charAt(0) === '-' ? c.loss : value.charAt(0) === '+' ? c.profit : c.text) : tone(valueTone);
  const txt = (s) => ({ fontFamily: s.sans ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: s.tone === 'text' ? 500 : 400, color: tone(s.tone), whiteSpace: 'nowrap' });
  const seg = (s, i) =>
    s.tag ? (
      <Tag key={'g' + i} theme={theme} label={s.tag} tone={s.tagTone || 'neutral'} />
    ) : s.k ? (
      <div key={'p' + i} layer-name={s.k} style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{s.k}</div>
        <div style={txt(s)}>{s.t}</div>
      </div>
    ) : (
      <div key={'t' + i} style={txt(s)}>{s.t}</div>
    );
  const line2Right = actions && actionsLine === 2 ? actions : (
    <div layer-name="Detail" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{detail.map(seg)}</div>
  );
  return (
    <div layer-name={current ? 'Row, current' : 'Row'} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 4, width: '100%', flexShrink: 0, height: compact ? 52 : 'auto', padding: compact ? '4px 12px 3px' : '12px 12px 11px', background: current ? c.pressed : 'transparent', borderBottom: '1px solid ' + c.grid, ...style }}>
      {current && <div layer-name="Current rule" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: c.accent }} />}
      <div layer-name="Line 1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 20 }}>
        <div layer-name="Symbol" style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{symbol}</div>
          {tags.map((t, i) => <Tag key={'tg' + i} theme={theme} label={t.label} tone={t.tone || 'neutral'} />)}
        </div>
        {status ? (
          <div layer-name="Status" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {stamp ? <div layer-name="Time" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{stamp}</div> : null}
            <StatusPill theme={theme} label={status} tone={statusTone} case={statusCase} />
          </div>
        ) : (
          <div layer-name="Value" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: vCol, whiteSpace: 'nowrap', flexShrink: 0 }}>{value}</div>
        )}
      </div>
      <div layer-name="Line 2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 20 }}>
        <div layer-name="Meta" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>{meta.map(seg)}</div>
        {line2Right}
      </div>
      {actions && actionsLine === 3 && (
        <div layer-name="Line 3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 4 }}>
          <div layer-name="Note" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>{note.map(seg)}</div>
          {actions}
        </div>
      )}
    </div>
  );
}
