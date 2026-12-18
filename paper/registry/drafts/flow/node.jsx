import Icon from 'paper:components/CaB';
import Tag from 'paper:components/CaT';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', warning: 'var(--color-dark-warning)', loss: 'var(--color-dark-loss)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', warning: 'var(--color-light-warning)', loss: 'var(--color-light-loss)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', warning: 'var(--color-analyzer-warning)', loss: 'var(--color-analyzer-loss)' },
};

/* Lucide shapes the curated Icon set lacks, drawn on the same 24 grid. */
const LOCAL = {
  'shopping-cart': ['C8 21 1', 'C19 21 1', 'M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12'],
  'package-check': ['M16 16l2 2 4-4', 'M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14', 'M7.5 4.27l9 5.15', 'M3.29 7L12 12L20.71 7', 'M12 22V12'],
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

export default function FlowNode({
  theme = 'dark',
  title = 'Multi-Leg',
  subtitle = 'NIFTY (NFO)',
  icon = 'layers',
  text = '',
  rows = [{ label: 'Strategy', value: 'Straddle' }, { label: 'Legs', value: '2', mono: true }, { label: 'Expiry', value: 'This Week' }],
  line = '',
  tags = [{ label: 'SELL', tone: 'sell' }, { label: 'NRML · Overnight', tone: 'neutral' }],
  input = true,
  outputs = 'plain',
  trueLabel = 'True',
  falseLabel = 'False',
  selected = false,
  width = 200,
  height = 0,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Card title as the node draws it (Start, Fund, Multi-Leg, Telegram, Log, Place Order, Get Quote, Price). */
  title?: string;
  /** Second line under the title, 12 text3. Empty hides it. */
  subtitle?: string;
  /** Curated Icon name, or shopping-cart / package-check (drawn locally from Lucide). */
  icon?: string;
  /** Short text tile in place of an icon (AND, OR, NOT gates). */
  text?: string;
  /** Label and value rows, 12. A missing value is drawn as "--". */
  rows?: { label: string; value?: string; mono?: boolean; tone?: 'text' | 'warning' | 'loss' }[];
  /** One quiet centred line under the rows (Checks available margin, a message). */
  line?: string;
  /** Tags at the foot: buy and sell keep their colours, everything else is neutral. */
  tags?: { label: string; tone?: 'buy' | 'sell' | 'neutral' }[];
  /** Input handle at the top centre (triggers have none). */
  input?: boolean;
  /** plain: one output at the bottom centre. condition: True at 25% (filled disc) and False at 75% (hollow ring) with labels. none: no output. */
  outputs?: 'plain' | 'condition' | 'none';
  trueLabel?: string;
  falseLabel?: string;
  /** Selected node: 2px accent outline. */
  selected?: boolean;
  /** @unit px */
  width?: number;
  /** Fixed height so the canvas can route edges to the handles. 0 fits the content. @unit px */
  height?: number;
}) {
  const c = T[theme];
  const cond = outputs === 'condition';
  const tagTone = (t) => (t === 'buy' ? 'buy' : t === 'sell' ? 'sell' : 'neutral');
  const handle = (left, kind, key) => (
    <div
      key={key}
      layer-name={kind === 'false' ? 'False output' : kind === 'true' ? 'True output' : kind === 'in' ? 'Input handle' : 'Output handle'}
      style={{
        position: 'absolute', left: left - 5, top: kind === 'in' ? -5 : undefined, bottom: kind === 'in' ? undefined : -5, width: 10, height: 10, boxSizing: 'border-box', borderRadius: 9999,
        background: kind === 'false' ? c.canvas : kind === 'true' ? c.text : c.text3,
        border: kind === 'false' ? '1.5px solid ' + c.edge : '2px solid ' + c.canvas,
      }}
    />
  );
  return (
    <div
      layer-name={'Node, ' + title}
      style={{
        position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8, width, height: height > 0 ? height : undefined, padding: 12, borderRadius: 6,
        background: c.surface, border: '1px solid ' + (selected ? c.accent : c.line), outline: selected ? '1px solid ' + c.accent : 'none', outlineOffset: 0,
      }}
    >
      <div layer-name="Node header" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div layer-name="Glyph tile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 20, height: 20, borderRadius: 4, background: c.raised }}>
          {text ? (
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: c.text2, letterSpacing: '-0.04em' }}>{text}</div>
          ) : (
            <Glyph name={icon} size={14} color={c.text2} />
          )}
        </div>
        <div layer-name="Title block" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div layer-name="Node title" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
          {subtitle ? <div layer-name="Node subtitle" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{subtitle}</div> : null}
        </div>
      </div>
      {rows.length ? (
        <div layer-name="Rows" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {rows.map((r, i) => (
            <div key={r.label + i} layer-name={'Row, ' + r.label} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flexShrink: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>{r.label}</div>
              <div style={{ minWidth: 0, fontFamily: r.mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, color: r.tone === 'warning' ? c.warning : r.tone === 'loss' ? c.loss : c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.value ? r.value : '--'}</div>
            </div>
          ))}
        </div>
      ) : null}
      {line ? <div layer-name="Node line" style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: cond ? 'center' : 'left' }}>{line}</div> : null}
      {tags.length ? (
        <div layer-name="Tags" style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {tags.map((t, i) => <Tag key={t.label + i} theme={theme} label={t.label} tone={tagTone(t.tone)} variant="soft" mono={t.tone === 'buy' || t.tone === 'sell'} />)}
        </div>
      ) : null}
      {height > 0 ? <div layer-name="Spacer" style={{ flex: 1 }} /> : null}
      {cond ? (
        <div layer-name="Output labels" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ width: (width - 24) / 2 - 12, textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{trueLabel}</div>
          <div style={{ width: (width - 24) / 2 - 12, textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>{falseLabel}</div>
        </div>
      ) : null}
      {input ? handle(width / 2, 'in', 'in') : null}
      {outputs === 'plain' ? handle(width / 2, 'out', 'out') : null}
      {cond ? handle(width / 4, 'true', 't') : null}
      {cond ? handle((width * 3) / 4, 'false', 'f') : null}
    </div>
  );
}
