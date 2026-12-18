const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)' },
};

const KEY = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';

export default function JsonPane({
  theme = 'dark',
  lines = [
    '{',
    '  "apikey": "' + KEY + '",',
    '  "strategy": "TradingView Strategy",',
    '  "symbol": "RELIANCE",',
    '  "exchange": "NSE",',
    '  "action": "{{strategy.order.action}}",',
    '  "product": "MIS",',
    '  "pricetype": "MARKET",',
    '  "quantity": "{{strategy.order.contracts}}",',
    '  "position_size": "{{strategy.position_size}}"',
    '}',
  ],
  empty = 'Fill in the form and click "Generate JSON" to see the output',
  wrap = false,
  fill = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The JSON as JSON.stringify(json, null, 2) prints it, one string per line. Empty shows the empty text. */
  lines?: string[];
  /** Shown centred when there is no JSON yet. */
  empty?: string;
  /** Long lines wrap (phone and tablet), as the editor's line wrapping does: at spaces, never inside a word. Only a single token longer than the whole line (such as a 64-character API key) breaks where the line ends. */
  wrap?: boolean;
  /** Fill the parent's height; the gutter runs to the bottom. */
  fill?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const gutter = { boxSizing: 'border-box', width: 40, flexShrink: 0, background: c.raised, borderRight: '1px solid ' + c.line };
  const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '20px' };
  const tokens = (s) => {
    const m = s.match(/^(\s*)"([^"]*)":\s(.*?)(,?)$/);
    if (!m) return <span style={{ color: c.text3 }}>{s}</span>;
    const v = m[3];
    const str = v.charAt(0) === '"';
    return (
      <>
        <span style={{ color: c.text3 }}>{m[1]}</span>
        <span style={{ color: c.text2 }}>{'"' + m[2] + '"'}</span>
        <span style={{ color: c.text3 }}>{': '}</span>
        <span style={{ color: str ? c.text : c.text2 }}>{v}</span>
        <span style={{ color: c.text3 }}>{m[4]}</span>
      </>
    );
  };
  if (!lines || lines.length === 0) {
    return (
      <div layer-name="JSON pane, empty" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: fill ? 1 : 'none', minHeight: 160, padding: 32, background: c.surface, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, textAlign: 'center', ...style }}>{empty}</div>
    );
  }
  return (
    <div layer-name="JSON pane" style={{ display: 'flex', flexDirection: 'column', flex: fill ? 1 : 'none', minWidth: 0, background: c.surface, ...style }}>
      <div layer-name="Top pad" style={{ display: 'flex', height: 12, flexShrink: 0 }}>
        <div style={gutter} />
      </div>
      {lines.map((l, i) => (
        <div key={i} layer-name={'Line ' + (i + 1)} style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0 }}>
          <div layer-name="Line number" style={{ ...gutter, ...mono, paddingRight: 8, textAlign: 'right', color: c.text3 }}>{String(i + 1)}</div>
          <div layer-name="Code" style={{ ...mono, flex: 1, minWidth: 0, padding: '0 12px', whiteSpace: wrap ? 'pre-wrap' : 'pre', wordBreak: 'normal', overflowWrap: wrap ? 'break-word' : 'normal', overflow: 'hidden' }}>{tokens(l)}</div>
        </div>
      ))}
      <div layer-name="Gutter rest" style={{ display: 'flex', flex: fill ? 1 : 'none', minHeight: 12 }}>
        <div style={gutter} />
      </div>
    </div>
  );
}
