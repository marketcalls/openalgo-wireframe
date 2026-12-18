const T = {
  dark: { raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)' },
  light: { raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)' },
  analyzer: { raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)' },
};

export default function Skeleton({
  theme = 'dark',
  width = '100%',
  height = 12,
  on = 'surface',
  round = false, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Any CSS width: '100%', '64px', '40%'. */
  width?: string;
  /**
   * @unit px
   */
  height?: number;
  /** The ground it sits on. On raised or overlay grounds the block steps up to pressed. */
  on?: 'surface' | 'raised';
  /** Full radius, for avatars and dots. */
  round?: boolean;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return <div layer-name="Skeleton" style={{ flexShrink: 0, width, height, borderRadius: round ? 9999 : 4, background: on === 'raised' ? c.pressed : c.raised, ...style }} />;
}
