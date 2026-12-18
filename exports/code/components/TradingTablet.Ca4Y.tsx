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
  dark: { canvas: 'var(--color-dark-canvas)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', warning: 'var(--color-dark-warning)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', warning: 'var(--color-light-warning)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', warning: 'var(--color-analyzer-warning)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', rule: 'dashed' },
};

const RANGES = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'];
// The app's container queries (lib/trading/bottomBar.ts): the ranges that give way first.
const DROP_700 = ['5D', '3M', '6M'];
const DROP_540 = ['YTD', '5Y'];
const DROP_420 = ['1M', 'All'];
// Engine words (bottombar-status.ts) and glyph ids per session phase.
const PHASES = {
  open: { label: 'Market open', glyph: 'market-open', detail: 'closes 15:30' },
  pre: { label: 'Pre-open', glyph: 'market-pre', detail: 'opens 09:15' },
  post: { label: 'Post-close', glyph: 'market-post', detail: 'until 16:00' },
  extended: { label: 'Extended hours', glyph: 'market-post', detail: 'until 20:00' },
  closed: { label: 'Market closed', glyph: 'market-closed', detail: 'opens Fri 09:15' },
  holiday: { label: 'Holiday', glyph: 'market-holiday', detail: 'opens Mon 09:15' },
};

function ChartBottomBar({
  theme = 'dark',
  width = 1356,
  range = '1D',
  scale = 'auto',
  clock = '14:35:08',
  zone = 'UTC+5:30',
  market = 'indian',
  phase = 'open',
  detail = '',
  gotoDisabled = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * Width of the chart grid column it sits under. At 760 and below the status detail and the Go to word hide, at 700 5D 3M 6M, at 600 the zone, at 540 YTD 5Y, at 420 1M All, at 360 the status label.
   * @unit px
   */
  width?: number;
  /** The preset range in force. Empty for none (after a pan). */
  range?: '' | '1D' | '5D' | '1M' | '3M' | '6M' | 'YTD' | '1Y' | '5Y' | 'All';
  /** Price scale toggle that is on: auto is Auto-fit to the data, log Logarithmic scale, % Percent scale. */
  scale?: 'none' | '%' | 'log' | 'auto';
  clock?: string;
  /** The zone label after the clock: UTC+5:30 on Indian exchanges, UTC on crypto. */
  zone?: string;
  /** The market of the charted symbol. indian has a session with a closing time; crypto is open 24/7, so the status has no detail. true and false are the earlier open and closed values, kept for screens placed before. */
  market?: boolean | 'indian' | 'crypto';
  /** Session phase on an Indian exchange. */
  phase?: 'open' | 'pre' | 'post' | 'extended' | 'closed' | 'holiday';
  /** The status detail. Empty uses the phase's sample (closes 15:30, opens 09:15); crypto shows none. */
  detail?: string;
  /** Go to is off on intervals that are not time based (Renko, Kagi). */
  gotoDisabled?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T8[theme];
  const crypto = market === 'crypto';
  const ph = market === false ? 'closed' : crypto ? 'open' : phase;
  const p = PHASES[ph];
  const tone = ph === 'open' ? c.profit : ph === 'closed' || ph === 'holiday' ? c.text3 : c.warning;
  const said = crypto ? '' : detail !== '' ? detail : p.detail;
  const showDetail = width > 760 && said !== '';
  const showGotoWord = width > 760;
  const showZone = width > 600;
  const showLabel = width > 360;
  const ranges = RANGES.filter((r) => !(width <= 700 && DROP_700.indexOf(r) >= 0) && !(width <= 540 && DROP_540.indexOf(r) >= 0) && !(width <= 420 && DROP_420.indexOf(r) >= 0));
  const sans = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  const pressedBox = (on) => ({ background: on ? c.accentSoft : 'transparent', border: '1px solid ' + (on ? c.accent : 'transparent') });
  const chip = (text, on, key) => (
    <div key={key} layer-name={on ? 'Range ' + text + ', pressed' : 'Range ' + text} style={{ ...mono, ...pressedBox(on), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 22, padding: '0 6px', borderRadius: 4, fontWeight: 500, color: on ? c.accent : c.text2 }}>{text}</div>
  );
  const rule = (k) => <div key={k} layer-name="Separator" style={{ width: 1, height: 16, flexShrink: 0, margin: 0, background: c.lineStrong }} />;
  const toggle = (id, name, on) => (
    <div key={id} layer-name={on ? name + ', pressed' : name} style={{ ...pressedBox(on), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 22, flexShrink: 0, borderRadius: 4 }}>
      <Glyph name={id} size={16} color={on ? c.accent : c.text2} />
    </div>
  );
  return (
    <div layer-name="Chart bottom bar" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 2, width, height: 28, flexShrink: 0, padding: '0 6px', background: c.canvas, borderTop: '1px ' + c.rule + ' ' + c.line, color: c.text, overflow: 'hidden', ...style }}>
      <div layer-name="Ranges" style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
        {ranges.map((r) => chip(r, r === range, r))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', flexShrink: 0 }}>{rule('s1')}</div>
      <div layer-name={gotoDisabled ? 'Go to, disabled' : 'Go to'} style={{ display: 'flex', alignItems: 'center', gap: 4, height: 22, padding: showGotoWord ? '0 6px 0 4px' : '0 4px', borderRadius: 4, flexShrink: 0, opacity: gotoDisabled ? 0.5 : 1 }}>
        <Glyph name="calendar" size={16} color={c.text2} />
        {showGotoWord && <div style={{ ...sans, fontWeight: 500, color: c.text2 }}>Go to</div>}
      </div>
      <div layer-name="Spacer" style={{ flex: 1, minWidth: 6, height: 1 }} />
      <div layer-name={'Market status, ' + p.label} style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, padding: '0 4px' }}>
        <Glyph name={p.glyph} size={16} color={tone} />
        {showLabel && <div layer-name="Label" style={{ ...sans, fontWeight: 600, color: c.text }}>{p.label}</div>}
        {showDetail && <div layer-name="Detail" style={{ ...sans, color: c.text3 }}>{said}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', flexShrink: 0 }}>{rule('s2')}</div>
      <div layer-name="Clock, opens the timezone menu" style={{ display: 'flex', alignItems: 'center', gap: 4, height: 22, flexShrink: 0, padding: '0 6px', borderRadius: 4 }}>
        <div layer-name="Time" style={{ ...mono, fontWeight: 500, color: c.text }}>{clock}</div>
        {showZone && <div layer-name="Zone" style={{ ...mono, fontWeight: 500, color: c.text3 }}>{zone}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', flexShrink: 0 }}>{rule('s3')}</div>
      <div layer-name="Scale toggles" style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
        {toggle('scale-auto', 'Auto-fit to the data', scale === 'auto')}
        {toggle('scale-log', 'Logarithmic scale', scale === 'log')}
        {toggle('scale-percent', 'Percent scale', scale === '%')}
      </div>
    </div>
  );
}

