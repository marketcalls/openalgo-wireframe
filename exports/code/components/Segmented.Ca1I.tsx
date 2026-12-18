const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', accent: 'var(--color-dark-accent)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', accent: 'var(--color-light-accent)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', accent: 'var(--color-analyzer-accent)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

export default function Segmented({
  theme = 'dark',
  options = ['MIS', 'CNC', 'NRML'],
  selected = 0,
  mono = true,
  size = 28,
  state = 'default',
  stretch = false,
  onCanvas = false,
  ground = 'surface',
  tone = 'neutral', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  options?: string[];
  /** Index of the selected option. */
  selected?: number;
  /** Mono labels, for codes such as MIS, CNC, NRML. Off for words. */
  mono?: boolean;
  size?: 24 | 28 | 32 | 36 | 44;
  state?: 'default' | 'focus' | 'disabled';
  /** Fill the parent's width with equal segments. */
  stretch?: boolean;
  /** Set on the canvas ground (toolbar bands): track surface, selected segment raised. Same as ground="canvas". */
  onCanvas?: boolean;
  /**
   * The ground the control sits on. surface: raised track, selected segment surface (the spec default).
   * canvas: surface track, selected raised. overlay (dialogs, sheets, popovers): the selected segment is always lighter
   * than its track. In Live dark and Analyzer the track drops to surface and the selected segment lifts to pressed
   * with a lineStrong edge; Live light keeps the white segment on the raised track, which already lifts on a white overlay.
   */
  ground?: 'surface' | 'canvas' | 'overlay';
  /**
   * Side tints, for choices that are a side (sides may carry colour). buy or sell tints the selected segment
   * (soft ground, side text, side edge at 40%). sides reads the first option as buy and the second as sell,
   * so B / S follows selected.
   * @option neutral Neutral
   * @option buy Buy
   * @option sell Sell
   * @option sides Buy / sell
   */
  tone?: 'neutral' | 'buy' | 'sell' | 'sides';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const big = size >= 36;
  const g = onCanvas ? 'canvas' : ground;
  const deep = g === 'overlay' && theme !== 'light';
  const track = g === 'canvas' ? c.surface : deep ? c.surface : c.raised;
  const lifted = g === 'canvas' ? c.raised : deep ? c.pressed : c.surface;
  const edge = deep ? c.lineStrong : c.line;
  // The side the selected segment takes, if any.
  const sideOf = (i) => (tone === 'buy' ? 'buy' : tone === 'sell' ? 'sell' : tone === 'sides' ? (i === 0 ? 'buy' : i === 1 ? 'sell' : '') : '');
  return (
    <div
      layer-name="Segmented"
      style={{
        boxSizing: 'border-box', display: 'flex', alignItems: 'stretch', flexShrink: 0, width: stretch ? '100%' : 'fit-content', height: size, padding: 2,
        background: track, borderRadius: 6, opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid ' + c.accent : 'none', outlineOffset: 2, ...style,
      }}
    >
      {options.map((o, i) => {
        const on = i === selected;
        const side = on ? sideOf(i) : '';
        const sideColor = side === 'buy' ? c.buy : side === 'sell' ? c.sell : '';
        const sideSoft = side === 'buy' ? c.buySoft : side === 'sell' ? c.sellSoft : '';
        return (
          <div
            key={o}
            layer-name={on ? (side ? 'Segment, selected, ' + side : 'Segment, selected') : 'Segment'}
            style={{
              boxSizing: 'border-box', flex: stretch ? 1 : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 ' + (size >= 32 ? 11 : 7) + 'px', borderRadius: 4,
              background: on ? (side ? sideSoft : lifted) : 'transparent', border: '1px solid ' + (on ? (side ? mix(sideColor, 40) : edge) : 'transparent'),
              fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: big ? 14 : 12, lineHeight: big ? '20px' : '16px', fontWeight: 500, color: on ? (side ? sideColor : c.text) : c.text2, whiteSpace: 'nowrap',
            }}
          >
            {o}
          </div>
        );
      })}
    </div>
  );
}
