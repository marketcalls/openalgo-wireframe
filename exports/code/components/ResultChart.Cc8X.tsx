const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', lossSoft: 'var(--color-dark-loss-soft)', onFill: 'var(--color-dark-on-fill)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', lossSoft: 'var(--color-light-loss-soft)', onFill: 'var(--color-light-on-fill)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', lossSoft: 'var(--color-analyzer-loss-soft)', onFill: 'var(--color-analyzer-on-fill)', rule: 'dashed' },
};

// Month-end value of 1,00,000 (in thousands), 17 Dec 2021 then Dec 2021 to Dec 2026.
const P = [100, 100.4, 101.5, 98, 100.5, 99, 95, 91, 95.5, 99.5, 97.5, 100.5, 103.5, 104.5, 103, 101.5, 103, 106, 109, 112, 115, 114, 117, 115, 119, 123.2, 125, 128, 130, 133, 135, 139, 142, 144, 148, 142, 139.5, 143.2, 137, 131, 126.4, 131, 138, 148.5, 151, 150, 153, 155, 157, 159.5, 156.6, 160.4, 166.6, 168.6, 169.6, 173.5, 172.3, 170.4, 174.2, 177, 178.6, 178.4];
const B = [100, 100.2, 101.8, 97.5, 99.5, 97, 92, 86.6, 93, 96.5, 98, 101.5, 106, 104.5, 106, 103.5, 104, 107, 110, 113, 116.5, 114.5, 117, 113.5, 119.5, 125.4, 124.5, 125.8, 127.5, 130.5, 129.5, 134.5, 138, 139.5, 143.5, 133, 130.5, 136.5, 133, 128, 126, 129.5, 134, 140, 142.5, 140, 143, 146, 149, 150.8, 148, 150.5, 154.5, 155, 156, 158.5, 157, 155.5, 157.5, 159, 160.8, 160.4];
// SIP: value over invested, by installment (0 to 60), for the holding and for a SIP into the benchmark.
const SV = [[0, 1], [1, 1], [3, 0.985], [5, 0.952], [6, 0.97], [8, 1.03], [12, 1.099], [18, 1.12], [24, 1.186], [30, 1.23], [33, 1.27], [36, 1.256], [39, 1.17], [41, 1.15], [44, 1.22], [48, 1.316], [54, 1.36], [60, 1.4105]];
// Losing plan: below cost 71% of the time, worst 31.40% under, the last 2 years under, ending at 0.94x.
const SVL = [[0, 1], [1, 1], [3, 0.97], [6, 0.93], [9, 0.95], [12, 0.98], [15, 1.02], [18, 1.05], [21, 1.03], [24, 0.98], [27, 0.94], [30, 0.97], [33, 1.01], [35, 1.02], [36, 0.99], [39, 0.92], [42, 0.84], [45, 0.76], [48, 0.70], [50, 0.686], [53, 0.74], [56, 0.82], [58, 0.88], [60, 0.9365]];
const SB = [[0, 1], [1, 1], [3, 0.97], [5, 0.93], [8, 1.0], [12, 1.06], [18, 1.1], [24, 1.17], [30, 1.2], [36, 1.2], [39, 1.14], [41, 1.12], [44, 1.18], [48, 1.27], [54, 1.3], [60, 1.329]];
const RULES = [['Never', 181.2, '6 4'], ['Yearly', 179.1, '2 3'], ['Quarterly', 178.4, ''], ['Monthly', 176.9, '8 3 2 3'], ['Drift 5%', 179.6, '1 2']];
const EOY = [['2021', 0.4, 0.2], ['2022', 4.1, 4.3], ['2023', 17.9, 20.0], ['2024', 16.2, 8.8], ['2025', 11.4, 10.5], ['2026', 12.3, 6.4]];

function group(n) {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  if (s.length <= 3) return (neg ? '-' : '') + s;
  const last = s.slice(-3);
  let rest = s.slice(0, -3);
  const parts = [];
  while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
  if (rest) parts.unshift(rest);
  return (neg ? '-' : '') + parts.join(',') + ',' + last;
}
function dense(a, seed, amp) {
  const out = [];
  const k = 5;
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const v = a[i] + (a[i + 1] - a[i]) * t;
      const q = i * k + j;
      out.push(v + Math.sin(Math.PI * t) * (Math.sin(q * 1.93 + seed) + 0.6 * Math.sin(q * 4.37 + seed * 2)) * amp * v);
    }
  }
  out.push(a[a.length - 1]);
  return out;
}
function anchors(list, n) {
  const out = [];
  for (let m = 0; m <= n; m++) {
    let k = 0;
    while (k < list.length - 2 && list[k + 1][0] < m) k++;
    const a = list[k], b = list[k + 1];
    const t = b[0] === a[0] ? 0 : (m - a[0]) / (b[0] - a[0]);
    out.push(a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, t)));
  }
  return out;
}

