const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', onFill: 'var(--color-dark-on-fill)' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', onFill: 'var(--color-light-on-fill)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', onFill: 'var(--color-analyzer-on-fill)' },
};

const WARM = 40;
// Canvas text is the system sans, not the app's families (engine limit, spec section 6).
const SANS = 'SF Pro';
// Engine-fixed alert colours (alerts/visuals.ts), the same in every look. Edge is shade(colour, -0.25).
const ALERT = { armed: '#3b82f6', paused: '#3b82f6', triggered: '#22c55e', disabled: '#64748b', expired: '#d97706' };
const ALERT_EDGE = { armed: '#2c62b9', paused: '#2c62b9', triggered: '#1a9447', disabled: '#4b5768', expired: '#a35905' };
const ALERT_BADGE = { armed: 'Alert', paused: 'Paused', triggered: 'Triggered', disabled: 'Disabled', expired: 'Expired' };
const ALERT_INK = '#ffffff';
// Comparison colours, handed out in this order by lib/trading/comparisonColors.ts. One value in every look.
const SERIES = { amber: 'var(--color-series-amber)', lime: 'var(--color-series-lime)', cyan: 'var(--color-series-cyan)', violet: 'var(--color-series-violet)', pink: 'var(--color-series-pink)' };
// primitives/openalgo-glyph.ts, the engine's corner logo.
const GLYPH = 'M367.5 255.5C371.3 251.3 374.8 247.3 378.7 242.8C398.1 262.7 416.4 281.4 435.2 300.6C461.6 273.7 487.4 247.4 513.6 220.6C540.7 247.4 566.9 273.2 592.9 298.9C611.4 280.3 629.8 262 648.4 243.3C654.6 249.9 660.3 256.1 665.9 262.2C648.3 280.2 630.3 298.7 612.5 316.9C645.6 350.8 679 384.9 712.1 418.6C684.7 446.7 656.7 475.5 628.4 504.5C647.5 523.2 667.4 542.7 686.8 561.8C680.8 568.3 675 574.7 668.8 581.5C648.3 561.4 628.3 541.7 608.1 521.8C577.2 551.9 546.6 581.7 516 611.7C488.3 584.7 461 558 433.6 531.3C415.9 548.5 398.2 565.6 380.1 583.1C374.3 576.6 368.7 570.4 363.5 564.6C379.4 548 396.1 530.5 412.9 512.9C380.7 481.9 348 450.4 315.1 418.7C349.2 385 383 351.6 416.6 318.3C398.1 299.3 379.8 280.6 360.9 261.3C362.8 259.7 365 257.7 367.5 255.5ZM540.5 406C552 417.1 563.4 428.1 575 439.2C588.1 426.5 601.7 413.3 615.9 399.5C621.9 406.1 627.8 412.6 633.8 419.2C620.3 431.7 606.4 444.8 592.9 457.3C600 464.3 606.9 471.2 613.8 478.1C633.5 458.1 653.4 437.7 673.2 417.5C620.7 365.5 567.7 313.2 514.8 260.8C494.6 280.6 474.6 300.2 454.3 320C461.7 327 468.8 333.8 477.5 342.1C489.4 329.1 501.6 315.8 514.3 301.9C521 308.7 526.7 314.6 531.9 319.9C519.2 333.3 506.8 346.5 494.7 359.4C509.5 374.4 524.7 390 540.5 406ZM575.3 514.8C581.4 508.6 587.6 502.3 593.4 496.4C586.7 489.5 580.1 482.5 573.2 475.3C557.6 490.1 542.3 504.7 526.9 519.3C520.9 513.3 515.2 507.5 509.4 501.6C524.7 487 540 472.3 555.6 457.4C528.5 430.5 501.6 403.8 474.5 377C461.3 389.6 448 402.3 434.6 415.2C455 435.2 475.1 454.9 494.9 474.3C482.1 487.6 469.4 500.8 456.5 514.1C476.3 533.2 496.5 552.7 516.8 572.4C536.3 553.1 555.6 534.2 575.3 514.8ZM413.2 474.3C420.1 481 427 487.7 434.6 495.1C441.3 487.6 447.8 480.3 453.9 473.5C435.5 454.7 416.3 435.1 397.1 415.5C416.9 396.5 436.7 377.7 456.9 358.4C449.8 351.8 442.7 345.3 435.6 338.7C409 364.8 381.8 391.4 354.7 418C374.3 436.9 393.4 455.4 413.2 474.3Z';
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function rng(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// down: the last bar closes under its open. Otherwise it closes over it, as every board drew before the prop.
function makeSeries(n, seed, dayStart, ds, down) {
  const r = rng(seed);
  const out = [];
  let p = 100;
  const total = n + WARM;
  for (let i = 0; i < total; i++) {
    const s = i - WARM;
    const t = s < 0 ? -1 : s / (n - 1);
    const trend = t < 0 ? 0.0008 : t < 0.16 ? -0.0034 : t < 0.3 ? 0.0004 : t < 0.5 ? 0.0036 : t < 0.64 ? -0.0018 : t < 0.84 ? 0.0034 : t < 0.93 ? -0.0022 : 0.0026;
    const drift = trend + 0.0016 * Math.sin(s / 3.1 + seed);
    const vol = 0.0074 * (0.55 + 0.95 * r());
    const o = p * (1 + (r() - 0.5) * 0.0016);
    let c = o * (1 + drift + (r() - 0.5) * vol * 1.7);
    if (i === total - 1 && !down && c <= o) c = o * 1.0016;
    if (i === total - 1 && down && c >= o) c = o * 0.9984;
    const h = Math.max(o, c) * (1 + r() * vol * 0.62);
    const l = Math.min(o, c) * (1 - r() * vol * 0.62);
    const slot = (((s - dayStart) % ds) + ds) % ds;
    const v = (0.3 + r() * 0.6) * (1 + (Math.abs(c - o) / o) * 110) * (slot < 3 ? 2.1 : slot > ds - 5 ? 1.5 : 1);
    out.push({ o, h, l, c, v });
    p = c;
  }
  return out;
}

function ema(vals, n) {
  const k = 2 / (n + 1);
  let e = vals[0];
  return vals.map((v) => (e = v * k + e * (1 - k)));
}

function rsi(cl, n) {
  let g = 0;
  let l = 0;
  const out = [50];
  for (let i = 1; i < cl.length; i++) {
    const d = cl[i] - cl[i - 1];
    const up = Math.max(d, 0);
    const dn = Math.max(-d, 0);
    if (i <= n) {
      g += up / n;
      l += dn / n;
    } else {
      g = (g * (n - 1) + up) / n;
      l = (l * (n - 1) + dn) / n;
    }
    out.push(l === 0 ? 100 : 100 - 100 / (1 + g / l));
  }
  return out;
}

// scale/ticks.ts: a nice step for the span, walked up the 1, 2, 2.5, 5 ladder until the count fits.
function niceNum(x) {
  const e = Math.floor(Math.log10(x));
  const f = x / Math.pow(10, e);
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * Math.pow(10, e);
}

function nextNice(s) {
  const e = Math.floor(Math.log10(s));
  const f = s / Math.pow(10, e);
  const r = [1, 2, 2.5, 5].find((x) => x > f * (1 + 1e-9));
  return (r || 10) * Math.pow(10, e);
}

function tickStep(a, b, maxT) {
  let s = niceNum((b - a) / Math.max(1, maxT - 1));
  for (let g = 0; g < 20 && Math.round((Math.floor(b / s) * s - Math.ceil(a / s) * s) / s) + 1 > maxT; g++) s = nextNice(s);
  return s;
}

// Rough advance widths of the system sans, in em, to size the price scale to its widest label.
function tw(s, size) {
  let w = 0;
  String(s).split('').forEach((ch) => {
    w += /[0-9]/.test(ch) ? 0.6 : ',.: \''.indexOf(ch) >= 0 ? 0.27 : ch === '-' ? 0.4 : ch === '%' ? 0.85 : /[A-Z]/.test(ch) ? 0.66 : 0.55;
  });
  return w * size;
}

const two = (v) => (v < 10 ? '0' + v : '' + v);

function ChartCanvas({
  theme = 'dark',
  width = 1016,
  height = 560,
  kind = 'candles',
  bars = 92,
  seed = 11,
  last = 1543.25,
  range = 0.026,
  volume = true,
  averages = true,
  study = 'none',
  crosshair = true,
  position = true,
  positionPrice = 1531.4,
  positionQty = '250',
  positionPnl = '+2,962.50',
  order = true,
  orderPrice = 1552,
  orderLabel = 'SELL LIMIT 250',
  alert = false,
  alertPrice = 1556.5,
  compact = false,
  market = 'indian',
  currency = market === 'crypto' ? 'USD' : 'INR',
  symbol = market === 'crypto' ? 'BTCUSDFUT' : 'RELIANCE',
  legendClear = 0,
  crosshairBar = -1,
  rsiLast = 61.42,
  countdown = '00:04:52',
  orders = [],
  orderState = 'idle',
  orderFrom = 0,
  alerts = [],
  priceLevels = [],
  bid = 0,
  ask = 0,
  tradePanel = false,
  oneClick = false,
  tradeQty = market === 'crypto' ? '2' : '250',
  tradeScale = 0.72,
  branding = true,
  brandingLabel = false,
  sessionShading = 'none',
  sessionClock = false,
  clock = market === 'crypto' ? '09:05:08' : '14:35:08',
  backtestMarkers = false,
  comparison = false,
  comparisonSymbol = market === 'crypto' ? 'ETHUSDFUT' : 'NIFTY',
  comparisonLast = market === 'crypto' ? 3642.35 : 26012.45,
  lastDirection = 'up',
  comparisonTone = 'amber', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * @unit px
   */
  width?: number;
  /**
   * @unit px
   */
  height?: number;
  /** none hides the bars but keeps the series' last price line and tag, as the TPO and Session Volume Profile chart types do. */
  kind?: 'candles' | 'line' | 'area' | 'none';
  bars?: number;
  seed?: number;
  /**
   * Last traded price. The series is scaled so its final close lands here.
   */
  last?: number;
  /**
   * High to low span of the series as a fraction of price.
   */
  range?: number;
  volume?: boolean;
  averages?: boolean;
  study?: 'none' | 'rsi';
  crosshair?: boolean;
  position?: boolean;
  positionPrice?: number;
  /** Signed net quantity: positive draws LONG in profit, negative SHORT in loss. */
  positionQty?: string;
  /** Signed open P&L, already grouped. The pill adds the market currency. */
  positionPnl?: string;
  order?: boolean;
  orderPrice?: number;
  /** Side, type and quantity, e.g. 'SELL LIMIT 250'. Used when orders is empty. */
  orderLabel?: string;
  alert?: boolean;
  alertPrice?: number;
  compact?: boolean;
  market?: 'indian' | 'crypto';
  /** Digit grouping and the position pill currency. */
  currency?: 'INR' | 'USD';
  /** Instrument named in alert titles. */
  symbol?: string;
  /**
   * Top clearance of the price mapping. 0 keeps 66 (34 compact).
   * @unit px
   */
  legendClear?: number;
  /** Bar under the crosshair. -1 keeps bar 0.44 x bars; pass bars - 1 for the forming bar the legend reads. */
  crosshairBar?: number;
  /** RSI 14 at the last bar. */
  rsiLast?: number;
  /** Bar countdown under the last price. Empty hides it. */
  countdown?: string;
  orders?: { side: 'BUY' | 'SELL'; type: string; qty: string; price: number; state?: 'idle' | 'hover' | 'drag' | 'close'; from?: number }[];
  /** State of the first working order line. close is the pointer on its cancel cross. */
  orderState?: 'idle' | 'hover' | 'drag' | 'close';
  /** Price the dragged line came from. 0 picks one above it. */
  orderFrom?: number;
  alerts?: { price: number; state: 'armed' | 'triggered' | 'disabled' | 'expired' | 'paused'; side?: 'lower' | 'upper'; title?: string }[];
  priceLevels?: { kind: 'last' | 'prevClose' | 'high' | 'low' | 'bid' | 'ask'; show: 'both' | 'line' | 'tag' | 'off'; price?: number }[];
  /** Best bid. 0 is one tick under last. */
  bid?: number;
  /** Best ask. 0 is one tick over last. */
  ask?: number;
  /** The engine's on-canvas SELL, quantity, BUY panel. */
  tradePanel?: boolean;
  oneClick?: boolean;
  tradeQty?: string;
  tradeScale?: number;
  /** The engine's corner logo, on in the app. */
  branding?: boolean;
  /** The logo as hovered: the wording unrolls. */
  brandingLabel?: boolean;
  sessionShading?: 'none' | 'pre';
  sessionClock?: boolean;
  clock?: string;
  backtestMarkers?: boolean;
  /** A second symbol on a percent scale, with its legend row. */
  comparison?: boolean;
  comparisonSymbol?: string;
  comparisonLast?: number;
  /** Direction of the last bar: up closes it over its open (profit candle and last price tag), down under it (loss). Match it to the change a header or legend shows. */
  lastDirection?: 'up' | 'down';
  /** Colour of the comparison line, its legend row and tag: the first comparison is amber, then lime, cyan, violet, pink (comparisonColors.ts). */
  comparisonTone?: 'amber' | 'lime' | 'cyan' | 'violet' | 'pink';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const draft = theme === 'analyzer';
  const crypto = market === 'crypto';
  const usd = currency === 'USD';
  const cs = usd ? '$' : '₹';
  const fmt = (v) => v.toLocaleString(usd ? 'en-US' : 'en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const W = width;
  const H = height;
  const timeH = 24;
  const studyH = study === 'rsi' ? Math.round(H * 0.2) : 0;
  const plotH = H - timeH - studyH;
  const paneB = plotH + studyH;
  const pre = sessionShading === 'pre' && !crypto;
  const DS = crypto ? 288 : pre ? 78 : 75;
  const dayStart = bars - 1 - (crypto ? 109 : pre ? 67 : 64);
  const lineKind = kind === 'line' || kind === 'area';
  const cmpCol = SERIES[comparisonTone] || SERIES.amber;

  const rawAll = makeSeries(bars, seed, dayStart, DS, lastDirection === 'down');
  const raw = rawAll.slice(WARM);
  let rlo = Infinity;
  let rhi = -Infinity;
  raw.forEach((b) => {
    rlo = Math.min(rlo, b.l);
    rhi = Math.max(rhi, b.h);
  });
  const k = range / Math.log(rhi / rlo);
  const end = raw[bars - 1].c;
  const px = (v) => last * Math.exp(k * Math.log(v / end));
  const all = rawAll.map((b) => ({ o: px(b.o), h: px(b.h), l: px(b.l), c: px(b.c), v: b.v }));
  const data = all.slice(WARM);
  const closesAll = all.map((b) => b.c);

  let dlo = Infinity;
  let dhi = -Infinity;
  let vmax = 0;
  data.forEach((b) => {
    dlo = Math.min(dlo, b.l);
    dhi = Math.max(dhi, b.h);
    vmax = Math.max(vmax, b.v);
  });
  let dayHi = -Infinity;
  let dayLo = Infinity;
  for (let i = Math.max(0, WARM + dayStart); i < all.length; i++) {
    dayHi = Math.max(dayHi, all[i].h);
    dayLo = Math.min(dayLo, all[i].l);
  }
  const prevClose = WARM + dayStart - 1 >= 0 ? all[WARM + dayStart - 1].c : all[0].o;
  const qStep = crypto ? 0.5 : 0.05;
  const bidP = bid > 0 ? bid : last - qStep;
  const askP = ask > 0 ? ask : last + qStep;

  const lp = String(orderLabel).trim().split(/\s+/);
  const lSide = lp[0] === 'BUY' || lp[0] === 'SELL' ? lp.shift() : 'SELL';
  const lQty = lp.length > 0 && /^[0-9.,]+$/.test(lp[lp.length - 1]) ? lp.pop() : '';
  const lType = lp.join(' ') || 'LIMIT';
  const ordList = orders.length > 0 ? orders : order ? [{ side: lSide, type: lType, qty: lQty, price: orderPrice }] : [];
  const ords = ordList.map((o, i) => {
    const st = o.state || (i === 0 ? orderState : 'idle');
    const from = st === 'drag' ? o.from || (i === 0 && orderFrom > 0 ? orderFrom : o.price + (dhi - dlo) * 0.1) : 0;
    return { side: o.side, type: o.type, qty: String(o.qty || ''), price: o.price, st, from, hot: st !== 'idle', col: o.side === 'BUY' ? c.buy : c.sell };
  });
  const alertList = (alert ? [{ price: alertPrice, state: 'armed' }] : []).concat(alerts).map((a) => ({
    price: a.price,
    state: a.state,
    title: (a.title || symbol + ' crossing ' + String(a.price)) + (a.side ? ' (' + a.side + ')' : ''),
  }));
  const LEVEL = {
    prevClose: { col: c.text3, ink: c.surface, dash: '4 4', price: prevClose },
    high: { col: c.profit, ink: c.onFill, dash: '4 4', price: dayHi },
    low: { col: c.loss, ink: c.onFill, dash: '4 4', price: dayLo },
    bid: { col: c.buy, ink: c.onFill, dash: '1 3', price: bidP },
    ask: { col: c.sell, ink: c.onFill, dash: '1 3', price: askP },
  };
  const lastLevel = priceLevels.find((l) => l.kind === 'last');
  const lastShow = lastLevel ? lastLevel.show : 'both';
  const showLastTag = lastShow === 'both' || lastShow === 'tag';
  const showLastLine = lastShow === 'both' || lastShow === 'line';
  const levels = priceLevels
    .filter((l) => l.kind !== 'last' && LEVEL[l.kind] && l.show !== 'off')
    .map((l) => ({ kind: l.kind, show: l.show, col: LEVEL[l.kind].col, ink: LEVEL[l.kind].ink, dash: LEVEL[l.kind].dash, price: l.price || LEVEL[l.kind].price }));

  let cmp = null;
  if (comparison) {
    const rc = makeSeries(bars, seed + 101, dayStart, DS).slice(WARM);
    let a = Infinity;
    let b = -Infinity;
    rc.forEach((x) => {
      a = Math.min(a, x.l);
      b = Math.max(b, x.h);
    });
    const kk = (range * 0.55) / Math.log(b / a);
    const ce = rc[bars - 1].c;
    const cc = rc.map((x) => comparisonLast * Math.exp(kk * Math.log(x.c / ce)));
    cmp = { eq: cc.map((v) => data[0].c * (v / cc[0])), last: cc[bars - 1], chg: ((cc[bars - 1] - cc[bars - 2]) / cc[bars - 2]) * 100 };
  }
  const pctOf = (p) => (p / data[0].c - 1) * 100;
  const pctTxt = (v) => (v > 0.0049 ? '+' : v < -0.0049 ? '-' : '') + Math.abs(v).toFixed(2) + '%';
  const lab = (p) => (cmp ? pctTxt(pctOf(p)) : fmt(p));

  let lo = dlo;
  let hi = dhi;
  const ext = (p) => {
    lo = Math.min(lo, p);
    hi = Math.max(hi, p);
  };
  if (position) ext(positionPrice);
  ords.forEach((o) => {
    ext(o.price);
    if (o.from) ext(o.from);
  });
  alertList.forEach((a) => ext(a.price));
  levels.forEach((l) => ext(l.price));
  if (cmp) cmp.eq.forEach((v) => ext(v));
  const padP = (hi - lo) * 0.06;
  lo -= padP;
  hi += padP;

  const top = legendClear > 0 ? legendClear : compact ? 34 : 66;
  const volH = volume ? Math.round(plotH * 0.15) : 0;
  const bottom = plotH - Math.round(volH * 0.6) - 12;
  const y = (p) => top + ((hi - p) / (hi - lo)) * (bottom - top);
  const priceAt = (yy) => hi - ((yy - top) / (bottom - top)) * (hi - lo);

  // render/axis.ts: about one label per 32px of plot height, over the whole plot's price span.
  const maxT = Math.max(2, Math.min(30, Math.round(plotH / 32)));
  const ticks = [];
  if (cmp) {
    const pl = pctOf(priceAt(plotH));
    const ph = pctOf(priceAt(0));
    const st = tickStep(pl, ph, maxT);
    const v0 = Math.ceil(pl / st) * st;
    for (let i = 0; v0 + i * st <= ph && i < 60; i++) {
      const v = v0 + i * st;
      const p = data[0].c * (1 + v / 100);
      const yy = y(p);
      if (yy > 18 && yy < plotH - 10) ticks.push({ p, yy: Math.round(yy), t: pctTxt(v) });
    }
  } else {
    const pl = priceAt(plotH);
    const ph = priceAt(0);
    const st = tickStep(pl, ph, maxT);
    const p0 = Math.ceil(pl / st) * st;
    for (let i = 0; p0 + i * st <= ph && i < 60; i++) {
      const p = p0 + i * st;
      const yy = y(p);
      if (yy > 18 && yy < plotH - 10) ticks.push({ p, yy: Math.round(yy), t: fmt(p) });
    }
  }

  const yLast = Math.round(y(last));
  const lastTxt = lab(last);
  const tagged = [];
  if (position) tagged.push(positionPrice);
  ords.forEach((o) => tagged.push(o.price));
  alertList.forEach((a) => tagged.push(a.price));
  levels.forEach((l) => {
    if (l.show !== 'line') tagged.push(l.price);
  });
  if (cmp) tagged.push(cmp.eq[bars - 1]);
  // Tag padding 6 + 6, the 1px axis line, and a few px of air at the pane's right edge, so a 5-digit price
  // (26,012.45; 98,412.50) never touches it, compact or not.
  let need = Math.max(tw(lastTxt, 12), tw(countdown, 10.8)) + 19;
  ticks.forEach((t) => {
    need = Math.max(need, tw(t.t, 12) + 14);
  });
  tagged.forEach((p) => {
    need = Math.max(need, tw(lab(p), 11) + 19);
  });
  const scaleW = Math.max(compact ? 60 : 72, Math.ceil(need));
  const plotW = W - scaleW;
  const xStart = Math.round(plotW * 0.7);

  const step = plotW / (bars + 5);
  const bw = Math.max(1, Math.floor(step * 0.62)) | 1;
  const xc = (i) => Math.round((i + 0.5) * step);

  const e20 = ema(closesAll, 20).slice(WARM);
  const e50 = ema(closesAll, 50).slice(WARM);
  const rRaw = rsi(closesAll, 14).slice(WARM);
  const rEnd = rRaw[bars - 1];
  const ra0 = rEnd - 50;
  const rb0 = rsiLast - 50;
  const r14 = rRaw.map((v) => Math.max(0, Math.min(100, Math.abs(ra0) >= 2 && ra0 * rb0 > 0 ? 50 + (v - 50) * (rb0 / ra0) : v + (rsiLast - rEnd))));
  const closes = data.map((b) => b.c);
  const path = (arr) => 'M' + arr.map((v, i) => xc(i) + 0.5 + ' ' + y(v).toFixed(1)).join('L');
  const lastBar = data[bars - 1];
  const lastCol = lastBar.c >= lastBar.o ? c.profit : c.loss;
  const yPos = Math.round(y(positionPrice));
  const posNet = parseFloat(String(positionQty).replace(/,/g, '')) || 0;
  const posLong = posNet >= 0;
  const posCol = posLong ? c.profit : c.loss;
  const pnl = String(positionPnl).trim();
  const posText = '@ ' + fmt(positionPrice) + '  ' + (pnl.charAt(0) === '-' ? '-' : '+') + cs + pnl.replace(/^[+-]/, '');

  const tagYs = tagged.map((p) => Math.round(y(p)));
  const tOf = (i) => {
    const j = i - dayStart;
    const d = Math.floor(j / DS);
    const m = j - d * DS;
    return { d, m, mins: crypto ? m * 5 : pre ? (m < 3 ? 540 + m * 5 : 555 + (m - 3) * 5) : 555 + m * 5 };
  };
  const hm = (mins) => two(Math.floor(mins / 60)) + ':' + two(mins % 60);

  const chBar = crosshairBar >= 0 ? Math.min(bars - 1, Math.round(crosshairBar)) : Math.round(bars * 0.44);
  const chX = xc(chBar);
  let chY = Math.round(y(data[chBar].l)) + 24;
  const taken = [yLast].concat(tagYs);
  for (let pass = 0; pass < 3; pass++) {
    taken.forEach((t) => {
      if (Math.abs(chY - t) < 30) chY = t + 34;
    });
  }
  if (chY > plotH - 16) chY = Math.round(y(data[chBar].h)) - 34;
  const chT = tOf(chBar);
  const chTime = DAYS[(((4 + chT.d) % 7) + 7) % 7] + ' ' + (17 + chT.d) + " Dec '26 " + hm(chT.mins);
  const chW = Math.ceil(tw(chTime, 12) + 14);
  const chL = Math.max(0, Math.min(plotW - chW, chX - Math.round(chW / 2)));

  const resv = [];
  if (showLastTag) resv.push([yLast, countdown ? 14 : 8]);
  tagYs.forEach((t) => resv.push([t, 9]));
  if (crosshair) resv.push([chY, 8]);
  // A scale label keeps at least 19px from a tag's centre (10 clear of its edge), so it never touches one.
  const clear = (yy) => resv.every((r) => Math.abs(yy - r[0]) > r[1] + 10);

  const every = compact ? 120 : 60;
  const cand = [];
  for (let i = 0; i < bars + 4; i++) {
    const t = tOf(i);
    if (t.m === 0) cand.push({ x: xc(i), day: true, label: 17 + t.d + ' Dec' });
    else if (t.mins % every === 0) cand.push({ x: xc(i), day: false, label: hm(t.mins) });
  }
  const placed = [];
  const fits = (l) => l.x > l.h + 2 && l.x < plotW - l.h - 2 && placed.every((p) => Math.abs(l.x - p.x) >= l.h + p.h + 4);
  cand.forEach((l) => {
    l.h = tw(l.label, 12) / 2;
  });
  cand.filter((l) => l.day).forEach((l) => {
    if (fits(l)) placed.push(l);
  });
  cand.filter((l) => !l.day).forEach((l) => {
    if (fits(l)) placed.push(l);
  });
  const tticks = placed.filter((t) => !crosshair || t.x + t.h < chL - 4 || t.x - t.h > chL + chW + 4);

  const gridDash = draft ? '1 3' : 'none';
  const gx = [];
  for (let v = 60; v < plotW; v += 60) gx.push(v);
  const gy = [];
  for (let v = 60; v < plotH; v += 60) gy.push(v);
  const gs = [];
  for (let v = plotH + 60; studyH > 0 && v < paneB; v += 60) gs.push(v);
  const sy = (v) => plotH + 10 + ((100 - v) / 100) * (studyH - 20);

  const shades = [];
  if (pre) {
    for (let d = Math.floor(-dayStart / DS) - 1; dayStart + d * DS < bars; d++) {
      const a = Math.max(0, dayStart + d * DS);
      const b = Math.min(bars - 1, dayStart + d * DS + 2);
      if (b >= a) shades.push({ d, x: Math.round(a * step), w: Math.round((b + 1) * step) - Math.round(a * step) });
    }
  }

  const btQty = String(positionQty).replace(/^[+-]/, '');
  const bt = !backtestMarkers
    ? []
    : [
        { i: Math.round(bars * 0.18), sell: false, entry: true },
        { i: Math.round(bars * 0.4), sell: true, entry: false },
        { i: Math.round(bars * 0.6), sell: true, entry: true },
        { i: Math.round(bars * 0.76), sell: false, entry: false },
      ].map((m) => {
        const above = m.entry ? m.sell : !m.sell;
        const nature = !m.entry ? (m.sell ? 'Exit long' : 'Exit short') : m.sell ? 'Short' : 'Long';
        const size = (m.sell ? '-' : '+') + btQty;
        const x = xc(m.i) + 0.5;
        const cy = above ? Math.round(y(data[m.i].h)) - 11 : Math.round(y(data[m.i].l)) + 11;
        const d = above
          ? 'M' + x + ' ' + (cy + 4.5) + 'L' + (x + 4.5) + ' ' + (cy - 4.5) + 'L' + (x - 4.5) + ' ' + (cy - 4.5) + 'Z'
          : 'M' + x + ' ' + (cy - 4.5) + 'L' + (x + 4.5) + ' ' + (cy + 4.5) + 'L' + (x - 4.5) + ' ' + (cy + 4.5) + 'Z';
        return { i: m.i, x, d, col: m.sell ? c.loss : c.profit, rows: above ? [size, nature] : [nature, size], ty: above ? cy - 9 - 24 : cy + 9 };
      });

  const lg = plotW < 480 ? 24 : 28;
  const ts = tradeScale;
  const bW = Math.round(74 * ts);
  const qW = Math.round(40 * ts);
  const bH = Math.round(42 * ts);
  const rad = Math.round(7 * ts);
  const btnInk = !oneClick && theme === 'light' ? c.text : c.onFill;
  const pFs = 10 * ts;
  const lFs = 12 * ts;
  const pTop = Math.round(bH * (18 / 42) - pFs * 0.35 - pFs * 0.6);
  const lTop = Math.round(bH * (33 / 42) - lFs * 0.35 - lFs * 0.6);

  const txt = { fontFamily: SANS, whiteSpace: 'nowrap' };
  const axis = { ...txt, position: 'absolute', fontSize: 12, lineHeight: '16px' };
  const seg = { ...txt, boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, height: 18, padding: '0 6px', borderRadius: 3, fontSize: 11, lineHeight: '16px', fontWeight: 500 };
  const tag = { ...txt, position: 'absolute', left: plotW + 1, boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: 18, padding: '0 6px', fontSize: 11, lineHeight: '16px', fontWeight: 500 };
  const xMark = (col) => (
    <svg width="8" height="8" viewBox="0 0 8 8" style={{ flexShrink: 0 }}>
      <path d="M0.5 0.5L7.5 7.5M7.5 0.5L0.5 7.5" stroke={col} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  );
  const clipId = 'oa-plot-' + W + '-' + plotH + '-' + scaleW;

  return (
    <div layer-name="Chart canvas" style={{ position: 'relative', width: W, height: H, flexShrink: 0, overflow: 'hidden', background: c.surface, fontFamily: SANS, ...style }}>
      <svg layer-name="Plot" width={W} height={H} viewBox={'0 0 ' + W + ' ' + H} style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={plotW} height={plotH} />
          </clipPath>
        </defs>
        {pre && (
          <g layer-name="Session shading" opacity={theme === 'light' ? '0.07' : '0.1'}>
            {shades.map((s) => <rect key={'sh' + s.d} x={s.x} y="0" width={s.w} height={plotH} fill={c.accent} />)}
          </g>
        )}
        {kind === 'area' && (
          <defs>
            <linearGradient id={'oa-area-' + seed} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={c.text} stopOpacity="0.16" />
              <stop offset="1" stopColor={c.text} stopOpacity="0" />
            </linearGradient>
          </defs>
        )}
        <g layer-name="Grid" shapeRendering="crispEdges">
          {gy.map((v) => <line key={'h' + v} x1="0" x2={plotW} y1={v + 0.5} y2={v + 0.5} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} />)}
          {gx.map((v) => <line key={'v' + v} x1={v + 0.5} x2={v + 0.5} y1="0" y2={paneB} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} />)}
          {gs.map((v) => <line key={'s' + v} x1="0" x2={plotW} y1={v + 0.5} y2={v + 0.5} stroke={c.grid} strokeWidth="1" strokeDasharray={gridDash} />)}
        </g>
        {volume && (
          <g shapeRendering="crispEdges" opacity={draft ? '0.24' : '0.3'}>
            {data.map((b, i) => {
              const h = Math.max(1, Math.round((b.v / vmax) * volH));
              return <rect key={'vol' + i} x={xc(i) - (bw - 1) / 2} y={plotH - h} width={bw} height={h} fill={b.c >= b.o ? c.profit : c.loss} />;
            })}
          </g>
        )}
        <g shapeRendering="crispEdges">
          {kind === 'candles' && data.map((b, i) => {
            const col = b.c >= b.o ? c.profit : c.loss;
            const x = xc(i);
            const yo = Math.round(y(b.o));
            const yc = Math.round(y(b.c));
            const bt0 = Math.min(yo, yc);
            const bh = Math.max(1, Math.abs(yc - yo));
            return (
              <g key={'c' + i}>
                <line x1={x + 0.5} x2={x + 0.5} y1={Math.round(y(b.h))} y2={Math.round(y(b.l))} stroke={col} strokeWidth="1" />
                {bw > 2 ? (
                  <rect x={x - (bw - 1) / 2} y={bt0} width={bw} height={bh} fill={col} />
                ) : (
                  <rect x={x - (bw - 1) / 2} y={bt0} width={bw} height={bh} fill={col} />
                )}
              </g>
            );
          })}
          <line x1={plotW + 0.5} x2={plotW + 0.5} y1="0" y2={paneB} stroke={c.line} strokeWidth="1" />
          <line x1="0" x2={W} y1={paneB + 0.5} y2={paneB + 0.5} stroke={c.line} strokeWidth="1" />
          {studyH > 0 && <line x1="0" x2={W} y1={plotH + 0.5} y2={plotH + 0.5} stroke={c.line} strokeWidth="1" />}
        </g>
        {kind === 'area' && <path d={path(closes) + 'L' + (xc(bars - 1) + 0.5) + ' ' + plotH + 'L' + (xc(0) + 0.5) + ' ' + plotH + 'Z'} fill={'url(#oa-area-' + seed + ')'} />}
        {lineKind && <path d={path(closes)} fill="none" stroke={c.text} strokeWidth="1.5" strokeLinejoin="round" />}
        {cmp && <path layer-name="Comparison line" d={path(cmp.eq)} fill="none" stroke={cmpCol} strokeWidth="1.5" strokeLinejoin="round" clipPath={'url(#' + clipId + ')'} />}
        {averages && <path d={path(e50)} fill="none" stroke={c.text3} strokeWidth="1.25" strokeLinejoin="round" />}
        {averages && <path d={path(e20)} fill="none" stroke={c.warning} strokeWidth="1.25" strokeLinejoin="round" />}
        {studyH > 0 && (
          <g>
            <line x1="0" x2={plotW} y1={Math.round(sy(70)) + 0.5} y2={Math.round(sy(70)) + 0.5} stroke={c.lineStrong} strokeWidth="1" strokeDasharray="2 3" />
            <line x1="0" x2={plotW} y1={Math.round(sy(30)) + 0.5} y2={Math.round(sy(30)) + 0.5} stroke={c.lineStrong} strokeWidth="1" strokeDasharray="2 3" />
            <path d={'M' + r14.map((v, i) => xc(i) + 0.5 + ' ' + sy(v).toFixed(1)).join('L')} fill="none" stroke={c.text2} strokeWidth="1.25" strokeLinejoin="round" />
          </g>
        )}
        {bt.length > 0 && (
          <g layer-name="Backtest markers">
            {bt.map((m) => <path key={'bm' + m.i} d={m.d} fill={m.col} />)}
          </g>
        )}
        <g shapeRendering="crispEdges">
          {levels.filter((l) => l.show !== 'tag').map((l) => <line key={'lv' + l.kind} x1="0" x2={plotW} y1={Math.round(y(l.price)) + 0.5} y2={Math.round(y(l.price)) + 0.5} stroke={l.col} strokeWidth="1" strokeDasharray={l.dash} />)}
          {alertList.map((a, i) => <line key={'al' + i} x1="0" x2={plotW} y1={Math.round(y(a.price)) + 0.5} y2={Math.round(y(a.price)) + 0.5} stroke={ALERT[a.state]} strokeWidth="1" strokeDasharray={a.state === 'armed' || a.state === 'paused' ? '4 4' : '1 3'} />)}
          {position && <line x1={xStart} x2={plotW} y1={yPos} y2={yPos} stroke={posCol} strokeWidth="2" />}
          {ords.filter((o) => o.from).map((o, i) => (
            <g key={'og' + i} layer-name="Drag ghost" opacity="0.35">
              <line x1={xStart} x2={plotW} y1={Math.round(y(o.from)) + 0.5} y2={Math.round(y(o.from)) + 0.5} stroke={o.col} strokeWidth="1" strokeDasharray="2 3" />
            </g>
          ))}
          {ords.filter((o) => o.st === 'drag').map((o, i) => (
            <g key={'oh' + i} layer-name="Drag halo" opacity="0.18">
              <line x1={xStart} x2={plotW} y1={Math.round(y(o.price))} y2={Math.round(y(o.price))} stroke={o.col} strokeWidth="5" />
            </g>
          ))}
          {ords.map((o, i) => <line key={'ol' + i} x1={xStart} x2={plotW} y1={Math.round(y(o.price)) + (o.hot ? 0 : 0.5)} y2={Math.round(y(o.price)) + (o.hot ? 0 : 0.5)} stroke={o.col} strokeWidth={o.hot ? '2' : '1'} strokeDasharray="4 4" />)}
          {showLastLine && <line x1="0" x2={plotW} y1={yLast + 0.5} y2={yLast + 0.5} stroke={lastCol} strokeWidth="1" strokeDasharray="3 3" />}
          {crosshair && <line x1={chX + 0.5} x2={chX + 0.5} y1="0" y2={paneB} stroke={c.text3} strokeWidth="1" strokeDasharray="4 4" />}
          {crosshair && <line x1="0" x2={plotW} y1={chY + 0.5} y2={chY + 0.5} stroke={c.text3} strokeWidth="1" strokeDasharray="4 4" />}
        </g>
        {crosshair && lineKind && <circle cx={chX + 0.5} cy={y(data[chBar].c)} r="3" fill={c.surface} stroke={c.accent} strokeWidth="1.5" />}
      </svg>

      {ticks.filter((t) => clear(t.yy)).map((t) => (
        <div key={'pl' + t.p} layer-name="Price label" style={{ ...axis, left: plotW + 6, top: t.yy - 8, color: c.text3 }}>{t.t}</div>
      ))}
      {tticks.map((t) => (
        <div key={'tl' + t.x} layer-name="Time label" style={{ ...axis, left: Math.round(t.x - 40), width: 80, top: paneB + 4, textAlign: 'center', color: c.text3 }}>{t.label}</div>
      ))}
      {studyH > 0 && (
        <div layer-name="Study legend" style={{ ...txt, position: 'absolute', left: 8, top: plotH + 6, height: 18, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, lineHeight: '16px' }}>
          <div style={{ fontWeight: 600, color: c.text3 }}>RSI</div>
          <div style={{ color: c.text3, opacity: 0.55 }}>14 close</div>
          <div style={{ color: c.text2 }}>{rsiLast.toFixed(2)}</div>
        </div>
      )}
      {studyH > 0 && [70, 30].filter((v) => Math.abs(sy(v) - sy(rsiLast)) > 16).map((v) => (
        <div key={'rl' + v} layer-name="Study scale label" style={{ ...axis, left: plotW + 6, top: Math.round(sy(v)) - 8, color: c.text3 }}>{v.toFixed(2)}</div>
      ))}
      {studyH > 0 && <div layer-name="Study value tag" style={{ ...tag, top: Math.round(sy(rsiLast)) - 8, height: 16, fontSize: 12, fontWeight: 400, color: c.surface, background: c.text2 }}>{rsiLast.toFixed(2)}</div>}

      <div layer-name="Plot labels" style={{ position: 'absolute', left: 0, top: 0, width: plotW, height: plotH, overflow: 'hidden' }}>
        {cmp && (
          <div layer-name="Comparison legend row" style={{ ...txt, position: 'absolute', left: 8, top: 80, height: 18, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, lineHeight: '16px' }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, flexShrink: 0, background: cmpCol }} />
            <div style={{ fontWeight: 600, color: c.text3 }}>{comparisonSymbol}</div>
            <div style={{ color: c.text3, opacity: 0.55 }}>{crypto ? 'CRYPTO' : 'NSE_INDEX'}</div>
            <div style={{ color: cmpCol }}>{cmp.last.toFixed(2)}</div>
            <div style={{ color: cmp.chg >= 0 ? c.profit : c.loss }}>{(cmp.chg >= 0 ? '+' : '') + cmp.chg.toFixed(2) + '%'}</div>
          </div>
        )}
        {bt.map((m) => (
          <div key={'bl' + m.i} layer-name="Backtest marker text" style={{ ...txt, position: 'absolute', left: Math.round(m.x - 40), width: 80, top: m.ty, display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 9, lineHeight: '12px', fontWeight: 600, color: m.col }}>
            <div>{m.rows[0]}</div>
            <div>{m.rows[1]}</div>
          </div>
        ))}
        {position && (
          <div layer-name="Position line label" style={{ position: 'absolute', left: xStart, top: yPos - 9, display: 'flex', gap: 2, background: c.surface }}>
            <div style={{ ...seg, background: posCol, color: c.onFill, border: '1px solid ' + posCol }}>{posLong ? 'LONG' : 'SHORT'}</div>
            <div style={{ ...seg, background: c.surface, color: c.text, border: '1px solid ' + c.lineStrong }}>{String(Math.abs(posNet))}</div>
            <div style={{ ...seg, whiteSpace: 'pre', background: c.surface, color: c.text, border: '1px solid ' + c.lineStrong }}>{posText}</div>
            <div style={{ ...seg, width: 20, padding: 0, justifyContent: 'center', background: c.surface, border: '1px solid ' + c.lineStrong }}>{xMark(c.text)}</div>
          </div>
        )}
        {ords.map((o, i) => (
          <div key={'op' + i} layer-name="Order line label" style={{ position: 'absolute', left: xStart, top: Math.round(y(o.price)) - 9, display: 'flex', gap: 2, background: c.surface }}>
            <div style={{ ...seg, background: o.col, color: c.onFill, border: '1px solid ' + o.col, filter: o.st === 'drag' ? 'brightness(1.2)' : o.hot ? 'brightness(1.12)' : 'none' }}>{o.side}</div>
            {o.qty !== '' && <div style={{ ...seg, background: c.surface, color: c.text, border: '1px solid ' + (o.hot ? c.edge : c.lineStrong) }}>{o.qty}</div>}
            <div style={{ ...seg, background: c.surface, color: c.text, border: '1px solid ' + (o.hot ? c.edge : c.lineStrong) }}>{o.type}</div>
            <div style={{ ...seg, width: 20, padding: 0, justifyContent: 'center', background: o.st === 'close' ? o.col : c.surface, border: '1px solid ' + (o.st === 'close' ? o.col : o.hot ? c.edge : c.lineStrong) }}>{xMark(o.st === 'close' ? c.onFill : c.text)}</div>
          </div>
        ))}
        {alertList.map((a, i) => (
          <div key={'ap' + i} layer-name="Alert line label" style={{ position: 'absolute', left: 6, top: Math.round(y(a.price)) - 9, display: 'flex', gap: 2, background: c.surface }}>
            <div style={{ ...seg, background: ALERT[a.state], color: ALERT_INK, border: '1px solid ' + ALERT_EDGE[a.state] }}>{ALERT_BADGE[a.state]}</div>
            <div style={{ ...seg, background: c.surface, color: c.text, border: '1px solid ' + c.lineStrong }}>{a.title}</div>
          </div>
        ))}
      </div>

      {levels.filter((l) => l.show !== 'line').map((l) => (
        <div key={'lt' + l.kind} layer-name="Level tag" style={{ ...tag, top: Math.round(y(l.price)) - 8, height: 16, color: l.ink, background: l.col }}>{lab(l.price)}</div>
      ))}
      {cmp && <div layer-name="Comparison tag" style={{ ...tag, top: Math.round(y(cmp.eq[bars - 1])) - 8, height: 16, fontSize: 12, fontWeight: 400, color: theme === 'light' ? c.text : c.surface, background: cmpCol }}>{lab(cmp.eq[bars - 1])}</div>}
      {alertList.map((a, i) => (
        <div key={'at' + i} layer-name="Alert tag" style={{ ...tag, top: Math.round(y(a.price)) - 9, color: ALERT_INK, background: ALERT[a.state] }}>{lab(a.price)}</div>
      ))}
      {ords.map((o, i) => (
        <div key={'ot' + i} layer-name="Order tag" style={{ ...tag, top: Math.round(y(o.price)) - 9, color: c.onFill, background: o.col, filter: o.hot ? 'brightness(1.12)' : 'none' }}>{lab(o.price)}</div>
      ))}
      {position && <div layer-name="Position tag" style={{ ...tag, top: yPos - 9, color: c.onFill, background: posCol }}>{lab(positionPrice)}</div>}
      {showLastTag && (
        <div layer-name="Last price tag" style={{ ...tag, top: yLast - (countdown ? 14 : 8), height: countdown ? 28 : 16, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', fontSize: 12, lineHeight: '14px', fontWeight: 400, color: c.onFill, background: lastCol }}>
          <div>{lastTxt}</div>
          {countdown !== '' && <div style={{ fontSize: 10.8, lineHeight: '13px' }}>{countdown}</div>}
        </div>
      )}
      {crosshair && <div layer-name="Crosshair price tag" style={{ ...tag, top: chY - 8, height: 16, fontSize: 12, fontWeight: 400, color: c.onAccent, background: c.accent }}>{lab(priceAt(chY))}</div>}
      {crosshair && (
        <div layer-name="Crosshair time tag" style={{ ...axis, left: chL, width: chW, top: paneB + 3, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, color: c.onAccent, background: c.accent }}>{chTime}</div>
      )}
      {sessionClock && (
        <div layer-name="Session clock" style={{ ...txt, position: 'absolute', left: plotW + 1, top: paneB + 1, width: scaleW - 1, height: timeH - 1, color: c.text3 }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: scaleW - 1, textAlign: 'center', fontSize: 12, lineHeight: '14px' }}>{clock}</div>
          <div style={{ position: 'absolute', left: 0, top: 12, width: scaleW - 1, textAlign: 'center', fontSize: 9.84, lineHeight: '11px' }}>{crypto ? 'UTC' : 'UTC+5:30'}</div>
        </div>
      )}

      {tradePanel && (
        <div layer-name="Trade buttons" style={{ position: 'absolute', left: 14, top: 44, display: 'flex', gap: 1, borderRadius: rad, boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)' }}>
          <div layer-name="Sell button" style={{ position: 'relative', width: bW, height: bH, overflow: 'hidden', borderRadius: rad + 'px 0 0 ' + rad + 'px', background: c.surface }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: bW, height: bH, background: c.sell, opacity: oneClick ? 1 : 0.45 }} />
            <div style={{ ...txt, position: 'absolute', left: 0, top: pTop, width: bW, textAlign: 'center', fontSize: pFs, lineHeight: Math.round(pFs * 1.2) + 'px', color: btnInk }}>{fmt(bidP)}</div>
            <div style={{ ...txt, position: 'absolute', left: 0, top: lTop, width: bW, textAlign: 'center', fontSize: lFs, lineHeight: Math.round(lFs * 1.2) + 'px', fontWeight: 700, color: btnInk }}>SELL</div>
          </div>
          <div layer-name="Quantity chip" style={{ ...txt, width: qW, height: bH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 * ts, fontWeight: 600, color: c.text3, background: c.grid }}>{tradeQty}</div>
          <div layer-name="Buy button" style={{ position: 'relative', width: bW, height: bH, overflow: 'hidden', borderRadius: '0 ' + rad + 'px ' + rad + 'px 0', background: c.surface }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: bW, height: bH, background: c.buy, opacity: oneClick ? 1 : 0.45 }} />
            <div style={{ ...txt, position: 'absolute', left: 0, top: pTop, width: bW, textAlign: 'center', fontSize: pFs, lineHeight: Math.round(pFs * 1.2) + 'px', color: btnInk }}>{fmt(askP)}</div>
            <div style={{ ...txt, position: 'absolute', left: 0, top: lTop, width: bW, textAlign: 'center', fontSize: lFs, lineHeight: Math.round(lFs * 1.2) + 'px', fontWeight: 700, color: btnInk }}>BUY</div>
          </div>
        </div>
      )}
      {branding && (
        <div layer-name="Chart branding" style={{ position: 'absolute', left: 6, top: paneB - 22 - lg, height: lg + 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8, padding: '0 7px', overflow: 'hidden', borderRadius: 6, border: '1px solid ' + c.line }}>
          <div style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: c.surface, opacity: 0.82 }} />
          <svg width={lg} height={lg} viewBox="315.1 217.65 397 397" style={{ position: 'relative', flexShrink: 0 }}>
            <path d={GLYPH} fill={c.text3} />
          </svg>
          {brandingLabel && <div style={{ ...txt, position: 'relative', fontSize: 12, lineHeight: '16px', fontWeight: 600, color: c.text3 }}>Chart by OpenAlgo</div>}
        </div>
      )}
    </div>
  );
}

