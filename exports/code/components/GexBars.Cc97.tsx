const T = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

function Popover({
  theme = 'dark',
  width = 320,
  padding = 12,
  children, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * @unit px
   */
  width?: number;
  /** 12 by default, 0 when the body is a list that runs edge to edge. */
  padding?: 0 | 8 | 12 | 16;
  /** Body. Style supplied text yourself. */
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Popover" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width, padding, borderRadius: 8, background: c.overlay, border: '1px solid ' + c.line, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', color: c.text, overflow: 'hidden', ...style }}>
      {children || (
        <div layer-name="Popover body" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>Comparisons</div>
          <div style={{ fontSize: 12, lineHeight: '16px', color: c.text2 }}>Add symbols to compare with this chart.</div>
        </div>
      )}
    </div>
  );
}

const T2 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', info: 'var(--color-dark-info)', warning: 'var(--color-dark-warning)', warningSoft: 'var(--color-dark-warning-soft)', pressed: 'var(--color-dark-pressed)' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', info: 'var(--color-light-info)', warning: 'var(--color-light-warning)', warningSoft: 'var(--color-light-warning-soft)', pressed: 'var(--color-light-pressed)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', info: 'var(--color-analyzer-info)', warning: 'var(--color-analyzer-warning)', warningSoft: 'var(--color-analyzer-warning-soft)', pressed: 'var(--color-analyzer-pressed)' },
};

const DATA = {
  indian: {
    strikes: ['25,600', '25,650', '25,700', '25,750', '25,800', '25,850', '25,900', '25,950', '26,000', '26,050', '26,100', '26,150', '26,200', '26,250', '26,300', '26,350', '26,400'],
    call: [2835, 1517, 3324, 2200, 4996, 3533, 7401, 6350, 15210, 10525, 21520, 9722, 19790, 8864, 14781, 6910, 13564],
    put: [11705, 6349, 10215, 7408, 16122, 10141, 19166, 12548, 17819, 8673, 6762, 3717, 5632, 2050, 2797, 1142, 1612],
    net: [-308.92, -186.59, -292.57, -241.44, -557.7, -354.22, -666.73, -364.87, -165.53, 126.12, 952.88, 383.2, 872.74, 398.92, 653.68, 287.33, 532.37],
    atm: 8, every: 4, oiMax: 22000, oiTicks: [[0, '0'], [5000, '5k'], [10000, '10k'], [15000, '15k'], [20000, '20k']],
    netMin: -720, netMax: 1000, netTicks: [[-600, '-600'], [-400, '-400'], [-200, '-200'], [0, '0'], [200, '200'], [400, '400'], [600, '600'], [800, '800']],
    hover: 10, hoverNet: '952.88',
  },
  crypto: {
    strikes: ['96,000', '97,000', '98,000', '99,000', '100,000', '101,000'],
    call: [420, 880, 1640, 1980, 2400, 1120],
    put: [2360, 1940, 1560, 780, 430, 273],
    net: [-0.22, -0.1, 0.12, 0.93, 0.96, 0.85],
    atm: 2, every: 1, oiMax: 2600, oiTicks: [[0, '0'], [500, '500'], [1000, '1000'], [1500, '1500'], [2000, '2000'], [2500, '2500']],
    netMin: -0.3, netMax: 1.05, netTicks: [[-0.2, '-0.2'], [0, '0'], [0.2, '0.2'], [0.4, '0.4'], [0.6, '0.6'], [0.8, '0.8'], [1, '1']],
    hover: 4, hoverNet: '0.96',
  },
};

