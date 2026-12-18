const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', rule: 'dashed' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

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
  const c = T[theme];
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
      {grip === 'hover' || grip === 'focus' ? <div layer-name={grip === 'hover' ? 'Resize grip, hover' : 'Resize grip, focus'} style={{ position: 'absolute', left: 0, top: 0, width: 4, height, background: mix(c.accent, grip === 'hover' ? 40 : 60) }} /> : null}
      {grip === 'drag' ? <div layer-name="Resize grip, dragging" style={{ position: 'absolute', left: 0, top: 0, width: 4, height, background: mix(c.accent, 60) }} /> : null}
    </div>
  );
}

const T2 = {
  dark: { raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

const GROUPS = [
  { name: 'RELIANCE · NSE · 5m', rows: [['Date', '17 Dec 2026', ''], ['Time', '14:35', ''], ['Open', '1,540.90', ''], ['High', '1,543.70', ''], ['Low', '1,540.35', ''], ['Close', '1,543.25', ''], ['Change', '+2.35 (+0.15%)', 'up'], ['Volume', '38,420', '']] },
  { name: 'EMA 20', rows: [['EMA', '1,539.84', '']] },
  { name: 'EMA 50', rows: [['EMA', '1,534.12', '']] },
  { name: 'RSI 14', rows: [['RSI', '61.42', '']] },
];

export default function DataWindowPanel({
  theme = 'dark',
  width = 280,
  height = 640,
  paneLabel = 'Pane 1 · RELIANCE',
  empty = false, style,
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
  paneLabel?: string;
  /** The pane has no chart: shows the app's one line of help instead of readings. */
  empty?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  return (
    <PanelShell style={style} theme={theme} width={width} height={height} title="Data window" label={paneLabel}>
      {empty ? (
        <div layer-name="No chart" style={{ padding: '16px 12px', fontSize: 12, lineHeight: '16px', color: c.text2 }}>Load a chart in this pane to read its values here.</div>
      ) : (
        <div layer-name="Readings" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {GROUPS.map((g) => (
            <div key={g.name} layer-name={'Group ' + g.name} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
              <div layer-name="Group header" style={{ boxSizing: 'border-box', height: 28, display: 'flex', alignItems: 'center', padding: '0 12px', background: c.raised, borderBottom: '1px solid ' + c.grid }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text2, whiteSpace: 'nowrap' }}>{g.name}</div>
              </div>
              {g.rows.map((r) => (
                <div key={r[0]} layer-name="Reading" style={{ boxSizing: 'border-box', height: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '0 12px', borderBottom: '1px solid ' + c.grid }}>
                  <div style={{ fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{r[0]}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: r[2] === 'up' ? c.profit : r[2] === 'down' ? c.loss : c.text, whiteSpace: 'nowrap' }}>{r[1]}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </PanelShell>
  );
}