const T2 = {
  dark: { surface: 'var(--color-dark-surface)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)' },
  light: { surface: 'var(--color-light-surface)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)' },
};

function PaneLegend({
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
  const c = T2[theme];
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

const T3 = {
  dark: { surface: 'var(--color-dark-surface)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', onFill: 'var(--color-dark-on-fill)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)' },
  light: { surface: 'var(--color-light-surface)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', onFill: 'var(--color-light-on-fill)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', onFill: 'var(--color-analyzer-on-fill)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)' },
};

function QuickEntry({
  theme = 'dark',
  bid = '1,543.20',
  ask = '1,543.30',
  qty = '250',
  oneClick = true,
  size = 28,
  stepper = false,
  stretch = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Best bid, shown on Sell. */
  bid?: string;
  /** Best ask, shown on Buy. */
  ask?: string;
  qty?: string;
  /** One-Click on: full sell and buy fills, a press sends the order. Off: soft grounds, a press opens the order ticket. */
  oneClick?: boolean;
  /** 28 on a chart pane, 44 for touch (side above price). */
  size?: 28 | 44;
  /** Minus and plus targets around the quantity (44 only). */
  stepper?: boolean;
  /** Fill the parent's width. */
  stretch?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T3[theme];
  const touch = size === 44;
  const side = (word, price, fill, soft) => (
    <div
      layer-name={word === 'SELL' ? 'Sell' : 'Buy'}
      style={{
        display: 'flex',
        flexDirection: touch ? 'column' : 'row',
        alignItems: touch ? (word === 'SELL' ? 'flex-start' : 'flex-end') : 'center',
        justifyContent: touch ? 'center' : 'space-between',
        gap: touch ? 0 : 12,
        boxSizing: 'border-box',
        width: stretch ? 'auto' : touch ? 128 : 116,
        flex: stretch ? 1 : 'none',
        minWidth: 0,
        padding: touch ? '0 12px' : '0 8px',
        background: oneClick ? fill : soft,
        color: oneClick ? c.onFill : fill,
        whiteSpace: 'nowrap',
      }}
    >
      <div style={{ fontSize: 12, lineHeight: '16px', fontWeight: 600, letterSpacing: '0.04em' }}>{word}</div>
      <div style={{ fontSize: touch ? 14 : 12, lineHeight: touch ? '20px' : '16px', fontWeight: 500 }}>{price}</div>
    </div>
  );
  return (
    <div layer-name="Quick entry" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', width: stretch ? '100%' : 'fit-content', height: size, borderRadius: 6, overflow: 'hidden', fontFamily: 'var(--font-mono)', ...style }}>
      {side('SELL', bid, c.sell, c.sellSoft)}
      <div layer-name="Quantity" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxSizing: 'border-box', minWidth: touch ? 72 : 56, padding: touch && stepper ? '0 4px' : '0 8px', background: c.surface, borderTop: '1px solid ' + c.edge, borderBottom: '1px solid ' + c.edge, color: c.text, fontSize: touch ? 14 : 12, lineHeight: touch ? '20px' : '16px', fontWeight: 500 }}>
        {touch && stepper && (
          <div layer-name="Minus" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 42 }}>
            <Glyph name="minus" size={16} color={c.text2} />
          </div>
        )}
        <div>{qty}</div>
        {touch && stepper && (
          <div layer-name="Plus" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 42 }}>
            <Glyph name="plus" size={16} color={c.text2} />
          </div>
        )}
      </div>
      {side('BUY', ask, c.buy, c.buySoft)}
    </div>
  );
}

