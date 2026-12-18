import Icon from 'paper:components/CaB';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', lineStrong: 'var(--color-dark-line-strong)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', lineStrong: 'var(--color-light-line-strong)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', lineStrong: 'var(--color-analyzer-line-strong)', rule: 'dashed' },
};

const LOCAL = {
  'shopping-cart': ['C8 21 1', 'C19 21 1', 'M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12'],
  'package-check': ['M16 16l2 2 4-4', 'M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14', 'M7.5 4.27l9 5.15', 'M3.29 7L12 12L20.71 7', 'M12 22V12'],
};

const TABS = [['trigger', 'Trigger'], ['action', 'Action'], ['data', 'Data'], ['stream', 'Stream'], ['logic', 'Logic'], ['util', 'Util']];

const ITEMS = {
  trigger: [['clock', 'Schedule', 'Start on schedule'], ['bell', 'Price Alert', 'Trigger on price'], ['webhook', 'Webhook', 'External trigger'], ['package-check', 'Order Update', 'Trigger on fill/reject']],
  action: [['shopping-cart', 'Place Order', 'Basic order'], ['zap', 'Smart Order', 'Position-aware'], ['trending-up', 'Options Order', 'ATM/ITM/OTM'], ['layers', 'Multi-Leg', 'Options strategies'], ['package', 'Basket Order', 'Multiple orders'], ['split', 'Split Order', 'Large order split'], ['pencil', 'Modify Order', 'Edit order'], ['circle-x', 'Cancel Order', 'Cancel by ID'], ['circle-x', 'Cancel All', 'Cancel orders'], ['square', 'Close Positions', 'Square off all']],
  logic: [['clock', 'Time Condition', 'Entry/Exit time'], ['briefcase', 'Position Check', 'Check position'], ['wallet', 'Fund Check', 'Check funds'], ['trending-up', 'Price Check', 'Check price'], ['clock', 'Time Window', 'Market hours'], ['#AND', 'AND Gate', 'All must be true'], ['#OR', 'OR Gate', 'Any can be true'], ['#NOT', 'NOT Gate', 'Invert condition'], ['sliders-horizontal', 'Var Condition', 'Compare any two values']],
};

function Glyph({ name, size, color }) {
  const shapes = LOCAL[name];
  if (!shapes) return <Icon name={name} size={size} color={color} />;
  return (
    <svg layer-name={'Icon ' + name} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={(1.3 * 24) / size} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {shapes.map((s, i) => (s[0] === 'C' ? <circle key={i} cx={s.slice(1).split(' ')[0]} cy={s.split(' ')[1]} r={s.split(' ')[2]} /> : <path key={i} d={s} />))}
    </svg>
  );
}

export default function FlowPalette({
  theme = 'dark',
  tab = 'trigger',
  height = 860,
  hover = '',
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Current tab. Trigger, Action and Logic are drawn; Data, Stream and Util show their tab current over an empty list for now. */
  tab?: 'trigger' | 'action' | 'data' | 'stream' | 'logic' | 'util';
  /** @unit px */
  height?: number;
  /** Label of the item drawn in its hover state. */
  hover?: string;
}) {
  const c = T[theme];
  const items = ITEMS[tab] || [];
  const tabCell = (t) => {
    const on = t[0] === tab;
    return (
      <div key={t[0]} layer-name={on ? 'Tab ' + t[1] + ', current' : 'Tab ' + t[1]} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: 28, borderRadius: 4, background: on ? c.raised : 'transparent', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: on ? 600 : 500, color: on ? c.text : c.text2 }}>{t[1]}</div>
    );
  };
  return (
    <div layer-name="Node palette" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: 240, height, background: c.surface, borderRight: '1px ' + c.rule + ' ' + c.line, overflow: 'hidden' }}>
      <div layer-name="Palette header" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, padding: '12px 16px', borderBottom: '1px ' + c.rule + ' ' + c.line }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text }}>Nodes</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>Drag nodes to the canvas</div>
      </div>
      <div layer-name="Tabs" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, gap: 2, padding: 8, borderBottom: '1px ' + c.rule + ' ' + c.line }}>
        <div layer-name="Tab track" style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: 2, borderRadius: 6, background: c.canvas }}>
          <div layer-name="Tab row 1" style={{ display: 'flex', gap: 2 }}>{TABS.slice(0, 3).map(tabCell)}</div>
          <div layer-name="Tab row 2" style={{ display: 'flex', gap: 2 }}>{TABS.slice(3).map(tabCell)}</div>
        </div>
      </div>
      <div layer-name="Items" style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 4, padding: 8, overflow: 'hidden' }}>
        {items.map((it) => {
          const lit = hover === it[1];
          return (
            <div key={it[1]} layer-name={'Item, ' + it[1]} style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, height: 52, padding: '0 12px 0 8px', borderRadius: 6, background: lit ? c.raised : c.surface, border: '1px solid ' + (lit ? c.lineStrong : c.line) }}>
              <div layer-name="Item tile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 28, height: 28, borderRadius: 6, background: c.raised }}>
                {it[0][0] === '#' ? (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 600, color: c.text2, letterSpacing: '-0.04em' }}>{it[0].slice(1)}</div>
                ) : (
                  <Glyph name={it[0]} size={16} color={c.text2} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <div layer-name="Item label" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it[1]}</div>
                <div layer-name="Item description" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it[2]}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
