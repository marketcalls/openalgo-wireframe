const T = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

export default function Popover({
  theme = 'dark',
  width = 320,
  padding = 12,
  children, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /**
   * @unit px
   */
  width?: number;
  /** 12 by default, 0 when the body is a list that runs edge to edge. */
  padding?: 0 | 8 | 12 | 16;
  /** Body. Style supplied text yourself. */
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Popover" style={{ display: 'flex', flexDirection: 'column', boxSizing: 'border-box', width, padding, borderRadius: 8, background: c.overlay, border: '1px solid ' + c.line, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', color: c.text, overflow: 'hidden', ...style }}>
      {children || (
        <div layer-name="Popover body" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>Comparisons</div>
          <div style={{ fontSize: 12, lineHeight: '16px', color: c.text2 }}>Add symbols to compare with this chart.</div>
        </div>
      )}
    </div>
  );
}