const T4 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)' },
};
// Comparison colours, in the order lib/trading/comparisonColors.ts hands them out. One value in every look.
const SERIES2 = { amber: 'var(--color-series-amber)', lime: 'var(--color-series-lime)', cyan: 'var(--color-series-cyan)', violet: 'var(--color-series-violet)', pink: 'var(--color-series-pink)' };

// Engine glyphs (primitives/pane-legend.ts drawGlyph), stroked in a 16 box: half-extent 0.36 of the button.
const PATHS = {
  up: 'M8 13.76V2.24 M4.43 5.99 L8 2.24 L11.57 5.99',
  down: 'M8 2.24V13.76 M4.43 10.01 L8 13.76 L11.57 10.01',
  eye: 'M2.24 8 Q8 1.38 13.76 8 Q8 14.62 2.24 8',
  strike: 'M2.24 12.9 L13.76 3.1',
  maximize: 'M2.24 5.7V2.24H5.7 M10.3 2.24H13.76V5.7 M13.76 10.3V13.76H10.3 M5.7 13.76H2.24V10.3',
  restore: 'M2.24 6.56H6.56V2.24 M13.76 9.44H9.44V13.76',
  collapse: 'M2.24 3.97H13.76 M4.54 11.46 L8 8 L11.46 11.46',
  expand: 'M2.24 3.97H13.76 M4.54 8 L8 11.46 L11.46 8',
  teeth: 'M11.92 8 L13.76 8 M10.77 10.77 L12.07 12.07 M8 11.92 L8 13.76 M5.23 10.77 L3.93 12.07 M4.08 8 L2.24 8 M5.23 5.23 L3.93 3.93 M8 4.08 L8 2.24 M10.77 5.23 L12.07 3.93',
  source: 'M6.39 2.24 Q4.43 2.24 4.43 4.83 L4.43 6.85 Q4.43 8 2.82 8 Q4.43 8 4.43 9.15 L4.43 11.17 Q4.43 13.76 6.39 13.76 M9.61 2.24 Q11.57 2.24 11.57 4.83 L11.57 6.85 Q11.57 8 13.18 8 Q11.57 8 11.57 9.15 L11.57 11.17 Q11.57 13.76 9.61 13.76',
  trash: 'M3.39 4.83H12.61 M6.27 4.83V3.1H9.73V4.83 M4.54 4.83 L5.41 12.9 H10.59 L11.46 4.83',
};
const NAMES = { hide: 'Hide', settings: 'Settings', source: 'Source', up: 'Move pane up', down: 'Move pane down', collapse: 'Collapse pane', maximize: 'Maximize pane', close: 'Remove' };

