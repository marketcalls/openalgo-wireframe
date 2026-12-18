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

const T = {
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

export default function ChartBottomBar({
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
  const c = T[theme];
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
