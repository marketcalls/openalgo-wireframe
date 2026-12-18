const T = {
  dark: { raised: 'var(--color-dark-raised)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)' },
  light: { raised: 'var(--color-light-raised)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)' },
};

function Switch({
  theme = 'dark',
  checked = false,
  state = 'default',
  label = '',
  hit = 'none', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  checked?: boolean;
  state?: 'default' | 'focus' | 'disabled';
  /** Optional label to the right. Empty for the bare switch. */
  label?: string;
  /**
   * Invisible hit area around the 28 x 16 track: 36 on tablet, 44 on phone. With a label the whole row is the target. 'none' keeps the bare 28 x 16 box.
   * @option none None
   * @option 36 36 (tablet)
   * @option 44 44 (phone)
   */
  hit?: 'none' | 36 | 44;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const h = hit === 'none' ? 0 : hit;
  return (
    <div layer-name="Switch" style={{ display: 'flex', alignItems: 'center', justifyContent: h && label === '' ? 'center' : 'flex-start', gap: 8, flexShrink: 0, minHeight: h || undefined, minWidth: h || undefined, opacity: state === 'disabled' ? 0.5 : 1, ...style }}>
      <div
        layer-name="Track"
        style={{
          boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: checked ? 'flex-end' : 'flex-start', flexShrink: 0, width: 28, height: 16, padding: 1, borderRadius: 9999,
          background: checked ? c.accent : c.raised, border: '1px solid ' + (checked ? c.accent : c.edge),
          outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2,
        }}
      >
        <div layer-name="Knob" style={{ width: 12, height: 12, borderRadius: 9999, background: checked ? c.onAccent : c.text3 }} />
      </div>
      {label !== '' && <div layer-name="Label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap' }}>{label}</div>}
    </div>
  );
}

const T2 = {
  dark: { grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)' },
  light: { grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)' },
  analyzer: { grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)' },
};

export default function SettingRow({
  theme = 'dark',
  title = 'Toast Notifications',
  description = 'Show popup notifications for events',
  strong = false,
  size = 'default',
  hit = 'none',
  disabled = false,
  last = false,
  icon,
  children = <Switch theme={theme} checked hit={hit} />, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  title?: string;
  /** Second line in text2. Empty hides it. */
  description?: string;
  /** Title at 600 instead of 500, for a master switch. */
  strong?: boolean;
  /** default: 12 x 16 padding (desktop). touch: 12 x 16 padding, on the panel title's 16 edge (review pass 18 Dec 2026, was 12 all round), and a 44 control lane (phone). */
  size?: 'default' | 'touch';
  /**
   * The hit target of the Switch in the control slot (pass the same value to the Switch): 36 on tablet, 44 on phone. Switch Ca1K centres its 28 track in the target, so the control lane moves right by (hit - 28) / 2 and the target runs into the row's right padding: the visible track stays on the 16 edge with the selects and inputs of the other rows (follow-up pass 18 Dec 2026).
   * @option none None
   * @option 36 36 (tablet)
   * @option 44 44 (phone)
   */
  hit?: 'none' | 36 | 44;
  /** The whole row at 50%, its control disabled too (set the control's own state). */
  disabled?: boolean;
  /** Drops the bottom grid separator. */
  last?: boolean;
  /** Optional 16 glyph before the title. */
  icon?: JSX.Element;
  /** The control at the right: Switch, Input, SelectTrigger. */
  children?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const touch = size === 'touch';
  const bleed = hit === 'none' ? 0 : (hit - 28) / 2;
  return (
    <div layer-name={'Setting row, ' + title} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, width: '100%', minHeight: touch ? 64 : 56, padding: '12px 16px', borderBottom: last ? 'none' : '1px solid ' + c.grid, opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-sans)', ...style }}>
      <div layer-name="Text" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
        <div layer-name="Title row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {icon}
          <div layer-name="Title" style={{ fontSize: 14, lineHeight: '20px', fontWeight: strong ? 600 : 500, color: c.text }}>{title}</div>
        </div>
        {description !== '' && <div layer-name="Description" style={{ fontSize: 12, lineHeight: '16px', color: c.text2 }}>{description}</div>}
      </div>
      <div layer-name="Control" style={{ position: 'relative', left: bleed, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexShrink: 0, minHeight: touch ? 44 : 20 }}>{children}</div>
    </div>
  );
}