function StudyLegendRow({
  theme = 'dark',
  name = 'EMA 20',
  source = 'close',
  value = '1,539.84',
  tone = 'warning',
  state = 'default',
  ground = true,
  kind = 'study',
  script = false,
  lead = false,
  paneState = 'open',
  hoverButton = 'settings',
  change = '',
  changeUp = true,
  count = 3,
  open = false,
  narrow = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Study name with its length, e.g. "EMA 20". On a comparison row, the symbol. */
  name?: string;
  /** Input the study reads, '' hides. On a comparison row, the exchange. */
  source?: string;
  value?: string;
  /** The colour of the line on the chart. Studies: warning (EMA 20), muted (EMA 50) and the rest. Comparison rows: amber, lime, cyan, violet, pink, in the order the app hands them out (comparisonColors.ts). */
  tone?: 'warning' | 'muted' | 'plain' | 'info' | 'profit' | 'loss' | 'amber' | 'lime' | 'cyan' | 'violet' | 'pink';
  /** hover reveals the row's buttons on a plate. hidden is a study switched off with the eye: the row dims. hidden-hover reveals the buttons on a hidden row (hollow eye, struck). */
  state?: 'default' | 'hover' | 'hidden' | 'hidden-hover';
  /** The engine's optional row plate behind the text. */
  ground?: boolean;
  /** study: hide, settings, close. comparison: a compared symbol with hide and close. toggle: the Indicators N control that collapsed legends fold into. */
  kind?: 'study' | 'comparison' | 'toggle';
  /** A scripted study: the braces Source button after settings. */
  script?: boolean;
  /** The first study row of a sub-pane: up, down, collapse and maximize before close. Never on the price pane. */
  lead?: boolean;
  /** The pane this lead row sits on: maximized swaps maximize for restore, collapsed flips the collapse chevron. */
  paneState?: 'open' | 'maximized' | 'collapsed';
  /** Button under the pointer on a hovered row: hide, settings, source, up, down, collapse, maximize, close, or '' for none. A hovered close turns loss. */
  hoverButton?: string;
  /** Comparison row: change since the first shared bar, e.g. +0.58%. '' hides. */
  change?: string;
  changeUp?: boolean;
  /** toggle: the number of folded study rows. */
  count?: number;
  /** toggle: the rows are shown under it (chevron down) or folded into it (chevron right). */
  open?: boolean;
  /** toggle: a narrow plot shows the number only. */
  narrow?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T4[theme];
  const hue = { warning: c.warning, muted: c.text3, plain: c.text2, info: c.info, profit: c.profit, loss: c.loss, amber: SERIES2.amber, lime: SERIES2.lime, cyan: SERIES2.cyan, violet: SERIES2.violet, pink: SERIES2.pink }[tone];
  const off = state === 'hidden' || state === 'hidden-hover';
  const hover = state === 'hover' || state === 'hidden-hover';
  const font = { fontFamily: 'SF Pro', fontSize: 11, lineHeight: '14px', whiteSpace: 'nowrap' };
  const plate = 'color-mix(in srgb, ' + c.surface + ' 82%, transparent)';
  if (kind === 'toggle') {
    return (
      <div layer-name={open ? 'Indicators toggle, open' : 'Indicators toggle, folded'} style={{ ...font, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 3, width: 'fit-content', height: 18, padding: '0 8px 0 3px', borderRadius: 3, background: 'color-mix(in srgb, ' + c.surface + ' 90%, transparent)', fontWeight: 500, color: c.text2, ...style }}>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <path d={open ? 'M2 3.5 L5 6.5 L8 3.5' : 'M3.5 2 L6.5 5 L3.5 8'} stroke={c.text2} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div layer-name="Label">{narrow ? String(count) : 'Indicators ' + count}</div>
      </div>
    );
  }
  const actions = kind === 'comparison'
    ? ['hide', 'close']
    : ['hide', 'settings'].concat(script ? ['source'] : []).concat(lead ? ['up', 'down', 'collapse', 'maximize'] : []).concat(['close']);
  const glyph = (a, color) => {
    if (a === 'settings') {
      return (
        <>
          <circle cx="8" cy="8" r="2.65" stroke={color} strokeWidth="1.3" fill="none" />
          <path d={PATHS.teeth} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </>
      );
    }
    if (a === 'hide') {
      return (
        <>
          <path d={PATHS.eye} stroke={color} strokeWidth="1.3" fill="none" strokeLinejoin="round" />
          <circle cx="8" cy="8" r="1.96" stroke={color} strokeWidth="1.3" fill={off ? 'none' : color} />
          {off && <path d={PATHS.strike} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" />}
        </>
      );
    }
    const d = a === 'close' ? PATHS.trash : a === 'maximize' ? (paneState === 'maximized' ? PATHS.restore : PATHS.maximize) : a === 'collapse' ? (paneState === 'collapsed' ? PATHS.expand : PATHS.collapse) : PATHS[a];
    return <path d={d} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  };
  const btn = (a) => {
    const on = a === hoverButton;
    const label = a === 'hide' && off ? 'Show' : a === 'maximize' && paneState === 'maximized' ? 'Restore pane' : a === 'collapse' && paneState === 'collapsed' ? 'Expand pane' : NAMES[a];
    return (
      <div key={a} layer-name={label + (on ? ', hovered' : '')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, flexShrink: 0, borderRadius: 4, background: on ? 'color-mix(in srgb, ' + c.text2 + ' 16%, transparent)' : 'transparent' }}>
        <svg width="16" height="16" viewBox="0 0 16 16">
          <g opacity={off ? 0.5 : on ? 1 : 0.75}>{glyph(a, on && a === 'close' ? c.loss : c.text2)}</g>
        </svg>
      </div>
    );
  };
  const hasChange = kind === 'comparison' && change !== '';
  return (
    <div layer-name={kind === 'comparison' ? 'Comparison legend row' : lead ? 'Study legend row, pane lead' : 'Study legend row'} style={{ ...font, display: 'flex', alignItems: 'center', boxSizing: 'border-box', width: 'fit-content', height: 18, padding: ground ? '0 4px' : 0, borderRadius: 4, background: ground ? 'color-mix(in srgb, ' + c.surface + ' 80%, transparent)' : 'transparent', ...style }}>
      <div layer-name="Prefix" style={{ display: 'flex', alignItems: 'center', opacity: off ? 0.45 : 1 }}>
        <div layer-name="Swatch" style={{ width: 6, height: 6, flexShrink: 0, borderRadius: 3, background: hue }} />
        <div style={{ width: 5, height: 1, flexShrink: 0 }} />
        <div layer-name="Name" style={{ fontWeight: 600, color: c.text2, paddingRight: source !== '' ? 6 : hover ? 3 : 6 }}>{name}</div>
        {source !== '' && <div layer-name={kind === 'comparison' ? 'Exchange' : 'Params'} style={{ color: c.text3, paddingRight: hover ? 3 : 6 }}>{source}</div>}
      </div>
      {hover && (
        <div layer-name="Row actions" style={{ display: 'flex', alignItems: 'center', gap: 2, height: 18, padding: '0 3px 0 5px', borderRadius: 5, background: plate }}>
          {actions.map((a) => btn(a))}
        </div>
      )}
      {hover && <div style={{ width: 3, height: 1, flexShrink: 0 }} />}
      <div layer-name="Readings" style={{ display: 'flex', alignItems: 'center', opacity: off ? 0.45 : 1 }}>
        <div layer-name="Value" style={{ color: hue, paddingRight: hasChange ? 6 : 0 }}>{value}</div>
        {hasChange && <div layer-name="Change" style={{ color: changeUp ? c.profit : c.loss }}>{change}</div>}
      </div>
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

const T5 = {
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
  const c = T5[theme];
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

const T6 = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', loss: 'var(--color-dark-loss)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', loss: 'var(--color-light-loss)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', loss: 'var(--color-analyzer-loss)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

function PaneStateOverlay({
  theme = 'dark',
  state = 'failed',
  symbol = 'RELIANCE',
  interval = '5m',
  message = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** loading: three dots and a line. empty: the broker returned no bars. failed: the load failed, the last chart stays behind the card. */
  state?: 'loading' | 'empty' | 'failed';
  symbol?: string;
  interval?: string;
  /** The broker's own reason, '' uses the app's default sentence. */
  message?: string;
} & { style?: React.CSSProperties }) {
  const c = T6[theme];
  const mono = { fontFamily: 'var(--font-mono)' };
  const card = { boxSizing: 'border-box', background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, fontFamily: 'var(--font-sans)' };
  if (state === 'loading') {
    return (
      <div layer-name="Pane state, loading" style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 'fit-content', padding: '12px 16px', ...style }}>
        <div layer-name="Dots" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 8 }}>
          <div style={{ width: 6, height: 6, borderRadius: 3, background: c.text2, alignSelf: 'flex-start' }} />
          <div style={{ width: 6, height: 6, borderRadius: 3, background: c.text3 }} />
          <div style={{ width: 6, height: 6, borderRadius: 3, background: c.text3, opacity: 0.5 }} />
        </div>
        <div layer-name="Title" style={{ fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap' }}>
          Loading <span style={{ ...mono, color: c.text }}>{symbol + ' ' + interval}</span>
        </div>
      </div>
    );
  }
  const failed = state === 'failed';
  const reason = message !== '' ? message : failed ? 'The broker did not return bars' : 'The broker returned no bars for this range';
  return (
    <div layer-name={failed ? 'Pane state, failed' : 'Pane state, no data'} style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: 352, maxWidth: '100%', padding: 16, textAlign: 'center', ...style }}>
      <Glyph name={failed ? 'error' : 'info'} size={16} color={failed ? c.loss : c.text3} />
      <div layer-name="Copy" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div layer-name="Title" style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>
          {failed ? 'Could not load ' : 'No data for '}
          <span style={mono}>{symbol}</span> on <span style={mono}>{interval}</span>
        </div>
        <div layer-name="Text" style={{ fontSize: 12, lineHeight: '16px', color: c.text2 }}>{reason + (failed ? '. Try again in a moment.' : '. Try another interval, or check the symbol.')}</div>
      </div>
      <div layer-name="Actions" style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
        <Button theme={theme} variant="outline" size={28} label="Try again" />
        <Button theme={theme} variant="ghost" size={28} label="Dismiss" />
      </div>
    </div>
  );
}

