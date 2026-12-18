export default function AgentMascot({
  size = 24,
  shape = 'hexagon',
  color = '#009957',
  face = '#ffffff', style,
}: {
  /**
   * @unit px
   */
  size?: number;
  /** hexagon is the built-in OpenAlgo bot; candle is the shape a new bot starts in. */
  shape?: 'hexagon' | 'candle' | 'circle';
  /**
   * The bot's own colour: user data from the mascot palette (green #009957, blue #377fe6, orange #e78531), not a theme token.
   * @control color
   */
  color?: string;
  /**
   * Eye colour, picked for contrast with the body.
   * @control color
   */
  face?: string;
} & { style?: React.CSSProperties }) {
  return (
    <svg layer-name="Bot mascot" width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, display: 'block', ...style }}>
      {shape === 'hexagon' ? (
        <path d="M10.6 1.8a2.8 2.8 0 0 1 2.8 0l6.9 4a2.8 2.8 0 0 1 1.4 2.42v7.56a2.8 2.8 0 0 1-1.4 2.42l-6.9 4a2.8 2.8 0 0 1-2.8 0l-6.9-4a2.8 2.8 0 0 1-1.4-2.42V8.22a2.8 2.8 0 0 1 1.4-2.42z" fill={color} />
      ) : shape === 'circle' ? (
        <circle cx="12" cy="12" r="10" fill={color} />
      ) : (
        <g>
          <rect x="11" y="1" width="2" height="5" rx="1" fill={color} />
          <rect x="11" y="18" width="2" height="5" rx="1" fill={color} />
          <rect x="5" y="5" width="14" height="14" rx="5" fill={color} />
        </g>
      )}
      <ellipse cx="9.4" cy="12" rx="1.3" ry="1.9" fill={face} />
      <ellipse cx="14.6" cy="12" rx="1.3" ry="1.9" fill={face} />
    </svg>
  );
}
