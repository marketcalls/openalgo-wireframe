export default function Spinner({
  size = 16,
  color = 'var(--color-dark-text-2)', style,
}: {
  /**
   * @unit px
   */
  size?: number;
  /**
   * Full token, e.g. c.text2. Takes the colour of the icon it replaces.
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const line = Math.round((1.3 * 16 * 1000) / size) / 1000;
  return (
    <svg layer-name="Spinner" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" style={{ flexShrink: 0, ...style }}>
      <g opacity="0.25">
        <circle cx="8" cy="8" r="6" />
      </g>
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}