const P3 = {
  'trend-line': 'M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'ray': 'M6.13 17.35 21.5 6.5M2.5 18.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'extended-line': 'M2.5 21.5 7.09 16.91M9.91 14.09 14.09 9.91M16.91 7.09 21.5 2.5M6.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM13.5 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arrow': 'M5.91 18.09 19.5 4.5M12.5 4.5h7v7M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'horizontal-line': 'M2.5 12H10M14 12h7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'horizontal-ray': 'M6.5 12h15M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'vertical-line': 'M12 2.5V10M12 14v7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cross-line': 'M2.5 12H10M14 12h7.5M12 2.5V10M12 14v7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'rectangle': 'M6.5 6H18a1.5 1.5 0 0 1 1.5 1.5V16M17.5 18H6a1.5 1.5 0 0 1-1.5-1.5V8M2.5 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'ellipse': 'M20.21 8.73A9.5 6.5 0 1 1 16.96 6.45M16.72 7.4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'parallel-channel': 'M6.31 10.65 17.69 5.35M6.31 18.65 17.69 13.35M2.5 11.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 12.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-retracement': 'M6.5 4.5h15M2.5 10h19M2.5 14h19M2.5 19.5h15M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-extension': 'M2.5 4h19M2.5 9h19M6.4 18.87 17.6 15.13M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 14.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'long-position': 'M5.5 4.5h16M5.5 13.5h16M5.5 19.5h16M13.5 11V7M11 9.5l2.5-2.5 2.5 2.5M2.5 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 13.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 19.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'short-position': 'M5.5 19.5h16M5.5 10.5h16M5.5 4.5h16M13.5 13v4M11 14.5l2.5 2.5 2.5-2.5M2.5 19.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 10.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'forecast': 'M8.18 15.82h0M10.72 13.28h0M13.27 10.73h0M15.81 8.19h0M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'measure': 'M16.6 3.2 20.8 7.4 7.4 20.8 3.2 16.6zM6.55 13.25l1.4 1.4M9.9 9.9l1.8 1.8M13.25 6.55l1.4 1.4',
  'price-range': 'M2.5 3.5h19M2.5 20.5h19M12 7v10M9 10l3-3 3 3M9 14l3 3 3-3',
  'date-range': 'M3.5 2.5v19M20.5 2.5v19M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3',
  'circle': 'M19.25 7.56A8.5 8.5 0 1 1 16.44 4.75M16 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'triangle': 'M12.89 6.29 18.61 17.71M17.5 19.5 6.5 19.5M5.39 17.71 11.11 6.29M10 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'polyline': 'M5.33 16.68 8.67 9.32M10.51 9.22 13.49 14.28M15.36 14.19 18.64 7.31M2.5 18.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7.5 7.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 16a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 5.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arc': 'M5.19 14.62A7.69 7.69 0 0 1 10.02 10.76M13.98 10.76A7.69 7.69 0 0 1 18.81 14.62M2.5 16.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM10 10.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 16.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'curve': 'M4.9 17.54C6.5 9.5 11.5 5.5 17.52 4.8M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'rotated-rectangle': 'M5.99 11.67 12.01 6.33M14.83 6.49 19.28 11.5M19.28 11.5 10.28 19.5M10.28 19.5 5.83 14.49M2.5 13a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM11.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'double-curve': 'M5.5 10.3C7 5 10 5 12 12s5 7 6.5 1.7M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arrow-up': 'M12 3.5l7 7.5h-4v9.5H9V11H5z',
  'arrow-down': 'M12 20.5l7-7.5h-4V3.5H9V13H5z',
  'highlighter': 'M14.5 4.5l5 5-8.5 8.5-5-5zM6 13 4.5 19.5 11 18M13.5 20.5h8',
  'brush': 'M13.5 10.5 20.5 3.5M13.5 10.5c2 2 1.7 5.2-0.6 6.8-2.6 1.8-6 1.2-8.9 2.7 1.5-2.9 0.9-6.3 2.7-8.9 1.6-2.3 4.8-2.6 6.8-0.6z',
  'fib-channel': 'M6.38 9.31 17.62 5.19M2.5 10a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4.5 15 19.5 9.5M4.5 21 19.5 15.5',
  'fib-time-zone': 'M4.5 2.5v11M4.5 16.5v5M8.5 2.5v5M8.5 10.5v11M13.5 2.5v19M21.5 2.5v19M3 15a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7 9a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'fib-fan': 'M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM6.29 18.61 21.5 11M6.47 19.15 21.5 16.5',
  'gann-fan': 'M5.91 18.09 21.5 2.5M5.35 17.69 12.5 2.5M6.29 18.61 21.5 11M6.45 19.04 21.5 15.5M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'gann-box': 'M17.5 6.5h-13v9M6.5 17.5h13v-9M4.5 6.5l15 11M6.11 16.32 17.89 7.68M2.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 6.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cyclic-lines': 'M4.5 2.5v8M4.5 13.5v8M10 2.5v8M10 13.5v8M15.5 2.5v19M21 2.5v19M3 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM8.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'time-cycles': 'M4.5 15.5A4.5 9 0 0 1 13.5 15.5M13.5 15.5A4.5 9 0 0 1 21.5 9.84M2.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM11.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'sine-line': 'M2.5 12c2.1-7.5 4.2-7.5 6.33 0s4.2 7.5 6.33 0 4.2-7.5 6.34 0',
  'text': 'M5 7V4.5h14V7M12 4.5v15M9 19.5h6',
  'path': 'M5.43 17.23 8.57 11.27M10.78 11.04 13.22 13.96M15.59 13.82 21 5.5M16 5.5h5v5M2.5 19a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7.5 9.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'price-label': 'M8 6.5h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8L3 12zM11 12h6',
  'callout': 'M9 3h10.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1 -2 2h-10.5a2 2 0 0 1 -2 -2v-5.5a2 2 0 0 1 2 -2zM9.5 12.5 5.66 17.87M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'flag-mark': 'M5.5 21.5v-18M5.5 4.5h13l-3 4 3 4h-13',
  'note': 'M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v9.5l-5.5 6H5a1.5 1.5 0 0 1-1.5-1.5V5a1.5 1.5 0 0 1 1.5-1.5zM20.5 14.5h-4a1.5 1.5 0 0 0-1.5 1.5v4.5M7.5 8h9M7.5 12h5',
  'balloon': 'M12 3.5c5 0 9 3.1 9 7s-4 7-9 7c-1 0-2-0.1-2.9-0.4L4.5 20l1.3-4.4C4.1 14.3 3 12.5 3 10.5c0-3.9 4-7 9-7z',
  'comment': 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'signpost': 'M6 3h12a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-12a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5zM12 10v7.5M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'price-note': 'M6.5 12h3M11.5 7h8a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zM12.5 12h6M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'table': 'M5 4.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2zM3 9.5h18M9 9.5v10M15 9.5v10',
  'arrow-left': 'M3.5 12l7.5-7v4h9.5v6H11v4z',
  'arrow-right': 'M20.5 12l-7.5-7v4H3.5v6H13v4z',
  'disjoint-channel': 'M6.43 5.02 17.57 7.98M6.43 18.98 17.57 16.02M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'flat-top-bottom': 'M6.5 5h11M2.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4.5 20.5 19.5 12.5',
  'regression-channel': 'M2.5 16 5.63 14.68M8.86 13.32 15.13 10.68M18.35 9.32 21.5 8M2.5 10.5 21.5 2.5M2.5 21.5 21.5 13.5',
  'pitchfork': 'M5 2.5v8h14v-8M12 2.5v15M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'schiff-pitchfork': 'M5 2.5v8h14v-8M12 2.5v12h5M17 14.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'modified-schiff-pitchfork': 'M5 2.5v8h14v-8M12 2.5V15M5 10.5 17.32 18.42M17 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'inside-pitchfork': 'M5 2.5v6h14v-6M12 2.5v6M5 8.5 10.93 17.81M19 8.5 13.07 17.81M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'info-line': 'M6.21 18.47 17.79 11.53M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 10.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4 3h7.5a1.5 1.5 0 0 1 1.5 1.5v3.5a1.5 1.5 0 0 1 -1.5 1.5h-7.5a1.5 1.5 0 0 1 -1.5 -1.5v-3.5a1.5 1.5 0 0 1 1.5 -1.5zM5.5 6.25h4.5',
  'trend-angle': 'M6.01 18.19 19.5 6.5M6.5 19.5h13M13.5 19.5A9 9 0 0 0 11.3 13.6M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-extension-two-point': 'M4.5 17.5v-3M6.5 19.5h15M6.5 12.5h15M2.5 8h19M2.5 3.5h19M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 12.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-speed-resistance-fan': 'M4.5 4.5h13M19.5 6.5v13M5.91 18.09 18.09 5.91M6.29 18.61 19.5 12M5.39 17.71 12 4.5M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'icon-stamp': 'M12 2.5c0.6 5.2 4.3 8.9 9.5 9.5-5.2 0.6-8.9 4.3-9.5 9.5-0.6-5.2-4.3-8.9-9.5-9.5 5.2-0.6 8.9-4.3 9.5-9.5z',
  'trend-fib-time': 'M5.26 17.65 8.24 10.35M9.95 10.26 12.5 15M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 2.5v19M16.5 2.5v19M21.5 2.5v19',
  'fib-circles': 'M6.5 12a5.5 5.5 0 0 0 11 0a5.5 5.5 0 0 0 -11 0zM2.5 12a9.5 9.5 0 0 0 19 0a9.5 9.5 0 0 0 -19 0zM10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-speed-resistance-arcs': 'M11.41 12.59 18.59 5.41M3.5 7.5a9 9 0 0 1 13 13M6.5 10.5a4 4 0 0 1 7 7M8 14a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM18 4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-wedge': 'M7 18h11M6.2 16.4 12.8 7.6M10 18A5 5 0 0 0 8 14M15 18A10 10 0 0 0 11 10M19.87 16.01A15 15 0 0 0 15.52 7.3M3 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM18 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-spiral': 'M9.33 6.12A3 3 0 0 0 7 5 5 5 0 0 0 2 10 8 8 0 0 0 10 18 13 13 0 0 0 22 10M8 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'gann-square': 'M17.5 4.5h-13v13M6.5 19.5h13v-13M9.5 4.5v15M14.5 4.5v15M4.5 9.5h15M4.5 14.5h15M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'dedekind-tessellation': 'M6.5 4.5h13v13M4.5 6.5v13h13M6.5 4.63A15 15 0 0 1 19.37 17.5M19.5 4.5A15 15 0 0 0 4.5 19.5M4.5 19.5a5 5 0 0 1 10 0M9.5 19.5A5 5 0 0 1 19.1 17.54M12 4.5v15M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'sonic': 'M4 2.5v8M4 13.5v8M12.75 13.48A4.5 4.5 0 0 1 4.25 13.48M4.25 10.52A4.5 4.5 0 0 1 12.75 10.52M4.13 10.51A9 9 0 1 1 4.13 13.49M2.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM11.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'supersonic': 'M18.95 2.5 2.5 12 18.95 21.5M16.51 13.48A4.75 4.75 0 0 1 7.49 13.48M7.49 10.52A4.75 4.75 0 0 1 16.51 10.52M5.75 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.25 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'golden-sonic': 'M4 2.5v8M4 13.5v8M14.8 13.49A5.5 5.5 0 0 1 4.2 13.49M4.2 10.51A5.5 5.5 0 0 1 14.8 10.51M4.33 10.54A3.4 3.4 0 1 1 4.33 13.46M2.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'golden-supersonic': 'M21.5 4.15 2.5 12 21.5 19.85M17.43 13.48A4.2 4.2 0 0 1 9.56 13.48M9.56 10.52A4.2 4.2 0 0 1 17.43 10.52M7.8 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM16.2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'xabcd-pattern': 'M3.91 17.06 7.34 4.94M8.22 4.93 11.53 15.07M12.59 15.12 15.66 7.88M16.69 7.94 20.06 19.06M2 18.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 6.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.96 18.16 10.54 16.84M13.36 17.14 19.14 19.86M9.16 4 14.84 6',
  'abcd-pattern': 'M4.17 5.34 8.33 13.66M9.98 13.86 14.02 9.14M15.62 9.36 19.88 18.64M2 4a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 15a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 8a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.92 4.49 13.58 7.51M10.38 15.6 19.12 19.4',
  'elliott-impulse': 'M4.42 19.32 6.08 17.18M8.14 16.98 9.36 18.02M11.09 17.62 12.91 13.38M14.56 13.06 15.94 14.44M17.99 14.37 19.51 12.63M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 16a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 19a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 15.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6 3 7 2 7 7M22 2 19 2 19 4.5 21.5 4.5 22 5 22 6.5 21.5 7 19 7',
  'elliott-correction': 'M4.47 12.65 8.03 16.85M10.25 17.17 13.75 14.83M15.97 15.15 19.53 19.35M2 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 18a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 14a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 7 9 2 10.5 7M8 5.5 10 5.5M22 2 20 2 19 3 19 6 20 7 22 7',
  'elliott-triangle': 'M4.04 12.9 6.46 19.1M7.63 19.14 9.87 14.36M11.17 14.34 12.83 17.66M14.42 17.82 16.08 15.68M18.14 15.48 19.36 16.52M2 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 13a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 19a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 14.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 17.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 7 7 2 8.5 7M6 5.5 8 5.5M22 2 19 2 19 7 22 7M19 4.5 21.5 4.5',
  'elliott-double-combo': 'M4.35 13.24 8.15 18.76M9.9 18.8 14.1 13.2M15.85 13.24 19.65 18.76M2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7 2 8 7 9 3.5 10 7 11 2M19 2 20.5 4.5 22 2M20.5 4.5 20.5 7',
  'elliott-triple-combo': 'M4.1 13.37 6.4 18.63M7.6 18.63 9.9 13.37M11.03 13.4 12.97 18.6M14.1 18.63 16.4 13.37M17.6 13.37 19.9 18.63M2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5 2 6 7 7 3.5 8 7 9 2M19 2 22 2 19 7 22 7',
  'head-shoulders': 'M2.5 20 5.43 12.89M6.77 12.79 9 16.5M9 16.5 11.65 5.46M12.35 5.46 15 16.5M15 16.5 17.23 12.79M18.57 12.89 21.5 20M2.5 16.5h19M4.5 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 4a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM16.5 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'gartley': 'M3.86 19.04 7.39 4.96M8.29 4.9 11.46 13.1M13.03 13.41 15.22 11.09M17.07 11.26 19.68 15.24M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 14.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 10a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.73 19.63 10.77 15.37M13.46 14.84 19.04 16.16',
  'bat': 'M3.86 19.04 7.39 4.96M8.53 4.78 11.22 9.22M12.87 9.28 15.38 5.72M16.69 5.94 20.06 17.06M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 10.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 18.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.47 19.36 11.03 11.64M13.09 11.53 19.41 17.47',
  'butterfly': 'M3.98 14.58 7.27 4.92M8.34 4.88 11.41 12.12M12.87 12.28 15.38 8.72M16.72 8.93 20.03 19.07M2 16a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 13.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 7.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.94 15.58 10.56 13.92M13.16 14.45 19.34 19.55',
  'crab': 'M4.06 12.61 7.19 4.89M8.67 4.69 11.08 7.81M13.03 7.91 15.22 5.59M16.64 5.95 20.11 19.05M2 14a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 9a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.79 13.24 10.71 9.76M12.89 10.21 19.61 19.29',
  'shark': 'M3.94 19.06 7.31 7.94M8.62 7.72 11.13 11.28M12.64 11.14 15.61 4.86M16.61 4.96 20.14 19.04M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 6.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 12.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.59 19.47 10.91 13.53M13.09 13.53 19.41 19.47',
  'cypher': 'M3.98 19.08 7.27 9.42M8.49 9.31 11.26 14.19M12.5 14.09 15.75 4.91M16.72 4.93 20.03 15.07M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 8a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 15.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.79 19.74 10.71 16.26M13.49 15.68 19.01 16.32',
  'anchored-vwap': 'M10 2.5v1.5M8 4h4v6H8zM10 10v7.5M17.5 3v8M15.5 11h4v6h-4zM17.5 17v2.5M6.5 15.5c3.2 0 4.6-1.2 6.2-4.4s3.6-5.6 8.8-5.6M2.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fixed-range-volume-profile': 'M4.5 6.5v11M4.5 7h7v3h-7M4.5 10.5h15.5v3H4.5M4.5 14h10.5v3H4.5M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cursor': 'M6 3.5v14.5l3.9-3.6 2.6 6.1 2.3-1-2.6-6h5.3z',
  'magnet': 'M5 7.5V12a7 7 0 0 0 14 0V7.5M9 7.5V12a3 3 0 0 0 6 0V7.5M5 3.5h4v4H5zM15 3.5h4v4h-4z',
};

