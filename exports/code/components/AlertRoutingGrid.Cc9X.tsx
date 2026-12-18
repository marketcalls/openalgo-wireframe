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
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

const GROUPS = [
  { label: 'Orders placed', description: 'New orders, and smart orders that found nothing to change.' },
  { label: 'Orders modified', description: 'A change to the price or quantity of an open order.' },
  { label: 'Orders cancelled', description: 'One order cancelled, or every open order cancelled at once.' },
  { label: 'Positions closed', description: 'One position or every open position squared off.' },
  { label: 'Basket, split and options orders', description: 'Orders sent together, with how many went through.' },
  { label: 'GTT orders', description: 'GTT orders placed, modified, cancelled, triggered or expired.' },
  { label: 'Needs you', description: "A bot's order or change waiting on your approval, a question it asked, a routine that could not run, and an engine switched off." },
  { label: 'OpenAlgo updates', description: 'A newer OpenAlgo release, once per version, with how to update this install.' },
];

export default function AlertRoutingGrid({
  theme = 'dark',
  device = 'desktop',
  channels = ['Telegram', 'WhatsApp', 'Slack', 'Discord'],
  groups = GROUPS,
  ticks = [
    [true, true, true, true],
    [true, true, true, true],
    [true, true, true, true],
    [true, true, true, true],
    [true, true, false, true],
    [true, false, false, true],
    [true, true, true, true],
    [true, false, true, true],
  ],
  locked = -1,
  colWidth = 104, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** phone: each group is two lines, the four checkboxes on a 44 row under the channel labels. */
  device?: 'desktop' | 'tablet' | 'phone';
  /** Column labels, in the server's channel order (the same order as the channel cells). */
  channels?: string[];
  /** The server's event groups, in order. */
  groups?: { label: string; description: string }[];
  /** ticks[group][channel]: the channel receives the group. Checkbox name "{Group} on {Channel}". */
  ticks?: boolean[][];
  /** Index of a channel whose save is running: its whole column is disabled. -1 for none. */
  locked?: number;
  /**
   * Width of each channel column. Fixed, so a fifth or sixth channel adds a column without re-layout.
   * @unit px
   */
  colWidth?: number;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const phone = device === 'phone';
  const inset = device === 'desktop' ? 16 : 12;
  const hair = '1px ' + c.rule + ' ' + c.line;
  const micro = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' };
  const colStyle = phone ? { flex: 1, minWidth: 0 } : { width: colWidth, flexShrink: 0 };
  const box = (gi, ci) => (
    <div key={channels[ci]} layer-name={groups[gi].label + ' on ' + channels[ci]} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: phone ? 44 : 'auto', alignSelf: 'stretch', ...colStyle }}>
      <Checkbox theme={theme} checked={!!(ticks[gi] && ticks[gi][ci])} state={locked === ci ? 'disabled' : 'default'} />
    </div>
  );
  return (
    <div layer-name="Routing grid" style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, background: c.surface, ...style }}>
      <div layer-name="Header row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', height: 32, flexShrink: 0, padding: '0 ' + inset + 'px', background: c.raised, borderBottom: hair }}>
        {!phone && <div layer-name="Events" style={{ flex: 1, minWidth: 0, ...micro }}>Events</div>}
        {channels.map((ch) => (
          <div key={ch} layer-name={'Column, ' + ch} style={{ display: 'flex', justifyContent: 'center', opacity: locked === channels.indexOf(ch) ? 0.5 : 1, ...colStyle, ...micro }}>{ch}</div>
        ))}
      </div>
      {groups.map((g, gi) => (
        <div key={g.label} layer-name={'Group, ' + g.label} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', padding: phone ? '12px ' + inset + 'px 0' : '12px ' + inset + 'px', borderBottom: gi === groups.length - 1 ? 'none' : '1px solid ' + c.grid }}>
          <div layer-name="Group head" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: phone ? 'none' : 1, minWidth: 0, paddingRight: phone ? 0 : 16 }}>
            <div layer-name="Group label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>{g.label}</div>
            <div layer-name="Group description" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{g.description}</div>
          </div>
          <div layer-name="Checkboxes" style={{ display: 'flex', alignItems: 'center', alignSelf: 'stretch', flex: phone ? 'none' : '0 0 auto' }}>
            {channels.map((ch, ci) => box(gi, ci))}
          </div>
        </div>
      ))}
    </div>
  );
}
