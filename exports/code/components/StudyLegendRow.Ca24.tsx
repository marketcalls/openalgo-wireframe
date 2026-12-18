const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)' },
};
// Comparison colours, in the order lib/trading/comparisonColors.ts hands them out. One value in every look.
const SERIES = { amber: 'var(--color-series-amber)', lime: 'var(--color-series-lime)', cyan: 'var(--color-series-cyan)', violet: 'var(--color-series-violet)', pink: 'var(--color-series-pink)' };

// Engine glyphs (primitives/pane-legend.ts drawGlyph), stroked in a 16 box: half-extent 0.36 of the button.
const PATHS = {
  up: 'M8 13.76V2.24 M4.43 5.99 L8 2.24 L11.57 5.99',
  down: 'M8 2.24V13.76 M4.43 10.01 L8 13.76 L11.57 10.01',
  eye: 'M2.24 8 Q8 1.38 13.76 8 Q8 14.62 2.24 8',
  strike: 'M2.24 12.9 L13.76 3.1',
  maximize: 'M2.24 5.7V2.24H5.7 M10.3 2.24H13.76V5.7 M13.76 10.3V13.76H10.3 M5.7 13.76H2.24V10.3',
  restore: 'M2.24 6.56H6.56V2.24 M13.76 9.44H9.44V13.76',
  collapse: 'M2.24 3.97H13.76 M4.54 11.46 L8 8 L11.46 11.46',
  expand: 'M2.24 3.97H13.76 M4.54 8 L8 11.46 L11.46 8',
  teeth: 'M11.92 8 L13.76 8 M10.77 10.77 L12.07 12.07 M8 11.92 L8 13.76 M5.23 10.77 L3.93 12.07 M4.08 8 L2.24 8 M5.23 5.23 L3.93 3.93 M8 4.08 L8 2.24 M10.77 5.23 L12.07 3.93',
  source: 'M6.39 2.24 Q4.43 2.24 4.43 4.83 L4.43 6.85 Q4.43 8 2.82 8 Q4.43 8 4.43 9.15 L4.43 11.17 Q4.43 13.76 6.39 13.76 M9.61 2.24 Q11.57 2.24 11.57 4.83 L11.57 6.85 Q11.57 8 13.18 8 Q11.57 8 11.57 9.15 L11.57 11.17 Q11.57 13.76 9.61 13.76',
  trash: 'M3.39 4.83H12.61 M6.27 4.83V3.1H9.73V4.83 M4.54 4.83 L5.41 12.9 H10.59 L11.46 4.83',
};
const NAMES = { hide: 'Hide', settings: 'Settings', source: 'Source', up: 'Move pane up', down: 'Move pane down', collapse: 'Collapse pane', maximize: 'Maximize pane', close: 'Remove' };

