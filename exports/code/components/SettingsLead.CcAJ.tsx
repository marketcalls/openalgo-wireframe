const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', rule: 'dashed' },
};

export default function SettingsLead({
  theme = 'dark',
  title = 'Broker API Credentials',
  text = 'Keys are saved per broker, for as many brokers as you like, and one broker is logged in at a time. Changes apply as soon as you save them on the Broker Configuration page.',
  padding = 16,
  end, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** The source's intro alert title, drawn as plain lead text: it explains, it does not warn. */
  title?: string;
  text?: string;
  padding?: 12 | 16;
  /** Optional controls at the right end. */
  end?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Lead band" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, width: '100%', flexShrink: 0, padding: padding + 'px ' + padding + 'px', background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, fontFamily: 'var(--font-sans)', ...style }}>
      <div layer-name="Lead text" style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0, maxWidth: 880 }}>
        <div layer-name="Lead title" style={{ fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text }}>{title}</div>
        {text !== '' && <div layer-name="Lead line" style={{ fontSize: 14, lineHeight: '20px', color: c.text2 }}>{text}</div>}
      </div>
      {end}
    </div>
  );
}
