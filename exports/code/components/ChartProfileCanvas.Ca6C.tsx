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
  dark: { surface: 'var(--color-dark-surface)', overlay: 'var(--color-dark-overlay)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { surface: 'var(--color-light-surface)', overlay: 'var(--color-light-overlay)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', overlay: 'var(--color-analyzer-overlay)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

const WARM2 = 40;
// TPO letters are the system monospace on the canvas (ui-monospace, SFMono-Regular, Menlo); Menlo is the one installed here.
const CANVAS_MONO = 'Menlo';
const SEED = 9448;
const RANGE = 0.016;
const LAST = 1543.25;
const BARS = 92;
const LETTERS = 'ABCDEFGHIJKLMNOP';
// Border, padding, session header, one row, separator, alert row and six order rows.
const MENU_H = 299;

function rng2(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// The same series ChartCanvas draws for this seed; the profile chart types hide its bars but keep it for the axis.
function makeSeries2(n, seed, dayStart, ds) {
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
    if (i === total - 1 && c <= o) c = o * 1.0016;
    const h = Math.max(o, c) * (1 + r() * vol * 0.62);
    const l = Math.min(o, c) * (1 - r() * vol * 0.62);
    const slot = (((s - dayStart) % ds) + ds) % ds;
    const v = (0.3 + r() * 0.6) * (1 + (Math.abs(c - o) / o) * 110) * (slot < 3 ? 2.1 : slot > ds - 5 ? 1.5 : 1);
    out.push({ o, h, l, c, v });
    p = c;
  }
  return out;
}

function nice(raw) {
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / mag;
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 3.5 ? 2.5 : n < 7.5 ? 5 : 10) * mag;
}

function tw2(s, size) {
  let w = 0;
  String(s).split('').forEach((ch) => {
    w += /[0-9]/.test(ch) ? 0.6 : ',.: \''.indexOf(ch) >= 0 ? 0.27 : ch === '-' ? 0.4 : ch === '%' ? 0.85 : /[A-Z]/.test(ch) ? 0.66 : 0.55;
  });
  return w * size;
}

// Value area: from the point of control, take the larger neighbour until the share is reached.
function valueArea(counts, poc, share) {
  const total = counts.reduce((a, b) => a + b, 0);
  let a = poc;
  let b = poc;
  let sum = counts[poc];
  while (sum < total * share && (a > 0 || b < counts.length - 1)) {
    const up = a > 0 ? counts[a - 1] : -1;
    const dn = b < counts.length - 1 ? counts[b + 1] : -1;
    if (up >= dn) {
      a -= 1;
      sum += up;
    } else {
      b += 1;
      sum += dn;
    }
  }
  return [a, b];
}

