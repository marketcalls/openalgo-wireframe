const T = {
  dark: { canvas: 'var(--color-dark-canvas)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

export default function StatusStrip({
  theme = 'dark',
  density = 'full',
  connected = true,
  broker = 'zerodha',
  sessions = 3,
  version = '2.0.4.2', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** full from 1280: adds the footer line and "Copyright 2026". compact below. */
  density?: 'full' | 'compact';
  connected?: boolean;
  broker?: string;
  /** Active session count. 0 hides the entry, as the footer does today. */
  sessions?: number;
  /** Empty hides the entry. */
  version?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const txt = { fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' };
  const sep = <div style={{ flexShrink: 0, width: 1, height: 12, background: c.line }} />;
  return (
    <div layer-name="Status strip" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', flexShrink: 0, gap: 12, width: '100%', height: 28, padding: '0 12px', background: c.canvas, borderTop: '1px ' + c.rule + ' ' + c.line, overflow: 'hidden', ...style }}>
      <div layer-name="Connection" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap: 8 }}>
        <div layer-name="Connection dot" style={{ width: 6, height: 6, borderRadius: 9999, background: connected ? c.profit : c.loss }} />
        <div style={{ ...txt, color: c.text2 }}>{connected ? 'Connected' : 'Disconnected'}</div>
      </div>
      {sep}
      <div layer-name="Broker" style={txt}>{broker}</div>
      {sessions > 0 && sep}
      {sessions > 0 && <div layer-name="Sessions" style={txt}>{sessions + (sessions === 1 ? ' session' : ' sessions')}</div>}
      <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />
      {density === 'full' && <div layer-name="Footer line" style={txt}>Open Source Algo Platform for Everyone</div>}
      {density === 'full' && sep}
      <div layer-name="Site link" style={txt}>www.openalgo.in</div>
      <div layer-name="Community links" style={{ display: 'flex', alignItems: 'center', flexShrink: 0, gap: 12 }}>
        <div style={txt}>GitHub</div>
        <div style={txt}>Discord</div>
        <div style={txt}>X</div>
        <div style={txt}>YouTube</div>
      </div>
      {version ? sep : null}
      {version ? <div layer-name="Version" style={txt}>{'v' + version}</div> : null}
      {density === 'full' && sep}
      {density === 'full' && <div layer-name="Copyright" style={txt}>Copyright 2026</div>}
    </div>
  );
}
