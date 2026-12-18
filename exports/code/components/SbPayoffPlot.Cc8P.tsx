const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

// Sample strategies (brief 1.7). legs: [signed lots, strike, type, entry, ltp]
const MK = {
  indian: { u: 'NIFTY', exp: '29DEC26', spot: 26012.45, basis: 68.55, lot: 75, dte: 12.0382, iv: 11.84, intl: false,
    legs: [[1, 25800, 'PE', 82.1, 75.4], [-1, 25900, 'PE', 110.25, 101.45], [-1, 26100, 'CE', 121.6, 133.45], [1, 26200, 'CE', 82.35, 91.6]] },
  crypto: { u: 'BTC', exp: '26DEC26', spot: 98412.5, basis: 23.5, lot: 1, dte: 9.1215, iv: 15.84, intl: true,
    legs: [[1, 98000, 'CE', 1184, 1184], [-1, 100000, 'CE', 392.5, 392.5]] },
};

function erf(x) {
  const s = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}
const cdf = (x) => 0.5 * (1 + erf(x / Math.SQRT2));
function bs(F, K, Ty, v, typ) {
  if (Ty <= 1e-9) return typ === 'CE' ? Math.max(0, F - K) : Math.max(0, K - F);
  const s = v / 100;
  const sq = Math.sqrt(Ty);
  const d1 = (Math.log(F / K) + 0.5 * s * s * Ty) / (s * sq);
  const d2 = d1 - s * sq;
  const call = F * cdf(d1) - K * cdf(d2);
  return typ === 'CE' ? call : call - (F - K);
}
function implied(F, K, Ty, typ, price) {
  let lo = 0.5, hi = 300;
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (bs(F, K, Ty, m, typ) > price) hi = m; else lo = m;
  }
  return (lo + hi) / 2;
}
function group(n, intl) {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  let out = '';
  if (!intl && s.length > 3) {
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
function fixed2(n, intl) {
  const s = Math.abs(n).toFixed(2).split('.');
  return (n < 0 ? '-' : '') + group(Number(s[0]), intl) + '.' + s[1];
}
function niceStep(range, count) {
  const raw = range / count;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
}
// Geist Mono 12: about 7.25px a glyph.
const monoW = (s) => s.length * 7.25;

export default function SbPayoffPlot({
  theme = 'dark',
  market = 'indian',
  width = 576,
  height = 440,
  horizon = 'now',
  compact = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** indian: the NIFTY Long Iron Condor 29DEC26 (lot 75). crypto: BTC Bull Call Spread 26DEC26 (lot 1), international grouping. */
  market?: 'indian' | 'crypto';
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** now: T+0 at the live spot. shifted: the What-If sample (Spot +1.5%, Days Forward +2d 6h), so the dashed curve reads T+2d 6h. */
  horizon?: 'now' | 'shifted';
  /** Phone: margins 56 / 12 / 56 / 52 and about four ticks a side, so labels never touch at 390. On every device a sigma caption is dropped when it would touch the spot label, and an x tick label that would cross the plot edge is left out. */
  compact?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const draft = theme === 'analyzer';
  const D = MK[market];
  const intl = D.intl;
  const shifted = horizon === 'shifted';
  const sSpot = D.spot * (shifted ? 1.015 : 1);
  const days = shifted ? 2.25 : 0;
  const tLeft = (D.dte - days) / 365;
  const sig = D.iv / 100;
  const band = (k) => [sSpot * Math.exp(-0.5 * sig * sig * tLeft - k * sig * Math.sqrt(tLeft)), sSpot * Math.exp(-0.5 * sig * sig * tLeft + k * sig * Math.sqrt(tLeft))];
  const b1 = band(1), b2 = band(2);
  const strikes = D.legs.map((l) => l[1]);
  const lo = Math.min(sSpot * 0.9, b2[0], ...strikes);
  const hi = Math.max(sSpot * 1.1, b2[1], ...strikes);
  const ivs = D.legs.map((l) => implied(D.spot + D.basis, l[1], D.dte / 365, l[2], l[4]));
  const n = 240;
  const xs = [], ex = [], t0 = [];
  for (let i = 0; i <= n; i++) {
    const S = lo + ((hi - lo) * i) / n;
    let e = 0, t = 0;
    D.legs.forEach((l, k) => {
      const intr = l[2] === 'CE' ? Math.max(0, S - l[1]) : Math.max(0, l[1] - S);
      e += l[0] * D.lot * (intr - l[3]);
      t += l[0] * D.lot * (bs(S + D.basis, l[1], tLeft, ivs[k], l[2]) - l[3]);
    });
    xs.push(S); ex.push(e); t0.push(t);
  }
  const all = ex.concat(t0);
  let vmin = Math.min(...all), vmax = Math.max(...all);
  const pad = (vmax - vmin) * 0.08;
  vmin -= pad; vmax += pad;

  const ML = compact ? 56 : 64, MR = compact ? 12 : 16, MT = compact ? 56 : 60, MB = 52;
  const PW = width - ML - MR;
  const PH = height - MT - MB;
  const X = (v) => ML + ((v - lo) / (hi - lo)) * PW;
  const Y = (v) => MT + PH - ((v - vmin) / (vmax - vmin)) * PH;
  const gridDash = draft ? '1 3' : undefined;
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const sans = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' };

  const shapes = [];
  const labels = [];
  // sigma bands: 2 sigma (raised) under 1 sigma (pressed)
  shapes.push(<rect key="b2" x={X(b2[0])} y={MT} width={X(b2[1]) - X(b2[0])} height={PH} fill={c.raised} />);
  shapes.push(<rect key="b1" x={X(b1[0])} y={MT} width={X(b1[1]) - X(b1[0])} height={PH} fill={c.pressed} />);
  // y grid and ticks
  const ys = niceStep(vmax - vmin, compact ? 4 : 5);
  for (let v = Math.ceil(vmin / ys) * ys; v <= vmax; v += ys) {
    const yy = Math.round(Y(v)) + 0.5;
    const zero = Math.abs(v) < 1e-6;
    if (!zero) shapes.push(<line key={'gy' + v} x1={ML} x2={ML + PW} y1={yy} y2={yy} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
    labels.push(<div key={'yl' + v} layer-name="Y tick" style={{ ...mono, position: 'absolute', right: width - ML + 8, top: yy - 8, textAlign: 'right' }}>{zero ? '0' : group(v, intl)}</div>);
  }
  // x grid and ticks; a label that would cross the plot's own edges is left out (the grid line stays)
  const xsStep = niceStep(hi - lo, compact ? 4 : 6);
  for (let v = Math.ceil(lo / xsStep) * xsStep; v <= hi; v += xsStep) {
    const xx = Math.round(X(v)) + 0.5;
    shapes.push(<line key={'gx' + v} x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
    const half = monoW(group(v, intl)) / 2;
    if (xx - half < ML - 8 || xx + half > width - 4) continue;
    labels.push(<div key={'xl' + v} layer-name="X tick" style={{ ...mono, position: 'absolute', left: xx - 40, width: 80, top: MT + PH + 8, textAlign: 'center' }}>{group(v, intl)}</div>);
  }
  // sigma boundary ticks
  [b2[0], b1[0], b1[1], b2[1]].forEach((v, i) => {
    if (v < lo || v > hi) return;
    const xx = Math.round(X(v)) + 0.5;
    shapes.push(<line key={'st' + i} x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.lineStrong} strokeWidth="1" strokeDasharray="1 3" shapeRendering="crispEdges" />);
  });
  // profit and loss fills of the expiry curve
  const y0 = Y(0);
  let pf = 'M' + X(xs[0]).toFixed(1) + ' ' + y0.toFixed(1);
  let lf = pf;
  xs.forEach((S, i) => {
    pf += 'L' + X(S).toFixed(1) + ' ' + Y(Math.max(0, ex[i])).toFixed(1);
    lf += 'L' + X(S).toFixed(1) + ' ' + Y(Math.min(0, ex[i])).toFixed(1);
  });
  pf += 'L' + X(xs[n]).toFixed(1) + ' ' + y0.toFixed(1) + 'Z';
  lf += 'L' + X(xs[n]).toFixed(1) + ' ' + y0.toFixed(1) + 'Z';
  shapes.push(<g key="pf" opacity="0.14"><path d={pf} fill={c.profit} /></g>);
  shapes.push(<g key="lf" opacity="0.12"><path d={lf} fill={c.loss} /></g>);
  // zero line
  shapes.push(<line key="zero" x1={ML} x2={ML + PW} y1={Math.round(y0) + 0.5} y2={Math.round(y0) + 0.5} stroke={c.lineStrong} strokeWidth="1" shapeRendering="crispEdges" />);
  // curves
  let de = '', dt = '';
  xs.forEach((S, i) => {
    de += (i ? 'L' : 'M') + X(S).toFixed(1) + ' ' + Y(ex[i]).toFixed(1);
    dt += (i ? 'L' : 'M') + X(S).toFixed(1) + ' ' + Y(t0[i]).toFixed(1);
  });
  shapes.push(<path key="t0" d={dt} fill="none" stroke={c.text2} strokeWidth="1.5" strokeDasharray="5 4" strokeLinejoin="round" />);
  shapes.push(<path key="ex" d={de} fill="none" stroke={c.text} strokeWidth="2" strokeLinejoin="round" />);
  // spot line
  const sx = Math.round(X(sSpot)) + 0.5;
  shapes.push(<line key="spot" x1={sx} x2={sx} y1={MT} y2={MT + PH} stroke={c.text2} strokeWidth="1" strokeDasharray="2 3" shapeRendering="crispEdges" />);
  // plot frame (left axis and bottom axis)
  shapes.push(<line key="ax" x1={ML + 0.5} x2={ML + 0.5} y1={MT} y2={MT + PH} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
  shapes.push(<line key="ay" x1={ML} x2={ML + PW} y1={MT + PH + 0.5} y2={MT + PH + 0.5} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);

  // sigma captions: the app drops a caption that would print through the spot label (PayoffChart,
  // 7% of the range, sized for its wide chart); here the same intent is a pixel rule that holds at
  // 576, 548 and 390: a caption is dropped when its text would touch the spot label box.
  const spotText = fixed2(sSpot, intl);
  const spotHalf = (monoW(spotText) + 14) / 2;
  [[b2[0], '-2σ'], [b1[0], '-1σ'], [b1[1], '+1σ'], [b2[1], '+2σ']].forEach((s) => {
    if (s[0] < lo || s[0] > hi) return;
    if (Math.abs(X(s[0]) - sx) < spotHalf + monoW(s[1]) / 2 + 2) return;
    labels.push(<div key={s[1]} layer-name="Sigma caption" style={{ ...mono, position: 'absolute', left: X(s[0]) - 20, width: 40, top: MT - 20, textAlign: 'center' }}>{s[1]}</div>);
  });
  labels.push(
    <div key="spotTag" layer-name="Spot label" style={{ position: 'absolute', left: sx - 48, width: 96, top: MT - 24, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box', height: 20, padding: '0 6px', borderRadius: 4, background: c.raised, border: '1px solid ' + c.lineStrong, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{spotText}</div>
    </div>
  );
  const t0Label = shifted ? 'T+2d 6h' : 'T+0';
  const edge = compact ? 12 : 16;

  return (
    <div layer-name="Payoff plot" style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', ...style }}>
      <svg layer-name="Plot drawing" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
        {shapes}
      </svg>
      {/* Title: underlying and expiry with a space (owner decision 83; the source joins them with an em dash). */}
      <div layer-name="Plot title" style={{ position: 'absolute', left: edge, top: 12, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{D.u + ' ' + D.exp}</div>
      <div layer-name="Legend" style={{ position: 'absolute', right: edge, top: 14, display: 'flex', alignItems: 'center', gap: compact ? 12 : 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="16" height="8" viewBox="0 0 16 8" style={{ display: 'block' }}><path d="M0 4H16" stroke={c.text} strokeWidth="2" /></svg>
          <div style={sans}>At Expiry</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="16" height="8" viewBox="0 0 16 8" style={{ display: 'block' }}><path d="M0 4H5M8 4H13" stroke={c.text2} strokeWidth="1.5" /></svg>
          <div style={sans}>{t0Label}</div>
        </div>
      </div>
      <div layer-name="Y title" style={{ ...sans, position: 'absolute', left: edge, top: MT - 22 }}>Profit / Loss</div>
      {labels}
      <div layer-name="X title" style={{ ...sans, position: 'absolute', left: ML, width: PW, top: height - 24, textAlign: 'center' }}>Underlying Price</div>
      <div layer-name="Watermark" style={{ ...mono, position: 'absolute', right: edge, top: height - 24, opacity: 0.6 }}>openalgo.in</div>
    </div>
  );
}