function ToolGlyph({
  name = 'trend-line',
  size = 20,
  color = 'var(--color-dark-text)', style,
}: {
  name?: 'trend-line' | 'ray' | 'extended-line' | 'arrow' | 'horizontal-line' | 'horizontal-ray' | 'vertical-line' | 'cross-line' | 'rectangle' | 'ellipse' | 'parallel-channel' | 'fib-retracement' | 'fib-extension' | 'long-position' | 'short-position' | 'forecast' | 'measure' | 'price-range' | 'date-range' | 'circle' | 'triangle' | 'polyline' | 'arc' | 'curve' | 'rotated-rectangle' | 'double-curve' | 'arrow-up' | 'arrow-down' | 'highlighter' | 'brush' | 'fib-channel' | 'fib-time-zone' | 'fib-fan' | 'gann-fan' | 'gann-box' | 'cyclic-lines' | 'time-cycles' | 'sine-line' | 'text' | 'path' | 'price-label' | 'callout' | 'flag-mark' | 'note' | 'balloon' | 'comment' | 'signpost' | 'price-note' | 'table' | 'arrow-left' | 'arrow-right' | 'disjoint-channel' | 'flat-top-bottom' | 'regression-channel' | 'pitchfork' | 'schiff-pitchfork' | 'modified-schiff-pitchfork' | 'inside-pitchfork' | 'info-line' | 'trend-angle' | 'fib-extension-two-point' | 'fib-speed-resistance-fan' | 'icon-stamp' | 'trend-fib-time' | 'fib-circles' | 'fib-speed-resistance-arcs' | 'fib-wedge' | 'fib-spiral' | 'gann-square' | 'dedekind-tessellation' | 'sonic' | 'supersonic' | 'golden-sonic' | 'golden-supersonic' | 'xabcd-pattern' | 'abcd-pattern' | 'elliott-impulse' | 'elliott-correction' | 'elliott-triangle' | 'elliott-double-combo' | 'elliott-triple-combo' | 'head-shoulders' | 'gartley' | 'bat' | 'butterfly' | 'crab' | 'shark' | 'cypher' | 'anchored-vwap' | 'fixed-range-volume-profile' | 'cursor' | 'magnet';
  /**
   * @unit px
   */
  size?: number;
  /**
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const d = P3[name];
  const line = Math.round((1.3 * 24 * 1000) / size) / 1000;
  return (
    <svg layer-name="Tool glyph" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {d ? <path d={d} /> : <path d="M4 4h16v16H4z" strokeDasharray="1.5 3.5" />}
    </svg>
  );
}

const T9 = {
  dark: { canvas: 'var(--color-dark-canvas)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', rule: 'dashed' },
};

const GROUPS = [
  ['lines', 'Lines', 'trend-line'],
  ['channels', 'Channels', 'parallel-channel'],
  ['fib', 'Fibonacci & Gann', 'fib-retracement'],
  ['shapes', 'Shapes', 'rectangle'],
  ['cycles', 'Cycles', 'sine-line'],
  ['patterns', 'Patterns', 'xabcd-pattern'],
  ['geometry', 'Geometric studies', 'dedekind-tessellation'],
  ['positions', 'Forecasting', 'long-position'],
  ['volume', 'Volume studies', 'fixed-range-volume-profile'],
  ['measure', 'Measurers', 'measure'],
  ['marks', 'Arrows & notes', 'text'],
];
const FULL = 612;

function DrawingRail({
  theme = 'dark',
  height = 820,
  held = 'lines',
  open = 'none',
  magnet = 'off',
  stay = false,
  folded = false,
  fit = 'full', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * @unit px
   */
  height?: number;
  /** The tool in hand. cursor when no drawing tool is picked. A group shows the held dot. */
  held?: 'cursor' | 'lines' | 'channels' | 'fib' | 'shapes' | 'cycles' | 'patterns' | 'geometry' | 'positions' | 'volume' | 'measure' | 'marks';
  /** The button whose flyout is open. */
  open?: 'none' | 'cursor' | 'lines' | 'channels' | 'fib' | 'shapes' | 'cycles' | 'patterns' | 'geometry' | 'positions' | 'volume' | 'measure' | 'marks' | 'magnet' | 'actions';
  magnet?: 'off' | 'weak' | 'strong';
  /** Keep tool selected is on. */
  stay?: boolean;
  /** Folded: only the tab at the chart's lower left is drawn. */
  folded?: boolean;
  /**
   * How the rail meets a short pane. full draws every button and needs about 612 of height (shorter heights cut the foot off). scroll is the app's own behaviour (.oa-rail overflow-y auto, .oa-rail__ctl sticky): the tool groups scroll under a pinned foot block (Magnet to Hide drawing tools) that has a top hairline and a 14 fade above it, so the foot never clips. auto picks scroll below 612.
   * @option full Full
   * @option scroll Scroll, foot pinned
   * @option auto Auto
   */
  fit?: 'full' | 'scroll' | 'auto';
} & { style?: React.CSSProperties }) {
  const c = T9[theme];
  const scroll = fit === 'scroll' || (fit === 'auto' && height < FULL);
  const caret = (strong) => (
    <svg layer-name="Corner caret" width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ position: 'absolute', right: 1, bottom: 1 }}>
      <path d="M3 1.5 5.5 4 3 6.5" stroke={strong ? c.text : c.text3} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const slot = (key, name, glyph, o) => {
    const on = o.on;
    const isOpen = open === key;
    const fg = on ? c.accent : isOpen ? c.text : c.text2;
    return (
      <div key={key} layer-name={name + (on ? ', on' : '')} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 32, height: 30, borderRadius: 6, background: on ? c.accentSoft : isOpen ? c.pressed : 'transparent', opacity: o.disabled ? 0.5 : 1 }}>
        {o.tool ? <ToolGlyph name={glyph} size={20} color={fg} /> : <Glyph name={glyph} size={16} color={fg} />}
        {o.dot === 'solid' ? <div layer-name="Held dot" style={{ position: 'absolute', top: 3, right: 3, width: 5, height: 5, borderRadius: 9999, background: c.accent }} /> : null}
        {o.dot === 'ring' ? <div layer-name="Weak dot" style={{ position: 'absolute', top: 3, right: 3, boxSizing: 'border-box', width: 5, height: 5, borderRadius: 9999, border: '1px solid ' + c.accent }} /> : null}
        {o.caret ? caret(isOpen) : null}
      </div>
    );
  };
  const sep = (k) => (
    <div key={k} layer-name="Separator" style={{ display: 'flex', flexShrink: 0, padding: '2px 0' }}>
      <div style={{ width: 20, height: 1, background: c.lineStrong }} />
    </div>
  );
  if (folded) {
    return (
      <div layer-name="Show drawing tools" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 26, background: c.canvas, borderTop: '1px solid ' + c.line, borderRight: '1px solid ' + c.line, borderBottom: '1px solid ' + c.line, borderRadius: '0 6px 6px 0', ...style }}>
        <Glyph name="chevrons-right" size={12} color={c.text2} />
      </div>
    );
  }
  const tools = [
    slot('cursor', 'Cursor', 'cursor', { tool: true, on: held === 'cursor', caret: true }),
    sep('s0'),
    ...GROUPS.map((g) => slot(g[0], g[1], g[2], { tool: true, on: held === g[0], dot: held === g[0] ? 'solid' : '', caret: true })),
  ];
  const foot = [
    slot('magnet', magnet === 'off' ? 'Magnet off' : magnet === 'weak' ? 'Weak magnet' : 'Strong magnet', 'magnet', { on: magnet !== 'off', dot: magnet === 'strong' ? 'solid' : magnet === 'weak' ? 'ring' : '', caret: true }),
    slot('stay', 'Keep tool selected', 'link', { on: stay }),
    sep('s1'),
    slot('actions', 'Drawing actions', 'trash', { caret: true }),
    sep('s2'),
    slot('undo', 'Undo chart change', 'undo', {}),
    slot('redo', 'Redo chart change', 'redo', { disabled: true }),
    sep('s3'),
    slot('fold', 'Hide drawing tools', 'chevrons-left', {}),
  ];
  if (scroll) {
    return (
      <div layer-name="Drawing rail, scrolling" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 42, height, overflow: 'hidden', background: c.canvas, borderRight: '1px ' + c.rule + ' ' + c.line, ...style }}>
        <div layer-name="Tools, scrolling" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, flex: 1, minHeight: 0, width: '100%', paddingTop: 4, overflow: 'hidden' }}>
          {tools}
        </div>
        <div layer-name="Foot, pinned" style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, flexShrink: 0, width: '100%', padding: '4px 0 6px', background: c.canvas, borderTop: '1px solid ' + c.line }}>
          <div layer-name="Scroll fade" style={{ position: 'absolute', left: 0, right: 0, top: -15, height: 14, background: 'linear-gradient(to bottom, transparent, ' + c.canvas + ')' }} />
          {foot}
        </div>
      </div>
    );
  }
  return (
    <div layer-name="Drawing rail" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, flexShrink: 0, width: 42, height, padding: '4px 0', background: c.canvas, borderRight: '1px ' + c.rule + ' ' + c.line, ...style }}>
      {tools}
      <div layer-name="Spacer" style={{ flex: 1, minHeight: 0 }} />
      {foot}
    </div>
  );
}

const T10 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)', rule: 'solid' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)', rule: 'solid' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)', rule: 'dashed' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

function Tabs({
  theme = 'dark',
  items = [{ label: 'Orders', count: '6' }, { label: 'Positions', count: '3' }, { label: 'Trades', count: '4' }, { label: 'GTT', count: '0' }],
  current = 0,
  size = 36,
  focusIndex = -1,
  hairline = true,
  stretch = true,
  icons, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** count is optional and drawn as a count pill; tone tints it (soft ground, tone figure), neutral as before. icon is an app icon name (Icon, CaB) drawn at 16 before the label. */
  items?: { label: string; count?: string; tone?: 'neutral' | 'profit' | 'loss' | 'buy' | 'sell' | 'warning' | 'info'; icon?: string }[];
  /** Index of the current tab. */
  current?: number;
  /** 28 for terminal bands (12px labels), 36 or 40 elsewhere, 44 for touch below 768. */
  size?: 28 | 36 | 40 | 44;
  /** Index of the tab that shows the focus ring. -1 for none. */
  focusIndex?: number;
  /** Draw the band's bottom hairline. Turn off when the parent band already has one and the tabs fill its height. */
  hairline?: boolean;
  /** Fill the parent's width so the hairline runs edge to edge. */
  stretch?: boolean;
  /** Custom tab icons, one per tab in order (16, colour them text2, text on the current tab). icons[i] wins over items[i].icon. */
  icons?: JSX.Element[];
} & { style?: React.CSSProperties }) {
  const c = T10[theme];
  const small = size === 28;
  const soft = { profit: c.profitSoft, loss: c.lossSoft, buy: c.buySoft, sell: c.sellSoft, warning: c.warningSoft, info: mix(c.info, 16) };
  return (
    <div layer-name="Tabs" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', flexShrink: 0, width: stretch ? '100%' : 'fit-content', height: size, borderBottom: hairline ? '1px ' + c.rule + ' ' + c.line : 'none', ...style }}>
      {items.map((it, i) => {
        const on = i === current;
        const tone = it.tone && it.tone !== 'neutral' ? it.tone : '';
        const custom = icons && icons[i] ? icons[i] : null;
        return (
          <div key={it.label} layer-name={on ? 'Tab, current' : 'Tab'} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', minWidth: size === 44 ? 44 : 0, justifyContent: 'center' }}>
            {custom ? custom : it.icon ? <Icon name={it.icon} size={16} color={on ? c.text : c.text2} /> : null}
            <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: small ? 12 : 14, lineHeight: small ? '16px' : '20px', fontWeight: 500, color: on ? c.text : c.text2, whiteSpace: 'nowrap' }}>{it.label}</div>
            {it.count !== undefined && it.count !== '' ? (
              <div layer-name="Count pill" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 18, minWidth: 18, padding: '0 4px', borderRadius: 9999, background: tone ? soft[tone] : c.raised, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: tone ? c[tone] : on ? c.text : c.text2 }}>{it.count}</div>
            ) : null}
            {on && <div layer-name="Current underline" style={{ position: 'absolute', left: 0, right: 0, bottom: hairline ? -1 : 0, height: 2, background: c.accent }} />}
            {i === focusIndex && <div layer-name="Focus ring" style={{ boxSizing: 'border-box', position: 'absolute', left: 4, right: 4, top: small ? 2 : 4, bottom: small ? 2 : 4, borderRadius: 6, border: '2px solid ' + c.accent }} />}
          </div>
        );
      })}
    </div>
  );
}

function DockTabs({
  theme = 'dark',
  current = 'orders',
  size = 36,
  orders = '6',
  positions = '3',
  trades = '4',
  gtt = '0', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The open book. none while the dock is collapsed to its strip. */
  current?: 'orders' | 'positions' | 'trades' | 'gtt' | 'none';
  /** 36 in the open dock header, 28 in the collapsed strip. */
  size?: 28 | 36;
  /** Rows behind each tab. Empty hides the pill. */
  orders?: string;
  positions?: string;
  trades?: string;
  /** GTT triggers, in a count pill like the other tabs (owner decision 33). The sample GTT book is empty, so 0. Empty hides the pill. */
  gtt?: string;
} & { style?: React.CSSProperties }) {
  const ids = ['orders', 'positions', 'trades', 'gtt'];
  const items = [
    { label: 'Orders', count: orders },
    { label: 'Positions', count: positions },
    { label: 'Trades', count: trades },
    { label: 'GTT', count: gtt },
  ];
  return (
    <div layer-name="Dock tabs" style={{ display: 'flex', flexShrink: 0, height: size, ...style }}>
      <Tabs theme={theme} items={items} current={ids.indexOf(current)} size={size} hairline={false} stretch={false} />
    </div>
  );
}

