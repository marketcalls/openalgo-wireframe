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
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', onFill: 'var(--color-dark-on-fill)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', onFill: 'var(--color-light-on-fill)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', onFill: 'var(--color-analyzer-on-fill)', rule: 'dashed' },
};

const IND = {
  u: 'NIFTY', exp: '29DEC26', start: 24850, step: 50, atm: 23, spot: 26012.45, sym: 'NIFTY29DEC2626000',
  ce: [2, 7, 9, 35, 37, 101, 104, 248, 351, 816, 915, 1826, 2413, 6288, 4290, 10729, 10316, 18929, 20918, 37692, 37541, 69204, 64266, 176194, 84830, 106082, 86092, 106071, 81468, 121868, 76607, 89328, 68156, 109840, 60766, 66426, 43243, 46696, 25220, 31831, 19919, 16430, 9423, 14950, 4566, 3931, 2566],
  pe: [1761, 3832, 4250, 12941, 9820, 13748, 13862, 28065, 22291, 41796, 35798, 61716, 47963, 117148, 65561, 84642, 68124, 99661, 81479, 102220, 66201, 98361, 80109, 165194, 76076, 66089, 35335, 35775, 18377, 18152, 8536, 7319, 3758, 5390, 1760, 1530, 805, 627, 342, 206, 107, 83, 29, 34, 9, 5, 2],
  pain: [10816.13, 10214.21, 9613.73, 9014.84, 8420.82, 7830.5, 7245.37, 6665.48, 6096.2, 5535.42, 4990.61, 4459.57, 3952.36, 3464.05, 3022.02, 2606.18, 2226.11, 1875.45, 1569.27, 1301.48, 1086.16, 909.75, 796.17, 736.73, 805.31, 934.23, 1127.72, 1366.74, 1658.95, 1988.61, 2370.77, 2784.86, 3235.19, 3712.5, 4233.01, 4776.97, 5346.41, 5932.37, 6536.08, 7149.37, 7774.68, 8407.5, 9046.51, 9689.06, 10337.23, 10987.12, 11638.49],
  dIntra: { 20: 0.12, 21: 0.28, 22: 0.46, 23: 1.0, 24: 0.51, 25: 0.49, 26: 0.27, 27: 0.24, 28: 0.1, 29: 0.11 },
  dExp: { 14: 0.12, 15: 0.16, 16: 0.21, 17: 0.29, 18: 0.36, 19: 0.47, 20: 0.55, 21: 0.74, 22: 0.81, 23: 1.0, 24: 0.88, 25: 0.82, 26: 0.71, 27: 0.65, 28: 0.58, 29: 0.53, 30: 0.41, 31: 0.34, 32: 0.3, 33: 0.27, 34: 0.15, 35: 0.13 },
  sig: { intraday: [116.69, 25896, 26129], expiry: [404.2, 25608, 26417] },
  xTick: 500, time: 'day',
  g: { iv: { ce: [9.42, 8.59], pe: [9.61, 8.59] }, delta: { ce: [0.4705, 0.5454], pe: [-0.5295, -0.4546] }, theta: { ce: [-6.412, -6.6848], pe: [-6.412, -6.6848] }, vega: { ce: [18.921, 18.7458], pe: [18.921, 18.7458] }, gamma: { ce: [0.000941, 0.000976], pe: [0.000941, 0.000976] } },
};
const CRY = {
  u: 'BTC', exp: '26DEC26', start: 86500, step: 500, atm: 23, spot: 98412.5, sym: 'BTC26DEC2698000',
  ce: [0, 0, 1, 2, 3, 9, 12, 29, 27, 50, 71, 108, 113, 263, 268, 472, 428, 952, 870, 1355, 1522, 2100, 2165, 3162, 2825, 3906, 2595, 3834, 2678, 3263, 2129, 3446, 2185, 2581, 2126, 1907, 1408, 2389, 996, 1075, 610, 730, 421, 419, 287, 216, 140],
  pe: [117, 222, 216, 332, 332, 543, 521, 1193, 998, 1529, 1134, 1554, 1616, 2169, 1561, 2717, 2000, 4064, 2270, 2868, 2344, 2759, 2594, 2620, 2268, 2085, 1309, 1761, 570, 681, 405, 399, 221, 176, 112, 93, 57, 69, 22, 22, 9, 8, 3, 2, 1, 0, 0],
  pain: [43.58, 41.16, 38.75, 36.35, 33.97, 31.6, 29.27, 26.95, 24.7, 22.5, 20.38, 18.32, 16.35, 14.46, 12.69, 11.01, 9.49, 8.09, 6.95, 5.96, 5.18, 4.6, 4.25, 4.15, 4.34, 4.78, 5.52, 6.45, 7.67, 9.04, 10.62, 12.32, 14.21, 16.22, 18.38, 20.64, 23.0, 25.44, 28.0, 30.61, 33.27, 35.97, 38.7, 41.46, 44.23, 47.02, 49.82],
  dIntra: { 20: 0.08, 21: 0.21, 22: 0.44, 23: 0.92, 24: 0.71, 25: 1.0, 26: 0.52, 27: 0.38, 28: 0.16, 29: 0.12 },
  dExp: { 15: 0.09, 16: 0.12, 17: 0.17, 18: 0.28, 19: 0.36, 20: 0.52, 21: 0.68, 22: 0.79, 23: 0.91, 24: 0.84, 25: 1.0, 26: 0.73, 27: 0.66, 28: 0.41, 29: 0.37, 30: 0.22, 31: 0.19, 32: 0.09 },
  sig: { intraday: [799.46, 97613, 99212], expiry: [2411.7, 96001, 100824] },
  xTick: 5000, time: 'round',
  g: { iv: { ce: [16.1, 15.56], pe: [16.1, 15.56] }, delta: { ce: [0.492, 0.5726], pe: [-0.508, -0.4274] }, theta: { ce: [-50.12, -52.069], pe: [-50.12, -52.069] }, vega: { ce: [62.8, 61.0288], pe: [62.8, 61.0288] }, gamma: { ce: [0.000158, 0.000162], pe: [0.000158, 0.000162] } },
};
const DEC = { iv: 2, delta: 4, theta: 4, vega: 4, gamma: 6 };

