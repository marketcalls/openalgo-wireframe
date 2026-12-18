const T = {
  dark: { overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

const LAYOUTS = [
  { id: 'single', label: 'Single', cells: 1, d: '' },
  { id: 'cols2', label: '2 columns', cells: 2, d: 'M10 1.5v13' },
  { id: 'rows2', label: '2 rows', cells: 2, d: 'M1.5 8h17' },
  { id: 'oneTwo', label: '1 + 2', cells: 3, d: 'M11.5 1.5v13M11.5 8h7' },
  { id: 'grid4', label: '2 x 2', cells: 4, d: 'M10 1.5v13M1.5 8h17' },
  { id: 'grid6', label: '3 x 2', cells: 6, d: 'M7 1.5v13M13 1.5v13M1.5 8h17' },
  { id: 'grid8', label: '4 x 2', cells: 8, d: 'M5.75 1.5v13M10 1.5v13M14.25 1.5v13M1.5 8h17' },
];

export default function LayoutPicker({
  theme = 'dark',
  layout = 'oneTwo',
  charts = ['RELIANCE', 'NIFTY', 'BANKNIFTY'],
  selected = 0,
  devices = true, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The preset in use: Single, 2 columns, 2 rows, 1 + 2, 2 x 2, 3 x 2, 4 x 2. */
  layout?: 'single' | 'cols2' | 'rows2' | 'oneTwo' | 'grid4' | 'grid6' | 'grid8';
  /** Symbol of each chart in the grid. The Selected chart list shows with two or more. */
  charts?: string[];
  /** Index of the chart the toolbar drives. */
  selected?: number;
  /** A device is reading charts: shows the send row. */
  devices?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const sans = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500 };
  const tile = (l) => {
    const on = l.id === layout;
    const fg = on ? c.accent : c.text2;
    return (
      <div key={l.id} layer-name={'Layout, ' + l.label + (on ? ', current' : '')} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, width: 48, height: 48, borderRadius: 6, border: '1px solid ' + (on ? c.accent : c.line), background: on ? c.accentSoft : 'transparent' }}>
        <svg layer-name="Layout glyph" width="20" height="16" viewBox="0 0 20 16" fill="none">
          <rect x="1.5" y="1.5" width="17" height="13" rx="2" stroke={fg} strokeWidth="1.3" />
          {l.d ? <path d={l.d} stroke={fg} strokeWidth="1.3" strokeLinecap="round" /> : null}
        </svg>
        <div layer-name="Chart count" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: on ? c.accent : c.text3 }}>{l.cells}</div>
      </div>
    );
  };
  const sep = (
    <div layer-name="Separator" style={{ display: 'flex', padding: '4px 0' }}>
      <div style={{ flex: 1, height: 1, background: c.line }} />
    </div>
  );
  return (
    <div layer-name="Layout picker" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: 224, padding: 3, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, ...style }}>
      <div layer-name="Presets" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>{LAYOUTS.slice(0, 4).map(tile)}</div>
        <div style={{ display: 'flex', gap: 4 }}>{LAYOUTS.slice(4).map(tile)}</div>
      </div>
      {charts.length > 1 ? (
        <div layer-name="Selected chart" style={{ display: 'flex', flexDirection: 'column' }}>
          {sep}
          <div layer-name="Section label" style={{ ...sans, display: 'flex', alignItems: 'center', height: 24, padding: '0 8px', letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' }}>Selected chart</div>
          {charts.map((s, i) => {
            const on = i === selected;
            return (
              <div key={i} layer-name={on ? 'Chart row, selected' : 'Chart row'} style={{ display: 'flex', alignItems: 'center', gap: 4, height: 28, padding: '0 8px', borderRadius: 4, background: on ? c.accentSoft : 'transparent' }}>
                <div style={{ ...sans, color: on ? c.accent : c.text, whiteSpace: 'nowrap' }}>{'Chart ' + (i + 1) + ':'}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: on ? c.accent : c.text, whiteSpace: 'nowrap' }}>{s}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {devices ? (
        <div layer-name="Devices" style={{ display: 'flex', flexDirection: 'column' }}>
          {sep}
          <div layer-name="Send row" style={{ ...sans, padding: '6px 8px', borderRadius: 4, color: c.text }}>Send this browser's charts to your devices</div>
        </div>
      ) : null}
    </div>
  );
}