const T11 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)' },
};
const mix2 = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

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
  const c = T11[theme];
  const onCanvas = ground === 'canvas';
  const strong = { neutral: c.text2, accent: c.accent, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell, warning: c.warning, info: c.info }[tone];
  const neutralSoft = onCanvas ? c.surface : c.raised;
  const soft = { neutral: neutralSoft, accent: c.accentSoft, profit: c.profitSoft, loss: c.lossSoft, buy: c.buySoft, sell: c.sellSoft, warning: c.warningSoft, info: mix2(c.info, 16) }[tone];
  const onSolid = tone === 'neutral' ? c.onInk : tone === 'accent' ? c.onAccent : c.onFill;
  const bg = variant === 'soft' ? soft : variant === 'solid' ? (tone === 'neutral' ? c.ink : strong) : 'transparent';
  const fg = variant === 'solid' ? onSolid : strong;
  const canvasLine = variant === 'soft' && tone === 'neutral' && onCanvas;
  const border = variant === 'outline' || canvasLine ? '1px solid ' + (tone === 'neutral' ? c.line : mix2(strong, 40)) : '1px solid transparent';
  return (
    <div layer-name="Tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 20, padding: '0 6px', borderRadius: 4, background: bg, border, color: fg, fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{label}</div>
  );
}

const T12 = {
  dark: { ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)' },
  light: { ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)' },
  analyzer: { ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)' },
};

function ModePlate({
  theme = 'dark',
  mode = 'live',
  size = 24,
  long = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** live: solid ink plate. analyze: dashed accent outline on accentSoft. */
  mode?: 'live' | 'analyze';
  /** 24 in the top bar, 20 in terminal toolbars. */
  size?: 24 | 20;
  /**
   * The long label, "Live Mode" or "Analyze Mode". AccountControls.tsx shows it from 1800px wide in the
   * terminal toolbar (min-[1800px]) and from 1536px (2xl) in the app navbar; below that the plate reads
   * "Live" or "Analyze".
   */
  long?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T12[theme];
  const draft = mode === 'analyze';
  const word = draft ? 'Analyze' : 'Live';
  return (
    <div layer-name="Mode plate" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: size, padding: size === 20 ? '0 6px' : '0 8px', borderRadius: 4, background: draft ? c.accentSoft : c.ink, border: draft ? '1px dashed ' + c.accent : '1px solid ' + c.ink, color: draft ? c.accent : c.onInk, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap', ...style }}>{long ? word + ' Mode' : word}</div>
  );
}

const T13 = {
  dark: { raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)' },
  light: { raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)' },
};

function IconButton({
  theme = 'dark',
  size = 28,
  state = 'default',
  glyphName = 'indicators',
  iconName = '',
  icon, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  size?: 24 | 28 | 32 | 36 | 44;
  /** on: a toggle that is on (accent). active: a pressed toolbar toggle or open menu trigger (neutral). */
  state?: 'default' | 'hover' | 'pressed' | 'focus' | 'disabled' | 'on' | 'active';
  /** Chart engine glyph id (Glyph, Ca6). */
  glyphName?: string;
  /** App icon name (Icon, CaB). Wins over glyphName when set. */
  iconName?: string;
  /** Custom glyph. Wins over both names. */
  icon?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T13[theme];
  const bg = state === 'on' ? c.accentSoft : state === 'pressed' || state === 'active' ? c.pressed : state === 'hover' ? c.raised : 'transparent';
  const fg = state === 'on' ? c.accent : state === 'default' || state === 'disabled' || state === 'focus' ? c.text2 : c.text;
  const g = size === 44 ? 20 : 16;
  return (
    <div
      layer-name="Icon button"
      style={{
        boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        width: size, height: size, borderRadius: 6, background: bg, color: fg,
        opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style,
      }}
    >
      {icon ? icon : iconName ? <Icon name={iconName} size={g} color={fg} /> : <Glyph name={glyphName} size={g} color={fg} />}
    </div>
  );
}

const T14 = {
  dark: { ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)' },
  light: { ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)' },
  analyzer: { ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)' },
};

function Avatar({
  theme = 'dark',
  initial = 'R',
  size = 28, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  initial?: string;
  /** 28 in the top bar and terminal toolbar. */
  size?: 24 | 28 | 32 | 40;
} & { style?: React.CSSProperties }) {
  const c = T14[theme];
  const big = size >= 40;
  const mid = size >= 32;
  return (
    <div layer-name="Avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: size, height: size, borderRadius: 9999, background: c.ink, color: c.onInk, fontFamily: 'var(--font-sans)', fontSize: big ? 16 : mid ? 14 : 12, lineHeight: big ? '24px' : mid ? '20px' : '16px', fontWeight: 600, textTransform: 'uppercase', ...style }}>{initial.slice(0, 1)}</div>
  );
}

function Spinner({
  size = 16,
  color = 'var(--color-dark-text-2)', style,
}: {
  /**
   * @unit px
   */
  size?: number;
  /**
   * Full token, e.g. c.text2. Takes the colour of the icon it replaces.
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const line = Math.round((1.3 * 16 * 1000) / size) / 1000;
  return (
    <svg layer-name="Spinner" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" style={{ flexShrink: 0, ...style }}>
      <g opacity="0.25">
        <circle cx="8" cy="8" r="6" />
      </g>
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}

const T15 = {
  dark: { text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)' },
  light: { text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)' },
  analyzer: { text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)' },
};

function AccountControls({
  theme = 'dark',
  variant = 'navbar',
  broker = 'zerodha',
  initial = 'T',
  showBroker = true,
  showPlate = true,
  showSwitches = true,
  switching = false,
  menuOpen = false,
  longPlate = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** navbar: 32 controls in the app top bar. toolbar: 28 controls at the end of the chart terminal band. touch: 44 targets for phones. */
  variant?: 'navbar' | 'toolbar' | 'touch';
  /** Broker id exactly as stored. */
  broker?: string;
  /** The logged-in user's initial. Boards use the sample user trader: T. */
  initial?: string;
  /** The broker badge is hidden below 1024 in the app. */
  showBroker?: boolean;
  showPlate?: boolean;
  /** Mode switch and theme toggle. */
  showSwitches?: boolean;
  /** Mode request in flight: spinner in place of the mode switch icon, button disabled. */
  switching?: boolean;
  /** Profile menu is open: accent ring on the avatar. */
  menuOpen?: boolean;
  /**
   * The mode badge reads "Live Mode" or "Analyze Mode". AccountControls.tsx: toolbar variant at 1800px
   * and wider (min-[1800px]), navbar variant at 1536px and wider (2xl). Screens drawn at those widths pass it.
   */
  longPlate?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T15[theme];
  const draft = theme === 'analyzer';
  const size = variant === 'toolbar' ? 28 : variant === 'touch' ? 44 : 32;
  const touch = variant === 'touch';
  return (
    <div layer-name="Account controls" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap: touch ? 0 : 4, ...style }}>
      {(showBroker || showPlate) && (
        <div layer-name="Badges" style={{ display: 'flex', alignItems: 'center', gap: 8, paddingRight: touch ? 4 : 4 }}>
          {showBroker && <Tag theme={theme} label={broker} variant="outline" mono />}
          {showPlate && <ModePlate theme={theme} mode={draft ? 'analyze' : 'live'} size={variant === 'toolbar' ? 20 : 24} long={longPlate} />}
        </div>
      )}
      {showSwitches && (
        <IconButton
          theme={theme}
          size={size}
          state={switching ? 'disabled' : 'default'}
          iconName={draft ? 'chart-column' : 'zap'}
          icon={switching ? <Spinner size={16} color={c.text2} /> : undefined}
        />
      )}
      {showSwitches && <IconButton theme={theme} size={size} state={draft ? 'disabled' : 'default'} iconName={theme === 'light' ? 'sun' : 'moon'} />}
      <div layer-name="Profile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: touch ? 44 : size, height: touch ? 44 : size }}>
        <div layer-name="Avatar ring" style={{ display: 'flex', borderRadius: 9999, outline: menuOpen ? '2px solid ' + c.accent : 'none', outlineOffset: 2 }}>
          <Avatar theme={theme} initial={initial} size={28} />
        </div>
      </div>
    </div>
  );
}

const T16 = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', rule: 'dashed' },
};
const mix3 = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

function PanelShell({
  theme = 'dark',
  title = 'Data window',
  label = 'Pane 1 · RELIANCE',
  width = 340,
  height = 640,
  grip = 'rest',
  header,
  actions,
  children, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Shown when no header slot is given. */
  title?: string;
  /** Quiet text after the title, e.g. the pane label. '' hides. */
  label?: string;
  /**
   * @unit px
   */
  width?: number;
  /**
   * @unit px
   */
  height?: number;
  /**
   * The resize handle on the inner edge, as panelShell.tsx draws it: a 4px strip down the whole left edge.
   * rest: invisible (screens use this). hover: accent at 40%. focus: accent at 60% (keyboard focus).
   * drag: accent at 60% while dragged. Show hover, focus and drag only on specimen sheets.
   */
  grip?: 'rest' | 'hover' | 'focus' | 'drag' | 'none';
  /** Replaces the whole inside of the 40px band. */
  header?: JSX.Element;
  /** Controls at the right end of the default title header. */
  actions?: JSX.Element;
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T16[theme];
  return (
    <div layer-name="Panel shell" style={{ position: 'relative', boxSizing: 'border-box', flexShrink: 0, width, height, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: c.surface, borderLeft: '1px ' + c.rule + ' ' + c.line, color: c.text, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', ...style }}>
      <div layer-name="Panel header" style={{ boxSizing: 'border-box', flexShrink: 0, height: 40, display: 'flex', alignItems: 'center', gap: 4, padding: '0 8px', background: c.canvas, borderBottom: '1px ' + c.rule + ' ' + c.line }}>
        {header ? header : (
          <>
            <div layer-name="Panel title row" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'baseline', gap: 8, padding: '0 4px' }}>
              <div layer-name="Panel title" style={{ flexShrink: 0, fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{title}</div>
              {label ? <div layer-name="Pane label" style={{ flex: 1, minWidth: 0, fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div> : null}
            </div>
            {actions}
          </>
        )}
      </div>
      <div layer-name="Panel content" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {children ? children : <div layer-name="Panel body" style={{ padding: '12px', fontSize: 12, lineHeight: '16px', color: c.text3 }}>Load a chart in this pane to read its values here.</div>}
      </div>
      {grip === 'hover' || grip === 'focus' ? <div layer-name={grip === 'hover' ? 'Resize grip, hover' : 'Resize grip, focus'} style={{ position: 'absolute', left: 0, top: 0, width: 4, height, background: mix3(c.accent, grip === 'hover' ? 40 : 60) }} /> : null}
      {grip === 'drag' ? <div layer-name="Resize grip, dragging" style={{ position: 'absolute', left: 0, top: 0, width: 4, height, background: mix3(c.accent, 60) }} /> : null}
    </div>
  );
}

const T17 = {
  dark: { raised: 'var(--color-dark-raised)', text2: 'var(--color-dark-text-2)' },
  light: { raised: 'var(--color-light-raised)', text2: 'var(--color-light-text-2)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', text2: 'var(--color-analyzer-text-2)' },
};

function CountPill({
  theme = 'dark',
  count = '3', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  count?: string;
} & { style?: React.CSSProperties }) {
  const c = T17[theme];
  return (
    <div layer-name="Count pill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 18, minWidth: 18, padding: '0 5px', borderRadius: 9999, background: c.raised, color: c.text2, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{count}</div>
  );
}

const T18 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)' },
};

const PX2 = { 28: 8, 32: 10, 36: 12, 44: 12 };

function Input({
  theme = 'dark',
  kind = 'text',
  size = 32,
  state = 'default',
  value = '',
  placeholder = 'Enter value',
  prefix = '',
  suffix = '',
  stepper = false,
  mono = false,
  onCanvas = false,
  message = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** number is mono and right-aligned. search carries the search glyph. */
  kind?: 'text' | 'number' | 'search';
  size?: 28 | 32 | 36 | 44;
  state?: 'default' | 'focus' | 'error' | 'disabled';
  /** Empty shows the placeholder. */
  value?: string;
  placeholder?: string;
  /** Unit before the value, e.g. the rupee sign. */
  prefix?: string;
  /** Unit after the value, e.g. %, lots. */
  suffix?: string;
  /** Number only. Stacked carets up to 36, minus and plus targets at 44. */
  stepper?: boolean;
  /** Mono text for a text input that holds a code or symbol. */
  mono?: boolean;
  /** Set when the input sits on the canvas ground (toolbar bands): fills with surface. */
  onCanvas?: boolean;
  /** Shown under the box in the error state. */
  message?: string;
} & { style?: React.CSSProperties }) {
  const c = T18[theme];
  const num = kind === 'number';
  const small = size === 28;
  const focus = state === 'focus';
  const error = state === 'error';
  const side = num && stepper && size === 44;
  const stack = num && stepper && size !== 44;
  const px = PX2[size] - 1;
  const fs = small ? 12 : 14;
  const lh = small ? '16px' : '20px';
  const family = num || mono ? 'var(--font-mono)' : 'var(--font-sans)';
  const unit = (t, name) => (
    <div layer-name={name} style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: fs, lineHeight: lh, color: c.text3, whiteSpace: 'nowrap' }}>{t}</div>
  );
  const caret = <div layer-name="Caret" style={{ flexShrink: 0, width: 1, height: fs + 4, background: c.text }} />;
  const sideBtn = (name, edge) => (
    <div layer-name={name === 'minus' ? 'Step down' : 'Step up'} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 44, alignSelf: 'stretch', borderLeft: edge === 'left' ? '1px solid ' + c.line : 'none', borderRight: edge === 'right' ? '1px solid ' + c.line : 'none' }}>
      <Glyph name={name} size={16} color={c.text2} />
    </div>
  );
  return (
    <div layer-name="Input" style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', minWidth: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Input box"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: size,
          padding: '0 ' + (stack || side ? 0 : px) + 'px 0 ' + (side ? 0 : px) + 'px',
          background: onCanvas ? c.surface : c.raised, border: '1px solid ' + (error ? c.loss : focus ? c.accent : c.edge), borderRadius: 6,
          outline: focus ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        {side && sideBtn('minus', 'right')}
        {kind === 'search' && <Glyph name="search" size={16} color={c.text3} />}
        {prefix !== '' && unit(prefix, 'Prefix')}
        <div layer-name="Value row" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 1, justifyContent: side ? 'center' : num ? 'flex-end' : 'flex-start' }}>
          {focus && value === '' && caret}
          <div layer-name="Value" style={{ minWidth: 0, fontFamily: family, fontSize: fs, lineHeight: lh, fontWeight: 400, color: value === '' ? c.text3 : c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value === '' ? placeholder : value}</div>
          {focus && value !== '' && caret}
        </div>
        {suffix !== '' && unit(suffix, 'Suffix')}
        {stack && (
          <div layer-name="Stepper" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: size >= 36 ? 24 : 20, alignSelf: 'stretch', borderLeft: '1px solid ' + c.line }}>
            <div layer-name="Step up" style={{ boxSizing: 'border-box', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid ' + c.line }}>
              <Glyph name="chevron-up" size={12} color={c.text2} />
            </div>
            <div layer-name="Step down" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Glyph name="chevron-down" size={12} color={c.text2} />
            </div>
          </div>
        )}
        {side && sideBtn('plus', 'left')}
      </div>
      {error && message !== '' && (
        <div layer-name="Error message" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.loss }}>{message}</div>
      )}
    </div>
  );
}