export default function ResultChart({
  theme = 'dark',
  kind = 'cumulative',
  width = 1168,
  height = 400,
  crosshair = -1,
  crossDate = '4 Mar 2025',
  benchmark = 'NIFTY',
  outcome = 'gain', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** cumulative: value of 1,00,000, portfolio against benchmark. drawdown: below the previous peak. compare: the five rebalancing rules on one axis. eoy: calendar-year bars against the benchmark. sip: value, invested and a SIP into the benchmark. */
  kind?: 'cumulative' | 'drawdown' | 'compare' | 'eoy' | 'sip';
  /** @unit px */
  width?: number;
  /** @unit px */
  height?: number;
  /** Month index (0 to 61) under the pointer: crosshair, dots and the legend readout. -1 hides it. */
  crosshair?: number;
  /** Date the legend prints for the crosshair. */
  crossDate?: string;
  /** Benchmark symbol, as the legend names it. */
  benchmark?: string;
  /** sip only. gain: the plan ends at 8,46,300. loss: the plan ends at 5,61,880, below what was put in. */
  outcome?: 'gain' | 'loss';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const draft = theme === 'analyzer';
  const gridDash = draft ? '1 3' : undefined;
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const sans = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' };
  const LG = 28, RS = 88, MB = 28;
  const MT = LG + 8;
  const PW = width - RS;
  const PH = height - MT - MB;
  const shapes = [];
  const labels = [];
  const legend = [];
  const tags = [];

  const sample = (key, stroke, dash, w) => (
    <svg key={key + 's'} width="16" height="8" viewBox="0 0 16 8">
      <path d="M0 4H16" stroke={stroke} strokeWidth={w || 2} strokeDasharray={dash || undefined} />
    </svg>
  );
  const legendItem = (name, marker, value) => (
    <div key={name} layer-name="Legend item" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {marker}
      <div style={sans}>{name}</div>
      {value ? <div style={{ ...mono, color: c.text }}>{value}</div> : null}
    </div>
  );
  const scaleTag = (key, y, text, fill, ink) => (
    <div key={key} layer-name="Scale tag" style={{ position: 'absolute', left: PW, top: Math.round(y) - 10, height: 20, width: RS, boxSizing: 'border-box', padding: '0 8px', display: 'flex', alignItems: 'center', background: fill === 'outline' ? c.surface : fill, border: fill === 'outline' ? '1px solid ' + ink : 'none', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: ink, whiteSpace: 'nowrap' }}>{text}</div>
  );
  const hLines = (ticks, y, fmt, zero) => {
    ticks.forEach((v) => {
      const yy = Math.round(y(v)) + 0.5;
      const isZero = zero !== undefined && Math.abs(v - zero) < 1e-9;
      const atFloor = yy > MT + PH - 10;
      shapes.push(<line key={'g' + v} x1={0} x2={PW} y1={yy} y2={yy} stroke={isZero ? c.lineStrong : c.grid} strokeWidth="1" strokeDasharray={isZero ? undefined : gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'yl' + v} layer-name="Scale label" style={{ ...mono, position: 'absolute', left: PW + 8, top: atFloor ? yy - 20 : yy - 8 }}>{fmt(v)}</div>);
    });
  };
  const frame = () => {
    shapes.push(<line key="scale" x1={PW + 0.5} x2={PW + 0.5} y1={MT} y2={MT + PH} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
    shapes.push(<line key="time" x1={0} x2={width} y1={MT + PH + 0.5} y2={MT + PH + 0.5} stroke={c.line} strokeWidth="1" shapeRendering="crispEdges" />);
  };
  const yearTicks = (x, firstJan, perYear) => {
    ['2022', '2023', '2024', '2025', '2026'].forEach((yr, i) => {
      const xx = Math.round(x(firstJan + i * perYear)) + 0.5;
      const atEdge = xx < 24;
      shapes.push(<line key={'v' + yr} x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} shapeRendering="crispEdges" />);
      labels.push(<div key={'xl' + yr} layer-name="Time label" style={{ ...mono, position: 'absolute', left: atEdge ? 0 : xx - 24, width: 48, top: MT + PH + 6, textAlign: atEdge ? 'left' : 'center' }}>{yr}</div>);
    });
  };
  const path = (pts, x, y) => {
    let d = '';
    pts.forEach((v, i) => { d += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); });
    return d;
  };

  if (kind === 'cumulative' || kind === 'compare') {
    const p = dense(P, 0.3, 0.0075);
    const n = p.length - 1;
    const series = kind === 'cumulative'
      ? [['Portfolio', p, c.ink, '', 2], [benchmark, dense(B, 1.7, 0.008), c.text3, '5 4', 1.5]]
      : RULES.map((r) => [r[0], p.map((v, i) => v * (1 + (r[1] / 178.4 - 1) * (i / n)) * (r[0] === 'Never' ? 1 + 0.012 * Math.sin((i / n) * Math.PI * 3) * (i / n) : 1)), r[0] === 'Quarterly' ? c.ink : c.text3, r[2], r[0] === 'Quarterly' ? 2 : 1.25]);
    const lo = 80, hi = 190;
    const x = (i) => (i / n) * PW;
    const y = (v) => MT + PH - ((v - lo) / (hi - lo)) * PH;
    hLines([80, 100, 120, 140, 160, 180], y, (v) => group(v * 1000));
    yearTicks(x, 10, 60);
    frame();
    series.slice().reverse().forEach((s) => {
      shapes.push(<path key={'l' + s[0]} d={path(s[1], x, y)} fill="none" stroke={s[2]} strokeWidth={s[4]} strokeDasharray={s[3] || undefined} strokeLinejoin="round" strokeLinecap="round" />);
    });
    const at = crosshair >= 0 ? crosshair * 5 : -1;
    if (at >= 0) {
      const xx = Math.round(x(at)) + 0.5;
      shapes.push(<line key="cross" x1={xx} x2={xx} y1={MT} y2={MT + PH} stroke={c.text3} strokeWidth="1" strokeDasharray="3 3" shapeRendering="crispEdges" />);
      series.forEach((s) => shapes.push(<circle key={'dot' + s[0]} cx={x(at)} cy={y(s[1][at])} r="3.5" fill={s[2]} stroke={c.surface} strokeWidth="1.5" />));
    }
    series.forEach((s) => legend.push(legendItem(s[0], sample(s[0], s[2], s[3], s[4]), at >= 0 ? group(s[1][at] * 1000) : '')));
    const ends = series.map((s) => [s[0], y(s[1][n]), group(s[1][n] * 1000), s[0] === 'Portfolio' || s[0] === 'Quarterly']).sort((a, b) => a[1] - b[1]);
    let prev = -100;
    ends.forEach((e) => {
      const yy = Math.max(e[1], prev + 20);
      prev = yy;
      tags.push(scaleTag('t' + e[0], yy, e[2], e[3] ? c.ink : c.raised, e[3] ? c.onInk : c.text2));
    });
  } else if (kind === 'drawdown') {
    const p = dense(P, 0.3, 0.0075);
    const n = p.length - 1;
    let peak = 0;
    const raw = p.map((v) => { peak = Math.max(peak, v); return (v / peak - 1) * 100; });
    const worstRaw = Math.min.apply(null, raw);
    const dd = raw.map((v) => (v * 14.62) / Math.abs(worstRaw));
    const lo = -16, hi = 1;
    const x = (i) => (i / n) * PW;
    const y = (v) => MT + PH - ((v - lo) / (hi - lo)) * PH;
    hLines([0, -5, -10, -15], y, (v) => (v === 0 ? '0.00%' : v.toFixed(2) + '%'), 0);
    yearTicks(x, 10, 60);
    frame();
    let area = 'M0 ' + y(0).toFixed(1);
    dd.forEach((v, i) => { area += 'L' + x(i).toFixed(1) + ' ' + y(v).toFixed(1); });
    area += 'L' + PW + ' ' + y(0).toFixed(1) + 'Z';
    shapes.push(<path key="area" d={area} fill={c.lossSoft} />);
    shapes.push(<path key="line" d={path(dd, x, y)} fill="none" stroke={c.loss} strokeWidth="1.5" strokeLinejoin="round" />);
    let wi = 0;
    dd.forEach((v, i) => { if (v < dd[wi]) wi = i; });
    const wy = Math.round(y(dd[wi])) + 0.5;
    shapes.push(<line key="worst" x1={x(wi)} x2={PW} y1={wy} y2={wy} stroke={c.loss} strokeWidth="1" strokeDasharray="2 3" shapeRendering="crispEdges" />);
    tags.push(scaleTag('worst', wy, '-14.62%', c.loss, c.onFill));
    legend.push(legendItem('Drawdown', <div key="m" style={{ width: 8, height: 8, borderRadius: 2, background: c.loss }} />, ''));
  } else if (kind === 'sip') {
    const N = 60;
    const inv = [];
    for (let m = 0; m <= N; m++) inv.push(m * 10000);
    const lossPlan = outcome === 'loss';
    const endV = lossPlan ? 561880 : 846300;
    const rv = anchors(lossPlan ? SVL : SV, N), rb = anchors(SB, N);
    const val = dense(rv.map((r, m) => r * inv[m]), 0.9, 0.01);
    const ben = dense(rb.map((r, m) => r * inv[m]), 2.3, 0.009);
    const n = val.length - 1;
    const lo = 0, hi = 900000;
    const x = (i) => (i / n) * PW;
    const y = (v) => MT + PH - ((v - lo) / (hi - lo)) * PH;
    hLines([0, 200000, 400000, 600000, 800000], y, (v) => group(v), 0);
    yearTicks(x, 0, 60);
    frame();
    let dInv = '';
    for (let m = 0; m < N; m++) {
      const x0 = x(m * 5).toFixed(1), x1 = x((m + 1) * 5).toFixed(1), yy = y(inv[m + 1]).toFixed(1);
      dInv += (m ? 'L' : 'M') + x0 + ' ' + yy + 'L' + x1 + ' ' + yy;
    }
    const s = [[benchmark + ' SIP', ben, c.ink, '2 3', 1.5, path(ben, x, y)], ['Invested', inv, c.text3, '5 4', 1.5, dInv], ['Value', val, c.profit, '', 2, path(val, x, y)]];
    s.forEach((q) => shapes.push(<path key={'l' + q[0]} d={q[5]} fill="none" stroke={q[2]} strokeWidth={q[4]} strokeDasharray={q[3] || undefined} strokeLinejoin="round" />));
    [['Value', c.profit, '', 2], ['Invested', c.text3, '5 4', 1.5], [benchmark + ' SIP', c.ink, '2 3', 1.5]].forEach((q) => legend.push(legendItem(q[0], sample(q[0], q[1], q[2], q[3]), '')));
    const ends = [['Value', y(endV), group(endV), c.profit, c.onFill], [benchmark + ' SIP', y(797400), group(797400), c.raised, c.text2], ['Invested', y(600000), group(600000), c.raised, c.text2]].sort((a, b) => a[1] - b[1]);
    let prev = -100;
    ends.forEach((e) => { const yy = Math.max(e[1], prev + 20); prev = yy; tags.push(scaleTag('t' + e[0], yy, e[2], e[3], e[4])); });
  } else {
    const lo = 0, hi = 22;
    const y = (v) => MT + PH - ((v - lo) / (hi - lo)) * PH;
    hLines([0, 5, 10, 15, 20], y, (v) => v + '%', 0);
    frame();
    const gw = PW / EOY.length;
    EOY.forEach((e, i) => {
      const gx = i * gw;
      const bw = Math.min(40, gw * 0.28);
      const x0 = gx + gw / 2 - bw - 2;
      shapes.push(<rect key={'b' + e[0]} x={x0} y={y(e[2])} width={bw} height={y(0) - y(e[2])} fill={c.text3} />);
      shapes.push(<rect key={'p' + e[0]} x={x0 + bw + 4} y={y(e[1])} width={bw} height={y(0) - y(e[1])} fill={c.ink} />);
      labels.push(<div key={'xl' + e[0]} layer-name="Year label" style={{ ...mono, position: 'absolute', left: gx, width: gw, top: MT + PH + 6, textAlign: 'center' }}>{e[0]}</div>);
    });
    const avg = EOY.reduce((s, e) => s + e[1], 0) / EOY.length;
    const ay = Math.round(y(avg)) + 0.5;
    shapes.push(<line key="avg" x1={0} x2={PW} y1={ay} y2={ay} stroke={c.loss} strokeWidth="1.5" strokeDasharray="6 4" />);
    tags.push(scaleTag('avg', ay, avg.toFixed(2) + '%', 'outline', c.loss));
    legend.push(legendItem(benchmark, <div key="m1" style={{ width: 8, height: 8, borderRadius: 2, background: c.text3 }} />, ''));
    legend.push(legendItem('Portfolio', <div key="m2" style={{ width: 8, height: 8, borderRadius: 2, background: c.ink }} />, ''));
    legend.push(legendItem('average year', sample('avg', c.loss, '4 3', 1.5), ''));
  }

  return (
    <div layer-name={'Result chart, ' + kind} style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', ...style }}>
      <svg layer-name="Chart drawing" width={width} height={height} viewBox={'0 0 ' + width + ' ' + height} style={{ position: 'absolute', left: 0, top: 0, display: 'block' }}>
        {shapes}
      </svg>
      <div layer-name="Legend" style={{ position: 'absolute', left: 0, top: 0, width: PW, height: LG, display: 'flex', alignItems: 'center', gap: 16 }}>
        {legend}
        <div style={{ flex: 1 }} />
        {crosshair >= 0 && (kind === 'cumulative' || kind === 'compare') ? <div style={sans}>{crossDate}</div> : null}
      </div>
      {labels}
      {tags}
    </div>
  );
}
