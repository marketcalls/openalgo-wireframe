const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

function Checkbox({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare box. */
  label?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Checkbox" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Box"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16, borderRadius: 4,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        {checked && (
          <svg layer-name="Check" width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path d="M3 7.25l2.75 2.75L11 4.5" stroke={c.onAccent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}

const T2 = {
  dark: { pressed: 'var(--color-dark-pressed)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)' },
  light: { pressed: 'var(--color-light-pressed)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)' },
  analyzer: { pressed: 'var(--color-analyzer-pressed)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)' },
};

const DAYS = [
  ['mon', 'Monday'],
  ['tue', 'Tuesday'],
  ['wed', 'Wednesday'],
  ['thu', 'Thursday'],
  ['fri', 'Friday'],
  ['sat', 'Saturday'],
  ['sun', 'Sunday'],
];

export default function PyDayChips({
  theme = 'dark',
  days = ['mon', 'tue', 'wed', 'thu', 'fri'],
  size = 36,
  stretch = false,
  medium = false,
  columns = 0, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Selected days, as the API stores them (mon to sun). */
  days?: string[];
  /** 36 on desktop and tablet, 44 on phone. */
  size?: 36 | 44;
  /** Seven equal chips on one line. Off: chips keep their width and wrap. */
  stretch?: boolean;
  /** Labels in 500, as Days to Run draws them on the Schedule page. */
  medium?: boolean;
  /** Phone: above 0, the chips keep their natural width and grow to fill each row, so rows run edge to edge (three to a row on a 390 screen: Monday to Wednesday, Thursday to Saturday, Sunday). 0 keeps natural widths with a ragged edge. */
  columns?: number;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const grow = columns > 0;
  return (
    <div layer-name="Day chips" style={{ display: 'flex', flexWrap: stretch ? 'nowrap' : 'wrap', gap: 8, width: '100%', ...style }}>
      {DAYS.map((d) => {
        const on = days.indexOf(d[0]) >= 0;
        return (
          <div key={d[0]} layer-name={'Day ' + d[1]} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 8, height: size, padding: '0 12px', flex: stretch ? 1 : grow ? '1 0 auto' : 'none', minWidth: 0, borderRadius: 6, background: on ? c.pressed : 'transparent', border: '1px solid ' + c.edge }}>
            <Checkbox theme={theme} checked={on} />
            <div layer-name="Day name" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: on || medium ? 500 : 400, color: on ? c.text : c.text2, whiteSpace: 'nowrap' }}>{d[1]}</div>
          </div>
        );
      })}
    </div>
  );
}