const T19 = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)' },
};
const mix4 = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

function Segmented({
  theme = 'dark',
  options = ['MIS', 'CNC', 'NRML'],
  selected = 0,
  mono = true,
  size = 28,
  state = 'default',
  stretch = false,
  onCanvas = false,
  ground = 'surface',
  tone = 'neutral', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  options?: string[];
  /** Index of the selected option. */
  selected?: number;
  /** Mono labels, for codes such as MIS, CNC, NRML. Off for words. */
  mono?: boolean;
  size?: 24 | 28 | 32 | 36 | 44;
  state?: 'default' | 'focus' | 'disabled';
  /** Fill the parent's width with equal segments. */
  stretch?: boolean;
  /** Set on the canvas ground (toolbar bands): track surface, selected segment raised. Same as ground="canvas". */
  onCanvas?: boolean;
  /**
   * The ground the control sits on. surface: raised track, selected segment surface (the spec default).
   * canvas: surface track, selected raised. overlay (dialogs, sheets, popovers): the selected segment is always lighter
   * than its track. In Live dark and Analyzer the track drops to surface and the selected segment lifts to pressed
   * with a lineStrong edge; Live light keeps the white segment on the raised track, which already lifts on a white overlay.
   */
  ground?: 'surface' | 'canvas' | 'overlay';
  /**
   * Side tints, for choices that are a side (sides may carry colour). buy or sell tints the selected segment
   * (soft ground, side text, side edge at 40%). sides reads the first option as buy and the second as sell,
   * so B / S follows selected.
   * @option neutral Neutral
   * @option buy Buy
   * @option sell Sell
   * @option sides Buy / sell
   */
  tone?: 'neutral' | 'buy' | 'sell' | 'sides';
} & { style?: React.CSSProperties }) {
  const c = T19[theme];
  const big = size >= 36;
  const g = onCanvas ? 'canvas' : ground;
  const deep = g === 'overlay' && theme !== 'light';
  const track = g === 'canvas' ? c.surface : deep ? c.surface : c.raised;
  const lifted = g === 'canvas' ? c.raised : deep ? c.pressed : c.surface;
  const edge = deep ? c.lineStrong : c.line;
  // The side the selected segment takes, if any.
  const sideOf = (i) => (tone === 'buy' ? 'buy' : tone === 'sell' ? 'sell' : tone === 'sides' ? (i === 0 ? 'buy' : i === 1 ? 'sell' : '') : '');
  return (
    <div
      layer-name="Segmented"
      style={{
        boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', flexShrink: 0, width: stretch ? '100%' : 'fit-content', height: size, padding: 2,
        background: track, borderRadius: 6, opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style,
      }}
    >
      {options.map((o, i) => {
        const on = i === selected;
        const side = on ? sideOf(i) : '';
        const sideColor = side === 'buy' ? c.buy : side === 'sell' ? c.sell : '';
        const sideSoft = side === 'buy' ? c.buySoft : side === 'sell' ? c.sellSoft : '';
        return (
          <div
            key={o}
            layer-name={on ? (side ? 'Segment, selected, ' + side : 'Segment, selected') : 'Segment'}
            style={{
              boxSizing: 'border-box', flex: stretch ? 1 : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 ' + (size >= 32 ? 11 : 7) + 'px', borderRadius: 4,
              background: on ? (side ? sideSoft : lifted) : 'transparent', border: '1px solid ' + (on ? (side ? mix4(sideColor, 40) : edge) : 'transparent'),
              fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: big ? 14 : 12, lineHeight: big ? '20px' : '16px', fontWeight: 500, color: on ? (side ? sideColor : c.text) : c.text2, whiteSpace: 'nowrap',
            }}
          >
            {o}
          </div>
        );
      })}
    </div>
  );
}

const T20 = {
  dark: { raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)' },
  light: { raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)' },
};

function Skeleton({
  theme = 'dark',
  width = '100%',
  height = 12,
  on = 'surface',
  round = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Any CSS width: '100%', '64px', '40%'. */
  width?: string;
  /**
   * @unit px
   */
  height?: number;
  /** The ground it sits on. On raised or overlay grounds the block steps up to pressed. */
  on?: 'surface' | 'raised';
  /** Full radius, for avatars and dots. */
  round?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T20[theme];
  return <div layer-name="Skeleton" style={{ flexShrink: 0, width, height, borderRadius: round ? 9999 : 4, background: on === 'raised' ? c.pressed : c.raised, ...style }} />;
}

const T21 = {
  dark: { line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', rule: 'solid' },
  light: { line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', rule: 'solid' },
  analyzer: { line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', rule: 'dashed' },
};

function QuoteHeader({
  theme = 'dark',
  symbol = 'RELIANCE',
  exchange = 'NSE',
  last = '1,543.25',
  change = '+16.85',
  changePct = '+1.10%',
  bid = '1,543.20',
  bidQty = '1,250',
  ask = '1,543.30',
  askQty = '980',
  loading = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  symbol?: string;
  exchange?: string;
  /** Last traded price. '--' when missing. */
  last?: string;
  /** Signed change. A leading minus turns the change line to loss. */
  change?: string;
  /** Signed percent change. '' hides it. */
  changePct?: string;
  bid?: string;
  /** '' hides the size. */
  bidQty?: string;
  ask?: string;
  askQty?: string;
  /** Skeleton blocks while the first quote is on its way. */
  loading?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T21[theme];
  const tone = change === '--' || change === '' ? c.text3 : change.charAt(0) === '-' ? c.loss : c.profit;
  const hair = '1px ' + c.rule + ' ' + c.line;
  const micro = { flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const delta = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: tone, whiteSpace: 'nowrap' };
  const cell = (label, price, qty, color, name, first) => (
    <div layer-name={name} style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 36, padding: '0 12px', borderLeft: first ? 'none' : hair }}>
      <div style={micro}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
        <div layer-name="Price" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color, whiteSpace: 'nowrap' }}>{price}</div>
        {qty !== '' && <div layer-name="Size" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{'x ' + qty}</div>}
      </div>
    </div>
  );
  return (
    <div layer-name="Quote header" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, border: hair, borderRadius: 6, overflow: 'hidden', ...style }}>
      {loading ? (
        <div layer-name="Loading" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, height: 101, boxSizing: 'border-box', justifyContent: 'center' }}>
          <Skeleton theme={theme} width="96px" height={16} on="raised" />
          <Skeleton theme={theme} width="128px" height={24} on="raised" />
        </div>
      ) : (
        <div layer-name="Quote" style={{ display: 'flex', flexDirection: 'column' }}>
          <div layer-name="Last row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, height: 64, padding: '0 12px' }}>
            <div layer-name="Instrument" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <div layer-name="Symbol" style={{ fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{symbol}</div>
              <Tag theme={theme} label={exchange} />
            </div>
            <div layer-name="Last" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
              <div layer-name="Last price" style={{ fontFamily: 'var(--font-mono)', fontSize: 24, lineHeight: '32px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap' }}>{last}</div>
              <div layer-name="Change" style={{ display: 'flex', gap: 8 }}>
                <div layer-name="Change value" style={delta}>{change}</div>
                {changePct !== '' && <div layer-name="Change percent" style={delta}>{changePct}</div>}
              </div>
            </div>
          </div>
          <div layer-name="Bid and ask" style={{ display: 'flex', borderTop: hair }}>
            {cell('Bid', bid, bidQty, c.buy, 'Bid', true)}
            {cell('Ask', ask, askQty, c.sell, 'Ask', false)}
          </div>
        </div>
      )}
    </div>
  );
}

const T22 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', rule: 'solid' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', rule: 'solid' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', rule: 'dashed' },
};

const BIDS = [
  { price: '1,543.20', qty: 1250, orders: 14 },
  { price: '1,543.15', qty: 2840, orders: 22 },
  { price: '1,543.10', qty: 1975, orders: 17 },
  { price: '1,543.05', qty: 3410, orders: 31 },
  { price: '1,543.00', qty: 5620, orders: 46 },
];
const ASKS = [
  { price: '1,543.30', qty: 980, orders: 9 },
  { price: '1,543.35', qty: 2115, orders: 19 },
  { price: '1,543.40', qty: 3260, orders: 27 },
  { price: '1,543.45', qty: 1840, orders: 15 },
  { price: '1,543.50', qty: 4725, orders: 38 },
];

function group(n) {
  const s = String(n);
  if (s.length <= 3) return s;
  const head = s.slice(0, s.length - 3);
  const tail = s.slice(s.length - 3);
  const parts = [];
  let h = head;
  while (h.length > 2) { parts.unshift(h.slice(h.length - 2)); h = h.slice(0, h.length - 2); }
  if (h.length) parts.unshift(h);
  return parts.join(',') + ',' + tail;
}

