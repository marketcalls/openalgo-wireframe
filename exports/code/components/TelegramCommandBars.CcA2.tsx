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
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function TelegramCommandBars({
  theme = 'dark',
  device = 'desktop',
  variant = 'table',
  rows = [
    { command: 'positions', count: 18 },
    { command: 'orderbook', count: 12 },
    { command: 'pnl', count: 9 },
    { command: 'quote', count: 7 },
    { command: 'funds', count: 5 },
    { command: 'chart', count: 4 },
    { command: 'tradebook', count: 3 },
    { command: 'help', count: 2 },
  ],
  barWidth = 0, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** desktop inset 16; tablet and phone inset 12. On phone the table's Count column is 56 and the bar sits 16 after it, so the three columns fit 366 without scrolling sideways. */
  device?: 'desktop' | 'tablet' | 'phone';
  /** table: Popular Commands (Last 7 Days) with Command, Count, Percentage headers, rows 36. list: the Bot Analytics rows (command tag, share bar, count), rows 32. */
  variant?: 'table' | 'list';
  /** Command without the slash, and its count, in the server's order (highest first). */
  rows?: { command: string; count: number }[];
  /**
   * Share bar width. 0 uses 96 for table and 128 for list.
   * @unit px
   */
  barWidth?: number;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const table = variant === 'table';
  const phone = device === 'phone';
  const inset = device === 'desktop' ? 16 : 12;
  const total = rows.reduce((s, r) => s + r.count, 0);
  const bw = barWidth > 0 ? barWidth : table ? 96 : 128;
  const rowH = table ? 36 : 32;
  const countW = table && phone ? 56 : 96;
  const gapL = phone ? 16 : 24;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap', textAlign: 'right' };
  const bar = (share) => (
    <div layer-name="Share bar" style={{ display: 'flex', width: bw, height: 4, flexShrink: 0, borderRadius: 9999, background: c.pressed, overflow: 'hidden' }}>
      <div layer-name="Share fill" style={{ width: Math.max(0, Math.min(100, share)) + '%', height: 4, borderRadius: 9999, background: c.text2 }} />
    </div>
  );
  return (
    <div layer-name={table ? 'Command table' : 'Command list'} style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, ...style }}>
      {table ? (
        <div layer-name="Header row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: 32, flexShrink: 0, padding: '0 ' + inset + 'px', background: c.raised, borderBottom: '1px ' + c.rule + ' ' + c.line }}>
          <div layer-name="Command" style={{ flex: 1, minWidth: 0, ...micro }}>Command</div>
          <div layer-name="Count" style={{ width: countW, flexShrink: 0, display: 'flex', justifyContent: 'flex-end', ...micro }}>Count</div>
          <div layer-name="Percentage" style={{ width: bw + gapL + 64, flexShrink: 0, paddingLeft: gapL, boxSizing: 'border-box', ...micro }}>Percentage</div>
        </div>
      ) : null}
      {rows.map((r, i) => {
        const share = total > 0 ? (r.count / total) * 100 : 0;
        return (
          <div key={r.command} layer-name={'Row, /' + r.command} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: rowH, flexShrink: 0, padding: '0 ' + inset + 'px', borderBottom: i === rows.length - 1 ? 'none' : '1px solid ' + c.grid }}>
            <div layer-name="Command cell" style={{ flex: 1, minWidth: 0, display: 'flex' }}>
              <Tag theme={theme} label={'/' + r.command} tone="neutral" mono />
            </div>
            {table ? (
              <>
                <div layer-name="Count" style={{ width: countW, flexShrink: 0, ...mono }}>{String(r.count)}</div>
                <div layer-name="Percentage" style={{ display: 'flex', alignItems: 'center', gap: 8, width: bw + gapL + 64, flexShrink: 0, paddingLeft: gapL, boxSizing: 'border-box' }}>
                  {bar(share)}
                  <div layer-name="Percent" style={{ width: 56, flexShrink: 0, ...mono, color: c.text2 }}>{share.toFixed(1) + '%'}</div>
                </div>
              </>
            ) : (
              <div layer-name="Share and count" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                {bar(share)}
                <div layer-name="Count" style={{ width: 48, flexShrink: 0, ...mono }}>{String(r.count)}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
