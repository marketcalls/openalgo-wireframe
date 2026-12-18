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
  dark: { grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)' },
  light: { grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)' },
  analyzer: { grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)' },
};

function KeyValueList({
  theme = 'dark',
  items = [
    { label: 'LTP', value: '1,543.25' },
    { label: 'Bid', value: '1,543.20', tone: 'buy' },
    { label: 'Ask', value: '1,543.30', tone: 'sell' },
    { label: 'Prev Close', value: '1,526.40' },
    { label: 'Open', value: '1,528.00' },
    { label: 'High', value: '1,548.90' },
    { label: 'Low', value: '1,524.40' },
    { label: 'Volume', value: '48.21L' },
  ],
  density = 32,
  columns = 1,
  wrap = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** tone auto colours by sign. mono false sets the value in sans (for words). */
  items?: { label: string; value: string; tone?: 'neutral' | 'auto' | 'profit' | 'loss' | 'buy' | 'sell'; mono?: boolean }[];
  /** Row height. 28 uses 12px text. */
  density?: 28 | 32 | 36;
  /** 2 splits the list into two equal columns with a 32 gutter. */
  columns?: 1 | 2;
  /** Long values wrap onto more lines at word boundaries instead of ending in an ellipsis. The row grows from its density height; the key stays on its first line. Off keeps one line per row. */
  wrap?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const fs = density === 28 ? 12 : 14;
  const lh = density === 28 ? '16px' : '20px';
  const padY = (density - (density === 28 ? 16 : 20)) / 2;
  const tone = (it) => {
    const t = it.tone || 'neutral';
    const s = (it.value || '').charAt(0);
    if (!it.value || it.value === '--') return c.text3;
    if (t === 'auto') return s === '+' ? c.profit : s === '-' ? c.loss : c.text;
    return { neutral: c.text, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell }[t];
  };
  const half = Math.ceil(items.length / 2);
  const groups = columns === 2 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div layer-name="Key value list" style={{ display: 'flex', gap: 32, width: '100%', minWidth: 0, ...style }}>
      {groups.map((g, gi) => (
        <div key={gi} layer-name="Column" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          {g.map((it, i) => (
            <div key={it.label} layer-name="Row" style={wrap
              ? { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, boxSizing: 'border-box', minHeight: density, padding: padY + 'px 0px', borderBottom: i < g.length - 1 ? '1px solid ' + c.grid : 'none' }
              : { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, boxSizing: 'border-box', height: density, borderBottom: i < g.length - 1 ? '1px solid ' + c.grid : 'none' }}>
              <div layer-name="Key" style={{ fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, color: c.text2, whiteSpace: 'nowrap', flexShrink: wrap ? 0 : undefined }}>{it.label}</div>
              <div layer-name="Value" style={wrap
                ? { minWidth: 0, flex: '0 1 auto', fontFamily: it.mono === false ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: fs, lineHeight: lh, color: tone(it), whiteSpace: 'normal', wordBreak: 'normal', overflowWrap: 'break-word', textAlign: 'right' }
                : { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: it.mono === false ? 'var(--font-sans)' : 'var(--font-mono)', fontSize: fs, lineHeight: lh, color: tone(it), whiteSpace: 'nowrap', textAlign: 'right' }}>{it.value || '--'}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', onFill: 'var(--color-dark-on-fill)' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', onFill: 'var(--color-light-on-fill)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', onFill: 'var(--color-analyzer-on-fill)' },
};

// Canvas text is the system sans (engine limit, spec section 6).
const SANS = 'SF Pro';
const GLYPH = 'M367.5 255.5C371.3 251.3 374.8 247.3 378.7 242.8C398.1 262.7 416.4 281.4 435.2 300.6C461.6 273.7 487.4 247.4 513.6 220.6C540.7 247.4 566.9 273.2 592.9 298.9C611.4 280.3 629.8 262 648.4 243.3C654.6 249.9 660.3 256.1 665.9 262.2C648.3 280.2 630.3 298.7 612.5 316.9C645.6 350.8 679 384.9 712.1 418.6C684.7 446.7 656.7 475.5 628.4 504.5C647.5 523.2 667.4 542.7 686.8 561.8C680.8 568.3 675 574.7 668.8 581.5C648.3 561.4 628.3 541.7 608.1 521.8C577.2 551.9 546.6 581.7 516 611.7C488.3 584.7 461 558 433.6 531.3C415.9 548.5 398.2 565.6 380.1 583.1C374.3 576.6 368.7 570.4 363.5 564.6C379.4 548 396.1 530.5 412.9 512.9C380.7 481.9 348 450.4 315.1 418.7C349.2 385 383 351.6 416.6 318.3C398.1 299.3 379.8 280.6 360.9 261.3C362.8 259.7 365 257.7 367.5 255.5ZM540.5 406C552 417.1 563.4 428.1 575 439.2C588.1 426.5 601.7 413.3 615.9 399.5C621.9 406.1 627.8 412.6 633.8 419.2C620.3 431.7 606.4 444.8 592.9 457.3C600 464.3 606.9 471.2 613.8 478.1C633.5 458.1 653.4 437.7 673.2 417.5C620.7 365.5 567.7 313.2 514.8 260.8C494.6 280.6 474.6 300.2 454.3 320C461.7 327 468.8 333.8 477.5 342.1C489.4 329.1 501.6 315.8 514.3 301.9C521 308.7 526.7 314.6 531.9 319.9C519.2 333.3 506.8 346.5 494.7 359.4C509.5 374.4 524.7 390 540.5 406ZM575.3 514.8C581.4 508.6 587.6 502.3 593.4 496.4C586.7 489.5 580.1 482.5 573.2 475.3C557.6 490.1 542.3 504.7 526.9 519.3C520.9 513.3 515.2 507.5 509.4 501.6C524.7 487 540 472.3 555.6 457.4C528.5 430.5 501.6 403.8 474.5 377C461.3 389.6 448 402.3 434.6 415.2C455 435.2 475.1 454.9 494.9 474.3C482.1 487.6 469.4 500.8 456.5 514.1C476.3 533.2 496.5 552.7 516.8 572.4C536.3 553.1 555.6 534.2 575.3 514.8ZM413.2 474.3C420.1 481 427 487.7 434.6 495.1C441.3 487.6 447.8 480.3 453.9 473.5C435.5 454.7 416.3 435.1 397.1 415.5C416.9 396.5 436.7 377.7 456.9 358.4C449.8 351.8 442.7 345.3 435.6 338.7C409 364.8 381.8 391.4 354.7 418C374.3 436.9 393.4 455.4 413.2 474.3Z';

function rng(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// A deterministic walk through anchor points [t, value]; the last anchor is hit exactly.
function walk(anchors, n, noise, seed) {
  const r = rng(seed);
  const tEnd = anchors[anchors.length - 1][0];
  const out = [];
  let e = 0;
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * tEnd;
    let j = 0;
    while (j < anchors.length - 2 && anchors[j + 1][0] < t) j++;
    const a = anchors[j];
    const b = anchors[j + 1];
    const f = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
    const base = a[1] + (b[1] - a[1]) * f;
    e = e * 0.82 + (r() - 0.5) * noise;
    const fade = i === n - 1 ? 0 : Math.min(1, (n - 1 - i) / 6);
    out.push(base + e * fade);
  }
  return out;
}

function niceStep(span, count) {
  const raw = span / Math.max(1, count);
  const e = Math.floor(Math.log10(raw));
  const f = raw / Math.pow(10, e);
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * Math.pow(10, e);
}

/* Tooltip strikes are grouped for their market (D4); the P&L figure carries its sign (spec number rule) */
const DATA = {
  indian: {
    straddle: {
      tEnd: 1070, n: 357, locale: 'en-IN', spotLast: 26012.45, synLast: 26043.15,
      main: [[0, 372], [30, 366], [90, 358], [180, 352], [270, 349], [374, 344], [376, 351], [420, 338], [495, 318], [525, 301], [575, 312], [675, 322], [749, 330], [751, 341], [790, 333], [850, 326], [910, 318], [970, 322], [1030, 329], [1070, 325.55]],
      spot: [[0, 25872], [120, 25846], [374, 25905], [376, 25930], [495, 25868], [600, 25921], [749, 25952], [751, 25968], [910, 26030], [1000, 26004], [1070, 26012.45]],
      times: [[0, '15 Dec'], [105, '11:00'], [225, '13:00'], [375, '16 Dec'], [480, '11:00'], [600, '13:00'], [750, '17 Dec'], [855, '11:00'], [975, '13:00']],
      tip: [
        { label: 'Straddle Price', value: '325.55' },
        { label: '• 26,000 Call:', value: '184.35' },
        { label: '• 26,000 Put:', value: '141.20' },
        { label: 'Synthetic Fut', value: '26,043.15' },
        { label: 'Spot Price', value: '26,012.45' },
      ],
    },
    pnl: {
      tEnd: 320, n: 321, locale: 'en-IN', spotLast: 26012.45, synLast: 26043.15,
      main: [[0, 0], [10, -62], [25, -148.2], [45, -40], [70, 120], [110, 477.75], [140, 420], [200, 690], [255, 912.6], [290, 820], [320, 776.75]],
      spot: [[0, 25951.2], [25, 25926], [70, 25968], [110, 26001.3], [180, 25990], [255, 26024], [320, 26012.45]],
      times: [[0, '17 Dec'], [45, '10:00'], [105, '11:00'], [165, '12:00'], [225, '13:00'], [285, '14:00']],
      tip: [
        { label: 'P&L', value: '+776.75', tone: 'profit' },
        { label: 'Spot', value: '26,012.45' },
        { label: 'ATM Strike', value: '26,000' },
        { label: 'Entry Strike', value: '26,000' },
        { label: 'Straddle', value: '325.55' },
        { label: 'Synthetic Fut', value: '26,043.15' },
        { label: 'Adjustments', value: '1' },
      ],
    },
  },
  crypto: {
    straddle: {
      tEnd: 4320, n: 360, locale: 'en-US', spotLast: 98412.5, synLast: 98412.5,
      main: [[0, 2240], [400, 2196], [900, 2130], [1440, 2088], [1800, 2052], [2200, 1968], [2500, 1830], [2880, 1902], [3300, 2010], [3700, 1974], [4000, 1928], [4320, 1955.5]],
      spot: [[0, 96940], [600, 97210], [1440, 96880], [2200, 97620], [2600, 98010], [3300, 97760], [3900, 98260], [4320, 98412.5]],
      times: [[205, '18:00'], [565, '15 Dec'], [925, '06:00'], [1285, '12:00'], [1645, '18:00'], [2005, '16 Dec'], [2365, '06:00'], [2725, '12:00'], [3085, '18:00'], [3445, '17 Dec'], [3805, '06:00'], [4165, '12:00']],
      tip: [
        { label: 'Straddle Price', value: '1,955.50' },
        { label: '• 98,000 Call:', value: '1,184.00' },
        { label: '• 98,000 Put:', value: '771.50' },
        { label: 'Synthetic Fut', value: '98,412.50' },
        { label: 'Spot Price', value: '98,412.50' },
      ],
    },
    pnl: {
      tEnd: 1440, n: 361, locale: 'en-US', spotLast: 98412.5, synLast: 98412.5,
      main: [[0, 0], [60, -18], [140, -31.15], [260, 12], [420, 48], [600, 30], [760, 74], [900, 96.4], [1080, 61], [1260, 55], [1440, 42.8]],
      spot: [[0, 97480], [300, 97210], [700, 97880], [900, 98160], [1200, 98300], [1440, 98412.5]],
      times: [[205, '18:00'], [565, '17 Dec'], [925, '06:00'], [1285, '12:00']],
      tip: [
        { label: 'P&L', value: '+42.80', tone: 'profit' },
        { label: 'Spot', value: '98,412.50' },
        { label: 'ATM Strike', value: '98,000' },
        { label: 'Entry Strike', value: '98,000' },
        { label: 'Straddle', value: '1,955.50' },
        { label: 'Synthetic Fut', value: '98,412.50' },
        { label: 'Adjustments', value: '6' },
      ],
    },
  },
};

export default function StraddlePlot({
  theme = 'dark',
  market = 'indian',
  mode = 'straddle',
  width = 1200,
  height = 663,
  main = true,
  spot = false,
  synthetic = false,
  crosshair = false,
  empty = false,
  branding = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** indian: NIFTY on NFO, Indian grouping. crypto: BTC on CRYPTO (24/7 session), international grouping. */
  market?: 'indian' | 'crypto';
  /** straddle: the rolling ATM straddle price over 3 days (Straddle Chart). pnl: the simulated P&L baseline split at zero over 1 day (Straddle PnL); its last-value tag carries the sign. */
  mode?: 'straddle' | 'pnl';
  /**
   * Narrow widths (tablet, phone) thin the time labels to one per 64 px, day labels first, as the engine does. Below 600 the price scales narrow and price labels sit one per 48 px.
   * @unit px
   */
  width?: number;
  /**
   * Plot height including the 24 time scale.
   * @unit px
   */
  height?: number;
  /** The Straddle or P&L series (right price scale). */
  main?: boolean;
  /** Spot on the left price scale, text2 1px with its price line. The left scale shows only while Spot or Synthetic Fut is on (D10). */
  spot?: boolean;
  /** Synthetic Fut on the left price scale, text3 1px dashed, no price line. */
  synthetic?: boolean;
  /** Crosshair on the last bar with the page's tooltip at its left. */
  crosshair?: boolean;
  /** An empty engine pane: grid only, before any data. */
  empty?: boolean;
  /** The engine's corner logo, on in the app. */
  branding?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const draft = theme === 'analyzer';
  const d = DATA[market][mode];
  const pnl = mode === 'pnl';
  const W = width;
  const H = height;
  const timeH = 24;
  const plotH = H - timeH;
  const showL = !empty && (spot || synthetic);
  const narrow = W < 600;
  const leftW = showL ? (narrow ? 72 : 80) : 0;
  const rightW = narrow ? 68 : 76;
  const plotW = W - leftW - rightW;
  const fmt = (v) => v.toLocaleString(d.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const n = d.n;
  const mainS = walk(d.main, n, pnl ? (market === 'crypto' ? 3 : 22) : market === 'crypto' ? 18 : 2.4, mode === 'pnl' ? 7 : 3);
  const spotS = walk(d.spot, n, market === 'crypto' ? 60 : 9, 5);
  const off = d.synLast - d.spotLast;
  const synS = spotS.map((v, i) => v + off + (i === n - 1 ? 0 : Math.sin(i / 7) * (market === 'crypto' ? 14 : 2.2)));
  const xAt = (i) => leftW + (i / (n - 1)) * (plotW - 10);
  const xT = (t) => leftW + (t / d.tEnd) * (plotW - 10);
  const pad = 20;
  let lo = Math.min.apply(null, mainS);
  let hi = Math.max.apply(null, mainS);
  if (pnl) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  const span = hi - lo;
  lo -= span * 0.08;
  hi += span * 0.08;
  const yR = (v) => pad + ((hi - v) / (hi - lo)) * (plotH - 2 * pad);
  let llo = Math.min(Math.min.apply(null, spotS), Math.min.apply(null, synS));
  let lhi = Math.max(Math.max.apply(null, spotS), Math.max.apply(null, synS));
  const lspan = lhi - llo;
  llo -= lspan * 0.1;
  lhi += lspan * 0.1;
  const yL = (v) => pad + ((lhi - v) / (lhi - llo)) * (plotH - 2 * pad);
  const ticks = (a, b) => {
    const st = niceStep(b - a, Math.round(plotH / (narrow ? 48 : 64)));
    const out = [];
    for (let v = Math.ceil(a / st) * st; v <= b; v += st) out.push(Math.round(v * 100) / 100 + 0);
    return out;
  };
  const rTicks = empty ? [] : ticks(lo, hi);
  const lTicks = showL ? ticks(llo, lhi) : [];
  const path = (arr, y) => 'M' + arr.map((v, i) => xAt(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('L');
  const y0 = yR(0);
  const area = (arr) => path(arr, yR) + 'L' + xAt(n - 1).toFixed(1) + ' ' + y0.toFixed(1) + 'L' + xAt(0).toFixed(1) + ' ' + y0.toFixed(1) + 'Z';
  const gridDash = draft ? '1 3' : 'none';
  const gx = [];
  for (let v = leftW + 60; v < leftW + plotW; v += 60) gx.push(v);
  const gy = [];
  for (let v = 60; v < plotH; v += 60) gy.push(v);
  const last = mainS[n - 1];
  const yLast = Math.round(yR(last));
  const pnlUp = last >= 0;
  const lastLabel = pnl && last > 0 ? '+' + fmt(last) : fmt(last);
  const tagFill = pnl ? (pnlUp ? c.profit : c.loss) : c.text;
  const tagInk = pnl ? c.onFill : c.surface;
  const ySpot = Math.round(yL(spotS[n - 1]));
  const ySynRaw = Math.round(yL(synS[n - 1]));
  const ySyn = spot && Math.abs(ySynRaw - ySpot) < 20 ? ySpot - 20 : ySynRaw;
  const chX = Math.round(xAt(n - 1));
  const axis = { position: 'absolute', fontFamily: SANS, fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  const tagS = { position: 'absolute', boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: 18, padding: '0 6px', fontFamily: SANS, fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  const titleS = { ...tagS, borderRadius: 3, background: c.surface, border: '1px solid ' + c.line, color: c.text2 };
  const clipId = 'sp-clip-' + mode + '-' + W + '-' + H;
  const tipW = 232;
  const clearOf = (yy, list) => list.every((t) => Math.abs(yy - t) > 18);
  const lg = 28;
  const mainTitle = pnl ? 'P&L' : 'Straddle';
  const timeLeft = (t) => Math.max(leftW + 4, Math.round(xT(t)) - 30);
  const timeAlign = (t) => (Math.round(xT(t)) - 30 < leftW + 4 ? 'left' : 'center');
  const isDay = (s) => s.indexOf(':') < 0;
  const keepT = [];
  d.times.forEach((t) => { if (isDay(t[1]) && keepT.every((k) => Math.abs(xT(k[0]) - xT(t[0])) >= 64)) keepT.push(t); });
  d.times.forEach((t) => { if (!isDay(t[1]) && keepT.every((k) => Math.abs(xT(k[0]) - xT(t[0])) >= 64)) keepT.push(t); });
  const times = d.times.filter((t) => keepT.indexOf(t) >= 0);
  return (
    <div layer-name="Straddle plot" style={{ position: 'relative', width: W, height: H, flexShrink: 0, overflow: 'hidden', background: c.surface, ...style }}>
      <svg layer-name="Plot" width={W} height={H} viewBox={'0 0 ' + W + ' ' + H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs>
          <clipPath id={clipId}><rect x={leftW} y="0" width={plotW} height={plotH} /></clipPath>
          <clipPath id={clipId + '-up'}><rect x={leftW} y="0" width={plotW} height={Math.max(0, y0)} /></clipPath>
          <clipPath id={clipId + '-dn'}><rect x={leftW} y={y0} width={plotW} height={Math.max(0, plotH - y0)} /></clipPath>
        </defs>
        <g layer-name="Grid" shapeRendering="crispEdges">
          {gy.map((v) => <line key={'gy' + v} x1={leftW} x2={leftW + plotW} y1={v + 0.5} y2={v + 0.5} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} />)}
          {gx.map((v) => <line key={'gx' + v} x1={v + 0.5} x2={v + 0.5} y1="0" y2={plotH} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} />)}
        </g>
        <g layer-name="Scale edges" shapeRendering="crispEdges">
          <line x1={leftW + plotW + 0.5} x2={leftW + plotW + 0.5} y1="0" y2={plotH} stroke={c.line} strokeWidth="1" />
          {showL && <line x1={leftW - 0.5} x2={leftW - 0.5} y1="0" y2={plotH} stroke={c.line} strokeWidth="1" />}
          <line x1="0" x2={W} y1={plotH + 0.5} y2={plotH + 0.5} stroke={c.line} strokeWidth="1" />
        </g>
        {!empty && pnl && main && (
          <g layer-name="P&L baseline">
            <path d={area(mainS)} fill={c.profitSoft} clipPath={'url(#' + clipId + '-up)'} />
            <path d={area(mainS)} fill={c.lossSoft} clipPath={'url(#' + clipId + '-dn)'} />
            <line x1={leftW} x2={leftW + plotW} y1={Math.round(y0) + 0.5} y2={Math.round(y0) + 0.5} stroke={c.text3} strokeWidth="1" strokeDasharray="2 3" shapeRendering="crispEdges" />
            <path d={path(mainS, yR)} fill="none" stroke={c.profit} strokeWidth="2" strokeLinejoin="round" clipPath={'url(#' + clipId + '-up)'} />
            <path d={path(mainS, yR)} fill="none" stroke={c.loss} strokeWidth="2" strokeLinejoin="round" clipPath={'url(#' + clipId + '-dn)'} />
          </g>
        )}
        {!empty && spot && <line layer-name="Spot price line" x1={leftW} x2={leftW + plotW} y1={ySpot + 0.5} y2={ySpot + 0.5} stroke={c.text2} strokeWidth="1" strokeDasharray="1 3" shapeRendering="crispEdges" />}
        {!empty && spot && <path layer-name="Spot line" d={path(spotS, yL)} fill="none" stroke={c.text2} strokeWidth="1" strokeLinejoin="round" clipPath={'url(#' + clipId + ')'} />}
        {!empty && synthetic && <path layer-name="Synthetic Fut line" d={path(synS, yL)} fill="none" stroke={c.text3} strokeWidth="1" strokeDasharray="4 3" strokeLinejoin="round" clipPath={'url(#' + clipId + ')'} />}
        {!empty && !pnl && main && <path layer-name="Straddle line" d={path(mainS, yR)} fill="none" stroke={c.text} strokeWidth="2" strokeLinejoin="round" clipPath={'url(#' + clipId + ')'} />}
        {!empty && main && <line layer-name="Last value line" x1={leftW} x2={leftW + plotW} y1={yLast + 0.5} y2={yLast + 0.5} stroke={tagFill} strokeWidth="1" strokeDasharray="1 3" shapeRendering="crispEdges" />}
        {!empty && crosshair && (
          <g layer-name="Crosshair" shapeRendering="crispEdges">
            <line x1={chX + 0.5} x2={chX + 0.5} y1="0" y2={plotH} stroke={c.text3} strokeWidth="1" strokeDasharray="4 4" />
            <line x1={leftW} x2={leftW + plotW} y1={yLast + 0.5} y2={yLast + 0.5} stroke={c.text3} strokeWidth="1" strokeDasharray="4 4" />
          </g>
        )}
        {!empty && crosshair && <circle cx={chX + 0.5} cy={yR(last)} r="3.5" fill={c.surface} stroke={c.accent} strokeWidth="1.5" />}
      </svg>
      {rTicks.filter((v) => clearOf(Math.round(yR(v)), [yLast])).map((v) => (
        <div key={'rt' + v} layer-name="Price label" style={{ ...axis, left: leftW + plotW + 8, top: Math.round(yR(v)) - 8, color: c.text3 }}>{fmt(v)}</div>
      ))}
      {lTicks.filter((v) => clearOf(Math.round(yL(v)), [spot ? ySpot : -99, synthetic ? ySyn : -99])).map((v) => (
        <div key={'lt' + v} layer-name="Left price label" style={{ ...axis, left: 0, width: leftW - 8, textAlign: 'right', top: Math.round(yL(v)) - 8, color: c.text3 }}>{fmt(v)}</div>
      ))}
      {!empty && times.map((t) => (
        <div key={'tm' + t[0]} layer-name="Time label" style={{ ...axis, left: timeLeft(t[0]), width: 60, textAlign: timeAlign(t[0]), top: plotH + 4, color: c.text3 }}>{t[1]}</div>
      ))}
      {!empty && main && <div layer-name="Last value tag" style={{ ...tagS, left: leftW + plotW + 1, top: yLast - 9, background: tagFill, color: tagInk }}>{lastLabel}</div>}
      {!empty && main && <div layer-name="Series title" style={{ ...titleS, right: rightW + 4, top: yLast - 9 }}>{mainTitle}</div>}
      {!empty && spot && <div layer-name="Spot tag" style={{ ...tagS, left: 0, width: leftW - 1, justifyContent: 'flex-end', top: ySpot - 9, background: c.text2, color: c.surface }}>{fmt(d.spotLast)}</div>}
      {!empty && spot && <div layer-name="Spot title" style={{ ...titleS, left: leftW + 4, top: ySpot - 9 }}>Spot</div>}
      {!empty && synthetic && <div layer-name="Synthetic Fut tag" style={{ ...tagS, left: 0, width: leftW - 1, justifyContent: 'flex-end', top: ySyn - 9, background: c.text3, color: c.surface }}>{fmt(d.synLast)}</div>}
      {!empty && synthetic && <div layer-name="Synthetic Fut title" style={{ ...titleS, left: leftW + 4, top: ySyn - 9 }}>Synthetic Fut</div>}
      {!empty && crosshair && (
        <div layer-name="Crosshair time tag" style={{ ...axis, left: Math.max(leftW, Math.min(leftW + plotW - 150, chX - 75)), width: 150, top: plotH + 3, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: c.accent, color: c.onAccent }}>{"Thu 17 Dec '26 14:35"}</div>
      )}
      {!empty && crosshair && (
        <div layer-name="Tooltip" style={{ position: 'absolute', left: Math.max(8, chX - 16 - tipW), top: narrow ? 12 : 24, display: 'flex' }}>
          <Popover theme={theme} width={tipW} padding={8}>
            <div layer-name="Tooltip rows" style={{ display: 'flex', flexDirection: 'column' }}>
              <KeyValueList theme={theme} density={28} items={d.tip} />
              <div layer-name="Tooltip time" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 28, borderTop: '1px solid ' + c.line, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>
                <div>17 Dec</div>
                <div>14:35 PM</div>
              </div>
            </div>
          </Popover>
        </div>
      )}
      {!empty && branding && (
        <div layer-name="Chart branding" style={{ position: 'absolute', left: leftW + 6, top: plotH - 22 - lg, height: lg + 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 7px', borderRadius: 6, border: '1px solid ' + c.line, background: c.surface }}>
          <svg width={lg} height={lg} viewBox="315.1 217.65 397 397" style={{ flexShrink: 0 }}>
            <path d={GLYPH} fill={c.text3} />
          </svg>
        </div>
      )}
    </div>
  );
}