function group(n, indian) {
  const neg = n < 0;
  let s = String(Math.round(Math.abs(n)));
  let out = '';
  if (indian && s.length > 3) {
    const last = s.slice(-3);
    let rest = s.slice(0, -3);
    const parts = [];
    while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
    if (rest) parts.unshift(rest);
    out = parts.join(',') + ',' + last;
  } else {
    out = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  return (neg ? '-' : '') + out;
}
function fixed(n, d, indian) {
  const s = Math.abs(n).toFixed(d);
  const parts = s.split('.');
  return (n < 0 ? '-' : '') + group(Number(parts[0]), indian) + (parts[1] ? '.' + parts[1] : '');
}
function niceStep(range, count) {
  const raw = range / count;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
}

export default function ToolPlot({
  theme = 'dark',
  kind = 'oi',
  market = 'indian',
  width = 1200,
  height = 600,
  around = 0,
  metric = 'iv',
  side = 'ce',
  panel = 'intraday',
  hover = -1,
  legend = true,
  orient = 'columns', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** oi: CE and PE open interest bars by strike (OI Tracker, OI Range). pain: total pain by strike (Max Pain). greek: one option's Greek over time in the chart engine look (Option Greeks). gamma: density, convexity zone, 1 sigma band and spot (Gamma Density). */
  kind?: 'oi' | 'pain' | 'greek' | 'gamma';
  /** indian: NIFTY on NFO, Indian grouping. crypto: BTC on CRYPTO, international grouping. */
  market?: 'indian' | 'crypto';
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** Strikes each side of ATM to show (OI Range). 0 shows all 47. */
  around?: number;
  /** Greek drawn (kind greek). */
  metric?: 'iv' | 'delta' | 'theta' | 'vega' | 'gamma';
  /** Call or put (kind greek): the line takes profit or loss. */
  side?: 'ce' | 'pe';
  /** Intraday or To Expiry (kind gamma). */
  panel?: 'intraday' | 'expiry';
  /** Strike index (within the shown strikes) under the pointer: hover label and the other strikes dimmed. -1 none. */
  hover?: number;
  /** Legend row: under the plot for oi, on top for gamma. */
  legend?: boolean;
  /** oi and pain only. columns: strikes along the bottom (desktop, tablet). rows: strikes run down the left as 20 high rows with bars growing right (phone); when the rows outrun the height the window opens on ATM (or the tapped strike) with its top edge on a whole row, and a scroll thumb shows the rest. */
  orient?: 'columns' | 'rows';
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const draft = theme === 'analyzer';
  const D = market === 'crypto' ? CRY : IND;
  const indian = market !== 'crypto';
  const gridDash = draft ? '1 3' : undefined;
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const sans = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' };
  const labels = [];
  const shapes = [];
  let overlay = null;
  let legendRow = null;

  if ((kind === 'oi' || kind === 'pain') && orient === 'rows') {
    const lo = around > 0 ? D.atm - around : 0;
    const hi = around > 0 ? D.atm + around : D.ce.length - 1;
    const idx = [];
    for (let i = lo; i <= hi; i++) idx.push(i);
    const n = idx.length;
    const legendH = kind === 'oi' && legend ? 28 : 0;
    const ML = 64, MR = 16, TOP = 32, AX = 44, rowH = 20;
    const PW = width - ML - MR;
    const RH = height - TOP - AX - legendH;
    const total = n * rowH;
    const winH = Math.max(0, Math.min(RH, total));
    const atmK = idx.indexOf(D.atm);
    const focus = hover >= 0 ? hover : atmK >= 0 ? atmK : Math.floor(n / 2);
    let off = 0;
    if (total > RH) {
      // Centre on the focus, then lift to the next whole row so no half row sits under the Strike Price title.
      const raw = Math.min(0, RH / 2 - (focus * rowH + rowH / 2));
      const snapped = -Math.ceil(-raw / rowH) * rowH;
      const floorOff = -Math.floor((total - RH) / rowH) * rowH;
      off = Math.max(floorOff, snapped);
    }
    const vals = kind === 'oi' ? idx.map((i) => Math.max(D.ce[i], D.pe[i])) : idx.map((i) => (indian ? D.pain[i] : D.pain[i] * 10));
    const vmax = Math.max.apply(null, vals);
    const st = niceStep(vmax, 3);
    const top = Math.ceil(vmax / st) * st;
    const xv = (v) => ML + (v / top) * PW;
    const rowsBottom = TOP + winH;
    for (let v = 0; v <= top + 1e-9; v += st) {
      const xx = Math.round(xv(v)) + 0.5;
      shapes.push(<line key={'rg' + v} x1={xx} x2={xx} y1={TOP} y2={rowsBottom} stroke={v === 0 ? c.lineStrong : c.grid} strokeWidth="1" strokeDasharray={v === 0 ? undefined : gridDash} shapeRendering="crispEdges" />);
      const lx = Math.min(width - MR - 64, Math.max(ML - 32, xx - 32));
      labels.push(<div key={'rxl' + v} layer-name="X tick" style={{ ...mono, position: 'absolute', left: lx, width: 64, top: rowsBottom + 6, textAlign: xx + 32 > width - MR ? 'right' : 'center' }}>{group(v, indian)}</div>);
    }
    shapes.push(<line key="raxis" x1={ML} x2={ML + PW} y1={rowsBottom + 0.5} y2={rowsBottom + 0.5} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
    const bars = [];
    const marks = [];
    idx.forEach((i, k) => {
      const ry = k * rowH;
      const dim = hover >= 0 && hover !== k;
      const isAtm = i === D.atm;
      if (kind === 'oi') {
        bars.push(
          <g key={'rb' + i} opacity={dim ? '0.35' : '1'}>
            <rect x={ML} y={ry + 3} width={Math.max(1, (D.ce[i] / top) * PW)} height="6.5" fill={c.profit} />
            <rect x={ML} y={ry + 10.5} width={Math.max(1, (D.pe[i] / top) * PW)} height="6.5" fill={c.loss} />
          </g>
        );
      } else {
        const v = vals[k];
        bars.push(
          <g key={'rb' + i} opacity={isAtm ? '1' : dim ? '0.3' : '0.55'}>
            <rect x={ML} y={ry + 4} width={Math.max(1, (v / top) * PW)} height="12" fill={isAtm ? c.ink : c.text3} />
          </g>
        );
      }
      marks.push(<div key={'rs' + i} layer-name="Strike label" style={{ position: 'absolute', left: 0, top: ry + 2, width: ML - 8, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: isAtm || hover === k ? 600 : 400, color: isAtm || hover === k ? c.text : c.text3, whiteSpace: 'nowrap' }}>{group(D.start + i * D.step, indian)}</div>);
    });
    if (kind === 'oi' && atmK >= 0) {
      const ay = Math.round(atmK * rowH + rowH / 2) + 0.5;
      bars.push(<line key="ratm" x1={ML} x2={ML + PW} y1={ay} y2={ay} stroke={c.ink} strokeWidth="1.5" strokeDasharray="5 4" />);
    }
    labels.push(
      <div key="rwin" layer-name="Strike rows window" style={{ position: 'absolute', left: 0, top: TOP, width, height: winH, overflow: 'hidden' }}>
        <div layer-name="Strike rows" style={{ position: 'absolute', left: 0, top: off, width, height: total }}>
          <svg layer-name="Bars" width={width} height={total} viewBox={'0 0 ' + width + ' ' + total} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>{bars}</svg>
          {marks}
        </div>
      </div>
    );
    labels.push(<div key="ryt" layer-name="Strike title" style={{ ...sans, position: 'absolute', left: 12, top: 8 }}>Strike Price</div>);
    const note = kind === 'oi' ? D.u + ' ATM Strike ' + group(D.start + D.atm * D.step, indian) : 'Max Pain ' + group(D.start + D.atm * D.step, indian);
    labels.push(
      <div key="rnote" layer-name={kind === 'oi' ? 'ATM annotation' : 'Max pain annotation'} style={{ position: 'absolute', right: MR, top: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
        {kind === 'oi' ? <svg width="16" height="8" viewBox="0 0 16 8" style={{ display: 'block', flexShrink: 0 }}><path d="M0 4H5M9 4H14" stroke={c.ink} strokeWidth="1.5" /></svg> : null}
        <Tag theme={theme} label={note} tone="neutral" variant="soft" mono={false} />
      </div>
    );
    const xTitle = kind === 'oi' ? 'Open Interest' : indian ? 'Max-Pain (Crs.)' : 'Max-Pain (M)';
    labels.push(<div key="rxt" layer-name="X title" style={{ ...sans, position: 'absolute', left: ML, width: PW, top: rowsBottom + 24, textAlign: 'center' }}>{xTitle}</div>);
    if (total > RH) {
      const th = Math.max(24, Math.round((RH * RH) / total));
      const ty = TOP + Math.round((-off / (total - RH)) * (RH - th));
      labels.push(<div key="rthumb" layer-name="Scroll thumb" style={{ position: 'absolute', left: width - 6, top: ty, width: 4, height: th, borderRadius: 9999, background: c.lineStrong }} />);
    }
    if (hover >= 0 && hover < n) {
      const i = idx[hover];
      const rowY = TOP + off + hover * rowH;
      const rows = kind === 'oi'
        ? [[c.profit, 'CE OI: ' + group(D.ce[i], indian)], [c.loss, 'PE OI: ' + group(D.pe[i], indian)]]
        : [['', 'MaxPain: ' + (indian ? fixed(D.pain[i], 2, true) + ' Crs.' : fixed(D.pain[i] * 10, 2, false) + ' M')]];
      const boxH = 16 + 20 * rows.length;
      const below = rowY + rowH + 6 + boxH <= TOP + winH;
      overlay = (
        <div layer-name="Tap label" style={{ position: 'absolute', top: below ? rowY + rowH + 6 : rowY - boxH - 6, left: width - MR - 176, width: 176, display: 'flex', flexDirection: 'column', gap: 4, padding: '6px 8px', borderRadius: 6, background: c.ink, boxSizing: 'border-box' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.onInk }}>{'Strike ' + group(D.start + i * D.step, indian)}</div>
          {rows.map((r) => (
            <div key={r[1]} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {r[0] ? <div style={{ width: 8, height: 8, borderRadius: 2, background: r[0], flexShrink: 0 }} /> : null}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.onInk }}>{r[1]}</div>
            </div>
          ))}
        </div>
      );
    }
    if (legendH) {
      legendRow = (
        <div layer-name="Legend" style={{ position: 'absolute', left: 0, top: height - legendH, width, height: legendH, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          {[[c.profit, 'Call Options OI (lots)'], [c.loss, 'Put Options OI (lots)']].map((l) => (
            <div key={l[1]} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: l[0] }} />
              <div style={{ ...sans }}>{l[1]}</div>
            </div>
          ))}
        </div>
      );
    }
  } else if (kind === 'oi' || kind === 'pain') {
    const lo = around > 0 ? D.atm - around : 0;
    const hi = around > 0 ? D.atm + around : D.ce.length - 1;
    const idx = [];
    for (let i = lo; i <= hi; i++) idx.push(i);
    const n = idx.length;
    const legendH = kind === 'oi' && legend ? 28 : 0;
    const ML = 80, MR = 16, MT = 36, MB = 52;
    const PW = width - ML - MR;
    const PH = height - MT - MB - legendH;
    const vals = kind === 'oi' ? idx.map((i) => Math.max(D.ce[i], D.pe[i])) : idx.map((i) => (indian ? D.pain[i] : D.pain[i] * 10));
    const vmax = Math.max.apply(null, vals);
    const st = niceStep(vmax, 5);
    const top = Math.ceil((vmax * 1.06) / st) * st;
    const y = (v) => MT + PH - (v / top) * PH;
    for (let v = 0; v <= top + 1e-9; v += st) {
      const yy = Math.round(y(v)) + 0.5;
      shapes.push(<line key={'g' + v} x1={ML} x2={ML + PW} y1={yy} y2={yy} stroke={v === 0 ? c.lineStrong : c.grid} strokeWidth="1" strokeDasharray={v === 0 ? undefined : gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'yl' + v} layer-name="Y tick" style={{ ...mono, position: 'absolute', right: width - ML + 8, top: yy - 8, textAlign: 'right' }}>{group(v, indian)}</div>);
    }
    const gw = PW / n;
    const tickStep = Math.max(1, Math.floor(n / 15), Math.ceil(52 / gw));
    idx.forEach((i, k) => {
      const gx = ML + k * gw;
      const inner = gw * 0.85;
      const x0 = gx + (gw - inner) / 2;
      const dim = hover >= 0 && hover !== k;
      if (kind === 'oi') {
        const bw = inner / 2;
        const hc = PH - (y(D.ce[i]) - MT);
        const hp = PH - (y(D.pe[i]) - MT);
        shapes.push(
          <g key={'b' + i} opacity={dim ? '0.35' : '1'}>
            <rect x={x0} y={y(D.ce[i])} width={Math.max(1, bw - 0.5)} height={Math.max(0, hc)} fill={c.profit} />
            <rect x={x0 + bw + 0.5} y={y(D.pe[i])} width={Math.max(1, bw - 0.5)} height={Math.max(0, hp)} fill={c.loss} />
          </g>
        );
      } else {
        const v = vals[k];
        const isMax = i === D.atm;
        shapes.push(
          <g key={'b' + i} opacity={isMax ? '1' : dim ? '0.3' : '0.55'}>
            <rect x={x0} y={y(v)} width={inner} height={Math.max(0, MT + PH - y(v))} fill={isMax ? c.ink : c.text3} />
          </g>
        );
        if (isMax && hover !== k) {
          labels.push(
            <div key="mp" layer-name="Max pain annotation" style={{ position: 'absolute', left: gx + gw / 2 - 60, top: y(v) - 28, width: 120, display: 'flex', justifyContent: 'center' }}>
              <Tag theme={theme} label={'Max Pain ' + group(D.start + i * D.step, indian)} tone="neutral" variant="soft" mono={false} />
            </div>
          );
        }
      }
      if (k % tickStep === 0) {
        labels.push(<div key={'xl' + i} layer-name="X tick" style={{ ...mono, position: 'absolute', left: gx + gw / 2 - 30, top: MT + PH + 8, width: 60, textAlign: 'center' }}>{group(D.start + i * D.step, indian)}</div>);
      }
    });
    labels.push(<div key="xt" layer-name="X title" style={{ ...sans, position: 'absolute', left: ML, width: PW, top: MT + PH + 30, textAlign: 'center' }}>Strike Price</div>);
    const yTitle = kind === 'oi' ? 'Open Interest' : indian ? 'Max-Pain (Crs.)' : 'Max-Pain (M)';
    labels.push(<div key="yt" layer-name="Y title" style={{ ...sans, position: 'absolute', left: 16, top: 8 }}>{yTitle}</div>);
    const atmK = idx.indexOf(D.atm);
    if (kind === 'oi' && atmK >= 0) {
      const ax = Math.round(ML + atmK * gw + gw / 2) + 0.5;
      shapes.push(<line key="atm" x1={ax} x2={ax} y1={MT} y2={MT + PH} stroke={c.ink} strokeWidth="1.5" strokeDasharray="5 4" />);
      labels.push(
        <div key="atmTag" layer-name="ATM annotation" style={{ position: 'absolute', left: ax - 120, top: MT - 28, width: 240, display: 'flex', justifyContent: 'center' }}>
          <Tag theme={theme} label={D.u + ' ATM Strike ' + group(D.start + D.atm * D.step, indian)} tone="neutral" variant="soft" mono={false} />
        </div>
      );
    }
    if (hover >= 0 && hover < n) {
      const i = idx[hover];
      const hx = ML + hover * gw + gw / 2;
      const strike = group(D.start + i * D.step, indian);
      const rows = kind === 'oi'
        ? [[c.profit, 'CE OI: ' + group(D.ce[i], indian)], [c.loss, 'PE OI: ' + group(D.pe[i], indian)]]
        : [['', 'MaxPain: ' + (indian ? fixed(D.pain[i], 2, true) + ' Crs.' : fixed(D.pain[i] * 10, 2, false) + ' M')]];
      const right = hx > ML + PW / 2;
      const labelTop = kind === 'oi' ? MT + 16 : Math.max(MT, y(vals[hover]) - 72);
      overlay = (
        <div layer-name="Hover label" style={{ position: 'absolute', top: labelTop, left: right ? hx - 196 : hx + 16, width: 180, display: 'flex', flexDirection: 'column', gap: 4, padding: '6px 8px', borderRadius: 6, background: c.ink, boxSizing: 'border-box' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.onInk }}>{'Strike ' + strike}</div>
          {rows.map((r) => (
            <div key={r[1]} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {r[0] ? <div style={{ width: 8, height: 8, borderRadius: 2, background: r[0], flexShrink: 0 }} /> : null}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.onInk }}>{r[1]}</div>
            </div>
          ))}
        </div>
      );
    }
    if (legendH) {
      legendRow = (
        <div layer-name="Legend" style={{ position: 'absolute', left: 0, top: height - legendH, width, height: legendH, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          {[[c.profit, 'Call Options OI (lots)'], [c.loss, 'Put Options OI (lots)']].map((l) => (
            <div key={l[1]} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: l[0] }} />
              <div style={{ ...sans }}>{l[1]}</div>
            </div>
          ))}
        </div>
      );
    }
  } else if (kind === 'greek') {
    const crypto = market === 'crypto';
    const n = crypto ? 288 : 65;
    const g = D.g[metric][side];
    const a = g[0], b = g[1];
    const pts = [];
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const spotPath = u + 0.08 * Math.sin(3 * Math.PI * u) - 0.035 * Math.sin(8 * Math.PI * u);
      let s = u;
      if (metric === 'iv') s = (1 - Math.exp(-3.2 * u)) / (1 - Math.exp(-3.2)) + 0.03 * Math.sin(5 * Math.PI * u);
      else if (metric === 'delta' || metric === 'gamma') s = spotPath;
      else if (metric === 'theta') s = Math.pow(u, 1.25) + 0.03 * Math.sin(4 * Math.PI * u);
      else s = u + 0.05 * Math.sin(3 * Math.PI * u);
      const fine = crypto ? 0.016 * (Math.sin(131 * Math.PI * u) + 0.7 * Math.sin(197 * Math.PI * u + 1.3) + 0.5 * Math.sin(263 * Math.PI * u + 0.4)) : 0;
      const noise = 0.05 * (Math.sin(23 * Math.PI * u) * 0.6 + Math.sin(47 * Math.PI * u) * 0.4) + fine;
      pts.push(a + (b - a) * (s + noise));
    }
    pts[n - 1] = b;
    const RS = 76, ML = 0, MT = 12, MB = 28;
    const PW = width - ML - RS;
    const PH = height - MT - MB;
    let vmin = Math.min.apply(null, pts), vmax = Math.max.apply(null, pts);
    const pad = (vmax - vmin) * 0.12;
    vmin -= pad; vmax += pad;
    const st = niceStep(vmax - vmin, 6);
    const y = (v) => MT + PH - ((v - vmin) / (vmax - vmin)) * PH;
    const x = (i) => ML + (i / (n - 1)) * PW;
    const dec = st >= 0.01 ? 2 : st >= 0.001 ? 3 : st >= 0.0001 ? 4 : st >= 0.00001 ? 5 : 6;
    for (let v = Math.ceil(vmin / st) * st; v <= vmax; v += st) {
      const yy = Math.round(y(v)) + 0.5;
      if (yy < MT + 8 || yy > MT + PH - 4) continue;
      shapes.push(<line key={'g' + v.toFixed(8)} x1={ML} x2={ML + PW} y1={yy} y2={yy} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'yl' + v.toFixed(8)} layer-name="Price scale label" style={{ ...mono, position: 'absolute', left: ML + PW + 8, top: yy - 8 }}>{fixed(v, metric === 'iv' ? 2 : dec, indian)}</div>);
    }
    const allTicks = crypto
      ? [[5, '15:00'], [41, '18:00'], [77, '21:00'], [113, '17 Dec'], [149, '03:00'], [185, '06:00'], [221, '09:00'], [257, '12:00']]
      : [[9, '10:00'], [21, '11:00'], [33, '12:00'], [45, '13:00'], [57, '14:00']];
    const ticks = PW / allTicks.length < 60 ? allTicks.filter((t, i) => i % 2 === (crypto ? 1 : 0)) : allTicks;
    ticks.forEach((t) => {
      const xx = Math.round(x(t[0])) + 0.5;
      shapes.push(<line key={'v' + t[0]} x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
      if (xx - 30 >= 0 && xx + 30 <= ML + PW) {
        labels.push(<div key={'xl' + t[0]} layer-name="Time scale label" style={{ ...mono, position: 'absolute', left: xx - 30, width: 60, top: MT + PH + 6, textAlign: 'center' }}>{t[1]}</div>);
      }
    });
    shapes.push(<line key="scale" x1={ML + PW + 0.5} x2={ML + PW + 0.5} y1={0} y2={MT + PH} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
    shapes.push(<line key="time" x1={ML} x2={width} y1={MT + PH + 0.5} y2={MT + PH + 0.5} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
    const tone = side === 'ce' ? c.profit : c.loss;
    let d = '';
    pts.forEach((v, i) => { d += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); });
    shapes.push(<path key="line" d={d} fill="none" stroke={tone} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />);
    const ly = y(b);
    shapes.push(<line key="last" x1={ML} x2={ML + PW} y1={Math.round(ly) + 0.5} y2={Math.round(ly) + 0.5} stroke={tone} strokeWidth="1" strokeDasharray="2 3" opacity="0.6" shapeRendering="crispEdges" />);
    labels.push(
      <div key="tag" layer-name="Last value tag" style={{ position: 'absolute', left: ML + PW, top: ly - 10, height: 20, width: RS, boxSizing: 'border-box', padding: '0 8px', display: 'flex', alignItems: 'center', background: tone, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.onFill, whiteSpace: 'nowrap' }}>{fixed(b, DEC[metric] > 4 ? 6 : metric === 'iv' ? 2 : 4, indian)}</div>
    );
  } else {
    const minK = D.start, maxK = D.start + (D.ce.length - 1) * D.step;
    const sg = D.sig[panel];
    const dens = panel === 'intraday' ? D.dIntra : D.dExp;
    const legendH = legend ? 28 : 0;
    const ML = 48, MR = 20, MT = legendH + 24, MB = 48;
    const PW = width - ML - MR;
    const PH = height - MT - MB;
    const x = (k) => ML + ((k - minK) / (maxK - minK)) * PW;
    const y = (v) => MT + PH - (v / 1.08) * PH;
    shapes.push(<rect key="band" x={x(sg[1])} y={MT} width={x(sg[2]) - x(sg[1])} height={PH} fill={c.pressed} opacity="0.7" />);
    for (let v = 0; v <= 1.0001; v += 0.2) {
      const yy = Math.round(y(v)) + 0.5;
      shapes.push(<line key={'g' + v.toFixed(1)} x1={ML} x2={ML + PW} y1={yy} y2={yy} stroke={v === 0 ? c.lineStrong : c.grid} strokeWidth="1" strokeDasharray={v === 0 ? undefined : gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'yl' + v.toFixed(1)} layer-name="Y tick" style={{ ...mono, position: 'absolute', right: width - ML + 8, top: yy - 8, textAlign: 'right' }}>{v === 0 ? '0' : v.toFixed(1)}</div>);
    }
    for (let k = Math.ceil(minK / D.xTick) * D.xTick; k <= maxK; k += D.xTick) {
      const xx = Math.round(x(k)) + 0.5;
      shapes.push(<line key={'v' + k} x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'xl' + k} layer-name="X tick" style={{ ...mono, position: 'absolute', left: xx - 32, width: 64, top: MT + PH + 8, textAlign: 'center' }}>{group(k, indian)}</div>);
    }
    let area = 'M' + ML + ' ' + (MT + PH);
    let gl = '';
    for (let i = 0; i <= 160; i++) {
      const k = minK + ((maxK - minK) * i) / 160;
      const v = Math.exp(-0.5 * Math.pow((k - D.spot) / sg[0], 2));
      const px = x(k).toFixed(1), py = y(v).toFixed(1);
      area += 'L' + px + ' ' + py;
      gl += (i ? 'L' : 'M') + px + ' ' + py;
    }
    area += 'L' + (ML + PW) + ' ' + (MT + PH) + 'Z';
    shapes.push(<g key="cz" opacity="0.18"><path d={area} fill={c.text3} /></g>);
    shapes.push(<path key="czl" d={gl} fill="none" stroke={c.text3} strokeWidth="1.5" />);
    let dl = '';
    const dots = [];
    for (let i = 0; i < D.ce.length; i++) {
      const v = dens[i] !== undefined ? dens[i] : 0.012 + 0.02 * Math.abs(Math.sin(i * 1.7)) * Math.exp(-Math.abs(i - D.atm) / 9);
      const px = x(D.start + i * D.step), py = y(v);
      dl += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
      dots.push(<circle key={'d' + i} cx={px} cy={py} r="1.75" fill={c.ink} />);
    }
    shapes.push(<path key="dl" d={dl} fill="none" stroke={c.ink} strokeWidth="1.5" strokeLinejoin="round" />);
    shapes.push(<g key="dots">{dots}</g>);
    const sx = Math.round(x(D.spot)) + 0.5;
    shapes.push(<line key="spot" x1={sx} x2={sx} y1={MT} y2={MT + PH} stroke={c.ink} strokeWidth="1.5" strokeDasharray="5 4" />);
    labels.push(<div key="spotl" layer-name="Spot annotation" style={{ position: 'absolute', left: sx - 30, width: 60, top: MT - 20, textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text }}>Spot</div>);
    labels.push(<div key="xt" layer-name="X title" style={{ ...sans, position: 'absolute', left: ML, width: PW, top: MT + PH + 28, textAlign: 'center' }}>Strike / Price</div>);
    if (legendH) {
      legendRow = (
        <div layer-name="Legend" style={{ position: 'absolute', left: 0, top: 0, width, height: legendH, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 16, height: 8, borderRadius: 2, background: c.pressed, borderTop: '1.5px solid ' + c.text3, boxSizing: 'border-box' }} />
            <div style={sans}>Convexity Zone</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="16" height="8" viewBox="0 0 16 8"><path d="M0 4H16" stroke={c.ink} strokeWidth="1.5" /><circle cx="8" cy="4" r="2" fill={c.ink} /></svg>
            <div style={sans}>Density (Γ×OI)</div>
          </div>
        </div>
      );
    }
  }

  return (
    <div layer-name={'Plot, ' + kind} style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', ...style }}>
      <svg layer-name="Plot drawing" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
        {shapes}
      </svg>
      {labels}
      {legendRow}
      {overlay}
    </div>
  );
}
