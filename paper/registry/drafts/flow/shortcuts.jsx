import FlowShell from 'paper:components/Ca7V';
import SectionPanel from 'paper:components/Ca29';
import IconButton from 'paper:components/Ca1D';
import Kbd from 'paper:components/CaX';

const T = {
  dark: { surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

const KEYS = ['Ctrl', 'S', 'Escape', '?', 'Delete', 'Backspace'];

const SECTIONS = [
  { title: 'General', rows: [[['Ctrl', 'S'], 'Save workflow'], [['Escape'], 'Deselect node/edge'], [['?'], 'Open keyboard shortcuts']] },
  { title: 'Canvas Navigation', rows: [[['Scroll'], 'Zoom in/out'], [['Drag'], 'Pan canvas'], [['Ctrl', 'Scroll'], 'Zoom in/out (precise)']] },
  { title: 'Node Operations', rows: [[['Click'], 'Select node'], [['Delete'], 'Delete selected node'], [['Backspace'], 'Delete selected node'], [['Drag from palette'], 'Add new node']] },
  { title: 'Edge Operations', rows: [[['Click edge'], 'Select edge'], [['Delete'], 'Delete selected edge'], [['Backspace'], 'Delete selected edge'], [['Drag from handle'], 'Create connection']] },
  { title: 'Selection', rows: [[['Click node'], 'Select single node'], [['Click edge'], 'Select single edge'], [['Click canvas'], 'Clear selection']] },
  { title: 'Workflow Controls', rows: [[['Ctrl', 'S'], 'Save changes'], [['Run Now'], 'Execute workflow immediately']] },
];

const TIPS = [
  'On Mac, use Cmd instead of Ctrl for keyboard shortcuts',
  'Click the + button on edges to insert a new node between existing nodes',
  'Drag nodes to reposition them on the canvas',
  'Use the minimap in the bottom-right corner for quick navigation',
  'Right-click nodes for context menu options',
];

export default function PageFlowShortcuts({
  theme = 'dark',
  device = 'desktop',
  state = 'default',
  fold = 900,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** desktop: three columns of sections. tablet: two columns. phone: one column (frame through FlowShell). */
  device?: 'desktop' | 'tablet' | 'phone';
  /** The page has one state: a static reference with no data, loading or errors. */
  state?: 'default';
  /** Fold line at the viewport end. null hides it. */
  fold?: number | null;
}) {
  const c = T[theme];
  const cols = device === 'phone' ? 1 : device === 'tablet' ? 2 : 3;
  const pad = device === 'desktop' ? 16 : 12;
  const keyRow = (keys) => (
    <div layer-name="Keys" style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
      {keys.map((k, i) => (
        <div key={k + i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {KEYS.indexOf(k) >= 0 ? (
            <Kbd theme={theme} keys={k} />
          ) : (
            <div layer-name="Gesture" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '20px', fontWeight: 500, color: c.text2, whiteSpace: 'nowrap' }}>{k}</div>
          )}
          {i < keys.length - 1 ? <div layer-name="Plus" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '20px', color: c.text3 }}>+</div> : null}
        </div>
      ))}
    </div>
  );
  const panel = (s) => (
    <div key={s.title} layer-name={'Section, ' + s.title} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
      <SectionPanel theme={theme} title={s.title} header={40} padding={0} divide="frame">
        <div layer-name="Rows" style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          {s.rows.map((r, i) => (
            <div key={r[1] + i} layer-name="Shortcut row" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 44, padding: '0 16px', borderTop: '1px solid ' + c.grid }}>
              <div layer-name="Description" style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r[1]}</div>
              {keyRow(r[0])}
            </div>
          ))}
        </div>
      </SectionPanel>
    </div>
  );
  const rows = [];
  for (let i = 0; i < SECTIONS.length; i += cols) rows.push(SECTIONS.slice(i, i + cols));
  const body = (
    <div layer-name="Shortcuts page" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, width: '100%' }}>
      <div layer-name="Page band" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, width: '100%', height: 56, padding: '0 ' + pad + 'px 0 ' + (pad - 4) + 'px', borderBottom: '1px ' + c.rule + ' ' + c.line }}>
        <IconButton theme={theme} size={32} iconName="arrow-left" />
        <div layer-name="Sub line" style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Quick reference for all available keyboard shortcuts</div>
      </div>
      <div layer-name="Sections" style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: pad }}>
        {rows.map((r, i) => (
          <div key={i} layer-name={'Section row ' + (i + 1)} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            {r.map(panel)}
            {r.length < cols ? <div style={{ flex: cols - r.length }} /> : null}
          </div>
        ))}
        <SectionPanel theme={theme} title="Tips" header={40} padding={0} divide="frame">
          <div layer-name="Tips list" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8, width: '100%', padding: '12px 16px 16px', borderTop: '1px solid ' + c.grid }}>
            {TIPS.map((t) => (
              <div key={t} layer-name="Tip" style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <div layer-name="Bullet" style={{ width: 4, height: 4, borderRadius: 9999, background: c.text3, flexShrink: 0, position: 'relative', top: 8 }} />
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>{t}</div>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </div>
  );
  return (
    <FlowShell theme={theme} device={device} current="flow" title="Keyboard Shortcuts" crumb="Flow Editor" broker="zerodha" initial="T" fold={fold}>
      {body}
    </FlowShell>
  );
}
