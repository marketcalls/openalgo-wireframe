const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)' },
};

export default function Textarea({
  theme = 'dark',
  state = 'default',
  value = '',
  placeholder = 'Enter your message...',
  rows = 3,
  mono = false,
  onCanvas = false,
  message = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  state?: 'default' | 'focus' | 'error' | 'disabled';
  /** Empty shows the placeholder. Line breaks are kept. */
  value?: string;
  placeholder?: string;
  /** Visible lines of 20px. 3 gives the app's 80px minimum. */
  rows?: number;
  mono?: boolean;
  onCanvas?: boolean;
  /** Shown under the box in the error state. */
  message?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const focus = state === 'focus';
  const error = state === 'error';
  return (
    <div layer-name="Textarea" style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', minWidth: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Textarea box"
        style={{
          position: 'relative', boxSizing: 'border-box', display: 'flex', width: '100%', minHeight: rows * 20 + 20, padding: '9px 11px',
          background: onCanvas ? c.surface : c.raised, border: '1px solid ' + (error ? c.loss : focus ? c.accent : c.edge), borderRadius: 6,
          outline: focus ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        <div layer-name="Value" style={{ flex: 1, minWidth: 0, fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: value === '' ? c.text3 : c.text, whiteSpace: 'pre-wrap' }}>{value === '' ? placeholder : value}</div>
        <svg layer-name="Resize grip" width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ position: 'absolute', right: 3, bottom: 3 }}>
          <path d="M7.5 1.5l-6 6M7.5 4.5l-3 3" stroke={c.lineStrong} strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
      {error && message !== '' && (
        <div layer-name="Error message" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.loss }}>{message}</div>
      )}
    </div>
  );
}
