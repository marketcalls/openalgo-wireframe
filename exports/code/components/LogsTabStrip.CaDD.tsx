const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', rule: 'dashed' },
};

export default function LogsTabStrip({
  theme = 'dark',
  items = [{ label: 'Threats' }, { label: 'Login Activity' }, { label: 'Active Sessions' }],
  current = 0,
  stretch = false,
  height = 44, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Tab labels as the source has them, with an optional count (mono pill). */
  items?: { label: string; count?: string }[];
  current?: number;
  /** Equal tabs filling the width (two or three short tabs). Off: tabs keep their width and the strip scrolls sideways; the last tab is cut at the edge to show there is more. */
  stretch?: boolean;
  /** 44 on phone (Tabs Ca1J stops at 40). */
  height?: 40 | 44;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Tab strip" style={{ display: 'flex', alignItems: 'stretch', boxSizing: 'border-box', width: '100%', height, flexShrink: 0, padding: stretch ? 0 : '0 4px', background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, overflow: 'hidden', ...style }}>
      {items.map((it, i) => {
        const on = i === current;
        return (
          <div key={it.label} layer-name={on ? 'Tab, current' : 'Tab'} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, flex: stretch ? 1 : 'none', flexShrink: 0, minWidth: 0, padding: '0 12px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: on ? c.text : c.text2, whiteSpace: 'nowrap' }}>{it.label}</div>
            {it.count !== undefined && it.count !== '' ? (
              <div layer-name="Count" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 18, minWidth: 18, boxSizing: 'border-box', padding: '0 5px', borderRadius: 9999, background: c.raised, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{it.count}</div>
            ) : null}
            {on && <div layer-name="Current underline" style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 2, background: c.accent }} />}
          </div>
        );
      })}
    </div>
  );
}
