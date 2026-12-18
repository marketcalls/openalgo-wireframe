const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', rule: 'dashed' },
};

const SAMPLE = [
  '"""',
  'SBIN mean reversion',
  'Buys a close below the lower band and exits at the middle band.',
  '"""',
  '',
  'import os',
  'import time',
  '',
  'from openalgo import api',
  '',
  'API_KEY = os.getenv("OPENALGO_API_KEY")',
  'API_HOST = os.getenv("HOST_SERVER")',
  'EXCHANGE = os.getenv("OPENALGO_STRATEGY_EXCHANGE", "NSE")',
  '',
  'SYMBOL = "SBIN"',
  'QUANTITY = 400',
  'PRODUCT = "MIS"',
  'LOOKBACK = 20',
  'BAND_WIDTH = 2.0',
];

const KW = ['def', 'class', 'import', 'from', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'not', 'and', 'or', 'is', 'try', 'except', 'finally', 'with', 'as', 'pass', 'break', 'continue', 'lambda', 'yield', 'True', 'False', 'None', 'global', 'raise', 'async', 'await'];

function pyLine(line, st) {
  const out = [];
  let from = 0;
  if (st.triple) {
    const end = line.indexOf(st.triple);
    if (end < 0) return [[line, 's']];
    out.push([line.slice(0, end + 3), 's']);
    from = end + 3;
    st.triple = null;
  }
  const re = /(#.*$)|("""|''')|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\d+(?:\.\d+)?)|(@[A-Za-z_][A-Za-z0-9_.]*)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;
  re.lastIndex = from;
  let m;
  let prev = '';
  while ((m = re.exec(line)) !== null) {
    if (m[1]) out.push([m[1], 'c']);
    else if (m[2]) {
      const close = line.indexOf(m[2], re.lastIndex);
      if (close >= 0) {
        out.push([line.slice(m.index, close + 3), 's']);
        re.lastIndex = close + 3;
      } else {
        out.push([line.slice(m.index), 's']);
        st.triple = m[2];
        break;
      }
    } else if (m[3]) out.push([m[3], 's']);
    else if (m[4]) out.push([m[4], 'n']);
    else if (m[5]) out.push([m[5], 'd']);
    else if (m[6]) {
      const word = m[6];
      const next = line.charAt(re.lastIndex);
      const kind = KW.indexOf(word) >= 0 ? 'k' : prev === 'def' || prev === 'class' || next === '(' ? 'f' : 'v';
      out.push([word, kind]);
      prev = word;
    } else if (m[7]) out.push([m[7], 'w']);
    else out.push([m[8], 'p']);
    if (m[0] === '') re.lastIndex++;
  }
  return out;
}

function logLine(line) {
  if (line.indexOf('===') === 0) return [[line, 'banner']];
  const out = [];
  let rest = line;
  const ts = /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})/.exec(rest);
  if (ts) {
    out.push([ts[1], 'ts']);
    rest = rest.slice(ts[1].length);
  }
  const lv = /^(\s+)(INFO|SUCCESS|WARNING|ERROR|DEBUG)\b/.exec(rest);
  if (lv) {
    out.push([lv[1], 'w']);
    out.push([lv[2], lv[2]]);
    rest = rest.slice(lv[0].length);
  }
  if (rest.indexOf('[BOT]') === 0) {
    out.push(['[BOT]', 'ts']);
    rest = rest.slice(5);
  }
  out.push([rest, 'x']);
  return out;
}

function plainLine(line) {
  const at = line.indexOf('#');
  if (at < 0) return [[line, 'x']];
  return [[line.slice(0, at), 'x'], [line.slice(at), 'c']];
}

