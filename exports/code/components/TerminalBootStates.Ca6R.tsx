const T = {
  dark: { canvas: 'var(--color-dark-canvas)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)', rule: 'dashed' },
};

export default function TerminalBootStates({
  theme = 'dark',
  state = 'no-key',
  width = 960,
  height = 420,
  error = 'Browser workspace storage is unavailable',
  hover = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** no-key and loading fill the chart area before the grid mounts (pages/Trading.tsx). The workspace states are one-line strips in the live region above the terminal header. */
  state?: 'no-key' | 'loading' | 'workspace-not-saved' | 'workspace-message' | 'workspace-loading' | 'workspace-error';
  /**
   * @unit px
   */
  width?: number;
  /** Height of the chart area for no-key and loading. Strips size to their line.
   * @unit px
   */
  height?: number;
  /** The message a workspace strip carries: the autosave error after "Workspace not saved: ", the save or remove message, or the load error. */
  error?: string;
  /** Pointer on the link or the Cancel button. */
  hover?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const area = state === 'no-key' || state === 'loading';
  const body = { fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px' };
  if (area) {
    return (
      <div layer-name={state === 'no-key' ? 'Chart area, no API key' : 'Chart area, loading'} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, width, height, flexShrink: 0, padding: 24, background: c.canvas, textAlign: 'center', ...style }}>
        <div layer-name="Message" style={{ ...body, color: c.text2 }}>{state === 'no-key' ? 'No API key found for charting.' : 'Loading charting terminal…'}</div>
        {state === 'no-key' && <div layer-name={hover ? 'Link, hover' : 'Link'} style={{ ...body, fontWeight: 500, color: c.accent, textDecoration: 'underline', textUnderlineOffset: '3px', opacity: hover ? 0.85 : 1 }}>Generate an API key</div>}
      </div>
    );
  }
  const text = state === 'workspace-not-saved' ? 'Workspace not saved: ' + error : state === 'workspace-loading' ? 'Loading workspace...' : error;
  const bad = state !== 'workspace-loading';
  return (
    <div layer-name={'Workspace strip, ' + state.replace('workspace-', '')} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, width, minHeight: 28, flexShrink: 0, padding: '4px 12px', background: c.canvas, borderBottom: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Message" style={{ ...body, color: bad ? c.loss : c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{text}</div>
      {state === 'workspace-loading' && (
        <div layer-name={hover ? 'Cancel, ghost, hover' : 'Cancel, ghost'} style={{ ...body, display: 'flex', alignItems: 'center', height: 28, padding: '0 10px', flexShrink: 0, borderRadius: 6, fontWeight: 500, color: c.text, background: hover ? c.pressed : 'transparent' }}>Cancel</div>
      )}
    </div>
  );
}
