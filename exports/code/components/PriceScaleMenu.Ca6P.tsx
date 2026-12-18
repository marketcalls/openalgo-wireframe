const T = {
  dark: { overlay: 'var(--color-dark-overlay)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

const MODES = [
  { id: 'linear', label: 'Linear', chord: '' },
  { id: 'log', label: 'Logarithmic', chord: 'Alt + L' },
  { id: 'percent', label: 'Percent', chord: 'Alt + P' },
  { id: 'indexed', label: 'Indexed to 100', chord: 'Alt + 1' },
];

export default function PriceScaleMenu({
  theme = 'dark',
  mode = 'linear',
  autoFit = true,
  primaryOnly = false,
  inverted = false,
  side = 'right',
  hover = '',
  levels = [
    { name: 'Last price', line: true, tag: true, available: true },
    { name: 'Previous close', line: true, tag: false, available: true },
    { name: 'Day high', line: false, tag: false, available: true },
    { name: 'Day low', line: false, tag: false, available: true },
    { name: 'Bid', line: false, tag: true, available: true },
    { name: 'Ask', line: false, tag: true, available: true },
  ], style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The Scale radio group. */
  mode?: 'linear' | 'log' | 'percent' | 'indexed';
  /** Auto-fit to the data, Alt + A. */
  autoFit?: boolean;
  /** Fit to primary prices only. */
  primaryOnly?: boolean;
  /** Invert scale, Alt + I. */
  inverted?: boolean;
  /** Where the scale sits now: the move row offers the other side. */
  side?: 'right' | 'left';
  /** Row under the pointer: autofit, primary, invert, reset, linear, log, percent, indexed, move, settings. */
  hover?: string;
  /** The six price levels in app order, each with its Line and Tag halves. available false reads no data, and its off halves are disabled. */
  levels?: { name: string; line: boolean; tag: boolean; available: boolean }[];
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const label14 = { flex: 1, minWidth: 0, fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  const chord = (t) => <div layer-name="Key chord" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{t}</div>;
  const check = (on) => (
    <div layer-name={on ? 'Check, on' : 'Check, off'} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 12, height: 12, flexShrink: 0, borderRadius: 3, background: on ? c.accent : 'transparent', border: '1px solid ' + (on ? c.accent : c.lineStrong) }}>
      {on && (
        <svg width="10" height="10" viewBox="0 0 10 10">
          <path d="M2.2 5.2L4.2 7.1L7.9 3" stroke={c.onAccent} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
  const radio = (on) => (
    <div layer-name={on ? 'Radio, on' : 'Radio, off'} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 12, height: 12, flexShrink: 0, borderRadius: 6, border: '1px solid ' + (on ? c.accent : c.lineStrong) }}>
      {on && <div style={{ width: 6, height: 6, borderRadius: 3, background: c.accent }} />}
    </div>
  );
  const lane = <div layer-name="Empty mark lane" style={{ width: 12, height: 12, flexShrink: 0 }} />;
  const row = (id, text, mark, key, name) => (
    <div key={id} layer-name={name || text} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 28, padding: '0 8px', borderRadius: 4, background: hover === id ? c.pressed : 'transparent' }}>
      {mark}
      <div layer-name="Label" style={label14}>{text}</div>
      {key ? chord(key) : null}
    </div>
  );
  const sep = (k) => (
    <div key={k} layer-name="Separator" style={{ display: 'flex', padding: '4px 0' }}>
      <div style={{ flex: 1, height: 1, background: c.line }} />
    </div>
  );
  const heading = (t) => (
    <div layer-name="Heading" style={{ display: 'flex', alignItems: 'center', height: 24, padding: '0 8px', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' }}>{t}</div>
  );
  // Line and Tag halves: 4 side padding so the longest level, 'Previous close' with its 'no data', reads whole at 240.
  const pill = (text, on, off) => (
    <div layer-name={text + (on ? ', on' : off ? ', disabled' : ', off')} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: 20, padding: '0 4px', flexShrink: 0, borderRadius: 4, fontSize: 12, lineHeight: '16px', whiteSpace: 'nowrap', color: on ? c.text : c.text3, background: on ? c.accentSoft : 'transparent', border: '1px solid ' + (on ? c.accent : c.line), opacity: off ? 0.4 : 1 }}>{text}</div>
  );
  return (
    <div layer-name="Price scale menu" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: 240, padding: 3, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', ...style }}>
      {row('autofit', 'Auto-fit to the data', check(autoFit), 'Alt + A')}
      {row('primary', 'Fit to primary prices only', check(primaryOnly), '')}
      {row('invert', 'Invert scale', check(inverted), 'Alt + I')}
      {row('reset', 'Reset price scale', lane, 'Alt + R')}
      {sep('s1')}
      {heading('Scale')}
      {MODES.map((m) => row(m.id, m.label, radio(mode === m.id), m.chord))}
      {sep('s2')}
      {row('move', side === 'right' ? 'Move scale to the left' : 'Move scale to the right', lane, '')}
      {sep('s3')}
      {heading('Price levels')}
      {levels.map((l, i) => (
        <div key={i} layer-name={'Level, ' + l.name + (l.available ? '' : ', no data')} style={{ display: 'flex', alignItems: 'center', gap: 4, height: 28, padding: '0 8px' }}>
          <div layer-name="Level name" style={{ display: 'flex', alignItems: 'baseline', gap: 4, flex: 1, minWidth: 0, overflow: 'hidden' }}>
            <div style={{ minWidth: 0, flexShrink: 1, fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', opacity: l.available ? 1 : 0.5 }}>{l.name}</div>
            {!l.available && <div style={{ flexShrink: 0, fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>no data</div>}
          </div>
          {pill('Line', l.line, !l.available && !l.line)}
          {pill('Tag', l.tag, !l.available && !l.tag)}
        </div>
      ))}
      {sep('s4')}
      {row('settings', 'Chart settings...', lane, '')}
    </div>
  );
}
