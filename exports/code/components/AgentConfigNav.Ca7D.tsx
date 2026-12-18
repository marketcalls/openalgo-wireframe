const T = {
  dark: { surface: 'var(--color-dark-surface)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', rule: 'dashed' },
};

/** components/agent/config/sections.ts, in order. */
const SECTIONS = [
  ['models', 'Models', 'Add models, set the default and reasoning'],
  ['engines', 'Engines', 'Coding agents and a backup'],
  ['behaviour', 'Behaviour and limits', 'Quick model, memory, usage, spend'],
  ['trading', 'Trading', 'Orders from the agent'],
  ['chat-apps', 'Chat apps', 'Telegram and WhatsApp'],
  ['connectors', 'Connectors', 'Tools from MCP servers'],
  ['web-search', 'Web search', 'Search and page reading'],
  ['voice', 'Voice', 'Talk to the agent'],
  ['move', 'Move your agent', 'Export and import everything'],
];

export default function AgentConfigNav({
  theme = 'dark',
  current = 'models',
  device = 'desktop', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Slug of the open section: models, engines, behaviour, trading, chat-apps, connectors, web-search, voice, move. */
  current?: string;
  /**
   * desktop and tablet: the 240 column with hints, as the source draws it from lg (1024) up; each item is 50 high,
   * past the 36 touch target. phone: the source's strip below lg, hints hidden, as underline tabs 48 high that scroll
   * sideways (the one deliberate scroller), drawn scrolled so the open section shows: from Trading on, one section
   * before it leads; from Web search on, the strip is scrolled to its end. A fade marks each side that has more.
   */
  device?: 'desktop' | 'tablet' | 'phone';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  if (device === 'phone') {
    const phone = true;
    const idx = SECTIONS.findIndex((s) => s[0] === current);
    const start = phone && idx >= 3 ? Math.min(idx - 1, 5) : 0;
    const end = start === 5;
    return (
      <div layer-name="Settings sections, strip" style={{ boxSizing: 'border-box', position: 'relative', display: 'flex', alignItems: 'stretch', justifyContent: end ? 'flex-end' : 'flex-start', flexShrink: 0, width: '100%', height: 48, padding: phone ? '0 4px' : '0 12px', background: c.surface, borderBottom: '1px ' + c.rule + ' ' + c.line, overflow: 'hidden', ...style }}>
        {SECTIONS.slice(start).map((s) => {
          const on = s[0] === current;
          return (
            <div key={s[0]} layer-name={on ? 'Section, current' : 'Section'} style={{ position: 'relative', display: 'flex', alignItems: 'center', flexShrink: 0, padding: '0 12px' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: on ? 500 : 400, color: on ? c.text : c.text2, whiteSpace: 'nowrap' }}>{s[1]}</div>
              {on ? <div layer-name="Current rule" style={{ position: 'absolute', left: 8, right: 8, bottom: -1, height: 2, background: c.accent }} /> : null}
            </div>
          );
        })}
        {phone && start > 0 ? <div layer-name="Scroll fade, start" style={{ position: 'absolute', left: 0, top: 0, bottom: 1, width: 40, backgroundImage: 'linear-gradient(to left, transparent, ' + c.surface + ')' }} /> : null}
        {phone && !end ? <div layer-name="Scroll fade" style={{ position: 'absolute', right: 0, top: 0, bottom: 1, width: 40, backgroundImage: 'linear-gradient(to right, transparent, ' + c.surface + ')' }} /> : null}
      </div>
    );
  }
  return (
    <div layer-name="Settings sections" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, gap: 2, width: 240, alignSelf: 'stretch', padding: '12px 8px', background: c.surface, borderRight: '1px ' + c.rule + ' ' + c.line, ...style }}>
      {SECTIONS.map((s) => {
        const on = s[0] === current;
        return (
          <div key={s[0]} layer-name={on ? 'Section, current' : 'Section'} style={{ position: 'relative', display: 'flex', flexShrink: 0 }}>
            {on ? <div layer-name="Current rule" style={{ position: 'absolute', left: -8, top: 0, bottom: 0, width: 2, background: c.accent }} /> : null}
            <div layer-name="Item ground" style={{ boxSizing: 'border-box', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2, padding: '6px 10px', borderRadius: 6, background: on ? c.pressed : 'transparent' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: on ? 500 : 400, color: on ? c.text : c.text2, whiteSpace: 'nowrap' }}>{s[1]}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{s[2]}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