export default function ChartProfileCanvas({
  theme = 'dark',
  width = 1016,
  height = 560,
  kind = 'tpo',
  split = false,
  menu = false, style,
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
  /** tpo: Time Price Opportunity, letters per 30-minute period. svp: Session Volume Profile, up and down volume per row. */
  kind?: 'tpo' | 'svp';
  /** The session drawn split: each period keeps its own column. */
  split?: boolean;
  /** The right-click menu over the profile, with the session's Split or Unsplit row. */
  menu?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const fmt = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const plotH = height - 24;
  const dayStart = BARS - 1 - 64;
  const raw = makeSeries2(BARS, SEED, dayStart, 75).slice(WARM2);
  let rlo = Infinity;
  let rhi = -Infinity;
  raw.forEach((b) => {
    rlo = Math.min(rlo, b.l);
    rhi = Math.max(rhi, b.h);
  });
  const k = RANGE / Math.log(rhi / rlo);
  const end = raw[BARS - 1].c;
  const px = (v) => LAST * Math.exp(k * Math.log(v / end));
  const data = raw.map((b) => ({ o: px(b.o), h: px(b.h), l: px(b.l), c: px(b.c), v: b.v }));
  let lo = Infinity;
  let hi = -Infinity;
  data.forEach((b) => {
    lo = Math.min(lo, b.l);
    hi = Math.max(hi, b.h);
  });
  const pad = (hi - lo) * 0.06;
  lo -= pad;
  hi += pad;
  const top = 66;
  // No volume pane on the profile chart types.
  const bottom = plotH - 12;
  const y = (p) => top + ((hi - p) / (hi - lo)) * (bottom - top);
  const st = nice((hi - lo) / 8);
  let need = Math.max(tw2(fmt(LAST), 12), tw2('00:04:52', 10.8)) + 17;
  for (let p = Math.ceil(lo / st) * st; p < hi; p += st) {
    const yy = y(p);
    if (yy > 18 && yy < plotH - 10) need = Math.max(need, tw2(fmt(p), 12) + 12);
  }
  const plotW = width - Math.max(72, Math.ceil(need));
  const step = plotW / (BARS + 5);
  const xAt = (i) => Math.round((i + 0.5) * step);

  // Today's session, 09:15 to the forming bar.
  const sess = data.slice(dayStart);
  let sh = -Infinity;
  let sl = Infinity;
  sess.forEach((b) => {
    sh = Math.max(sh, b.h);
    sl = Math.min(sl, b.l);
  });
  const left = xAt(dayStart);
  const right = Math.min(plotW, xAt(BARS));

  // TPO: 30-minute periods of six 5m bars; rows auto-sized to about 24 on the 0.05 tick.
  let tk = Math.max(1, Math.ceil((sh - sl) / 23 / 0.05));
  while (Math.round(sh / (tk * 0.05)) - Math.round(sl / (tk * 0.05)) + 1 > 24) tk += 1;
  const size = tk * 0.05;
  const kLo = Math.round(sl / size);
  const kHi = Math.round(sh / size);
  const periods = [];
  for (let i = 0; i < sess.length; i += 6) {
    let a = Infinity;
    let b = -Infinity;
    sess.slice(i, i + 6).forEach((x) => {
      a = Math.min(a, x.l);
      b = Math.max(b, x.h);
    });
    periods.push({ lo: Math.round(a / size), hi: Math.round(b / size), a, b });
  }
  const rows = [];
  for (let r = kHi; r >= kLo; r--) {
    const ls = [];
    periods.forEach((p, pi) => {
      if (r >= p.lo && r <= p.hi) ls.push(pi);
    });
    rows.push({ r, price: r * size, ls });
  }
  const counts = rows.map((x) => x.ls.length);
  const mid = (rows.length - 1) / 2;
  let poc = 0;
  counts.forEach((n, i) => {
    if (n > counts[poc] || (n === counts[poc] && Math.abs(i - mid) < Math.abs(poc - mid))) poc = i;
  });
  const va = valueArea(counts, poc, 0.7);
  // Period colours: the app's four-stop gradient, snapped to the nearest token (a var() cannot be mixed).
  const GRAD = [c.info, c.profit, c.warning, c.loss];
  const colOf = (pi) => {
    const t = periods.length > 1 ? pi / (periods.length - 1) : 0;
    return GRAD[t < 1 / 6 ? 0 : t < 0.5 ? 1 : t < 5 / 6 ? 2 : 3];
  };
  const rowPx = Math.abs(y(0) - y(size));
  const ibHi = Math.max(periods[0].b, periods[1] ? periods[1].b : periods[0].b);
  const ibLo = Math.min(periods[0].a, periods[1] ? periods[1].a : periods[0].a);

  // Session Volume Profile: 24 rows, each bar's volume spread over the rows it traded; rising bars count as up volume.
  const nRows = 24;
  const vSize = (sh - sl) / nRows;
  const vRows = [];
  for (let i = 0; i < nRows; i++) vRows.push({ price: sh - (i + 0.5) * vSize, up: 0, dn: 0 });
  sess.forEach((b) => {
    const span = Math.max(1e-9, b.h - b.l);
    vRows.forEach((row) => {
      const a = row.price - vSize / 2;
      const z = row.price + vSize / 2;
      const ov = Math.max(0, Math.min(z, b.h) - Math.max(a, b.l));
      if (ov <= 0) return;
      const part = (b.v * ov) / span;
      if (b.c >= b.o) row.up += part;
      else row.dn += part;
    });
  });
  const vTot = vRows.map((x) => x.up + x.dn);
  let vPoc = 0;
  vTot.forEach((v, i) => {
    if (v > vTot[vPoc]) vPoc = i;
  });
  const vVa = valueArea(vTot, vPoc, 0.7);
  const vMax = vTot[vPoc];
  const vW = right - left;
  const vRowPx = Math.abs(y(0) - y(vSize));
  const vRowH = vRowPx - Math.min(0.6, vRowPx * 0.08);

  const tpo = kind === 'tpo';
  const lines = tpo
    ? [
        { key: 'vah', y: y(rows[va[0]].price), col: c.text3, w: 1 },
        { key: 'val', y: y(rows[va[1]].price), col: c.text3, w: 1 },
        { key: 'poc', y: y(rows[poc].price), col: c.warning, w: 1.5 },
      ]
    : [
        { key: 'vah', y: y(vRows[vVa[0]].price), col: c.text3, w: 1 },
        { key: 'val', y: y(vRows[vVa[1]].price), col: c.text3, w: 1 },
        { key: 'poc', y: y(vRows[vPoc].price), col: c.text, w: 1.5 },
      ];

  // The context menu opens at the pointer, over the profile at 1,540.00, and is kept inside the view as the app keeps it inside the window.
  const at = 1540;
  const mLeft = Math.min(left + 40, width - 224 - 8);
  const mTop = Math.max(4, Math.min(Math.round(y(at)), height - MENU_H - 4));
  const lot = '250';
  const atTxt = fmt(at);
  const order = [
    { side: 'BUY', type: 'Market', on: true },
    { side: 'BUY', type: 'Limit', on: at < LAST },
    { side: 'BUY', type: 'Stop', on: at > LAST },
    { side: 'SELL', type: 'Market', on: true },
    { side: 'SELL', type: 'Limit', on: at > LAST },
    { side: 'SELL', type: 'Stop', on: at < LAST },
  ];
  const rowStyle = { display: 'flex', alignItems: 'center', height: 32, padding: '0 8px', borderRadius: 4, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', whiteSpace: 'nowrap' };
  const mono = { fontFamily: 'var(--font-mono)' };

  return (
    <div layer-name={tpo ? 'Chart as TPO profile' : 'Chart as Session Volume Profile'} style={{ position: 'relative', width, height, flexShrink: 0, overflow: 'hidden', ...style }}>
      <ChartCanvas theme={theme} width={width} height={height} kind="none" seed={SEED} range={RANGE} last={LAST} bars={BARS} volume={false} averages={false} crosshair={false} position={false} order={false} />
      <svg layer-name={tpo ? 'TPO levels' : 'Volume profile'} width={plotW} height={plotH} viewBox={'0 0 ' + plotW + ' ' + plotH} style={{ position: 'absolute', left: 0, top: 0 }}>
        {!tpo && (
          <g shapeRendering="crispEdges">
            {vRows.map((row, i) => {
              const inVa = i >= vVa[0] && i <= vVa[1];
              const w = (vW * vTot[i]) / vMax;
              const wu = vTot[i] > 0 ? (w * row.up) / vTot[i] : 0;
              const t0 = y(row.price + vSize / 2);
              return (
                <g key={'v' + i} opacity={inVa ? 1 : 0.5}>
                  <rect x={left} y={t0} width={wu} height={vRowH} fill={c.profit} />
                  <rect x={left + wu} y={t0} width={Math.max(0, w - wu)} height={vRowH} fill={c.loss} />
                </g>
              );
            })}
          </g>
        )}
        {tpo && (
          <path layer-name="Initial balance" d={'M' + (left - 2) + ' ' + y(ibHi) + 'V' + y(ibLo) + 'M' + (left - 2) + ' ' + y(ibHi) + 'H' + (left + 3) + 'M' + (left - 2) + ' ' + y(ibLo) + 'H' + (left + 3)} fill="none" stroke={c.warning} strokeWidth="1.5" />
        )}
        {lines.map((l) => (
          <line key={l.key} x1={left} x2={right} y1={Math.round(l.y) + 0.5} y2={Math.round(l.y) + 0.5} stroke={l.col} strokeWidth={l.w} />
        ))}
      </svg>
      {tpo && (
        <div layer-name="TPO letters" style={{ position: 'absolute', left: 0, top: 0, width: plotW, height: plotH, overflow: 'hidden' }}>
          {rows.map((row, i) => (
            <div key={'r' + row.r} style={{ position: 'absolute', left, top: Math.round(y(row.price) - rowPx / 2), height: Math.round(rowPx), display: 'flex', alignItems: 'center', opacity: i >= va[0] && i <= va[1] ? 0.95 : 0.41 }}>
              {(split ? periods.map((p, pi) => pi) : row.ls).map((pi, j) => {
                const on = row.ls.indexOf(pi) >= 0;
                return (
                  <div key={'l' + j} style={{ width: 8, textAlign: 'center', fontFamily: CANVAS_MONO, fontSize: 10, lineHeight: '12px', color: colOf(pi) }}>{on ? LETTERS.charAt(pi) : ''}</div>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {menu && tpo && (
        <div layer-name="Chart context menu" style={{ position: 'absolute', left: mLeft, top: mTop, width: 224, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: 4, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow }}>
          <div layer-name="Session" style={{ display: 'flex', alignItems: 'center', height: 24, padding: '0 8px', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>17 Dec 2026</div>
          <div layer-name="Menu item" style={{ ...rowStyle, background: c.pressed, color: c.text }}>{split ? 'Unsplit this session' : 'Split this session'}</div>
          <div layer-name="Separator" style={{ display: 'flex', padding: '4px 0' }}>
            <div style={{ flex: 1, height: 1, background: c.line }} />
          </div>
          <div layer-name="Menu item" style={{ ...rowStyle, color: c.text }}>
            Create price alert at&nbsp;<span style={mono}>{atTxt}</span>
          </div>
          {order.map((o) => (
            <div key={o.side + o.type} layer-name="Menu item" style={{ ...rowStyle, color: o.side === 'BUY' ? c.buy : c.sell, opacity: o.on ? 1 : 0.5 }}>
              {o.side === 'BUY' ? 'Buy' : 'Sell'}&nbsp;<span style={mono}>{lot}</span>&nbsp;{o.type}
              {o.type !== 'Market' && (
                <>
                  &nbsp;@&nbsp;<span style={mono}>{atTxt}</span>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