const T7 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', accent: 'var(--color-dark-accent)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', accent: 'var(--color-light-accent)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', accent: 'var(--color-analyzer-accent)', rule: 'dashed' },
};

// The sample clock reads 14:35:08, so this much of the current bar is left at each interval.
const CLOCK = { '1m': '00:00:52', '3m': '00:00:52', '5m': '00:04:52', '15m': '00:09:52', '30m': '00:24:52', '1h': '00:24:52' };

const num = (s) => parseFloat(String(s).replace(/,/g, '')) || 0;

function ChartPane({
  theme = 'dark',
  width = 1016,
  height = 560,
  state = 'ready',
  focused = false,
  symbol = 'RELIANCE',
  interval = '5m',
  exchange = 'NSE',
  last = 1543.25,
  open = '1,540.90',
  high = '1,543.70',
  low = '1,540.35',
  close = '1,543.25',
  volume = '58,164',
  volumeBars = true,
  change = '+0.63 (+0.04%)',
  up = true,
  lot = '',
  lotInfo = '',
  legend = 'auto',
  quickEntry = true,
  oneClick = true,
  bid = '1,543.20',
  ask = '1,543.30',
  qty = '250',
  studyRows = true,
  ema20 = '1,539.84',
  ema50 = '1,534.12',
  hoverRow = -1,
  study = 'none',
  kind = 'candles',
  seed = 11,
  bars = 92,
  range = 0.026,
  crosshair = true,
  position = true,
  order = true,
  alert = false,
  compact = false,
  overlay,
  rsi = 61.42,
  crosshairBar = -1,
  market = exchange === 'CRYPTO' ? 'crypto' : 'indian',
  currency = market === 'crypto' ? 'USD' : 'INR',
  legendClear = 0,
  alerts = [],
  countdown = CLOCK[interval] || '00:04:52',
  lastDirection = 'up',
  entry = 'auto', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * @unit px
   */
  width?: number;
  /**
   * @unit px
   */
  height?: number;
  /** ready shows the chart. loading and empty show a bare pane with the state card. failed keeps the last chart behind the card. */
  state?: 'ready' | 'loading' | 'empty' | 'failed';
  /** The selected pane in a multi-pane layout: 1px accent frame inside the pane. */
  focused?: boolean;
  symbol?: string;
  interval?: string;
  /** Exchange code in the legend. CRYPTO also sets market to crypto unless market is passed. */
  exchange?: string;
  /** Last price as a number, drives the canvas. */
  last?: number;
  /** The legend reads one bar (legend.ts). Defaults are the spec sample bar, the latest one. */
  open?: string;
  high?: string;
  low?: string;
  close?: string;
  /** That bar's own volume in the readout ("58,164"), not the day volume. '' hides it. */
  volume?: string;
  /** Volume bars on the canvas. Off also strikes the V readout. */
  volumeBars?: boolean;
  /** That bar's close against the close before it ("+0.63 (+0.04%)"), not the session change. */
  change?: string;
  up?: boolean;
  /** Lot size in the readout ("lot 75"). Ignored on crypto, which never says lots. */
  lot?: string;
  /** Line under the readout, e.g. "quote-only (no trading)" or the lot sum "2 × 75 = 150 qty". On crypto a lot sum is dropped. */
  lotInfo?: string;
  /** auto picks the one-line compact legend when the plot is narrower than 660px. */
  legend?: 'auto' | 'full' | 'compact' | 'none';
  /** Sell, quantity, Buy under the readout. Turn off for quote-only symbols. */
  quickEntry?: boolean;
  oneClick?: boolean;
  bid?: string;
  ask?: string;
  /** Order quantity. On crypto a trailing L (the engine's lots chip) is dropped: crypto counts contracts or coins. */
  qty?: string;
  /** EMA 20 and EMA 50 legend lines (the two averages the canvas draws). */
  studyRows?: boolean;
  ema20?: string;
  ema50?: string;
  /** Index of the hovered study row, -1 for none. */
  hoverRow?: number;
  /** A study pane under the price pane. */
  study?: 'none' | 'rsi';
  kind?: 'candles' | 'line' | 'area';
  seed?: number;
  bars?: number;
  range?: number;
  crosshair?: boolean;
  position?: boolean;
  order?: boolean;
  alert?: boolean;
  /** Narrow price scale and fewer labels, for small panes and phones. */
  compact?: boolean;
  /** Anything laid over the whole pane: a ConfirmOverlay, a menu, a floating bar. It gets a box the size of the pane. */
  overlay?: JSX.Element;
  /** Last RSI 14 value when study is rsi; the spec sample is 61.42. Passed to ChartCanvas as rsiLast. */
  rsi?: number;
  /**
   * Bar the crosshair sits on, passed to ChartCanvas. -1 keeps ChartCanvas's own spot (bar 40), which existing
   * screens rely on. With the crosshair on, the legend describes the crosshair bar, so pass bars - 1 to put the
   * crosshair on the sample bar the default legend shows, or turn the crosshair off.
   */
  crosshairBar?: number;
  /** Market of the charted symbol, passed to ChartCanvas: grouping, the position pill currency, the session clock. Defaults from exchange: crypto on CRYPTO. */
  market?: 'indian' | 'crypto';
  /** Passed to ChartCanvas. Defaults from market: INR on Indian exchanges, USD on crypto. */
  currency?: 'INR' | 'USD';
  /**
   * Top clearance of the canvas price mapping, passed to ChartCanvas. 0 keeps the canvas's 66. Pass the legend
   * block's height (about 120 with quick entry and two study rows) to keep order lines clear of the legend.
   * @unit px
   */
  legendClear?: number;
  /** Price alerts on the canvas, passed to ChartCanvas (price, state, optional side and title). */
  alerts?: { price: number; state: 'armed' | 'triggered' | 'disabled' | 'expired' | 'paused'; side?: 'lower' | 'upper'; title?: string }[];
  /** Bar countdown under the last price tag. Defaults from interval at the sample clock 14:35:08: 00:04:52 on 5m, 00:09:52 on 15m. '' hides it. */
  countdown?: string;
  /** Direction of the canvas's last bar. Match it to up when the legend reads the latest bar. */
  lastDirection?: 'up' | 'down';
  /**
   * Where Sell, quantity and Buy sit. strip: the quick entry row under the readout. canvas: the engine's panel
   * inside the plot at 0.72 scale (14, 44), with the study rows starting under it at 80, as terminal.ts places
   * them. auto: canvas when the legend goes compact (a narrow cell or a phone), else strip.
   */
  entry?: 'auto' | 'strip' | 'canvas';
} & { style?: React.CSSProperties }) {
  const c = T7[theme];
  const crypto = market === 'crypto';
  const scaleW = compact ? 60 : 72;
  const plotW = width - scaleW;
  const bare = state === 'loading' || state === 'empty';
  const mode = legend === 'auto' ? (plotW < 660 || compact ? 'compact' : 'full') : legend;
  const onCanvas = quickEntry && !bare && (entry === 'canvas' || (entry === 'auto' && mode === 'compact'));
  // Crypto counts contracts (Delta) or coins (CoinDCX), never lots (owner decision 23), so the lots chip and lot sum go.
  const qtyText = crypto ? String(qty).replace(/L$/, '') : qty;
  const lotLine = crypto && /×/.test(lotInfo) ? '' : lotInfo;
  const rule = '1px ' + c.rule + ' ' + c.line;
  return (
    <div layer-name="Chart pane" style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', background: c.surface, ...style }}>
      {bare ? (
        <div layer-name="Bare pane" style={{ position: 'absolute', left: 0, top: 0, width, height }}>
          <div layer-name="Price scale edge" style={{ position: 'absolute', left: plotW, top: 0, width: 0, height, borderLeft: rule }} />
          <div layer-name="Time scale edge" style={{ position: 'absolute', left: 0, top: height - 24, width, height: 0, borderTop: rule }} />
        </div>
      ) : (
        <ChartCanvas theme={theme} width={width} height={height} kind={kind} bars={bars} seed={seed} last={last} range={range} volume={volumeBars} averages={studyRows} study={study} crosshair={crosshair} position={position} order={order} alert={alert} compact={compact} rsiLast={rsi} crosshairBar={crosshairBar} market={market} currency={currency} symbol={symbol} legendClear={legendClear} alerts={alerts} countdown={countdown} lastDirection={lastDirection} tradePanel={onCanvas} oneClick={oneClick} tradeQty={qtyText} bid={num(bid)} ask={num(ask)} />
      )}
      {mode !== 'none' && (
        <div layer-name="Legend overlay" style={{ position: 'absolute', left: 8, top: 8, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, maxWidth: plotW - 16 }}>
          <PaneLegend theme={theme} symbol={symbol} interval={interval} exchange={exchange} lot={crypto ? '' : lot} bar={state !== 'loading' && state !== 'empty'} open={open} high={high} low={low} close={close} volume={volume} volumeHidden={!volumeBars} change={change} up={up} lotInfo={lotLine} compact={mode === 'compact'} />
          {quickEntry && !bare && !onCanvas && (
            <div layer-name="Quick entry row" style={{ display: 'flex', padding: '2px 6px 4px' }}>
              <QuickEntry theme={theme} bid={bid} ask={ask} qty={qtyText} oneClick={oneClick} />
            </div>
          )}
          {onCanvas && studyRows && <div layer-name="Trade panel clearance" style={{ width: 1, height: mode === 'compact' ? 48 : 20, flexShrink: 0 }} />}
          {studyRows && !bare && <StudyLegendRow theme={theme} name="EMA 20" source="close" value={ema20} tone="warning" state={hoverRow === 0 ? 'hover' : 'default'} />}
          {studyRows && !bare && <StudyLegendRow theme={theme} name="EMA 50" source="close" value={ema50} tone="muted" state={hoverRow === 1 ? 'hover' : 'default'} />}
        </div>
      )}
      {state !== 'ready' && (
        <div layer-name="State overlay" style={{ position: 'absolute', left: 0, top: 0, width, height, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', padding: 12 }}>
          <PaneStateOverlay theme={theme} state={state === 'loading' ? 'loading' : state === 'empty' ? 'empty' : 'failed'} symbol={symbol} interval={interval} />
        </div>
      )}
      {overlay && (
        <div layer-name="Pane overlay" style={{ position: 'absolute', left: 0, top: 0, width, height, display: 'flex' }}>
          {overlay}
        </div>
      )}
      {focused && <div layer-name="Focus frame" style={{ position: 'absolute', left: 0, top: 0, width, height, boxSizing: 'border-box', border: '1px solid ' + c.accent }} />}
    </div>
  );
}

const T8 = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', rule: 'dashed' },
};

// Pane samples. Pane 0 keeps the spec's RELIANCE bar (ChartPane defaults). Panes 1 and up take their O H L C,
// bar change and EMA values from the same series ChartCanvas draws for them (computed below), so the legend
// always agrees with the candles and the lines whatever the layout. volume is that one bar's volume (legend.ts),
// never the day volume; index panes have none.
const PANES = [
  { countdown: '00:04:52' },
  { symbol: 'NIFTY', interval: '15m', exchange: 'NSE_INDEX', last: 26012.45, volume: '', volumeBars: false, lotInfo: 'quote-only (no trading)', quickEntry: false, seed: 23, range: 0.012 },
  { symbol: 'BANKNIFTY', interval: '15m', exchange: 'NSE_INDEX', last: 58286.9, volume: '', volumeBars: false, lotInfo: 'quote-only (no trading)', quickEntry: false, seed: 37, range: 0.014 },
  { symbol: 'INFY', interval: '15m', exchange: 'NSE', last: 1612.3, volume: '9,820', bid: '1,612.25', ask: '1,612.35', qty: '50', seed: 5, range: 0.02 },
  { symbol: 'TCS', interval: '15m', exchange: 'NSE', last: 3198.45, volume: '3,415', bid: '3,198.40', ask: '3,198.50', qty: '25', seed: 41, range: 0.016 },
  { symbol: 'SBIN', interval: '15m', exchange: 'NSE', last: 872.85, volume: '96,410', bid: '872.80', ask: '872.90', qty: '100', seed: 53, range: 0.022 },
  { symbol: 'ICICIBANK', interval: '15m', exchange: 'NSE', last: 1384.2, volume: '44,860', bid: '1,384.15', ask: '1,384.25', qty: '50', seed: 61, range: 0.014 },
  { symbol: 'ITC', interval: '15m', exchange: 'NSE', last: 408.15, volume: '1.22L', bid: '408.10', ask: '408.20', qty: '200', seed: 71, range: 0.012 },
];

// The clock reads 14:35:08: 4:52 left in the 5m bar, 9:52 in the 15m bar.
const COUNTDOWN = { '1m': '00:00:52', '5m': '00:04:52', '15m': '00:09:52', '1h': '00:24:52' };

// The same generator as ChartCanvas (Ca1): same random draws in the same order, so the figures match its bars.
const WARM2 = 40;
function rng2(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function series(n, seed, down) {
  const r = rng2(seed);
  const out = [];
  let p = 100;
  const total = n + WARM2;
  for (let i = 0; i < total; i++) {
    const s = i - WARM2;
    const t = s < 0 ? -1 : s / (n - 1);
    const trend = t < 0 ? 0.0008 : t < 0.16 ? -0.0034 : t < 0.3 ? 0.0004 : t < 0.5 ? 0.0036 : t < 0.64 ? -0.0018 : t < 0.84 ? 0.0034 : t < 0.93 ? -0.0022 : 0.0026;
    const drift = trend + 0.0016 * Math.sin(s / 3.1 + seed);
    const vol = 0.0074 * (0.55 + 0.95 * r());
    const o = p * (1 + (r() - 0.5) * 0.0016);
    let c = o * (1 + drift + (r() - 0.5) * vol * 1.7);
    if (i === total - 1 && !down && c <= o) c = o * 1.0016;
    if (i === total - 1 && down && c >= o) c = o * 0.9984;
    const h = Math.max(o, c) * (1 + r() * vol * 0.62);
    const l = Math.min(o, c) * (1 - r() * vol * 0.62);
    r();
    out.push({ o, h, l, c });
    p = c;
  }
  return out;
}
function ema2(vals, n) {
  const k = 2 / (n + 1);
  let e = vals[0];
  return vals.map((v) => (e = v * k + e * (1 - k)));
}
const fmt = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signed = (v, s) => (v < 0 ? '-' : '+') + s;

// The legend of the latest bar, as legend.ts prints it: O H L C, the change against the bar before, and EMA 20 / 50.
function legendOf(p, bars) {
  const down = p.lastDirection === 'down';
  const all = series(bars, p.seed, down);
  const raw = all.slice(WARM2);
  let lo = Infinity;
  let hi = -Infinity;
  raw.forEach((b) => {
    lo = Math.min(lo, b.l);
    hi = Math.max(hi, b.h);
  });
  const k = p.range / Math.log(hi / lo);
  const end = raw[bars - 1].c;
  const px = (v) => p.last * Math.exp(k * Math.log(v / end));
  const closes = all.map((b) => px(b.c));
  const bar = raw[bars - 1];
  const prev = px(raw[bars - 2].c);
  const chg = p.last - prev;
  const pct = (chg / prev) * 100;
  return {
    open: fmt(px(bar.o)),
    high: fmt(px(bar.h)),
    low: fmt(px(bar.l)),
    close: fmt(p.last),
    change: signed(chg, fmt(Math.abs(chg))) + ' (' + signed(chg, Math.abs(pct).toFixed(2)) + '%)',
    up: !down,
    ema20: fmt(ema2(closes, 20)[WARM2 + bars - 1]),
    ema50: fmt(ema2(closes, 50)[WARM2 + bars - 1]),
  };
}

export default function ChartGrid({
  theme = 'dark',
  layout = 'two-by-two',
  width = 1200,
  height = 640,
  focused = 0,
  oneClick = true,
  crosshair = true,
  panes = [], style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Single, 2 columns, 2 rows, 1 + 2, 2 x 2, 3 x 2 and 4 x 2 from the layout picker (app lib/chart/layouts.tsx). Cells run row by row. */
  layout?: 'single' | 'columns' | 'rows' | 'one-plus-two' | 'two-by-two' | 'three-by-two' | 'four-by-two';
  /**
   * @unit px
   */
  width?: number;
  /**
   * @unit px
   */
  height?: number;
  /** Index of the selected chart: it gets the accent frame and the crosshair. No frame in the single layout. */
  focused?: number;
  oneClick?: boolean;
  /** The pointer over the focused chart: its crosshair sits on the latest bar, the one the legend reads. Off: no crosshair anywhere. */
  crosshair?: boolean;
  /** Per-pane overrides, by cell index. Legend figures you do not pass are computed from the pane's series. */
  panes?: { symbol?: string; interval?: string; exchange?: string; last?: number; seed?: number; range?: number; open?: string; high?: string; low?: string; close?: string; change?: string; volume?: string; ema20?: string; ema50?: string; bid?: string; ask?: string; qty?: string; lotInfo?: string; quickEntry?: boolean; countdown?: string; lastDirection?: 'up' | 'down' }[];
} & { style?: React.CSSProperties }) {
  const c = T8[theme];
  const rule = '1px ' + c.rule + ' ' + c.line;
  const multi = layout !== 'single';
  const pane = (i, w, h) => {
    const bars = Math.max(24, Math.round((w - 72) / 10.2));
    const base = PANES[i] || {};
    const own = panes[i] || {};
    const p = { ...base, ...own };
    const computed = i === 0 && !own.seed && !own.last ? {} : legendOf({ seed: 11, range: 0.026, last: 1543.25, ...p }, bars);
    const countdown = p.countdown !== undefined ? p.countdown : COUNTDOWN[p.interval || '5m'] || '00:04:52';
    const on = crosshair && focused === i;
    return (
      <ChartPane
        key={'p' + i}
        theme={theme}
        width={w}
        height={h}
        focused={multi && focused === i}
        crosshair={on}
        crosshairBar={on ? bars - 1 : -1}
        position={i === 0}
        order={i === 0}
        oneClick={oneClick}
        bars={bars}
        {...computed}
        {...p}
        countdown={countdown}
      />
    );
  };
  const vr = (k) => <div key={k} layer-name="Pane divider" style={{ width: 1, alignSelf: 'stretch', flexShrink: 0, boxSizing: 'border-box', borderLeft: rule }} />;
  const hr = (k) => <div key={k} layer-name="Pane divider" style={{ height: 1, alignSelf: 'stretch', flexShrink: 0, boxSizing: 'border-box', borderTop: rule }} />;
  const col = (k, kids) => (
    <div key={k} layer-name="Column" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      {kids}
    </div>
  );
  const W = width;
  const H = height;
  const wl = Math.floor((W - 1) / 2);
  const wr = W - 1 - wl;
  const ht = Math.floor((H - 1) / 2);
  const hb = H - 1 - ht;
  // The 1 + 2 preset splits its columns 1.4fr to 1fr.
  const wide = Math.round(((W - 1) * 1.4) / 2.4);
  // n columns by two rows, row-major: column k holds cell k on top and cell k + n under it.
  const grid = (n) => {
    const base = Math.floor((W - (n - 1)) / n);
    const out = [];
    for (let k = 0; k < n; k++) {
      const w = k === n - 1 ? W - (n - 1) - base * (n - 1) : base;
      if (k > 0) out.push(vr('v' + k));
      out.push(col('c' + k, [pane(k, w, ht), hr('h' + k), pane(k + n, w, hb)]));
    }
    return out;
  };
  let body;
  if (layout === 'single') body = [pane(0, W, H)];
  else if (layout === 'columns') body = [pane(0, wl, H), vr('v'), pane(1, wr, H)];
  else if (layout === 'rows') body = [col('c', [pane(0, W, ht), hr('h'), pane(1, W, hb)])];
  else if (layout === 'one-plus-two') body = [pane(0, wide, H), vr('v'), col('c', [pane(1, W - 1 - wide, ht), hr('h'), pane(2, W - 1 - wide, hb)])];
  else if (layout === 'three-by-two') body = grid(3);
  else if (layout === 'four-by-two') body = grid(4);
  else body = [col('a', [pane(0, wl, ht), hr('h1'), pane(2, wl, hb)]), vr('v'), col('b', [pane(1, wr, ht), hr('h2'), pane(3, wr, hb)])];
  return (
    <div layer-name="Chart grid" style={{ display: 'flex', width: W, height: H, flexShrink: 0, overflow: 'hidden', background: c.surface, ...style }}>
      {body}
    </div>
  );
}