function MarketDepth({
  theme = 'dark',
  expanded = true,
  toggle = true,
  orders = false,
  empty = false,
  touch = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Open shows the ladder, closed shows only the toggle row. */
  expanded?: boolean;
  /** The "Show / Hide Market Depth" row. Turn off to use the ladder alone. */
  toggle?: boolean;
  /** Adds the order count columns at the outer edges, for feeds that carry them. The order ticket does not show them. */
  orders?: boolean;
  /** "No depth data available". */
  empty?: boolean;
  /** 44px toggle row for phones. */
  touch?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T22[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const max = Math.max(...BIDS.map((l) => l.qty), ...ASKS.map((l) => l.qty), 1);
  const sum = (list) => list.reduce((a, l) => a + l.qty, 0);
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const num = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  // Each half is [orders][quantity column][price] for bids, mirrored for asks. The quantity bar belongs to the
  // quantity column only: it sits in the column's own track, anchored at the price side and growing outward from
  // the centre, so it never sits under the price and no digit is split across two grounds.
  // Flat soft fill: the app's gradient is not used (no gradients).
  const half = (level, side) => {
    const bid = side === 'bid';
    const pct = Math.round((level.qty / max) * 100);
    const ord = <div layer-name="Orders" style={{ ...num, width: 24, flexShrink: 0, color: c.text3, textAlign: bid ? 'left' : 'right' }}>{String(level.orders)}</div>;
    const qty = <div layer-name="Quantity" style={{ ...num, width: 44, flexShrink: 0, color: c.text2, textAlign: bid ? 'left' : 'right' }}>{group(level.qty)}</div>;
    const price = <div layer-name="Price" style={{ ...num, flexShrink: 0, fontWeight: 500, color: bid ? c.buy : c.sell }}>{level.price}</div>;
    const track = (
      <div layer-name="Quantity bar track" style={{ flex: 1, minWidth: 0, height: 16, display: 'flex', justifyContent: bid ? 'flex-end' : 'flex-start' }}>
        <div layer-name="Quantity bar" style={{ height: 16, width: pct + '%', background: bid ? c.buySoft : c.sellSoft }} />
      </div>
    );
    const column = (
      <div layer-name="Quantity column" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
        {bid ? qty : track}
        {bid ? track : qty}
      </div>
    );
    return (
      <div layer-name={bid ? 'Bid level' : 'Ask level'} style={{ position: 'relative', boxSizing: 'border-box', flex: 1, minWidth: 0, height: 24, borderLeft: bid ? 'none' : hair }}>
        <div layer-name="Figures" style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8, height: 24, padding: '0 8px' }}>
          {bid && orders && ord}
          {bid ? column : price}
          {bid ? price : column}
          {!bid && orders && ord}
        </div>
      </div>
    );
  };
  const head = (label, side) => {
    const bid = side === 'bid';
    return (
      <div layer-name={label} style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: bid ? 'flex-end' : 'flex-start', height: 24, padding: '0 8px', borderLeft: bid ? 'none' : hair }}>
        <div style={micro}>{label}</div>
      </div>
    );
  };
  const total = (list, side) => {
    const bid = side === 'bid';
    const fig = <div layer-name="Total quantity" style={{ ...num, fontWeight: 500, color: bid ? c.buy : c.sell }}>{group(sum(list))}</div>;
    const word = <div layer-name="Total label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>Total</div>;
    return (
      <div layer-name={bid ? 'Bid total' : 'Ask total'} style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 24, padding: '0 8px', borderLeft: bid ? 'none' : hair }}>
        {bid ? fig : word}
        {bid ? word : fig}
      </div>
    );
  };
  return (
    <div layer-name="Market depth" style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', minWidth: 0, ...style }}>
      {toggle && (
        <div layer-name="Depth toggle" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: touch ? 44 : 28, padding: touch ? '0 12px' : '0 8px', borderRadius: 6, background: c.raised }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: touch ? 14 : 12, lineHeight: touch ? '20px' : '16px', fontWeight: 500, color: c.text2 }}>{expanded ? 'Hide Market Depth' : 'Show Market Depth'}</div>
          <Glyph name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color={c.text2} />
        </div>
      )}
      {expanded && empty && (
        <div layer-name="No depth" style={{ padding: '16px 0', textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>No depth data available</div>
      )}
      {expanded && !empty && (
        <div layer-name="Depth ladder" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', border: hair, borderRadius: 6, overflow: 'hidden' }}>
          <div layer-name="Ladder header" style={{ display: 'flex', borderBottom: hair }}>
            {head('Bids', 'bid')}
            {head('Asks', 'ask')}
          </div>
          {BIDS.map((b, i) => (
            <div key={i} layer-name="Level" style={{ display: 'flex', borderTop: i === 0 ? 'none' : '1px solid ' + c.grid, boxSizing: 'border-box' }}>
              {half(b, 'bid')}
              {half(ASKS[i], 'ask')}
            </div>
          ))}
          <div layer-name="Totals" style={{ display: 'flex', borderTop: hair, background: c.raised }}>
            {total(BIDS, 'bid')}
            {total(ASKS, 'ask')}
          </div>
        </div>
      )}
    </div>
  );
}

const T23 = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', onFill: 'var(--color-dark-on-fill)', sellSoft: 'var(--color-dark-sell-soft)', rule: 'solid', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', onFill: 'var(--color-light-on-fill)', sellSoft: 'var(--color-light-sell-soft)', rule: 'solid', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', scrim: 'rgba(15, 15, 15, 0.5)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', onFill: 'var(--color-analyzer-on-fill)', sellSoft: 'var(--color-analyzer-sell-soft)', rule: 'dashed', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', scrim: 'rgba(0, 12, 18, 0.62)' },
};

const FAVS = ['1m', '5m', '15m', '1h', 'D'];

// Drawing rail groups and their default glyphs (DrawingRail Ca3V).
const GROUPS2 = [
  ['lines', 'Lines', 'trend-line'],
  ['channels', 'Channels', 'parallel-channel'],
  ['fib', 'Fibonacci & Gann', 'fib-retracement'],
  ['shapes', 'Shapes', 'rectangle'],
  ['cycles', 'Cycles', 'sine-line'],
  ['patterns', 'Patterns', 'xabcd-pattern'],
  ['geometry', 'Geometric studies', 'dedekind-tessellation'],
  ['positions', 'Forecasting', 'long-position'],
  ['volume', 'Volume studies', 'fixed-range-volume-profile'],
  ['measure', 'Measurers', 'measure'],
  ['marks', 'Arrows & notes', 'text'],
];

// Right rail panels (RightRail Ca3Y).
const PANELS = [
  ['watchlist', 'Watchlist', 'glyph', 'watchlist'],
  ['options', 'Option chain', 'icon', 'table-2'],
  ['objects', 'Objects', 'icon', 'shapes'],
  ['alerts', 'Alerts', 'glyph', 'bell'],
  ['data', 'Data window', 'glyph', 'crosshair'],
  ['scripts', 'Scripts', 'icon', 'file-code'],
  ['backtest', 'Backtest', 'icon', 'flask-conical'],
  ['strategies', 'Strategies', 'glyph', 'trading'],
  ['agent', 'Agent', 'icon', 'bot'],
];

// Watchlist "Core", spec section 7: symbol, exchange, Last, Chg%.
const WATCH = [
  ['NIFTY', 'NSE_INDEX', '26,012.45', '+0.58%'],
  ['BANKNIFTY', 'NSE_INDEX', '58,286.90', '-0.36%'],
  ['RELIANCE', 'NSE', '1,543.25', '+1.10%'],
  ['HDFCBANK', 'NSE', '987.60', '-0.52%'],
  ['INFY', 'NSE', '1,612.30', '+0.92%'],
  ['TCS', 'NSE', '3,198.45', '+0.70%'],
  ['SBIN', 'NSE', '872.85', '+1.08%'],
  ['ICICIBANK', 'NSE', '1,384.20', '-0.26%'],
  ['ITC', 'NSE', '408.15', '-0.29%'],
  ['TATAMOTORS', 'NSE', '742.60', '+1.62%'],
  ['NIFTY29DEC26FUT', 'NFO', '26,081.00', '+0.59%'],
  ['NIFTY29DEC2626000CE', 'NFO', '184.35', '+29.60%'],
  ['NIFTY29DEC2626000PE', 'NFO', '141.20', '-21.53%'],
  ['GOLDM05JAN27FUT', 'MCX', '1,28,412.00', '+0.15%'],
  ['USDINR29DEC26FUT', 'CDS', '89.9175', '-0.05%'],
];

// Positions, spec section 7. P&L figures are bare: the currency sits in its own quiet slot.
const POSITIONS = [
  { symbol: 'RELIANCE', exch: 'NSE', product: 'MIS', qty: '+250', avg: '1,531.40', ltp: '1,543.25', pnl: '+2,962.50' },
  { symbol: 'NIFTY29DEC2626000CE', exch: 'NFO', product: 'NRML', qty: '+150', avg: '164.70', ltp: '184.35', pnl: '+2,947.50' },
  { symbol: 'SBIN', exch: 'NSE', product: 'MIS', qty: '-400', avg: '870.10', ltp: '872.85', pnl: '-1,100.00' },
];

// Portrait dock columns: fixed widths that sum to 760 (768 less 4 each side).
// Symbol 176 holds NIFTY29DEC2626000CE in mono 14 (160) with the 8px cell insets;
// Actions 80 holds the 32 Close button.
const COLS = [
  { k: 'symbol', label: 'Symbol', w: 176 },
  { k: 'exch', label: 'Exch', w: 64 },
  { k: 'product', label: 'Product', w: 80 },
  { k: 'qty', label: 'Net qty', w: 80, right: true },
  { k: 'avg', label: 'Avg', w: 88, right: true },
  { k: 'ltp', label: 'LTP', w: 88, right: true },
  { k: 'pnl', label: 'P&L', w: 104, right: true },
  { k: 'actions', label: '', w: 80, right: true },
];

// The legend reads one bar (lib/trading/legend.ts). No crosshair on touch at rest,
// so it is the latest bar: its change against the bar before, and its own volume,
// the same figures the desktop boards print for this bar.
const BAR = { open: '1,540.90', high: '1,543.70', low: '1,540.35', close: '1,543.25', volume: '58,164', change: '+0.63 (+0.04%)', ema20: '1,539.84', ema50: '1,534.12' };

function hatch(w, h) {
  let s = '';
  for (let x = -6; x < w + 6; x += 6) s += 'M' + x + ' ' + (h + 1) + 'L' + (x + 6) + ' -1';
  return s;
}