export default function GexBars({
  theme = 'dark',
  market = 'indian',
  kind = 'oi',
  width = 600,
  height = 372,
  hover = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** indian: NIFTY 25,600 to 26,400 (17 strikes). crypto: BTC 96,000 to 101,000 (6 strikes, Delta OI in contracts). */
  market?: 'indian' | 'crypto';
  /** oi: OI Walls, Call OI (lots) in profit and Put OI (lots) in loss, grouped, soft fills (D1). net: Net GEX Walls, info at or above zero and warning below (D3). */
  kind?: 'oi' | 'net';
  /**
   * Plot width. Below about 64px a strike the strike labels thin out (every second BTC strike at 390).
   * @unit px
   */
  width?: number;
  /** @unit px */
  height?: number;
  /** x-unified hover on the largest Net GEX strike (26,100 / 100,000) with the Plotly hover label. */
  hover?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const d = DATA[market];
  const n = d.strikes.length;
  const oi = kind === 'oi';
  const L = 64;
  const R = 16;
  const top = 36;
  const bottom = 48;
  const pw = width - L - R;
  const ph = height - top - bottom;
  const slot = pw / n;
  const every = Math.max(d.every, Math.ceil(64 / slot));
  const lo = oi ? 0 : d.netMin;
  const hi = oi ? d.oiMax : d.netMax;
  const y = (v) => top + ((hi - v) / (hi - lo)) * ph;
  const ticks = oi ? d.oiTicks : d.netTicks;
  const draft = theme === 'analyzer';
  const gridDash = draft ? '1 3' : 'none';
  const cx = (i) => L + slot * (i + 0.5);
  const bw = oi ? Math.max(3, slot * 0.36) : Math.max(4, slot * 0.62);
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', position: 'absolute' };
  const atmX = Math.round(cx(d.atm)) + 0.5;
  const hx = Math.round(cx(d.hover)) + 0.5;
  const bar = (v) => ({ y1: Math.round(Math.min(y(v), y(0))) + 0.5, h: Math.max(1, Math.round(Math.abs(y(v) - y(0))) - 1) });
  return (
    <div layer-name={oi ? 'OI Walls plot' : 'Net GEX Walls plot'} style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', background: c.surface, ...style }}>
      <svg layer-name="Bars" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g layer-name="Grid" shapeRendering="crispEdges">
          {ticks.map((t) => <line key={'g' + t[0]} x1={L} x2={L + pw} y1={Math.round(y(t[0])) + 0.5} y2={Math.round(y(t[0])) + 0.5} stroke={t[0] === 0 ? c.text3 : c.grid} strokeWidth="1" strokeDasharray={t[0] === 0 ? 'none' : gridDash} />)}
        </g>
        {hover && <rect layer-name="Hover band" x={Math.round(L + slot * d.hover)} y={top} width={Math.round(slot)} height={ph} fill={c.pressed} />}
        {oi ? (
          <g layer-name="OI bars" shapeRendering="crispEdges">
            {d.call.map((v, i) => (
              <rect key={'c' + i} x={Math.round(cx(i) - bw - 1) + 0.5} y={Math.round(y(v)) + 0.5} width={Math.round(bw)} height={Math.max(1, Math.round(y(0) - y(v)) - 1)} fill={c.profitSoft} stroke={c.profit} strokeWidth="1" />
            ))}
            {d.put.map((v, i) => (
              <rect key={'p' + i} x={Math.round(cx(i) + 1) + 0.5} y={Math.round(y(v)) + 0.5} width={Math.round(bw)} height={Math.max(1, Math.round(y(0) - y(v)) - 1)} fill={c.lossSoft} stroke={c.loss} strokeWidth="1" />
            ))}
          </g>
        ) : (
          <g layer-name="Net GEX bars" shapeRendering="crispEdges">
            <g layer-name="Fills" opacity="0.28">
              {d.net.map((v, i) => <rect key={'f' + i} x={Math.round(cx(i) - bw / 2) + 0.5} y={bar(v).y1} width={Math.round(bw)} height={bar(v).h} fill={v >= 0 ? c.info : c.warning} />)}
            </g>
            {d.net.map((v, i) => <rect key={'s' + i} x={Math.round(cx(i) - bw / 2) + 0.5} y={bar(v).y1} width={Math.round(bw)} height={bar(v).h} fill="none" stroke={v >= 0 ? c.info : c.warning} strokeWidth="1" />)}
          </g>
        )}
        <line layer-name="ATM line" x1={atmX} x2={atmX} y1={top - 4} y2={top + ph} stroke={c.accent} strokeWidth="1" strokeDasharray="4 3" />
        {hover && <line layer-name="Hover spike" x1={hx} x2={hx} y1={top} y2={top + ph} stroke={c.text3} strokeWidth="1" strokeDasharray="2 2" shapeRendering="crispEdges" />}
        <line x1={L} x2={L + pw} y1={top + ph + 0.5} y2={top + ph + 0.5} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />
      </svg>
      <div layer-name="Y title" style={{ position: 'absolute', left: 8, top: 4, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>{oi ? 'Open Interest (lots)' : 'Net GEX (gamma x open interest in units)'}</div>
      <div layer-name="ATM label" style={{ ...mono, left: atmX + 4, top: top - 20, color: c.accent, fontWeight: 500 }}>{'ATM ' + d.strikes[d.atm]}</div>
      {ticks.map((t) => (
        <div key={'yt' + t[0]} layer-name="Y tick" style={{ ...mono, left: 0, width: L - 8, textAlign: 'right', top: Math.round(y(t[0])) - 8 }}>{t[1]}</div>
      ))}
      {d.strikes.map((s, i) => (i % every === 0 ? (
        <div key={'xt' + i} layer-name="Strike tick" style={{ ...mono, left: Math.round(cx(i)) - 40, width: 80, textAlign: 'center', top: top + ph + 6 }}>{s}</div>
      ) : null))}
      <div layer-name="X title" style={{ position: 'absolute', left: L, width: pw, textAlign: 'center', top: height - 20, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>Strike Price</div>
      {hover && (
        <div layer-name="Hover label" style={{ position: 'absolute', left: Math.min(width - 196, hx + 12), top: top + 40, display: 'flex' }}>
          <Popover theme={theme} width={180} padding={8}>
            <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '20px', color: c.text }}>
              <div style={{ fontWeight: 500 }}>{'Strike ' + d.strikes[d.hover]}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: c.info, flexShrink: 0 }} />
                <div>{'Net GEX: ' + d.hoverNet}</div>
              </div>
            </div>
          </Popover>
        </div>
      )}
    </div>
  );
}