export default function StudyLegendRow({
  theme = 'dark',
  name = 'EMA 20',
  source = 'close',
  value = '1,539.84',
  tone = 'warning',
  state = 'default',
  ground = true,
  kind = 'study',
  script = false,
  lead = false,
  paneState = 'open',
  hoverButton = 'settings',
  change = '',
  changeUp = true,
  count = 3,
  open = false,
  narrow = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Study name with its length, e.g. "EMA 20". On a comparison row, the symbol. */
  name?: string;
  /** Input the study reads, '' hides. On a comparison row, the exchange. */
  source?: string;
  value?: string;
  /** The colour of the line on the chart. Studies: warning (EMA 20), muted (EMA 50) and the rest. Comparison rows: amber, lime, cyan, violet, pink, in the order the app hands them out (comparisonColors.ts). */
  tone?: 'warning' | 'muted' | 'plain' | 'info' | 'profit' | 'loss' | 'amber' | 'lime' | 'cyan' | 'violet' | 'pink';
  /** hover reveals the row's buttons on a plate. hidden is a study switched off with the eye: the row dims. hidden-hover reveals the buttons on a hidden row (hollow eye, struck). */
  state?: 'default' | 'hover' | 'hidden' | 'hidden-hover';
  /** The engine's optional row plate behind the text. */
  ground?: boolean;
  /** study: hide, settings, close. comparison: a compared symbol with hide and close. toggle: the Indicators N control that collapsed legends fold into. */
  kind?: 'study' | 'comparison' | 'toggle';
  /** A scripted study: the braces Source button after settings. */
  script?: boolean;
  /** The first study row of a sub-pane: up, down, collapse and maximize before close. Never on the price pane. */
  lead?: boolean;
  /** The pane this lead row sits on: maximized swaps maximize for restore, collapsed flips the collapse chevron. */
  paneState?: 'open' | 'maximized' | 'collapsed';
  /** Button under the pointer on a hovered row: hide, settings, source, up, down, collapse, maximize, close, or '' for none. A hovered close turns loss. */
  hoverButton?: string;
  /** Comparison row: change since the first shared bar, e.g. +0.58%. '' hides. */
  change?: string;
  changeUp?: boolean;
  /** toggle: the number of folded study rows. */
  count?: number;
  /** toggle: the rows are shown under it (chevron down) or folded into it (chevron right). */
  open?: boolean;
  /** toggle: a narrow plot shows the number only. */
  narrow?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const hue = { warning: c.warning, muted: c.text3, plain: c.text2, info: c.info, profit: c.profit, loss: c.loss, amber: SERIES.amber, lime: SERIES.lime, cyan: SERIES.cyan, violet: SERIES.violet, pink: SERIES.pink }[tone];
  const off = state === 'hidden' || state === 'hidden-hover';
  const hover = state === 'hover' || state === 'hidden-hover';
  const font = { fontFamily: 'SF Pro', fontSize: 11, lineHeight: '14px', whiteSpace: 'nowrap' };
  const plate = 'color-mix(in srgb, ' + c.surface + ' 82%, transparent)';
  if (kind === 'toggle') {
    return (
      <div layer-name={open ? 'Indicators toggle, open' : 'Indicators toggle, folded'} style={{ ...font, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 3, width: 'fit-content', height: 18, padding: '0 8px 0 3px', borderRadius: 3, background: 'color-mix(in srgb, ' + c.surface + ' 90%, transparent)', fontWeight: 500, color: c.text2, ...style }}>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <path d={open ? 'M2 3.5 L5 6.5 L8 3.5' : 'M3.5 2 L6.5 5 L3.5 8'} stroke={c.text2} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div layer-name="Label">{narrow ? String(count) : 'Indicators ' + count}</div>
      </div>
    );
  }
  const actions = kind === 'comparison'
    ? ['hide', 'close']
    : ['hide', 'settings'].concat(script ? ['source'] : []).concat(lead ? ['up', 'down', 'collapse', 'maximize'] : []).concat(['close']);
  const glyph = (a, color) => {
    if (a === 'settings') {
      return (
        <>
          <circle cx="8" cy="8" r="2.65" stroke={color} strokeWidth="1.3" fill="none" />
          <path d={PATHS.teeth} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </>
      );
    }
    if (a === 'hide') {
      return (
        <>
          <path d={PATHS.eye} stroke={color} strokeWidth="1.3" fill="none" strokeLinejoin="round" />
          <circle cx="8" cy="8" r="1.96" stroke={color} strokeWidth="1.3" fill={off ? 'none' : color} />
          {off && <path d={PATHS.strike} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" />}
        </>
      );
    }
    const d = a === 'close' ? PATHS.trash : a === 'maximize' ? (paneState === 'maximized' ? PATHS.restore : PATHS.maximize) : a === 'collapse' ? (paneState === 'collapsed' ? PATHS.expand : PATHS.collapse) : PATHS[a];
    return <path d={d} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  };
  const btn = (a) => {
    const on = a === hoverButton;
    const label = a === 'hide' && off ? 'Show' : a === 'maximize' && paneState === 'maximized' ? 'Restore pane' : a === 'collapse' && paneState === 'collapsed' ? 'Expand pane' : NAMES[a];
    return (
      <div key={a} layer-name={label + (on ? ', hovered' : '')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, flexShrink: 0, borderRadius: 4, background: on ? 'color-mix(in srgb, ' + c.text2 + ' 16%, transparent)' : 'transparent' }}>
        <svg width="16" height="16" viewBox="0 0 16 16">
          <g opacity={off ? 0.5 : on ? 1 : 0.75}>{glyph(a, on && a === 'close' ? c.loss : c.text2)}</g>
        </svg>
      </div>
    );
  };
  const hasChange = kind === 'comparison' && change !== '';
  return (
    <div layer-name={kind === 'comparison' ? 'Comparison legend row' : lead ? 'Study legend row, pane lead' : 'Study legend row'} style={{ ...font, display: 'flex', alignItems: 'center', boxSizing: 'border-box', width: 'fit-content', height: 18, padding: ground ? '0 4px' : 0, borderRadius: 4, background: ground ? 'color-mix(in srgb, ' + c.surface + ' 80%, transparent)' : 'transparent', ...style }}>
      <div layer-name="Prefix" style={{ display: 'flex', alignItems: 'center', opacity: off ? 0.45 : 1 }}>
        <div layer-name="Swatch" style={{ width: 6, height: 6, flexShrink: 0, borderRadius: 3, background: hue }} />
        <div style={{ width: 5, height: 1, flexShrink: 0 }} />
        <div layer-name="Name" style={{ fontWeight: 600, color: c.text2, paddingRight: source !== '' ? 6 : hover ? 3 : 6 }}>{name}</div>
        {source !== '' && <div layer-name={kind === 'comparison' ? 'Exchange' : 'Params'} style={{ color: c.text3, paddingRight: hover ? 3 : 6 }}>{source}</div>}
      </div>
      {hover && (
        <div layer-name="Row actions" style={{ display: 'flex', alignItems: 'center', gap: 2, height: 18, padding: '0 3px 0 5px', borderRadius: 5, background: plate }}>
          {actions.map((a) => btn(a))}
        </div>
      )}
      {hover && <div style={{ width: 3, height: 1, flexShrink: 0 }} />}
      <div layer-name="Readings" style={{ display: 'flex', alignItems: 'center', opacity: off ? 0.45 : 1 }}>
        <div layer-name="Value" style={{ color: hue, paddingRight: hasChange ? 6 : 0 }}>{value}</div>
        {hasChange && <div layer-name="Change" style={{ color: changeUp ? c.profit : c.loss }}>{change}</div>}
      </div>
    </div>
  );
}