export default function PyCodeView({
  theme = 'dark',
  mode = 'python',
  lines = SAMPLE,
  first = 1,
  height = 0,
  gutter = true,
  current = -1,
  caret = false,
  size = 14,
  ground = 'surface',
  thumb = -1,
  thumbSize = 0.3,
  wrap = false,
  inline = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** python: the strategy editor. log: the log viewer (levels and timestamps). plain: trees and snippets with # comments. */
  mode?: 'python' | 'log' | 'plain';
  /** One string per line, as the file holds it. */
  lines?: string[];
  /** Number of the first line shown. */
  first?: number;
  /**
   * Height of the view. 0 is the natural height of the lines.
   * @unit px
   */
  height?: number;
  /** Line numbers. */
  gutter?: boolean;
  /** Line number with the cursor: raised row. -1 for none. */
  current?: number;
  /** Accent caret at the end of the current line (the editor has focus). */
  caret?: boolean;
  /** 14 in the editor, 12 in the log viewer and the guide's code blocks (and the editor on a phone). */
  size?: 12 | 14;
  /** surface in editor panels, raised for code blocks set into prose. */
  ground?: 'surface' | 'raised';
  /** Scroll position of the thumb, 0 top to 1 bottom. -1 hides the scrollbar. */
  thumb?: number;
  /** Thumb length as a share of the track. */
  thumbSize?: number;
  /** Long lines wrap (the log viewer and the editor wrap today). Off: lines clip at the right edge, as a pre that scrolls sideways. */
  wrap?: boolean;
  /** Each line number sits in its own line's row, so a wrapped line keeps its number at its first row (narrow screens, with wrap). Lines break at spaces first. */
  inline?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const lh = 20;
  const fs = size;
  const st = { triple: null };
  const last = first + lines.length - 1;
  const digits = Math.max(2, String(last).length);
  const gw = Math.max(40, Math.round(digits * fs * 0.6 + 20));
  const bg = ground === 'raised' ? c.raised : c.surface;
  const curBg = ground === 'raised' ? c.pressed : c.raised;
  const tone = {
    k: { color: c.text, fontWeight: 500 }, f: { color: c.text }, v: { color: c.text2 }, s: { color: c.text3 }, c: { color: c.text3, fontStyle: 'italic' },
    n: { color: c.text }, p: { color: c.text3 }, d: { color: c.text2 }, w: {}, x: { color: c.text }, ts: { color: c.text2 }, banner: { color: c.text3 },
    INFO: { color: c.info }, SUCCESS: { color: c.profit }, WARNING: { color: c.warning }, ERROR: { color: c.loss, fontWeight: 500 }, DEBUG: { color: c.text3 },
  };
  const mono = { fontFamily: 'var(--font-mono)', fontSize: fs, lineHeight: lh + 'px', whiteSpace: wrap ? 'pre-wrap' : 'pre' };
  const rows = lines.map((l) => (mode === 'python' ? pyLine(l, st) : mode === 'log' ? logLine(l) : plainLine(l)));
  const trackH = height > 0 ? height - 8 : lines.length * lh;
  const tH = Math.max(24, Math.round(trackH * thumbSize));
  const tTop = 4 + Math.round((trackH - tH) * Math.min(1, Math.max(0, thumb)));
  const gutterBg = ground === 'raised' ? c.raised : c.canvas;
  if (inline && gutter) {
    return (
      <div layer-name="Code view" style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, height: height > 0 ? height : 'auto', flexShrink: 0, background: bg, overflow: 'hidden', ...style }}>
        <div layer-name="Gutter cap" style={{ boxSizing: 'border-box', flexShrink: 0, width: gw, height: 4, background: gutterBg, borderRight: '1px ' + c.rule + ' ' + c.line }} />
        {rows.map((toks, i) => (
          <div key={i} layer-name={'Line ' + (first + i)} style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0, background: first + i === current ? curBg : 'transparent' }}>
            <div layer-name="Line number" style={{ ...mono, boxSizing: 'border-box', whiteSpace: 'pre', fontSize: 12, width: gw, flexShrink: 0, textAlign: 'right', paddingRight: 8, background: gutterBg, borderRight: '1px ' + c.rule + ' ' + c.line, color: first + i === current ? c.text : c.text3 }}>{String(first + i)}</div>
            <div style={{ ...mono, flex: 1, minWidth: 0, padding: '0 16px 0 12px', color: c.text2, overflowWrap: 'anywhere' }}>
              {toks.map((t, j) => (
                <span key={j} style={tone[t[1]] || {}}>{t[0]}</span>
              ))}
              {caret && first + i === current ? <span layer-name="Caret" style={{ borderLeft: '2px solid ' + c.accent }}>{'​'}</span> : null}
            </div>
          </div>
        ))}
        <div layer-name="Gutter run-on" style={{ boxSizing: 'border-box', flex: 1, minHeight: 4, width: gw, background: gutterBg, borderRight: '1px ' + c.rule + ' ' + c.line }} />
        {thumb >= 0 ? <div layer-name="Scroll thumb" style={{ position: 'absolute', right: 2, top: tTop, width: 8, height: tH, borderRadius: 9999, background: c.lineStrong }} /> : null}
      </div>
    );
  }
  return (
    <div layer-name="Code view" style={{ position: 'relative', display: 'flex', width: '100%', minWidth: 0, height: height > 0 ? height : 'auto', flexShrink: 0, background: bg, overflow: 'hidden', ...style }}>
      {gutter ? (
        <div layer-name="Line numbers" style={{ boxSizing: 'border-box', flexShrink: 0, width: gw, display: 'flex', flexDirection: 'column', padding: '4px 0', background: gutterBg, borderRight: '1px ' + c.rule + ' ' + c.line }}>
          {lines.map((l, i) => (
            <div key={i} style={{ ...mono, whiteSpace: 'pre', fontSize: 12, height: lh, flexShrink: 0, textAlign: 'right', paddingRight: 8, color: first + i === current ? c.text : c.text3 }}>{String(first + i)}</div>
          ))}
        </div>
      ) : null}
      <div layer-name="Code" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', padding: '4px 0', overflow: 'hidden' }}>
        {rows.map((toks, i) => (
          <div key={i} layer-name={'Line ' + (first + i)} style={{ ...mono, display: 'flex', alignItems: 'center', minHeight: lh, height: wrap ? 'auto' : lh, flexShrink: 0, padding: '0 12px', background: first + i === current ? curBg : 'transparent', overflow: 'hidden' }}>
            <div style={{ ...mono, color: c.text2, minWidth: 0 }}>
              {toks.map((t, j) => (
                <span key={j} style={tone[t[1]] || {}}>{t[0]}</span>
              ))}
            </div>
            {caret && first + i === current ? <div layer-name="Caret" style={{ width: 2, height: 18, alignSelf: 'center', background: c.accent, flexShrink: 0 }} /> : null}
          </div>
        ))}
      </div>
      {thumb >= 0 ? <div layer-name="Scroll thumb" style={{ position: 'absolute', right: 2, top: tTop, width: 8, height: tH, borderRadius: 9999, background: c.lineStrong }} /> : null}
    </div>
  );
}