export default function TradingTablet({
  theme = 'dark',
  orientation = 'landscape',
  scenario = 'default', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * landscape: 1024 x 768, 36 targets, dock folded to its strip. portrait: 768 x 1024, 44 targets, rail folded to its tab, dock open on Positions at the height of its three rows.
   * @option landscape Landscape
   * @option portrait Portrait
   */
  orientation?: 'landscape' | 'portrait';
  /**
   * default: side panel closed. watchlist: the Watchlist as an overlay drawer from the right. order: Place order (sell RELIANCE) as a bottom sheet.
   * @option default Default
   * @option watchlist Watchlist drawer
   * @option order Place order
   */
  scenario?: 'default' | 'watchlist' | 'order';
} & { style?: React.CSSProperties }) {
  const c = T23[theme];
  const draft = theme === 'analyzer';
  const lightLook = theme === 'light';
  const land = orientation === 'landscape';
  const W = land ? 1024 : 768;
  const H = land ? 768 : 1024;
  const tapeH = draft ? 4 : 0;
  const barH = land ? 40 : 44;
  const ctl = land ? 32 : 36;
  const gap = land ? 4 : 8;
  const rowH = 44;
  // Portrait dock: top hairline 1, header 44, P&L strip 44, column header 28, three position rows.
  // It stops under the last row, so no empty band is left; the chart takes the rest.
  const dockH = land ? 36 : 1 + 44 + 44 + 28 + POSITIONS.length * rowH;
  const mainH = H - tapeH - barH - dockH;
  const railW = land ? 42 : 0;
  const chartW = W - railW - 42;
  const paneH = mainH - 28;
  const watch = scenario === 'watchlist';
  const order = scenario === 'order';
  const hair = '1px ' + c.rule + ' ' + c.line;

  const sans14 = { fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap' };
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const mono12 = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap' };
  const mono14 = { fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', whiteSpace: 'nowrap' };
  const divider = () => <div layer-name="Divider" style={{ width: 1, height: land ? 18 : 20, flexShrink: 0, background: c.lineStrong }} />;
  // Toolbar action button, icon-only at tablet widths (TerminalToolbar's vocabulary at the touch size).
  const tbBtn = (name, glyph, o) => (
    <div key={name} layer-name={name} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: o.caret ? 2 : 4, flexShrink: 0, height: ctl, minWidth: ctl, padding: o.count || o.caret ? '0 6px 0 8px' : 0, borderRadius: 6 }}>
      <Glyph name={glyph} size={16} color={c.text2} />
      {o.count ? <CountPill theme={theme} count={o.count} /> : null}
      {o.caret ? <Glyph name="chevron-down" size={12} color={c.text3} /> : null}
    </div>
  );

  // Toolbar. Fixed left (Dashboard), a middle that scrolls sideways, fixed right (account controls).
  // The middle is drawn at rest, scrolled to its start: it runs on past the edge, so the next
  // controls slide under the fade and show that the row scrolls.
  // On the canvas band the symbol button's search square is a surface fill with a 1px line in every look, and the
  // exchange tag takes Tag ground='canvas', as TerminalToolbar draws them (owner decision 20).
  const toolbar = (
    <div layer-name="Toolbar" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, width: W, height: barH, background: c.canvas, borderBottom: hair, color: c.text, fontFamily: 'var(--font-sans)' }}>
      <div layer-name="Fixed left" style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, paddingLeft: 4 }}>
        <div layer-name="Dashboard link" style={{ display: 'flex', alignItems: 'center', gap: 4, height: ctl, padding: '0 10px 0 6px', borderRadius: 6 }}>
          <Glyph name="chevron-left" size={16} color={c.text3} />
          <div layer-name="Label" style={{ ...sans14, color: c.text2 }}>Dashboard</div>
        </div>
        {divider()}
      </div>
      <div layer-name="Scrolling middle" style={{ position: 'relative', flex: 1, minWidth: 0, alignSelf: 'stretch', display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 4, overflow: 'hidden' }}>
        <div layer-name="Symbol button" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, height: ctl, padding: '0 8px 0 4px', borderRadius: 6 }}>
          <div layer-name="Search square" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: 4, background: c.surface, border: '1px solid ' + c.line }}>
            <Glyph name="search" size={16} color={c.text2} />
          </div>
          <div layer-name="Symbol" style={{ ...mono14, fontWeight: 500, color: c.text }}>RELIANCE</div>
          <Tag theme={theme} label="NSE" ground="canvas" />
        </div>
        {divider()}
        <div layer-name="Intervals" style={{ display: 'flex', alignItems: 'center', gap, flexShrink: 0 }}>
          {FAVS.map((f) => {
            const cur = f === '5m';
            return (
              <div key={f} layer-name={cur ? 'Favourite interval, current' : 'Favourite interval'} style={{ ...mono12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: ctl, height: ctl, borderRadius: 6, fontWeight: 500, background: cur ? c.pressed : 'transparent', color: cur ? c.text : c.text2 }}>{f}</div>
            );
          })}
          <div layer-name="Interval menu" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: ctl, height: ctl, borderRadius: 6 }}>
            <Glyph name="chevron-down" size={12} color={c.text3} />
          </div>
        </div>
        {divider()}
        <div layer-name="Chart type" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, flexShrink: 0, height: ctl, padding: '0 6px 0 8px', borderRadius: 6 }}>
          <Glyph name="chart-candlestick" size={16} color={c.text2} />
          <Glyph name="chevron-down" size={12} color={c.text3} />
        </div>
        {divider()}
        <div layer-name="Product and quantity" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* The product toggle as TerminalToolbar now draws it (owner decision 30): the pressed ground with the code in text, not accentSoft. */}
          <div layer-name="Product MIS, tap for CNC" style={{ ...mono12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, height: ctl, minWidth: 44, padding: '0 10px', borderRadius: 6, fontWeight: 600, letterSpacing: '0.04em', background: c.pressed, color: c.text }}>MIS</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div layer-name="Qty label" style={micro}>Qty</div>
            <div layer-name="Qty input" style={{ display: 'flex', width: 64, flexShrink: 0 }}>
              <Input theme={theme} kind="number" size={ctl} value="250" onCanvas />
            </div>
          </div>
        </div>
        {divider()}
        <div layer-name="Chart actions" style={{ display: 'flex', alignItems: 'center', gap, flexShrink: 0 }}>
          {tbBtn('Indicators', 'indicators', { count: '2' })}
          {tbBtn('Alerts', 'bell', {})}
          {tbBtn('Compare', 'compare', { caret: true })}
          {tbBtn('Replay', 'replay', {})}
        </div>
        <div layer-name="Scroll fade" style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: land ? 24 : 32, background: 'linear-gradient(to right, transparent, ' + c.canvas + ')' }} />
      </div>
      <div layer-name="Fixed right" style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, paddingRight: land ? 4 : 0 }}>
        {divider()}
        <AccountControls theme={theme} variant={land ? 'navbar' : 'touch'} showBroker={land} />
      </div>
    </div>
  );

  // Drawing rail, landscape: the desktop rail's anatomy on a 36 pitch (32 buttons, 4 apart).
  const caret = () => (
    <svg layer-name="Corner caret" width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ position: 'absolute', right: 1, bottom: 1 }}>
      <path d="M3 1.5 5.5 4 3 6.5" stroke={c.text3} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const railBtn = (key, name, glyph, o) => {
    const fg = o.on ? c.accent : c.text2;
    return (
      <div key={key} layer-name={name + (o.on ? ', on' : '')} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 32, height: 32, borderRadius: 6, background: o.on ? c.accentSoft : 'transparent', opacity: o.disabled ? 0.5 : 1 }}>
        {o.tool ? <ToolGlyph name={glyph} size={20} color={fg} /> : <Glyph name={glyph} size={16} color={fg} />}
        {o.caret ? caret() : null}
      </div>
    );
  };
  const railSep = () => <div layer-name="Separator" style={{ width: 20, height: 1, flexShrink: 0, background: c.lineStrong }} />;
  const rail = (
    <div layer-name="Drawing rail" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flexShrink: 0, width: 42, height: mainH, padding: '4px 0', background: c.canvas, borderRight: hair }}>
      {railBtn('cursor', 'Cursor', 'cursor', { tool: true, on: true, caret: true })}
      {railSep()}
      {GROUPS2.map((g) => railBtn(g[0], g[1], g[2], { tool: true, caret: true }))}
      <div layer-name="Spacer" style={{ flex: 1, minHeight: 0 }} />
      {railBtn('magnet', 'Magnet off', 'magnet', { caret: true })}
      {railBtn('stay', 'Keep tool selected', 'link', {})}
      {railSep()}
      {railBtn('actions', 'Drawing actions', 'trash', { disabled: true })}
      {railSep()}
      {railBtn('undo', 'Undo chart change', 'undo', {})}
      {railBtn('redo', 'Redo chart change', 'redo', { disabled: true })}
      {railSep()}
      {railBtn('fold', 'Hide drawing tools', 'chevrons-left', {})}
    </div>
  );

  // Right rail on the touch pitch: 32 buttons 4 apart in landscape, 36 buttons 8 apart in portrait.
  const rightRail = (
    <div layer-name="Right rail" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap, flexShrink: 0, width: 42, height: mainH, padding: '4px 0', background: c.canvas, borderLeft: hair }}>
      {PANELS.map((p) => {
        const on = watch && p[0] === 'watchlist';
        const fg = on ? c.accent : c.text2;
        return (
          <div key={p[0]} layer-name={p[1] + (on ? ', open' : '')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: ctl, height: ctl, borderRadius: 6, background: on ? c.accentSoft : 'transparent' }}>
            {p[2] === 'glyph' ? <Glyph name={p[3]} size={16} color={fg} /> : <Icon name={p[3]} size={16} color={fg} />}
          </div>
        );
      })}
    </div>
  );

  // Pane legend block with the touch quick entry (44), and the folded rail tab in portrait.
  // The tab sits on the time axis row at the pane's lower left (Trading.tsx RAIL_TAB_BOTTOM),
  // inside a 44 target whose foot is the pane's foot.
  const paneOverlay = (
    <div layer-name="Pane overlays" style={{ position: 'relative', width: chartW, height: paneH, flexShrink: 0 }}>
      <div layer-name="Legend overlay" style={{ position: 'absolute', left: 8, top: 8, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
        <PaneLegend theme={theme} open={BAR.open} high={BAR.high} low={BAR.low} close={BAR.close} volume={BAR.volume} change={BAR.change} up />
        <div layer-name="Quick entry row" style={{ display: 'flex', padding: '4px 6px 6px' }}>
          <QuickEntry theme={theme} size={44} oneClick={false} />
        </div>
        <StudyLegendRow theme={theme} name="EMA 20" source="close" value={BAR.ema20} tone="warning" />
        <StudyLegendRow theme={theme} name="EMA 50" source="close" value={BAR.ema50} tone="muted" />
      </div>
      {!land && (
        <div layer-name="Show drawing tools, 44 target" style={{ position: 'absolute', left: 0, top: paneH - 44, boxSizing: 'border-box', width: 44, height: 44, display: 'flex', alignItems: 'flex-end', paddingBottom: 1 }}>
          <DrawingRail theme={theme} folded />
        </div>
      )}
    </div>
  );

  const mainRow = (
    <div layer-name="Main row" style={{ display: 'flex', flexShrink: 0, width: W, height: mainH }}>
      {land && rail}
      <div layer-name="Chart column" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, width: chartW, height: mainH }}>
        <ChartPane theme={theme} width={chartW} height={paneH} legend="none" crosshair={false} oneClick={false} overlay={paneOverlay} />
        <ChartBottomBar theme={theme} width={chartW} />
      </div>
      {rightRail}
    </div>
  );

  // Dock. Landscape: the strip, 36 so its tabs are touch targets (DockTabs carries the GTT count pill by default).
  // Portrait: open on Positions.
  const strip = (
    <div layer-name="Dock strip" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, width: W, height: dockH, padding: '0 4px', background: c.canvas, borderTop: hair, overflow: 'hidden' }}>
      <div layer-name="Tabs slot" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, height: dockH - 1, overflow: 'hidden' }}>
        <DockTabs theme={theme} current="none" size={36} />
      </div>
      <div layer-name="Strip right" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flex: 1, minWidth: 0 }}>
        <IconButton theme={theme} size={32} glyphName="chevron-up" />
      </div>
    </div>
  );

  // GTT counts like the other tabs, zero included (owner decision 33).
  const tabs = [
    { k: 'orders', label: 'Orders', count: '6' },
    { k: 'positions', label: 'Positions', count: '3' },
    { k: 'trades', label: 'Trades', count: '4' },
    { k: 'gtt', label: 'GTT', count: '0' },
  ];
  // P&L figure as DockPnlStrip draws it: the rupee in a quiet text3 slot before the coloured,
  // signed figure, never inside it (makeFormatCurrency gives INR for this broker).
  const figure = (label, value, name) => (
    <div layer-name={name} style={{ display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
      <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{label}</div>
      <div layer-name="Amount" style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
        <div layer-name="Currency" style={{ ...mono14, fontWeight: 400, color: c.text3 }}>₹</div>
        <div layer-name="Figure" style={{ ...mono14, fontWeight: 500, color: value.charAt(0) === '-' ? c.loss : c.profit }}>{value}</div>
      </div>
    </div>
  );
  const cellBody = (r, k) => {
    if (k === 'symbol') return <div style={{ ...mono14, fontWeight: 500, color: c.text }}>{r.symbol}</div>;
    if (k === 'exch') return <div style={{ ...mono14, color: c.text2 }}>{r.exch}</div>;
    if (k === 'product') return <div style={{ ...mono14, color: c.text2 }}>{r.product}</div>;
    if (k === 'qty') return <div style={{ ...mono14, fontWeight: 500, color: r.qty.charAt(0) === '-' ? c.sell : c.buy }}>{r.qty}</div>;
    if (k === 'avg') return <div style={{ ...mono14, color: c.text }}>{r.avg}</div>;
    if (k === 'ltp') return <div style={{ ...mono14, color: c.text }}>{r.ltp}</div>;
    if (k === 'pnl') return <div style={{ ...mono14, fontWeight: 500, color: r.pnl.charAt(0) === '-' ? c.loss : c.profit }}>{r.pnl}</div>;
    return <Button theme={theme} variant="danger-outline" size={32} label="Close" />;
  };
  // Left edges share x 12 (tab labels, P&L labels, column text); right edges share x 756
  // (collapse button, Close all, row Close buttons).
  const dockOpen = (
    <div layer-name="Dock" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: W, height: dockH, background: c.surface, borderTop: hair }}>
      <div layer-name="Dock header" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', flexShrink: 0, height: 44, paddingRight: 8, background: c.canvas, borderBottom: hair }}>
        <div layer-name="Dock tabs" style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0 }}>
          {tabs.map((t) => {
            const on = t.k === 'positions';
            return (
              <div key={t.k} layer-name={on ? 'Tab, current' : 'Tab'} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px' }}>
                <div layer-name="Label" style={{ ...sans14, color: on ? c.text : c.text2 }}>{t.label}</div>
                {t.count !== '' ? (
                  <div layer-name="Count pill" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 18, minWidth: 18, padding: '0 4px', borderRadius: 9999, background: c.raised, ...mono12, color: on ? c.text : c.text2 }}>{t.count}</div>
                ) : null}
                {on && <div layer-name="Current underline" style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, background: c.accent }} />}
              </div>
            );
          })}
        </div>
        <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />
        <div layer-name="Collapse dock" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexShrink: 0, width: 44 }}>
          <IconButton theme={theme} size={36} glyphName="chevron-down" />
        </div>
      </div>
      <div layer-name="P&L strip" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0, height: 44, padding: '0 12px', borderBottom: hair }}>
        {figure('Open (3)', '+4,810.00', 'Open figure')}
        {figure('Realised', '+1,250.00', 'Realised figure')}
        <div layer-name="Live tag" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 6, height: 20, padding: '0 6px', borderRadius: 4, border: '1px solid ' + c.line }}>
          <div layer-name="Feed dot" style={{ width: 6, height: 6, borderRadius: 9999, background: c.profit, flexShrink: 0 }} />
          <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text2 }}>Live</div>
        </div>
        <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />
        <div layer-name="Flatten actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button theme={theme} variant="danger-outline" size={36} label="Cancel all" />
          <Button theme={theme} variant="danger-outline" size={36} label="Close all" />
        </div>
      </div>
      <div layer-name="Positions table" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <div layer-name="Column header" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, height: 28, padding: '0 4px', borderBottom: '1px solid ' + c.line }}>
          {COLS.map((col) => (
            <div key={col.k} layer-name={col.label || 'Actions'} style={{ boxSizing: 'border-box', display: 'flex', justifyContent: col.right ? 'flex-end' : 'flex-start', flexShrink: 0, width: col.w, padding: '0 8px' }}>
              <div style={micro}>{col.label}</div>
            </div>
          ))}
        </div>
        {POSITIONS.map((r) => {
          const on = r.symbol === 'RELIANCE';
          return (
            <div key={r.symbol} layer-name={on ? 'Row, charted symbol' : 'Row'} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, height: rowH, padding: '0 4px', background: on ? c.pressed : 'transparent', borderBottom: '1px solid ' + c.grid }}>
              {on && <div layer-name="Current rule" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: c.accent }} />}
              {COLS.map((col) => (
                <div key={col.k} layer-name={col.label || 'Actions'} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: col.right ? 'flex-end' : 'flex-start', flexShrink: 0, width: col.w, padding: '0 8px' }}>{cellBody(r, col.k)}</div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );

  // Watchlist as an overlay drawer from the right, over the chart, left of the right rail, at the
  // panel's own opening width (WatchlistPanel.tsx DEFAULT_WIDTH 392). Last 80 and Chg% 60 (the
  // source's price and percent widths plus its 6px cell gap) leave the symbol cell 227. The exchange
  // tag gives way (WatchlistPanel.tsx) unless it fits whole in the cell and keeps 12px clear of the
  // row's price; at this width every row in Core keeps its tag, the long option symbols included.
  const drawerW = 392;
  const lastW = 80;
  const pctW = 60;
  const symW = drawerW - 1 - 24 - lastW - pctW;
  const drawer = (
    <div layer-name="Watchlist drawer" style={{ position: 'absolute', left: W - 42 - drawerW, top: tapeH + barH, display: 'flex', width: drawerW, height: mainH, boxShadow: c.shadow }}>
      <PanelShell
        theme={theme}
        width={drawerW}
        height={mainH}
        grip="none"
        header={
          <>
            <div layer-name="List menu trigger" style={{ display: 'flex', alignItems: 'center', gap: 4, height: 32, padding: '0 6px 0 4px', borderRadius: 6 }}>
              <div layer-name="List name" style={{ ...sans14, color: c.text }}>Core</div>
              <Glyph name="chevron-down" size={16} color={c.text3} />
            </div>
            <div layer-name="Spacer" style={{ flex: 1 }} />
            <IconButton theme={theme} size={32} glyphName="plus" />
            <IconButton theme={theme} size={32} glyphName="more" iconName="ellipsis" />
          </>
        }
      >
        <div layer-name="Watchlist body" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <div layer-name="Column header" style={{ boxSizing: 'border-box', flexShrink: 0, height: 28, display: 'flex', alignItems: 'center', padding: '0 12px', borderBottom: '1px solid ' + c.line }}>
            <div style={{ ...micro, flex: 1, minWidth: 0 }}>Symbol</div>
            <div style={{ ...micro, width: lastW, flexShrink: 0, textAlign: 'right' }}>Last</div>
            <div style={{ ...micro, width: pctW, flexShrink: 0, textAlign: 'right' }}>Chg%</div>
          </div>
          {WATCH.map((r) => {
            const cur = r[0] === 'RELIANCE';
            const up = r[3].charAt(0) === '+';
            const need = (r[0].length + r[1].length) * 7.2 + 8 + 12;
            const tag = need <= symW && need + 12 <= symW + lastW - r[2].length * 7.2;
            return (
              <div key={r[0]} layer-name={'Row ' + r[0] + (cur ? ', current' : '')} style={{ position: 'relative', boxSizing: 'border-box', flexShrink: 0, height: 36, display: 'flex', alignItems: 'center', padding: '0 12px', background: cur ? c.pressed : 'transparent', borderBottom: '1px solid ' + c.grid }}>
                {cur ? <div layer-name="Current rule" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: c.accent }} /> : null}
                <div layer-name="Symbol cell" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}>
                  <div layer-name="Symbol" style={{ ...mono12, fontWeight: 500, color: c.text }}>{r[0]}</div>
                  {tag ? <Tag theme={theme} label={r[1]} /> : null}
                </div>
                <div layer-name="Last" style={{ ...mono12, boxSizing: 'border-box', width: lastW, flexShrink: 0, textAlign: 'right', fontWeight: 500, color: c.text }}>{r[2]}</div>
                <div layer-name="Chg%" style={{ ...mono12, boxSizing: 'border-box', width: pctW, flexShrink: 0, textAlign: 'right', color: up ? c.profit : c.loss }}>{r[3]}</div>
              </div>
            );
          })}
        </div>
      </PanelShell>
    </div>
  );

  // Place order as a bottom sheet: the dialog's fields, 44 controls, two columns.
  // The form is a two-lane grid: what you type on the left (Quantity, Price), the codes you
  // pick on the right (Exchange, Product), Action and Price Type across both.
  // It follows the merged phone ticket (owner decisions 25 and 28): the source title 'Place Order -' with the side
  // word in its colour, Quantity a plain number input with its unit word (no minus and plus), the LIMIT price
  // prefilled with the LTP rounded to the tick, the quiet ₹ before the price, an outline Cancel beside
  // 'Place SELL Order'. MarketDepth reads 'Hide Market Depth' from the library.
  const sheetW = Math.min(W, 768);
  const colW = (sheetW - 2 - 40 - 24) / 2;
  const pickW = 128;
  const note = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const field = (label, body, name, width) => (
    <div layer-name={name} style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0, ...(width ? { width, flexShrink: 0 } : { flex: 1 }) }}>
      <div layer-name="Label" style={{ ...micro, height: 16 }}>{label}</div>
      {body}
    </div>
  );
  const seg = (on, label, name, color) => (
    <div layer-name={name} style={{ boxSizing: 'border-box', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: 44, borderRadius: 6, background: on ? color : 'transparent', border: '1px solid ' + (on ? color : c.edge), ...mono14, fontWeight: 500, color: on ? c.onFill : c.text2 }}>{label}</div>
  );
  // The sheet is an overlay, so its segmented controls take Segmented ground='overlay' (library fix 6):
  // in Live dark and Analyzer the track is surface and the selected segment pressed with a lineStrong
  // edge, so it reads lifted; Live light keeps the white segment on the raised track.
  const trackBg = lightLook ? c.raised : c.surface;
  const selBg = lightLook ? c.surface : c.pressed;
  const selEdge = lightLook ? c.line : c.lineStrong;
  // Product: the code with its plain word under it (WORDS-BY-MARKET finding 4, approved 17 Dec 2026:
  // CNC Delivery, MIS Intraday), drawn in the overlay Segmented style above.
  const productToggle = (
    <div layer-name="Product toggle" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', gap: 2, width: '100%', height: 44, padding: 2, borderRadius: 6, background: trackBg }}>
      {[['CNC', 'Delivery'], ['MIS', 'Intraday']].map((p) => {
        const on = p[0] === 'MIS';
        return (
          <div key={p[0]} layer-name={on ? p[0] + ', selected' : p[0]} style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: on ? selBg : 'transparent', border: '1px solid ' + (on ? selEdge : 'transparent') }}>
            <div layer-name="Code" style={{ ...mono14, lineHeight: '18px', fontWeight: 500, color: on ? c.text : c.text2 }}>{p[0]}</div>
            <div layer-name="Plain word" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '14px', fontWeight: 400, whiteSpace: 'nowrap', color: on ? c.text2 : c.text3 }}>{p[1]}</div>
          </div>
        );
      })}
    </div>
  );
  const sheet = (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', background: c.scrim }}>
      <div layer-name="Order sheet" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: sheetW, borderRadius: '12px 12px 0 0', background: c.overlay, borderTop: '1px solid ' + c.line, borderLeft: '1px solid ' + c.line, borderRight: '1px solid ' + c.line, boxShadow: c.shadow, overflow: 'hidden', fontFamily: 'var(--font-sans)', color: c.text }}>
        {draft ? (
          <svg layer-name="Side rule, draft" width={sheetW - 2} height="4" viewBox={'0 0 ' + (sheetW - 2) + ' 4'} style={{ flexShrink: 0, display: 'block' }}>
            <rect x="0" y="0" width={sheetW - 2} height="4" fill={c.sellSoft} />
            <path d={hatch(sheetW - 2, 4)} stroke={c.sell} strokeWidth="1.5" fill="none" />
          </svg>
        ) : (
          <div layer-name="Side rule" style={{ flexShrink: 0, height: 4, background: c.sell }} />
        )}
        <div layer-name="Grab handle" style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 0' }}>
          <div style={{ width: 36, height: 4, borderRadius: 9999, background: c.lineStrong }} />
        </div>
        <div layer-name="Header" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 8px 8px 20px' }}>
          <div layer-name="Title" style={{ flex: 1, display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
            <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 600, color: c.text, whiteSpace: 'nowrap' }}>Place Order -</div>
            <div layer-name="Side" style={{ ...mono14, fontSize: 16, lineHeight: '24px', fontWeight: 500, color: c.sell }}>SELL</div>
            <div layer-name="Symbol" style={{ ...mono14, color: c.text3 }}>RELIANCE</div>
          </div>
          <div layer-name="Mode and close" style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
            <ModePlate theme={theme} mode={draft ? 'analyze' : 'live'} size={20} />
            <IconButton theme={theme} size={44} glyphName="close" />
          </div>
        </div>
        <div layer-name="Body" style={{ display: 'flex', alignItems: 'flex-start', gap: 24, padding: '0 20px 20px' }}>
          <div layer-name="Quote and depth" style={{ display: 'flex', flexDirection: 'column', gap: 8, width: colW, flexShrink: 0 }}>
            <QuoteHeader theme={theme} />
            <MarketDepth theme={theme} expanded touch />
          </div>
          <div layer-name="Order form" style={{ display: 'flex', flexDirection: 'column', gap: 16, width: colW, flexShrink: 0 }}>
            {field('Action', <div layer-name="Action toggle" style={{ display: 'flex', gap: 8 }}>{seg(false, 'BUY', 'Buy', c.buy)}{seg(true, 'SELL', 'Sell, selected', c.sell)}</div>, 'Action')}
            <div layer-name="Quantity and exchange" style={{ display: 'flex', gap: 12 }}>
              {field('Quantity', <Input theme={theme} kind="number" size={44} value="250" suffix="Shares" />, 'Quantity')}
              {field('Exchange', <Segmented theme={theme} options={['NSE', 'BSE']} selected={0} size={44} stretch ground="overlay" />, 'Exchange', pickW)}
            </div>
            {field('Price Type', <Segmented theme={theme} options={['Market', 'Limit', 'SL-M', 'SL-L']} selected={1} mono={false} size={44} stretch ground="overlay" />, 'Price type')}
            <div layer-name="Price and product" style={{ display: 'flex', gap: 12 }}>
              {field('Price', (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <Input theme={theme} kind="number" size={44} value="1,543.25" prefix="₹" stepper />
                  <div layer-name="Tick size" style={note}>Tick size: <span style={{ fontFamily: 'var(--font-mono)', color: c.text2 }}>0.05</span></div>
                </div>
              ), 'Price')}
              {field('Product', productToggle, 'Product', pickW)}
            </div>
          </div>
        </div>
        <div layer-name="Footer" style={{ display: 'flex', gap: 24, padding: '12px 20px', borderTop: hair }}>
          <div layer-name="Spacer" style={{ width: colW, flexShrink: 0 }} />
          <div layer-name="Actions" style={{ display: 'flex', gap: 8, width: colW, flexShrink: 0 }}>
            <Button theme={theme} variant="outline" size={44} label="Cancel" />
            <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
              <Button theme={theme} variant="sell" size={44} label="Place SELL Order" stretch />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div layer-name={land ? 'Trading terminal, tablet landscape' : 'Trading terminal, tablet portrait'} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: W, height: H, overflow: 'hidden', background: c.canvas, color: c.text, fontFamily: 'var(--font-sans)', ...style }}>
      {draft ? (
        <svg layer-name="Draft tape" width={W} height="4" viewBox={'0 0 ' + W + ' 4'} style={{ flexShrink: 0, display: 'block', background: c.canvas }}>
          <path d={hatch(W, 4)} stroke={c.accent} strokeWidth="1.5" fill="none" />
        </svg>
      ) : null}
      {toolbar}
      {mainRow}
      {land ? strip : dockOpen}
      {watch ? drawer : null}
      {order ? sheet : null}
    </div>
  );
}
