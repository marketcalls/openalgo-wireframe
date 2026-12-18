const T = {
  dark: { surface: 'var(--color-dark-surface)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)' },
  light: { surface: 'var(--color-light-surface)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)' },
};

export default function PaneLegend({
  theme = 'dark',
  symbol = 'RELIANCE',
  interval = '5m',
  exchange = 'NSE',
  lot = '',
  bar = true,
  open = '1,540.90',
  high = '1,543.70',
  low = '1,540.35',
  close = '1,543.25',
  volume = '58,164',
  volumeHidden = false,
  change = '+0.63 (+0.04%)',
  up = true,
  lotInfo = '',
  lotWarning = '',
  compact = false,
  ground = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  symbol?: string;
  interval?: string;
  exchange?: string;
  /** Contract lot size, '' for shares. Shown as "lot 75". */
  lot?: string;
  /** Off before any bar is loaded: symbol and meta only. */
  bar?: boolean;
  open?: string;
  high?: string;
  low?: string;
  close?: string;
  /**
   * This bar's own volume, as legend.ts prints it ("V 58,164" for the sample bar), never the day volume.
   * Indian exchanges group in lakh and crore (58,164, 1.2L); crypto and global use K, M and B. '' hides.
   */
  volume?: string;
  /** Volume bars switched off: the readout is struck through and dimmed. */
  volumeHidden?: boolean;
  /**
   * This bar's own change against the close of the bar before it, absolute then percent, as legend.ts
   * builds it. Not the session change: that lives in the watchlist row and the order ticket. Its sign picks
   * profit or loss. '' hides it (no bar before).
   */
  change?: string;
  /** Direction of the bar: colours O H L C and V. */
  up?: boolean;
  /** Second line, e.g. "2 × 75 = 150 qty" or "quote-only (no trading)". '' hides. */
  lotInfo?: string;
  /** Freeze warning after the lot line, e.g. "freeze 1800". '' hides. */
  lotWarning?: string;
  /** One line: symbol, interval, close, change. */
  compact?: boolean;
  /** Translucent surface behind each line, for use over candles. */
  ground?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const dir = up ? c.profit : c.loss;
  const chg = change.charAt(0) === '-' ? c.loss : c.profit;
  const bg = ground ? 'color-mix(in srgb, ' + c.surface + ' 86%, transparent)' : 'transparent';
  const row = { display: 'flex', alignItems: 'center', padding: '0 6px', borderRadius: 4, background: bg, whiteSpace: 'nowrap' };
  const pair = (k, v, off) => (
    <div key={k} layer-name={k} style={{ display: 'flex', gap: 4, opacity: off ? 0.5 : 1 }}>
      <div style={{ color: c.text3 }}>{k}</div>
      <div style={{ color: dir, textDecoration: off ? 'line-through' : 'none' }}>{v}</div>
    </div>
  );
  return (
    <div layer-name="Pane legend" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', ...style }}>
      <div layer-name="Readout" style={{ ...row, height: compact ? 20 : 24, gap: compact ? 8 : 12 }}>
        <div layer-name="Symbol" style={{ fontSize: compact ? 12 : 14, lineHeight: compact ? '16px' : '20px', fontWeight: 500, color: c.text }}>{symbol}</div>
        <div layer-name="Meta" style={{ display: 'flex', gap: 8, color: c.text3 }}>
          <div>{interval}</div>
          {!compact && <div>{exchange}</div>}
          {!compact && lot !== '' && <div>{'lot ' + lot}</div>}
        </div>
        {bar && !compact && (
          <div layer-name="Bar" style={{ display: 'flex', gap: 8 }}>
            {pair('O', open, false)}
            {pair('H', high, false)}
            {pair('L', low, false)}
            {pair('C', close, false)}
            {volume !== '' && pair('V', volume, volumeHidden)}
          </div>
        )}
        {bar && compact && <div layer-name="Close" style={{ fontWeight: 500, color: dir }}>{close}</div>}
        {bar && change !== '' && <div layer-name="Bar change" style={{ fontWeight: 500, color: chg }}>{change}</div>}
      </div>
      {!compact && (lotInfo !== '' || lotWarning !== '') && (
        <div layer-name="Lot line" style={{ ...row, height: 20, gap: 8 }}>
          {lotInfo !== '' && <div style={{ color: c.text3 }}>{lotInfo}</div>}
          {lotWarning !== '' && <div style={{ color: c.warning, fontWeight: 500 }}>{lotWarning}</div>}
        </div>
      )}
    </div>
  );
}
